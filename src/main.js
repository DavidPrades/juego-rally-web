var Nd=0,fh=1,Ud=2;var Ss=1,Fd=2,hr=3,ji=0,qe=1,Gn=2,bs=0,ur=1,va=2,ph=3,mh=4,Od=5;var ws=100,Bd=101,zd=102,kd=103,Gd=104,Hd=200,Vd=201,Wd=202,Xd=203,gh=204,xh=205,qd=206,Yd=207,$d=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,tf=214,Ao=0,Ro=1,Co=2,js=3,Io=4,Po=5,Lo=6,Do=7,hl=0,ef=1,nf=2,fi=0,_h=1,vh=2,yh=3,ya=4,Mh=5,Sh=6,bh=7;var wh=300,Ui=301,Qi=302,Ma=303,Sa=304,Qs=1e3,ri=1001,No=1002,Ue=1003,ul=1004;var Eh=1005;var xn=1006,sf=1007;var Es=1008;var bn=1009,Th=1010,Ah=1011,dr=1012,dl=1013,jn=1014,Pn=1015,Qn=1016,fl=1017,pl=1018,Ts=1020,Rh=35902,Ch=35899,Ih=1021,Ph=1022,ti=1023,oi=1026,pi=1027,ml=1028,gl=1029,ts=1030,xl=1031;var _l=1033,ba=33776,wa=33777,Ea=33778,Ta=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,wl=37492,El=37496,Tl=37488,Al=37489,Aa=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Nl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,kl=37819,Gl=37820,Hl=37821,Vl=36492,Wl=36494,Xl=36495,ql=36283,Yl=36284,Ra=36285,$l=36286;var Hr=2300,Uo=2301,Eo=2302,sh=2303,rh=2400,ah=2401,oh=2402;var rf=3200;var Ca=0,af=1,Fi="",ze="srgb",Vr="srgb-linear",Wr="linear",_e="srgb";var To=7680;var of=519,lf=512,cf=513,hf=514,Lh=515,uf=516,df=517,Dh=518,Nh=519,ff=35044;var Uh="300 es",On=2e3,tr=2001;function am(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var om={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(om.Float16Array=Float16Array);function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=Xr("canvas");return i.style.display="block",i}var Ku={},er=null;function Fh(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=mf(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=mf(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ai(...i){let t=i.join(" ");t in Ku||(Ku[t]=!0,Ht(...i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xf={[Ao]:Ao,[Co]:Lo,[Io]:Io,[js]:Po,[Ro]:Ro,[Lo]:Co,[Do]:Do,[Po]:js},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,qr=180/Math.PI;function Ia(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function cm(i,t){return(i%t+t)%t}function Pc(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function um(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==m||h!==x){let p=l*d+c*m+h*x+u*v;p<0&&(d=-d,m=-m,x=-x,v=-v,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,l=l*g+d*o,c=c*g+m*o,h=h*g+x*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+m*o,h=h*g+x*o,u=u*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*m-c*d,t[e+1]=l*x+h*d+c*u-o*m,t[e+2]=c*x+h*m+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*x,this._y=c*m*u-d*h*x,this._z=c*h*x+d*m*u,this._w=c*h*u-d*m*x;break;case"YXZ":this._x=d*h*u+c*m*x,this._y=c*m*u-d*h*x,this._z=c*h*x-d*m*u,this._w=c*h*u+d*m*x;break;case"ZXY":this._x=d*h*u-c*m*x,this._y=c*m*u+d*h*x,this._z=c*h*x+d*m*u,this._w=c*h*u-d*m*x;break;case"ZYX":this._x=d*h*u-c*m*x,this._y=c*m*u+d*h*x,this._z=c*h*x-d*m*u,this._w=c*h*u+d*m*x;break;case"YZX":this._x=d*h*u+c*m*x,this._y=c*m*u+d*h*x,this._z=c*h*x-d*m*u,this._w=c*h*u-d*m*x;break;case"XZY":this._x=d*h*u-c*m*x,this._y=c*m*u-d*h*x,this._z=c*h*x+d*m*u,this._w=c*h*u+d*m*x;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new F,ju=new Sn,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],x=n[8],v=s[0],p=s[3],g=s[6],y=s[1],w=s[4],S=s[7],E=s[2],_=s[5],f=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*p+o*w+l*_,r[6]=a*g+o*S+l*f,r[1]=c*v+h*y+u*E,r[4]=c*p+h*w+u*_,r[7]=c*g+h*S+u*f,r[2]=d*v+m*y+x*E,r[5]=d*p+m*w+x*_,r[8]=d*g+m*S+x*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,x=e*u+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new $t,Qu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Qu,fromXYZ:td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ae=dm();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=Xr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fm=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nc(s[a].image)):r.push(Nc(s[a]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var pm=0,Uc=new F,_n=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=xn,a=Es,o=ti,l=bn,c=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ia(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=wh;_n.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],x=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(m+1)/2,E=(g+1)/2,_=(h+d)/4,f=(u+v)/4,b=(x+p)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=f/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-x)*(p-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,x,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,x,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,x,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=m,g[7]=x,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,x=c*h,v=c*u;e[0]=d+v*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,x=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-m,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=x*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,m=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=m*u-x,e[2]=x*u-m,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),$a.crossVectors(An,Vi),s[0]=Vi.x,s[4]=$a.x,s[8]=An.x,s[1]=Vi.y,s[5]=$a.y,s[9]=An.y,s[2]=Vi.z,s[6]=$a.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],x=n[2],v=n[6],p=n[10],g=n[14],y=n[3],w=n[7],S=n[11],E=n[15],_=s[0],f=s[4],b=s[8],I=s[12],T=s[1],D=s[5],L=s[9],P=s[13],N=s[2],q=s[6],tt=s[10],$=s[14],ht=s[3],Z=s[7],ut=s[11],Et=s[15];return r[0]=a*_+o*T+l*N+c*ht,r[4]=a*f+o*D+l*q+c*Z,r[8]=a*b+o*L+l*tt+c*ut,r[12]=a*I+o*P+l*$+c*Et,r[1]=h*_+u*T+d*N+m*ht,r[5]=h*f+u*D+d*q+m*Z,r[9]=h*b+u*L+d*tt+m*ut,r[13]=h*I+u*P+d*$+m*Et,r[2]=x*_+v*T+p*N+g*ht,r[6]=x*f+v*D+p*q+g*Z,r[10]=x*b+v*L+p*tt+g*ut,r[14]=x*I+v*P+p*$+g*Et,r[3]=y*_+w*T+S*N+E*ht,r[7]=y*f+w*D+S*q+E*Z,r[11]=y*b+w*L+S*tt+E*ut,r[15]=y*I+w*P+S*$+E*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],x=t[3],v=t[7],p=t[11],g=t[15],y=l*m-c*d,w=o*m-c*u,S=o*d-l*u,E=a*m-c*h,_=a*d-l*h,f=a*u-o*h;return e*(v*y-p*w+g*S)-n*(x*y-p*E+g*_)+s*(x*w-v*E+g*f)-r*(x*S-v*_+p*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],x=t[12],v=t[13],p=t[14],g=t[15],y=e*o-n*a,w=e*l-s*a,S=e*c-r*a,E=n*l-s*o,_=n*c-r*o,f=s*c-r*l,b=h*v-u*x,I=h*p-d*x,T=h*g-m*x,D=u*p-d*v,L=u*g-m*v,P=d*g-m*p,N=y*P-w*L+S*D+E*T-_*I+f*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/N;return t[0]=(o*P-l*L+c*D)*q,t[1]=(s*L-n*P-r*D)*q,t[2]=(v*f-p*_+g*E)*q,t[3]=(d*_-u*f-m*E)*q,t[4]=(l*T-a*P-c*I)*q,t[5]=(e*P-s*T+r*I)*q,t[6]=(p*S-x*f-g*w)*q,t[7]=(h*f-d*S+m*w)*q,t[8]=(a*L-o*T+c*b)*q,t[9]=(n*T-e*L-r*b)*q,t[10]=(x*_-v*S+g*y)*q,t[11]=(u*S-h*_-m*y)*q,t[12]=(o*I-a*D-l*b)*q,t[13]=(e*D-n*I+s*b)*q,t[14]=(v*w-x*E-p*y)*q,t[15]=(h*E-u*w+d*y)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,x=r*u,v=a*h,p=a*u,g=o*u,y=l*c,w=l*h,S=l*u,E=n.x,_=n.y,f=n.z;return s[0]=(1-(v+g))*E,s[1]=(m+S)*E,s[2]=(x-w)*E,s[3]=0,s[4]=(m-S)*_,s[5]=(1-(d+g))*_,s[6]=(p+y)*_,s[7]=0,s[8]=(x+w)*f,s[9]=(p-y)*f,s[10]=(1-(d+v))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,u=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=On,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===On)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===tr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===On)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===tr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new F,qn=new le,mm=new F(0,0,0),gm=new F(1,1,1),Vi=new F,$a=new F,An=new F,ed=new le,nd=new Sn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,id=new F,zs=new Sn,wi=new le,Za=new F,Dr=new F,_m=new F,vm=new Sn,sd=new F(1,0,0),rd=new F(0,1,0),ad=new F(0,0,1),od={type:"added"},ym={type:"removed"},ks={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,Qe=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Bn,n=new Sn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new $t}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(ad,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Dr,Za,this.up):wi.lookAt(Za,Dr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(wi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),ks.child=t,this.dispatchEvent(ks),ks.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,_m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};Qe.DEFAULT_UP=new F(0,1,0);var Xe=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=cm(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ae.workingToColorSpace(un.copy(this),t),Math.round(ie(un.r*255,0,255))*65536+Math.round(ie(un.g*255,0,255))*256+Math.round(ie(un.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=ze){ae.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(ps),Yn.s===0&&(Yn.h=ps.h),ps.s===0&&(ps.h=Yn.h);let n=Pc(Yn.h,ps.h,e),s=Pc(Yn.s,ps.s,e),r=Pc(Yn.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Vt;Vt.NAMES=_f;var Zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jr=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new F,Ei=new F,kc=new F,Ti=new F,Gs=new F,Hs=new F,ld=new F,Gc=new F,Hc=new F,Vc=new F,Wc=new Ae,Xc=new Ae,qc=new Ae,Kr=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Ei.subVectors(n,e),kc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Ei),l=$n.dot(kc),c=Ei.dot(Ei),h=Ei.dot(kc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),qc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Ei.subVectors(t,e),$n.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Hs.subVectors(r,n),Gc.subVectors(t,n);let l=Gs.dot(Gc),c=Hs.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Hc.subVectors(t,s);let h=Gs.dot(Hc),u=Hs.dot(Hc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Gs,a);Vc.subVectors(t,r);let m=Gs.dot(Vc),x=Hs.dot(Vc);if(x>=0&&m<=x)return e.copy(r);let v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Hs,o);let p=h*x-m*u;if(p<=0&&u-h>=0&&m-x>=0)return ld.subVectors(r,s),o=(u-h)/(u-h+(m-x)),e.copy(s).addScaledVector(ld,o);let g=1/(p+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(Gs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),Ka.subVectors(this.max,Nr),Vs.subVectors(t.a,Nr),Ws.subVectors(t.b,Nr),Xs.subVectors(t.c,Nr),!Yc(Sm,Vs,Ws,Xs,Ka)))return!1;Wi.subVectors(Ws,Vs),Xi.subVectors(Xs,Ws),ms.subVectors(Vs,Xs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ms.z,ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ms.z,0,-ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ms.y,ms.x,0];return Yc(e,Vs,Ws,Xs,Ka)?(ja.crossVectors(Wi,Xi),e=[ja.x,ja.y,ja.z],Yc(e,Vs,Ws,Xs,Ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Ja=new ci,Vs=new F,Ws=new F,Xs=new F,Wi=new F,Xi=new F,ms=new F,Nr=new F,Ka=new F,ja=new F,gs=new F,Sm=[1,0,0,0,1,0,0,0,1];function Yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ge=new F,Qa=new Bt,bm=0,en=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.array)}};var jr=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},wm=new ci,Ur=new F,$c=new F,hi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add($c)),this.expandByPoint(Ur.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Em=0,Fn=new le,Zc=new Qe,qs=new F,Rn=new ci,Fr=new ci,ii=new F,to=new F,eo=new F,De=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(am(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,Rn.min),eo.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(eo)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(to.addVectors(Rn.min,Fr.min),eo.addVectors(Rn.max,Fr.max),Rn.expandByPoint(to),Rn.expandByPoint(eo)):(Rn.expandByPoint(Fr.min),Rn.expandByPoint(Fr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),ii.add(qs)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new F,l[I]=new F;let h=new F,u=new F,d=new F,m=new Bt,x=new Bt,v=new Bt,p=new F,g=new F;function y(I,T,D){c[I]=c[T]=c[D]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,D),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,T),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),x.sub(m),v.sub(m);let L=1/(x.x*v.y-v.x*x.y);isFinite(L)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(L),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-v.x).multiplyScalar(L),o[I].add(p),o[T].add(p),o[D].add(p),l[I].add(g),l[T].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,T=w.length;I<T;++I){let D=w[I],L=D.start,P=D.count;for(let N=L,q=Math.min(t.count,L+P);N<q;N+=3)y(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let S=new F,E=new F,_=new F,f=new F;function b(I){_.fromBufferAttribute(s,I),f.copy(_);let T=o[I];S.copy(T),S.sub(_.multiplyScalar(_.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),E.crossVectors(f,T);let L=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,L)}for(let I=0,T=n.count;I<T;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let g=0;g<h;g++)d[x++]=c[m++]}return new en(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new F,Tm=new F,Am=new $t,Jn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(Tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Am.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rm=0,Kn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=ur,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=xh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new F,Kc=new F,no=new F,io=new F,sr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),io.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),l=-io.dot(no),c=io.lengthSq(),h=Math.abs(1-a*a),u,d,m,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kc).addScaledVector(no,d),m}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,x=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,y=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(c),_=Math.abs(h),f,b,I,T,D,L,P,N,q,tt,$,ht;if(S>=E&&S>=_?(I=l,L=u,q=x,ht=g,l>=0?(f=c,b=h,T=d,D=m,P=v,N=p,tt=y,$=w):(f=h,b=c,T=m,D=d,P=p,N=v,tt=w,$=y)):E>=_?(I=c,L=d,q=v,ht=y,c>=0?(f=h,b=l,T=m,D=u,P=p,N=x,tt=w,$=g):(f=l,b=h,T=u,D=m,P=x,N=p,tt=g,$=w)):(I=h,L=m,q=p,ht=w,h>=0?(f=l,b=c,T=u,D=d,P=x,N=v,tt=g,$=y):(f=c,b=l,T=d,D=u,P=v,N=x,tt=y,$=g)),I===0)return null;let Z=f/I,ut=b/I,Et=1/I,Lt=T-Z*L,ot=D-ut*L,ct=P-Z*q,yt=N-ut*q,Rt=tt-Z*ht,Ut=$-ut*ht,bt=Rt*yt-Ut*ct,qt=Lt*Ut-ot*Rt,Ce=ct*ot-yt*Lt;if(s){if(bt<0||qt<0||Ce<0)return null}else if((bt<0||qt<0||Ce<0)&&(bt>0||qt>0||Ce>0))return null;let kt=bt+qt+Ce;if(kt===0)return null;let ee=Et*(bt*L+qt*q+Ce*ht);return(kt>0?ee<0:ee>0)?null:this.at(ee/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cd=new le,xs=new sr,so=new hi,hd=new F,ro=new F,ao=new F,oo=new F,ud=new F,dd=new F,fd=new F,lo=new Bt,co=new Bt,ho=new Bt,jc=new Ae,uo=new Ae,pd=new F,fo=new F,we=class extends Qe{constructor(t=new De,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){uo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(jc.fromBufferAttribute(a[c],e),o?uo.addScaledVector(jc,u):uo.addScaledVector(jc.sub(n),u))}n.add(uo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(so.containsPoint(xs.origin)===!1&&(xs.intersectSphere(so,hd)===null||xs.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(cd.copy(r).invert(),xs.copy(t.ray).applyMatrix4(cd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],g=a[p.materialIndex],y=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,E=w;S<E;S+=3){let _=o.getX(S),f=o.getX(S+1),b=o.getX(S+2);s=po(this,g,t,n,c,h,u,_,f,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=x,g=v;p<g;p+=3){let y=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);s=po(this,a,t,n,c,h,u,y,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],g=a[p.materialIndex],y=Math.max(p.start,m.start),w=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=y,E=w;S<E;S+=3){let _=S,f=S+1,b=S+2;s=po(this,g,t,n,c,h,u,_,f,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=x,g=v;p<g;p+=3){let y=p,w=p+1,S=p+2;s=po(this,a,t,n,c,h,u,y,w,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Cm(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;fo.copy(o),fo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ro),i.getVertexAttribute("position",l,ao),i.getVertexAttribute("position",c,oo);let h=Cm(i,t,e,n,ro,ao,oo,pd);if(h){let u=new F;Kr.getBarycoord(pd,ro,ao,oo,u),s&&(i.getVertexAttribute("uv",o,lo),i.getVertexAttribute("uv",l,co),i.getVertexAttribute("uv",c,ho),h.uv=new Bt().addScaledVector(lo,u.x).addScaledVector(co,u.y).addScaledVector(ho,u.z)),r&&(i.getVertexAttribute("uv1",o,lo),i.getVertexAttribute("uv1",l,co),i.getVertexAttribute("uv1",c,ho),h.uv1=new Bt().addScaledVector(lo,u.x).addScaledVector(co,u.y).addScaledVector(ho,u.z)),a&&(i.getVertexAttribute("normal",o,ud),i.getVertexAttribute("normal",l,dd),i.getVertexAttribute("normal",c,fd),h.normal=new F().addScaledVector(ud,u.x).addScaledVector(dd,u.y).addScaledVector(fd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Kr.getNormal(ro,ao,oo,d.normal),h.face=d,h.barycoord=u}return h}var ta=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new le,md=new le,mo=[],gd=new ci,Im=new le,Or=new we,Br=new hi,rr=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),gd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Br.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),md.multiplyMatrices(n,Ys),Or.matrixWorld=md,Or.raycast(t,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,ml,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new hi,Pm=new Bt(.5,.5),go=new F,Yi=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],x=r[8],v=r[9],p=r[10],g=r[11],y=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,g-x,E-y).normalize(),s[1].setComponents(c+a,m+h,g+x,E+y).normalize(),s[2].setComponents(c+o,m+u,g+v,E+w).normalize(),s[3].setComponents(c-o,m-u,g-v,E-w).normalize(),n)s[4].setComponents(l,d,p,S).normalize(),s[5].setComponents(c-l,m-d,g-p,E-S).normalize();else if(s[4].setComponents(c-l,m-d,g-p,E-S).normalize(),e===On)s[5].setComponents(c+l,m+d,g+p,E+S).normalize();else if(e===tr)s[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=Pm.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new le,zo=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ar=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new F,Go=new F,_d=new le,zr=new sr,xo=new hi,Qc=new F,vd=new F,Ho=class extends Qe{constructor(t=new De,e=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ko.fromBufferAttribute(e,s-1),Go.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ko.distanceTo(Go);t.setAttribute("lineDistance",new Zt(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,t.ray.intersectsSphere(xo)===!1)return;_d.copy(s).invert(),zr.copy(t.ray).applyMatrix4(_d);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=m,p=x-1;v<p;v+=c){let g=h.getX(v),y=h.getX(v+1),w=_o(this,t,zr,l,g,y,v);w&&e.push(w)}if(this.isLineLoop){let v=h.getX(x-1),p=h.getX(m),g=_o(this,t,zr,l,v,p,x-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=m,p=x-1;v<p;v+=c){let g=_o(this,t,zr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=_o(this,t,zr,l,x-1,m,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _o(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ko.fromBufferAttribute(o,s),Go.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Go,Qc,vd)>n)return;Qc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qc);if(!(c<t.near||c>t.far))return{distance:c,point:vd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var yd=new F,Md=new F,na=class extends Ho{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yd.fromBufferAttribute(e,s),Md.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yd.distanceTo(Md);t.setAttribute("lineDistance",new Zt(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var or=class extends Kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sd=new le,lh=new sr,vo=new hi,yo=new F,ia=class extends Qe{constructor(t=new De,e=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Sd.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Sd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=d,v=m;x<v;x++){let p=c.getX(x);yo.fromBufferAttribute(u,p),bd(yo,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=d,v=m;x<v;x++)yo.fromBufferAttribute(u,x),bd(yo,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bd(i,t,e,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<e){let l=new F;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var sa=class extends _n{constructor(t=[],e=Ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zn=class extends _n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends _n{constructor(t,e,n=jn,s,r,a,o=Ue,l=Ue,c,h=oi,u=1){if(h!==oi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ra=class extends Ii{constructor(t,e=jn,n=Ui,s,r,a=Ue,o=Ue,l,c=oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},aa=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function x(v,p,g,y,w,S,E,_,f,b,I){let T=S/f,D=E/b,L=S/2,P=E/2,N=_/2,q=f+1,tt=b+1,$=0,ht=0,Z=new F;for(let ut=0;ut<tt;ut++){let Et=ut*D-P;for(let Lt=0;Lt<q;Lt++){let ot=Lt*T-L;Z[v]=ot*y,Z[p]=Et*w,Z[g]=N,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[g]=_>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Lt/f),u.push(1-ut/b),$+=1}}for(let ut=0;ut<b;ut++)for(let Et=0;Et<f;Et++){let Lt=d+Et+q*ut,ot=d+Et+q*(ut+1),ct=d+(Et+1)+q*(ut+1),yt=d+(Et+1)+q*ut;l.push(Lt,ot,yt),l.push(ot,ct,yt),ht+=6}o.addGroup(m,ht,I),m+=ht,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oa=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vn=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],x=0,v=[],p=n/2,g=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(m,2));function y(){let S=new F,E=new F,_=0,f=(e-t)/n;for(let b=0;b<=r;b++){let I=[],T=b/r,D=T*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,N=P*l+o,q=Math.sin(N),tt=Math.cos(N);E.x=D*q,E.y=-T*n+p,E.z=D*tt,u.push(E.x,E.y,E.z),S.set(q,f,tt).normalize(),d.push(S.x,S.y,S.z),m.push(P,1-T),I.push(x++)}v.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let T=v[I][b],D=v[I+1][b],L=v[I+1][b+1],P=v[I][b+1];(t>0||I!==0)&&(h.push(T,D,P),_+=3),(e>0||I!==r-1)&&(h.push(D,L,P),_+=3)}c.addGroup(g,_,0),g+=_}function w(S){let E=x,_=new Bt,f=new F,b=0,I=S===!0?t:e,T=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*T,0),d.push(0,T,0),m.push(.5,.5),x++;let D=x;for(let L=0;L<=s;L++){let N=L/s*l+o,q=Math.cos(N),tt=Math.sin(N);f.x=I*tt,f.y=p*T,f.z=I*q,u.push(f.x,f.y,f.z),d.push(0,T,0),_.x=q*.5+.5,_.y=tt*.5*T+.5,m.push(_.x,_.y),x++}for(let L=0;L<s;L++){let P=E+L,N=D+L;S===!0?h.push(N,N+1,P):h.push(N+1,N,P),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pi=class i extends vn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},la=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new F,S=new F,E=new F;for(let _=0;_<e.length;_+=3)m(e[_+0],w),m(e[_+1],S),m(e[_+2],E),l(w,S,E,y)}function l(y,w,S,E){let _=E+1,f=[];for(let b=0;b<=_;b++){f[b]=[];let I=y.clone().lerp(S,b/_),T=w.clone().lerp(S,b/_),D=_-b;for(let L=0;L<=D;L++)L===0&&b===_?f[b][L]=I:f[b][L]=I.clone().lerp(T,L/D)}for(let b=0;b<_;b++)for(let I=0;I<2*(_-b)-1;I++){let T=Math.floor(I/2);I%2===0?(d(f[b][T+1]),d(f[b+1][T]),d(f[b][T])):(d(f[b][T+1]),d(f[b+1][T+1]),d(f[b+1][T]))}}function c(y){let w=new F;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(y),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let y=new F;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let S=p(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(S,1-E)}x(),u()}function u(){for(let y=0;y<a.length;y+=6){let w=a[y+0],S=a[y+2],E=a[y+4],_=Math.max(w,S,E),f=Math.min(w,S,E);_>.9&&f<.1&&(w<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,w){let S=y*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function x(){let y=new F,w=new F,S=new F,E=new F,_=new Bt,f=new Bt,b=new Bt;for(let I=0,T=0;I<r.length;I+=9,T+=6){y.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),_.set(a[T+0],a[T+1]),f.set(a[T+2],a[T+3]),b.set(a[T+4],a[T+5]),E.copy(y).add(w).add(S).divideScalar(3);let D=p(E);v(_,T+0,y,D),v(f,T+2,w,D),v(b,T+4,S,D)}}function v(y,w,S,E){E<0&&y.x===1&&(a[w]=y.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ca=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new le;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vo=class extends ha{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var wd=new F,Ed=new F,th=new Bh,eh=new Bh,nh=new Bh,Li=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ed.subVectors(s[0],s[1]).add(s[0]),c=Ed);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),th.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,p),eh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,p),nh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),eh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),nh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(th.calc(l),eh.calc(l),nh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Td(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Lm(i,t){let e=1-i;return e*e*t}function Dm(i,t){return 2*(1-i)*i*t}function Nm(i,t){return i*i*t}function kr(i,t,e,n){return Lm(i,t)+Dm(i,e)+Nm(i,n)}function Um(i,t){let e=1-i;return e*e*e*t}function Fm(i,t){let e=1-i;return 3*e*e*i*t}function Om(i,t){return 3*(1-i)*i*i*t}function Bm(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return Um(i,t)+Fm(i,e)+Om(i,n)+Bm(i,s)}var Wo=class extends kn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends kn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(t,s.x,r.x,a.x,o.x),Gr(t,s.y,r.y,a.y,o.y),Gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends kn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends kn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends kn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends kn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y),kr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Td(o,l.x,c.x,h.x,u.x),Td(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},zm=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:Li,CubicBezierCurve:Wo,CubicBezierCurve3:Xo,EllipseCurve:ha,LineCurve:qo,LineCurve3:Yo,QuadraticBezierCurve:$o,QuadraticBezierCurve3:ua,SplineCurve:Zo});var Di=class i extends la{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ui=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],x=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let w=0;w<c;w++){let S=w*u-r;x.push(S,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let w=y+c*g,S=y+c*(g+1),E=y+1+c*(g+1),_=y+1+c*g;m.push(w,S,_),m.push(S,E,_)}this.setIndex(m),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vs=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,m=[],x=[],v=[],p=[];for(let g=0;g<=n;g++){let y=[],w=g/n,S=a+w*o,E=t*Math.cos(S),_=Math.sqrt(t*t-E*E),f=0;g===0&&a===0?f=.5/e:g===n&&l===Math.PI&&(f=-.5/e);for(let b=0;b<=e;b++){let I=b/e,T=s+I*r;u.x=-_*Math.cos(T),u.y=E,u.z=_*Math.sin(T),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(I+f,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],S=h[g][y],E=h[g+1][y],_=h[g+1][y+1];(g!==0||a>0)&&m.push(w,S,_),(g!==n-1||l<Math.PI)&&m.push(S,E,_)}this.setIndex(m),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var da=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,m=new F,x=new F;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let g=0;g<=s;g++){let y=g/s*r;m.x=(t+e*Math.cos(p))*Math.cos(y),m.y=(t+e*Math.cos(p))*Math.sin(y),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),x.subVectors(m,d).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,S=(s+1)*v+p;l.push(g,y,S),l.push(y,w,S)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ys=class i extends De{constructor(t=new ua(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Bt,h=new F,u=[],d=[],m=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(m,2));function v(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),y(),g()}function p(w){h=t.getPointAt(w/e,h);let S=a.normals[w],E=a.binormals[w];for(let _=0;_<=s;_++){let f=_/s*Math.PI*2,b=Math.sin(f),I=-Math.cos(f);l.x=I*S.x+b*E.x,l.y=I*S.y+b*E.y,l.z=I*S.z+b*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){let E=(s+1)*(w-1)+(S-1),_=(s+1)*w+(S-1),f=(s+1)*w+S,b=(s+1)*(w-1)+S;x.push(E,_,b),x.push(_,f,b)}}function y(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)c.x=w/e,c.y=S/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new zm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ad(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var vf={clone:As,merge:fn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fa=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ni=class extends Kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-n;break;case oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,l=2*n-e;break;case oh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,g=-d*p+2*d*v-d*x,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*x+1,w=(-1-m)*p+(1.5+m)*v+.5*x,S=m*p-m*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+w*a[l+E]+S*a[u+E];return r}},tl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},el=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),v=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*x;return r}let d=o*2,m=t-1;for(let x=0;x!==o;++x){let v=a[c+x],p=a[l+x],g=m*d+x*2,y=u[g],w=u[g+1],S=t*d+x*2,E=h[S],_=h[S+1],f=Wm(n,e,y,E,s);r[x]=yf(f,v,w,_,p)}return r}};function yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let x=0;x!==n;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Cd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Uo;var Zi=class extends In{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Hr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Hr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="vector";var ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],x=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ih=new le,Id=new F,Pd=new F,ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new F,bo=new Sn,si=new F,ga=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(So,bo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new F,Ld=new Bt,Dd=new Bt,dn=class extends ga{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ld,Dd),e.subVectors(Dd,Ld)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ch=class extends ma{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=qr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},xa=class extends lr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var _a=class extends ga{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hh=class extends ma{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,cr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new dn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new dn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new dn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new dn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new dn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},cl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kh="\\[\\]\\.:\\/",Xm=new RegExp("["+kh+"]","g"),Gh="[^"+kh+"]",qm="[^"+kh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",Gh),$m=/(WCOD+)?/.source.replace("WCOD",qm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Km=new RegExp("^"+Ym+$m+Zm+Jm+"$"),jm=["material","materials","bones","map"],wo=["__proto__","constructor","prototype"],uh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(t){let e=Km.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(wo.includes(n)||wo.includes(e.objectIndex)||wo.includes(s)||wo.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=uh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uy=new Float32Array(1);var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Hh(i,t,e,n){let s=Qm(n);switch(e){case Ih:return i*t;case ml:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case ba:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case wl:case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case Aa:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qm(i){switch(i){case bn:case Th:return{byteLength:1,components:1};case dr:case Ah:case Qn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case jn:case dl:case Pn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let x=1;x<d.length;x++){let v=d[m],p=d[x];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++m,d[m]=p)}d.length=m+1;for(let x=0,v=d.length;x<v;x++){let p=d[x];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y0=`#ifdef USE_ANISOTROPY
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
#endif`,$0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Q0=`uniform sampler2D dfgLUT;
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,bx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:d0,beginnormal_vertex:f0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:b0,color_vertex:w0,common:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:I0,colorspace_fragment:P0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:N0,envmap_pars_fragment:U0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Y0,envmap_vertex:O0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:k0,fog_pars_fragment:G0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:$0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:K0,lights_physical_fragment:j0,lights_physical_pars_fragment:Q0,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,lightprobes_pars_fragment:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:_g,normal_fragment_begin:vg,normal_fragment_maps:yg,normal_pars_fragment:Mg,normal_pars_vertex:Sg,normal_vertex:bg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Ig,premultiplied_alpha_fragment:Pg,project_vertex:Lg,dithering_fragment:Dg,dithering_pars_fragment:Ng,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Og,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:kg,skinbase_vertex:Gg,skinning_pars_vertex:Hg,skinning_vertex:Vg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:$g,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:Kg,uv_pars_vertex:jg,uv_vertex:Qg,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:_x,meshmatcap_vert:vx,meshmatcap_frag:yx,meshnormal_vert:Mx,meshnormal_frag:Sx,meshphong_vert:bx,meshphong_frag:wx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Ix,shadow_vert:Px,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Nx},Da=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:bs});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Es&&(e.minFilter=xn),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new we(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,t,e){return new Da(i,{minFilter:Es,generateMipmaps:t,type:Qn,colorSpace:Vr,depthBuffer:e})}function mr(i,t,e){return new di({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:qe,blending:bs,depthTest:!1,depthWrite:!1})}function Sf(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,wf=256,Fx=512,Xh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zl(6/r),16),Ux),o=Math.min(2*a,wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ql(a,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ox());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===Qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),wf),Fx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ox(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},gi={basic:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:fn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:fn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:fn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:fn([Ct.points,Ct.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:fn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:fn([Ct.common,Ct.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:fn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:fn([Ct.sprite,Ct.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:fn([Ct.common,Ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:fn([Ct.lights,Ct.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};gi.physical={uniforms:fn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Jl={r:0,b:0,g:0},Bx=new le,Wf=new $t;Wf.set(-1,0,0,0,1,0,0,0,1);function zx(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,x=null;function v(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let f=_.mapping;(f===Ui||f===Qi||f===Ma||f===Sa)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(E):_=t.get(_)}return _}function p(E){let _=E.background,f=m.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(E,f));let b=E.backgroundBlurriness;if(f.texture!==_||f.version!==_.pmremVersion||f.blurriness!==b){let I=_.image;if(!(I&&(_.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Xh(i)),f.renderTarget=x.fromTexture(_,b,f.renderTarget),f.texture!==_&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),_.addEventListener("dispose",f.onTextureDispose),f.texture=_),f.version=_.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function g(E){let _=!1,f=v(E);f===null?w(a,o):f&&f.isColor&&(w(f,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,_){let f=v(_);f&&f.isCubeTexture?(c===void 0&&(c=new we(new Be(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:As(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(_.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wf),c.material.toneMapped=ae.getTransfer(f.colorSpace)!==_e,(h!==f||u!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new we(new ui(2,2),new di({name:"BackgroundMaterial",uniforms:As(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(f.colorSpace)!==_e,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||u!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,u=f.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,_){E.getRGB(Jl,zh(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,_,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:g,addToRenderList:y,dispose:S}}function kx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,L,P,N,q){let tt=!1,$=u(D,N,P,L);r!==$&&(r=$,c(r.object)),tt=m(D,N,P,q),tt&&x(D,N,P,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,S(D,L,P,N),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,L,P,N){let q=N.wireframe===!0,tt=n[L.id];tt===void 0&&(tt={},n[L.id]=tt);let $=D.isInstancedMesh===!0?D.id:0,ht=tt[$];ht===void 0&&(ht={},tt[$]=ht);let Z=ht[P.id];Z===void 0&&(Z={},ht[P.id]=Z);let ut=Z[q];return ut===void 0&&(ut=d(l()),Z[q]=ut),ut}function d(D){let L=[],P=[],N=[];for(let q=0;q<e;q++)L[q]=0,P[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:N,object:D,attributes:{},index:null}}function m(D,L,P,N){let q=r.attributes,tt=L.attributes,$=0,ht=P.getAttributes();for(let Z in ht)if(ht[Z].location>=0){let Et=q[Z],Lt=tt[Z];if(Lt===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Lt=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Lt=D.instanceColor)),Et===void 0||Et.attribute!==Lt||Lt&&Et.data!==Lt.data)return!0;$++}return r.attributesNum!==$||r.index!==N}function x(D,L,P,N){let q={},tt=L.attributes,$=0,ht=P.getAttributes();for(let Z in ht)if(ht[Z].location>=0){let Et=tt[Z];Et===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(Et=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(Et=D.instanceColor));let Lt={};Lt.attribute=Et,Et&&Et.data&&(Lt.data=Et.data),q[Z]=Lt,$++}r.attributes=q,r.attributesNum=$,r.index=N}function v(){let D=r.newAttributes;for(let L=0,P=D.length;L<P;L++)D[L]=0}function p(D){g(D,0)}function g(D,L){let P=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;P[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),q[D]!==L&&(i.vertexAttribDivisor(D,L),q[D]=L)}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let P=0,N=L.length;P<N;P++)L[P]!==D[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function w(D,L,P,N,q,tt,$){$===!0?i.vertexAttribIPointer(D,L,P,q,tt):i.vertexAttribPointer(D,L,P,N,q,tt)}function S(D,L,P,N){v();let q=N.attributes,tt=P.getAttributes(),$=L.defaultAttributeValues;for(let ht in tt){let Z=tt[ht];if(Z.location>=0){let ut=q[ht];if(ut===void 0&&(ht==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),ht==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor)),ut!==void 0){let Et=ut.normalized,Lt=ut.itemSize,ot=t.get(ut);if(ot===void 0)continue;let ct=ot.buffer,yt=ot.type,Rt=ot.bytesPerElement,Ut=yt===i.INT||yt===i.UNSIGNED_INT||ut.gpuType===dl;if(ut.isInterleavedBufferAttribute){let bt=ut.data,qt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Ce=ut.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let kt=0;kt<Z.locationSize;kt++)g(Z.location+kt,bt.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let kt=0;kt<Z.locationSize;kt++)p(Z.location+kt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let kt=0;kt<Z.locationSize;kt++)w(Z.location+kt,Lt/Z.locationSize,yt,Et,qt*Rt,(Ce+Lt/Z.locationSize*kt)*Rt,Ut)}else{if(ut.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)g(Z.location+bt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let bt=0;bt<Z.locationSize;bt++)p(Z.location+bt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let bt=0;bt<Z.locationSize;bt++)w(Z.location+bt,Lt/Z.locationSize,yt,Et,Lt*Rt,Lt/Z.locationSize*bt*Rt,Ut)}}else if($!==void 0){let Et=$[ht];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(Z.location,Et);break;case 3:i.vertexAttrib3fv(Z.location,Et);break;case 4:i.vertexAttrib4fv(Z.location,Et);break;default:i.vertexAttrib1fv(Z.location,Et)}}}}y()}function E(){I();for(let D in n){let L=n[D];for(let P in L){let N=L[P];for(let q in N){let tt=N[q];for(let $ in tt)h(tt[$].object),delete tt[$];delete N[q]}}delete n[D]}}function _(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let P in L){let N=L[P];for(let q in N){let tt=N[q];for(let $ in tt)h(tt[$].object),delete tt[$];delete N[q]}}delete n[D.id]}function f(D){for(let L in n){let P=n[L];for(let N in P){let q=P[N];if(q[D.id]===void 0)continue;let tt=q[D.id];for(let $ in tt)h(tt[$].object),delete tt[$];delete q[D.id]}}}function b(D){for(let L in n){let P=n[L],N=D.isInstancedMesh===!0?D.id:0,q=P[N];if(q!==void 0){for(let tt in q){let $=q[tt];for(let ht in $)h($[ht].object),delete $[ht];delete q[tt]}delete P[N],Object.keys(P).length===0&&delete n[L]}}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function Gx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==ti&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let b=f===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==bn&&f!==Pn&&!b&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:_}}function Vx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let x=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,S=g.clippingState||null;l.value=S,S=h(x,d,w,m);for(let E=0;E!==w;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,x){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,x!==!0||p===null){let g=m+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,S=m;w!==v;++w,S+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Ef=256,Wx=3,Xx=20,Xf=256,qf=16,qx=3,Yx=new F,$x=new Vt,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor($x));let p=new cr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ef,Zl(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===Qi?this._setSize(t.image.length===0?Ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ql(t,!1,!1),n=Math.log2(t)-Wx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Xf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Zx(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xf}u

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
	`)}function Jx(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qf}},`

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
	`)}function Kx(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function jx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Ma||m===Sa)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new Da(x.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,x=m===Ma||m===Sa,v=m===Ui||m===Qi;if(x||v){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new pr(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return x&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new pr(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,m){return m===Ma?d.mapping=Ui:m===Sa&&(d.mapping=Qi),d}function l(d){let m=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function t_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(x){let v=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,w=p.count>=65535?Qr:jr,S=new w(Math.ceil(y/3)*6,1),E=S.array;if(v!==null){let f=v.array;g=v.version;for(let b=0,I=0;b<y;b+=3){let T=f[b+0],D=f[b+1],L=f[b+2];E[I++]=T,E[I++]=D,E[I++]=D,E[I++]=L,E[I++]=L,E[I++]=T}}else{g=p.version;for(let f=0,b=0;f<y;f+=3){let I=f+0,T=f+1,D=f+2;E[b++]=I,E[b++]=T,E[b++]=T,E[b++]=D,E[b++]=D,E[b++]=I}}S.version=g;let _=r.get(x);_&&t.remove(_),r.set(x,S)}function d(x){let v=r.get(x);if(v){let p=x.index;p!==null&&v.version<p.version&&u(x)}else u(x);return r.get(x)}function m(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function e_(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let v=0;for(let p=0;p<m;p++)v+=d[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;m===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*E*4*u),f=new Yr(_,S,E,u);f.type=Pn,f.needsUpdate=!0;let b=w*4;for(let T=0;T<u;T++){let D=p[T],L=g[T],P=y[T],N=S*E*4*T;for(let q=0;q<D.count;q++){let tt=q*b;m===!0&&(s.fromBufferAttribute(D,q),_[N+tt+0]=s.x,_[N+tt+1]=s.y,_[N+tt+2]=s.z,_[N+tt+3]=0),x===!0&&(s.fromBufferAttribute(L,q),_[N+tt+4]=s.x,_[N+tt+5]=s.y,_[N+tt+6]=s.z,_[N+tt+7]=0),v===!0&&(s.fromBufferAttribute(P,q),_[N+tt+8]=s.x,_[N+tt+9]=s.y,_[N+tt+10]=s.z,_[N+tt+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:f,size:new Bt(S,E)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var r_={[_h]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function a_(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new De;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new we(h,u),m=new _a(-1,1,1,-1,0,1),x=null,v=null,p=!1,g,y=null,w=[],S=!1,E=performance.now();this.setSize=function(_,f){a.setSize(_,f),o!==null&&o.setSize(_,f),l!==null&&l.setSize(_,f);for(let b=0;b<w.length;b++){let I=w[b];I.setSize&&I.setSize(_,f)}},this.setEffects=function(_){w=_,S=w.length>0&&w[0].isRenderPass===!0;let f=a.width,b=a.height;w.length>0&&o===null&&(o=new Cn(f,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(f,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ii(f,b),r===!0&&(c.format=pi,c.type=Ts)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<w.length;T++){let D=w[T];D.setSize&&D.setSize(f,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,f){if(p||_.toneMapping===fi&&w.length===0)return!1;if(y=f,f!==null){let b=f.width,I=f.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return S===!1&&_.setRenderTarget(a),g=_.toneMapping,_.toneMapping=fi,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=g,p=!0;let f=performance.now(),b=(f-E)/1e3;E=f;let I=a,T=o;for(let D=0;D<w.length;D++){let L=w[D];L.enabled!==!1&&(L.render(_,T,I,b),L.needsSwap!==!1&&(I=T,T=T===o?l:o))}if(x!==_.outputColorSpace||v!==_.toneMapping){x=_.outputColorSpace,v=_.toneMapping,u.defines={},ae.getTransfer(x)===_e&&(u.defines.SRGB_TRANSFER="");let D=r_[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,_.setRenderTarget(y),_.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Yf=new _n,$f=new Ii(1,1),Zf=new ra(1),Jf=new Yr,Kf=new Bo,jf=new sa,Tf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),If=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ec(i,t){let e=Af[t];e===void 0&&(e=new Int32Array(t),Af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;If.set(n),i.uniformMatrix2fv(this.addr,!1,If),$e(e,n)}}function d_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),$e(e,n)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),$e(e,n)}}function p_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function __(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function nc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc($f):r=Yf,e.setTexture2D(t||r,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kf,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(Zf):r=jf,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jf,s)}function T_(i){switch(i){case 5126:return o_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return E_}}function A_(i,t){i.uniform1fv(this.addr,t)}function R_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function C_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function I_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function P_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N_(i,t){i.uniform1iv(this.addr,t)}function U_(i,t){i.uniform2iv(this.addr,t)}function F_(i,t){i.uniform3iv(this.addr,t)}function O_(i,t){i.uniform4iv(this.addr,t)}function B_(i,t){i.uniform1uiv(this.addr,t)}function z_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function G_(i,t){i.uniform4uiv(this.addr,t)}function H_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nc($f):a=Yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function W_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nc(Zf):a=jf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X_(i,t,e){let n=this.cache,s=t.length,r=ec(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jf,r[a])}function q_(i){switch(i){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return I_;case 35674:return P_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return k_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T_(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function Y_(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),a=Vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pf(e,c===void 0?new qh(o,i,t):new Yh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new $h(o),Pf(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $_=37297,Z_=0;function J_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Df=new $t;function K_(i){ae._getMatrix(Df,ae.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(t),o)}else return r}function j_(i,t){let e=K_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q_={[_h]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[ya]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function tv(i,t){let e=Q_[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new F;function ev(){ae.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function iv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(i){return i.replace(rv,av)}function av(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zh(e)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(ov,lv)}function lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var cv={[Ss]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function hv(i){return cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uv={[Qi]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fv={[hl]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fv[i.combine]||"ENVMAP_BLENDING_NONE"}function mv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(e),u=pv(e),d=nv(e),m=iv(r),x=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(La).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(La).join(`
`),p.length>0&&(p+=`
`)):(v=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==fi?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,j_("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Zh(a),a=Uf(a,e),a=Ff(a,e),o=Zh(o),o=Uf(o,e),o=Ff(o,e),a=Of(a),o=Of(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+a,w=g+p+o,S=Lf(s,s.VERTEX_SHADER,y),E=Lf(s,s.FRAGMENT_SHADER,w);s.attachShader(x,S),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",N=D.trim(),q=L.trim(),tt=P.trim(),$=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,E);else{let Z=Nf(s,S,"vertex"),ut=Nf(s,E,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+Z+`
`+ut)}else N!==""?Ht("WebGLProgram: Program Info Log:",N):(q===""||tt==="")&&(ht=!1);ht&&(T.diagnostics={runnable:$,programLog:N,vertexShader:{log:q,prefix:v},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(S),s.deleteShader(E),f=new fr(s,x),b=sv(s,x)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,$_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var gv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}};function xv(i){return i===ts||i===Aa||i===Ra}function _v(i,t,e,n,s,r){let a=new $r,o=new Jh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,b,I,T,D,L){let P=T.fog,N=D.geometry,q=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,tt=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,$=t.get(f.envMap||q,tt),ht=d[f.type],Z=n.precision;f.precision!==null&&(Z=n.getMaxPrecision(f.precision),Z!==f.precision&&Ht("WebGLProgram.getParameters:",f.precision,"not supported, using",Z,"instead."));let ut=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Et=ut!==void 0?ut.length:0,Lt=0;N.morphAttributes.position!==void 0&&(Lt=1),N.morphAttributes.normal!==void 0&&(Lt=2),N.morphAttributes.color!==void 0&&(Lt=3);let ot,ct,yt,Rt;if(ht){let Y=gi[ht];ot=Y.vertexShader,ct=Y.fragmentShader}else{ot=f.vertexShader,ct=f.fragmentShader;let Y=o.getVertexShaderStage(f),at=o.getFragmentShaderStage(f);o.update(f,Y,at),yt=Y.id,Rt=at.id}let Ut=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,Ce=D.isBatchedMesh===!0,kt=!!f.map,ee=!!f.matcap,ye=!!$,Kt=ye&&$.isPMREMTexture===!0,Se=!!f.aoMap,de=!!f.lightMap,Ie=!!f.bumpMap&&f.wireframe===!1,Me=!!f.normalMap,an=!!f.displacementMap,Ne=!!f.emissiveMap,Je=!!f.metalnessMap,Ke=!!f.roughnessMap,ke=f.anisotropy>0,H=f.clearcoat>0,on=f.diffuseRoughness>0,C=f.dispersion>0,O=f.retroreflectivity>0,B=f.iridescence>0,dt=f.sheen>0,st=f.transmission>0,_t=ke&&!!f.anisotropyMap,R=H&&!!f.clearcoatMap,M=H&&!!f.clearcoatNormalMap,z=H&&!!f.clearcoatRoughnessMap,Q=on&&!!f.diffuseRoughnessMap,K=B&&!!f.iridescenceMap,gt=B&&!!f.iridescenceThicknessMap,vt=dt&&!!f.sheenColorMap,it=dt&&!!f.sheenRoughnessMap,lt=!!f.specularMap,St=!!f.specularColorMap,It=!!f.specularIntensityMap,U=st&&!!f.transmissionMap,rt=st&&!!f.thicknessMap,pt=!!f.gradientMap,W=!!f.alphaMap,et=f.alphaTest>0,mt=!!f.alphaHash,Dt=!!f.extensions,ft=fi;f.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ft=i.toneMapping);let k=Kt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,X={shaderID:ht,shaderType:f.type,shaderName:f.name,vertexShader:ot,fragmentShader:ct,defines:f.defines,customVertexShaderID:yt,customFragmentShaderID:Rt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Z,batching:Ce,batchingColor:Ce&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,outputColorSpace:Ut===null?i.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:kt,matcap:ee,envMap:ye,envMapMode:ye&&$.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?k.length-1:null,envMapSize:Kt?k[0].width:null,aoMap:Se,lightMap:de,bumpMap:Ie,normalMap:Me,displacementMap:an,emissiveMap:Ne,normalMapObjectSpace:Me&&f.normalMapType===af,normalMapTangentSpace:Me&&f.normalMapType===Ca,packedNormalMap:Me&&f.normalMapType===Ca&&xv(f.normalMap.format),metalnessMap:Je,roughnessMap:Ke,anisotropy:ke,anisotropyMap:_t,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:on,diffuseRoughnessMap:Q,dispersion:C,retroreflection:O,iridescence:B,iridescenceMap:K,iridescenceThicknessMap:gt,sheen:dt,sheenColorMap:vt,sheenRoughnessMap:it,specularMap:lt,specularColorMap:St,specularIntensityMap:It,transmission:st,transmissionMap:U,thicknessMap:rt,gradientMap:pt,opaque:f.transparent===!1&&f.blending===ur&&f.alphaToCoverage===!1,alphaMap:W,alphaTest:et,alphaHash:mt,combine:f.combine,mapUv:kt&&m(f.map.channel),aoMapUv:Se&&m(f.aoMap.channel),lightMapUv:de&&m(f.lightMap.channel),bumpMapUv:Ie&&m(f.bumpMap.channel),normalMapUv:Me&&m(f.normalMap.channel),displacementMapUv:an&&m(f.displacementMap.channel),emissiveMapUv:Ne&&m(f.emissiveMap.channel),metalnessMapUv:Je&&m(f.metalnessMap.channel),roughnessMapUv:Ke&&m(f.roughnessMap.channel),anisotropyMapUv:_t&&m(f.anisotropyMap.channel),clearcoatMapUv:R&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(f.sheenRoughnessMap.channel),specularMapUv:lt&&m(f.specularMap.channel),specularColorMapUv:St&&m(f.specularColorMap.channel),specularIntensityMapUv:It&&m(f.specularIntensityMap.channel),transmissionMapUv:U&&m(f.transmissionMap.channel),thicknessMapUv:rt&&m(f.thicknessMap.channel),alphaMapUv:W&&m(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||ke),vertexNormals:!!N.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(kt||W),fog:!!P,useFog:f.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||N.attributes.normal===void 0&&Me===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Lt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Y=>Y.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:kt&&f.map.isVideoTexture===!0&&ae.getTransfer(f.map.colorSpace)===_e,decodeVideoTextureEmissive:Ne&&f.emissiveMap.isVideoTexture===!0&&ae.getTransfer(f.emissiveMap.colorSpace)===_e,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===qe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Dt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&f.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return X.vertexUv1s=l.has(1),X.vertexUv2s=l.has(2),X.vertexUv3s=l.has(3),l.clear(),X}function v(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let I in f.defines)b.push(I),b.push(f.defines[I]);return f.isRawShaderMaterial===!1&&(p(b,f),g(b,f)),b.push(f.customProgramCacheKey),b.join()}function p(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function g(f,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function y(f){let b=d[f.type],I;if(b){let T=gi[b];I=vf.clone(T.uniforms)}else I=f.uniforms;return I}function w(f,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new mv(i,b,f,s),c.push(I),h.set(b,I)),I}function S(f){if(--f.usedTimes===0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function E(f){o.remove(f)}function _(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:_}}function vv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,x,v,p,g){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},i[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=x,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=g),t++,y}function l(d,m,x,v,p,g,y){y.reversedDepth===!0&&(p=-p);let w=o(d,m,x,v,p,g);x.transmission>0?n.push(w):x.transparent===!0?s.push(w):e.push(w)}function c(d,m,x,v,p,g){let y=o(d,m,x,v,p,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,m){e.length>1&&e.sort(d||yv),n.length>1&&n.sort(m||zf),s.length>1&&s.sort(m||zf)}function u(){for(let d=t,m=i.length;d<m;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Mv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kf,i.set(n,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Vt};break;case"SpotLight":e={position:new F,direction:new F,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wv=0;function Ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tv(i){let t=new Sv,e=bv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new le,a=new le;function o(c){let h=0,u=0,d=0,m=0,x=0,v=0,p=0,g=0,y=0,w=0,S=0,E=0,_=0,f=0,b=0,I=0;c.sort(Ev);for(let D=0,L=c.length;D<L;D++){let P=c[D],N=P.color,q=P.intensity,tt=P.distance,$=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?$=P.shadow.map.texture:$=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*q,u+=N.g*q,d+=N.b*q;else if(P.isSunLight){let ht=t.get(P);if(ht.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,ut=e.get(P);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[x]=ut,n.sunShadowMap[x]=$;let Et=Z.getViewportCount();for(let Lt=0;Lt<Et;Lt++)n.sunShadowMatrix[v+Lt]=Z.getMatrix(Lt),n.sunShadowCascade[v+Lt]=Z._cascadeData[Lt];v+=Et,x++}n.sun[m]=ht,m++}else if(P.isDirectionalLight){let ht=t.get(P);if(ht.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,ut=e.get(P);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.directionalShadow[p]=ut,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=ht,p++}else if(P.isSpotLight){let ht=t.get(P);ht.position.setFromMatrixPosition(P.matrixWorld),ht.color.copy(N).multiplyScalar(q),ht.distance=tt,ht.coneCos=Math.cos(P.angle),ht.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ht.decay=P.decay,n.spot[y]=ht;let Z=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,Z.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[y]=Z.matrix,P.castShadow){let ut=e.get(P);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.spotShadow[y]=ut,n.spotShadowMap[y]=$,f++}y++}else if(P.isRectAreaLight){let ht=t.get(P);ht.color.copy(N).multiplyScalar(q),ht.halfWidth.set(P.width*.5,0,0),ht.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=ht,w++}else if(P.isPointLight){let ht=t.get(P);if(ht.color.copy(P.color).multiplyScalar(P.intensity),ht.distance=P.distance,ht.decay=P.decay,P.castShadow){let Z=P.shadow,ut=e.get(P);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,ut.shadowCameraNear=Z.camera.near,ut.shadowCameraFar=Z.camera.far,n.pointShadow[g]=ut,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=ht,g++}else if(P.isHemisphereLight){let ht=t.get(P);ht.skyColor.copy(P.color).multiplyScalar(q),ht.groundColor.copy(P.groundColor).multiplyScalar(q),n.hemi[S]=ht,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==m||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==w||T.hemiLength!==S||T.numSunShadows!==x||T.numDirectionalShadows!==E||T.numPointShadows!==_||T.numSpotShadows!==f||T.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,T.sunLength=m,T.directionalLength=p,T.pointLength=g,T.spotLength=y,T.rectAreaLength=w,T.hemiLength=S,T.numSunShadows=x,T.numDirectionalShadows=E,T.numPointShadows=_,T.numSpotShadows=f,T.numSpotMaps=b,n.version=wv++)}function l(c,h){let u=0,d=0,m=0,x=0,v=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Gf(i){let t=new Tv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Av(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(i),t.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`,Iv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Pv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hf=new le,Pa=new F,Wh=new F;function Lv(i,t,e){let n=new Yi,s=new Bt,r=new Bt,a=new Ae,o=new Ko,l=new jo,c={},h=e.maxTextureSize,u={[ji]:qe,[qe]:ji,[Gn]:Gn},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new De;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let g=this.type;this.render=function(_,f,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Fd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(bs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=g!==this.type;P&&f.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=_.length;N<q;N++){let tt=_[N],$=tt.shadow;if($===void 0){Ht("WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ht=$.getFrameExtents();s.multiply(ht),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,$.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Z,$.map===null||P===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===hr){if(tt.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Cn(s.x,s.y,{format:ts,type:Qn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),$.map.texture.name=tt.name+".shadowMap",$.map.depthTexture=new Ii(s.x,s.y,Pn),$.map.depthTexture.name=tt.name+".shadowMapDepth",$.map.depthTexture.format=oi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ue,$.map.depthTexture.magFilter=Ue}else tt.isPointLight?($.map=new Da(s.x),$.map.depthTexture=new ra(s.x,jn)):($.map=new Cn(s.x,s.y),$.map.depthTexture=new Ii(s.x,s.y,jn)),$.map.depthTexture.name=tt.name+".shadowMap",$.map.depthTexture.format=oi,this.type===Ss?($.map.depthTexture.compareFunction=Z?Dh:Lh,$.map.depthTexture.minFilter=xn,$.map.depthTexture.magFilter=xn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ue,$.map.depthTexture.magFilter=Ue);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ut=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();tt.isPointLight!==!0&&$.updateMatrices(tt,b);let Et=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let Lt=0;Lt<ut;Lt++){let ot=$.getCamera(Lt);if(tt.isPointLight){let ct=$.camera,yt=$.matrix,Rt=tt.distance||ct.far;Rt!==ct.far&&(ct.far=Rt,ct.updateProjectionMatrix()),Pa.setFromMatrixPosition(tt.matrixWorld),ct.position.copy(Pa),Wh.copy(ct.position),Wh.add(Iv[Lt]),ct.up.copy(Pv[Lt]),ct.lookAt(Wh),ct.updateMatrixWorld(),yt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Hf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Hf,ct.coordinateSystem,ct.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget($.map),i.clear());let ct=$.getViewport(Lt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),L.viewport(a)}n=$.getFrustum(Lt),S(f,b,ot,tt,Et,this.type)}$.isPointLightShadow!==!0&&this.type===hr&&y($,b),$.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,T,D)};function y(_,f){let b=t.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new Cn(s.x,s.y,{format:ts,type:Qn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(f,null,b,d,v,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(f,null,b,m,v,null)}function w(_,f,b,I){let T=null,D=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)T=D;else if(T=b.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=T.uuid,P=f.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let q=N[P];q===void 0&&(q=T.clone(),N[P]=q,f.addEventListener("dispose",E)),T=q}if(T.visible=f.visible,T.wireframe=f.wireframe,I===hr?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:u[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=b}return T}function S(_,f,b,I,T,D){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===hr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let N=t.update(_),q=_.material;if(Array.isArray(q)){let tt=N.groups;for(let $=0,ht=tt.length;$<ht;$++){let Z=tt[$],ut=q[Z.materialIndex];if(ut&&ut.visible){let Et=w(_,ut,I,D);_.onBeforeShadow(i,_,f,b,N,Et,Z),i.renderBufferDirect(b,null,N,Et,_,Z),_.onAfterShadow(i,_,f,b,N,Et,Z)}}}else if(q.visible){let tt=w(_,q,I,D);_.onBeforeShadow(i,_,f,b,N,tt,null),i.renderBufferDirect(b,null,N,tt,_,null),_.onAfterShadow(i,_,f,b,N,tt,null)}}let P=_.children;for(let N=0,q=P.length;N<q;N++)S(P[N],f,b,I,T,D)}function E(_){_.target.removeEventListener("dispose",E);for(let b in c){let I=c[b],T=_.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function Dv(i,t){function e(){let U=!1,rt=new Ae,pt=null,W=new Ae(0,0,0,0);return{setMask:function(et){pt!==et&&!U&&(i.colorMask(et,et,et,et),pt=et)},setLocked:function(et){U=et},setClear:function(et,mt,Dt,ft,k){k===!0&&(et*=ft,mt*=ft,Dt*=ft),rt.set(et,mt,Dt,ft),W.equals(rt)===!1&&(i.clearColor(et,mt,Dt,ft),W.copy(rt))},reset:function(){U=!1,pt=null,W.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,pt=null,W=null,et=null;return{setReversed:function(mt){if(rt!==mt){let Dt=t.get("EXT_clip_control");mt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),rt=mt;let ft=et;et=null,this.setClear(ft)}},getReversed:function(){return rt},setTest:function(mt){mt?bt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(mt){pt!==mt&&!U&&(i.depthMask(mt),pt=mt)},setFunc:function(mt){if(rt&&(mt=xf[mt]),W!==mt){switch(mt){case Ao:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=mt}},setLocked:function(mt){U=mt},setClear:function(mt){et!==mt&&(et=mt,rt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){U=!1,pt=null,W=null,et=null,rt=!1}}}function s(){let U=!1,rt=null,pt=null,W=null,et=null,mt=null,Dt=null,ft=null,k=null;return{setTest:function(X){U||(X?bt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(X){rt!==X&&!U&&(i.stencilMask(X),rt=X)},setFunc:function(X,Y,at){(pt!==X||W!==Y||et!==at)&&(i.stencilFunc(X,Y,at),pt=X,W=Y,et=at)},setOp:function(X,Y,at){(mt!==X||Dt!==Y||ft!==at)&&(i.stencilOp(X,Y,at),mt=X,Dt=Y,ft=at)},setLocked:function(X){U=X},setClear:function(X){k!==X&&(i.clearStencil(X),k=X)},reset:function(){U=!1,rt=null,pt=null,W=null,et=null,mt=null,Dt=null,ft=null,k=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,x=[],v=null,p=!1,g=null,y=null,w=null,S=null,E=null,_=null,f=null,b=new Vt(0,0,0),I=0,T=!1,D=null,L=null,P=null,N=null,q=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=ht>=1):Z.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=ht>=2);let ut=null,Et={},Lt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),ct=new Ae().fromArray(Lt),yt=new Ae().fromArray(ot);function Rt(U,rt,pt,W){let et=new Uint8Array(4),mt=i.createTexture();i.bindTexture(U,mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<pt;Dt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(rt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return mt}let Ut={};Ut[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ut[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ut[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(js),Me(!1),an(fh),bt(i.CULL_FACE),de(bs);function bt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function qt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ce(U,rt){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===rt&&d[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),d[i.DRAW_FRAMEBUFFER]=rt,d[i.READ_FRAMEBUFFER]=rt,!0):d[U]===rt?!1:(i.bindFramebuffer(U,rt),d[U]=rt,!0)}function kt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function ee(U,rt){let pt=x,W=!1;if(U){pt=m.get(rt),pt===void 0&&(pt=[],m.set(rt,pt));let et=U.textures;if(pt.length!==et.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Dt=et.length;mt<Dt;mt++)pt[mt]=i.COLOR_ATTACHMENT0+mt;pt.length=et.length,W=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,W=!0);W&&i.drawBuffers(pt)}function ye(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let Kt={[ws]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};Kt[kd]=i.MIN,Kt[Gd]=i.MAX;let Se={[Hd]:i.ZERO,[Vd]:i.ONE,[Wd]:i.SRC_COLOR,[gh]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[xh]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,rt,pt,W,et,mt,Dt,ft,k,X){if(U===bs){p===!0&&(qt(i.BLEND),p=!1);return}if(p===!1&&(bt(i.BLEND),p=!0),U!==Od){if(U!==g||X!==T){if((y!==ws||E!==ws)&&(i.blendEquation(i.FUNC_ADD),y=ws,E=ws),X)switch(U){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",U);break}else switch(U){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",U);break}w=null,S=null,_=null,f=null,b.set(0,0,0),I=0,g=U,T=X}return}et=et||rt,mt=mt||pt,Dt=Dt||W,(rt!==y||et!==E)&&(i.blendEquationSeparate(Kt[rt],Kt[et]),y=rt,E=et),(pt!==w||W!==S||mt!==_||Dt!==f)&&(i.blendFuncSeparate(Se[pt],Se[W],Se[mt],Se[Dt]),w=pt,S=W,_=mt,f=Dt),(ft.equals(b)===!1||k!==I)&&(i.blendColor(ft.r,ft.g,ft.b,k),b.copy(ft),I=k),g=U,T=!1}function Ie(U,rt){U.side===Gn?qt(i.CULL_FACE):bt(i.CULL_FACE);let pt=U.side===qe;rt&&(pt=!pt),Me(pt),U.blending===ur&&U.transparent===!1?de(bs):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let W=U.stencilWrite;o.setTest(W),W&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Je(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function an(U){U!==Nd?(bt(i.CULL_FACE),U!==L&&(U===fh?i.cullFace(i.BACK):U===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),L=U}function Ne(U){U!==P&&($&&i.lineWidth(U),P=U)}function Je(U,rt,pt){U?(bt(i.POLYGON_OFFSET_FILL),(N!==rt||q!==pt)&&(N=rt,q=pt,a.getReversed()&&(rt=-rt,pt=-pt),i.polygonOffset(rt,pt))):qt(i.POLYGON_OFFSET_FILL)}function Ke(U){U?bt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function ke(U){U===void 0&&(U=i.TEXTURE0+tt-1),ut!==U&&(i.activeTexture(U),ut=U)}function H(U,rt,pt){pt===void 0&&(ut===null?pt=i.TEXTURE0+tt-1:pt=ut);let W=Et[pt];W===void 0&&(W={type:void 0,texture:void 0},Et[pt]=W),(W.type!==U||W.texture!==rt)&&(ut!==pt&&(i.activeTexture(pt),ut=pt),i.bindTexture(U,rt||Ut[U]),W.type=U,W.texture=rt)}function on(){let U=Et[ut];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function B(){try{i.texSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function dt(){try{i.texSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function R(){try{i.texStorage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function M(){try{i.texStorage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function z(){try{i.texImage2D(...arguments)}catch(U){Wt("WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){Wt("WebGLState:",U)}}function K(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function gt(U,rt){u[U]!==rt&&(i.pixelStorei(U,rt),u[U]=rt)}function vt(U){ct.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function it(U){yt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),yt.copy(U))}function lt(U,rt){let pt=c.get(rt);pt===void 0&&(pt=new WeakMap,c.set(rt,pt));let W=pt.get(U);W===void 0&&(W=i.getUniformBlockIndex(rt,U.name),i.uniformBlockBinding(rt,W,W),pt.set(U,W))}function St(U,rt,pt){let et=c.get(rt).get(U);l[et]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,et,pt),l[et]=pt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ut=null,Et={},d={},l={},m=new WeakMap,x=[],v=null,p=!1,g=null,y=null,w=null,S=null,E=null,_=null,f=null,b=new Vt(0,0,0),I=0,T=!1,D=null,L=null,P=null,N=null,q=null,ct.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:qt,bindFramebuffer:Ce,getBoundFramebuffer:kt,drawBuffers:ee,useProgram:ye,setBlending:de,setMaterial:Ie,setFlipSided:Me,setCullFace:an,setLineWidth:Ne,setPolygonOffset:Je,setScissorTest:Ke,activeTexture:ke,bindTexture:H,unbindTexture:on,compressedTexImage2D:C,compressedTexImage3D:O,texImage2D:z,texImage3D:Q,pixelStorei:gt,getParameter:K,updateUBOMapping:lt,uniformBlockBinding:St,texStorage2D:R,texStorage3D:M,texSubImage2D:B,texSubImage3D:dt,compressedTexSubImage2D:st,compressedTexSubImage3D:_t,scissor:vt,viewport:it,reset:It}}function Nv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set,d,m=new WeakMap,x=new Set,v=new FinalizationRegistry(R=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):Xr("canvas")}function y(R,M,z){let Q=1,K=_t(R);if((K.width>z||K.height>z)&&(Q=z/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let gt=Math.floor(Q*K.width),vt=Math.floor(Q*K.height);d===void 0&&(d=g(gt,vt));let it=M?g(gt,vt):d;return it.width=gt,it.height=vt,it.getContext("2d").drawImage(R,0,0,gt,vt),Ht("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+gt+"x"+vt+")."),it}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function w(R){return R.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,M,z,Q,K,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;Q&&(vt=t.get("EXT_texture_norm16"),vt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=M;if(M===i.RED&&(z===i.FLOAT&&(it=i.R32F),z===i.HALF_FLOAT&&(it=i.R16F),z===i.UNSIGNED_BYTE&&(it=i.R8),z===i.UNSIGNED_SHORT&&vt&&(it=vt.R16_EXT),z===i.SHORT&&vt&&(it=vt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(it=i.R8UI),z===i.UNSIGNED_SHORT&&(it=i.R16UI),z===i.UNSIGNED_INT&&(it=i.R32UI),z===i.BYTE&&(it=i.R8I),z===i.SHORT&&(it=i.R16I),z===i.INT&&(it=i.R32I)),M===i.RG&&(z===i.FLOAT&&(it=i.RG32F),z===i.HALF_FLOAT&&(it=i.RG16F),z===i.UNSIGNED_BYTE&&(it=i.RG8),z===i.UNSIGNED_SHORT&&vt&&(it=vt.RG16_EXT),z===i.SHORT&&vt&&(it=vt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(it=i.RG8UI),z===i.UNSIGNED_SHORT&&(it=i.RG16UI),z===i.UNSIGNED_INT&&(it=i.RG32UI),z===i.BYTE&&(it=i.RG8I),z===i.SHORT&&(it=i.RG16I),z===i.INT&&(it=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(it=i.RGB8UI),z===i.UNSIGNED_SHORT&&(it=i.RGB16UI),z===i.UNSIGNED_INT&&(it=i.RGB32UI),z===i.BYTE&&(it=i.RGB8I),z===i.SHORT&&(it=i.RGB16I),z===i.INT&&(it=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),z===i.UNSIGNED_INT&&(it=i.RGBA32UI),z===i.BYTE&&(it=i.RGBA8I),z===i.SHORT&&(it=i.RGBA16I),z===i.INT&&(it=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&vt&&(it=vt.RGB16_EXT),z===i.SHORT&&vt&&(it=vt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),M===i.RGBA){let lt=gt?Wr:ae.getTransfer(K);z===i.FLOAT&&(it=i.RGBA32F),z===i.HALF_FLOAT&&(it=i.RGBA16F),z===i.UNSIGNED_BYTE&&(it=lt===_e?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&vt&&(it=vt.RGBA16_EXT),z===i.SHORT&&vt&&(it=vt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function f(R,M){let z;return R?M===null||M===jn||M===Ts?z=i.DEPTH24_STENCIL8:M===Pn?z=i.DEPTH32F_STENCIL8:M===dr&&(z=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===jn||M===Ts?z=i.DEPTH_COMPONENT24:M===Pn?z=i.DEPTH_COMPONENT32F:M===dr&&(z=i.DEPTH_COMPONENT16),z}function b(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==xn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);n.get(R).__ref=M,x.add(M),v.register(R,M,M)}function T(R){let M=n.get(R).__ref;M!==void 0&&(x.delete(M),v.unregister(M))}function D(R){P(R.target)}function L(R){N(R.target)}function P(R){R.removeEventListener("dispose",D),T(R),tt(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function N(R){R.removeEventListener("dispose",L),T(R),ht(R)}function q(){for(let R of x){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):P(M))}x.clear(),u.clear()}function tt(R){let M=n.get(R);if(M.__webglInit===void 0)return;let z=R.source,Q=m.get(z);if(Q){let K=Q[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&$(R),Object.keys(Q).length===0&&m.delete(z)}n.remove(R)}function $(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let z=R.source,Q=m.get(z);delete Q[M.__cacheKey],a.memory.textures--}function ht(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&P(z),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let gt=0;gt<M.__webglFramebuffer[K].length;gt++)i.deleteFramebuffer(M.__webglFramebuffer[K][gt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Q=R.textures;for(let K=0,gt=Q.length;K<gt;K++){let vt=n.get(Q[K]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(Q[K])}n.remove(R)}let Z=0;function ut(){Z=0}function Et(){return Z}function Lt(R){Z=R}function ot(){let R=Z;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function ct(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function yt(R,M){let z=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let Q=R.image;if(Q===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{de(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function Rt(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){de(z,R,M);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function Ut(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){de(z,R,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function bt(R,M){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Ie(z,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let qt={[Qs]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Ce={[Ue]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Eh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},kt={[lf]:i.NEVER,[Nh]:i.ALWAYS,[cf]:i.LESS,[Lh]:i.LEQUAL,[hf]:i.EQUAL,[Dh]:i.GEQUAL,[uf]:i.GREATER,[df]:i.NOTEQUAL};function ee(R,M){let z=M.magFilter,Q=M.minFilter;if(M.type===Pn&&M.format!==oi&&M.format!==pi&&t.has("OES_texture_float_linear")===!1&&((z!==Ue||Q!==Ue&&Q!==ul)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ue,Q=Q!==Ue&&Q!==xn&&M.mipmaps.length>0?ul:Ue),i.texParameteri(R,i.TEXTURE_WRAP_S,qt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ce[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ce[Q]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ue||M.minFilter!==Eh&&M.minFilter!==Es||M.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ye(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",D),I(M));let Q=M.source,K=m.get(Q);K===void 0&&(K={},m.set(Q,K));let gt=ct(M);if(gt!==R.__cacheKey){K[gt]===void 0&&(K[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[gt].usedTimes++;let vt=K[R.__cacheKey];vt!==void 0&&(K[R.__cacheKey].usedTimes--,vt.usedTimes===0&&$(M)),R.__cacheKey=gt,R.__webglTexture=K[gt].texture}return z}function Kt(R,M,z){return Math.floor(Math.floor(R/z)/M)}function Se(R,M,z,Q){let gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,Q,M.data);else{gt.sort((It,U)=>It.start-U.start);let vt=0;for(let It=1;It<gt.length;It++){let U=gt[vt],rt=gt[It],pt=U.start+U.count,W=Kt(rt.start,M.width,4),et=Kt(U.start,M.width,4);rt.start<=pt+1&&W===et&&Kt(rt.start+rt.count-1,M.width,4)===W?U.count=Math.max(U.count,rt.start+rt.count-U.start):(++vt,gt[vt]=rt)}gt.length=vt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let It=0,U=gt.length;It<U;It++){let rt=gt[It],pt=Math.floor(rt.start/4),W=Math.ceil(rt.count/4),et=pt%M.width,mt=Math.floor(pt/M.width),Dt=W,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,et,mt,Dt,ft,z,Q,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function de(R,M,z){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let K=ye(R,M),gt=M.source;e.bindTexture(Q,R.__webglTexture,i.TEXTURE0+z);let vt=n.get(gt);if(gt.version!==vt.__version||K===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ft=ae.getPrimaries(ae.workingColorSpace),k=M.colorSpace===Fi?null:ae.getPrimaries(M.colorSpace),X=M.colorSpace===Fi||ft===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let lt=y(M.image,!1,s.maxTextureSize);lt=st(M,lt);let St=r.convert(M.format,M.colorSpace),It=r.convert(M.type),U=_(M.internalFormat,St,It,M.normalized,M.colorSpace,M.isVideoTexture);ee(Q,M);let rt,pt=M.mipmaps,W=M.isVideoTexture!==!0,et=vt.__version===void 0||K===!0,mt=gt.dataReady,Dt=b(M,lt);if(M.isDepthTexture)U=f(M.format===pi,M.type),et&&(W?e.texStorage2D(i.TEXTURE_2D,1,U,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,U,lt.width,lt.height,0,St,It,null));else if(M.isDataTexture)if(pt.length>0){W&&et&&e.texStorage2D(i.TEXTURE_2D,Dt,U,pt[0].width,pt[0].height);for(let ft=0,k=pt.length;ft<k;ft++)rt=pt[ft],W?mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,St,It,rt.data):e.texImage2D(i.TEXTURE_2D,ft,U,rt.width,rt.height,0,St,It,rt.data);M.generateMipmaps=!1}else W?(et&&e.texStorage2D(i.TEXTURE_2D,Dt,U,lt.width,lt.height),mt&&Se(M,lt,St,It)):e.texImage2D(i.TEXTURE_2D,0,U,lt.width,lt.height,0,St,It,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){W&&et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,U,pt[0].width,pt[0].height,lt.depth);for(let ft=0,k=pt.length;ft<k;ft++)if(rt=pt[ft],M.format!==ti)if(St!==null)if(W){if(mt)if(M.layerUpdates.size>0){let X=Hh(rt.width,rt.height,M.format,M.type);for(let Y of M.layerUpdates){let at=rt.data.subarray(Y*X/rt.data.BYTES_PER_ELEMENT,(Y+1)*X/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Y,rt.width,rt.height,1,St,at)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,rt.width,rt.height,lt.depth,St,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,U,rt.width,rt.height,lt.depth,0,rt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,rt.width,rt.height,lt.depth,St,It,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,U,rt.width,rt.height,lt.depth,0,St,It,rt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{W&&et&&e.texStorage2D(i.TEXTURE_2D,Dt,U,pt[0].width,pt[0].height);for(let ft=0,k=pt.length;ft<k;ft++)rt=pt[ft],M.format!==ti?St!==null?W?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,St,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,U,rt.width,rt.height,0,rt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,rt.width,rt.height,St,It,rt.data):e.texImage2D(i.TEXTURE_2D,ft,U,rt.width,rt.height,0,St,It,rt.data)}else if(M.isDataArrayTexture)if(W){if(et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,U,lt.width,lt.height,lt.depth),mt)if(M.layerUpdates.size>0){let ft=Hh(lt.width,lt.height,M.format,M.type);for(let k of M.layerUpdates){let X=lt.data.subarray(k*ft/lt.data.BYTES_PER_ELEMENT,(k+1)*ft/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,k,lt.width,lt.height,1,St,It,X)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,It,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,lt.width,lt.height,lt.depth,0,St,It,lt.data);else if(M.isData3DTexture)W?(et&&e.texStorage3D(i.TEXTURE_3D,Dt,U,lt.width,lt.height,lt.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,It,lt.data)):e.texImage3D(i.TEXTURE_3D,0,U,lt.width,lt.height,lt.depth,0,St,It,lt.data);else if(M.isFramebufferTexture){if(et)if(W)e.texStorage2D(i.TEXTURE_2D,Dt,U,lt.width,lt.height);else{let ft=lt.width,k=lt.height;for(let X=0;X<Dt;X++)e.texImage2D(i.TEXTURE_2D,X,U,ft,k,0,St,It,null),ft>>=1,k>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==ft){ft.appendChild(lt),u.add(M),ft.onpaint=at=>{let xt=at.changedElements;for(let wt of u)xt.includes(wt.image)&&(wt.needsUpdate=!0)},ft.requestPaint();return}let k;try{k=ft.getElementImageDefaultSize(lt)}catch(at){if(at.name!=="InvalidStateError")throw at;ft.requestPaint();return}let X=Math.ceil(k.width),Y=Math.ceil(k.height);if(X===0||Y===0)return;(et||R.__width!==X||R.__height!==Y)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,X,Y,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=X,R.__height=Y),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:X,height:Y}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(W&&et){let ft=_t(pt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,U,ft.width,ft.height)}for(let ft=0,k=pt.length;ft<k;ft++)rt=pt[ft],W?mt&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,St,It,rt):e.texImage2D(i.TEXTURE_2D,ft,U,St,It,rt);M.generateMipmaps=!1}else if(W){if(et){let ft=_t(lt);e.texStorage2D(i.TEXTURE_2D,Dt,U,ft.width,ft.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,It,lt)}else e.texImage2D(i.TEXTURE_2D,0,U,St,It,lt);w(M)&&M.mipmapsAutoUpdate===!0&&S(Q),vt.__version=gt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ie(R,M,z){if(M.image.length!==6)return;let Q=ye(R,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let gt=n.get(K);if(K.version!==gt.__version||Q===!0){e.activeTexture(i.TEXTURE0+z);let vt=ae.getPrimaries(ae.workingColorSpace),it=M.colorSpace===Fi?null:ae.getPrimaries(M.colorSpace),lt=M.colorSpace===Fi||vt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let St=M.isCompressedTexture||M.image[0].isCompressedTexture,It=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Y=0;Y<6;Y++)!St&&!It?U[Y]=y(M.image[Y],!0,s.maxCubemapSize):U[Y]=It?M.image[Y].image:M.image[Y],U[Y]=st(M,U[Y]);let rt=U[0],pt=r.convert(M.format,M.colorSpace),W=r.convert(M.type),et=_(M.internalFormat,pt,W,M.normalized,M.colorSpace),mt=M.isVideoTexture!==!0,Dt=gt.__version===void 0||Q===!0,ft=K.dataReady,k=b(M,rt);ee(i.TEXTURE_CUBE_MAP,M);let X;if(M.isDepthTexture){if(et=f(M.format===pi,M.type),Dt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,et,rt.width,rt.height);else for(let Y=0;Y<6;Y++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,et,rt.width,rt.height,0,pt,W,null)}else if(St){mt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,k,et,rt.width,rt.height);for(let Y=0;Y<6;Y++){X=U[Y].mipmaps;for(let at=0;at<X.length;at++){let xt=X[at];M.format!==ti?pt!==null?mt?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at,0,0,xt.width,xt.height,pt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at,et,xt.width,xt.height,0,xt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at,0,0,xt.width,xt.height,pt,W,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at,et,xt.width,xt.height,0,pt,W,xt.data)}}}else{if(X=M.mipmaps,mt&&Dt){X.length>0&&k++;let Y=_t(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,k,et,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(It){mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,U[Y].width,U[Y].height,pt,W,U[Y].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,et,U[Y].width,U[Y].height,0,pt,W,U[Y].data);for(let at=0;at<X.length;at++){let wt=X[at].image[Y].image;mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at+1,0,0,wt.width,wt.height,pt,W,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at+1,et,wt.width,wt.height,0,pt,W,wt.data)}}else{mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,pt,W,U[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,et,pt,W,U[Y]);for(let at=0;at<X.length;at++){let xt=X[at];mt?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at+1,0,0,pt,W,xt.image[Y]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,at+1,et,pt,W,xt.image[Y])}}}w(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),gt.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Me(R,M,z,Q,K,gt){let vt=r.convert(z.format,z.colorSpace),it=r.convert(z.type),lt=_(z.internalFormat,vt,it,z.normalized,z.colorSpace),St=n.get(M),It=n.get(z);if(It.__renderTarget=M,!St.__hasExternalTextures){let U=Math.max(1,M.width>>gt),rt=Math.max(1,M.height>>gt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,gt,lt,U,rt,M.depth,0,vt,it,null):e.texImage2D(K,gt,lt,U,rt,0,vt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),B(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,It.__webglTexture,0,O(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,It.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(R,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let Q=M.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,gt=f(M.stencilBuffer,K),vt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(M),gt,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(M),gt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,gt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,R)}else{let Q=M.textures;for(let K=0;K<Q.length;K++){let gt=Q[K],vt=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),lt=_(gt.internalFormat,vt,it,gt.normalized,gt.colorSpace);B(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(M),lt,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(M),lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,M,z){let Q=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(M.depthTexture);K.__renderTarget=M;let gt=Q?M.depthTexture.image[0]:M.depthTexture.image;(!K.__webglTexture||gt.width!==M.width||gt.height!==M.height)&&(gt.width=M.width,gt.height=M.height,M.depthTexture.needsUpdate=!0),Q?bt(M.depthTexture,0):yt(M.depthTexture,0);let vt=K.__webglTexture,it=O(M),lt=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,St=M.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===oi)B(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,lt,vt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,lt,vt,0);else if(M.depthTexture.format===pi)B(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,lt,vt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,St,lt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(R){let M=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=Q}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let Q=0;Q<6;Q++)Ne(M.__webglFramebuffer[Q],R,Q);else R.texture.mipmaps.length>0?Ne(M.__webglFramebuffer[0],R,0):Ne(M.__webglFramebuffer,R,0);else if(z){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),an(M.__webglDepthbuffer[Q],R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),an(M.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(R,M,z){let Q=n.get(R);M!==void 0&&Me(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Je(R)}function ke(R){let M=R.texture,z=n.get(R),Q=n.get(M);R.addEventListener("dispose",L),I(R);let K=R.textures,gt=R.isWebGLCubeRenderTarget===!0,vt=K.length>1;if(vt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,a.memory.textures++),gt){z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(M.mipmaps.length>0){z.__webglFramebuffer[it]=[];for(let lt=0;lt<M.mipmaps.length;lt++)z.__webglFramebuffer[it][lt]=i.createFramebuffer()}else z.__webglFramebuffer[it]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let it=0;it<M.mipmaps.length;it++)z.__webglFramebuffer[it]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(vt)for(let it=0,lt=K.length;it<lt;it++){let St=n.get(K[it]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&B(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let lt=K[it];z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[it]);let St=r.convert(lt.format,lt.colorSpace),It=r.convert(lt.type),U=_(lt.internalFormat,St,It,lt.normalized,lt.colorSpace,R.isXRRenderTarget===!0),rt=O(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,U,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),an(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(i.TEXTURE_CUBE_MAP,M);for(let it=0;it<6;it++)if(M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)Me(z.__webglFramebuffer[it][lt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,lt);else Me(z.__webglFramebuffer[it],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let it=0,lt=K.length;it<lt;it++){let St=K[it],It=n.get(St),U=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,It.__webglTexture),ee(U,St),Me(z.__webglFramebuffer,R,St,i.COLOR_ATTACHMENT0+it,U,0),w(St)&&S(U)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,Q.__webglTexture),ee(it,M),M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)Me(z.__webglFramebuffer[lt],R,M,i.COLOR_ATTACHMENT0,it,lt);else Me(z.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,it,0);w(M)?S(it):M.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Je(R)}function H(R){let M=R.textures;for(let z=0,Q=M.length;z<Q;z++){let K=M[z];if(w(K)&&K.mipmapsAutoUpdate===!0){let gt=E(R),vt=n.get(K).__webglTexture;e.bindTexture(gt,vt),S(gt),e.unbindTexture()}}}let on=[];function C(R){if(R.samples>0){if(B(R)===!1){let M=R.textures,z=R.width,Q=R.height,K=i.COLOR_BUFFER_BIT,gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(R),it=M.length>1;if(it)for(let St=0;St<M.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let St=0;St<M.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[St]);let It=n.get(M[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,z,Q,0,0,z,Q,K,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&on.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let St=0;St<M.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,vt.__webglColorRenderbuffer[St]);let It=n.get(M[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function O(R){return Math.min(s.maxSamples,R.samples)}function B(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function st(R,M){let z=R.colorSpace,Q=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Vr&&z!==Fi&&(ae.getTransfer(z)===_e?(Q!==ti||K!==bn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",z)),M}function _t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=ut,this.getTextureUnits=Et,this.setTextureUnits=Lt,this.setTexture2D=yt,this.setTexture2DArray=Rt,this.setTexture3D=Ut,this.setTextureCube=bt,this.rebindTextures=Ke,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=B,this.dispose=q}function Uv(i,t){function e(n,s=Fi){let r,a=ae.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===ti)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===ba||n===wa||n===Ea||n===Ta)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===Ml||n===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===wl||n===El||n===Tl||n===Al||n===Aa||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===wl)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vl||n===Wl||n===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vl)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Yl||n===Ra||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:Fv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,x=null,v=typeof XRWebGLBinding<"u",p=new jh,g={},y=e.getContextAttributes(),w=null,S=null,E=[],_=[],f=new Bt,b=null,I=null,T=new dn;T.viewport=new Ae;let D=new dn;D.viewport=new Ae;let L=[T,D],P=new cl,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let yt=E[ct];return yt===void 0&&(yt=new ir,E[ct]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ct){let yt=E[ct];return yt===void 0&&(yt=new ir,E[ct]=yt),yt.getGripSpace()},this.getHand=function(ct){let yt=E[ct];return yt===void 0&&(yt=new ir,E[ct]=yt),yt.getHandSpace()};function tt(ct){let yt=_.indexOf(ct.inputSource);if(yt===-1)return;let Rt=E[yt];Rt!==void 0&&(Rt.update(ct.inputSource,ct.frame,c||a),Rt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function $(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ht);for(let ct=0;ct<E.length;ct++){let yt=_[ct];yt!==null&&(_[ct]=null,E[ct].disconnect(yt))}N=null,q=null,p.reset();for(let ct in g)delete g[ct];if(t.setRenderTarget(w),m=null,d=null,u=null,s=null,S=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(f.width,f.height,!1),I!==null){let ct=I.camera;ct.fov=I.fov,ct.zoom=I.zoom,ct.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ht),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(f),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ut=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=y.stencil?pi:oi,Ut=y.stencil?Ts:jn);let qt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Cn(d.textureWidth,d.textureHeight,{format:ti,type:bn,depthTexture:new Ii(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Cn(m.framebufferWidth,m.framebufferHeight,{format:ti,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ht(ct){for(let yt=0;yt<ct.removed.length;yt++){let Rt=ct.removed[yt],Ut=_.indexOf(Rt);Ut>=0&&(_[Ut]=null,E[Ut].disconnect(Rt))}for(let yt=0;yt<ct.added.length;yt++){let Rt=ct.added[yt],Ut=_.indexOf(Rt);if(Ut===-1){for(let qt=0;qt<E.length;qt++)if(qt>=_.length){_.push(Rt),Ut=qt;break}else if(_[qt]===null){_[qt]=Rt,Ut=qt;break}if(Ut===-1)break}let bt=E[Ut];bt&&bt.connect(Rt)}}function Z(ct,yt){yt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(yt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let yt=ct.near,Rt=ct.far;p.texture!==null&&(p.depthNear>0&&(yt=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),P.near=D.near=T.near=yt,P.far=D.far=T.far=Rt,(N!==P.near||q!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,q=P.far),P.layers.mask=ct.layers.mask|6,T.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Ut=ct.parent,bt=P.cameras;Z(P,Ut);for(let qt=0;qt<bt.length;qt++)Z(bt[qt],Ut);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&ct.isPerspectiveCamera&&(I={camera:ct,fov:ct.fov,zoom:ct.zoom}),ut(ct,P,Ut)};function ut(ct,yt,Rt){Rt===null?ct.matrix.copy(yt.matrixWorld):(ct.matrix.copy(Rt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(yt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(yt.projectionMatrix),ct.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=qr*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ct){l=ct,d!==null&&(d.fixedFoveation=ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ct)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(ct){return g[ct]};let Et=null;function Lt(ct,yt){if(h=yt.getViewerPose(c||a),x=yt,h!==null){let Rt=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let Ut=!1;Rt.length!==P.cameras.length&&(P.cameras.length=0,Ut=!0);for(let kt=0;kt<Rt.length;kt++){let ee=Rt[kt],ye=null;if(m!==null)ye=m.getViewport(ee);else{let Se=u.getViewSubImage(d,ee);ye=Se.viewport,kt===0&&(t.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(S))}let Kt=L[kt];Kt===void 0&&(Kt=new dn,Kt.layers.enable(kt),Kt.viewport=new Ae,L[kt]=Kt),Kt.matrix.fromArray(ee.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ee.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ye.x,ye.y,ye.width,ye.height),kt===0&&(P.matrix.copy(Kt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ut===!0&&P.cameras.push(Kt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let kt=u.getDepthInformation(Rt[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(bt&&bt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let kt=0;kt<Rt.length;kt++){let ee=Rt[kt].camera;if(ee){let ye=g[ee];ye||(ye=new aa,g[ee]=ye);let Kt=u.getCameraImage(ee);ye.sourceTexture=Kt}}}}for(let Rt=0;Rt<E.length;Rt++){let Ut=_[Rt],bt=E[Rt];Ut!==null&&bt!==void 0&&bt.update(Ut,yt,c||a)}Et&&Et(ct,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),x=null}let ot=new Vf;ot.setAnimationLoop(Lt),this.setAnimationLoop=function(ct){Et=ct},this.dispose=function(){}}},Bv=new le,Qf=new $t;Qf.set(-1,0,0,0,1,0,0,0,1);function zv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,zh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&m(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===qe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===qe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,S=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kv(i,t,e,n){let s={},r={};function a(y,w){let S=w.program;n.uniformBlockBinding(y,S,s[y.id])}function o(y,w){let S=s[y.id];S===void 0&&(x(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",p));let E=w.program;n.updateUBOMapping(y,E);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let w=i.createBuffer(),S=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],S=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,f=S.length;_<f;_++){let b=S[_];if(Array.isArray(b))for(let I=0,T=b.length;I<T;I++)h(b[I],_,I,E);else h(b,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,S,E){if(d(y,w,S,E)===!0){let _=y.__offset,f=y.value;if(Array.isArray(f)){let b=0;for(let I=0;I<f.length;I++){let T=f[I],D=v(T,!0);u(T,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,E){let _=y.value,f=w+"_"+S;if(Array.isArray(_)){E[f]===void 0&&(E[f]=[]);let b=E[f],I=!1;for(let T=0;T<_.length;T++)m(_[T],b,T)===!0&&(I=!0);return I}return m(_,E,f)}function m(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let E=w[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function x(y){let w=y.uniforms,S=0,E=16;for(let f=0,b=w.length;f<b;f++){let I=Array.isArray(w[f])?w[f]:[w[f]];for(let T=0,D=I.length;T<D;T++){let L=I[T],P=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(w[f])||Array.isArray(L.value),q=S;for(let $=0,ht=P.length;$<ht;$++){let Z=P[$],ut=v(Z,N),Et=S%E,Lt=Et%ut.boundary,ot=Et+Lt;S+=Lt,ot!==0&&E-ot<ut.storage&&(S+=E-ot),$===0&&(q=S),S+=ut.storage}let tt=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new tt((S-q)/Float32Array.BYTES_PER_ELEMENT),L.__offset=q}}let _=S%E;return _>0&&(S+=E-_),y.__size=S,y.__cache={},this}function v(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function Hv(){return mi===null&&(mi=new ta(Gv,16,16,ts,Qn),mi.name="DFG_LUT",mi.minFilter=xn,mi.magFilter=xn,mi.wrapS=ri,mi.wrapT=ri,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var tc=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=m,p=new Set([_l,xl,gl]),g=new Set([bn,jn,dr,Ts,fl,pl]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,f=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,L=null,P=null,N=null,q=null;this._outputColorSpace=ze;let tt=0,$=0,ht=null,Z=-1,ut=null,Et=new Ae,Lt=new Ae,ot=null,ct=new Vt(0),yt=0,Rt=e.width,Ut=e.height,bt=1,qt=null,Ce=null,kt=new Ae(0,0,Rt,Ut),ee=new Ae(0,0,Rt,Ut),ye=!1,Kt=new Yi,Se=new zo,de=!1,Ie=!1,Me=new le,an=new F,Ne=new Ae,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function ke(){return ht===null?bt:1}let H=n;function on(A,G){return e.getContext(A,G)}let C,O,B,dt,st,_t,R,M,z,Q,K,gt,vt,it,lt,St,It,U,rt,pt,W,et,mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",k,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",Y,!1),H===null){let G="webgl2";if(H=on(G,A),H===null)throw on(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(A){throw e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),Wt("WebGLRenderer: "+A.message),A}function Dt(){C=new Qx(H),C.init(),W=new Uv(H,C),O=new Hx(H,C,t,W),B=new Dv(H,C),O.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),P=H.createFramebuffer(),N=H.createFramebuffer(),q=H.createFramebuffer(),dt=new n_(H),st=new vv,_t=new Nv(H,C,B,st,O,W,dt),R=new jx(T),M=new e0(H),et=new kx(H,M),z=new t_(H,M,dt,et),Q=new s_(H,z,M,et,dt),U=new i_(H,O,_t),lt=new Vx(st),K=new _v(T,R,C,O,et,lt),gt=new zv(T,st),vt=new Mv,it=new Av(C),It=new zx(T,R,B,Q,x,l),St=new Lv(T,Q,O),mt=new kv(H,dt,O,B),rt=new Gx(H,C,dt),pt=new e_(H,C,dt),dt.programs=K.programs,T.capabilities=O,T.extensions=C,T.properties=st,T.renderLists=vt,T.shadowMap=St,T.state=B,T.info=dt}v!==bn&&(I=new a_(v,e.width,e.height,o,s,r));let ft=new Qh(T,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=C.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=C.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Rt,Ut,!1))},this.getSize=function(A){return A.set(Rt,Ut)},this.setSize=function(A,G,nt=!0){if(ft.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,Ut=G,e.width=Math.floor(A*bt),e.height=Math.floor(G*bt),nt===!0&&(e.style.width=A+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Rt*bt,Ut*bt).floor()},this.setDrawingBufferSize=function(A,G,nt){Rt=A,Ut=G,bt=nt,e.width=Math.floor(A*nt),e.height=Math.floor(G*nt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v===bn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Et)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,G,nt,J){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,G,nt,J),B.viewport(Et.copy(kt).multiplyScalar(ke()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,G,nt,J){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,G,nt,J),B.scissor(Lt.copy(ee).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){B.setScissorTest(ye=A)},this.setOpaqueSort=function(A){qt=A},this.setTransparentSort=function(A){Ce=A},this.getClearColor=function(A){return A.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,nt=!0){let J=0;if(A){let j=!1;if(ht!==null){let Tt=ht.texture.format;j=p.has(Tt)}if(j){let Tt=ht.texture.type,Ft=g.has(Tt),At=It.getClearColor(),Pt=It.getClearAlpha(),Gt=At.r,Yt=At.g,re=At.b;Ft?(y[0]=Gt,y[1]=Yt,y[2]=re,y[3]=Pt,H.clearBufferuiv(H.COLOR,0,y)):(w[0]=Gt,w[1]=Yt,w[2]=re,w[3]=Pt,H.clearBufferiv(H.COLOR,0,w))}else J|=H.COLOR_BUFFER_BIT}G&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),nt&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",k,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),I!==null&&I.dispose(),It.dispose(),vt.dispose(),it.dispose(),_t.dispose(),st.dispose(),R.dispose(),Q.dispose(),z.dispose(),et.dispose(),mt.dispose(),K.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",fe),ft.removeEventListener("sessionend",Mn),Tn.stop()};function k(A){A.preventDefault(),Fh("WebGLRenderer: Context Lost."),D=!0}function X(){Fh("WebGLRenderer: Context Restored."),D=!1;let A=dt.autoReset,G=St.enabled,nt=St.autoUpdate,J=St.needsUpdate,j=St.type;Dt(),dt.autoReset=A,St.enabled=G,St.autoUpdate=nt,St.needsUpdate=J,St.type=j}function Y(A){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let G=A.target;G.removeEventListener("dispose",at),xt(G)}function xt(A){wt(A),st.remove(A)}function wt(A){let G=st.get(A).programs;G!==void 0&&(G.forEach(function(nt){K.releaseProgram(nt)}),(A.isShaderMaterial||A.isNodeMaterial)&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,nt,J,j,Tt){G===null&&(G=Je);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,At=im(A,G,nt,J,j);B.setMaterial(J,Ft);let Pt=nt.index,Gt=1;if(J.wireframe===!0){if(Pt=z.getWireframeAttribute(nt),Pt===void 0)return;Gt=2}let Yt=nt.drawRange,re=nt.attributes.position,zt=Yt.start*Gt,ne=(Yt.start+Yt.count)*Gt;Tt!==null&&(zt=Math.max(zt,Tt.start*Gt),ne=Math.min(ne,(Tt.start+Tt.count)*Gt)),Pt!==null?(zt=Math.max(zt,0),ne=Math.min(ne,Pt.count)):re!=null&&(zt=Math.max(zt,0),ne=Math.min(ne,re.count));let Oe=ne-zt;if(Oe<0||Oe===1/0)return;et.setup(j,J,At,nt,Pt);let Te,be=rt;if(Pt!==null&&(Te=M.get(Pt),be=pt,be.setIndex(Te)),j.isMesh)J.wireframe===!0?(B.setLineWidth(J.wireframeLinewidth*ke()),be.setMode(H.LINES)):be.setMode(H.TRIANGLES);else if(j.isLine){let ln=J.linewidth;ln===void 0&&(ln=1),B.setLineWidth(ln*ke()),j.isLineSegments?be.setMode(H.LINES):j.isLineLoop?be.setMode(H.LINE_LOOP):be.setMode(H.LINE_STRIP)}else j.isPoints?be.setMode(H.POINTS):j.isSprite&&be.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(C.get("WEBGL_multi_draw"))be.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ln=j._multiDrawStarts,Ot=j._multiDrawCounts,gn=j._multiDrawCount,xe=Pt?M.get(Pt).bytesPerElement:1,ds=st.get(J).currentProgram.getUniforms();for(let cn=0;cn<gn;cn++)ds.setValue(H,"_gl_DrawID",cn),be.render(ln[cn]/xe,Ot[cn])}else if(j.isInstancedMesh)be.renderInstances(zt,Oe,j.count);else if(nt.isInstancedBufferGeometry){let ln=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ot=Math.min(nt.instanceCount,ln);be.renderInstances(zt,Oe,Ot)}else be.render(zt,Oe)};function Nt(A,G,nt,J){L!==null&&A.isNodeMaterial&&L.setObject(J,A),de===!0&&lt.setState(A,nt,!1),A.transparent===!0&&A.side===Gn&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,Lr(A,G,J),A.side=ji,A.needsUpdate=!0,Lr(A,G,J),A.side=Gn):Lr(A,G,J)}this.compile=function(A,G,nt=null){nt===null&&(nt=A),L!==null&&L.renderStart(A,G,nt),_=it.get(nt),_.init(G),b.push(_),nt.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),A!==nt&&A.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(_.pushLight(j),j.castShadow&&_.pushShadow(j))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),Ie=this.localClippingEnabled,de=lt.init(this.clippingPlanes,Ie),de===!0&&lt.setGlobalState(this.clippingPlanes,G),L!==null&&St.render(_.state.shadowsArray,nt,G);let J=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let At=Tt[Ft];Nt(At,nt,G,j),J.add(At)}else Nt(Tt,nt,G,j),J.add(Tt)}),_=b.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(A,G,nt=null){let J=this.compile(A,G,nt);return new Promise(j=>{function Tt(){if(J.forEach(function(Ft){let Pt=st.get(Ft).currentProgram;(Pt===void 0||Pt.isReady())&&J.delete(Ft)}),J.size===0){j(A);return}setTimeout(Tt,10)}C.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let se=null;function ve(A){se&&se(A)}function fe(){Tn.stop()}function Mn(){Tn.start()}let Tn=new Vf;Tn.setAnimationLoop(ve),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(A){se=A,ft.setAnimationLoop(A),A===null?Tn.stop():Tn.start()},ft.addEventListener("sessionstart",fe),ft.addEventListener("sessionend",Mn),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(A,G);let nt=ft.enabled===!0&&ft.isPresenting===!0,J=I!==null&&(ht===null||nt)&&I.begin(T,ht);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(G),G=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,G,ht),_=it.get(A,b.length),_.init(G),_.state.textureUnits=_t.getTextureUnits(),b.push(_),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Se.setFromArrayCamera(G):Kt.setFromProjectionMatrix(Me,On,G.reversedDepth),Ie=this.localClippingEnabled,de=lt.init(this.clippingPlanes,Ie),E=vt.get(A,f.length),E.init(),f.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ft=T.xr.getDepthSensingMesh();Ft!==null&&Xa(Ft,G,-1/0,T.sortObjects)}Xa(A,G,0,T.sortObjects),E.finish(),L!==null&&L.updateLights(_.state.lightsArray),T.sortObjects===!0&&E.sort(qt,Ce),Ke=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ke&&It.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&lt.beginShadows();let j=_.state.shadowsArray;if(St.render(j,A,G),de===!0&&lt.endShadows(),(J&&I.hasRenderPass())===!1){let Ft=E.opaque,At=E.transmissive;if(_.setupLights(),G.isArrayCamera){let Pt=G.cameras;if(At.length>0)for(let Gt=0,Yt=Pt.length;Gt<Yt;Gt++){let re=Pt[Gt];Wu(Ft,At,A,re)}Ke&&It.render(A);for(let Gt=0,Yt=Pt.length;Gt<Yt;Gt++){let re=Pt[Gt];Wn(E,A,re,re.viewport)}}else At.length>0&&Wu(Ft,At,A,G),Ke&&It.render(A),Wn(E,A,G)}ht!==null&&$===0&&(_t.updateMultisampleRenderTarget(ht),_t.updateRenderTargetMipmap(ht)),J&&I.end(T),A.isScene===!0&&A.onAfterRender(T,A,G),et.resetDefaultState(),Z=-1,ut=null,b.pop(),b.length>0?(_=b[b.length-1],_t.setTextureUnits(_.state.textureUnits),de===!0&&lt.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,L!==null&&L.renderEnd()};function Xa(A,G,nt,J){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)_.pushLight(A),A.castShadow&&_.pushShadow(A);else if(A.isSprite){let Ft=G.isArrayCamera?Se:Kt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){J&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);let At=Q.update(A),Pt=A.material;Pt.visible&&E.push(A,At,Pt,nt,Ne.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let Ft=G.isArrayCamera?Se:Kt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){let At=Q.update(A),Pt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ne.copy(At.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(Pt)){let Gt=At.groups;for(let Yt=0,re=Gt.length;Yt<re;Yt++){let zt=Gt[Yt],ne=Pt[zt.materialIndex];ne&&ne.visible&&E.push(A,At,ne,nt,Ne.z,zt,G)}}else Pt.visible&&E.push(A,At,Pt,nt,Ne.z,null,G)}}}let Tt=A.children;for(let Ft=0,At=Tt.length;Ft<At;Ft++)Xa(Tt[Ft],G,nt,J)}function Wn(A,G,nt,J){let{opaque:j,transmissive:Tt,transparent:Ft}=A;_.setupLightsView(nt),de===!0&&lt.setGlobalState(T.clippingPlanes,nt),J&&B.viewport(Et.copy(J)),j.length>0&&qa(j,G,nt),Tt.length>0&&qa(Tt,G,nt),Ft.length>0&&qa(Ft,G,nt),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Wu(A,G,nt,J){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[J.id]===void 0){let zt=C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[J.id]=new Cn(1,1,{generateMipmaps:!0,type:zt?Qn:bn,minFilter:Es,samples:Math.max(4,O.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let Tt=_.state.transmissionRenderTarget[J.id],Ft=J.viewport||Et;Tt.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);let At=T.getRenderTarget(),Pt=T.getActiveCubeFace(),Gt=T.getActiveMipmapLevel();T.setRenderTarget(Tt),T.getClearColor(ct),yt=T.getClearAlpha(),yt<1&&T.setClearColor(16777215,.5),T.clear(),Ke&&It.render(nt);let Yt=T.toneMapping;T.toneMapping=fi;let re=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),_.setupLightsView(J),de===!0&&lt.setGlobalState(T.clippingPlanes,J),qa(A,nt,J),_t.updateMultisampleRenderTarget(Tt),_t.updateRenderTargetMipmap(Tt),C.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ne=0,Oe=G.length;ne<Oe;ne++){let Te=G[ne],{object:be,geometry:ln,material:Ot,group:gn}=Te;if(Ot.side===Gn&&be.layers.test(J.layers)){let xe=Ot.side;Ot.side=qe,Ot.needsUpdate=!0,Xu(be,nt,J,ln,Ot,gn),Ot.side=xe,Ot.needsUpdate=!0,zt=!0}}zt===!0&&(_t.updateMultisampleRenderTarget(Tt),_t.updateRenderTargetMipmap(Tt))}T.setRenderTarget(At,Pt,Gt),T.setClearColor(ct,yt),re!==void 0&&(J.viewport=re),T.toneMapping=Yt}function qa(A,G,nt){let J=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Tt=A.length;j<Tt;j++){let Ft=A[j],{object:At,geometry:Pt,group:Gt}=Ft,Yt=Ft.material;Yt.allowOverride===!0&&J!==null&&(Yt=J),At.layers.test(nt.layers)&&Xu(At,G,nt,Pt,Yt,Gt)}}function Xu(A,G,nt,J,j,Tt){L!==null&&j.isNodeMaterial&&L.setObject(A,j),A.onBeforeRender(T,G,nt,J,j,Tt),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(T,G,nt,J,A,Tt),j.transparent===!0&&j.side===Gn&&j.forceSinglePass===!1?(j.side=qe,j.needsUpdate=!0,T.renderBufferDirect(nt,G,J,j,A,Tt),j.side=ji,j.needsUpdate=!0,T.renderBufferDirect(nt,G,J,j,A,Tt),j.side=Gn):T.renderBufferDirect(nt,G,J,j,A,Tt),A.onAfterRender(T,G,nt,J,j,Tt)}function qu(A){let G=0;for(let nt of A)nt.texture!==null&&G++;return G}function Lr(A,G,nt){G.isScene!==!0&&(G=Je);let J=st.get(A),j=_.state.lights,Tt=_.state.shadowsArray,Ft=j.state.version,At=K.getParameters(A,j.state,Tt,G,nt,_.state.lightProbeGridArray),Pt=K.getProgramCacheKey(At),Gt=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let Yt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=R.get(A.envMap||J.environment,Yt),J.envMapRotation=J.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",at),Gt=new Map,J.programs=Gt,J.programVariants=new Map);let re=Gt.get(Pt);if(re!==void 0){if(J.currentProgram===re&&J.lightsStateVersion===Ft)return $u(A,At),re}else At.uniforms=K.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,nt,At),A.onBeforeCompile(At,T),re=K.acquireProgram(At,Pt),Gt.set(Pt,re),J.uniforms=At.uniforms;let zt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=lt.uniform),$u(A,At),J.needsLights=rm(A),J.lightsStateVersion=Ft,J.needsLights&&(zt.ambientLightColor.value=j.state.ambient,zt.sunLights.value=j.state.sun,zt.sunLightShadows.value=j.state.sunShadow,zt.directionalLights.value=j.state.directional,zt.directionalLightShadows.value=j.state.directionalShadow,zt.spotLights.value=j.state.spot,zt.spotLightShadows.value=j.state.spotShadow,zt.rectAreaLights.value=j.state.rectArea,zt.ltc_1.value=j.state.rectAreaLTC1,zt.ltc_2.value=j.state.rectAreaLTC2,zt.pointLights.value=j.state.point,zt.pointLightShadows.value=j.state.pointShadow,zt.hemisphereLights.value=j.state.hemi,zt.sunShadowMatrix.value=j.state.sunShadowMatrix,zt.sunShadowCascade.value=j.state.sunShadowCascade,zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,zt.spotLightMatrix.value=j.state.spotLightMatrix,zt.spotLightMap.value=j.state.spotLightMap,zt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=qu(_.state.lightProbeGridArray),J.currentProgram=re,J.uniformsList=null,re}function nm(A,G,nt,J,j){let Tt=st.get(A),Ft=Tt.currentProgram.id+","+J+","+j,At=Tt.programVariants.get(Ft);return At===void 0?(At=Lr(A,G,nt),Tt.programVariants.set(Ft,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=J,Tt.toneMapping=j),At}function Yu(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=fr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function $u(A,G){let nt=st.get(A);nt.outputColorSpace=G.outputColorSpace,nt.batching=G.batching,nt.batchingColor=G.batchingColor,nt.instancing=G.instancing,nt.instancingColor=G.instancingColor,nt.instancingMorph=G.instancingMorph,nt.skinning=G.skinning,nt.morphTargets=G.morphTargets,nt.morphNormals=G.morphNormals,nt.morphColors=G.morphColors,nt.morphTargetsCount=G.morphTargetsCount,nt.numClippingPlanes=G.numClippingPlanes,nt.numIntersection=G.numClipIntersection,nt.vertexAlphas=G.vertexAlphas,nt.vertexTangents=G.vertexTangents,nt.toneMapping=G.toneMapping}function im(A,G,nt,J,j){G.isScene!==!0&&(G=Je),_t.resetTextureUnits();let Tt=G.fog,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,At=ht===null?T.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ae.workingColorSpace,Pt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Gt=R.get(J.envMap||Ft,Pt),Yt=J.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,re=!!nt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!nt.morphAttributes.position,ne=!!nt.morphAttributes.normal,Oe=!!nt.morphAttributes.color,Te=fi;J.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Te=T.toneMapping);let be=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ln=be!==void 0?be.length:0,Ot=st.get(J),gn=_.state.lights;if(de===!0&&(Ie===!0||A!==ut)){let Pe=A===ut&&J.id===Z;lt.setState(J,A,Pe)}let xe=!1,ds=!1;J.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==gn.state.version||j.isBatchedMesh&&Ot.batching===!1||!j.isBatchedMesh&&Ot.batching===!0||j.isBatchedMesh&&Ot.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ot.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ot.instancing===!1||!j.isInstancedMesh&&Ot.instancing===!0||j.isSkinnedMesh&&Ot.skinning===!1||!j.isSkinnedMesh&&Ot.skinning===!0||j.isInstancedMesh&&Ot.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ot.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ot.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ot.instancingMorph===!1&&j.morphTexture!==null||Ot.envMap!==Gt||J.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==Yt||Ot.vertexTangents!==re||Ot.morphTargets!==zt||Ot.morphNormals!==ne||Ot.morphColors!==Oe||Ot.morphTargetsCount!==ln||Ot.numLightProbeGrids!==qu(_.state.lightProbeGridArray)?xe=!0:(Ot.outputColorSpace!==At||Ot.toneMapping!==Te)&&(ds=!0):(xe=!0,Ot.__version=J.version);let cn=Ot.currentProgram;(xe===!0||ds===!0)&&(cn=ds===!0?nm(J,G,j,At,Te):Lr(J,G,j),L&&J.isNodeMaterial&&L.onUpdateProgram(J,cn,Ot));let Ya=!1,Hi=!1,fs=!1,pe=cn.getUniforms(),je=Ot.uniforms;if(B.useProgram(cn.program)&&(Ya=!0,Hi=!0,fs=!0),J.id!==Z&&(Z=J.id,Hi=!0),Ya||ut!==A){B.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pe.setValue(H,"projectionMatrix",A.projectionMatrix),pe.setValue(H,"viewMatrix",A.matrixWorldInverse);let We=pe.map.cameraPosition;We!==void 0&&We.setValue(H,an.setFromMatrixPosition(A.matrixWorld)),O.logarithmicDepthBuffer&&pe.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&pe.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),ut!==A&&(ut=A,Hi=!0,fs=!0)}if(Ot.needsLights&&(gn.state.sunShadowMap.length>0&&pe.setValue(H,"sunShadowMap",gn.state.sunShadowMap,_t),gn.state.directionalShadowMap.length>0&&pe.setValue(H,"directionalShadowMap",gn.state.directionalShadowMap,_t),gn.state.spotShadowMap.length>0&&pe.setValue(H,"spotShadowMap",gn.state.spotShadowMap,_t),gn.state.pointShadowMap.length>0&&pe.setValue(H,"pointShadowMap",gn.state.pointShadowMap,_t)),j.isSkinnedMesh){pe.setOptional(H,j,"bindMatrix"),pe.setOptional(H,j,"bindMatrixInverse");let Pe=j.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(H,"boneTexture",Pe.boneTexture,_t))}j.isBatchedMesh&&(pe.setOptional(H,j,"batchingTexture"),pe.setValue(H,"batchingTexture",j._matricesTexture,_t),pe.setOptional(H,j,"batchingIdTexture"),pe.setValue(H,"batchingIdTexture",j._indirectTexture,_t),pe.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&pe.setValue(H,"batchingColorTexture",j._colorsTexture,_t));let Xn=nt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&U.update(j,nt,cn),(Hi||Ot.receiveShadow!==j.receiveShadow)&&(Ot.receiveShadow=j.receiveShadow,pe.setValue(H,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(je.envMapIntensity.value=G.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Hv()),Hi){if(pe.setValue(H,"toneMappingExposure",T.toneMappingExposure),Ot.needsLights&&sm(je,fs),Tt&&J.fog===!0&&gt.refreshFogUniforms(je,Tt),gt.refreshMaterialUniforms(je,J,bt,Ut,_.state.transmissionRenderTarget[A.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Pe=S,We=0;for(let ni of _.state.lightProbeGridArray)ni.texture!==null&&(Pe.textures[We]=ni.texture,Pe.min[We]=ni.boundingBox.min,Pe.max[We]=ni.boundingBox.max,Pe.resolution[We]=ni.resolution,Pe.intensity[We]=ni.intensity,We++);for(let ni in Pe)Pe[ni].length=We;je.probesSH.value=Pe.textures,je.probesMin.value=Pe.min,je.probesMax.value=Pe.max,je.probesResolution.value=Pe.resolution,je.probesIntensity.value=Pe.intensity}fr.upload(H,Yu(Ot),je,_t)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(fr.upload(H,Yu(Ot),je,_t),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&pe.setValue(H,"center",j.center),pe.setValue(H,"modelViewMatrix",j.modelViewMatrix),pe.setValue(H,"normalMatrix",j.normalMatrix),pe.setValue(H,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Pe=J.uniformsGroups;for(let We=0,ni=Pe.length;We<ni;We++){let Ju=Pe[We];mt.update(Ju,cn),mt.bind(Ju,cn)}}return cn}function sm(A,G){A.ambientLightColor.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function rm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(A,G,nt){let J=st.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),st.get(A.texture).__webglTexture=G,st.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:nt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let nt=st.get(A);nt.__webglFramebuffer=G,nt.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,nt=0){ht=A,tt=G,$=nt;let J=null,j=!1,Tt=!1;if(A){let At=st.get(A);if(At.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(H.FRAMEBUFFER,At.__webglFramebuffer),Et.copy(A.viewport),Lt.copy(A.scissor),ot=A.scissorTest,B.viewport(Et),B.scissor(Lt),B.setScissorTest(ot),Z=-1;return}else if(At.__webglFramebuffer===void 0)_t.setupRenderTarget(A);else if(At.__hasExternalTextures)_t.rebindTextures(A,st.get(A.texture).__webglTexture,st.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Yt=A.depthTexture;if(At.__boundDepthTexture!==Yt){if(Yt!==null&&st.has(Yt)&&(A.width!==Yt.image.width||A.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(A)}}let Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let Gt=st.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[G])?J=Gt[G][nt]:J=Gt[G],j=!0):A.samples>0&&_t.useMultisampledRTT(A)===!1?J=st.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?J=Gt[nt]:J=Gt,Et.copy(A.viewport),Lt.copy(A.scissor),ot=A.scissorTest}else Et.copy(kt).multiplyScalar(bt).round(),Lt.copy(ee).multiplyScalar(bt).round(),ot=ye;if(nt!==0&&(J=P),B.bindFramebuffer(H.FRAMEBUFFER,J)&&B.drawBuffers(A,J),B.viewport(Et),B.scissor(Lt),B.setScissorTest(ot),j){let At=st.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,At.__webglTexture,nt)}else if(Tt){let At=G;for(let Pt=0;Pt<A.textures.length;Pt++){let Gt=st.get(A.textures[Pt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pt,Gt.__webglTexture,nt,At)}}else if(A!==null&&nt!==0){let At=st.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,At.__webglTexture,nt)}Z=-1};function Zu(A){let G=st.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=O.textureFormatReadable(A.format),G.__typeReadable=O.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,nt,J,j,Tt,Ft,At=0){if(!(A&&A.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Gt=B.getBoundFramebuffer(H.READ_FRAMEBUFFER);B.bindFramebuffer(H.READ_FRAMEBUFFER,Pt);try{let Yt=A.textures[At],re=Yt.format,zt=Yt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let ne=Zu(Yt);if(ne.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-J&&nt>=0&&nt<=A.height-j&&H.readPixels(G,nt,J,j,W.convert(re),W.convert(zt),Tt)}finally{B.bindFramebuffer(H.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,G,nt,J,j,Tt,Ft,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Pt=Pt[Ft]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(G>=0&&G<=A.width-J&&nt>=0&&nt<=A.height-j){let Gt=B.getBoundFramebuffer(H.READ_FRAMEBUFFER);B.bindFramebuffer(H.READ_FRAMEBUFFER,Pt);let Yt=A.textures[At],re=Yt.format,zt=Yt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let ne=Zu(Yt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Oe),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(G,nt,J,j,W.convert(re),W.convert(zt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(H.READ_FRAMEBUFFER,Gt);let Te=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await gf(H,Te,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Oe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Oe),H.deleteSync(Te),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,nt=0){let J=Math.pow(2,-nt),j=Math.floor(A.image.width*J),Tt=Math.floor(A.image.height*J),Ft=G!==null?G.x:0,At=G!==null?G.y:0;_t.setTexture2D(A,0),B.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,nt,0,0,Ft,At,j,Tt),B.unbindTexture()},this.copyTextureToTexture=function(A,G,nt=null,J=null,j=0,Tt=0){let Ft,At,Pt,Gt,Yt,re,zt,ne,Oe,Te=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(nt!==null)Ft=nt.max.x-nt.min.x,At=nt.max.y-nt.min.y,Pt=nt.isBox3?nt.max.z-nt.min.z:1,Gt=nt.min.x,Yt=nt.min.y,re=nt.isBox3?nt.min.z:0;else{let pe=Math.pow(2,-j);Ft=Math.floor(A.width*pe),At=Math.floor(A.height*pe),A.isDataArrayTexture?Pt=Te.depth:A.isData3DTexture?Pt=Math.floor(Te.depth*pe):Pt=1,Gt=0,Yt=0,re=0}J!==null?(zt=J.x,ne=J.y,Oe=J.z):(zt=0,ne=0,Oe=0);let be=W.convert(G.format),ln=W.convert(G.type),Ot;G.isData3DTexture?(_t.setTexture3D(G,0),Ot=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(_t.setTexture2DArray(G,0),Ot=H.TEXTURE_2D_ARRAY):(_t.setTexture2D(G,0),Ot=H.TEXTURE_2D),B.activeTexture(H.TEXTURE0),B.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let gn=B.getParameter(H.UNPACK_ROW_LENGTH),xe=B.getParameter(H.UNPACK_IMAGE_HEIGHT),ds=B.getParameter(H.UNPACK_SKIP_PIXELS),cn=B.getParameter(H.UNPACK_SKIP_ROWS),Ya=B.getParameter(H.UNPACK_SKIP_IMAGES);B.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),B.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),B.pixelStorei(H.UNPACK_SKIP_PIXELS,Gt),B.pixelStorei(H.UNPACK_SKIP_ROWS,Yt),B.pixelStorei(H.UNPACK_SKIP_IMAGES,re);let Hi=A.isDataArrayTexture||A.isData3DTexture,fs=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let pe=st.get(A),je=st.get(G),Xn=st.get(pe.__renderTarget),Pe=st.get(je.__renderTarget);B.bindFramebuffer(H.READ_FRAMEBUFFER,Xn.__webglFramebuffer),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let We=0;We<Pt;We++)Hi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.get(A).__webglTexture,j,re+We),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,st.get(G).__webglTexture,Tt,Oe+We)),H.blitFramebuffer(Gt,Yt,Gt+Ft,Yt+At,zt,ne,zt+Ft,ne+At,H.DEPTH_BUFFER_BIT,H.NEAREST);B.bindFramebuffer(H.READ_FRAMEBUFFER,null),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||st.has(A)){let pe=st.get(A),je=st.get(G);B.bindFramebuffer(H.READ_FRAMEBUFFER,N),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let Xn=0;Xn<Pt;Xn++)Hi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pe.__webglTexture,j,re+Xn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,j),fs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.__webglTexture,Tt,Oe+Xn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,je.__webglTexture,Tt),j!==0?H.blitFramebuffer(Gt,Yt,Gt+Ft,Yt+At,zt,ne,zt+Ft,ne+At,H.COLOR_BUFFER_BIT,H.NEAREST):fs?H.copyTexSubImage3D(Ot,Tt,zt,ne,Oe+Xn,Gt,Yt,Ft,At):H.copyTexSubImage2D(Ot,Tt,zt,ne,Gt,Yt,Ft,At);B.bindFramebuffer(H.READ_FRAMEBUFFER,null),B.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fs?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ot,Tt,zt,ne,Oe,Ft,At,Pt,be,ln,Te.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Ot,Tt,zt,ne,Oe,Te.width,Te.height,Pt,be,Te.data):H.texSubImage3D(Ot,Tt,zt,ne,Oe,Ft,At,Pt,be,ln,Te):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,zt,ne,Ft,At,be,ln,Te.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,zt,ne,Te.width,Te.height,be,Te.data):H.texSubImage2D(H.TEXTURE_2D,Tt,zt,ne,Ft,At,be,ln,Te);B.pixelStorei(H.UNPACK_ROW_LENGTH,gn),B.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xe),B.pixelStorei(H.UNPACK_SKIP_PIXELS,ds),B.pixelStorei(H.UNPACK_SKIP_ROWS,cn),B.pixelStorei(H.UNPACK_SKIP_IMAGES,Ya),Tt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Ot),B.unbindTexture()},this.initRenderTarget=function(A){st.get(A).__webglFramebuffer===void 0&&_t.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?_t.setTextureCube(A,0):A.isData3DTexture?_t.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?_t.setTexture2DArray(A,0):_t.setTexture2D(A,0),B.unbindTexture()},this.resetState=function(){tt=0,$=0,ht=null,B.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var _r=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Vv={mud:{kind:"mud",vmax:17,drag:15,grip:.32,turn:.75,hint:"Barro: pasa por el lado seco"}},tu={id:"cantera-1",slug:"cantera",v:5,name:"La Cantera",theme:"cantera",sub:"Saltos grandes y curvas amplias. El gas va solo: derrapa, vuela y clava la ca\xEDda.",segs:[{l:200,j:[{at:62,h:1.7,up:8,top:14,down:16},{at:126,h:2.5,up:10,top:19,down:22}]},{a:-90,r:30},{l:140,j:[{at:36,h:2.8,up:10,top:28,down:27,gap:.75}]},{a:-90,r:30},{l:205,j:[{at:18,n:6,p:8,h:.7},{at:98,h:2.6,up:10,top:29,down:30}]},{a:180,r:40},{l:220,j:[{at:78,h:4.3,up:13,top:33,down:36,gap:.7}]},{a:75,r:38},{l:90,j:[{at:16,h:1.5,up:8,top:16,down:22}]},{a:-110,r:32},{l:160,j:[{at:40,h:2.9,up:10,top:30,down:30,gap:.6}]},{a:-75,r:34},{l:280,j:[{at:14,n:4,p:9,h:.7},{at:92,h:4.8,up:13,top:40,down:42}]}]},ep={id:"bosque",slug:"bosque",v:2,name:"El Bosque",theme:"bosque",relief:{amp:.8,freq:1.1},sub:"Curvas enlazadas, saltos cortos y barro. Aqu\xED gana quien traza bien.",segs:[{l:120,j:[{at:55,h:1.2,up:7,top:9,down:14}]},{a:40,r:30},{a:-80,r:30},{a:40,r:30},{l:50,m:[{at:12,len:26,side:-1}]},{a:-180,r:30},{l:130,m:[{at:28,len:30,side:1}],j:[{at:80,h:1.4,up:7,top:11,down:16}]},{a:-35,r:28},{a:70,r:28},{a:-35,r:28},{l:40},{a:180,r:30},{l:70,m:[{at:20,len:28,side:-1}]},{a:45,r:30},{a:-90,r:30},{a:45,r:30},{l:70,j:[{at:28,h:1.3,up:7,top:10,down:15}]},{a:-180,r:30},{l:60,j:[{at:14,n:4,p:7,h:.45}]},{a:-40,r:28},{a:80,r:28},{a:-40,r:28},{l:70,m:[{at:14,len:30,side:1}]},{a:180,r:30},{l:190,m:[{at:24,len:24,side:-1},{at:62,len:24,side:1}],j:[{at:112,h:1.6,up:8,top:12,down:18}]}]},np={id:"noche",slug:"noche",v:2,name:"La Nocturna",theme:"noche",relief:{amp:.7,freq:1},sub:"Circuito iluminado con focos. F\xEDate de las balizas y del faro.",segs:[{l:180,j:[{at:70,h:2,up:9,top:15,down:20}]},{a:90,r:34},{l:130,j:[{at:40,h:2.8,up:10,top:26,down:30}]},{a:90,r:34},{l:100,j:[{at:30,n:5,p:8,h:.65}]},{a:-90,r:36},{l:110,j:[{at:40,h:2.4,up:9,top:20,down:26}]},{a:-90,r:36},{l:210,j:[{at:80,h:4.2,up:13,top:32,down:36,gap:.6}]},{a:180,r:34},{l:150,j:[{at:55,h:3,up:11,top:26,down:30}]},{a:-60,r:40},{a:60,r:40},{l:170,j:[{at:50,h:3.4,up:11,top:30,down:34}]}]},ip={id:"costa",slug:"costa",v:2,name:"La Costa",theme:"costa",relief:{amp:.5,freq:1},sub:"Por el borde del mar: curvas largas, saltos y vistas.",segs:[{l:170,j:[{at:70,h:2,up:9,top:15,down:20}]},{a:35,r:60},{a:-35,r:60},{l:150,j:[{at:50,h:3,up:11,top:25,down:30}]},{a:-45,r:55},{a:45,r:55},{l:130,j:[{at:30,n:5,p:8,h:.65}]},{a:50,r:45},{a:-100,r:45},{a:50,r:45},{l:180,j:[{at:60,h:4.2,up:13,top:30,down:38,gap:.6}]},{a:-40,r:50},{a:40,r:50},{l:120,j:[{at:40,h:2.2,up:9,top:17,down:22}]},{a:40,r:50},{a:-40,r:50},{l:200,j:[{at:70,h:4.5,up:13,top:34,down:40}]}]},xi=[tu,ep,np,ip],sp=6048e5,rp=3816e5,eu=i=>Math.floor((i-rp)/sp),ap=i=>(i+1)*sp+rp,Wv=i=>i.map(t=>({...t,...t.a&&{a:-t.a},...t.m&&{m:t.m.map(e=>({...e,side:-e.side}))}})),tp=[[ip,"Valle Hondo","bosque","La Costa del rev\xE9s y entre abetos.",.8],[tu,"Cantera a Oscuras","noche","La Cantera del rev\xE9s y de noche: los saltos grandes, a la luz del faro.",1.1],[np,"Tierra Roja","cantera","La Nocturna del rev\xE9s y a pleno sol.",1.1],[ep,"Bosque de Medianoche","noche","El Bosque del rev\xE9s y de noche. Ojo al barro.",.6]];function vr(i=eu(Date.now())){let[t,e,n,s,r]=tp[i%tp.length];return{id:`semana-${i}`,slug:"semana",v:2,week:i,name:e,theme:n,sub:s,relief:{amp:r,freq:1},segs:Wv(t.segs)}}var op=i=>i==="semana"?vr():xi.find(t=>t.slug===i)||tu;function Xv(i,t){return 4.2*Math.sin(i*.017+1.2)*Math.cos(t*.015+.4)+1.9*Math.sin(i*.041+t*.033)+.8*Math.sin(t*.083-i*.061)}function qv(i,t){let e=t-i.at;if(e<=0||e>=i.len)return 0;if(i.n)return i.h*(1-Math.cos(2*Math.PI*e/i.p))/2;if(e<i.up)return i.h*Math.pow(e/i.up,1.5);let n=e-i.up;return n<i.top?i.h*(1-(i.gap||0)*Math.min(_r(n/4),_r((i.top-n)/7))):i.h*(1+Math.cos(Math.PI*(n-i.top)/i.down))/2}function Na(i){let{amp:t=1,freq:e=1}=i.relief||{},n=(T,D)=>t*Xv(T*e,D*e),s=[],r=[],a=[];for(let T of i.segs){let D=s.length*1,L=T.l??Math.abs(T.a)*Math.PI/180*T.r,P=Math.round(L/1),N=T.a?T.a*Math.PI/180/(P*1):0;for(let q=0;q<P;q++)s.push(N);for(let q of T.j||[])r.push({...q,at:D+q.at,len:q.n?q.n*q.p:q.up+q.top+q.down});for(let q of T.m||[])a.push({...q,at:D+q.at})}let o=(T,D,L=1)=>{for(let P=0;P<L;P++)T=T.map((N,q)=>{let tt=0,$=0;for(let ht=Math.max(0,q-D);ht<=Math.min(T.length-1,q+D);ht++)tt+=T[ht],$++;return tt/$});return T},l=o(s,7),c=l.length,h=[0],u=[0],d=[0];for(let T=1;T<c;T++){d[T]=d[T-1]+l[T-1]*1;let D=(d[T]+d[T-1])/2;h[T]=h[T-1]+Math.sin(D)*1,u[T]=u[T-1]+Math.cos(D)*1}let m=o(h.map((T,D)=>n(T,u[D])),12,2),x=(c-1)*1,v=(T,D)=>{let L=Math.min(Math.max(D/1,0),c-1.0001),P=L|0;return T[P]+(T[P+1]-T[P])*(L-P)};function p(T,D,L,P={}){let N=0,q=c-1;L!=null&&(N=Math.max(0,(L|0)-12),q=Math.min(c-1,(L|0)+12));let tt=N,$=1/0;for(let Z=N;Z<=q;Z++){let ut=(T-h[Z])**2+(D-u[Z])**2;ut<$&&($=ut,tt=Z)}let ht=1/0;for(let Z=Math.max(0,tt-1);Z<Math.min(c-1,tt+1);Z++){let ut=h[Z+1]-h[Z],Et=u[Z+1]-u[Z],Lt=ut*ut+Et*Et,ot=Math.min(1,Math.max(0,((T-h[Z])*ut+(D-u[Z])*Et)/Lt)),ct=T-h[Z]-ut*ot,yt=D-u[Z]-Et*ot,Rt=ct*ct+yt*yt;Rt<ht&&(ht=Rt,P.s=(Z+ot)*1,P.d=Math.sqrt(Rt)*(ct*Et-yt*ut>=0?1:-1))}return P}function g(T){let D=v(m,T);for(let L of r)T>L.at&&T<L.at+L.len&&(D+=qv(L,T));return D}function y(T,D,L,P){let N=Math.abs(P),q=n(T,D);if(N>=16)return q;let tt=v(l,L),$=-Math.sign(tt)*P,ht=$>0?Math.min(1,Math.abs(tt)*30)*2*_r(($-2)/5):0,Z=_r((N-6-1)/9);return(g(L)+ht)*(1-Z)+q*Z}let w={},S=(T,D,L)=>(p(T,D,L,w),y(T,D,w.s,w.d)),E=(T,D=0)=>{let L=v(d,T);return{x:v(h,T)+Math.cos(L)*D,z:v(u,T)-Math.sin(L)*D,yaw:L}},_=(T,D)=>{for(let L of a)if(T>L.at&&T<L.at+L.len&&D*L.side>-1)return Vv.mud;return null},f=T=>{let D=0;for(let L of a)D-=L.side*3.5*_r((T-L.at+30)/20)*_r((L.at+L.len+10-T)/10);return Math.max(-3.5,Math.min(3.5,D))},b=T=>r.some(D=>T>D.at-(D.n?8:30)&&T<D.at+D.len+2),I=T=>{for(;T>14&&b(T);)T--;return Math.max(14,T)};return{def:i,X:h,Z:u,T:d,K:l,L:x,n:c,feats:r,mud:a,start:14,finish:x-38,nearest:p,heightAt:y,ground:S,natural:n,pos:E,soil:_,line:f,safe:I,curv:T=>v(l,T)}}var ns=1/120,Rs=20,Hn=i=>Math.atan2(Math.sin(i),Math.cos(i)),es=(i,t,e)=>Math.min(e,Math.max(t,i)),Yv=7.1-.5,$v=[.5,1.2,2],Zv=[0,2.5,4.5,7],yr=class{constructor(t,e=1){this.track=t,this.power=e,this.events=[],this.q={},this.reset()}reset(){this.turbo=.5,this.clean=0,this.flow=0,this.flips=0,this.crashes=0,this.place(this.track.start,0)}place(t,e){let n=this.track.pos(t);Object.assign(this,{x:n.x,z:n.z,yaw:n.yaw,s:t,d:0,y:this.track.ground(n.x,n.z,t),vx:Math.sin(n.yaw)*e,vz:Math.cos(n.yaw)*e,vy:0,pitch:0,pitchVel:0,steer:0,lean:0,whip:0,whipMin:0,whipMax:0,rot:0,soil:null,grounded:!0,airT:0,down:0,boosting:!1,braking:!1,slip:0,off:!1,drift:0,dir:0,tier:0,brakeT:0,upLock:!1,downLock:!1}),this.pitch=this.slope()}get speed(){return Math.hypot(this.vx,this.vz)}slope(t=this.yaw){let e=Math.sin(t)*.7,n=Math.cos(t)*.7,s=this.track;return Math.atan2(s.ground(this.x+e,this.z+n,this.s)-s.ground(this.x-e,this.z-n,this.s),1.4)}predict(){let{x:t,y:e,z:n,vy:s,s:r}=this,a=0,o=.03,l={};for(;a<5&&(s-=Rs*o,t+=this.vx*o,n+=this.vz*o,e+=s*o,a+=o,this.track.nearest(t,n,r,l),r=l.s,!(e<=this.track.heightAt(t,n,r,l.d))););let c=this.speed||1,h=this.vx/c*.7,u=this.vz/c*.7;return{t:a,s:r,pitch:Math.atan2(this.track.ground(t+h,n+u,r)-this.track.ground(t-h,n-u,r),1.4)}}crash(){this.crashes++,this.down=.95,this.flow=0,this.boosting=!1,this.events.push({type:"crash",vx:this.vx,vy:this.vy,vz:this.vz})}step(t){let e=ns,n=this.track;if(this.down>0){this.down-=e,this.down<=0&&(this.place(n.safe(this.s),17),this.events.push({type:"respawn"}));return}this.steer+=(t.steer-this.steer)*(1-Math.exp(-17*e)),t.up||(this.upLock=!1),t.down||(this.downLock=!1),this.grounded?this.ride(t,e):this.fly(t,e),!(this.down>0)&&(n.nearest(this.x,this.z,this.s,this.q),this.s=this.q.s,this.d=this.q.d)}fence(t){let e=this.track,n=this.q;e.nearest(this.x,this.z,this.s,n);let s=Math.abs(n.d)-Yv;if(s<0){this.off=!1;return}let r=Math.sign(n.d),a=e.pos(n.s),o=Math.cos(a.yaw)*r,l=-Math.sin(a.yaw)*r;this.x-=o*s,this.z-=l*s;let c=this.speed,h=this.vx*o+this.vz*l;if(h>0){this.vx-=o*h*1.2,this.vz-=l*h*1.2;let d=c*(h>4?1-Math.min(.3,h*.015):Math.exp(-.35*t))/(this.speed||1);this.vx*=d,this.vz*=d,h>4&&this.events.push({type:"wall",v:h}),h>9&&(this.flow=0,this.drift=this.tier=0)}let u=Hn(this.yaw-a.yaw);u*r>0&&(this.yaw-=u*(h>4?.75:1-Math.exp(-9*t))),this.off=!0}endDrift(t=!0){let e=this.tier,n=this.drift;return this.drift=this.dir=this.tier=0,!t||!e?0:(this.turbo=Math.min(1,this.turbo+.05*(e-1)),this.events.push({type:"drift",t:n,tier:e}),Zv[e])}ride(t,e){let n=this.track,s=Math.sin(this.yaw),r=Math.cos(this.yaw),a=this.vx*s+this.vz*r,o=this.vx*r-this.vz*s;this.braking=t.down&&!this.downLock&&a>1,this.boosting=t.up&&this.turbo>0&&!this.braking,this.brakeT=this.braking?this.brakeT+e:0,this.braking&&Math.abs(t.steer)>.3&&(this.dir||a>11)&&(this.dir=Math.sign(t.steer)),this.dir&&(!this.braking||a<8)&&(a+=this.endDrift());let l=this.dir!==0;l&&(Math.abs(t.steer)>.3&&(this.drift+=e,this.turbo=Math.min(1,this.turbo+(this.off?0:.42)*e)),this.drift>=$v[this.tier]&&this.events.push({type:"tier",tier:++this.tier})),this.boosting&&(this.turbo=Math.max(0,this.turbo-.42*e));let c=this.soil=n.soil(this.s,this.d),h=Math.min(this.off?22:(this.boosting?38:29)*(1+this.flow*.025),c?c.vmax:99)*this.power,u=this.boosting?30:18;a+=(this.braking?l?-4:a>6?this.brakeT<.18?-9:-26:0:Math.max(this.off?-12:c?-c.drag:-5,u*(1-a/h)))*e;let d=this.slope();a-=Rs*.3*Math.sin(d)*e;let m=n.curv(this.s),x=-Math.sign(m)*this.d>2&&Math.abs(m)>.012,v=(2.7-1.15*es(a/34,0,1))*(this.braking?1.45:1)*(x?1.2:1)*(c?c.turn:1)*es(a/5,0,1);this.yaw-=this.steer*v*e,t.steer||(this.yaw+=es(Hn(n.pos(this.s).yaw-this.yaw),-.6,.6)*1.4*e);let p=(l?3.2:this.braking?4:7.5)*(x?1.35:1)*(c?c.grip:1),g=Math.abs(o);o*=Math.exp(-p*e),a+=(g-Math.abs(o))*.35,this.slip=o,s=Math.sin(this.yaw),r=Math.cos(this.yaw),this.vx=s*a+r*o,this.vz=r*a-s*o,this.x+=this.vx*e,this.z+=this.vz*e,this.fence(e);let y=n.ground(this.x,this.z,this.s),w=(y-this.y)/e,S=this.vy-Rs*e;this.lean+=(this.steer*es(a/14,0,1)*.62-this.lean)*(1-Math.exp(-9*e));let E=()=>this.y+this.vy*.1-Rs*.005-n.ground(this.x+this.vx*.1,this.z+this.vz*.1,this.s);if(S-w>.55&&E()>.1){let _=this.endDrift()/(this.speed||1);this.vx*=1+_,this.vz*=1+_,this.grounded=!1,this.vy=S,this.y+=S*e,this.airT=0,this.rot=0,this.whipMin=this.whipMax=0,this.soil=null,this.pitchVel=.2,this.upLock=t.up,this.downLock=t.down,this.boosting=this.braking=!1,this.events.push({type:"jump"})}else this.y=y,this.vy=es(w,-25,25),this.pitch+=Hn(d-this.pitch)*(1-Math.exp(-16*e)),this.whip*=Math.exp(-10*e)}fly(t,e){let n=this.track;this.airT+=e,this.slip=0;let s=(t.down&&!this.downLock?1:0)-(t.up&&!this.upLock?1:0);s?this.pitchVel=es(this.pitchVel+s*28*e,-7.4,7.4):this.pitchVel*=Math.exp(-8*e),this.pitch+=this.pitchVel*e,this.rot+=this.pitchVel*e,this.whip+=(this.steer-this.whip)*(1-Math.exp(-6*e)),this.whipMax=Math.max(this.whipMax,this.whip),this.whipMin=Math.min(this.whipMin,this.whip),this.lean*=Math.exp(-4*e);let r=-this.steer*.35*e,a=Math.cos(r),o=Math.sin(r);this.yaw+=r,[this.vx,this.vz]=[this.vx*a+this.vz*o,this.vz*a-this.vx*o],this.vy-=Rs*e,this.x+=this.vx*e,this.z+=this.vz*e,this.y+=this.vy*e,this.fence(e);let l=n.ground(this.x,this.z,this.s);if(this.y>l)return;this.y=l,this.grounded=!0,this.upLock=this.downLock=!1;let c=this.slope(),h=Math.tan(this.slope(Math.atan2(this.vx,this.vz)))*this.speed,u=Math.max(0,h-this.vy)*Math.cos(c),d=Math.abs(Hn(this.pitch-c));if(this.airT>.4){let m=Math.floor((Math.abs(this.rot)+1.1)/(2*Math.PI)),x=Math.abs(this.whip)>.8;if(d>.95||u>28){this.crash();return}let v=d<.2&&u<17&&!x?"perfect":d<.38&&!x?"good":"rough",p=Math.max(this.whipMax,-this.whipMin)>.7&&!x,g=this.whipMax>.7&&this.whipMin<-.7&&!x,y=1-es((u-11)*.025,0,.4);v==="rough"?y*=.8:v==="perfect"&&(y=Math.max(y,1)*1.08,this.clean++),this.flow=v==="rough"?0:Math.min(6,this.flow+(v==="perfect"?1:0)+(m||p?1:0)),this.vx*=y,this.vz*=y,this.turbo=Math.min(1,this.turbo+(v==="perfect"?.3:v==="good"?.1:0)+(v==="rough"?0:m*.5+(p?.15:0))),this.flips+=m,this.events.push({type:"land",q:v,imp:u,diff:d,flips:m,back:this.rot>0,whip:p,whip2:g,airT:this.airT,s:this.s})}this.pitch=Hn(this.pitch),this.vy=es(h,-25,25)}};var sc={haze:15976864,mid:10474447,top:2854840,fog:[110,480],hemi:[13626098,11035194,1.5],sun:[16768944,3],dirt:11097647,dirtD:8468767,dirtL:13468752,lip:14721130,grass:9280076,grass2:11773273,rock:11823434,rock2:14129778,stone:12615516,hills:1,tree:"pino",trunk:8014386,leaf:5012037,leaf2:6591311,bush:[7308355,10133586],trees:.2,rocks:.07,bushes:.25,dust:12614220,clod:8141087},rc={cantera:sc,bosque:{...sc,haze:12571588,mid:10471119,top:4030376,fog:[60,330],hemi:[14019824,5003826,1.5],sun:[16773320,2.5],dirt:9067833,dirtD:6964265,dirtL:11238478,lip:13674100,grass:5208633,grass2:6852419,rock:6124374,rock2:8227948,stone:9145728,mud:3153946,wet:7105124,hills:.7,tree:"abeto",trunk:6110506,leaf:3105856,leaf2:4094536,bush:[4155954,6261308],trees:.5,rocks:.05,bushes:.35,dust:10122064,clod:4861725},costa:{...sc,haze:13625582,mid:9425130,top:2324425,fog:[170,700],hemi:[14742783,11569754,1.5],sun:[16773324,3],dirt:12154698,dirtD:9787442,dirtL:14459762,lip:15910290,grass:8365394,grass2:11057254,rock:9411178,rock2:12167288,stone:12166284,hills:.6,sea:1345204,sea2:4178127,beach:15784096,tree:"palmera",trunk:9069632,leaf:4164170,leaf2:5743959,bush:[6262597,9416277],trees:.07,rocks:.05,bushes:.22},noche:{...sc,night:!0,haze:1317683,mid:1515588,top:461340,fog:[80,360],hemi:[8360920,2761792,1.05],sun:[10335487,1.1],dirt:9263681,dirtD:6701104,dirtL:11565402,lip:16767392,grass:4152134,grass2:5599310,rock:4014688,rock2:5659258,stone:6974080,mud:2759706,wet:7304848,hills:.9,leaf:3035968,leaf2:3892809,bush:[3494716,4745288],dust:10254954,clod:5452840}};var Jv=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sn=i=>new Vt(i);function nu(i){let t=i.toNonIndexed(),e=t.attributes.color;for(let n=0;n<e.count;n+=3){let s=l=>(e.getComponent(n,l)+e.getComponent(n+1,l)+e.getComponent(n+2,l))/3,r=s(0),a=s(1),o=s(2);for(let l=0;l<3;l++)e.setXYZ(n+l,r,a,o)}return t.computeVertexNormals(),t}function Kv(i,t){let e=i.attributes.position.array,n=new Map;for(let s=0;s<e.length;s+=9){let r=Math.floor(e[s]/t)+","+Math.floor(e[s+2]/t);n.has(r)||n.set(r,[]),n.get(r).push(s)}return[...n.values()].map(s=>{let r=new De;for(let[a,o]of Object.entries(i.attributes)){if(o.itemSize!==3)continue;let l=new Float32Array(s.length*9);s.forEach((c,h)=>l.set(o.array.subarray(c,c+9),h*9)),r.setAttribute(a,new en(l,3))}return r})}function jv(i){let t=[],e=[],n=[];for(let[r,a]of i){let o=r.index?r.toNonIndexed():r,l=sn(a);for(let c of o.attributes.position.array)t.push(c);for(let c of o.attributes.normal.array)e.push(c);for(let c=0;c<o.attributes.position.count;c++)n.push(l.r,l.g,l.b)}let s=new De;for(let[r,a]of[["position",t],["normal",e],["color",n]])s.setAttribute(r,new Zt(a,3));return s}function lp(i,t){let e=new Xe;i.add(e);let n=Jv(7),s=(k,X)=>new Ni({color:k,flatShading:!0,...X}),r=rc[t.def.theme],a=t.natural,o=new Zr(r.haze,...r.fog),l=[],c=new vs(900,24,16),h=[],u=sn(r.top),d=sn(r.mid),m=sn(r.haze);for(let k=0;k<c.attributes.position.count;k++){let X=c.attributes.position.getY(k)/900,Y=X<.16?m.clone().lerp(d,Math.max(0,X)/.16):d.clone().lerp(u,Math.min(1,(X-.16)/.5));h.push(Y.r,Y.g,Y.b)}c.setAttribute("color",new Zt(h,3));let x=new we(c,new nn({vertexColors:!0,side:qe,fog:!1,depthWrite:!1}));x.renderOrder=-1,e.add(x),e.add(new Ms(...r.hemi));let v=new Ki(...r.sun);v.castShadow=!0,v.shadow.mapSize.setScalar(matchMedia("(pointer: coarse)").matches?1024:2048),Object.assign(v.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:160}),v.shadow.bias=-8e-4,v.shadow.normalBias=.06,e.add(v,v.target);let p=[];if(r.night)for(let k=12,X=0;k<t.L;k+=34,X++){let Y=(X%2?1:-1)*9,at=t.pos(k,Y);p.push({x:at.x,z:at.z,y:t.heightAt(at.x,at.z,k,Y),r:at.yaw,side:Math.sign(Y)})}let g=(k,X,Y)=>{if(!r.night)return k;let at=0;for(let xt of p){let wt=(X-xt.x)**2+(Y-xt.z)**2;wt<900&&(at+=(1-Math.sqrt(wt)/30)**2)}return at=Math.min(1.1,at),k.r*=.8+2.6*at,k.g*=.8+2.1*at,k.b*=.85+1.3*at,k},y=[-16,-13,-10,-8,-7,-6,-4.5,-3,-1.6,-.6,.6,1.6,3,4.5,6,7,8,10,13,16],w=y.length,S=sn(r.dirt),E=sn(r.dirtD),_=sn(r.dirtL),f=sn(r.lip),b=sn(r.grass),I=sn(r.grass2),T=sn(r.mud||0),D=sn(r.wet||0),L=new Ni({vertexColors:!0,flatShading:!0}),P=k=>t.feats.some(X=>!X.n&&k>X.at+X.up-1.6&&k<X.at+X.up+.6),N=new Vt;for(let k=0;k<t.n-1;k+=120){let X=Math.min(t.n-1,k+120),Y=[],at=[],xt=[];for(let se=k;se<=X;se++)for(let ve=0;ve<w;ve++){let fe=y[ve],Mn=t.pos(se,fe),Tn=Math.abs(fe);if(Y.push(Mn.x,t.heightAt(Mn.x,Mn.z,se,fe)-(Tn>15?.25:0),Mn.z),Tn<=7){N.copy(S).lerp(n()<.5?E:_,n()*.55);let Wn=Math.sin(se*.05)*1.5;Math.abs(fe-Wn)<1.3&&N.lerp(E,.5),Tn>5&&N.lerp(_,.45),P(se)&&N.lerp(f,.8)}else N.copy(Tn<8.5?_:b).lerp(I,n()*.6);if((Tn<=7&&t.soil(se,fe)?.kind)==="mud"&&N.copy(T).lerp(D,n()<.16?.8:n()*.12),g(N,Mn.x,Mn.z),at.push(N.r,N.g,N.b),se<X&&ve<w-1){let Wn=(se-k)*w+ve;xt.push(Wn,Wn+w,Wn+1,Wn+1,Wn+w,Wn+w+1)}}let wt=new De;wt.setAttribute("position",new Zt(Y,3)),wt.setAttribute("color",new Zt(at,3)),wt.setIndex(xt);let Nt=new we(nu(wt),L);Nt.receiveShadow=!0,e.add(Nt)}let q=t.X,tt=t.Z,$=Math.min(...q),ht=Math.max(...q),Z=Math.min(...tt),ut=Math.max(...tt),Et=($+ht)/2,Lt=(Z+ut)/2,ot=(k,X)=>Math.hypot(Math.max($-k,k-ht,0),Math.max(Z-X,X-ut,0)),ct=(k,X)=>{let Y=Math.max(0,ot(k,X)-45);return a(k,X)+Math.min(1,Y/260)*r.hills*(55+38*Math.sin(k*.019+2)*Math.cos(X*.023)+14*Math.sin(k*.06-X*.05))},yt=-6,Rt=k=>{let X=0;for(;X<t.n-1&&tt[X]<k;)X++;return q[X]+19},Ut=r.sea?Array.from({length:Math.ceil((ut-Z+800)/4)+1},(k,X)=>Rt(Z-400+X*4)):null,bt=k=>Ut[Math.max(0,Math.min(Ut.length-1,Math.round((k-Z+400)/4)))],qt=(k,X)=>r.sea?Math.max(0,Math.min(1,(k-bt(X))/26)):0,Ce=(k,X)=>{let Y=qt(k,X),at=Y*Y*(3-2*Y);return at?ct(k,X)*(1-at)-11*at:ct(k,X)},kt=5,ee=Math.ceil((ht-$+620)/kt),ye=Math.ceil((ut-Z+620)/kt),Kt=(k,X)=>{let Y=1e9;for(let at=0;at<t.n;at+=3){let xt=(k-q[at])**2+(X-tt[at])**2;xt<Y&&(Y=xt)}return Math.sqrt(Y)},Se=new ui(ee*kt,ye*kt,ee,ye);Se.rotateX(-Math.PI/2),Se.translate(Et,0,Lt);let de=Se.attributes.position,Ie=[],Me=sn(r.rock),an=sn(r.rock2);for(let k=0;k<de.count;k++){let X=de.getX(k),Y=de.getZ(k),at=ot(X,Y),xt=at<20?Kt(X,Y):99;de.setY(k,Ce(X,Y)-(xt<8.5?7:xt<17?.3:0)),N.copy(b).lerp(I,n()*.7),at>60&&N.lerp(n()<.5?Me:an,Math.min(1,(at-60)/90)*(.6+n()*.4)),r.sea&&X>bt(Y)-5&&N.set(r.beach).lerp(I,n()*.15),at<20&&g(N,X,Y),Ie.push(N.r,N.g,N.b)}Se.setAttribute("color",new Zt(Ie,3));for(let k of Kv(nu(Se),300)){let X=new we(k,L);X.receiveShadow=!0,e.add(X)}let Ne=[],Je=[],Ke=[],ke=new le,H=new Sn,on=new Bn(0,0,0,"YXZ"),C=(k,X,Y,at)=>{let xt=new Map;for(let wt of Y){let Nt=Math.floor(wt.x/210)+","+Math.floor(wt.z/210);xt.has(Nt)||xt.set(Nt,[]),xt.get(Nt).push(wt)}for(let wt of xt.values()){let Nt=O(k,X,wt,at);Nt.frustumCulled=!0,l.push(Nt)}},O=(k,X,Y,at=!0)=>{let xt=new rr(k,X,Y.length);return Y.forEach((wt,Nt)=>{H.setFromEuler(on.set(wt.rx||0,wt.r||0,0)),ke.compose(new F(wt.x,wt.y,wt.z),H,new F(wt.sx??wt.k??1,wt.sy??wt.k??1,wt.k??1)),xt.setMatrixAt(Nt,ke),wt.c&&xt.setColorAt(Nt,sn(wt.c))}),xt.castShadow=at,xt.frustumCulled=!1,e.add(xt),xt};for(let k=0;k<5200;k++){let X=$-130+n()*(ht-$+260),Y=Z-130+n()*(ut-Z+260),at=Kt(X,Y),xt=n(),wt=Math.sin(X*.045)*Math.cos(Y*.05)>-.15,Nt={x:X,z:Y,y:ct(X,Y),r:n()*6};r.sea&&X>bt(Y)-3||(xt<r.trees&&at>21&&(wt||r.tree==="abeto")?Ne.push({...Nt,k:.8+n()*.8}):xt<r.trees+r.rocks&&at>18?Je.push({...Nt,k:.5+n()*n()*3}):xt>1-r.bushes&&at>12&&at<60&&Ke.push({...Nt,y:Nt.y-.1,k:.4+n()*.8,c:r.bush[n()<.5?0:1]}))}let B;r.tree==="palmera"?B=[[new vn(.18,.32,6,6).translate(0,3,0),r.trunk],...Array.from({length:6},(k,X)=>[new Pi(.5,3.2,4).scale(1,1,.25).rotateZ(-1.85).translate(1.45,5.9,0).rotateY(X*Math.PI/3),X%2?r.leaf:r.leaf2])]:r.tree==="abeto"?B=[[new vn(.18,.34,3,5).translate(0,1.4,0),r.trunk],[new Pi(2.3,4.2,7).translate(0,4.3,0),r.leaf],[new Pi(1.6,3.4,7).translate(0,6.4,0),r.leaf2]]:B=[[new vn(.16,.32,5,5).translate(0,2.4,0),r.trunk],[new Di(2.7,1).scale(1,.5,1).translate(0,5.5,0),r.leaf],[new Di(1.7,0).scale(1,.55,1).translate(.7,6.7,.3),r.leaf2]],C(jv(B),s(16777215,{vertexColors:!0}),Ne,!0),C(new ca(1,0).scale(1,.7,1.2),s(r.stone),Je,!0),C(new Di(.9,0).scale(1,.8,1),s(16777215),Ke,!1);let dt=null,st=null;if(r.sea){let k=new ui(1800,1800,90,90).rotateX(-Math.PI/2),X=[],Y=sn(r.sea),at=sn(r.sea2);for(let fe=0;fe<k.attributes.position.count;fe++)N.copy(Y).lerp(at,n()**3),X.push(N.r,N.g,N.b);k.setAttribute("color",new Zt(X,3)),dt=new we(nu(k),L),dt.position.y=yt,e.add(dt);let xt=[],wt=[];for(let fe=Z-150;fe<ut+250;fe+=5){let Mn=bt(fe);for(;Ce(Mn,fe)>yt&&Mn<bt(fe)+30;)Mn+=.5;xt.push({x:Mn+.6+n(),z:fe,y:yt+.06,r:Math.atan2(bt(fe+4)-bt(fe-4),8),k:1})}st=O(new Be(1.4,.08,5.4),new nn({color:16055295}),xt,!1);for(let fe=Z+60;fe<ut+200;fe+=130)wt.push({x:bt(fe)+60+n()*110,z:fe+n()*60,y:yt,r:n()*6,k:1+n()*.6});O(new Be(1.6,.9,5).translate(0,.4,0),s(13187659),wt,!1),O(new Pi(1.8,7,3).scale(.12,1,1).translate(0,4.6,0),s(16775920),wt,!1);let Nt=ut+40,se=bt(Nt)+12,ve=[{x:se,z:Nt,y:yt-1}];O(new vn(5,7,4,7).translate(0,2,0),s(10194298),ve,!1),O(new vn(1.6,2.6,16,10).translate(0,12,0),s(16052712),ve,!1),O(new vn(2,2.1,3,10).translate(0,13,0),s(14829850),ve,!1),O(new Pi(2.3,2.6,10).translate(0,21.3,0),s(14829850),ve,!1)}let _t=[];for(let k of[-7.1,7.1])for(let X=0,Y=2;Y<t.L-2;Y+=2,X++){let at=t.pos(Y-1,k),xt=t.pos(Y+1,k),wt=t.pos(Y,k),Nt=t.heightAt(at.x,at.z,Y-1,k),se=t.heightAt(xt.x,xt.z,Y+1,k),ve=Math.hypot(xt.x-at.x,xt.z-at.z);_t.push({x:wt.x,y:(Nt+se)/2,z:wt.z,r:Math.atan2(xt.x-at.x,xt.z-at.z),rx:-Math.atan2(se-Nt,ve),k:1,sy:1,c:X%6<3?16052712:1226922,len:ve})}let R=O(new Be(.3,.55,1).translate(0,.28,0),r.night?new nn({color:12303291}):s(16777215),_t,!1);_t.forEach((k,X)=>{H.setFromEuler(on.set(k.rx,k.r,0)),R.setMatrixAt(X,ke.compose(new F(k.x,k.y,k.z),H,new F(1,1,Math.hypot(k.len,2*Math.tan(k.rx))+.08)))});let M=[],z=[16734751,1226922,16173381,16052712,4153256,13187659],Q=(k,X,Y)=>{for(let at=0;at<Y;at++){let xt=k+n()*X,wt=(n()<.5?-1:1)*(6+3.4+n()*3),Nt=t.pos(xt,wt);M.push({x:Nt.x,z:Nt.z,y:t.heightAt(Nt.x,Nt.z,xt,wt),r:Nt.yaw+(wt>0?-1:1)*Math.PI/2,k:.9+n()*.2,c:z[n()*6|0]})}};for(let k of t.feats)k.n||Q(k.at+k.up,k.top+k.down,k.h>4?34:13);Q(4,26,24),Q(t.finish-12,30,34);let K=M.map(({c:k,...X})=>X);O(new Be(.3,.8,.24).translate(0,.4,0),s(3027776),K,!1);let gt=O(new Be(.46,.62,.28).translate(0,1.1,0),s(16777215),M);O(new Di(.16,0).translate(0,1.58,0),s(13208162),K,!1);let vt=[-1,1].map(k=>O(new Be(.1,.62,.1).rotateZ(-k*.3).translate(k*.32,1.62,0),s(13208162),K,!1)),it=(k,X,Y,at=1024,xt=160)=>{let wt=document.createElement("canvas");wt.width=at,wt.height=xt;let Nt=wt.getContext("2d");Nt.fillStyle=X,Nt.fillRect(0,0,at,xt),Nt.fillStyle=Y,Nt.font=`italic 900 ${xt*.74}px Impact, "Arial Black", sans-serif`,Nt.textAlign="center",Nt.textBaseline="middle",Nt.fillText(k,at/2,xt*.54);let se=new zn(wt);return se.colorSpace=ze,se.anisotropy=4,new nn({map:se})},lt=(k,X,Y,at,xt)=>{let wt=new we(new Be(k,X,Y),at);return wt.castShadow=!0,wt.add(new we(new ui(k,X).rotateY(Math.PI).translate(0,0,-Y/2-.01),xt)),wt},St=s(5518890),It=new Map,U=(...k)=>(It.has(k[0])||It.set(k[0],it(...k)),It.get(k[0])),rt=[],pt=(k,X,Y,at)=>{let xt=new Xe,wt=t.pos(k),Nt=s(Y);xt.position.set(wt.x,t.ground(wt.x,wt.z,k),wt.z),xt.rotation.y=wt.yaw;for(let ve of[-8.2,8.2]){let fe=new we(new Be(1.3,9,1.3),Nt);fe.position.set(ve,3.2,0),fe.castShadow=!0,rt.push(fe),xt.add(fe)}let se=lt(17.7,1.9,1.3,Nt,it(X,at,"#fff6e6"));se.position.y=7.4,rt.push(se),xt.add(se),e.add(xt)};pt(t.start+5,"SALIDA",14829850,"#e2491a"),pt(t.finish,"META",826512,"#0c9c90"),t.feats.forEach((k,X)=>{if(k.n)return;let Y=k.at-26,at=(X%2?1:-1)*11,xt=t.pos(Y,at),wt=lt(4.6,1.3,.15,St,U(k.h>4?"\xA1A FONDO!":"SALTO",k.h>4?"#e2491a":"#f6c945",k.h>4?"#fff6e6":"#2a1a12",560,158));wt.position.set(xt.x,t.heightAt(xt.x,xt.z,Y,at)+1.7,xt.z),wt.rotation.y=xt.yaw,e.add(wt);for(let Nt of[-1.8,1.8]){let se=new we(new Be(.14,2,.14),St);se.position.set(Nt,-1.2,0),wt.add(se)}});for(let k of t.mud){let X=k.at-14,Y=k.side*(6+1.6),at=t.pos(X,Y),xt=lt(3,1.1,.12,St,U("BARRO","#30201a","#ffcf45",420,154));xt.position.set(at.x,t.heightAt(at.x,at.z,X,Y)+1.5,at.z),xt.rotation.y=at.yaw,e.add(xt);let wt=new we(new Be(.14,1.6,.14),St);wt.position.y=-1,xt.add(wt)}let W={"\xAB":[],"\xBB":[]};for(let k=20;k<t.L-20;k+=8){let X=t.curv(k);if(Math.abs(X)<.021)continue;let Y=-Math.sign(X)*10,at=t.pos(k,Y);W[X>0?"\xAB":"\xBB"].push({x:at.x,z:at.z,y:t.heightAt(at.x,at.z,k,Y)+1.5,r:at.yaw-Math.sign(X)*.45})}for(let[k,X]of Object.entries(W)){let Y=document.createElement("canvas");Y.width=220,Y.height=160;let at=Y.getContext("2d");at.fillStyle="#24150e",at.fillRect(0,0,220,160),at.strokeStyle="#ffcf45",at.lineWidth=30,k==="\xAB"&&(at.translate(220,0),at.scale(-1,1));for(let Nt of[45,115])at.beginPath(),at.moveTo(Nt,22),at.lineTo(Nt+55,80),at.lineTo(Nt,138),at.stroke();let xt=new zn(Y);xt.colorSpace=ze;let wt=new nn({map:xt,side:Gn});O(new ui(2.2,1.6).rotateY(Math.PI),wt,X,!1)}let et=null;if(r.night){O(new Be(.22,7,.22).translate(0,3.5,0),s(4870248),p,!1),O(new Be(1.3,.5,.5).translate(0,7.2,0),new nn({color:16774095,toneMapped:!1}),p,!1);let k=document.createElement("canvas");k.width=k.height=64;let X=k.getContext("2d"),Y=X.createRadialGradient(32,32,0,32,32,32);Y.addColorStop(0,"#fff6d0ff"),Y.addColorStop(.25,"#ffe9a066"),Y.addColorStop(1,"#ffe9a000"),X.fillStyle=Y,X.fillRect(0,0,64,64);let at=(Nt,se)=>{let ve=new ia(new De().setAttribute("position",new Zt(Nt,3)),new or({transparent:!0,depthWrite:!1,...se}));return ve.frustumCulled=!1,ve};e.add(at(p.flatMap(Nt=>[Nt.x,Nt.y+7.2,Nt.z]),{map:new zn(k),size:7,blending:va}));let xt=[];for(let Nt=0;Nt<350;Nt++){let se=n()*7,ve=.12+n()*.85,fe=Math.sqrt(1-ve*ve)*880;xt.push(Math.cos(se)*fe,ve*880,Math.sin(se)*fe)}x.add(at(xt,{color:14674175,size:1.6,sizeAttenuation:!1,fog:!1}));let wt=[];for(let Nt of t.feats)if(!Nt.n)for(let se of[-6+.3,6-.3]){let ve=t.pos(Nt.at+Nt.up,se);wt.push({x:ve.x,z:ve.z,y:t.heightAt(ve.x,ve.z,Nt.at+Nt.up,se)})}O(new Be(.24,1.1,.24).translate(0,.55,0),new nn({color:16764741,toneMapped:!1}),wt,!1),et=new xa(16773848,45,48,.55,.7,1),e.add(et,et.target)}let mt=new F(-.62,.62,.48).normalize(),Dt=new F,ft=[];return e.traverse(k=>{k.isMesh&&k.castShadow&&!rt.includes(k)&&ft.push(k)}),{theme:r,root:e,fog:o,softShadows(k){let X=k&&!matchMedia("(pointer: coarse)").matches?2048:k?1024:512;v.shadow.mapSize.x!==X&&(v.shadow.mapSize.setScalar(X),v.shadow.map?.dispose(),v.shadow.map=null);for(let Y of ft)Y.castShadow=k},detail(k){for(let X of l)X.count=Math.round(X.instanceMatrix.count*k)},dispose(){i.remove(e),e.traverse(k=>{k.geometry?.dispose();for(let X of[k.material??[]].flat())X.map?.dispose(),X.dispose();(k.isInstancedMesh||k.isLight)&&k.dispose()})},update(k,X,Y,at){if(et){let xt=Math.sin(Y),wt=Math.cos(Y);et.position.set(k.x+xt*.7,k.y+1.5,k.z+wt*.7),et.target.position.set(k.x+xt*14,k.y-.5,k.z+wt*14)}x.position.set(k.x,0,k.z);for(let xt of l){let wt=xt.boundingSphere||(xt.computeBoundingSphere(),xt.boundingSphere);xt.visible=Math.hypot(wt.center.x-k.x,wt.center.z-k.z)-wt.radius<o.far}dt&&(dt.position.set(k.x,yt+Math.sin(X*1.3)*.12,k.z),st.position.x=Math.sin(X*1.6)*.5),at&&Dt.set(Math.sin(Y+.25),.85,Math.cos(Y+.25)).normalize();for(let xt of rt)xt.castShadow=!at;v.target.position.copy(k),v.position.copy(k).addScaledVector(at?Dt:mt,80);for(let xt of vt)xt.position.y=Math.max(0,Math.sin(X*9))*.12;gt.position.y=Math.max(0,Math.sin(X*9))*.05}}}function iu(i,t=!1){let n=new rr(new Di(1,0),t?new nn({toneMapped:!1}):new Ni({color:16777215,flatShading:!0,transparent:!0,opacity:.5,depthWrite:!1}),260);n.frustumCulled=!1,i.add(n);let s=Array.from({length:260},()=>({t:1,life:1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,k:0,clod:!1})),r=new le,a=new Vt;for(let l=0;l<260;l++)n.setColorAt(l,a.set(13141591));let o=0;return{emit(l,c,h,u,d,m,x,v,p,g){let y=o,w=s[o];o=(o+1)%260,Object.assign(w,{t:0,life:v,x:l,y:c,z:h,vx:u,vy:d,vz:m,k:x,clod:p}),n.setColorAt(y,a.set(g||(p?8141087:12614220))),n.instanceColor.needsUpdate=!0},update(l){for(let c=0;c<260;c++){let h=s[c];h.t+=l;let u=h.t/h.life;if(u<1){if(h.clod)h.vy-=13*l;else{let m=Math.exp(-2.5*l);h.vx*=m,h.vy*=m,h.vz*=m}h.x+=h.vx*l,h.y+=h.vy*l,h.z+=h.vz*l}let d=u>=1?0:h.k*(h.clod?1:Math.sin(Math.PI*Math.sqrt(u)));r.makeScale(d,d,d),r.setPosition(h.x,h.y,h.z),n.setMatrixAt(c,r)}n.instanceMatrix.needsUpdate=!0}}}var Ua=.02,su=60,ru=112,cp=140,Qv=-.6,ty=-.06,ey=-1.4,ny=Array.from({length:18},(i,t)=>{let e=1-(t+.5)/9,n=Math.sqrt(1-e*e),s=t*2.39996;return[Math.cos(s)*n,e,Math.sin(s)*n]}),hp=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ac(i,t,e){let n=new Uint8Array(su*ru*cp),s=[new F,new F,new F],r=new F,a=new $t,o=(c,h,u)=>{let d=(c-Qv)/Ua|0,m=(h-ty)/Ua|0,x=(u-ey)/Ua|0;return d<0||m<0||x<0||d>=su||m>=ru||x>=cp?-1:(x*ru+m)*su+d},l=(c,h)=>{for(let u of c)u.updateMatrixWorld(!0),u.traverse(d=>{d.isMesh&&h(d)})};l(t,c=>{let h=c.geometry.attributes.position,u=c.geometry.index.array;for(let d=0;d<u.length;d+=3){for(let x=0;x<3;x++)s[x].fromBufferAttribute(h,u[d+x]).applyMatrix4(c.matrixWorld);let m=Math.min(24,Math.ceil(Math.max(s[0].distanceTo(s[1]),s[1].distanceTo(s[2]),s[2].distanceTo(s[0]))/Ua)||1);for(let x=0;x<=m;x++)for(let v=0;v<=m-x;v++){let p=x/m,g=v/m,y=1-p-g,w=o(s[0].x*y+s[1].x*p+s[2].x*g,s[0].y*y+s[1].y*p+s[2].y*g,s[0].z*y+s[1].z*p+s[2].z*g);w>=0&&(n[w]=1)}}}),l(i,c=>{let h=c.geometry.attributes.position,u=c.geometry.attributes.normal,d=new Float32Array(h.count*2),m=s[0];a.getNormalMatrix(c.matrixWorld);for(let x=0;x<h.count;x++){m.fromBufferAttribute(h,x).applyMatrix4(c.matrixWorld),r.fromBufferAttribute(u,x).applyMatrix3(a).normalize();let v=0,p=0;for(let[g,y,w]of ny){let S=g*r.x+y*r.y+w*r.z;if(!(S<.2)){p+=S;for(let E=1;E<9;E++){let _=E*Ua*1.1,f=o(m.x+r.x*.03+g*_,m.y+r.y*.03+y*_,m.z+r.z*.03+w*_);if(f>=0&&n[f]){v+=S*(1-(E-1)/9);break}}}}d[x*2]=1-.68*Math.min(1,v/p*1.1),d[x*2+1]=e(m,r)}c.geometry.setAttribute("wear",new en(d,2))})}var up=(i,t)=>Math.min(1,(1-hp(.2,1.08,i.y))*.95+Math.max(0,-t.y)*.2),dp=(i,t)=>Math.min(1,(1-hp(.45,1.15,i.y))*.9+Math.max(0,-t.z)*.16+.06),iy=`
varying vec3 vObj; varying vec2 vWear; uniform float uMud, uLight; uniform vec3 uDirt;
float h3(vec3 p){ p = fract(p * .3183099 + vec3(.71, .113, .419)); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
#ifdef CLOTH
uniform mat3 normalMatrix;
float fold(vec3 p){ float w = n3(p * vec3(7., 5., 7.)) * 2.2; return 1. - abs(2. * n3(vec3(p.x * 7. + w, p.y * 11. + w, p.z * 7.)) - 1.) + .35 * n3(p * 34.); }
#endif
float gMud;
`;function fp(i,t,e){return e&&(i.defines.CLOTH=""),i.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 wear; varying vec3 vObj; varying vec2 vWear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObj = position; vWear = wear;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+iy).replace("#include <color_fragment>",`#include <color_fragment>
        float spots = n3(vObj * 17.) * .3 + n3(vObj * 71.) * .35 + n3(vObj * 190.) * .35;
        gMud = max(smoothstep(.62, .8, vWear.y * uMud * .75 + spots * .55), vWear.y * uMud * .3);
        diffuseColor.rgb = mix(diffuseColor.rgb * (.9 + .2 * spots), uDirt * (.65 + .6 * spots), gMud) * vWear.x;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(clamp(roughnessFactor + (spots - .5) * .22, .05, 1.), .96, gMud);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - gMud;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        #ifdef CLOTH
        { float e = .012, h = fold(vObj); vec3 g = vec3(fold(vObj + vec3(e,0,0)), fold(vObj + vec3(0,e,0)), fold(vObj + vec3(0,0,e))) - h; normal = normalize(normal - normalMatrix * g * 1.1); }
        #endif`).replace("#include <lights_fragment_maps>",`vec3 sceneLight = irradiance;
#include <lights_fragment_maps>
irradiance = mix(sceneLight, irradiance, .35) * uLight; radiance *= vWear.x * vWear.x;`)},i}var Mr=i=>({frame:10133673,fork:13211194,rim:2764083,swing:10133673,cover:9203525,pipes:1,tubes:!1,guards:!1,cap:"",dirt:0,plate:[1,1,1],helmet:i.body,jersey:i.body,suit:14605266,...i,fin:{nose:0,drop:0,bulge:0,rake:0,...i.fin},beak:{len:1,up:0,wide:1,tip:1,...i.beak},tail:{len:1,up:0,wide:1,tip:1,...i.tail},voice:{pitch:1,sub:.45,cut:1,...i.voice}}),Sr=[Mr({id:"casa",brand:"Gas y Barro",model:"MX",joke:"La de la casa. Ni presume ni se queja.",body:15750152,accent:1029028}),Mr({id:"fonda",brand:"Fonda",model:"Croqueta",joke:"Men\xFA del d\xEDa, pan, postre y dos escapes.",body:12850716,accent:15855332,cover:7162412,rim:1513757,pipes:2,cap:"croqueta",fin:{nose:.035,bulge:.012,drop:-.02},beak:{len:1.08,wide:1.05,tip:1.5},tail:{len:1.04,tip:1.6},plate:[1.05,1.02,1.25],voice:{pitch:.92,sub:.62,cut:.95}}),Mr({id:"pijama",brand:"Pijama",model:"YZzz",joke:"Para ganar sin salir de la cama.",body:1525448,accent:8373503,suit:10338286,frame:8358556,fork:2974424,rim:1720238,cover:3817290,cap:"pompon",fin:{nose:-.03,bulge:.02,drop:.03,rake:-.05},beak:{len:.94,up:.012,wide:1.1,tip:1.8},tail:{len:.95,wide:1.06,tip:1.9},plate:[.94,1.06,1.45],voice:{pitch:.86,sub:.5,cut:.72}}),Mr({id:"kawasucia",brand:"Kawasucia",model:"KK",joke:"Sali\xF3 limpia del taller. Una vez.",body:4168732,accent:11853850,suit:2501171,frame:3356220,fork:3816772,swing:3948616,cover:3817290,cap:"barro",dirt:.34,fin:{nose:.06,rake:.07,drop:.035},beak:{len:1.12,up:.022,wide:.93,tip:.55},tail:{len:1.1,up:.035,wide:.92,tip:.55},plate:[1.08,.92,.8],voice:{pitch:1.1,sub:.3,cut:1.3}}),Mr({id:"sushuki",brand:"Sushuki",model:"Maki",joke:"Fresca del d\xEDa. No dejar al sol.",body:15906565,accent:15224890,suit:2371676,frame:2369324,fork:10133673,rim:14263302,swing:3356220,cover:2369324,cap:"maki",fin:{nose:.02,drop:.055,rake:.03,bulge:-.008},beak:{len:1.04,up:-.008,wide:.97,tip:1.1},tail:{len:1.03,up:.015},plate:[.9,1,1.1],voice:{pitch:1.18,sub:.38,cut:1.15}}),Mr({id:"cateto",brand:"Cateto",model:"Boina",joke:"De pueblo y a mucha honra. Suena a tractor.",body:16738816,accent:15855332,suit:4935512,helmet:2040360,frame:16738816,fork:2369324,rim:1513757,cover:12084506,tubes:!0,guards:!0,cap:"boina",fin:{nose:.015,rake:-.09,drop:-.035,bulge:.006},beak:{len:1.06,up:.03,wide:.9,tip:.8},tail:{len:1.06,up:.045,wide:.88,tip:.7},plate:[1.12,.9,.7],voice:{pitch:.7,sub:.85,cut:.85}})],pp=i=>Sr.find(t=>t.id===i)||Sr[0],au=(i,...t)=>{let{g:e}=i;e.beginPath();for(let n=0;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);e.clip()},mp={fonda(i){let{g:t,poly:e,body:n,acc:s,dark:r}=i;e(r,0,180,200,124,512,74,512,256,0,256),t.save(),au(i,0,194,204,137,512,88,512,256,0,256),t.fillStyle=s,t.fillRect(0,0,512,256),t.transform(1,-.17,0,1,0,60),t.fillStyle=n,t.globalAlpha=.58;for(let a=-1;a<12;a++)t.fillRect(a*48,0,24,330);for(let a=0;a<8;a++)t.fillRect(-20,a*48,560,24);t.restore()},pijama(i){let{g:t,poly:e,body:n,acc:s,white:r,dark:a}=i;t.save(),t.globalAlpha=.42;for(let o=-3;o<13;o++)e(s,o*48,256,o*48+20,256,o*48+104,0,o*48+84,0);t.restore(),e(a,0,256,0,226,200,176,512,132,512,150,230,196,120,256),t.fillStyle=r,t.beginPath(),t.arc(84,176,30,0,7),t.fill(),t.fillStyle=n,t.beginPath(),t.arc(97,168,25,0,7),t.fill();for(let[o,l,c]of[[34,40,11],[150,158,12],[214,140,8],[330,214,16],[410,190,11],[268,232,9],[380,60,13]]){t.fillStyle=r,t.beginPath();for(let h=0;h<10;h++){let u=h*Math.PI/5-1.57,d=h%2?c*.42:c;t.lineTo(o+Math.cos(u)*d,l+Math.sin(u)*d)}t.fill()}},kawasucia(i){let{g:t,poly:e,acc:n,dark:s}=i;e(s,0,256,0,150,130,122,90,160,250,112,214,150,512,66,512,150,300,200,200,256),e(n,0,132,150,100,118,128,0,146),e(n,290,214,512,160,512,170,300,226);let r=7,a=()=>(r=r*16807%2147483647)/2147483647;for(let o of["#5f3c20","#8a5c34"]){t.fillStyle=o;for(let l=0;l<46;l++){let c=a()*512,h=250-a()**1.7*170,u=3+a()*(h>200?20:7);t.beginPath(),t.ellipse(c,h,u,u*(.7+a()*.5),a()*3,0,7),t.fill(),l%5===0&&t.fillRect(c-2.5,h,5,24+a()*34)}}},sushuki(i){let{g:t,poly:e,acc:n,dark:s,white:r}=i;e(s,0,256,0,184,190,130,512,84,512,256),t.save(),au(i,0,256,0,198,194,143,512,98,512,256);for(let a=0;a<9;a++)for(let o=-1;o<11;o++){let l=o*52+a%2*26,c=104+a*20;for(let[h,u]of[[29,s],[25,n],[18,s],[13,r],[7,s]])t.fillStyle=u,t.beginPath(),t.arc(l,c,h,0,7),t.fill()}t.restore()},cateto(i){let{g:t,poly:e,acc:n,dark:s,white:r}=i;e(r,0,150,150,122,512,74,512,256,0,256),t.save(),au(i,0,170,156,140,512,92,512,256,0,256),t.fillStyle="#4b4f58",t.fillRect(0,0,512,256),t.transform(1,-.15,.25,1,-40,70),t.globalAlpha=.55,t.fillStyle=s;for(let a=0;a<9;a++)t.fillRect(a*74,-40,32,380),t.fillRect(-60,a*74-40,680,32);t.globalAlpha=.8,t.fillStyle=n;for(let a=0;a<9;a++)t.fillRect(a*74+50,-40,4,380),t.fillRect(-60,a*74+10,680,4);t.restore()}};var oc=(i,t=.5)=>new Li(i,!1,t===.5?"centripetal":"catmullrom",t),Is=(i,t,e)=>{let n=new De;return n.setAttribute("position",new Zt(i,3)),n.setAttribute("uv",new Zt(t,2)),n.setIndex(e),n},ou=i=>{for(let t=0;t<i.length;t+=3)[i[t],i[t+1]]=[i[t+1],i[t]]};function Re(i,{n:t=2,seg:e=12,steps:n=0}={}){let s=n||i.length-1,r=S=>{let E=S/s*(i.length-1),_=Math.min(i.length-2,Math.floor(E));return[_,E-_]},a=oc(i.map(S=>new F(S[0],S[1],S[2]))),o=[],l=[],c=new F,h=new F,u=new F,d=new F,m=(S,E,_)=>{let f=E*E*(3-2*E);return i[S][_]+(i[S+1][_]-i[S][_])*f},x=[];for(let S=0;S<=s;S++){let[E,_]=r(S),f=m(E,_,3),b=m(E,_,4);a.getPoint(S/s,d),a.getTangent(S/s,c),Math.abs(c.x)>.9?h.set(0,1,0):h.set(1,0,0),h.addScaledVector(c,-h.dot(c)).normalize(),u.crossVectors(c,h),x.push(d.clone());for(let I=0;I<e;I++){let T=I/e*Math.PI*2,D=Math.cos(T),L=Math.sin(T),P=Math.sign(D)*Math.abs(D)**(2/t)*f,N=Math.sign(L)*Math.abs(L)**(2/t)*b;o.push(d.x+h.x*P+u.x*N,d.y+h.y*P+u.y*N,d.z+h.z*P+u.z*N)}}for(let S=0;S<s;S++)for(let E=0;E<e;E++){let _=S*e+E,f=S*e+(E+1)%e;l.push(_,f,_+e,f,f+e,_+e)}for(let S of[0,s]){let E=o.length/3;for(let _=0;_<e;_++)o.push(...o.slice((S*e+_)*3,(S*e+_)*3+3));o.push(x[S].x,x[S].y,x[S].z);for(let _=0;_<e;_++){let f=E+_,b=E+(_+1)%e;S?l.push(f,b,E+e):l.push(b,f,E+e)}}let v=0,p=new F,g=new F,y=new F;for(let S=0;S<l.length;S+=3)p.fromArray(o,l[S]*3).sub(x[0]),g.fromArray(o,l[S+1]*3).sub(x[0]),y.fromArray(o,l[S+2]*3).sub(x[0]),v+=p.dot(g.cross(y));v<0&&ou(l);let w=Is(o,new Array(o.length/3*2).fill(0),l);return w.computeVertexNormals(),w}function Ze(i,t,{nu:e=12,nv:n=8,t:s=.005,rect:r=[0,1,1,0]}={}){let a=i.map(y=>oc(y)),o=[],l=[],c=[],h=n+1;for(let y=0;y<=e;y++){let w=oc(a.map(S=>S.getPoint(y/e)));for(let S=0;S<=n;S++)o.push(w.getPoint(S/n)),l.push(r[0]+(r[2]-r[0])*y/e,r[1]+(r[3]-r[1])*S/n)}for(let y=0;y<e;y++)for(let w=0;w<n;w++){let S=y*h+w;c.push(S,S+1,S+h,S+1,S+h+1,S+h)}let u=Is(o.flatMap(y=>y.toArray()),l,c);u.computeVertexNormals();let d=0,m=u.attributes.normal,x=new F;for(let y=0;y<m.count;y++)d+=x.fromBufferAttribute(m,y).dot(t);d<0&&(ou(c),u.setIndex(c),u.computeVertexNormals());let v=[...u.attributes.position.array],p=[...u.attributes.normal.array],g=[];o.forEach((y,w)=>{let S=w/h|0,E=w%h,_=S===0||S===e||E===0||E===n?0:s;x.fromBufferAttribute(u.attributes.normal,w),v.push(y.x-x.x*_,y.y-x.y*_,y.z-x.z*_),p.push(-x.x,-x.y,-x.z)});for(let y=0;y<c.length;y+=3)g.push(c[y+1]+o.length,c[y]+o.length,c[y+2]+o.length);return u=Is(v,[...l,...l],[...c,...g]),u.setAttribute("normal",new Zt(p,3)),u}function _i(i,t,e,n=.008,s=48){let r=new Li(i.map(v=>new F(v[0],v[1],0)),!0,"centripetal"),a=r.getPoints(s).slice(0,s),o=[],l=[],c=0;a.forEach((v,p)=>{let g=a[(p+1)%s];c+=v.x*g.y-g.x*v.y}),c<0&&a.reverse();let h=a.map((v,p)=>{let g=a[(p+s-1)%s],y=a[(p+1)%s],w=Math.hypot(y.x-g.x,y.y-g.y)||1;return[(y.y-g.y)/w,-(y.x-g.x)/w]}),u=[[t,n],[t+n*.3,n*.3],[t+n,0],[e-n,0],[e-n*.3,n*.3],[e,n]];for(let[v,p]of u)a.forEach((g,y)=>o.push(v,g.y-h[y][1]*p,g.x-h[y][0]*p));for(let v=0;v<u.length-1;v++)for(let p=0;p<s;p++){let g=v*s+p,y=v*s+(p+1)%s;l.push(g,g+s,y,y,g+s,y+s)}let d=0,m=0;for(let v of a)d+=v.x/s,m+=v.y/s;for(let v of[0,u.length-1]){let p=o.length/3;o.push(...o.slice(v*s*3,(v+1)*s*3),u[v][0],m,d);for(let g=0;g<s;g++)v?l.push(p+g,p+s,p+(g+1)%s):l.push(p+s,p+g,p+(g+1)%s)}let x=Is(o,new Array(o.length/3*2).fill(0),l);return x.computeVertexNormals(),x}var ei=(i,t,e,n,s,r=.008)=>_i(Array.from({length:12},(a,o)=>[i+Math.cos(o/6*Math.PI)*e,t+Math.sin(o/6*Math.PI)*e]),n,s,r,36);function br(i,t,e,n,{skip:s=()=>!1,t:r=0,uvIn:a}={}){let o=[],l=[],c=[],h=e+1;for(let E=0;E<=t;E++)for(let _=0;_<=e;_++){let f=i(E,_);o.push(f.p.x,f.p.y,f.p.z),l.push(...f.uv||[0,0])}for(let E=0;E<t;E++)for(let _=0;_<e;_++)if(!s(E,_)){let f=E*h+_;c.push(f,f+1,f+h,f+1,f+h+1,f+h)}let u=Is(o,l,c);u.computeVertexNormals();let d=u.attributes.normal,m=0;for(let E=0;E<d.count;E++){let _=n(o[E*3],o[E*3+1],o[E*3+2]);m+=d.getX(E)*_[0]+d.getY(E)*_[1]+d.getZ(E)*_[2]}m<0&&(ou(c),u.setIndex(c),u.computeVertexNormals());let x=u.attributes.normal,v=new Map;for(let E=0;E<x.count;E++){let _=o.slice(E*3,E*3+3).map(f=>Math.round(f*1e4)).join();(v.get(_)||v.set(_,[]).get(_)).push(E)}for(let E of v.values())if(E.length>1){let _=new F;for(let f of E)_.add(new F().fromBufferAttribute(x,f));_.normalize();for(let f of E)x.setXYZ(f,_.x,_.y,_.z)}if(!r)return u;let p=o.length/3,g=[...o],y=[...x.array],w=[...l],S=[...c];for(let E=0;E<p;E++)g.push(o[E*3]-x.getX(E)*r,o[E*3+1]-x.getY(E)*r,o[E*3+2]-x.getZ(E)*r),y.push(-x.getX(E),-x.getY(E),-x.getZ(E)),w.push(...a||l.slice(E*2,E*2+2));for(let E=0;E<c.length;E+=3)S.push(c[E+1]+p,c[E]+p,c[E+2]+p);return u=Is(g,w,S),u.setAttribute("normal",new Zt(y,3)),u}var He=(i,t,e=16,n=8,s)=>new ys(oc(i,s),e,t,n),wn=(i,t,e)=>new Be(i,t,e),Oi=(i,t,e,n=16,s=12)=>new vs(1,n,s).scale(i,t,e),vi=(i,t,e=1,n=24,s=8)=>new da(i,t,s,n).rotateY(Math.PI/2).scale(e,1,1);function ce(i,t,e,n=e,s=10){let r=t.clone().sub(i),a=new vn(n,e,r.length(),s);return a.applyQuaternion(new Sn().setFromUnitVectors(new F(0,1,0),r.normalize())),a.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)}function gp(i,t,e){let n=new Map,s=new Vt;return{add(r,a,o=16777215){let l=t[a];n.has(l)||n.set(l,[]),n.get(l).push([r,o])},done(){for(let[r,a]of n){let o=[],l=[],c=[],h=[],u=[];for(let[x,v]of a){let p=o.length/3,g=x.attributes,y=typeof v=="function"&&v;y||s.set(v);for(let w of g.position.array)o.push(w);for(let w of g.normal.array)l.push(w);for(let w of g.uv.array)c.push(w);for(let w of x.index.array)u.push(w+p);for(let w=0;w<g.position.count;w++){if(y){let S=y(g.position.getX(w),g.position.getY(w),g.position.getZ(w),g.uv.getX(w));Array.isArray(S)?s.setRGB(...S):s.setRGB(S,S,S)}h.push(s.r,s.g,s.b)}}let d=Is(o,c,u);d.setAttribute("normal",new Zt(l,3)),d.setAttribute("color",new Zt(h,3));let m=new we(d,r);m.castShadow=m.receiveShadow=e,i.add(m)}}}}var V=(i,t,e)=>new F(i,t,e),Ps=V(0,1,0),lu=V(),wr=i=>"#"+i.toString(16).padStart(6,"0"),Ln=[-1,1],xp=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},cu=V(0,.37,-.72),_p=V(0,.38,.77),vp=V(0,1.06,.42),yp=-.44,Mp=new le().makeRotationX(yp).setPosition(vp),lc=Mp.clone().invert(),hu=V(.35,.235,-.02);function sy(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d"),e=new zn(i);e.colorSpace=ze,e.anisotropy=4;let n=(a,...o)=>{t.fillStyle=a,t.beginPath();for(let l=0;l<o.length;l+=2)t.lineTo(o[l],o[l+1]);t.fill()},s=(a,o,l,c,h,u=999,d)=>{let m=v=>{t.font=`italic 900 ${v}px "Arial Black", Arial, sans-serif`};t.fillStyle=h,m(c);let x=t.measureText(a).width;x>u&&m(c*u/x),t.textAlign="center",t.textBaseline="middle",d&&(t.strokeStyle=d,t.lineWidth=12,t.strokeText(a,o,l)),t.fillText(a,o,l)};return{tex:e,draw:a=>{let o=wr(a.body),l="#15171c",c="#dedbd2",h=wr(a.accent),u=String(a.num??7),d=a.moto,m=mp[d.id];for(let x of Ln){if(t.save(),t.translate(0,x>0?0:256),t.save(),x<0&&(t.translate(832,0),t.scale(-1,1)),t.fillStyle=o,t.fillRect(0,0,512,256),m)t.save(),t.beginPath(),t.rect(0,0,512,256),t.clip(),m({g:t,poly:n,body:o,acc:h,dark:l,white:c}),t.restore();else{n(l,0,256,0,176,170,118,512,60,512,130,300,178,190,256),n(c,0,158,170,98,512,34,512,52,176,114,0,172),n(h,60,256,210,176,512,118,512,128,226,190,110,256),t.globalAlpha=.5;for(let p=0;p<9;p++)n(l,300+p*22,92-p*4,309+p*22,90-p*4,285+p*22,122-p*4,276+p*22,124-p*4);t.globalAlpha=1,t.strokeStyle=c,t.lineWidth=3,t.beginPath(),t.moveTo(24,256),t.lineTo(196,158),t.lineTo(512,100),t.stroke()}t.fillStyle=c,t.fillRect(512,0,320,256),n(o,512,256,512,222,832,150,832,256),n(l,512,212,832,140,832,152,512,224),t.restore();let v=p=>x>0?p:832-p;s(u,v(630),128,128,l,210),m?(t.save(),t.translate(v(176),92),t.rotate(-.17*x),t.lineJoin="round",s(d.brand.toUpperCase(),0,0,80,c,268,l),t.restore(),s(d.model.toUpperCase(),v(752),212,36,c,136)):(s("MX",v(105),44,58,c),s("450",v(765),206,34,c),s("RACING",v(395),100,26,c)),t.restore()}t.fillStyle=c,t.fillRect(832,0,192,256),n(o,832,226,1024,226,1024,256,832,256),s(u,926,118,190,l,160),m&&s(d.brand.toUpperCase(),926,242,24,c,150),t.fillStyle=wr(a.jersey),t.fillRect(832,256,192,256),s(u,926,390,200,wr(a.suit2),160),e.needsUpdate=!0}}}function ry(){let i=document.createElement("canvas");i.width=1024,i.height=640;let t=i.getContext("2d"),e=new zn(i);return e.colorSpace=ze,e.anisotropy=4,{tex:e,draw:(s,r)=>{let a=wr(s),o="#121418",l="#dedbd2",c=wr(r),h=(u,...d)=>{t.fillStyle=u,t.beginPath();for(let m=0;m<d.length;m+=2)t.lineTo(d[m],d[m+1]);t.fill()};t.fillStyle=a,t.fillRect(0,0,1024,640);for(let u of Ln)t.save(),t.translate(512,0),t.scale(u,1),h(o,150,118,330,60,512,40,512,118,360,132,240,172),h(l,240,182,360,142,512,128,512,142,365,158,262,192),h(o,0,452,70,440,150,392,250,372,380,300,512,270,512,512,0,512),h(l,150,380,250,360,380,288,512,258,512,268,382,299,250,371,150,391),h(c,200,420,300,388,420,330,512,312,512,330,424,348,306,408,210,440),h(o,0,20,26,60,12,176,0,176),h(l,30,64,40,66,24,176,16,176),h(o,0,512,110,512,60,640,0,640),h(l,118,512,134,512,84,640,68,640),h(o,440,512,512,512,512,640,470,640),t.restore();e.needsUpdate=!0}}}function uu(i={},t=!1,e=null,n=9064496,s=1){let r=i.moto||Sr[0],a={moto:r,body:r.body,accent:r.accent,helmet:15750152,suit2:14605266,jersey:15750152,...i},o=t?null:sy();o?.draw(a);let l=t?null:ry();l?.draw(a.helmet,a.accent);let c=t&&new nn({color:12449535,transparent:!0,opacity:.2}),h={uMud:{value:.5},uLight:{value:s},uDirt:{value:new Vt(n).multiplyScalar(.7)}},u=(C,O)=>t?c:fp(new fa({envMap:e,vertexColors:!0,...C}),h,O),d={metal:u({metalness:.9,roughness:.36,envMapIntensity:1.25}),cast:u({metalness:.5,roughness:.5,envMapIntensity:1}),matte:u({roughness:.72,envMapIntensity:.6}),print:u({map:o?.tex,roughness:.9,envMapIntensity:.3},!0),body:u({color:a.body,roughness:.26,envMapIntensity:.85}),decal:u({map:o?.tex,roughness:.24,envMapIntensity:.85}),helmet:u({map:l?.tex,roughness:.16,envMapIntensity:1.2}),suit:u({color:a.suit2,roughness:.9,envMapIntensity:.3},!0),jersey:u({color:a.jersey,roughness:.9,envMapIntensity:.3},!0),lens:u({color:1785685,metalness:.95,roughness:.1,envMapIntensity:1.8})},m=10133673,x=8225677,v=4935252,p=1513757,g=1776412,y=13211194,w=15328988,S=C=>{let O=gp(C,d,!t),B=O.add;return t&&(O.add=(dt,...st)=>{dt.computeBoundingSphere(),dt.boundingSphere.radius>.085&&B(dt,...st)}),O},E=new Xe,_=new Xe,f=(C,O,B,dt,st,_t)=>{let R=new Xe,M=S(R);R.position.copy(_t),st.add(R),M.add(vi(C-.015-O,O,1,28,10),"matte",g);let z=30;for(let Q=0;Q<z;Q++){let K=Q/z*Math.PI*2,gt=Q%2,vt=(it,lt,St,It,U,rt)=>{let pt=wn(St,It,U);pt.rotateZ(rt),pt.translate(it,lt,0),pt.rotateX(K),M.add(pt,"matte",2302756)};if(gt)vt(0,C-.012,O*.75,.026,.034,0);else for(let it of Ln)vt(it*O*.48,C-.015,O*.5,.026,.034,-it*.25);for(let it of Ln)vt(it*O*.95,C-.036,O*.42,.03,.036,-it*.85)}M.add(vi(B,.017,O>.05?2.2:1.8,36,8),"metal",r.rim),M.add(ce(V(-.05,0,0),V(.05,0,0),.03),"metal",a.accent);for(let Q of Ln)M.add(ce(V(Q*.036,0,0),V(Q*.044,0,0),.052,.052,16),"metal",a.accent);for(let Q=0;Q<32;Q++){let K=Q/32*Math.PI*2,gt=Q%2?1:-1,vt=K+(Q%4<2?.5:-.5);M.add(ce(V(gt*.04,Math.cos(vt)*.05,Math.sin(vt)*.05),V(gt*.008,Math.cos(K)*B,Math.sin(K)*B),.0028,.0028,4),"metal",m)}M.add(vi(dt[1],.02,.12,28,6).translate(dt[0],0,0),"metal",x);for(let Q=0;Q<5;Q++){let K=Q/5*Math.PI*2;M.add(ce(V(dt[0],Math.cos(K)*.035,Math.sin(K)*.035),V(dt[0],Math.cos(K+.4)*dt[1],Math.sin(K+.4)*dt[1]),.006,.006,5),"metal",v)}return{g:R,k:M}},b=f(.37,.06,.25,[-.074,.1],E,cu),I=b.g;b.k.add(vi(.092,.018,.16,30,6).translate(.074,0,0),"metal",y),b.k.done();let T=new Xe;T.position.copy(vp),T.rotation.x=yp,E.add(T);let D=new Xe;T.add(D);let L=f(.38,.046,.288,[.062,.115],D,_p.clone().applyMatrix4(lc));L.k.done();let P=S(D),N=L.g.position;for(let C of[-.098,.098]){P.add(ce(V(C,.06,N.z),V(C,-.4,N.z),.027,.029,14),"metal",r.fork),P.add(ce(V(C,-.4,N.z),V(C,N.y,N.z),.021,.021,12),"metal",m),P.add(wn(.045,.09,.06).translate(C,N.y+.01,N.z),"metal",v);let O=Math.sign(C);P.add(Ze([[V(C-O*.03,-.44,N.z+.02),V(C-O*.034,-.6,N.z+.025),V(C-O*.03,N.y+.02,N.z+.02)],[V(C,-.42,N.z+.046),V(C,-.6,N.z+.05),V(C,N.y,N.z+.046)],[V(C+O*.032,-.44,N.z),V(C+O*.036,-.6,N.z),V(C+O*.032,N.y+.02,N.z)]],V(0,0,1),{nu:6,nv:6}),"body")}P.add(ce(V(-.1,N.y,N.z),V(.1,N.y,N.z),.012),"metal",x),P.add(wn(.035,.09,.07).translate(.075,N.y+.1,N.z-.075),"metal",v),P.add(He([V(.1,N.y+.14,N.z-.06),V(.135,-.4,N.z-.02),V(.12,-.05,.05),V(.24,.2,.03)],.005,14,5),"matte",p);for(let C of[.02,-.165])P.add(Re([[-.128,C,.02,.02,.034],[-.09,C,.022,.022,.042],[0,C,.005,.02,.04],[.09,C,.022,.022,.042],[.128,C,.02,.02,.034]],{n:4,seg:12}),"metal",v);P.add(He([V(-.4,.24,-.03),V(-.22,.225,0),V(-.11,.115,.012),V(.11,.115,.012),V(.22,.225,0),V(.4,.24,-.03)],.0125,30,8,.2),"metal",3356220),P.add(ce(V(-.19,.2,.006),V(.19,.2,.006),.008),"metal",3356220),P.add(Re([[-.1,.2,.008,.024,.024],[.1,.2,.008,.024,.024]],{n:4,seg:12}),"body");for(let C of Ln)P.add(wn(.03,.07,.035).translate(C*.05,.08,.012),"metal",v),P.add(ce(V(C*.29,.232,-.013),V(C*.405,.24,-.03),.018,.017,10),"matte",p),P.add(ce(V(C*.283,.232,-.012),V(C*.29,.232,-.012),.027,.027,12),"matte",p),P.add(He([V(C*.255,.228,.015),V(C*.3,.222,.055),V(C*.39,.225,.045)],.006,8,5),"metal",m),P.add(wn(.04,.035,.04).translate(C*.25,.23,.012),"metal",v);if(r.guards)for(let C of Ln)P.add(Ze([[.272,.062,.088,.035],[.228,.082,.11,.05],[.182,.066,.092,.04]].map(([O,B,dt,st])=>[V(C*.245,O,B),V(C*.34,O+.01,dt),V(C*.44,O+.004,st)]),V(0,0,1),{nu:14,nv:10,t:.006}),"body");P.add(Ze([[-.07,.222,.058,.022],[-.108,.185,.066,.05],[-.12,.09,.07,.07],[-.1,-.01,.07,.062],[-.062,-.095,.07,.036]].map(([C,O,B,dt],st)=>[C*[r.plate[0],(r.plate[0]+r.plate[1])/2,r.plate[1],(r.plate[1]+r.plate[2])/2,r.plate[2]][st],O,B,dt]).map(([C,O,B,dt])=>[-1,-.82,-.45,0,.45,.82,1].map(st=>V(-C*st,O+(1-st*st)*.008,B+dt*(1-Math.abs(st)**2.6)))),V(0,0,1),{rect:[834/1024,.99,1022/1024,.51],nu:20,nv:16}),"decal");let q=(C,O)=>{let B=Ze(C,Ps,{nu:22,nv:10,t:.006});return O?B.applyMatrix4(O):B},tt=(C,O)=>{let B=Math.min(C.length-2,O|0),dt=O-B,st=C[B],_t=C[B+1],R=B?(_t-C[B-1])/2:_t-st,M=B<C.length-2?(C[B+2]-st)/2:_t-st;return st+dt*(R+dt*(3*(_t-st)-2*R-M+dt*(2*(st-_t)+R+M)))},$=[[.35,.45,.58,.74,.9,1.03,1.12,1.165],[.755,.846,.898,.925,.924,.899,.864,.838],[.06,.078,.096,.11,.11,.096,.068,.03],[.028,.044,.052,.056,.052,.042,.026,.01],[.004,.008,.012,.014,.013,.01,.005,0]],ht=(C,O,B)=>{let[dt,st,_t,R,M]=C,z=dt.at(-1)-dt[O],Q=dt.map(K=>Math.max(0,(K-dt[O])/z));return[dt.map((K,gt)=>K+(K-dt[O])*(B.len-1)*(Q[gt]>0)),st.map((K,gt)=>K+B.up*Q[gt]**1.6),_t.map((K,gt)=>K*B.wide*(1+(B.tip-1)*Q[gt]**3)),R,M]},Z=ht($,3,r.beak),ut=(C,O,B=0,dt=Z)=>{let[st,_t,R,M,z]=dt.map(K=>tt(K,C*7)),Q=Math.abs(O);return V(O*R,_t+B-M*(.34*Q*Q+.66*Math.max(0,(Q-.5)/.5)**1.8)+z*(1-Math.min(1,Math.max(0,(Q-.14)/.16))),st)},Et=[-1,-.9,-.78,-.62,-.45,-.3,-.22,-.14,0,.14,.22,.3,.45,.62,.78,.9,1],Lt=(C,O,B,dt,st=24,_t=Z)=>B.map(R=>Array.from({length:st},(M,z)=>{let Q=z/(st-1);return ut(C+(O-C)*Q,typeof R=="function"?R(Q):R,dt,_t)}));P.add(Ze(Lt(0,1,Et,0,30),Ps,{nu:30,nv:24,t:.007}).applyMatrix4(lc),"body");for(let C of Ln){let O=dt=>C*(.36+.1*dt),B=dt=>.4*Math.sin(Math.PI*Math.min(1,.12+dt*.88))**.7;P.add(Ze(Lt(.32,.86,[O,dt=>O(dt)+C*B(dt)*.5,dt=>O(dt)+C*B(dt)],.0035),Ps,{nu:20,nv:8,t:.002,rect:[850/1024,.97,852/1024,.969]}).applyMatrix4(lc),"decal");for(let dt of[.2,.29]){let st=ut(dt,C*.5);P.add(ce(st,st.clone().add(V(0,.006,0)),.008).applyMatrix4(lc),"metal",x)}}P.done();let ot=S(E);for(let C of Ln){r.tubes?(ot.add(He([V(C*.03,1.01,.39),V(C*.1,.92,.2),V(C*.114,.78,.02),V(C*.108,.645,-.1)],.018,20,9),"matte",r.frame),ot.add(He([V(C*.03,.88,.375),V(C*.1,.77,.2),V(C*.112,.66,-.05)],.014,14,8),"matte",r.frame),ot.add(ce(V(C*.1,.92,.2),V(C*.095,.775,.21),.011),"matte",r.frame),ot.add(ce(V(C*.095,.775,.21),V(C*.114,.79,.03),.011),"matte",r.frame)):ot.add(Re([[C*.035,1,.385,.016,.04],[C*.098,.9,.2,.016,.034],[C*.112,.76,.02,.016,.034],[C*.108,.645,-.1,.015,.036]],{n:4,seg:10,steps:16}),"cast",r.frame),ot.add(_i([[-.065,.69],[-.13,.69],[-.185,.56],[-.195,.44],[-.165,.33],[-.115,.3],[-.105,.4],[-.1,.52]],Math.min(C*.092,C*.12),Math.max(C*.092,C*.12),.007),"cast",r.frame),ot.add(ei(-.145,.455,.026,Math.min(C*.115,C*.13),Math.max(C*.115,C*.13),.004),"metal",x),ot.add(ei(-.145,.455,.012,Math.min(C*.12,C*.136),Math.max(C*.12,C*.136),.003),"metal",p),ot.add(He([V(0,.72,.345),V(C*.05,.42,.305),V(C*.075,.285,.22),V(C*.08,.25,.02),V(C*.09,.33,-.14)],.015,24,7),r.tubes?"matte":"metal",r.frame),ot.add(He([V(C*.07,.87,-.08),V(C*.075,.905,-.4),V(C*.06,.94,-.68)],.012,8,6),"metal",m),ot.add(He([V(C*.1,.62,-.14),V(C*.085,.8,-.4),V(C*.07,.925,-.62)],.011,8,6),"metal",m),ot.add(Re([[C*.085,.465,-.1,.02,.045],[C*.11,.45,-.25,.018,.046],[C*.118,.405,-.52,.015,.034],[C*.116,.37,-.79,.014,.028]],{n:4,seg:10,steps:14}),"metal",r.swing),ot.add(ce(V(C*.11,.37,-.72),V(C*.138,.37,-.72),.018,.018,6),"metal",x),ot.add(Re([[C*.11,.425,-.09,.012,.012],[C*.15,.43,-.09,.012,.03],[C*.245,.435,-.09,.012,.03]],{n:5,seg:8}),"metal",x),ot.add(wn(.055,.27,.11).rotateX(-.12).translate(C*.145,.8,.315),"matte",2500910);for(let O=0;O<6;O++)ot.add(wn(.05,.008,.012).rotateX(.5).translate(C*.145,.7+O*.04,.378-O*.004),"metal",x)}ot.add(ce(V(0,1.06,.42),V(0,.9,.495),.034,.034,12),"metal",m),ot.add(ce(V(0,.96,.4),V(0,.7,.347),.021),"metal",m);let ct=r.cover,yt=(C,O,B,dt=.0065)=>ot.add(ce(V(C,O,B),V(C+Math.sign(C)*.006,O,B),dt,dt,6),"metal",12106946),Rt=(C,O,B,dt,st,_t=0)=>{for(let R=0;R<st;R++)yt(C,O+Math.sin(_t+R/st*6.283)*dt,B+Math.cos(_t+R/st*6.283)*dt)};ot.add(_i([[.235,.4],[.225,.49],[.175,.54],[.04,.55],[-.06,.535],[-.14,.505],[-.16,.43],[-.12,.345],[0,.3],[.12,.285],[.205,.325]],-.066,.066,.012),"cast",v),ot.add(_i([[.238,.4],[.228,.494],[.177,.545],[.04,.556],[-.062,.54],[-.144,.508],[-.165,.43],[-.122,.34],[0,.294],[.12,.279],[.209,.322]],-.004,.004,.001),"cast",m),ot.add(ei(.125,.405,.092,.06,.092,.01),"cast",v),ot.add(ei(.125,.405,.068,.085,.106,.012),"cast",m),ot.add(ei(.125,.405,.024,.1,.111,.004),"cast",ct),Rt(.09,.405,.125,.081,7,.3),ot.add(_i([[.02,.53],[-.06,.53],[-.125,.5],[-.135,.44],[-.1,.4],[-.03,.41],[.015,.46]],.06,.094,.009),"matte",p),yt(.093,.505,-.02),yt(.093,.43,-.09),yt(.093,.49,-.11),ot.add(ce(V(.06,.36,-.045),V(.118,.36,-.045),.008),"metal",x),ot.add(He([V(.114,.36,-.045),V(.124,.362,.02),V(.13,.385,.085)],.0065,8,6),"metal",m),ot.add(ce(V(.122,.387,.087),V(.158,.387,.087),.009),"matte",p),ot.add(_i([[.225,.4],[.2,.47],[.12,.5],[.02,.53],[-.08,.51],[-.13,.44],[-.11,.36],[-.03,.315],[.1,.3],[.19,.325]],-.092,-.058,.01),"cast",v),ot.add(ei(-.025,.425,.088,-.112,-.085,.011),"cast",m),ot.add(ei(-.025,.425,.058,-.12,-.108,.006),"cast",ct),Rt(-.112,.425,-.025,.074,6,.5),Rt(-.12,.425,-.025,.04,3),ot.add(ei(.09,.36,.034,-.105,-.088,.007),"cast",m),Rt(-.104,.36,.09,.024,2,.8),ot.add(ei(.172,.4,.042,-.118,-.085,.012),"cast",m),ot.add(ei(.172,.4,.018,-.128,-.112,.006),"cast",x),Rt(-.108,.4,.172,.036,3,1),yt(-.092,.485,.06),yt(-.092,.335,.02);let Ut=(C,O,B,dt,st,_t,R=5,M=0)=>ot.add(Re([[0,C,.1+(C-.54)*.12+M,B-.004,dt-.004],[0,C+.005,.1+(C-.535)*.12+M,B,dt],[0,O-.005,.1+(O-.545)*.12+M,B,dt],[0,O,.1+(O-.54)*.12+M,B-.004,dt-.004]],{n:R,seg:28}),st,_t);Ut(.535,.556,.078,.088,"cast",x),Ut(.55,.655,.067,.076,"cast",m,3.4),Ut(.648,.662,.075,.086,"metal",x),Ut(.66,.75,.071,.083,"cast",11843774,4.5),Ut(.744,.756,.077,.09,"metal",x),Ut(.754,.81,.07,.082,"cast",ct,4),Ut(.806,.824,.05,.055,"cast",ct,4);for(let C of[.572,.592,.612,.632])Ut(C,C+.007,.07,.079,"cast",m,3.4);ot.add(_i([[.13,.55],[.165,.56],[.17,.7],[.16,.8],[.08,.8],[.07,.66],[.085,.55]],.058,.083,.007),"cast",10791086);for(let[C,O]of[[.58,.15],[.78,.15],[.78,.095],[.67,.16]])yt(.082,C,O,.0055);for(let C of[.08,.175])for(let O of[-.076,.076])yt(O,.75,C,.006);ot.add(ce(V(-.06,.7,.125),V(-.1,.73,.12),.012,.009,10),"matte",p),ot.add(He([V(-.1,.73,.12),V(-.12,.79,.11),V(-.08,.85,.08),V(-.04,.88,.04)],.0045,12,5),"matte",p),ot.add(ce(V(0,.715,.06),V(0,.745,-.055),.036,.033,16),"matte",p),ot.add(vi(.036,.004,1,18,6).rotateY(Math.PI/2).rotateX(.25).translate(0,.722,.02),"metal",x),ot.add(He([V(-.145,.69,.325),V(-.142,.6,.3),V(-.128,.5,.265),V(-.115,.425,.205)],.0125,18,9),"matte",p),ot.add(He([V(.145,.69,.325),V(.12,.655,.3),V(.05,.66,.3),V(-.06,.655,.3),V(-.14,.67,.31)],.0105,18,8),"matte",p),ot.add(He([V(.05,.73,.15),V(.095,.75,.22),V(.13,.82,.28)],.012,12,8),"matte",p),ot.add(vi(.0135,.0025,1.6,12,5).rotateZ(Math.PI/2).translate(-.143,.672,.322),"metal",m),ot.add(Re([[0,.355,.29,.04,.008],[0,.29,.225,.066,.008],[0,.262,.1,.072,.008],[0,.262,-.06,.072,.008]],{n:5,seg:12}),"matte",p),ot.add(He([V(-.12,.36,-.1),V(-.145,.35,.02),V(-.145,.37,.09)],.008,6,6),"metal",m),ot.add(Re([[0,.83,-.02,.055,.05],[0,.81,-.09,.07,.085],[0,.8,-.3,.085,.11],[0,.85,-.5,.075,.07]],{n:4,seg:14,steps:10}),"matte",p),ot.add(ce(V(0,.52,-.24),V(0,.84,-.13),.014),"metal",m);for(let C=0;C<8;C++)ot.add(vi(.038,.007,1,14,5).rotateZ(Math.PI/2).rotateX(.33).translate(0,.57+C*.028,-.223+C*.0096),"matte",a.accent);for(let C of[1,-1])ot.add(ce(V(.074,.37+C*.096,-.72),V(.074,.455+C*.035,-.12),.007,.007,5),"metal",y);ot.add(wn(.02,.05,.16).translate(.092,.3,-.6),"matte",p),ot.add(wn(.03,.06,.09).translate(-.088,.45,-.66),"metal",v);let bt=[.27,.245,.21],qt=[[.2,.15,.3],[.1,.13,.34],[.42,.24,.1],[.44,.33,.2],bt],Ce=(C,O,B,dt)=>{let st=Math.min(.999,dt*1.5)*4,_t=st|0;return qt[_t].map((R,M)=>R+(qt[_t+1][M]-R)*(st-_t))};ot.add(_i([[.196,.748],[.21,.75],[.218,.71],[.208,.672],[.194,.674]],-.036,.036,.004,24),"metal",x);for(let C of[-.028,.028])ot.add(ce(V(C,.71,.205),V(C,.708,.228),.006,.006,6),"metal",12106946);for(let C of r.pipes===2?[1,-1]:[1]){let O=(R,M,z)=>V(R*C,M,z),B=(R,M)=>Re(R.map(([z,...Q])=>[z*C,...Q]),M),dt=(R,...M)=>yt(R*C,...M);ot.add(He([O(0,.71,.2),O(-.012,.7,.248),O(-.055,.678,.284),O(-.105,.655,.262),O(-.13,.642,.19),O(-.137,.636,.13)],.0195,36,14),"metal",Ce),ot.add(B([[-.137,.636,.14,.0195,.0195],[-.14,.635,.1,.029,.033],[-.144,.638,.02,.031,.036],[-.149,.65,-.045,.024,.025],[-.15,.66,-.08,.0205,.0205]],{seg:18,steps:20}),"metal",()=>bt),ot.add(He([O(-.15,.655,-.065),O(-.153,.685,-.16),O(-.156,.728,-.28),O(-.158,.765,-.385)],.0205,18,14),"metal",()=>bt);let st=(R,M,z,Q,K,gt="metal",vt=x)=>ot.add(vi(Q,.0035,1.7,20,6).rotateY(Math.PI/2).rotateX(K).translate(R*C,M,z),gt,vt);st(-.137,.636,.135,.0205,0),st(-.15,.657,-.072,.0215,.28),st(-.157,.752,-.348,.0225,.33),ot.add(Ze([[O(-.168,.69,-.07),O(-.17,.715,-.16),O(-.172,.76,-.28)],[O(-.184,.665,-.065),O(-.187,.69,-.16),O(-.19,.737,-.285)],[O(-.168,.632,-.07),O(-.171,.655,-.17),O(-.174,.705,-.29)]],O(-1,0,0),{nu:12,nv:8,t:.004}),"matte",p),dt(-.186,.685,-.12,.005),dt(-.188,.722,-.24,.005);let _t={n:3,seg:26};ot.add(B([[-.158,.765,-.385,.021,.021],[-.161,.779,-.425,.036,.042],[-.163,.79,-.455,.0425,.051]],{..._t,steps:8}),"metal",()=>bt),ot.add(B([[-.163,.789,-.452,.0425,.051],[-.166,.87,-.745,.0445,.054]],{..._t,steps:6}),"metal",10262413),ot.add(B([[-.163,.789,-.45,.0445,.053],[-.163,.7935,-.467,.0445,.053]],_t),"metal",x),ot.add(B([[-.166,.8655,-.73,.0465,.056],[-.166,.87,-.747,.0465,.056]],_t),"metal",x),ot.add(B([[-.166,.87,-.745,.0445,.054],[-.166,.879,-.78,.041,.049],[-.165,.888,-.815,.028,.032]],{..._t,steps:8}),"matte",2369066),ot.add(ce(O(-.165,.884,-.8),O(-.165,.894,-.836),.021,.021,18),"metal",()=>bt),ot.add(ce(O(-.165,.8935,-.834),O(-.165,.895,-.8375),.0165,.0165,18),"matte",328965);for(let R=0;R<5;R++)for(let[M,z]of[[.791,-.459],[.868,-.739]])dt(-.207-(z<-.6?.002:0),M+(R-2)*.016,z,.003);ot.add(_i([[-.6,.87],[-.64,.885],[-.63,.93],[-.6,.925]],Math.min(-.15*C,-.085*C),Math.max(-.15*C,-.085*C),.004,20),"cast",m),ot.add(Ze([[O(-.209,.851,-.56),O(-.2095,.868,-.66)],[O(-.2115,.829,-.565),O(-.2125,.846,-.665)],[O(-.21,.807,-.57),O(-.211,.824,-.67)]],O(-1,0,0),{nu:6,nv:4,t:.002}),"matte",p)}ot.add(Re([[0,.985,.375,.045,.04],[0,1.005,.32,.085,.062],[0,1.012,.24,.102,.07],[0,1,.11,.1,.066],[0,.96,-.06,.085,.055]],{n:2.5,seg:26,steps:20}),"body"),ot.add(ce(V(0,1.075,.275),V(0,1.1,.28),.031,.028,18),"metal",p),ot.add(vi(.031,.004,1,18,6).rotateZ(Math.PI/2).translate(0,1.082,.276),"metal",a.accent);let kt=(C,O,B=.28)=>C.translate(0,O,B);if(!r.cap)ot.add(He([V(0,1.1,.28),V(0,1.14,.3),V(0,1.13,.36),V(0,1.08,.4)],.005,12,6),"matte",p);else if(r.cap==="croqueta")ot.add(kt(Re([[-.052,0,0,.008,.008],[-.04,0,0,.022,.022],[0,.002,0,.027,.027],[.04,0,0,.022,.022],[.052,0,0,.008,.008]],{seg:14,steps:12}),1.122),"matte",10115614);else if(r.cap==="pompon"){ot.add(kt(Oi(.034,.034,.034),1.13),"matte",w);for(let C=0;C<22;C++){let O=C*2.4,B=1-C/11,dt=Math.sqrt(1-B*B);ot.add(Oi(.012,.012,.012,6,5).translate(Math.cos(O)*dt*.032,1.13+B*.032,.28+Math.sin(O)*dt*.032),"matte",w)}}else if(r.cap==="barro")for(let[C,O,B,dt]of[[0,1.102,.28,.042],[.024,1.112,.262,.026],[-.026,1.108,.3,.024],[.006,1.128,.288,.02]])ot.add(Oi(dt,dt*.62,dt,9,7).translate(C,O,B),"matte",4861723);else r.cap==="maki"?(ot.add(ce(V(0,1.095,.28),V(0,1.14,.28),.036,.036,20),"matte",1188890),ot.add(ce(V(0,1.138,.28),V(0,1.143,.28),.031,.03,20),"matte",w),ot.add(ce(V(0,1.142,.28),V(0,1.146,.28),.013,.012,12),"matte",15229503)):r.cap==="boina"&&(ot.add(kt(Oi(.066,.02,.062,20,10).rotateX(.12),1.117),"matte",1776672),ot.add(ce(V(0,1.132,.28),V(.003,1.152,.278),.004,.003,6),"matte",1776672));ot.add(Re([[0,1.083,.2,.03,.01],[0,1.066,.15,.058,.026],[0,1.03,.05,.076,.042],[0,.985,-.1,.09,.052],[0,.96,-.28,.104,.055],[0,.962,-.48,.106,.05],[0,.985,-.66,.088,.036],[0,1,-.77,.055,.016]],{n:2.5,seg:26,steps:34}),"matte",2105895);for(let C=0;C<9;C++){let O=-.1-C*.055,B=Math.min(1,(O+.1)/-.18),dt=.985-.025*B+(O<-.48?(-.48-O)*.13:0);ot.add(He([-1,-.8,-.4,0,.4,.8,1].map(st=>V(st*(.09+.013*B),dt+(.053+.001*B)*Math.sqrt(1-st*st*.92)+5e-4,O-.012*st*st)),.0028,14,5),"matte",3093048)}let ee=(C,O,[B,dt,st])=>{let _t=1-O/5,R=Math.sin(Math.PI*C/5),M=r.fin;return[B+M.bulge*_t*R,dt-M.drop*_t*(C/5)**1.5,st+M.nose*_t*R+M.rake*_t*(.5-C/5)]};for(let C of Ln){let O=C>0?z=>z/1024:z=>(832-z)/1024,B=C>0?.995:.495,dt=C>0?.505:.005,st=z=>z.map(([Q,K,gt])=>V(C*Q,K,gt)),_t=V(C,0,0),R=[[[.105,1.045,.405],[.112,1.072,.3],[.104,1.066,.16],[.092,1.034,.02],[.088,.996,-.12],[.088,.97,-.26]],[[.175,1.012,.47],[.178,1.03,.33],[.158,1.024,.17],[.128,1.002,.02],[.108,.974,-.12],[.101,.954,-.26]],[[.226,.952,.52],[.222,.956,.37],[.19,.956,.2],[.148,.95,.04],[.119,.942,-.11],[.107,.932,-.26]],[[.206,.888,.5],[.198,.88,.37],[.168,.89,.22],[.134,.902,.06],[.113,.912,-.1],[.105,.912,-.25]],[[.23,.815,.462],[.226,.79,.36],[.2,.805,.24],[.16,.845,.1],[.124,.879,-.07],[.108,.895,-.24]],[[.182,.75,.42],[.18,.702,.335],[.16,.728,.235],[.135,.795,.11],[.11,.853,-.05],[.1,.879,-.23]]].map((z,Q)=>z.map((K,gt)=>ee(Q,gt,K)));ot.add(Ze(R.map(st),_t,{nu:34,nv:30,t:.007,rect:[O(3),B,O(509),dt]}),"decal"),ot.add(He(st(R.map(z=>z[0])),.0055,24,7),"matte",p),ot.add(Ze([st([ee(2,.4,[.2,.95,.49]),[.165,.945,.4],[.145,.94,.36]]),st([ee(3,.4,[.186,.87,.47]),[.162,.86,.39],[.145,.85,.36]]),st([ee(4,.4,[.192,.79,.43]),[.165,.775,.37],[.148,.77,.345]])],V(0,0,1),{nu:8,nv:10,t:.004}),"matte",p);for(let[z,Q,K]of[ee(2.4,1.9,[.196,.925,.28]),[.114,.922,-.17]])ot.add(ce(V(C*(z-.012),Q,K),V(C*(z+.003),Q,K),.009,.008,12),"metal",x);let M=z=>z.map(([Q,K,gt])=>[(C<0||r.pipes===2)&&gt<-.3?Math.min(Q,.113):Q,K,gt]);ot.add(Ze([[[.1,.955,-.2],[.107,.958,-.36],[.106,.962,-.54],[.094,.97,-.72],[.074,.98,-.88]],[[.127,.924,-.2],[.142,.926,-.36],[.141,.934,-.54],[.124,.948,-.71],[.096,.964,-.87]],[[.133,.862,-.215],[.153,.857,-.37],[.15,.872,-.54],[.129,.902,-.7],[.1,.936,-.84]],[[.122,.792,-.24],[.137,.777,-.38],[.135,.802,-.53],[.117,.852,-.68],[.092,.906,-.81]],[[.094,.737,-.28],[.102,.703,-.39],[.1,.742,-.52],[.09,.812,-.66],[.076,.886,-.78]]].map(z=>st(M(z))),_t,{nu:26,nv:20,t:.007,rect:[O(515),B,O(829),dt]}),"decal")}let Kt=ht([[-.46,-.56,-.67,-.79,-.9,-1,-1.08,-1.125],[.94,.96,.983,1.006,1.026,1.04,1.046,1.045],[.108,.12,.126,.122,.11,.09,.062,.028],[.062,.074,.074,.064,.05,.036,.022,.008],[.004,.008,.012,.014,.013,.01,.005,0]],2,r.tail);ot.add(Ze(Lt(0,1,Et,0,30,Kt),Ps,{nu:30,nv:26,t:.007}),"body");let Se=C=>r.tail.up*Math.max(0,(-.67-C)/.455)**1.6;ot.add(Re([[0,.955+Se(-.94),-.94,.035,.012],[0,.965+Se(-1),-1,.035,.014],[0,.972+Se(-1.05),-1.05,.024,.008]],{n:4,seg:14}),"matte",p),ot.done();let de=(C,O,B)=>{C.position.copy(O).add(B).multiplyScalar(.5),lu.copy(B).sub(O),C.scale.y=lu.length(),C.quaternion.setFromUnitVectors(Ps,lu.normalize())},Ie=C=>{let O=new Xe,B=S(O);return _.add(O),C(B),B.done(),O},Me=Ie(C=>{C.add(Re([[0,-.56,0,.13,.09],[0,-.3,0,.135,.098],[0,0,.005,.155,.11],[0,.28,.008,.182,.122],[0,.46,0,.175,.105],[0,.56,0,.11,.075],[0,.64,0,.06,.055]],{n:2.4,seg:36,steps:30}),"jersey",(O,B,dt)=>Math.abs(O)>.125-B*.06&&B<.4||B<-.3?.06:1),C.add(Ze([.4,.1,-.2].map((O,B)=>[V(.115,O,-[.088,.094,.083][B]),V(0,O,-[.12,.121,.108][B]),V(-.115,O,-[.088,.094,.083][B])]),V(0,0,-1),{nu:8,nv:6,rect:[834/1024,.495,1022/1024,.005],t:.004}),"print"),C.add(Re([[0,.64,0,.064,.058],[0,.56,0,.09,.07],[0,.53,0,.12,.082]],{seg:18}),"suit")}),an=Ie(C=>{C.add(Oi(.15,.118,.118),"suit"),C.add(Re([[0,.075,.02,.138,.1],[0,.105,.035,.136,.1]],{n:2.4,seg:18}),"matte",p)}),Ne=Ie(C=>{C.add(ce(V(0,-.21,-.03),V(0,-.06,0),.055,.055,12),"matte",p);let O=(W,et,mt=0)=>{let Dt=Math.cos(W),ft=Math.max(0,Dt),k=Math.sin(W),X=et*Math.PI/2,Y=Math.min(0,et),at=ft**1.7*xp(-.12,-.52,et)*.082,xt=.006*Math.exp(-(((et-.34+.12*Math.abs(W)/Math.PI)/.07)**2))*xp(1,1.5,Math.abs(W)),wt=(et>0?Math.cos(X):1-.16*Y*Y*(1-ft*.5))+(xt+mt)/.14;return V(k*.126*wt*(1-at*1.1),et>0?.147*Math.sin(X)+mt*Math.sin(X):et*(.128-.026*Math.max(0,-Dt)**2-.012*ft),Dt*(Dt>0?.147:.16)*wt+at*(1-.1*Y*Y))},B=1.12,dt=W=>.3-.05*Math.min(1,Math.abs(W)/B)**2,st=W=>-.36+.14*Math.min(1,Math.abs(W)/B)**2,_t=18,R=30,M=14,z=6,Q=12,K=W=>W<=_t?-B+2*B*W/_t:B+(2*Math.PI-2*B)*(W-_t)/R,gt=W=>W>Math.PI?W-2*Math.PI:W,vt=(W,et)=>{let mt=gt(W),Dt=dt(mt),ft=st(mt);return et<=M?.9999+(Dt-.9999)*et/M:et<=M+z?Dt+(ft-Dt)*(et-M)/z:ft+(-1-ft)*(et-M-z)/Q};C.add(br((W,et)=>{let mt=K(W),Dt=vt(mt,et);return{p:O(mt,Dt),uv:[(mt+Math.PI)/(2*Math.PI),1-(1-Dt)*.4]}},_t+R,M+z+Q,(W,et,mt)=>[W,et,mt],{skip:(W,et)=>W<_t&&et>=M&&et<M+z,t:.012,uvIn:[.5,.21]}),"helmet");let it=[];for(let W=0;W<=12;W++){let et=-B+2*B*W/12;it.push(O(et,dt(et)))}for(let W=1;W<4;W++)it.push(O(B,dt(B)+(st(B)-dt(B))*W/4));for(let W=12;W>=0;W--){let et=-B+2*B*W/12;it.push(O(et,st(et)))}for(let W=3;W>0;W--)it.push(O(-B,dt(B)+(st(B)-dt(B))*W/4));let lt=(W,et,mt)=>new ys(new Li(W,!0,"centripetal"),mt,et,7,!0);C.add(lt(it,.0048,80),"matte",p),C.add(lt(Array.from({length:24},(W,et)=>O(et/24*2*Math.PI,-1)),.006,60),"matte",p),C.add(Oi(.108,.118,.112,20,14),"matte",789775);let St=(W,et,mt=0)=>V(Math.sin(W)*(.108+mt),et*(1-.1*Math.abs(W))+.004,.012+Math.cos(W)*(.119+mt)),It=(W,et)=>(et-.5)*.082-(1-et)*.012*Math.exp(-((W/.16)**2))*-1.6;C.add(br((W,et)=>({p:St(-1+2*W/24,It(-1+2*W/24,et/6),.004*Math.sin(Math.PI*et/6))}),24,6,(W,et,mt)=>[W,0,mt]),"lens");let U=[];for(let W=0;W<=14;W++)U.push(St(-1.02+2.04*W/14,It(-1.02+2.04*W/14,1.04),.002));for(let W=14;W>=0;W--)U.push(St(-1.02+2.04*W/14,It(-1.02+2.04*W/14,-.04),.002));C.add(lt(U,.0085,80),"matte",w),C.add(br((W,et)=>({p:O(B-.06+(2*Math.PI-2*B+.12)*W/36,.17-.25*et/4,.004)}),36,4,(W,et,mt)=>[W,0,mt]),"matte",p),C.add(br((W,et)=>({p:O(B-.06+(2*Math.PI-2*B+.12)*W/36,.1-.11*et/2,.0055)}),36,2,(W,et,mt)=>[W,0,mt]),"matte",w);let rt=(W,et,mt,Dt)=>br((ft,k)=>{let X=ft/10,Y=k/4,at=Math.sin(Math.PI*Math.min(1,Math.max(0,.12+X*.76)))**.5;return{p:O(W+(et-W)*X,(mt+Dt)/2+(Dt-mt)*(Y-.5)*at,.0025)}},10,4,(ft,k,X)=>[ft,0,X]);C.add(rt(-.27,.27,-.56,-.82),"matte",p);for(let W of[-.03,-.01,.01,.03]){let et=O(W*4,-.69,.004);C.add(wn(.004,.03,.006).translate(et.x,et.y,et.z),"metal",x)}for(let W of Ln)C.add(rt(W*.5,W*.86,-.5,-.64),"matte",p),C.add(rt(W*.52,W*.8,-.7,-.8),"matte",p);let pt=[-1,-.86,-.6,-.3,0,.3,.6,.86,1].map(W=>{let et=W*W,mt=Math.abs(W)>.9?.012:0,Dt=O(W*1.28,.62-.27*et,.006),ft=Math.abs(W)===.3?.003:0;return[Dt,V(W*.108,.146-.034*et-mt+ft,.16-.03*et),V(W*.1,.152-.034*et-mt+ft,.225-.025*et),V(W*.082,.138-.026*et-mt*.6,.288-.035*et)]});C.add(Ze(pt[0].map((W,et)=>pt.map(mt=>mt[et])),Ps,{nu:24,nv:14,t:.005,rect:[.25,.195,.75,.005]}),"helmet");for(let W of Ln){let et=O(W*1.32,.33,.008),mt=O(W*1.32,.33,.015);C.add(ce(et,mt,.011,.009,12),"metal",x)}}),Je=Ln.map(C=>({k:C,thigh:Ie(O=>{O.add(Re([[0,-.56,0,.06,.06],[0,-.45,0,.092,.098],[0,-.1,.004,.086,.094],[0,.3,0,.068,.074],[0,.5,0,.062,.07],[0,.57,0,.03,.04]],{seg:24,steps:28}),"suit",(B,dt,st)=>B*C<-.03||st<-.05&&dt>-.25||dt>.1&&st>.02?.055:1),O.add(Ze([.058,.072,.058].map((B,dt)=>[.47,.3,.12].map(st=>V((dt-1)*.05,st,B+(.47-st)*.03))),V(0,0,1),{nu:8,nv:6}),"matte",p),O.add(Ze([[V(C*.07,.3,.035),V(C*.086,-.05,.045),V(C*.091,-.38,.04)],[V(C*.073,.3,0),V(C*.092,-.05,0),V(C*.097,-.38,0)],[V(C*.07,.3,-.03),V(C*.086,-.05,-.04),V(C*.092,-.38,-.03)]],V(C,0,0),{nu:8,nv:6}),"jersey")}),shin:Ie(O=>{O.add(Re([[0,-.55,0,.044,.052],[0,-.35,0,.046,.054],[0,-.05,-.012,.06,.068],[0,.2,-.01,.066,.072],[0,.22,-.01,.058,.064]],{n:2.6,seg:14,steps:12}),"matte",p),O.add(Re([[0,.16,-.004,.058,.062],[0,.3,0,.064,.068],[0,.46,.006,.066,.072],[0,.55,0,.045,.05]],{seg:14,steps:8}),"suit"),O.add(Ze([[V(-.05,.5,.058),V(-.052,.3,.055)],[V(0,.52,.078),V(0,.28,.076)],[V(.05,.5,.058),V(.052,.3,.055)]],V(0,0,1),{nu:6,nv:6}),"matte",p),O.add(Ze([[V(-.045,.16,.04),V(-.035,-.1,.035),V(-.025,-.4,.035)],[V(0,.19,.066),V(0,-.1,.061),V(0,-.42,.058)],[V(.045,.16,.04),V(.035,-.1,.035),V(.025,-.4,.035)]],V(0,0,1),{nu:8,nv:6}),"matte",w);for(let B of[-.3,-.12,.06])O.add(wn(.02,.035,.07).translate(C*(.052+(B+.3)*.03),B,-.004),"metal",x)}),foot:Ie(O=>{O.add(Re([[0,.012,-.095,.03,.035],[0,.012,-.075,.04,.052],[0,.018,0,.044,.06],[0,-.004,.08,.046,.042],[0,-.014,.15,.044,.032],[0,-.02,.185,.028,.02]],{n:2.8,seg:14,steps:14}),"matte",p),O.add(Re([[0,-.046,-.1,.034,.01],[0,-.046,0,.044,.011],[0,-.044,.12,.05,.01],[0,-.038,.19,.03,.008]],{n:4,seg:10,steps:10}),"matte",w),O.add(wn(.075,.022,.045).translate(0,.045,.06),"metal",x)}),arm:Ie(O=>{O.add(Re([[0,-.58,0,.035,.035],[0,-.47,0,.068,.068],[0,-.15,0,.062,.062],[0,.3,0,.052,.054],[0,.5,0,.05,.052],[0,.57,0,.025,.025]],{seg:20,steps:20}),"jersey",(B,dt,st)=>B*C<-.02?.06:1),O.add(Re([[0,.02,0,.0605,.0615],[0,.2,0,.0575,.0585]],{seg:12}),"suit")}),fore:Ie(O=>{O.add(Re([[0,-.57,0,.025,.025],[0,-.46,0,.052,.054],[0,-.1,0,.05,.05],[0,.3,0,.036,.036]],{seg:18,steps:18}),"jersey",(B,dt,st)=>dt>-.12?.06:1),O.add(Re([[0,.24,0,.04,.04],[0,.5,0,.034,.034]],{seg:12}),"matte",p)}),hand:Ie(O=>{O.add(Oi(.045,.034,.042),"matte",p);for(let B=0;B<4;B++)O.add(Oi(.011,.026,.02,8,6).translate((B-1.5)*.021,-.012,.034),"matte",p);O.add(wn(.06,.008,.04).translate(0,.031,-.004),"matte",w)})})),Ke=(C,O,B,dt)=>{let st=C.distanceTo(O),_t=Math.sqrt(Math.max(0,B*B-st*st/4));return C.clone().add(O).multiplyScalar(.5).addScaledVector(dt,_t)},ke=(C,O,B,dt)=>{D.rotation.y=-B*.35;let st=V(dt*.12,1.36-O*.2,-.34-C*.2),_t=V(dt*.16,st.y+.38-Math.abs(C)*.04,st.z+.42-C*.08);an.position.copy(st),de(Me,st,_t),an.rotation.x=.35,Ne.position.set(_t.x,_t.y+.2,_t.z+.1),Ne.rotation.set(.1-C*.15,-B*.35,dt*.15);for(let R of Je){let M=V(st.x+R.k*.095,st.y-.03,st.z),z=V(R.k*.19,.535,-.1),Q=Ke(M,z,.47,V(R.k*.3,.2,.93).normalize());de(R.thigh,M,Q),de(R.shin,z,Q),R.foot.position.set(R.k*.19,.502,-.085),R.foot.rotation.y=R.k*.12;let K=V(R.k*hu.x,hu.y,hu.z).applyAxisAngle(Ps,D.rotation.y).applyMatrix4(Mp),gt=V(_t.x+R.k*.185,_t.y-.025,_t.z),vt=Ke(gt,K,.32,V(R.k*.9,.35,-.2).normalize());de(R.arm,gt,vt),de(R.fore,vt,K),R.hand.position.copy(K).y+=.008,R.hand.rotation.set(-.2,D.rotation.y,0)}};if(ke(0,0,0,0),!t){ke(0,.3,0,0);for(let O of[L.g,I])ac([O],[O],B=>.55+.4*Math.min(1,Math.hypot(B.y-cu.y,B.z-(O===I?cu.z:_p.z))/.34)**3);let C=[L.g,I].map(O=>[O,O.parent]);for(let[O,B]of C)B.remove(O);ac([E],[E,_],up),ac([_],[E,_],dp);for(let[O,B]of C)B.add(O)}if(!t)for(let C of[..._.children,L.g,I]){let O=st=>(st.geometry.computeBoundingSphere(),st.geometry.boundingSphere.radius),B=C.children.filter(st=>st.isMesh),dt=Math.max(...B.map(O));for(let st of B)st.castShadow=O(st)===dt}return{moto:r,bike:E,rider:_,pose:ke,dress:C=>{t||(d.body.color.set(C.body.color),l.draw(C.helmet.color,C.accent.color),d.suit.color.set(C.suit.color),d.jersey.color.set(C.suit.extra),o.draw({...a,num:C.num,accent:C.accent.color,body:C.body.color,jersey:C.suit.extra,suit2:C.suit.color}))},relight:(C,O,B)=>{for(let dt of Object.values(d))dt.envMap=C;h.uDirt.value.set(O).multiplyScalar(.7),h.uLight.value=B},mud(C){h.uMud.value=C},spin(C){L.g.rotation.x+=C,I.rotation.x+=C}}}function Sp(i){let t,e,n,s,r,a,o,l,c,h,u,d=1,m=.2,x=()=>{if(s){s.resume();return}let w=window.AudioContext||window.webkitAudioContext;if(!w)return;s=new w,r=s.createGain(),r.gain.value=i.sfx?.5:0,r.connect(s.destination),a=s.createGain(),a.gain.value=.5,a.connect(s.destination),h=s.createBiquadFilter(),h.type="lowpass",h.Q.value=3,c=s.createGain(),c.gain.value=0,h.connect(c).connect(r),o=s.createOscillator(),o.type="sawtooth",l=s.createOscillator(),l.type="square",t=s.createGain(),t.gain.value=.45,o.connect(h),l.connect(t).connect(h),o.start(),l.start(),u=s.createBuffer(1,s.sampleRate,s.sampleRate);let S=u.getChannelData(0);for(let _=0;_<S.length;_++)S[_]=Math.random()*2-1;let E=s.createBufferSource();E.buffer=u,E.loop=!0,n=s.createBiquadFilter(),n.type="bandpass",e=s.createGain(),e.gain.value=0,E.connect(n).connect(e).connect(r),E.start()},v=(w,S,E)=>{if(!s)return;let _=s.createBufferSource(),f=s.createBiquadFilter(),b=s.createGain(),I=s.currentTime;_.buffer=u,f.type="lowpass",f.frequency.value=w,b.gain.setValueAtTime(E,I),b.gain.exponentialRampToValueAtTime(.001,I+S),_.connect(f).connect(b).connect(r),_.start(I,Math.random()*.4,S)},p=(w,S=.12,E=.25,_=0)=>{if(!s)return;let f=s.createOscillator(),b=s.createGain(),I=s.currentTime+_;f.type="triangle",f.frequency.value=w,b.gain.setValueAtTime(E,I),b.gain.exponentialRampToValueAtTime(.001,I+S),f.connect(b).connect(r),f.start(I),f.stop(I+S)},g=(w,S,E)=>{let _=s.createBufferSource(),f=s.createBiquadFilter(),b=s.createGain(),I=s.currentTime;_.buffer=u,f.type="bandpass",f.frequency.value=w,f.Q.value=1.2,b.gain.setValueAtTime(E,I),b.gain.exponentialRampToValueAtTime(.001,I+S),_.connect(f).connect(b).connect(a),_.start(I,Math.random()*.4,S+.02)},y=(w,S,E,_,f,b=0,I=5e3)=>{let T=s.createOscillator(),D=s.createBiquadFilter(),L=s.createGain(),P=s.currentTime+b;T.type=w,T.frequency.setValueAtTime(S,P),T.frequency.exponentialRampToValueAtTime(E,P+_*.7),D.type="lowpass",D.frequency.value=I,L.gain.setValueAtTime(.001,P),L.gain.exponentialRampToValueAtTime(f,P+.006),L.gain.exponentialRampToValueAtTime(.001,P+_),T.connect(D).connect(L).connect(a),T.start(P),T.stop(P+_+.02)};return{start:x,beep:p,apply(){s&&(r.gain.value=i.sfx?.5:0)},ui(w){if(i.ui&&!(w==="over"&&!s)&&(x(),!!s)){if(w==="over")g(3200,.018,.05);else if(w==="tap")g(2100,.03,.3),y("square",190,120,.045,.16);else if(w==="back")g(1300,.03,.28),y("square",150,80,.06,.16);else if(w==="pick")g(4200,.09,.16),y("triangle",520,780,.07,.16,.015);else if(w==="on")y("triangle",420,420,.05,.2),y("triangle",640,640,.08,.2,.055);else if(w==="off")y("triangle",520,520,.05,.2),y("triangle",330,330,.08,.2,.055);else if(w==="lock")y("square",110,95,.07,.2),y("square",110,90,.1,.2,.1);else if(w==="done")y("triangle",523,523,.09,.2),y("triangle",659,659,.09,.2,.07),y("triangle",988,988,.2,.2,.14);else if(w==="go"){g(900,.05,.4);for(let[S,E,_]of[[0,210,.22],[.17,290,.3]])y("sawtooth",70,E,.15,_,S,1300),y("square",35,E/2,.15,_*.6,S,900)}}},engine(w,S,E,_={pitch:1,sub:.45,cut:1}){if(!s)return;let f=s.currentTime;if(e.gain.setTargetAtTime(S&&!w.down?Math.min(.35,(w.speed/38)**2*.3):0,f,.1),n.frequency.setTargetAtTime(300+w.speed*30,f,.1),!S||w.down>0){c.gain.setTargetAtTime(S?.03:0,f,.08);return}let b=w.speed;d=b<10?1:b<18?2:b<26?3:4;let I=[0,0,7,14,21][d],T=[0,11,19,27,40][d],D=w.grounded?.35+.6*(b-I)/(T-I):1.02;m+=(D-m)*(1-Math.exp(-9*E));let L=(48+m*105+(w.boosting?22:0))*_.pitch;t.gain.setTargetAtTime(_.sub,f,.05),o.frequency.setTargetAtTime(L,f,.02),l.frequency.setTargetAtTime(L/2,f,.02),h.frequency.setTargetAtTime((500+m*1500+(w.boosting?1400:0))*_.cut,f,.04),c.gain.setTargetAtTime(w.braking?.06:.13,f,.05)},land(w,S){v(w==="rough"?420:260,.22,Math.min(.9,.25+S*.04)),w==="perfect"&&(p(660,.12,.2),p(990,.2,.2,.07))},crash(){v(900,.6,.9),v(200,.8,.9)}}}function cc(i,{air:t=!0,turbo:e=!1,flip:n=!1}={}){let s=i.track,r=Math.min(s.L,i.s+7+i.speed*.35),a=s.pos(r,s.line(r)),o=Hn(Math.atan2(a.x-i.x,a.z-i.z)-i.yaw),l={steer:i.grounded?Math.max(-1,Math.min(1,-o*5)):0,up:!1,down:!1};if(i.grounded){let c=Math.abs(s.curv(i.s+6));l.down=c>.022&&i.speed>26.5&&Math.abs(l.steer)>.35,l.up=e&&!l.down&&i.turbo>.05&&Math.abs(s.curv(i.s+25))<.005&&!i.off}else if(t&&!i.down){let c=i.predict(),h=Hn(c.pitch-i.pitch-i.pitchVel*.16);n&&c.t+i.airT>1.5&&i.rot<4.6&&(h=1),l.up=h<-.05,l.down=h>.05}return l}var bp="mx-avisos",ay={drift:1,land:2,turbo:1,flip:1};function wp(i,t,e=!0){let n={on:!0,n:{}};try{n={...n,...JSON.parse(localStorage.getItem(bp))}}catch{}let s=()=>{if(e)try{localStorage.setItem(bp,JSON.stringify(n))}catch{}},r=u=>(n.n[u]||0)>=ay[u],a=(u,d=1)=>{r(u)||(n.n[u]=(n.n[u]||0)+d,r(u)&&s())},o="",l=0,c=(u,d=[],m="")=>{if(u!==o){o=u,u&&i.replaceChildren(...d.map(x=>{if(x[0]!=="[")return x;let v=document.createElement("kbd");return v.textContent=x.slice(1,-1),v})),i.classList.toggle("on",!!u);for(let x of t.children)x.classList.toggle("tip",x.dataset.k===m)}};function h(u,d){let m=document.body.classList.contains("touch"),x=m?"[DERRAPE]":"[\u2193]",v=m?"[TURBO]":"[\u2191]";if(u.down>0)return null;if(u.off&&u.grounded)return["off",["Rozas la valla: as\xED vas m\xE1s lento"]];if(u.soil&&u.grounded)return[u.soil.kind,[u.soil.hint]];if(!u.grounded){let p=d?u.airT+d.t:0;if(p>.85&&!r("land")){let g=Math.atan2(Math.sin(d.pitch-u.pitch),Math.cos(d.pitch-u.pitch));return Math.abs(g)<.18?["ok",["\xA1As\xED! Aguanta hasta caer"]]:g<0?["fwd",[v," para bajar el morro"],"up"]:["back",[x," para subir el morro"],"down"]}return p>1.5&&r("land")&&r("drift")&&!r("flip")?["flip",["Mant\xE9n ",x," para hacer un mortal"],"down"]:null}if(!r("drift")&&u.speed>14)for(let p=u.s;p<u.s+26;p+=6){let g=u.track.curv(p);if(Math.abs(g)<.02)continue;let y=g<0;return["drift"+y,["Curva: ",m?y?"[\u203A]":"[\u2039]":y?"[\u2192]":"[\u2190]"," y mant\xE9n ",x," para derrapar"],"down"]}return!r("turbo")&&u.turbo>.35&&u.speed>15?["turbo",["Mant\xE9n ",v," para usar el turbo"],"up"]:null}return{get on(){return n.on},toggle(){n={on:!n.on,n:{}},s(),c("")},clear(){l=0,c("")},event(u){u.type==="drift"&&u.t>.5&&a("drift"),u.type==="land"&&(u.q==="perfect"&&a("land"),u.flips&&a("flip"))},update(u,d,m){if(!n.on)return;u.boosting&&a("turbo",m);let x=h(u,d);l-=m,x?(l=.35,c(...x)):l<=0&&c("")}}}var Fa=15,du=i=>[i.x,i.y,i.z,i.yaw+i.whip*.9,i.pitch,i.lean+i.whip*.6,i.s].map(t=>Math.round(t*100)/100),oy=[["Bronce",.86,{air:!1},14715466],["Plata",.88,{},15134450],["Oro",.96,{turbo:!0},16764741]];function Ep(i){return oy.map(([t,e,n,s])=>{let r=new yr(i,e),a=[],o=0;for(;r.s<i.finish&&o<200;)r.step(cc(r,n)),r.events.length=0,o+=ns,a.length<=o*Fa&&a.push(du(r));return{name:t,color:s,time:o,ghost:a,crashes:r.crashes}})}var ly={perfect:1.5,good:1,rough:.5};function cy(i){return i.flips>1?i.whip?["Doble mortal con whip",1200]:["Doble mortal",900]:i.flips?i.whip?["Mortal con whip",600]:[i.back?"Mortal atr\xE1s":"Mortal adelante",350]:i.whip2?["Latigazo doble",250]:i.whip?["Whip",100]:null}function Tp(){let i={};return{total:0,reset(){i={},this.total=0},land(t){let e=cy(t);if(!e)return null;let[n,s]=e,r=i[n]||0;i[n]=r+1;let a=Math.round(s*ly[t.q]*.5**r/10)*10;return this.total+=a,{name:n,pts:a,repeated:r>0}}}}var hy=["","bronce","plata","oro"],hc=i=>i.map(([t,e,n,s,r])=>({id:t,name:e,color:n,need:s,extra:r})),Er={body:hc([["fabrica","De la marca",null],["naranja","Naranja",15750152],["rojo","Rojo",12850716],["amarillo","Amarillo",15906565],["blanco","Blanco",14605266],["turquesa","Turquesa",957587],["azul","Azul",1525448,[1,1]],["negro","Negro",2040360,[1,2]],["verde","Verde",4168732,[2,1]],["rosa","Rosa",14688124,[2,2]],["oro","Dorado",14258703,[3,2]]]),accent:hc([["fabrica","De la marca",null],["turquesa","Turquesa",1029028],["amarillo","Amarillo",16761370],["rojo","Rojo",14163494],["blanco","Blanco",15855332],["azul","Azul",2778096],["naranja","Naranja",16734751,[1,1]],["lima","Lima",11853850,[1,2]],["rosa","Rosa",16727450,[1,3]],["morado","Morado",8009174,[2,2]],["oro","Dorado",14721050,[3,1]]]),helmet:hc([["fabrica","De la marca",null],["naranja","Naranja",15750152],["rojo","Rojo",12850716],["amarillo","Amarillo",15906565],["azul","Azul",1525448],["gris","Gris",7173248],["blanco","Blanco",14605266,[1,1]],["negro","Negro",2040360,[1,2]],["rosa","Rosa",14688124,[1,3]],["verde","Verde",4168732,[2,1]],["oro","Dorado",14258703,[3,1]]]),suit:hc([["fabrica","De la marca",null],["claro","Claro",14605266,null,15750152],["marino","Marino",1846360,null,15906565],["gris","Gris",7173248,null,12850716],["tierra","Tierra",7029032,null,15189134],["turquesa","Turquesa",951164,null,14605266],["bosque","Bosque",2510892,[1,1],11847730],["noche","Negro",2501171,[1,2],1226922],["rosa","Rosa",12852588,[2,1],2501171],["rojo","Rojo",11542323,[2,2],14605266],["campeon","Campe\xF3n",14605266,[3,4],14258703]])},uc=[{id:"moto",label:"Moto",parts:[]},{id:"color",label:"Colores",parts:[["body","Pl\xE1sticos"],["accent","Gr\xE1ficos"]]},{id:"piloto",label:"Piloto",parts:[["helmet","Casco"],["suit","Traje"]]},{id:"dorsal",label:"Dorsal",parts:[]}],dc=(i,t)=>!i.need||Object.values(t).filter(e=>e>=i.need[0]).length>=i.need[1];function fu([i,t],e){let n=hy[i];return`${n[0].toUpperCase()+n.slice(1)} en ${t===1?"una pista":t>=e?`las ${e} pistas`:`${t} pistas`}`}var Oa=i=>(i=Math.floor(Number(i)),i>=1&&i<=99?i:7);function is(i,t=null){let e={num:Oa(i?.num),moto:pp(i?.moto)};for(let[n,s]of Object.entries(Er))e[n]=s.find(r=>r.id===i?.[n]&&(!t||dc(r,t)))||s[0];for(let n of Object.keys(Er))e[n].id==="fabrica"&&(e[n]={...e[n],color:e.moto[n],extra:n==="suit"?e.moto.jersey:void 0});return e}var Ap=i=>({num:i.num,moto:i.moto.id,...Object.fromEntries(Object.keys(Er).map(t=>[t,i[t].id]))}),Rp=()=>Object.entries(Er).flatMap(([i,t])=>t.filter(e=>e.need).map(e=>({key:`${i}-${e.id}`,opt:e})));var yi=(i,t=null)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},Bi=(i,t)=>{try{localStorage.setItem(i,JSON.stringify(t))}catch{}},Dn=i=>`${i.id}-v${i.v}`,fc=i=>"mx-"+Dn(i),uy=()=>{try{return new Intl.Locale(navigator.language).region||"ES"}catch{return"ES"}},Ls=i=>String(i??"").normalize("NFC").replace(/[^\p{L}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim().slice(0,16),dy={sfx:localStorage.getItem("mx-sonido")!=="no",ui:!0,buzz:!0,ghost:!0,quality:"auto"},Mt={nick:"",pais:uy(),changed:0,...yi("mx-piloto",{}),look:yi("mx-garaje",{}),medals:yi("mx-medallas",{}),seen:yi("mx-vistos",[]),set:{...dy,...yi("mx-ajustes",{})},onchange(){},saveProfile(i=Date.now()){this.changed=i,Bi("mx-piloto",{nick:this.nick,pais:this.pais,changed:i}),Bi("mx-garaje",this.look),Bi("mx-medallas",this.medals),this.onchange()},saveSettings(){Bi("mx-ajustes",this.set)},get fixed(){return Object.fromEntries(xi.map(i=>[i.id,this.medals[i.id]||0]))},best:i=>yi(fc(i)),setBest:(i,t)=>Bi(fc(i),t),style:i=>yi(fc(i)+"-estilo",0),setStyle:(i,t)=>Bi(fc(i)+"-estilo",t),wipe(){for(let i of Object.keys(localStorage))/^mx-(.+-v\d+(-estilo)?|piloto|garaje|medallas|vistos|cara)$/.test(i)&&localStorage.removeItem(i);Object.assign(this,{nick:"",changed:0,look:{},medals:{},seen:[]})}};for(let i of Object.keys(localStorage)){let t=i.match(/^mx-semana-(\d+)-/)?.[1];t&&t<eu(Date.now())-1&&localStorage.removeItem(i)}var Cp="AD AE AF AG AI AL AM AO AR AT AU AW AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MQ MR MS MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PM PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW".split(" ");function Ip(){let i=t=>t;try{let t=new Intl.DisplayNames("es",{type:"region"});i=e=>t.of(e)||e}catch{}return Cp.map(t=>[t,i(t)]).sort((t,e)=>t[1].localeCompare(e[1],"es"))}Cp.includes(Mt.pais)||(Mt.pais="ES");var pc=500;function Pp(i){let t=new Xe;t.position.y=pc,t.visible=!1,i.add(t);let e=(h,u,d)=>{let m=document.createElement("canvas");m.width=h,m.height=u,d(m.getContext("2d"));let x=new zn(m);return x.colorSpace=ze,x.anisotropy=4,x},n=e(1024,1024,h=>{let u=h.createRadialGradient(512,512,40,512,512,512);u.addColorStop(0,"#8a5a3e"),u.addColorStop(.4,"#4c2c1c"),u.addColorStop(.8,"#22130c"),u.addColorStop(1,"#1d100a"),h.fillStyle=u,h.fillRect(0,0,1024,1024),h.fillStyle="#1d100a55";for(let d=0;d<1024;d+=26)for(let m of[-1,1])h.save(),h.translate(512,d),h.scale(m,1),h.beginPath(),h.moveTo(3,0),h.lineTo(24,-9),h.lineTo(24,3),h.lineTo(3,12),h.fill(),h.restore();h.strokeStyle="#ff5a1f",h.lineWidth=7,h.beginPath(),h.arc(512,512,226,0,7),h.stroke(),h.strokeStyle="#fff3df55",h.lineWidth=2,h.beginPath(),h.arc(512,512,240,0,7),h.stroke()}),s=new we(new oa(6,64).rotateX(-Math.PI/2),new Ni({map:n,fog:!1}));s.receiveShadow=!0,t.add(s);let r=e(1024,256,h=>{let u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#1d100a"),u.addColorStop(.55,"#6b2a10"),u.addColorStop(.86,"#3a1a0d"),u.addColorStop(1,"#1d100a"),h.fillStyle=u,h.fillRect(0,0,1024,256),h.fillStyle="#ff5a1f1c";for(let d=0;d<4;d++)for(let m=-2;m<14;m++){let x=d*256+m*13,v=256-m*24;for(let p of[0,46])h.beginPath(),h.moveTo(x+p,v),h.lineTo(x+p+34,v-8),h.lineTo(x+p+40,v+6),h.lineTo(x+p+6,v+14),h.fill()}}),a=new we(new vn(9,6,9,48,1,!0).translate(0,4.4,0),new nn({map:r,side:qe,fog:!1,toneMapped:!1}));r.wrapS=Qs,r.repeat.x=3,t.add(a);let o=new Ki(16773338,3.2),l=new Ki(16742972,2.4),c=new Ms(14674431,8013094,1.5);return o.position.set(3,6,4),l.position.set(-4,3,-4),o.castShadow=!0,o.shadow.mapSize.setScalar(1024),o.shadow.bias=-8e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-2.5,right:2.5,top:2.5,bottom:-2.5,near:1,far:16}),t.add(o,o.target,l,l.target,c),t}var fy={apiKey:"",authDomain:"",projectId:"",appId:""},Lp=globalThis.location,pu=Lp?.hostname==="localhost"&&new URLSearchParams(Lp.search).has("emulador"),mu=pu?{apiKey:"demo",authDomain:"localhost",projectId:"demo-juego",appId:"demo"}:fy;var py="https://www.gstatic.com/firebasejs/13.5.1/firebase-",ss,ue,zi,yn,Dp=null,xu=0,mc=!1,Ba=new Map,gu=i=>ue.collection(yn,"marcas",i,"tiempos"),Up=i=>{for(let t of Ba.keys())t.startsWith(i+"|")&&Ba.delete(t)},za=i=>Math.round(i*1e3),me={on:!!mu.apiKey,user:null,busy:!1,onuser(){},boot(){return Dp||=(async()=>{let[i,t,e]=await Promise.all(["app","auth","firestore-lite"].map(s=>import(`${py}${s}.js`)));ss=t,ue=e;let n=i.initializeApp(mu);zi=ss.getAuth(n),zi.languageCode="es",yn=ue.getFirestore(n),pu&&(ss.connectAuthEmulator(zi,"http://127.0.0.1:9099",{disableWarnings:!0}),ue.connectFirestoreEmulator(yn,"127.0.0.1",8080)),await zi.authStateReady(),await Np(zi.currentUser)})().catch(i=>{throw Dp=null,i})},async signIn(){await this.boot();let i=new ss.GoogleAuthProvider;i.setCustomParameters({prompt:"select_account"}),await Np((await ss.signInWithPopup(zi,i)).user)},async signOut(){await vu(),await ss.signOut(zi),localStorage.removeItem("mx-nube"),this.user=null,this.onuser()},async erase(){let i=this.user.uid,t=await ue.getDoc(ue.doc(yn,"jugadores",i)),e=ue.writeBatch(yn);for(let n of Object.keys(t.data()?.tiempos||{}))e.delete(ue.doc(yn,"marcas",n,"tiempos",i)),e.delete(ue.doc(yn,"marcas",n,"fantasmas",i));e.delete(ue.doc(yn,"jugadores",i)),await e.commit();try{await ss.deleteUser(zi.currentUser)}catch{await ss.signOut(zi)}localStorage.removeItem("mx-nube"),localStorage.removeItem("mx-cuenta"),Ba.clear(),this.user=null,Mt.wipe(),this.onuser()},async best(i,t=""){let e=`${i}|${t}`,n=Ba.get(e);if(n&&Date.now()-n.at<6e4)return n.rows;await this.boot();let s=t?[ue.where("orden",">=",t),ue.where("orden","<",t+":"),ue.orderBy("orden")]:[ue.orderBy("ms")],r=(await ue.getDocs(ue.query(gu(i),...s,ue.limit(50)))).docs.map(a=>({...a.data(),uid:a.id,me:a.id===this.user?.uid}));return Ba.set(e,{at:Date.now(),rows:r}),r},async place(i,t){await this.boot();let[e,n]=await Promise.all([ue.getCount(ue.query(gu(i),ue.where("ms","<",za(t)))),ue.getCount(ue.query(gu(i)))]);return{pos:e.data().count+1,total:n.data().count}},async ghost(i,t){return await this.boot(),Fp(i,t)},async send(i,t){if(!this.user)return;let e=Dn(i),n=this.user.uid,s=ue.writeBatch(yn);s.set(ue.doc(yn,"marcas",e,"tiempos",n),Op(t)),s.set(ue.doc(yn,"marcas",e,"fantasmas",n),{pasos:JSON.stringify(t.ghost)}),await s.commit(),Up(e)}};async function Fp(i,t){let e=JSON.parse((await ue.getDoc(ue.doc(yn,"marcas",i,"fantasmas",t))).data()?.pasos||"null");return Array.isArray(e)&&e.length>9&&e.every(n=>Array.isArray(n)&&n.length===7&&n.every(Number.isFinite))?e:null}var Op=i=>{let t=za(i.time),e=Mt.pais;return{nick:Ls(Mt.nick)||"Piloto",pais:e,ms:t,orden:e+(1e6+t),aspecto:Ap(is(Mt.look,Mt.fixed)),fecha:ue.serverTimestamp()}},_u=()=>[...xi,vr()],my=()=>{let i={},t={};for(let e of _u()){let n=Mt.best(e),s=Mt.style(e);n&&(i[Dn(e)]=za(n.time)),s&&(t[Dn(e)]=s)}return{nick:Ls(Mt.nick),pais:Mt.pais,aspecto:Mt.look,medallas:Mt.medals,tiempos:i,estilos:t,cambio:Mt.changed}};async function vu(){if(clearTimeout(xu),!me.user||mc)return;let i=me.user.uid;await ue.setDoc(ue.doc(yn,"jugadores",i),my(),{merge:!0});let t=JSON.stringify([Mt.nick,Mt.pais,Mt.look]);if(localStorage.getItem("mx-cara")!==t){for(let e of _u()){let n=Mt.best(e);n&&(await ue.setDoc(ue.doc(yn,"marcas",Dn(e),"tiempos",i),Op(n)),Up(Dn(e)))}localStorage.setItem("mx-cara",t)}}async function Np(i){if(!i){me.user=null;return}if(me.user?.uid===i.uid)return;let t=localStorage.getItem("mx-cuenta");t&&t!==i.uid&&Mt.wipe(),localStorage.setItem("mx-cuenta",i.uid),localStorage.setItem("mx-nube","1"),me.user={uid:i.uid,email:i.email},mc=!0;try{let e=(await ue.getDoc(ue.doc(yn,"jugadores",i.uid))).data();if(e){for(let[s,r]of Object.entries(e.medallas||{}))Mt.medals[s]=Math.max(Mt.medals[s]||0,r);let n=(e.cambio||0)>Mt.changed;n&&(Mt.nick=Ls(e.nick),Mt.pais=e.pais||Mt.pais,Mt.look=e.aspecto||{}),Mt.saveProfile(n?e.cambio:Mt.changed)}for(let n of _u()){let s=Dn(n),r=Mt.best(n),a=e?.tiempos?.[s];if(a&&(!r||a<za(r.time))){let o=await Fp(s,i.uid);o&&Mt.setBest(n,{time:a/1e3,ghost:o})}else r&&(!a||za(r.time)<a)&&await me.send(n,r);(e?.estilos?.[s]||0)>Mt.style(n)&&Mt.setStyle(n,e.estilos[s])}}finally{mc=!1}await vu(),me.onuser()}Mt.onchange=()=>{!me.user||mc||(clearTimeout(xu),xu=setTimeout(()=>vu().catch(()=>{}),1500))};var Bp=()=>{me.on&&localStorage.getItem("mx-nube")&&me.boot().catch(()=>{})};var Xt=i=>document.getElementById(i),ki=i=>`${i/60|0}:${(i%60).toFixed(2).padStart(5,"0")}`,kp=["","Bronce","Plata","Oro"],ka=i=>"#"+i.toString(16).padStart(6,"0");function Jt(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="on"?n.addEventListener("click",r):s in n&&s!=="style"?n[s]=r:n.setAttribute(s,r===!0?"":r));return n.append(...e.filter(s=>s!=null&&s!==!1)),n}var Su=i=>{let t=document.createElement("template");return t.innerHTML=i,t.content.firstChild};function gy(i){let t=rc[i],e=r=>ka(t[r]),n="g-"+i,s=(r,a,o)=>t.tree==="palmera"?`<path d="M${r} ${a}l${2*o}-${16*o}" stroke="${e("trunk")}" stroke-width="${2*o}"/><path fill="${e("leaf")}" d="M${r+2*o} ${a-16*o}l${-9*o} ${3*o}l${7*o}-${6*o}l${2*o} ${1*o}l${8*o}-${2*o}l${3*o} ${6*o}z"/>`:t.tree==="abeto"?`<path fill="${e("leaf")}" d="M${r} ${a}l${6*o}-${13*o}l${6*o} ${13*o}z"/><path fill="${e("leaf2")}" d="M${r+1.5*o} ${a-7*o}l${4.5*o}-${11*o}l${4.5*o} ${11*o}z"/>`:`<path d="M${r+6*o} ${a}v-${10*o}" stroke="${e("trunk")}" stroke-width="${1.6*o}"/><path fill="${e("leaf")}" d="M${r-2*o} ${a-8*o}l${3*o}-${5*o}h${10*o}l${3*o} ${5*o}z"/><path fill="${e("leaf2")}" d="M${r+3*o} ${a-13*o}l${2*o}-${3*o}h${5*o}l${2*o} ${3*o}z"/>`;return Su(`<svg class="scene" viewBox="0 0 120 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${n}" x2="0" y2="1"><stop stop-color="${e("top")}"/><stop offset=".45" stop-color="${e("mid")}"/><stop offset=".62" stop-color="${e("haze")}"/></linearGradient></defs>
    <rect width="120" height="60" fill="url(#${n})"/><circle cx="26" cy="13" r="${t.night?5:7}" fill="${t.night?"#e8ecff":"#fff3cf"}"/>
    <path fill="${e("rock2")}" d="M0 36L18 24L34 33L52 20L74 35L92 25L120 37V60H0z"/><path fill="${e("rock")}" d="M52 20L74 35L48 36zM18 24L34 33L10 36z"/>
    ${t.sea?`<path fill="${e("sea")}" d="M0 32H62L40 41L0 45z"/>`:""}<path fill="${e("grass")}" d="M0 ${t.sea?43:37}L46 34L120 36V60H0z"/><path fill="${e("grass2")}" d="M70 35L120 36V46z"/>
    ${s(8,42,1)}${s(94,43,1.15)}${s(78,38,.7)}
    <path fill="${e("dirt")}" d="M30 60L50 47L58 38L66 38L72 47L96 60z"/><path fill="${e("dirtL")}" d="M50 47L56 40L68 40L72 47z"/><path fill="${e("dirtD")}" d="M50 60L58 47h4L60 60z"/></svg>`)}var yu=new Map;function xy(i){if(!yu.has(i.id)){let t=Na(i),e=[];for(let c=0;c<t.n;c+=9)e.push([-t.X[c],-t.Z[c]]);let n=c=>Math.max(...e.map(h=>h[c]))-Math.min(...e.map(h=>h[c]));n(1)>n(0)&&(e=e.map(([c,h])=>[-h,c]));let s=Math.min(64/n(0),40/n(1)),r=Math.min(...e.map(c=>c[0])),a=Math.min(...e.map(c=>c[1])),o=6+(64-n(0)*s)/2,l=6+(40-n(1)*s)/2;e=e.map(([c,h])=>[(o+(c-r)*s).toFixed(1),(l+(h-a)*s).toFixed(1)]),yu.set(i.id,`<svg class="plan" viewBox="0 0 76 52" aria-hidden="true"><polyline points="${e.map(c=>c.join()).join(" ")}"/><circle cx="${e[0][0]}" cy="${e[0][1]}" r="3.4"/><rect x="${e.at(-1)[0]-3}" y="${e.at(-1)[1]-3}" width="6" height="6"/></svg>`)}return Su(yu.get(i.id))}var Mu=new Map,bu=i=>(Mu.has(i.id)||Mu.set(i.id,Ep(Na(i))),Mu.get(i.id)),_y={Oro:{num:1,moto:"cateto",body:"oro",accent:"blanco",helmet:"oro",suit:"campeon"},Plata:{num:2,moto:"pijama",body:"blanco",accent:"azul",helmet:"gris",suit:"gris"},Bronce:{num:3,moto:"kawasucia",body:"naranja",accent:"amarillo",helmet:"naranja",suit:"tierra"}},zp=i=>i?Jt("i",{className:"medal m"+i,title:kp[i]}):null,vy=i=>Jt("span",{className:"cc"},/^[A-Z]{2}$/.test(i)?i:"\xB7\xB7");function Gp(i){let{audio:t}=i,e="",n="moto",s="mundo",r=null,a=null,o=0,l=_=>{if(_!==e){e=_;for(let f of Xt("menu").querySelectorAll("section"))f.hidden=f.id!==_;Xt("menu").hidden=!_,Xt("hud").hidden=!!_&&_!=="paused",i.studio(_==="garage"||_==="ranking"),_!=="garage"&&_!=="ranking"&&i.dress(),_==="home"&&u(),_==="garage"&&d(),_==="ranking"&&(r=i.pista,v()),_==="pilot"&&w()}},c=()=>Rp().filter(_=>dc(_.opt,Mt.fixed)&&!Mt.seen.includes(_.key));function h(_,f){let b=Mt.best(_),I=_.id===i.pista.id,T=b?ki(b.time):"Sin tiempo";return Jt("button",{className:f?"track big":"track","aria-pressed":String(I),"data-s":"pick",on:()=>i.select(_)},gy(_.theme),Jt("span",{className:"name"},Jt("b",{},_.name),Jt("small",{},zp(Mt.medals[_.id]),T)),xy(_))}function u(){let _=vr();Xt("who").querySelector("b").textContent=Mt.nick||"Tu nick",Xt("who").querySelector("small").textContent=me.user?"Conectado":Mt.pais;for(let P of document.querySelectorAll(".plate"))P.textContent=Oa(Mt.look.num);let f=ap(_.week)-Date.now(),b=Math.floor(f/864e5),I=Math.floor(f/36e5)%24;Xt("until").textContent=b?`Quedan ${b} ${b===1?"d\xEDa":"d\xEDas"} y ${I} h`:`Quedan ${I} h y ${Math.floor(f/6e4)%60} min`,Xt("week").replaceChildren(h(_,!0)),Xt("tracks").replaceChildren(...xi.map(P=>h(P)));let T=Mt.best(i.pista),D=i.next();Xt("best").replaceChildren(Jt("small",{},"Tu tiempo"),Jt("b",{},T?ki(T.time):"\u2013:\u2013\u2013.\u2013\u2013")),Xt("rival").replaceChildren(Jt("small",{},D.own?"Rival: tu r\xE9cord":`Rival: ${D.name.toLowerCase()}`),Jt("b",{},ki(D.time)));let L=c().length;Xt("fresh").hidden=!L,Xt("fresh").textContent=L}function d(){Xt("gtabs").replaceChildren(...uc.map(T=>Jt("button",{"aria-pressed":String(T.id===n),on:()=>{n=T.id,d()}},T.label)));let _=is(Mt.look,Mt.fixed),f=new Set(c().map(T=>T.key)),b=T=>{Xt("what").textContent=T};i.dress(),b("");let I=()=>{Mt.saveProfile(),d()};if(n==="moto")Xt("parts").replaceChildren(Jt("div",{id:"bikes",role:"group","aria-label":"Motos"},...Sr.map(T=>{let D=Jt("button",{"aria-pressed":String(T===_.moto),"data-s":"pick",on:()=>{T!==_.moto&&(Object.assign(Mt.look,{moto:T.id,body:"fabrica",accent:"fabrica"}),I())}},Jt("b",{},T.brand),Jt("small",{},T.id==="casa"?"MX 450":`${T.model} 450`));return D.style.setProperty("--c",ka(T.body)),D.style.setProperty("--e",ka(T.accent)),D}))),b(_.moto.joke);else if(n==="dorsal"){let T=L=>{Mt.look.num=Oa(L),I()},D=L=>(_.num-1+L+99)%99+1;Xt("parts").replaceChildren(Jt("div",{id:"num"},Jt("button",{className:"icon","aria-label":"Menos",on:()=>T(D(-1))},"\u2212"),Jt("span",{className:"plate"},String(_.num)),Jt("button",{className:"icon","aria-label":"M\xE1s",on:()=>T(D(1))},"+")),Jt("div",{id:"nums"},...[1,7,13,21,27,46,69,77,88,99].map(L=>Jt("button",{"aria-pressed":String(L===_.num),"data-s":"pick",on:()=>T(L)},String(L)))))}else{Xt("parts").replaceChildren(...uc.find(L=>L.id===n).parts.map(([L,P])=>Jt("fieldset",{},Jt("legend",{},P,Jt("small",{},_[L].name)),...Er[L].map(N=>{let q=dc(N,Mt.fixed),tt=N.id==="fabrica",$=Jt("button",{className:tt?"own":q?"":"locked","aria-label":q?N.name:`${N.name}, bloqueado: ${fu(N.need,xi.length)}`,"aria-pressed":String(N.id===_[L].id),"data-s":q?"pick":"lock",on:()=>{if(q){Mt.look[L]=N.id,I();return}i.dress({..._,[L]:N}),b(`${N.name}: se consigue con ${fu(N.need,xi.length).toLowerCase()}`)}});$.style.setProperty("--c",ka(tt?_.moto[L]:N.color)),tt&&$.append(Jt("span",{},"Marca"));let ht=tt?_[L].extra:N.extra;return ht!=null&&$.style.setProperty("--e",ka(ht)),f.has(`${L}-${N.id}`)&&$.append(Jt("em",{},"Nuevo")),$}))));let T=uc.find(L=>L.id===n).parts.map(L=>L[0]),D=[...f].filter(L=>T.some(P=>L.startsWith(P+"-")));D.length&&(Mt.seen.push(...D),localStorage.setItem("mx-vistos",JSON.stringify(Mt.seen)))}}let m=_=>{let f=Mt.best(_),b=bu(_).map(I=>({nick:I.name,time:I.time,ghost:I.ghost,color:I.color,look:_y[I.name],level:kp.indexOf(I.name)}));return f&&b.push({nick:Mt.nick||"T\xFA",time:f.time,ghost:f.ghost,look:Mt.look,me:!0,pais:Mt.pais}),b.sort((I,T)=>I.time-T.time)};function x(_,f){a=_;for(let b of Xt("rows").children)b.firstChild.setAttribute("aria-pressed",String(b===f));i.dress(is(_.look)),Xt("chase").hidden=!1,Xt("chase").textContent=_.me?"Contra mi r\xE9cord":`Contra ${_.nick}`}async function v(){let _=r,f=++o,b=[vr(),...xi];me.on||(s="rivales"),Xt("rtabs").replaceChildren(...b.map(P=>Jt("button",{"aria-pressed":String(P.id===_.id),on:()=>{r=P,v()}},P.week?"Semana":P.name.replace(/^(La|El) /,"")))),Xt("rscope").hidden=!me.on,Xt("rscope").replaceChildren(...[["mundo","Mundo"],["pais","Mi pa\xEDs"],["rivales","Rivales"]].map(([P,N])=>Jt("button",{"aria-pressed":String(P===s),on:()=>{s=P,v()}},N))),Xt("rows").replaceChildren(),Xt("chase").hidden=!0,a=null,Xt("rnote").textContent="";let I,T=null;if(s==="rivales")I=m(_),Xt("rnote").textContent=me.on?"":"Compites contra los rivales del juego. El ranking mundial llegar\xE1 pronto.";else{Xt("rnote").textContent="Cargando\u2026";try{let P=Dn(_),N=Mt.best(_),q=s==="pais"?Mt.pais:"";I=(await me.best(P,q)).map(tt=>({...tt,nick:Ls(tt.nick)||"Piloto",time:tt.ms/1e3,look:tt.aspecto})),N&&!q&&!I.some(tt=>tt.me)&&(T={...await me.place(P,N.time),time:N.time})}catch{f===o&&(Xt("rnote").textContent="No hay conexi\xF3n con el ranking. Puedes seguir jugando.");return}if(f!==o)return;Xt("rnote").textContent=I.length?T?me.user?"":`Con ${ki(T.time)} ir\xEDas el ${T.pos}. Entra con Google en Piloto para aparecer.`:"":"Nadie ha corrido aqu\xED todav\xEDa. \xA1S\xE9 el primero!"}let D=I[0]?.time,L=I.map((P,N)=>{let q=Jt("li",{className:P.me?"me":""}),tt=Jt("button",{"data-s":"pick","aria-pressed":"false",on:()=>x(P,q)},Jt("span",{className:"pos"},String(N+1)),P.level?zp(P.level):vy(P.pais),Jt("b",{},P.nick),Jt("span",{className:"t"},N?`+${(P.time-D).toFixed(2)}`:ki(P.time)));return q.append(tt),q});Xt("rows").replaceChildren(...L),Xt("rows").scrollTop=0,I.length&&x(I[0],L[0])}async function p(){let _=a,f=r;if(!_)return;let b=_.ghost;if(!b){Xt("rnote").textContent="Buscando su carrera\u2026";try{b=await me.ghost(Dn(f),_.uid)}catch{}if(e!=="ranking")return}if(!b){Xt("rnote").textContent="No se ha podido cargar su carrera.",t.ui("lock");return}await i.select(f),i.play({name:_.nick,color:_.color??16764741,time:_.time,ghost:b,own:!!_.me,guest:!0})}let g=[["sfx","Motor y efectos"],["ui","Sonido de los botones"],["buzz","Vibraci\xF3n"],["hints","Avisos en carrera"],["ghost","Fantasma del rival"],["quality","Gr\xE1ficos"]],y={auto:"Autom\xE1ticos",alta:"Altos",baja:"Ligeros"};function w(){Xt("nick").value=Mt.nick,Xt("pais").children.length||Xt("pais").append(...Ip().map(([_,f])=>Jt("option",{value:_},f))),Xt("pais").value=Mt.pais;for(let _ of document.querySelectorAll(".plate"))_.textContent=Oa(Mt.look.num);Xt("set").replaceChildren(...g.map(([_,f])=>{if(_==="quality")return Jt("button",{"data-s":"pick",on:()=>{let I=Object.keys(y);Mt.set.quality=I[(I.indexOf(Mt.set.quality)+1)%3],Mt.saveSettings(),i.quality(),w()}},f,Jt("b",{},y[Mt.set.quality]));let b=_==="hints"?i.hints.on:Mt.set[_];return Jt("button",{role:"switch","aria-checked":String(b),"data-s":"none",on:()=>{_==="hints"?i.hints.toggle():(Mt.set[_]=!b,Mt.saveSettings()),t.apply(),t.ui(b?"off":"on"),w()}},f,Jt("i"))})),S()}function S(_=""){let f=Xt("account"),b=I=>Jt("p",{},I);if(!me.on){f.replaceChildren(b("Tus tiempos se guardan en este dispositivo."));return}if(me.user)f.replaceChildren(b(`Conectado con ${me.user.email}. Tus tiempos y tu moto te siguen a cualquier dispositivo. En el ranking solo se ven tu nick, tu pa\xEDs y tu moto.`),Jt("div",{className:"links"},Jt("button",{"data-s":"back",on:()=>me.signOut().catch(()=>S("No se ha podido salir. Prueba otra vez."))},"Cerrar sesi\xF3n"),Jt("button",{on:I=>{let T=I.currentTarget;if(!T.dataset.sure){T.dataset.sure=1,T.textContent="\xBFSeguro? Se borra todo";return}me.erase().catch(()=>S("No se han podido borrar. Prueba otra vez."))}},"Borrar mis datos")),..._?[b(_)]:[]);else{me.boot().catch(()=>{});let I=Jt("button",{className:"google",on:async()=>{I.disabled=!0;try{await me.signIn(),t.ui("done")}catch(T){S(/closed|cancelled/.test(T.code)?"":T.code==="auth/popup-blocked"?"El navegador ha bloqueado la ventana de Google. Pulsa otra vez.":"No se ha podido entrar. Revisa la conexi\xF3n y prueba otra vez.")}}},Su('<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>'),"Entrar con Google");f.replaceChildren(I,b(_||"Para salir en el ranking mundial y conservar tus tiempos si cambias de m\xF3vil."))}}Xt("nick").addEventListener("change",()=>{Mt.nick=Ls(Xt("nick").value),Xt("nick").value=Mt.nick,Mt.saveProfile(),t.ui("done")}),Xt("nick").addEventListener("keydown",_=>{_.key==="Enter"&&Xt("nick").blur()}),Xt("pais").addEventListener("change",()=>{Mt.pais=Xt("pais").value,Mt.saveProfile(),t.ui("pick")}),me.onuser=()=>{i.refresh(),e==="home"&&u(),e==="pilot"&&w()},Xt("menu").addEventListener("click",_=>{let f=_.target.closest("button");f&&f.dataset.s!=="none"&&t.ui(f.dataset.s||"tap")},!0);let E=null;return Xt("menu").addEventListener("pointerover",_=>{let f=_.target.closest("button");f!==E&&(E=f,f&&_.pointerType==="mouse"&&t.ui("over"))}),{go:l,home:u,chase:p,get screen(){return e}}}var ge=i=>document.getElementById(i),Gi=new URLSearchParams(location.search),hs=Gi.has("auto"),rn=Sp(Mt.set),Ir=wp(ge("hint"),ge("touch"),!hs),ls=matchMedia("(prefers-reduced-motion: reduce)").matches,yy=matchMedia("(pointer: coarse)").matches,bi=new tc({canvas:ge("cv"),antialias:!0,powerPreference:"high-performance"});bi.shadowMap.enabled=!0;bi.shadowMap.type=Ss;bi.toneMapping=ya;bi.toneMappingExposure=1.05;var tn=new Jr,Ee=new dn(62,1,.1,1200),Cu=iu(tn),Hp=iu(tn,!0),En=Pp(tn),Si,Vn,Tc,te,mn,_c=null,he=null,Un=null,Ds=0,Nn=uu({},!0),zu=new Set;for(let i of[Nn.bike,Nn.rider])i.rotation.order="YXZ",i.visible=!1,i.traverse(t=>{t.material&&(t.material.opacity=.32,zu.add(t.material))}),tn.add(i);function Xp(i){mn?.dispose(),_c?.dispose(),Si=i,Vn=Na(i),Tc=bu(i),te=new yr(Vn),mn=lp(tn,Vn),tn.fog=mn.fog,Un=Mt.best(i),Ds=Mt.style(i),Un&&$p(Un.time);let t=he?[he.bike,he.rider]:[],e=En.visible;En.visible=!1;for(let r of t)r.visible=!1;let n=new pr(bi);_c=n.fromScene(tn,.03,.1,1200,{size:128,position:new F(te.x,te.y+1.5,te.z)}).texture,n.dispose(),En.visible=e,mn.root.visible=!e;for(let r of t)r.visible=!0;let s=mn.theme.night?2.2:1;he?he.relight(_c,mn.theme.dirt,s):qp(is(Mt.look,Mt.fixed).moto),Lu="",Du(),Yp(),Sy()}function qp(i){let t=he;he=uu({moto:i},!1,_c,mn.theme.dirt,mn.theme.night?2.2:1);for(let e of[he.bike,he.rider])e.rotation.order="YXZ",tn.add(e);t&&(tn.remove(t.bike,t.rider),setTimeout(()=>{for(let e of[t.bike,t.rider])e.traverse(n=>{n.geometry?.dispose(),n.material&&(n.material.map?.dispose(),n.material.dispose())})},1500))}var Iu=.8,Ar=0,Pu=0;function Yp(){let i=Mt.set.quality,t=i==="baja",e=Math.min(devicePixelRatio,2);Ar=t?Math.min(e,1):i==="auto"&&Pu?Pu:e,mn.detail(t||i==="auto"&&Ar<=Iu?.5:1),mn.softShadows(!t),ku()}function My(){Mt.set.quality!=="auto"||Ar<=Iu||(Pu=Ar=Math.max(Iu,Ar*.8),ku())}function Sy(){let i=[];tn.traverse(n=>{n===En||n.parent&&En.children.includes(n)||(i.push([n,n.visible,n.frustumCulled]),n.visible=!0,n.frustumCulled=!1)});let t=En.visible;En.visible=!1;let e=tn.fog;tn.fog=mn.fog,bi.render(tn,Ee),tn.fog=e;for(let[n,s,r]of i)n.visible=s,n.frustumCulled=r;En.visible=t}function ku(){bi.setPixelRatio(Ar),bi.setSize(innerWidth,innerHeight,!1),Ee.aspect=innerWidth/innerHeight,Ee.updateProjectionMatrix()}addEventListener("resize",ku);var Ha=Tp(),by=i=>Tc.filter(t=>i<=t.time).length;function $p(i){let t=by(i);t>(Mt.medals[Si.id]||0)&&(Mt.medals[Si.id]=t,Mt.saveProfile(Mt.changed))}var Lu="";function Du(i=is(Mt.look,Mt.fixed)){let t=JSON.stringify(i);t!==Lu&&(Lu=t,he.moto!==i.moto&&qp(i.moto),he.dress(i))}var Mc=[],Gu=null,Ac=()=>Tc.find(i=>!Un||Un.time>i.time)||{name:"Tu r\xE9cord",color:12449535,time:Un.time,ghost:Un.ghost,own:!0},Mi=null,Wa={},Nu={},Us=new Map,Uu={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ShiftLeft:"up",Space:"up",ArrowDown:"down",KeyS:"down"};addEventListener("keydown",i=>{let t=Uu[i.code];jt!=="menu"&&t&&(Wa[i.code]=!0,i.preventDefault()),!i.repeat&&(i.code==="KeyR"&&jt!=="menu"?Cr():i.code==="Escape"&&["garage","ranking","pilot"].includes(Ve.screen)?(rn.ui("back"),bc()):(i.code==="Escape"||i.code==="KeyP")&&jt!=="menu"?jt==="paused"?Bu():Pr():i.code==="Enter"&&!/BUTTON|INPUT|SELECT/.test(document.activeElement?.tagName)&&(Ve.screen==="cover"?(rn.ui("go"),bc()):jt==="paused"?Bu():(Ve.screen==="home"||Ve.screen==="end")&&(rn.ui("go"),Cr())))});addEventListener("keyup",i=>{Wa[i.code]=!1});var wy=()=>{for(let i in Wa)Wa[i]=!1;Us.clear(),Rc()};addEventListener("blur",()=>{wy(),Pr()});document.addEventListener("visibilitychange",()=>{document.hidden&&Pr()});yy&&document.body.classList.add("touch");addEventListener("pointerdown",i=>{i.pointerType==="touch"&&document.body.classList.add("touch")});function Rc(){for(let i of ge("touch").children){let t=i.dataset.k;Nu[t]=[...Us.values()].includes(t),i.classList.toggle("on",Nu[t])}}var Ey=i=>document.elementFromPoint(i.clientX,i.clientY)?.closest("#touch button")?.dataset.k;ge("touch").addEventListener("pointerdown",i=>{i.preventDefault();let t=i.target.closest("button");t&&(t.hasPointerCapture(i.pointerId)&&t.releasePointerCapture(i.pointerId),Us.set(i.pointerId,t.dataset.k),Rc())});addEventListener("pointermove",i=>{if(Us.has(i.pointerId)){let t=Ey(i);t&&t!==Us.get(i.pointerId)&&(Us.set(i.pointerId,t),Rc())}});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{Us.delete(t.pointerId)&&Rc()});addEventListener("contextmenu",i=>i.preventDefault());var Ty=()=>{if(hs)return cc(te,{turbo:!0,flip:Gi.get("auto")==="flip"});let i=t=>Nu[t]||Object.keys(Uu).some(e=>Uu[e]===t&&Wa[e]);return{steer:(i("right")?1:0)-(i("left")?1:0),up:i("up"),down:i("down")}},jt="menu",pn=0,Zp=0,Va=0,Fu=0,Rr=null,us=0,Ou=0,Ns=(i,t="",e="")=>{let n=ge("msg");if(n.className="",n.textContent=i,t){let s=document.createElement("small");s.textContent=t,n.append(s)}n.offsetWidth,n.className="on "+e},Sc=i=>i.toLocaleString("es-ES");function Hu(){jt="menu",te.reset(),te.events.length=0,pn=0,Rr=null,Ir.clear(),ge("msg").className="",ge("split").className="",Cc()}function bc(){jt!=="menu"&&Hu(),Gu=null,Ve.go("home")}async function Jp(i){i.id!==Si.id&&(document.body.classList.add("loading"),await new Promise(t=>{let e=setTimeout(t,120);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(e),t()}))}),Xp(i),Hu(),Gi.set("pista",i.slug),history.replaceState(null,"","?"+Gi),document.body.classList.remove("loading"),Ve.screen==="home"&&Ve.home())}var Ve=Gp({audio:rn,hints:Ir,select:Jp,dress:Du,next:()=>Ac(),quality:Yp,get pista(){return Si},play(i){Gu=i,Cr()},refresh(){Un=Mt.best(Si),Ds=Mt.style(Si),Du()},studio(i){En.visible=i,mn.root.visible=!i,tn.fog=i?null:mn.fog,i&&(oe.a=0,oe.h=.13)}});function Cr(){rn.start(),te.reset(),te.events.length=0,pn=0,Va=0,Fu=0,Mc=[],Rr=null,Ha.reset(),Zp=.9,jt="ready",ge("split").className="",Ir.clear(),Ve.go(""),Cc(),Mi=Gu||Ac();for(let i of zu)i.color.set(Mi.color);Ns("PREPARADOS",Mi.own?"Contra tu r\xE9cord":Mi.guest?`Contra ${Mi.name}`:`Contra el ${Mi.name.toLowerCase()}`.replace("el plata","la plata")),rn.beep(330),rn.beep(330,.12,.25,.45),document.activeElement?.blur()}function Pr(){(jt==="run"||jt==="ready")&&(Pr.from=jt,jt="paused",Ve.go("paused"))}function Bu(){jt==="paused"&&(jt=Pr.from,rn.start(),Ve.go(""),document.activeElement?.blur())}function Kp(){jt="end",Ir.clear();let i=Un?.time,t=!i||pn<i,e=[...Tc].reverse().find(a=>pn<=a.time);t&&!hs&&(Un={time:pn,ghost:Mc},Mt.setBest(Si,Un)),hs||$p(pn);let n=Ha.total>Ds;n&&!hs&&(Ds=Ha.total,Mt.setStyle(Si,Ds)),ge("style").textContent=`Estilo: ${Sc(Ha.total)} puntos`+(n?" \xB7 \xA1r\xE9cord de estilo!":Ds?` \xB7 r\xE9cord ${Sc(Ds)}`:"");let s=Ac();ge("final").textContent=ki(pn),ge("medal").textContent=e?`Medalla de ${e.name.toLowerCase()}`:"Sin medalla",ge("diff").textContent=i?t?`Nuevo r\xE9cord, ${(i-pn).toFixed(2)} s menos`:`A ${(pn-i).toFixed(2)} s de tu r\xE9cord`:"Primer tiempo registrado",ge("diff").className=t?"fast":"slow";let r=(a,o,l)=>`${a} ${a===1?o:l}`;ge("stats").textContent=[r(te.clean,"salto clavado","saltos clavados"),r(te.flips,"mortal","mortales"),r(te.crashes,"ca\xEDda","ca\xEDdas")].join(" \xB7 "),ge("goal").textContent=s.own?"Tienes el oro. Ahora, contra tu r\xE9cord.":`Siguiente rival: ${s.name.toLowerCase()}, ${ki(s.time)}`,Ve.go("end"),rn.beep(520,.15),rn.beep(780,.3,.25,.14),hs||Ay(t)}async function Ay(i){let t=ge("place"),e=Si,n=Un;if(t.textContent="",!!me.on){if(!me.user){t.textContent="Entra con Google en Piloto para salir en el ranking mundial";return}try{i&&(await me.send(e,n),Mt.onchange());let{pos:s,total:r}=await me.place(Dn(e),n.time);jt==="end"&&Un===n&&(t.textContent=`Puesto ${Sc(s)} de ${Sc(r)} en el mundo`)}catch{jt==="end"&&(t.textContent="Sin conexi\xF3n con el ranking: tu tiempo queda guardado aqu\xED")}}}var Ry={play:Cr,home:bc,enter:bc,resume:Bu,chase:()=>Ve.chase(),garage:()=>Ve.go("garage"),pilot:()=>Ve.go("pilot"),ranking:()=>{jt!=="menu"&&Hu(),Ve.go("ranking")}};ge("menu").addEventListener("click",i=>Ry[i.target.closest("[data-a]")?.dataset.a]?.());ge("pause").addEventListener("click",Pr);var wu=i=>{!hs&&Mt.set.buzz&&navigator.vibrate?.(i)};function Cy(){for(let i of te.events.splice(0))if(Ir.event(i),i.type==="land"){rn.land(i.q,i.imp),us=Math.min(.5,i.imp*.022);for(let n=0;n<8+i.imp;n++)vc(1.4,3.5);let t=Ha.land(i),e=t?`${t.name} +${t.pts}${t.repeated?" (repetido)":""}`:"";i.q==="perfect"?(Ns("\xA1CLAVADO!",e||(i.airT>1.4?`${i.airT.toFixed(1)} s en el aire`:""),"fast"),wu(25)):i.q==="rough"?Ns("Uf\u2026",e||"Alinea la moto con el suelo","slow"):e&&Ns(e)}else if(i.type==="drift")Ns(["\xA1DERRAPE!","\xA1DERRAPAZO!","\xA1BRUTAL!"][i.tier-1],"+ turbo","fast"),rn.beep(440+i.tier*180,.14,.2),us=.12*i.tier,wu(15*i.tier);else if(i.type==="tier")rn.beep(380+i.tier*160,.06,.12);else if(i.type==="wall"){rn.land("good",i.v),us=Math.min(.4,i.v*.03);for(let t=0;t<6;t++)vc(2,3)}else if(i.type==="crash"){rn.crash(),us=.7,wu([60,40,90]),Ns("\xA1AL SUELO!","","slow");let t=new F(te.x,te.y+.3,te.z);Rr={bp:t.clone(),rp:t.clone(),bv:new F(i.vx*.55,4,i.vz*.55),rv:new F(i.vx*.8,7,i.vz*.8),bw:7,rw:10};for(let e=0;e<40;e++)vc(3,6)}else i.type==="respawn"&&(Rr=null,Cc())}function Iy(){let i=Mi.ghost,t=i.findIndex(s=>s[6]>=te.s),e=ge("split");if(t<1||pn<1){e.className="";return}let n=pn-(t-1+(te.s-i[t-1][6])/(i[t][6]-i[t-1][6]||1))/Fa;e.textContent=`${Mi.name} ${n<0?"\u2212":"+"}${Math.abs(n).toFixed(2)}`,e.className="on "+(n<0?"fast":"slow")}function vc(i,t){let e=()=>Math.random()-.5,n=Math.random()<.45,s=mn.theme,a=te.soil?.kind==="mud"?s.mud:n?s.clod:s.dust;Cu.emit(te.x+e()*1.2-Math.sin(te.yaw)*.7,te.y+.15,te.z+e()*1.2-Math.cos(te.yaw)*.7,te.vx*.25+e()*i*3,Math.random()*t,te.vz*.25+e()*i*3,n?.05+Math.random()*.09:.12+Math.random()*.26,n?.9:.35+Math.random()*.4,n,a)}var gc=0,Eu=0,Vp=0,xc=0,Wp=0,jp=i=>{requestAnimationFrame(jp);let t=Math.min(.05,(i-gc)/1e3||0);jt==="run"&&i-gc<200&&(Eu+=i-gc,++Vp===90&&(Eu/90>21&&My(),Eu=Vp=0)),gc=i,Qp(t)};function Qp(i){if(jt!=="paused"){if(Ou+=i,jt==="ready"&&(Zp-=i)<=0&&(jt="run",Ns("\xA1YA!"),rn.beep(660,.3)),jt==="run"||jt==="end"){for(Va+=i;Va>=ns;)Va-=ns,jt==="run"?(te.step(Ty()),pn+=ns,Mc.length<=pn*Fa&&Mc.push(du(te)),(Fu-=ns)<=0&&(Fu=.2,Iy()),te.s>=Vn.finish&&Kp()):te.s<Vn.L-8&&te.step({steer:0,up:!1,down:te.speed>5});Cy()}Ny(i)}rn.engine(te,jt==="run"||jt==="ready",i,he.moto.voice),bi.render(tn,Ee)}var Fe=new F,Tr=new F,rs=new F,Tu=0,cs=0,os=0,Au=0,Ru=.3,Ga=62,as=null,tm=70,em=new Float32Array(tm*6),Py=Array.from({length:tm},()=>({a:Math.random()*7,r:2.2+Math.random()*4,z:-Math.random()*34})),Vu=new De;Vu.setAttribute("position",new en(em,3));var yc=new ar({color:16774111,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),wc=new na(Vu,yc);wc.frustumCulled=!1;Ee.add(wc);tn.add(Ee);function Ly(i,t){yc.opacity+=(Math.min(.5,Math.max(0,(t-25)/26))-yc.opacity)*(1-Math.exp(-6*i)),wc.visible=yc.opacity>.01,wc.visible&&(Py.forEach((e,n)=>{e.z+=t*1.6*i,e.z>-1&&(e.z=-34,e.a=Math.random()*7);let s=Math.cos(e.a)*e.r,r=Math.sin(e.a)*e.r;em.set([s,r,e.z,s,r,e.z-t*.07],n*6)}),Vu.attributes.position.needsUpdate=!0)}var oe={a:0,h:.13,va:0,sway:1,id:null,x:0,y:0,t:0},Fs=ge("spin");yi("mx-gira")&&Fs.classList.add("known");Fs.addEventListener("pointerdown",i=>{jt!=="menu"||oe.id!==null||i.button||(oe.id=i.pointerId,oe.x=i.clientX,oe.y=i.clientY,oe.t=i.timeStamp,oe.va=0,Fs.setPointerCapture(i.pointerId))});Fs.addEventListener("pointermove",i=>{if(i.pointerId!==oe.id)return;let t=-(i.clientX-oe.x)*.009,e=Math.max(1,i.timeStamp-oe.t)/1e3;oe.a+=t,oe.h=Math.min(1,Math.max(-.1,oe.h+(i.clientY-oe.y)*.006)),oe.va+=(Math.max(-6,Math.min(6,t/e))-oe.va)*.4,oe.x=i.clientX,oe.y=i.clientY,oe.t=i.timeStamp,Fs.classList.contains("known")||(Fs.classList.add("known"),Bi("mx-gira",1))});for(let i of["pointerup","pointercancel","lostpointercapture"])Fs.addEventListener(i,t=>{t.pointerId===oe.id&&(oe.id=null,(ls||t.timeStamp-oe.t>80)&&(oe.va=0))});function Dy(i){oe.id===null&&(oe.a+=oe.va*i,oe.va*=Math.exp(-3*i)),oe.sway+=((oe.id===null&&!ls?1:0)-oe.sway)*(1-Math.exp(-(oe.id===null?1:8)*i))}function Cc(){cs=te.yaw,os=0,Ee.position.set(te.x-Math.sin(cs)*7,te.y+3.2,te.z-Math.cos(cs)*7)}function Ny(i){let t=te,e=jt==="run"||jt==="end",n=e&&!t.down?Va:0,s=g=>1-Math.exp(-g*i);Fe.set(t.x+t.vx*n,t.y+t.vy*n,t.z+t.vz*n);let r=!t.grounded&&!t.down;if(Rr){let g=Rr;for(let[y,w,S]of[[g.bp,g.bv,.3],[g.rp,g.rv,.2]]){w.y-=Rs*i,y.addScaledVector(w,i);let E=Vn.ground(y.x,y.z,null)+S;y.y<E&&(y.y=E,w.y=Math.abs(w.y)*.35,w.x*=.75,w.z*=.75,g.rw*=.8,g.bw*=.75)}he.bike.position.copy(g.bp),he.bike.rotation.x+=g.bw*i,he.bike.rotation.z+=g.bw*.6*i,he.rider.position.copy(g.rp),he.rider.rotation.x+=g.rw*i,he.rider.rotation.y+=g.rw*.3*i,Fe.copy(g.rp)}else if(En.visible)Fe.set(0,pc,0),En.rotation.y=t.yaw,he.bike.position.copy(Fe),he.bike.rotation.set(0,t.yaw,0),he.rider.position.copy(Fe),he.rider.rotation.copy(he.bike.rotation),he.pose(0,.3,0,0);else{let g=t.boosting?.13:0;he.bike.position.copy(Fe),he.bike.rotation.set(-(t.pitch+t.pitchVel*(r?n:0)+g),t.yaw+t.whip*.9-t.slip*(t.dir?.075:.035),t.lean+t.whip*.6),he.rider.position.copy(he.bike.position),he.rider.rotation.copy(he.bike.rotation);let y=r?Math.max(-1,Math.min(1,t.pitchVel*.28)):t.braking?.8:t.boosting?-.7:0;Au+=(y-Au)*s(10),Ru+=((r?.1:Math.min(1,.3+us*2+Math.abs(t.lean)*.5))-Ru)*s(11),he.pose(Au,Ru,t.steer,t.lean),he.spin(t.speed*i/.375)}if(he.mud(he.moto.dirt*(jt==="menu"?1:.5)+(jt==="menu"?En.visible?.12:.42:.4+.75*Math.min(1,t.s/Vn.finish))),xc+=i,e&&t.grounded&&!t.down&&t.speed>5){let g=t.braking||Math.abs(t.slip)>2.5||t.boosting?.012:.035;for(;xc>g;)xc-=g,vc(.5,2.2),t.boosting&&Cu.emit(t.x-Math.sin(t.yaw),t.y+.8,t.z-Math.cos(t.yaw),t.vx*.6,.5,t.vz*.6,.16,.22,!1,16747050)}else xc=0;if(e&&t.tier&&(Wp+=i)>.012){Wp=0;let g=()=>Math.random()-.5,y=Math.sin(t.yaw),w=Math.cos(t.yaw);for(let S of[-1,1])Hp.emit(t.x-y*.8+w*S*.35,t.y+.25,t.z-w*.8-y*S*.35,t.vx*.85+w*S*4+g()*3,2+Math.random()*3,t.vz*.85-y*S*4+g()*3,.13+t.tier*.03,.3,!0,[3133695,16752640,16723858][t.tier-1])}Cu.update(i),Hp.update(i);let a=Mi?.ghost,o=pn*Fa,l=o|0,c=jt==="run"&&Mt.set.ghost&&l<a.length-1,h=!1;if(c){let g=a[l],y=a[l+1],w=o-l,S=f=>g[f]+(y[f]-g[f])*w,E=f=>g[f]+Hn(y[f]-g[f])*w;Nn.bike.position.set(S(0),S(1),S(2)),Nn.bike.rotation.set(-E(4),E(3),E(5)),Nn.rider.position.copy(Nn.bike.position),Nn.rider.rotation.copy(Nn.bike.rotation),h=Nn.bike.position.distanceTo(Fe)>1.5;let _=Math.min(1,Math.max(0,(Nn.bike.position.distanceTo(Ee.position)-2.5)/3));for(let f of zu)f.opacity=.32*_;h&&=_>0}Nn.bike.visible=Nn.rider.visible=h,us*=Math.exp(-7*i);let u=innerWidth<innerHeight,d=t.speed,m=Ve.screen==="cover";if(jt==="menu"){Dy(i);let g=t.yaw+.85+oe.a+Math.sin(Ou*.25)*.25*oe.sway,y=4.64*Math.cos(oe.h);Ee.position.set(Fe.x+Math.sin(g)*y,Fe.y+.9+4.64*Math.sin(oe.h),Fe.z+Math.cos(g)*y),Ee.position.y=Math.max(Ee.position.y,En.visible?pc+.3:Vn.ground(Ee.position.x,Ee.position.z,null)+.35),Tr.set(Fe.x,Fe.y+(u?.1:.9),Fe.z),u||(Tr.x+=Math.cos(g)*-1.5,Tr.z+=Math.sin(g)*1.5),Ga=u?80:50,m&&!Gi.has("portada")&&(Tr.set(Fe.x,Fe.y+1.5,Fe.z),Ga=u?80:58)}else{!t.down&&d>2&&(cs+=Hn(Math.atan2(t.vx,t.vz)-cs)*s(r?3:6)),as=r?t.predict():null,jt==="run"&&Ir.update(t,as,i);let g=r&&as&&t.airT+as.t>1;os+=((g&&!ls?.5:0)-os)*s(g?3.2:4);let y=cs+os,w=(u?6.2:4.6)+d*.03+(t.boosting?.7:0)+os*2;rs.set(Fe.x-Math.sin(y)*w,Fe.y+2.15+os*.6,Fe.z-Math.cos(y)*w);let S=Vn.ground(rs.x,rs.z,null)+1.1;rs.y<S&&(rs.y=S),Ee.position.x+=(rs.x-Ee.position.x)*s(16),Ee.position.z+=(rs.z-Ee.position.z)*s(16),Ee.position.y+=(rs.y-Ee.position.y)*s(9),Tr.set(Fe.x+Math.sin(cs)*3.5*(1-os),Fe.y+1.3,Fe.z+Math.cos(cs)*3.5*(1-os)),Ga+=((u?72:57)+d*(ls?.2:.55)+(t.boosting&&!ls?11:0)-Ga)*s(5)}let x=jt==="menu"&&u&&!m?ge(Ve.screen):null;x?Ee.setViewOffset(innerWidth,innerHeight,Ve.screen==="home"?-innerWidth*.11:0,Math.max(0,innerHeight*.37-(Math.max(200,x.offsetTop)+64)/2),innerWidth,innerHeight):Ee.clearViewOffset(),Ee.fov=Ga,Ee.updateProjectionMatrix(),Ee.lookAt(Tr),Tu+=((t.grounded&&!t.down&&jt==="run"&&!ls?-t.lean*.16:0)-Tu)*s(6),Ee.rotateZ(Tu),Ly(i,jt==="run"&&!t.down&&!ls?d:0),ls||(Ee.position.y+=(Math.random()-.5)*us*.5,Ee.rotateZ((Math.random()-.5)*us*.05)),En.visible||mn.update(Fe,Ou,t.yaw,jt==="menu"),ge("time").textContent=ki(pn),ge("spd").firstChild.textContent=Math.round(d*3.6),ge("flow").textContent=t.flow?`RITMO \xD7${t.flow}`:"",ge("turbo").classList.toggle("charge",t.drift>.1),ge("turbo").firstElementChild.style.transform=`scaleX(${t.turbo})`,ge("turbo").classList.toggle("full",t.turbo>.97),ge("prog").firstElementChild.style.transform=`scaleX(${Math.min(1,Math.max(0,(t.s-Vn.start)/(Vn.finish-Vn.start)))})`;let v=ge("gauge"),p=r&&as&&t.airT>.1&&t.airT+as.t>.6;if(v.classList.toggle("on",!!p),p){let g=-180/Math.PI;ge("gT").setAttribute("transform",`rotate(${as.pitch*g})`),ge("gB").setAttribute("transform",`rotate(${t.pitch*g})`),v.classList.toggle("ok",Math.abs(Hn(t.pitch-as.pitch))<.2)}}Xp(op(Gi.get("pista")));Mi=Ac();Cc();Ve.go(Gi.has("pista")&&yi("mx-visto")?"home":"cover");Bi("mx-visto",1);document.fonts?.ready.then(()=>document.body.classList.remove("loading"));var Ec=new URL(import.meta.url).searchParams.get("v");ge("ver").textContent=Ec?`Versi\xF3n ${Ec}`:"Versi\xF3n local";Ec&&fetch("index.html",{cache:"reload"}).then(i=>i.text()).then(i=>{let t=i.match(/main\.js\?v=(\w+)/)?.[1];t&&t!==Ec&&jt==="menu"&&sessionStorage.getItem("mx-version")!==t&&(sessionStorage.setItem("mx-version",t),location.reload())}).catch(()=>{});Gi.has("debug")&&(window.mx={scene:tn,get rig(){return he},ghostRig:Nn,get world(){return mn},get bike(){return te},menu:Ve,cloud:me,player:Mt,select:Jp,tick:Qp,play:Cr,finish:Kp,renderer:bi,get state(){return jt},get time(){return pn}});Gi.has("portada")&&document.body.classList.add("shot");hs&&Cr();Bp();requestAnimationFrame(jp);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
