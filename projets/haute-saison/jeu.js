(()=>{var eh=0,lc=1,th=2;var Xr=1,nh=2,sr=3,di=0,cn=1,bn=2,ys=0,rr=1,cc=2,uc=3,hc=4,ih=5;var Ms=100,sh=101,rh=102,ah=103,oh=104,lh=200,ch=201,uh=202,hh=203,dc=204,fc=205,dh=206,fh=207,ph=208,mh=209,gh=210,xh=211,vh=212,_h=213,yh=214,Wa=0,qa=1,Xa=2,$s=3,Ya=4,$a=5,Za=6,Ja=7,pc=0,Mh=1,bh=2,Vn=0,mc=1,gc=2,xc=3,vc=4,_c=5,yc=6,Mc=7;var bc=300,Ii=301,Xi=302,Yr=303,$r=304,Zs=1e3,ai=1001,Ka=1002,Vt=1003,Eo=1004;var Sc=1005;var Gt=1006,Sh=1007;var gn=1008;var Nn=1009,Ec=1010,Zr=1011,ar=1012,To=1013,Sn=1014,Hn=1015,fn=1016,wo=1017,Ao=1018,bs=1020,Tc=35902,wc=35899,Ac=1021,Rc=1022,Un=1023,li=1026,fi=1027,or=1028,Ro=1029,Yi=1030,Co=1031;var lr=1033,Jr=33776,Kr=33777,jr=33778,Qr=33779,Po=35840,Io=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,Oo=37488,Bo=37489,ea=37490,zo=37491,ko=37808,Vo=37809,Ho=37810,Go=37811,Wo=37812,qo=37813,Xo=37814,Yo=37815,$o=37816,Zo=37817,Jo=37818,Ko=37819,jo=37820,Qo=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,ta=36285,rl=36286;var Pr=2300,ja=2301,Ha=2302,tc=2303,nc=2400,ic=2401,sc=2402;var Eh=3200;var Cc=0,Th=1,Li="",Ln="srgb",ps="srgb-linear",Ir="linear",At="srgb";var Ga=7680;var wh=519,Ah=512,Rh=513,Ch=514,cr=515,Ph=516,Ih=517,Pc=518,Ic=519,Lh=35044;var $i="300 es",On=2e3,Lr=2001;function Rf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Cf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cf.Float16Array=Float16Array);function Pf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dh(){let n=Dr("canvas");return n.style.display="block",n}var Eu={},Js=null;function Lc(...n){let e="THREE."+n.shift();Js?Js("log",e,...n):console.log(e,...n)}function Nh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Nh(n);let e="THREE."+n.shift();if(Js)Js("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Nh(n);let e="THREE."+n.shift();if(Js)Js("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function oi(...n){let e=n.join(" ");e in Eu||(Eu[e]=!0,it(...n))}function Uh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Fh={[Wa]:Wa,[Xa]:Za,[Ya]:Ya,[$s]:$a,[qa]:qa,[Za]:Xa,[Ja]:Ja,[$a]:$s},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,Qa=180/Math.PI;function na(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function yt(n,e,t){return Math.max(e,Math.min(t,n))}function If(n,e){return(n%e+e)%e}function Ll(n,e,t){return(1-t)*n+t*e}function al(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Df(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var gt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,c){let o=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],x=r[a+2],_=r[a+3];if(d!==_||o!==h||l!==f||u!==x){let m=o*h+l*f+u*x+d*_;m<0&&(h=-h,f=-f,x=-x,_=-_,m=-m);let p=1-c;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);p=Math.sin(p*M)/w,c=Math.sin(c*M)/w,o=o*p+h*c,l=l*p+f*c,u=u*p+x*c,d=d*p+_*c}else{o=o*p+h*c,l=l*p+f*c,u=u*p+x*c,d=d*p+_*c;let M=1/Math.sqrt(o*o+l*l+u*u+d*d);o*=M,l*=M,u*=M,d*=M}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let c=i[s],o=i[s+1],l=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],x=r[a+3];return e[t]=c*x+u*d+o*f-l*h,e[t+1]=o*x+u*h+l*d-c*f,e[t+2]=l*x+u*f+c*h-o*d,e[t+3]=u*x-c*d-o*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(i/2),u=c(s/2),d=c(r/2),h=o(i/2),f=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*x,this._y=l*f*d-h*u*x,this._z=l*u*x+h*f*d,this._w=l*u*d-h*f*x;break;case"YXZ":this._x=h*u*d+l*f*x,this._y=l*f*d-h*u*x,this._z=l*u*x-h*f*d,this._w=l*u*d+h*f*x;break;case"ZXY":this._x=h*u*d-l*f*x,this._y=l*f*d+h*u*x,this._z=l*u*x+h*f*d,this._w=l*u*d-h*f*x;break;case"ZYX":this._x=h*u*d-l*f*x,this._y=l*f*d+h*u*x,this._z=l*u*x-h*f*d,this._w=l*u*d+h*f*x;break;case"YZX":this._x=h*u*d+l*f*x,this._y=l*f*d+h*u*x,this._z=l*u*x-h*f*d,this._w=l*u*d-h*f*x;break;case"XZY":this._x=h*u*d-l*f*x,this._y=l*f*d-h*u*x,this._z=l*u*x+h*f*d,this._w=l*u*d+h*f*x;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],d=t[10],h=i+c+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-o)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>c&&i>d){let f=2*Math.sqrt(1+i-c-d);this._w=(u-o)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(c>d){let f=2*Math.sqrt(1+c-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(o+u)/f}else{let f=2*Math.sqrt(1+d-i-c);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(o+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=i*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-i*l,this._z=r*u+a*l+i*o-s*c,this._w=a*u-i*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*i),u=2*(c*t-r*s),d=2*(r*i-a*t);return this.x=t+o*l+a*d-c*u,this.y=i+o*u+c*l-r*d,this.z=s+o*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-i*o,this.z=i*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new X,Tu=new Bn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,c,o,l)}set(e,t,i,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],c=i[3],o=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],x=i[8],_=s[0],m=s[3],p=s[6],M=s[1],w=s[4],y=s[7],E=s[2],b=s[5],g=s[8];return r[0]=a*_+c*M+o*E,r[3]=a*m+c*w+o*b,r[6]=a*p+c*y+o*g,r[1]=l*_+u*M+d*E,r[4]=l*m+u*w+d*b,r[7]=l*p+u*y+d*g,r[2]=h*_+f*M+x*E,r[5]=h*m+f*w+x*b,r[8]=h*p+f*y+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-i*r*u+i*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=u*a-c*l,h=c*o-u*r,f=l*r-a*o,x=t*d+i*h+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=d*_,e[1]=(s*l-u*i)*_,e[2]=(c*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*o)*_,e[5]=(s*r-c*t)*_,e[6]=f*_,e[7]=(i*o-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(i*o,i*l,-i*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new ct,wu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nf(){let n={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ps]:{primaries:e,whitePoint:i,transfer:Ir,toXYZ:wu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:e,whitePoint:i,transfer:At,toXYZ:wu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Mt=Nf();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,eo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ns===void 0&&(Ns=Dr("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ns}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Uf=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Ff=0,Fl=new X,jt=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ai,s=ai,r=Gt,a=gn,c=Un,o=Nn,l=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=na(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=bc;jt.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],f=o[5],x=o[9],_=o[2],m=o[6],p=o[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(f+1)/2,E=(p+1)/2,b=(u+h)/4,g=(d+_)/4,T=(x+m)/4;return w>y&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=b/i,r=g/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=T/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},to=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends to{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ms=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var no=class extends jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,c,o,l,u,d,h,f,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,c,o,l,u,d,h,f,x,_,m)}set(e,t,i,s,r,a,c,o,l,u,d,h,f,x,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=c,p[13]=o,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),c=Math.sin(i),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,x=c*u,_=c*d;t[0]=o*u,t[4]=-o*d,t[8]=l,t[1]=f+x*l,t[5]=h-_*l,t[9]=-c*o,t[2]=_-h*l,t[6]=x+f*l,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,f=o*d,x=l*u,_=l*d;t[0]=h+_*c,t[4]=x*c-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-c,t[2]=f*c-x,t[6]=_+h*c,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,f=o*d,x=l*u,_=l*d;t[0]=h-_*c,t[4]=-a*d,t[8]=x+f*c,t[1]=f+x*c,t[5]=a*u,t[9]=_-h*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,f=a*d,x=c*u,_=c*d;t[0]=o*u,t[4]=x*l-f,t[8]=h*l+_,t[1]=o*d,t[5]=_*l+h,t[9]=f*l-x,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,f=a*l,x=c*o,_=c*l;t[0]=o*u,t[4]=_-h*d,t[8]=x*d+f,t[1]=d,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=f*d+x,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*o,f=a*l,x=c*o,_=c*l;t[0]=o*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=c*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Of,e,Bf)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Oi.crossVectors(i,Pn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Oi.crossVectors(i,Pn)),Oi.normalize(),ma.crossVectors(Pn,Oi),s[0]=Oi.x,s[4]=ma.x,s[8]=Pn.x,s[1]=Oi.y,s[5]=ma.y,s[9]=Pn.y,s[2]=Oi.z,s[6]=ma.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],c=i[4],o=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],x=i[2],_=i[6],m=i[10],p=i[14],M=i[3],w=i[7],y=i[11],E=i[15],b=s[0],g=s[4],T=s[8],L=s[12],P=s[1],U=s[5],G=s[9],O=s[13],F=s[2],V=s[6],j=s[10],z=s[14],C=s[3],D=s[7],H=s[11],se=s[15];return r[0]=a*b+c*P+o*F+l*C,r[4]=a*g+c*U+o*V+l*D,r[8]=a*T+c*G+o*j+l*H,r[12]=a*L+c*O+o*z+l*se,r[1]=u*b+d*P+h*F+f*C,r[5]=u*g+d*U+h*V+f*D,r[9]=u*T+d*G+h*j+f*H,r[13]=u*L+d*O+h*z+f*se,r[2]=x*b+_*P+m*F+p*C,r[6]=x*g+_*U+m*V+p*D,r[10]=x*T+_*G+m*j+p*H,r[14]=x*L+_*O+m*z+p*se,r[3]=M*b+w*P+y*F+E*C,r[7]=M*g+w*U+y*V+E*D,r[11]=M*T+w*G+y*j+E*H,r[15]=M*L+w*O+y*z+E*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],x=e[3],_=e[7],m=e[11],p=e[15],M=o*f-l*h,w=c*f-l*d,y=c*h-o*d,E=a*f-l*u,b=a*h-o*u,g=a*d-c*u;return t*(_*M-m*w+p*y)-i*(x*M-m*E+p*b)+s*(x*w-_*E+p*g)-r*(x*y-_*b+m*g)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-i*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],x=e[12],_=e[13],m=e[14],p=e[15],M=t*c-i*a,w=t*o-s*a,y=t*l-r*a,E=i*o-s*c,b=i*l-r*c,g=s*l-r*o,T=u*_-d*x,L=u*m-h*x,P=u*p-f*x,U=d*m-h*_,G=d*p-f*_,O=h*p-f*m,F=M*O-w*G+y*U+E*P-b*L+g*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(c*O-o*G+l*U)*V,e[1]=(s*G-i*O-r*U)*V,e[2]=(_*g-m*b+p*E)*V,e[3]=(h*b-d*g-f*E)*V,e[4]=(o*P-a*O-l*L)*V,e[5]=(t*O-s*P+r*L)*V,e[6]=(m*y-x*g-p*w)*V,e[7]=(u*g-h*y+f*w)*V,e[8]=(a*G-c*P+l*T)*V,e[9]=(i*P-t*G-r*T)*V,e[10]=(x*b-_*y+p*M)*V,e[11]=(d*y-u*b-f*M)*V,e[12]=(c*L-a*U-o*T)*V,e[13]=(t*U-i*L+s*T)*V,e[14]=(_*w-x*E-m*M)*V,e[15]=(u*E-d*w+h*M)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+i,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+i,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,d=c+c,h=r*l,f=r*u,x=r*d,_=a*u,m=a*d,p=c*d,M=o*l,w=o*u,y=o*d,E=i.x,b=i.y,g=i.z;return s[0]=(1-(_+p))*E,s[1]=(f+y)*E,s[2]=(x-w)*E,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(h+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(x+w)*g,s[9]=(m-M)*g,s[10]=(1-(h+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),c=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let l=1/a,u=1/c,d=1/o;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),i.x=a,i.y=c,i.z=o,this}makePerspective(e,t,i,s,r,a,c=On,o=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),x,_;if(o)x=r/(a-r),_=a*r/(a-r);else if(c===On)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(c===Lr)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,c=On,o=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),x,_;if(o)x=1/(a-r),_=a/(a-r);else if(c===On)x=-2/(a-r),_=-(a+r)/(a-r);else if(c===Lr)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Us=new X,$n=new Et,Of=new X(0,0,0),Bf=new X(1,1,1),Oi=new X,ma=new X,Pn=new X,Ru=new Et,Cu=new Bn,ui=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ru,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zf=0,Pu=new X,Fs=new Bn,Mi=new Et,ga=new X,Tr=new X,kf=new X,Vf=new Bn,Iu=new X(1,0,0),Lu=new X(0,1,0),Du=new X(0,0,1),Nu={type:"added"},Hf={type:"removed"},Os={type:"childadded",child:null},Ol={type:"childremoved",child:null},Bl=!0,zl=!0,Qn=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new ui,i=new Bn,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=zl,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Du,e)}translateOnAxis(e,t){return Pu.copy(e).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Du,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ga.copy(e):ga.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Tr,ga,this.up):Mi.lookAt(ga,Tr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),Os.child=e,this.dispatchEvent(Os),Os.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hf),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let d=o[l];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),x=a(e.nodes);c.length>0&&(i.geometries=c),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zl=e}};Qn.DEFAULT_UP=new X(0,1,0);var Ai=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gf={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&h>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Gf)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var St=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=If(e,1),t=yt(t,0,1),i=yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=kl(a,r,e+1/3),this.g=kl(a,r,e),this.b=kl(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let i=Oh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return Mt.workingToColorSpace(dn.copy(this),e),Math.round(yt(dn.r*255,0,255))*65536+Math.round(yt(dn.g*255,0,255))*256+Math.round(yt(dn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),c=Math.min(i,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let d=a-c;switch(l=u<=.5?d/(a+c):d/(2-a-c),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Ln){Mt.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(cs),Zn.s===0&&(Zn.h=cs.h),cs.s===0&&(cs.h=Zn.h);let i=Ll(Zn.h,cs.h,t),s=Ll(Zn.s,cs.s,t),r=Ll(Zn.l,cs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new St;St.NAMES=Oh;var gs=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new X,bi=new X,Vl=new X,Si=new X,Bs=new X,zs=new X,Uu=new X,Hl=new X,Gl=new X,Wl=new X,ql=new Pt,Xl=new Pt,Yl=new Pt,Nr=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),bi.subVectors(i,t),Vl.subVectors(e,t);let a=Jn.dot(Jn),c=Jn.dot(bi),o=Jn.dot(Vl),l=bi.dot(bi),u=bi.dot(Vl),d=a*l-c*c;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*o-c*u)*h,x=(a*u-c*o)*h;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,s,r,a,c,o){return this.getBarycoord(e,t,i,s,Si)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Si.x),o.addScaledVector(a,Si.y),o.addScaledVector(c,Si.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return ql.setScalar(0),Xl.setScalar(0),Yl.setScalar(0),ql.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,i),Yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),bi.subVectors(e,t),Jn.cross(bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,c;Bs.subVectors(s,i),zs.subVectors(r,i),Hl.subVectors(e,i);let o=Bs.dot(Hl),l=zs.dot(Hl);if(o<=0&&l<=0)return t.copy(i);Gl.subVectors(e,s);let u=Bs.dot(Gl),d=zs.dot(Gl);if(u>=0&&d<=u)return t.copy(s);let h=o*d-u*l;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(Bs,a);Wl.subVectors(e,r);let f=Bs.dot(Wl),x=zs.dot(Wl);if(x>=0&&f<=x)return t.copy(r);let _=f*l-o*x;if(_<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(i).addScaledVector(zs,c);let m=u*x-f*d;if(m<=0&&d-u>=0&&f-x>=0)return Uu.subVectors(r,s),c=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(Uu,c);let p=1/(m+_+h);return a=_*p,c=h*p,t.copy(i).addScaledVector(Bs,a).addScaledVector(zs,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wr),va.subVectors(this.max,wr),ks.subVectors(e.a,wr),Vs.subVectors(e.b,wr),Hs.subVectors(e.c,wr),!$l(Wf,ks,Vs,Hs,va)))return!1;Bi.subVectors(Vs,ks),zi.subVectors(Hs,Vs),us.subVectors(ks,Hs);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-us.z,us.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,us.z,0,-us.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-us.y,us.x,0];return $l(t,ks,Vs,Hs,va)?(_a.crossVectors(Bi,zi),t=[_a.x,_a.y,_a.z],$l(t,ks,Vs,Hs,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new X,new X,new X,new X,new X,new X,new X,new X],Kn=new X,xa=new Vi,ks=new X,Vs=new X,Hs=new X,Bi=new X,zi=new X,us=new X,wr=new X,va=new X,_a=new X,hs=new X,Wf=[1,0,0,0,1,0,0,0,1];function $l(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let c=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),o=e.dot(hs),l=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var Zt=new X,ya=new gt,qf=0,kt=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Df(e,this.array)}};var Ur=class extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fr=class extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var on=class extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Xf=new Vi,Ar=new X,Zl=new X,xs=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Zl)),this.expandByPoint(Ar.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yf=0,Fn=new Et,Jl=new Qn,Gs=new X,In=new Vi,Rr=new Vi,si=new X,Ma=new X,ba=new X,sn=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rf(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,In.min),ba.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Rr.setFromBufferAttribute(c),this.morphTargetsRelative?(Ma.addVectors(In.min,Rr.min),ba.addVectors(In.max,Rr.max),In.expandByPoint(Ma),In.expandByPoint(ba)):(In.expandByPoint(Rr.min),In.expandByPoint(Rr.max))}In.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(si));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)si.fromBufferAttribute(c,l),o&&(Gs.fromBufferAttribute(e,l),si.add(Gs)),s=Math.max(s,i.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)c[L]=new X,o[L]=new X;let u=new X,d=new X,h=new X,f=new gt,x=new gt,_=new gt,m=new X,p=new X;function M(L,P,U){l[L]=l[P]=l[U]=1,u.fromBufferAttribute(i,L),d.fromBufferAttribute(i,P),h.fromBufferAttribute(i,U),f.fromBufferAttribute(r,L),x.fromBufferAttribute(r,P),_.fromBufferAttribute(r,U),d.sub(u),h.sub(u),x.sub(f),_.sub(f);let G=1/(x.x*_.y-_.x*x.y);isFinite(G)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar(G),p.copy(h).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(G),c[L].add(m),c[P].add(m),c[U].add(m),o[L].add(p),o[P].add(p),o[U].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,P=w.length;L<P;++L){let U=w[L],G=U.start,O=U.count;for(let F=G,V=Math.min(e.count,G+O);F<V;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new X,E=new X,b=new X,g=new X;function T(L){b.fromBufferAttribute(s,L),g.copy(b);let P=c[L];y.copy(P),y.sub(b.multiplyScalar(b.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),E.crossVectors(g,P);let G=E.dot(o[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,G)}for(let L=0,P=i.count;L<P;++L)l[L]&&T(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,c=new X,o=new X,l=new X,u=new X,d=new X;if(e)for(let h=0,f=e.count;h<f;h+=3){let x=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),c.fromBufferAttribute(i,x),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),c.add(u),o.add(u),l.add(u),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,d=c.normalized,h=new l.constructor(o.length*u),f=0,x=0;for(let _=0,m=o.length;_<m;_++){c.isInterleavedBufferAttribute?f=o[_]*c.data.stride+c.offset:f=o[_]*u;for(let p=0;p<u;p++)h[x++]=l[f++]}return new kt(h,u,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,i);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);o.push(f)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let l=i[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kl=new X,$f=new X,Zf=new ct,jn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Kl.subVectors(i,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zf.getNormalMatrix(e),s=this.coplanarPoint(Kl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jf=0,Hi=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=na(),this.name="",this.type="Material",this.blending=rr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=fc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new St().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new X,jl=new X,Sa=new X,Ea=new X,er=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jl.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),c=Ea.dot(this.direction),o=-Ea.dot(Sa),l=Ea.lengthSq(),u=Math.abs(1-a*a),d,h,f,x;if(u>0)if(d=a*o-c,h=a*c-o,x=r*u,d>=0)if(h>=-x)if(h<=x){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*c)+h*(a*d+h+2*o)+l}else h=r,d=Math.max(0,-(a*h+c)),f=-d*d+h*(h+2*o)+l;else h=-r,d=Math.max(0,-(a*h+c)),f=-d*d+h*(h+2*o)+l;else h<=-x?(d=Math.max(0,-(-a*r+c)),h=d>0?-r:Math.min(Math.max(-r,-o),r),f=-d*d+h*(h+2*o)+l):h<=x?(d=0,h=Math.min(Math.max(-r,-o),r),f=h*(h+2*o)+l):(d=Math.max(0,-(a*r+c)),h=d>0?r:Math.min(Math.max(-r,-o),r),f=-d*d+h*(h+2*o)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+c)),f=-d*d+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jl).addScaledVector(Sa,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=i-a,o=i+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(c=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),i>o||c>s)||((c>i||i!==i)&&(i=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,x=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=i.x-a.x,M=i.y-a.y,w=i.z-a.z,y=Math.abs(o),E=Math.abs(l),b=Math.abs(u),g,T,L,P,U,G,O,F,V,j,z,C;if(y>=E&&y>=b?(L=o,G=d,V=x,C=p,o>=0?(g=l,T=u,P=h,U=f,O=_,F=m,j=M,z=w):(g=u,T=l,P=f,U=h,O=m,F=_,j=w,z=M)):E>=b?(L=l,G=h,V=_,C=M,l>=0?(g=u,T=o,P=f,U=d,O=m,F=x,j=w,z=p):(g=o,T=u,P=d,U=f,O=x,F=m,j=p,z=w)):(L=u,G=f,V=m,C=w,u>=0?(g=o,T=l,P=d,U=h,O=x,F=_,j=p,z=M):(g=l,T=o,P=h,U=d,O=_,F=x,j=M,z=p)),L===0)return null;let D=g/L,H=T/L,se=1/L,J=P-D*G,xe=U-H*G,Z=O-D*V,te=F-H*V,ue=j-D*C,Me=z-H*C,he=ue*te-Me*Z,ie=J*Me-xe*ue,pe=Z*xe-te*J;if(s){if(he<0||ie<0||pe<0)return null}else if((he<0||ie<0||pe<0)&&(he>0||ie>0||pe>0))return null;let de=he+ie+pe;if(de===0)return null;let We=se*(he*G+ie*V+pe*C);return(de>0?We<0:We>0)?null:this.at(We/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},io=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fu=new Et,ds=new er,Ta=new xs,Ou=new X,wa=new X,Aa=new X,Ra=new X,Bu=new X,zu=new X,ku=new X,Ca=new gt,Pa=new gt,Ia=new gt,Ql=new Pt,La=new Pt,Vu=new X,Da=new X,Wt=class extends Qn{constructor(e=new sn,t=new io){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){La.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=o[l];d!==0&&(Ql.fromBufferAttribute(a[l],t),c?La.addScaledVector(Ql,d):La.addScaledVector(Ql.sub(i),d))}i.add(La)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Ta.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ta,Ou)===null||ds.origin.distanceToSquared(Ou)>(e.far-e.near)**2))&&(Fu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Fu),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let m=h[x],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,E=w;y<E;y+=3){let b=c.getX(y),g=c.getX(y+1),T=c.getX(y+2);s=Na(this,p,e,i,l,u,d,b,g,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let M=c.getX(m),w=c.getX(m+1),y=c.getX(m+2);s=Na(this,a,e,i,l,u,d,M,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let m=h[x],p=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,E=w;y<E;y+=3){let b=y,g=y+1,T=y+2;s=Na(this,p,e,i,l,u,d,b,g,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let M=m,w=m+1,y=m+2;s=Na(this,a,e,i,l,u,d,M,w,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Kf(n,e,t,i,s,r,a,c){let o;if(e.side===cn?o=i.intersectTriangle(a,r,s,!0,c):o=i.intersectTriangle(s,r,a,e.side===di,c),o===null)return null;Da.copy(c),Da.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Da);return l<t.near||l>t.far?null:{distance:l,point:Da.clone(),object:n}}function Na(n,e,t,i,s,r,a,c,o,l){n.getVertexAttribute("position",c,wa),n.getVertexAttribute("position",o,Aa),n.getVertexAttribute("position",l,Ra);let u=Kf(n,e,t,i,wa,Aa,Ra,Vu);if(u){let d=new X;Nr.getBarycoord(Vu,wa,Aa,Ra,d),s&&(n.getVertexAttribute("uv",c,Ca),n.getVertexAttribute("uv",o,Pa),n.getVertexAttribute("uv",l,Ia),u.uv=new gt().addScaledVector(Ca,d.x).addScaledVector(Pa,d.y).addScaledVector(Ia,d.z)),r&&(n.getVertexAttribute("uv1",c,Ca),n.getVertexAttribute("uv1",o,Pa),n.getVertexAttribute("uv1",l,Ia),u.uv1=new gt().addScaledVector(Ca,d.x).addScaledVector(Pa,d.y).addScaledVector(Ia,d.z)),a&&(n.getVertexAttribute("normal",c,Bu),n.getVertexAttribute("normal",o,zu),n.getVertexAttribute("normal",l,ku),u.normal=new X().addScaledVector(Bu,d.x).addScaledVector(zu,d.y).addScaledVector(ku,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:o,c:l,normal:new X,materialIndex:0};Nr.getNormal(wa,Aa,Ra,h.normal),u.face=h,u.barycoord=d}return u}var hi=class extends jt{constructor(e=null,t=1,i=1,s,r,a,c,o,l=Vt,u=Vt,d,h){super(null,a,c,o,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class extends kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var fs=new xs,jf=new gt(.5,.5),Ua=new X,vs=class{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],x=r[8],_=r[9],m=r[10],p=r[11],M=r[12],w=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-a,f-u,p-x,E-M).normalize(),s[1].setComponents(l+a,f+u,p+x,E+M).normalize(),s[2].setComponents(l+c,f+d,p+_,E+w).normalize(),s[3].setComponents(l-c,f-d,p-_,E-w).normalize(),i)s[4].setComponents(o,h,m,y).normalize(),s[5].setComponents(l-o,f-h,p-m,E-y).normalize();else if(s[4].setComponents(l-o,f-h,p-m,E-y).normalize(),t===On)s[5].setComponents(l+o,f+h,p+m,E+y).normalize();else if(t===Lr)s[5].setComponents(o,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=jf.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ua.x=s.normal.x>0?e.max.x:e.min.x,Ua.y=s.normal.y>0?e.max.y:e.min.y,Ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new Et,so=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vs),i[s].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ro=class extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new X,oo=new X,Gu=new Et,Cr=new er,Fa=new xs,ec=new X,Wu=new X,lo=class extends Qn{constructor(e=new sn,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new on(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,e.ray.intersectsSphere(Fa)===!1)return;Gu.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Gu);let c=r/s.getMaxScaleOnAxis(),o=c*c,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=f,m=x-1;_<m;_+=l){let p=u.getX(_),M=u.getX(_+1),w=Oa(this,e,Cr,o,p,M,_);w&&t.push(w)}if(this.isLineLoop){let _=u.getX(x-1),m=u.getX(f),p=Oa(this,e,Cr,o,_,m,x-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let _=f,m=x-1;_<m;_+=l){let p=Oa(this,e,Cr,o,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Oa(this,e,Cr,o,x-1,f,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Oa(n,e,t,i,s,r,a){let c=n.geometry.attributes.position;if(ao.fromBufferAttribute(c,s),oo.fromBufferAttribute(c,r),t.distanceSqToSegment(ao,oo,ec,Wu)>i)return;ec.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ec);if(!(l<e.near||l>e.far))return{distance:l,point:Wu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var qu=new X,Xu=new X,Or=class extends lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)qu.fromBufferAttribute(t,s),Xu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+qu.distanceTo(Xu);e.setAttribute("lineDistance",new on(i,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Br=class extends jt{constructor(e=[],t=Ii,i,s,r,a,c,o,l,u){super(e,t,i,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends jt{constructor(e,t,i,s,r,a,c,o,l){super(e,t,i,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends jt{constructor(e,t,i=Sn,s,r,a,c=Vt,o=Vt,l,u=li,d=1){if(u!==li&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,c,o,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends kn{constructor(e,t=Sn,i=Ii,s,r,a=Vt,c=Vt,o,l=li){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,c,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tr=class n extends sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],d=[],h=0,f=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new on(l,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(d,2));function x(_,m,p,M,w,y,E,b,g,T,L){let P=y/g,U=E/T,G=y/2,O=E/2,F=b/2,V=g+1,j=T+1,z=0,C=0,D=new X;for(let H=0;H<j;H++){let se=H*U-O;for(let J=0;J<V;J++){let xe=J*P-G;D[_]=xe*M,D[m]=se*w,D[p]=F,l.push(D.x,D.y,D.z),D[_]=0,D[m]=0,D[p]=b>0?1:-1,u.push(D.x,D.y,D.z),d.push(J/g),d.push(1-H/T),z+=1}}for(let H=0;H<T;H++)for(let se=0;se<g;se++){let J=h+se+V*H,xe=h+se+V*(H+1),Z=h+(se+1)+V*(H+1),te=h+(se+1)+V*H;o.push(J,xe,te),o.push(xe,Z,te),C+=6}c.addGroup(f,C,L),f+=C,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ci=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(i),o=Math.floor(s),l=c+1,u=o+1,d=e/c,h=t/o,f=[],x=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let w=0;w<l;w++){let y=w*d-r;x.push(y,-M,0),_.push(0,0,1),m.push(w/c),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let M=0;M<c;M++){let w=M+l*p,y=M+l*(p+1),E=M+1+l*(p+1),b=M+1+l*p;f.push(w,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new on(x,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hr=class n extends sn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+c,Math.PI),l=0,u=[],d=new X,h=new X,f=[],x=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],w=p/i,y=a+w*c,E=e*Math.cos(y),b=Math.sqrt(e*e-E*E),g=0;p===0&&a===0?g=.5/t:p===i&&o===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let L=T/t,P=s+L*r;d.x=-b*Math.cos(P),d.y=E,d.z=b*Math.sin(P),x.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(L+g,1-w),M.push(l++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let w=u[p][M+1],y=u[p][M],E=u[p+1][M],b=u[p+1][M+1];(p!==0||a>0)&&f.push(w,y,b),(p!==i-1||o<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new on(x,3)),this.setAttribute("normal",new on(_,3)),this.setAttribute("uv",new on(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ss(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Yu(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Yu(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Ss(n[t]);for(let s in i)e[s]=i[s]}return e}function Yu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Bh={clone:Ss,merge:pn},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},co=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uo=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(i=2,r=c);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;e<t[c]?a=c:i=c+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case ic:r=e,c=2*t-i;break;case sc:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ic:a=e,o=2*i-t;break;case sc:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),_=x*x,m=_*x,p=-h*m+2*h*_-h*x,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*x+1,w=(-1-f)*m+(1.5+f)*_+.5*x,y=f*m-f*_;for(let E=0;E!==c;++E)r[E]=p*a[u+E]+M*a[l+E]+w*a[o+E]+y*a[d+E];return r}},po=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==c;++h)r[h]=a[l+h]*d+a[o+h]*u;return r}},mo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends Gi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-t)/(s-t),_=1-x;for(let m=0;m!==c;++m)r[m]=a[l+m]*_+a[o+m]*x;return r}let h=c*2,f=e-1;for(let x=0;x!==c;++x){let _=a[l+x],m=a[o+x],p=f*h+x*2,M=d[p],w=d[p+1],y=e*h+x*2,E=u[y],b=u[y+1],g=ip(i,t,M,E,s);r[x]=zh(g,_,w,b,m)}return r}};function zh(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function np(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ip(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let c=zh(r,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let o=np(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ba(e.settings)&&(i.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ba(this.settings)&&($u(this.settings.inTangents,e),$u(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ba(this.settings)&&(Zu(this.settings.inTangents,e),Zu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=i[c];if(typeof o=="number"&&isNaN(o)){st("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){st("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&Pf(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let d=c*i,h=d-i,f=d+i;for(let x=0;x!==i;++x){let _=t[d+x];if(_!==t[h+x]||_!==t[f+x]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let d=c*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let c=r*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $u(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Zu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ja;var Wi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Pr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};xo.prototype.ValueTypeName="color";var vo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};vo.prototype.ValueTypeName="number";var _o=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(i-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)Bn.slerpFlat(r,0,a,l-c,a,l,o);return r}},Gr=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Dn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Pr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};yo.prototype.ValueTypeName="vector";var Mo=class{constructor(e,t,i){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kh=new Mo,bo=class{constructor(e){this.manager=e!==void 0?e:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=new X,ka=new Bn,ri=new X,_s=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,ka,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(za,ka,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new X,Ju=new gt,Ku=new gt,an=class extends _s{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Ku),t.subVectors(Ku,Ju)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/l,s*=a.width/o,i*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nr=class extends _s{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Pi=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qs=-90,Xs=1,ir=class extends Qn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(qs,Xs,e,t);s.layers=this.layers,this.add(s);let r=new an(qs,Xs,e,t);r.layers=this.layers,this.add(r);let a=new an(qs,Xs,e,t);a.layers=this.layers,this.add(a);let c=new an(qs,Xs,e,t);c.layers=this.layers,this.add(c);let o=new an(qs,Xs,e,t);o.layers=this.layers,this.add(o);let l=new an(qs,Xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},So=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",sp=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",rp="[^"+Uc.replace("\\.","")+"]",ap=/((?:WC+[\/:])*)/.source.replace("WC",Fc),op=/(WCOD+)?/.source.replace("WCOD",rp),lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),up=new RegExp("^"+ap+op+lp+cp+"$"),hp=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],rc=class{constructor(e,t,i){let s=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sp,"")}static parseTrackName(e){let t=up.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=i(c.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(i)||Va.includes(t.objectIndex)||Va.includes(s)||Va.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=rc;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var ju=new Et,Wr=class{constructor(e,t,i=0,s=1/0){this.ray=new er(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(e,t=!0,i=[]){return ac(e,this,i,t),i.sort(Qu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ac(e[s],this,i,t);return i.sort(Qu),i}};function Qu(n,e){return n.distance-e.distance}function ac(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,c=r.length;a<c;a++)ac(r[a],e,t,!0)}}var oc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var wi=dp();function dp(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(i[o]=1024>>-l-14,i[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(i[o]=l+15<<10,i[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function fp(n){Math.abs(n)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),n=yt(n,-65504,65504),wi.floatView[0]=n;let e=wi.uint32View[0],t=e>>23&511;return wi.baseTable[t]+((e&8388607)>>wi.shiftTable[t])}function pp(n){let e=n>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[e]+(n&1023)]+wi.exponentTable[e],wi.floatView[0]}var qr=class{static toHalfFloat(e){return fp(e)}static fromHalfFloat(e){return pp(e)}};function Oc(n,e,t,i){let s=mp(i);switch(t){case Ac:return n*e;case or:return n*e/s.components*s.byteLength;case Ro:return n*e/s.components*s.byteLength;case Yi:return n*e*2/s.components*s.byteLength;case Co:return n*e*2/s.components*s.byteLength;case Rc:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case lr:return n*e*4/s.components*s.byteLength;case Jr:case Kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jr:case Qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Io:case Do:return Math.max(n,16)*Math.max(e,8)/4;case Po:case Lo:return Math.max(n,8)*Math.max(e,8)/2;case No:case Uo:case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case ea:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ta:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mp(n){switch(n){case Nn:case Ec:return{byteLength:1,components:1};case ar:case Zr:case fn:return{byteLength:2,components:1};case wo:case Ao:return{byteLength:2,components:4};case Sn:case To:case Hn:return{byteLength:4,components:1};case Tc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function xp(n){let e=new WeakMap;function t(o,l){let u=o.array,d=o.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,d),o.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,u){let d=l.array,h=l.updateRanges;if(n.bindBuffer(u,o),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let x=1;x<h.length;x++){let _=h[f],m=h[x];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let x=0,_=h.length;x<_;x++){let m=h[x];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n0=`float getShadowMask() {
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
}`,i0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s0=`#ifdef USE_SKINNING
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
#endif`,r0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,o0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform float backgroundBlurriness;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,O0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,G0=`#define TOON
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
}`,W0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,Z0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:vp,alphahash_pars_fragment:_p,alphamap_fragment:yp,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:wp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:qp,emissivemap_pars_fragment:Xp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:Zp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Kp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:um,lights_toon_pars_fragment:hm,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:wm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:qm,packing:Xm,premultiplied_alpha_fragment:Ym,project_vertex:$m,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:e0,shadowmap_vertex:t0,shadowmask_pars_fragment:n0,skinbase_vertex:i0,skinning_pars_vertex:s0,skinning_vertex:r0,skinnormal_vertex:a0,specularmap_fragment:o0,specularmap_pars_fragment:l0,tonemapping_fragment:c0,tonemapping_pars_fragment:u0,transmission_fragment:h0,transmission_pars_fragment:d0,uv_pars_fragment:f0,uv_pars_vertex:p0,uv_vertex:m0,worldpos_vertex:g0,background_vert:x0,background_frag:v0,backgroundCube_vert:_0,backgroundCube_frag:y0,cube_vert:M0,cube_frag:b0,depth_vert:S0,depth_frag:E0,distance_vert:T0,distance_frag:w0,equirect_vert:A0,equirect_frag:R0,linedashed_vert:C0,linedashed_frag:P0,meshbasic_vert:I0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:N0,meshmatcap_vert:U0,meshmatcap_frag:F0,meshnormal_vert:O0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:k0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:G0,meshtoon_frag:W0,points_vert:q0,points_frag:X0,shadow_vert:Y0,shadow_frag:$0,sprite_vert:Z0,sprite_frag:J0},ra=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tr(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:ys});r.uniforms.tEquirect.value=t;let a=new Wt(s,r),c=t.minFilter;return t.minFilter===gn&&(t.minFilter=Gt),new ir(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Wt(new tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ii||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(n,e,t){return new ra(n,{minFilter:gn,generateMipmaps:e,type:fn,colorSpace:ps,depthBuffer:t})}function hr(n,e,t){return new ln({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:cn,blending:ys,depthTest:!1,depthWrite:!1})}function Vh(n){return hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(n){return hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K0=256,Gh=256,j0=512,kc=class{constructor(e){this._cubeMapGenerator=new cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(al(6/r),16),K0),c=Math.min(2*a,Gh),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ul(a,!1,!1),i.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Q0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/c),h.sourceSize.value=c,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ii||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(s),Gh),j0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Q0(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ne={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},mi={basic:{uniforms:pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:pn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:pn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:pn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new St(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:pn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:pn([Ne.points,Ne.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:pn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:pn([Ne.common,Ne.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:pn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:pn([Ne.sprite,Ne.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:pn([Ne.common,Ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:pn([Ne.lights,Ne.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};mi.physical={uniforms:pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var ol={r:0,b:0,g:0},eg=new Et,cd=new ct;cd.set(-1,0,0,0,1,0,0,0,1);function tg(n,e,t,i,s,r){let a=new St(0),c=s===!0?0:1,o,l,u=null,d=0,h=null,f=new WeakMap,x=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Ii||g===Xi||g===Yr||g===$r)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,g=f.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(E,g));let T=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==T){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new kc(n)),g.renderTarget=x.fromTexture(b,T,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function p(E){let b=!1,g=_(E);g===null?w(a,c):g&&g.isColor&&(w(g,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,b){let g=_(b);g&&g.isCubeTexture?(l===void 0&&(l=new Wt(new tr(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ss(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cd),l.material.toneMapped=Mt.getTransfer(g.colorSpace)!==At,(u!==g||d!==g.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new Wt(new Ci(2,2),new ln({name:"BackgroundMaterial",uniforms:Ss(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=Mt.getTransfer(g.colorSpace)!==At,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,u=g,d=g.version,h=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function w(E,b){E.getRGB(ol,Nc(n)),t.buffers.color.setClear(ol.r,ol.g,ol.b,b,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),c=b,w(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,w(a,c)},render:p,addToRenderList:M,dispose:y}}function ng(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function c(U,G,O,F,V){let j=!1,z=d(U,F,O,G);r!==z&&(r=z,l(r.object)),j=f(U,F,O,V),j&&x(U,F,O,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(U,G,O,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function o(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,G,O,F){let V=F.wireframe===!0,j=i[G.id];j===void 0&&(j={},i[G.id]=j);let z=U.isInstancedMesh===!0?U.id:0,C=j[z];C===void 0&&(C={},j[z]=C);let D=C[O.id];D===void 0&&(D={},C[O.id]=D);let H=D[V];return H===void 0&&(H=h(o()),D[V]=H),H}function h(U){let G=[],O=[],F=[];for(let V=0;V<t;V++)G[V]=0,O[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:F,object:U,attributes:{},index:null}}function f(U,G,O,F){let V=r.attributes,j=G.attributes,z=0,C=O.getAttributes();for(let D in C)if(C[D].location>=0){let se=V[D],J=j[D];if(J===void 0&&(D==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),D==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),se===void 0||se.attribute!==J||J&&se.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function x(U,G,O,F){let V={},j=G.attributes,z=0,C=O.getAttributes();for(let D in C)if(C[D].location>=0){let se=j[D];se===void 0&&(D==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),D==="instanceColor"&&U.instanceColor&&(se=U.instanceColor));let J={};J.attribute=se,se&&se.data&&(J.data=se.data),V[D]=J,z++}r.attributes=V,r.attributesNum=z,r.index=F}function _(){let U=r.newAttributes;for(let G=0,O=U.length;G<O;G++)U[G]=0}function m(U){p(U,0)}function p(U,G){let O=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;O[U]=1,F[U]===0&&(n.enableVertexAttribArray(U),F[U]=1),V[U]!==G&&(n.vertexAttribDivisor(U,G),V[U]=G)}function M(){let U=r.newAttributes,G=r.enabledAttributes;for(let O=0,F=G.length;O<F;O++)G[O]!==U[O]&&(n.disableVertexAttribArray(O),G[O]=0)}function w(U,G,O,F,V,j,z){z===!0?n.vertexAttribIPointer(U,G,O,V,j):n.vertexAttribPointer(U,G,O,F,V,j)}function y(U,G,O,F){_();let V=F.attributes,j=O.getAttributes(),z=G.defaultAttributeValues;for(let C in j){let D=j[C];if(D.location>=0){let H=V[C];if(H===void 0&&(C==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),C==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),H!==void 0){let se=H.normalized,J=H.itemSize,xe=e.get(H);if(xe===void 0)continue;let Z=xe.buffer,te=xe.type,ue=xe.bytesPerElement,Me=te===n.INT||te===n.UNSIGNED_INT||H.gpuType===To;if(H.isInterleavedBufferAttribute){let he=H.data,ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,pe=H.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let de=0;de<D.locationSize;de++)p(D.location+de,he.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let de=0;de<D.locationSize;de++)m(D.location+de);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let de=0;de<D.locationSize;de++)w(D.location+de,J/D.locationSize,te,se,ie*ue,(pe+J/D.locationSize*de)*ue,Me)}else{if(H.isInstancedBufferAttribute){for(let he=0;he<D.locationSize;he++)p(D.location+he,H.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let he=0;he<D.locationSize;he++)m(D.location+he);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let he=0;he<D.locationSize;he++)w(D.location+he,J/D.locationSize,te,se,J*ue,J/D.locationSize*he*ue,Me)}}else if(z!==void 0){let se=z[C];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(D.location,se);break;case 3:n.vertexAttrib3fv(D.location,se);break;case 4:n.vertexAttrib4fv(D.location,se);break;default:n.vertexAttrib1fv(D.location,se)}}}}M()}function E(){L();for(let U in i){let G=i[U];for(let O in G){let F=G[O];for(let V in F){let j=F[V];for(let z in j)u(j[z].object),delete j[z];delete F[V]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let G=i[U.id];for(let O in G){let F=G[O];for(let V in F){let j=F[V];for(let z in j)u(j[z].object),delete j[z];delete F[V]}}delete i[U.id]}function g(U){for(let G in i){let O=i[G];for(let F in O){let V=O[F];if(V[U.id]===void 0)continue;let j=V[U.id];for(let z in j)u(j[z].object),delete j[z];delete V[U.id]}}}function T(U){for(let G in i){let O=i[G],F=U.isInstancedMesh===!0?U.id:0,V=O[F];if(V!==void 0){for(let j in V){let z=V[j];for(let C in z)u(z[C].object),delete z[C];delete V[j]}delete O[F],Object.keys(O).length===0&&delete i[G]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:L,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ig(n,e,t){let i;function s(o){i=o}function r(o,l){n.drawArrays(i,o,l),t.update(l,i,1)}function a(o,l,u){u!==0&&(n.drawArraysInstanced(i,o,l,u),t.update(l,i,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function sg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Un&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(g){let T=g===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==Hn&&!T&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:b}}function rg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new jn,c=new ct,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let M=r?0:i,w=M*4,y=p.clippingState||null;o.value=y,y=u(x,h,w,f);for(let E=0;E!==w;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,x){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=o.value,x!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;c.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=f;w!==_;++w,y+=4)a.copy(d[w]).applyMatrix4(M,c),a.normal.toArray(m,y),m[y+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Wh=256,ag=3,og=20,ud=256,hd=16,lg=3,cg=new X,ug=new St,hl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:c=cg}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,h=o.autoClearColor,f=o.autoClearDepth,x=o.autoClearStencil,_=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(e.background=o.getClearColor(ug));let m=new ir(i,s,u);return m.position.copy(c),m.update(o,e),o.autoClear=d,o.autoClearColor=h,o.autoClearDepth=f,o.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wh,al(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===Xi?this._setSize(e.image.length===0?Wh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ul(e,!1,!1),i=Math.log2(e)-ag;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hg(),this._integrationMaterial=dg());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hd);for(let a=0;a<=i;a++){let c=n.lodToRoughness(a,i);if(a>i-lg)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(ud*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function hg(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function dg(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function fg(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${og}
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
	`)}function pg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Yr||f===$r)if(e.has(h)){let x=e.get(h).texture;return c(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let _=new ra(x.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),c(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,x=f===Yr||f===$r,_=f===Ii||f===Xi;if(x||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new hl(n)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return x&&M&&M.height>0||_&&M&&o(M)?(i===null&&(i=new hl(n)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function c(h,f){return f===Yr?h.mapping=Ii:f===$r&&(h.mapping=Xi),h}function o(h){let f=0,x=6;for(let _=0;_<x;_++)h[_]!==void 0&&f++;return f===x}function l(h){let f=h.target;f.removeEventListener("dispose",l);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function mg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&oi("WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",c),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(x){let _=x.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(x){let _=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,w=m.count>=65535?Fr:Ur,y=new w(Math.ceil(M/3)*6,1),E=y.array;if(_!==null){let g=_.array;p=_.version;for(let T=0,L=0;T<M;T+=3){let P=g[T+0],U=g[T+1],G=g[T+2];E[L++]=P,E[L++]=U,E[L++]=U,E[L++]=G,E[L++]=G,E[L++]=P}}else{p=m.version;for(let g=0,T=0;g<M;g+=3){let L=g+0,P=g+1,U=g+2;E[T++]=L,E[T++]=P,E[T++]=P,E[T++]=U,E[T++]=U,E[T++]=L}}y.version=p;let b=r.get(x);b&&e.remove(b),r.set(x,y)}function h(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in s){let _=s[x].deref();_!==void 0&&o(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function xg(n,e,t){let i;function s(d){i=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function l(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function vg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,c){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=c*(r/3);break;case n.LINES:t.lines+=c*(r/2);break;case n.LINE_STRIP:t.lines+=c*(r-1);break;case n.LINE_LOOP:t.lines+=c*r;break;case n.POINTS:t.points+=c*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _g(n,e,t){let i=new WeakMap,s=new Pt;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(c);if(h===void 0||h.count!==d){let L=function(){g.dispose(),i.delete(c),c.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let f=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],p=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let y=c.attributes.position.count*w,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*E*4*d),g=new ms(b,y,E,d);g.type=Hn,g.needsUpdate=!0;let T=w*4;for(let P=0;P<d;P++){let U=m[P],G=p[P],O=M[P],F=y*E*4*P;for(let V=0;V<U.count;V++){let j=V*T;f===!0&&(s.fromBufferAttribute(U,V),b[F+j+0]=s.x,b[F+j+1]=s.y,b[F+j+2]=s.z,b[F+j+3]=0),x===!0&&(s.fromBufferAttribute(G,V),b[F+j+4]=s.x,b[F+j+5]=s.y,b[F+j+6]=s.z,b[F+j+7]=0),_===!0&&(s.fromBufferAttribute(O,V),b[F+j+8]=s.x,b[F+j+9]=s.y,b[F+j+10]=s.z,b[F+j+11]=O.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new gt(y,E)},i.set(c,h),c.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let x=c.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",x),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function yg(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var Mg={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[vc]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function bg(n,e,t,i,s,r){let a=new Jt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new sn;u.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new on([0,2,0,0,2,0],2));let d=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Wt(u,d),f=new nr(-1,1,1,-1,0,1),x=null,_=null,m=!1,p,M=null,w=[],y=!1,E=performance.now();this.setSize=function(b,g){a.setSize(b,g),c!==null&&c.setSize(b,g),o!==null&&o.setSize(b,g);for(let T=0;T<w.length;T++){let L=w[T];L.setSize&&L.setSize(b,g)}},this.setEffects=function(b){w=b,y=w.length>0&&w[0].isRenderPass===!0;let g=a.width,T=a.height;w.length>0&&c===null&&(c=new Jt(g,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}),o=new Jt(g,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(P=>P.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new kn(g,T),r===!0&&(l.format=fi,l.type=bs)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let P=0;P<w.length;P++){let U=w[P];U.setSize&&U.setSize(g,T),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,g){if(m||b.toneMapping===Vn&&w.length===0)return!1;if(M=g,g!==null){let T=g.width,L=g.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return y===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Vn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=p,m=!0;let g=performance.now(),T=(g-E)/1e3;E=g;let L=a,P=c;for(let U=0;U<w.length;U++){let G=w[U];G.enabled!==!1&&(G.render(b,P,L,T),G.needsSwap!==!1&&(L=P,P=P===c?o:c))}if(x!==b.outputColorSpace||_!==b.toneMapping){x=b.outputColorSpace,_=b.toneMapping,d.defines={},Mt.getTransfer(x)===At&&(d.defines.SRGB_TRANSFER="");let U=Mg[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var dd=new jt,fd=new kn(1,1),pd=new kr(1),md=new ms,gd=new no,xd=new Br,qh=[],Xh=[],Yh=new Float32Array(16),$h=new Float32Array(9),Zh=new Float32Array(4);function dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),e!==0){i.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,n[a].toArray(r,c)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fl(n,e){let t=Xh[e];t===void 0&&(t=new Int32Array(e),Xh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Zh.set(i),n.uniformMatrix2fv(this.addr,!1,Zh),en(t,i)}}function Rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;$h.set(i),n.uniformMatrix3fv(this.addr,!1,$h),en(t,i)}}function Cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),en(t,i)}}function Pg(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function pl(n){return n.version===0&&(n.compareFunction=Ic,n.needsUpdate=!0),n}function Bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pl(fd):r=dd,t.setTexture2D(e||r,s)}function zg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gd,s)}function kg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pl(pd):r=xd,t.setTextureCube(e||r,s)}function Vg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||md,s)}function Hg(n){switch(n){case 5126:return Sg;case 35664:return Eg;case 35665:return Tg;case 35666:return wg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Gg(n,e){n.uniform1fv(this.addr,e)}function Wg(n,e){let t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function qg(n,e){let t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Xg(n,e){let t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function Yg(n,e){let t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $g(n,e){let t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zg(n,e){let t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jg(n,e){n.uniform1iv(this.addr,e)}function Kg(n,e){n.uniform2iv(this.addr,e)}function jg(n,e){n.uniform3iv(this.addr,e)}function Qg(n,e){n.uniform4iv(this.addr,e)}function ex(n,e){n.uniform1uiv(this.addr,e)}function tx(n,e){n.uniform2uiv(this.addr,e)}function nx(n,e){n.uniform3uiv(this.addr,e)}function ix(n,e){n.uniform4uiv(this.addr,e)}function sx(n,e,t){let i=this.cache,s=e.length,r=fl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=pl(fd):a=dd;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function rx(n,e,t){let i=this.cache,s=e.length,r=fl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gd,r[a])}function ax(n,e,t){let i=this.cache,s=e.length,r=fl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pl(pd):a=xd;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function ox(n,e,t){let i=this.cache,s=e.length,r=fl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||md,r[a])}function lx(n){switch(n){case 5126:return Gg;case 35664:return Wg;case 35665:return qg;case 35666:return Xg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return ex;case 36294:return tx;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var Vc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}},Hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lx(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function Jh(n,e){n.seq.push(e),n.map[e.id]=e}function cx(n,e,t){let i=n.name,s=i.length;for(Bc.lastIndex=0;;){let r=Bc.exec(i),a=Bc.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){Jh(t,l===void 0?new Vc(c,n,e):new Hc(c,n,e));break}else{let d=t.map[c];d===void 0&&(d=new Gc(c),Jh(t,d)),t=d}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);cx(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=i[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Kh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ux=37297,hx=0;function dx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;i.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return i.join(`
`)}var jh=new ct;function fx(n){Mt._getMatrix(jh,Mt.workingColorSpace,n);let e=`mat3( ${jh.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case Ir:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(e),c)}else return r}function px(n,e){let t=fx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[vc]:"ACESFilmic",[yc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function gx(n,e){let t=mx[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new X;function xx(){Mt.getLuminanceCoefficients(ll);let n=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function _x(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,c=1;r.type===n.FLOAT_MAT2&&(c=2),r.type===n.FLOAT_MAT3&&(c=3),r.type===n.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:c}}return t}function sa(n){return n!==""}function ed(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function td(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(n){return n.replace(Mx,bx)}function bx(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wc(t)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(n){return n.replace(Sx,Ex)}function Ex(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Tx={[Xr]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function wx(n){return Tx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[Xi]:"ENVMAP_MODE_REFRACTION"};function Rx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ax[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cx={[pc]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function Px(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ix(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=wx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rx(t),d=Px(t),h=vx(t),f=_x(r),x=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),m.length>0&&(m+=`
`)):(_=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?mt.tonemapping_pars_fragment:"",t.toneMapping!==Vn?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,px("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=Wc(a),a=ed(a,t),a=td(a,t),c=Wc(c),c=ed(c,t),c=td(c,t),a=nd(a),c=nd(c),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===$i?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$i?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+_+a,w=p+m+c,y=Kh(s,s.VERTEX_SHADER,M),E=Kh(s,s.FRAGMENT_SHADER,w);s.attachShader(x,y),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(P){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(E)||"",F=U.trim(),V=G.trim(),j=O.trim(),z=!0,C=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,E);else{let D=Qh(s,y,"vertex"),H=Qh(s,E,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+D+`
`+H)}else F!==""?it("WebGLProgram: Program Info Log:",F):(V===""||j==="")&&(C=!1);C&&(P.diagnostics={runnable:z,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:j,prefix:m}})}s.deleteShader(y),s.deleteShader(E),g=new ur(s,x),T=yx(s,x)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,ux)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}var Lx=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xc(e),t.set(e,i)),i}},Xc=class{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}};function Dx(n){return n===Yi||n===ea||n===ta}function Nx(n,e,t,i,s,r){let a=new js,c=new qc,o=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return o.add(g),g===0?"uv":`uv${g}`}function x(g,T,L,P,U,G){let O=P.fog,F=U.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||V,j),C=h[g.type],D=i.precision;g.precision!==null&&(D=i.getMaxPrecision(g.precision),D!==g.precision&&it("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,se=H!==void 0?H.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let xe,Z,te,ue;if(C){let Ie=mi[C];xe=Ie.vertexShader,Z=Ie.fragmentShader}else{xe=g.vertexShader,Z=g.fragmentShader;let Ie=c.getVertexShaderStage(g),ft=c.getFragmentShaderStage(g);c.update(g,Ie,ft),te=Ie.id,ue=ft.id}let Me=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),ie=U.isInstancedMesh===!0,pe=U.isBatchedMesh===!0,de=!!g.map,We=!!g.matcap,qe=!!z,Oe=qe&&z.isPMREMTexture===!0,Ke=!!g.aoMap,Qe=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,rt=!!g.normalMap,xt=!!g.displacementMap,Lt=!!g.emissiveMap,nn=!!g.metalnessMap,vt=!!g.roughnessMap,Rt=g.anisotropy>0,k=g.clearcoat>0,Mn=g.diffuseRoughness>0,Ot=g.dispersion>0,wt=g.retroreflectivity>0,Ee=g.iridescence>0,qt=g.sheen>0,Je=g.transmission>0,tt=Rt&&!!g.anisotropyMap,R=k&&!!g.clearcoatMap,S=k&&!!g.clearcoatNormalMap,$=k&&!!g.clearcoatRoughnessMap,me=Mn&&!!g.diffuseRoughnessMap,le=Ee&&!!g.iridescenceMap,_e=Ee&&!!g.iridescenceThicknessMap,Te=qt&&!!g.sheenColorMap,ne=qt&&!!g.sheenRoughnessMap,ae=!!g.specularMap,we=!!g.specularColorMap,Ge=!!g.specularIntensityMap,A=Je&&!!g.transmissionMap,re=Je&&!!g.thicknessMap,fe=!!g.gradientMap,be=!!g.alphaMap,Pe=g.alphaTest>0,Ce=!!g.alphaHash,nt=!!g.extensions,ge=Vn;g.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ge=n.toneMapping);let ht=Oe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ye={shaderID:C,shaderType:g.type,shaderName:g.name,vertexShader:xe,fragmentShader:Z,defines:g.defines,customVertexShaderID:te,customFragmentShaderID:ue,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:pe,batchingColor:pe&&U._colorsTexture!==null,instancing:ie,instancingColor:ie&&U.instanceColor!==null,instancingMorph:ie&&U.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:de,matcap:We,envMap:qe,envMapMode:qe&&z.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?ht.length-1:null,envMapSize:Oe?ht[0].width:null,aoMap:Ke,lightMap:Qe,bumpMap:Ft,normalMap:rt,displacementMap:xt,emissiveMap:Lt,normalMapObjectSpace:rt&&g.normalMapType===Th,normalMapTangentSpace:rt&&g.normalMapType===Cc,packedNormalMap:rt&&g.normalMapType===Cc&&Dx(g.normalMap.format),metalnessMap:nn,roughnessMap:vt,anisotropy:Rt,anisotropyMap:tt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:Mn,diffuseRoughnessMap:me,dispersion:Ot,retroreflection:wt,iridescence:Ee,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:qt,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:we,specularIntensityMap:Ge,transmission:Je,transmissionMap:A,thicknessMap:re,gradientMap:fe,opaque:g.transparent===!1&&g.blending===rr&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:Pe,alphaHash:Ce,combine:g.combine,mapUv:de&&f(g.map.channel),aoMapUv:Ke&&f(g.aoMap.channel),lightMapUv:Qe&&f(g.lightMap.channel),bumpMapUv:Ft&&f(g.bumpMap.channel),normalMapUv:rt&&f(g.normalMap.channel),displacementMapUv:xt&&f(g.displacementMap.channel),emissiveMapUv:Lt&&f(g.emissiveMap.channel),metalnessMapUv:nn&&f(g.metalnessMap.channel),roughnessMapUv:vt&&f(g.roughnessMap.channel),anisotropyMapUv:tt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(g.sheenRoughnessMap.channel),specularMapUv:ae&&f(g.specularMap.channel),specularColorMapUv:we&&f(g.specularColorMap.channel),specularIntensityMapUv:Ge&&f(g.specularIntensityMap.channel),transmissionMapUv:A&&f(g.transmissionMap.channel),thicknessMapUv:re&&f(g.thicknessMap.channel),alphaMapUv:be&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||Rt),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(de||be),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:J,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:de&&g.map.isVideoTexture===!0&&Mt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:Lt&&g.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===cn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:nt&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&g.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ye.vertexUv1s=o.has(1),Ye.vertexUv2s=o.has(2),Ye.vertexUv3s=o.has(3),o.clear(),Ye}function _(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)T.push(L),T.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(T,g),p(T,g)),T.push(g.customProgramCacheKey),T.join()}function m(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function p(g,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let T=h[g.type],L;if(T){let P=mi[T];L=Bh.clone(P.uniforms)}else L=g.uniforms;return L}function w(g,T){let L=u.get(T);return L!==void 0?++L.usedTimes:(L=new Ix(n,T,g,s),l.push(L),u.set(T,L)),L}function y(g){if(--g.usedTimes===0){let T=l.indexOf(g);l[T]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){c.remove(g)}function b(){c.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:b}}function Ux(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let c=n.get(a);return c===void 0&&(c={},n.set(a,c)),c}function i(a){n.delete(a)}function s(a,c,o){n.get(a)[c]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function c(h,f,x,_,m,p){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=x,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function o(h,f,x,_,m,p,M){M.reversedDepth===!0&&(m=-m);let w=c(h,f,x,_,m,p);x.transmission>0?i.push(w):x.transparent===!0?s.push(w):t.push(w)}function l(h,f,x,_,m,p){let M=c(h,f,x,_,m,p);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||Fx),i.length>1&&i.sort(f||sd),s.length>1&&s.sort(f||sd)}function d(){for(let h=e,f=n.length;h<f;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:u}}function Ox(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new rd,n.set(i,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new St};break;case"SpotLight":t={position:new X,direction:new X,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new St,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new St,groundColor:new St};break;case"RectAreaLight":t={color:new St,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var kx=0;function Vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hx(n){let e=new Bx,t=zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new Et,a=new Et;function c(l){let u=0,d=0,h=0,f=0,x=0,_=0,m=0,p=0,M=0,w=0,y=0,E=0,b=0,g=0,T=0,L=0;l.sort(Vx);for(let U=0,G=l.length;U<G;U++){let O=l[U],F=O.color,V=O.intensity,j=O.distance,z=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Yi?z=O.shadow.map.texture:z=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=F.r*V,d+=F.g*V,h+=F.b*V;else if(O.isSunLight){let C=e.get(O);if(C.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,H=t.get(O);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[x]=H,i.sunShadowMap[x]=z;let se=D.getViewportCount();for(let J=0;J<se;J++)i.sunShadowMatrix[_+J]=D.getMatrix(J),i.sunShadowCascade[_+J]=D._cascadeData[J];_+=se,x++}i.sun[f]=C,f++}else if(O.isDirectionalLight){let C=e.get(O);if(C.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,H=t.get(O);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=O.shadow.matrix,E++}i.directional[m]=C,m++}else if(O.isSpotLight){let C=e.get(O);C.position.setFromMatrixPosition(O.matrixWorld),C.color.copy(F).multiplyScalar(V),C.distance=j,C.coneCos=Math.cos(O.angle),C.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),C.decay=O.decay,i.spot[M]=C;let D=O.shadow;if(O.map&&(i.spotLightMap[T]=O.map,T++,D.updateMatrices(O),O.castShadow&&L++),i.spotLightMatrix[M]=D.matrix,O.castShadow){let H=t.get(O);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=z,g++}M++}else if(O.isRectAreaLight){let C=e.get(O);C.color.copy(F).multiplyScalar(V),C.halfWidth.set(O.width*.5,0,0),C.halfHeight.set(0,O.height*.5,0),i.rectArea[w]=C,w++}else if(O.isPointLight){let C=e.get(O);if(C.color.copy(O.color).multiplyScalar(O.intensity),C.distance=O.distance,C.decay=O.decay,O.castShadow){let D=O.shadow,H=t.get(O);H.shadowIntensity=D.intensity,H.shadowBias=D.bias,H.shadowNormalBias=D.normalBias,H.shadowRadius=D.radius,H.shadowMapSize=D.mapSize,H.shadowCameraNear=D.camera.near,H.shadowCameraFar=D.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=O.shadow.matrix,b++}i.point[p]=C,p++}else if(O.isHemisphereLight){let C=e.get(O);C.skyColor.copy(O.color).multiplyScalar(V),C.groundColor.copy(O.groundColor).multiplyScalar(V),i.hemi[y]=C,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==w||P.hemiLength!==y||P.numSunShadows!==x||P.numDirectionalShadows!==E||P.numPointShadows!==b||P.numSpotShadows!==g||P.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=w,i.point.length=p,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=w,P.hemiLength=y,P.numSunShadows=x,P.numDirectionalShadows=E,P.numPointShadows=b,P.numSpotShadows=g,P.numSpotMaps=T,i.version=kx++)}function o(l,u){let d=0,h=0,f=0,x=0,_=0,m=0,p=u.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let y=l[M];if(y.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(y.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),x++}else if(y.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:o,state:i}}function ad(n){let e=new Hx(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){i.push(d)}function o(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Gx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new ad(n),e.set(s,[c])):r>=a.length?(c=new ad(n),a.push(c)):c=a[r],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Yx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],od=new Et,ia=new X,zc=new X;function $x(n,e,t){let i=new vs,s=new gt,r=new gt,a=new Pt,c=new uo,o=new ho,l={},u=t.maxTextureSize,d={[di]:cn,[cn]:di,[bn]:bn},h=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Wx,fragmentShader:qx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new sn;x.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Wt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let p=this.type;this.render=function(b,g,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===nh&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let L=n.getRenderTarget(),P=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ys),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=p!==this.type;O&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=b.length;F<V;F++){let j=b[F],z=j.shadow;if(z===void 0){it("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let C=z.getFrameExtents();s.multiply(C),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/C.x),s.x=r.x*C.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/C.y),s.y=r.y*C.y,z.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=D,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===sr){if(j.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Jt(s.x,s.y,{format:Yi,type:fn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new kn(s.x,s.y,Hn),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=li,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else j.isPointLight?(z.map=new ra(s.x),z.map.depthTexture=new kr(s.x,Sn)):(z.map=new Jt(s.x,s.y),z.map.depthTexture=new kn(s.x,s.y,Sn)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=li,this.type===Xr?(z.map.depthTexture.compareFunction=D?Pc:cr,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let H=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();j.isPointLight!==!0&&z.updateMatrices(j,T);let se=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let J=0;J<H;J++){let xe=z.getCamera(J);if(j.isPointLight){let Z=z.camera,te=z.matrix,ue=j.distance||Z.far;ue!==Z.far&&(Z.far=ue,Z.updateProjectionMatrix()),ia.setFromMatrixPosition(j.matrixWorld),Z.position.copy(ia),zc.copy(Z.position),zc.add(Xx[J]),Z.up.copy(Yx[J]),Z.lookAt(zc),Z.updateMatrixWorld(),te.makeTranslation(-ia.x,-ia.y,-ia.z),od.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(od,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,J),n.clear();else{J===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(J);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(a)}i=z.getFrustum(J),y(g,T,xe,j,se,this.type)}z.isPointLightShadow!==!0&&this.type===sr&&M(z,T),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,P,U)};function M(b,g){let T=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Jt(s.x,s.y,{format:Yi,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,T,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,T,f,_,null)}function w(b,g,T,L){let P=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)P=U;else if(P=T.isPointLight===!0?o:c,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=P.uuid,O=g.uuid,F=l[G];F===void 0&&(F={},l[G]=F);let V=F[O];V===void 0&&(V=P.clone(),F[O]=V,g.addEventListener("dispose",E)),P=V}if(P.visible=g.visible,P.wireframe=g.wireframe,L===sr?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:d[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let G=n.properties.get(P);G.light=T}return P}function y(b,g,T,L,P,U){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===sr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let F=e.update(b),V=b.material;if(Array.isArray(V)){let j=F.groups;for(let z=0,C=j.length;z<C;z++){let D=j[z],H=V[D.materialIndex];if(H&&H.visible){let se=w(b,H,L,U);b.onBeforeShadow(n,b,g,T,F,se,D),n.renderBufferDirect(T,null,F,se,b,D),b.onAfterShadow(n,b,g,T,F,se,D)}}}else if(V.visible){let j=w(b,V,L,U);b.onBeforeShadow(n,b,g,T,F,j,null),n.renderBufferDirect(T,null,F,j,b,null),b.onAfterShadow(n,b,g,T,F,j,null)}}let O=b.children;for(let F=0,V=O.length;F<V;F++)y(O[F],g,T,L,P,U)}function E(b){b.target.removeEventListener("dispose",E);for(let T in l){let L=l[T],P=b.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function Zx(n,e){function t(){let A=!1,re=new Pt,fe=null,be=new Pt(0,0,0,0);return{setMask:function(Pe){fe!==Pe&&!A&&(n.colorMask(Pe,Pe,Pe,Pe),fe=Pe)},setLocked:function(Pe){A=Pe},setClear:function(Pe,Ce,nt,ge,ht){ht===!0&&(Pe*=ge,Ce*=ge,nt*=ge),re.set(Pe,Ce,nt,ge),be.equals(re)===!1&&(n.clearColor(Pe,Ce,nt,ge),be.copy(re))},reset:function(){A=!1,fe=null,be.set(-1,0,0,0)}}}function i(){let A=!1,re=!1,fe=null,be=null,Pe=null;return{setReversed:function(Ce){if(re!==Ce){let nt=e.get("EXT_clip_control");Ce?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),re=Ce;let ge=Pe;Pe=null,this.setClear(ge)}},getReversed:function(){return re},setTest:function(Ce){Ce?he(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(Ce){fe!==Ce&&!A&&(n.depthMask(Ce),fe=Ce)},setFunc:function(Ce){if(re&&(Ce=Fh[Ce]),be!==Ce){switch(Ce){case Wa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Ya:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ce}},setLocked:function(Ce){A=Ce},setClear:function(Ce){Pe!==Ce&&(Pe=Ce,re&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){A=!1,fe=null,be=null,Pe=null,re=!1}}}function s(){let A=!1,re=null,fe=null,be=null,Pe=null,Ce=null,nt=null,ge=null,ht=null;return{setTest:function(Ye){A||(Ye?he(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(Ye){re!==Ye&&!A&&(n.stencilMask(Ye),re=Ye)},setFunc:function(Ye,Ie,ft){(fe!==Ye||be!==Ie||Pe!==ft)&&(n.stencilFunc(Ye,Ie,ft),fe=Ye,be=Ie,Pe=ft)},setOp:function(Ye,Ie,ft){(Ce!==Ye||nt!==Ie||ge!==ft)&&(n.stencilOp(Ye,Ie,ft),Ce=Ye,nt=Ie,ge=ft)},setLocked:function(Ye){A=Ye},setClear:function(Ye){ht!==Ye&&(n.clearStencil(Ye),ht=Ye)},reset:function(){A=!1,re=null,fe=null,be=null,Pe=null,Ce=null,nt=null,ge=null,ht=null}}}let r=new t,a=new i,c=new s,o={},l=new WeakMap,u={},d={},h={},f=new WeakMap,x=[],_=null,m=!1,p=null,M=null,w=null,y=null,E=null,b=null,g=null,T=new St(0,0,0),L=0,P=!1,U=null,G=null,O=null,F=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,C=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=C>=1):D.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=C>=2);let H=null,se={},J=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Z=new Pt().fromArray(J),te=new Pt().fromArray(xe);function ue(A,re,fe,be){let Pe=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(A,Ce),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let nt=0;nt<fe;nt++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(re+nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Ce}let Me={};Me[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),he(n.DEPTH_TEST),a.setFunc($s),rt(!1),xt(lc),he(n.CULL_FACE),Qe(ys);function he(A){u[A]!==!0&&(n.enable(A),u[A]=!0)}function ie(A){u[A]!==!1&&(n.disable(A),u[A]=!1)}function pe(A,re){return A===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===re&&h[n.READ_FRAMEBUFFER]===re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,re),h[n.DRAW_FRAMEBUFFER]=re,h[n.READ_FRAMEBUFFER]=re,!0):h[A]===re?!1:(n.bindFramebuffer(A,re),h[A]=re,!0)}function de(A){return A===n.FRAMEBUFFER&&(A=n.DRAW_FRAMEBUFFER),h[A]||null}function We(A,re){let fe=x,be=!1;if(A){fe=f.get(re),fe===void 0&&(fe=[],f.set(re,fe));let Pe=A.textures;if(fe.length!==Pe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,nt=Pe.length;Ce<nt;Ce++)fe[Ce]=n.COLOR_ATTACHMENT0+Ce;fe.length=Pe.length,be=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,be=!0);be&&n.drawBuffers(fe)}function qe(A){return _!==A?(n.useProgram(A),_=A,!0):!1}let Oe={[Ms]:n.FUNC_ADD,[sh]:n.FUNC_SUBTRACT,[rh]:n.FUNC_REVERSE_SUBTRACT};Oe[ah]=n.MIN,Oe[oh]=n.MAX;let Ke={[lh]:n.ZERO,[ch]:n.ONE,[uh]:n.SRC_COLOR,[dc]:n.SRC_ALPHA,[gh]:n.SRC_ALPHA_SATURATE,[ph]:n.DST_COLOR,[dh]:n.DST_ALPHA,[hh]:n.ONE_MINUS_SRC_COLOR,[fc]:n.ONE_MINUS_SRC_ALPHA,[mh]:n.ONE_MINUS_DST_COLOR,[fh]:n.ONE_MINUS_DST_ALPHA,[xh]:n.CONSTANT_COLOR,[vh]:n.ONE_MINUS_CONSTANT_COLOR,[_h]:n.CONSTANT_ALPHA,[yh]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(A,re,fe,be,Pe,Ce,nt,ge,ht,Ye){if(A===ys){m===!0&&(ie(n.BLEND),m=!1);return}if(m===!1&&(he(n.BLEND),m=!0),A!==ih){if(A!==p||Ye!==P){if((M!==Ms||E!==Ms)&&(n.blendEquation(n.FUNC_ADD),M=Ms,E=Ms),Ye)switch(A){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFunc(n.ONE,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",A);break}else switch(A){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",A);break}w=null,y=null,b=null,g=null,T.set(0,0,0),L=0,p=A,P=Ye}return}Pe=Pe||re,Ce=Ce||fe,nt=nt||be,(re!==M||Pe!==E)&&(n.blendEquationSeparate(Oe[re],Oe[Pe]),M=re,E=Pe),(fe!==w||be!==y||Ce!==b||nt!==g)&&(n.blendFuncSeparate(Ke[fe],Ke[be],Ke[Ce],Ke[nt]),w=fe,y=be,b=Ce,g=nt),(ge.equals(T)===!1||ht!==L)&&(n.blendColor(ge.r,ge.g,ge.b,ht),T.copy(ge),L=ht),p=A,P=!1}function Ft(A,re){A.side===bn?ie(n.CULL_FACE):he(n.CULL_FACE);let fe=A.side===cn;re&&(fe=!fe),rt(fe),A.blending===rr&&A.transparent===!1?Qe(ys):Qe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let be=A.stencilWrite;c.setTest(be),be&&(c.setMask(A.stencilWriteMask),c.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),c.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),nn(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(A){U!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),U=A)}function xt(A){A!==eh?(he(n.CULL_FACE),A!==G&&(A===lc?n.cullFace(n.BACK):A===th?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),G=A}function Lt(A){A!==O&&(z&&n.lineWidth(A),O=A)}function nn(A,re,fe){A?(he(n.POLYGON_OFFSET_FILL),(F!==re||V!==fe)&&(F=re,V=fe,a.getReversed()&&(re=-re,fe=-fe),n.polygonOffset(re,fe))):ie(n.POLYGON_OFFSET_FILL)}function vt(A){A?he(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function Rt(A){A===void 0&&(A=n.TEXTURE0+j-1),H!==A&&(n.activeTexture(A),H=A)}function k(A,re,fe){fe===void 0&&(H===null?fe=n.TEXTURE0+j-1:fe=H);let be=se[fe];be===void 0&&(be={type:void 0,texture:void 0},se[fe]=be),(be.type!==A||be.texture!==re)&&(H!==fe&&(n.activeTexture(fe),H=fe),n.bindTexture(A,re||Me[A]),be.type=A,be.texture=re)}function Mn(){let A=se[H];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(A){st("WebGLState:",A)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(A){st("WebGLState:",A)}}function Ee(){try{n.texSubImage2D(...arguments)}catch(A){st("WebGLState:",A)}}function qt(){try{n.texSubImage3D(...arguments)}catch(A){st("WebGLState:",A)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(A){st("WebGLState:",A)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(A){st("WebGLState:",A)}}function R(){try{n.texStorage2D(...arguments)}catch(A){st("WebGLState:",A)}}function S(){try{n.texStorage3D(...arguments)}catch(A){st("WebGLState:",A)}}function $(){try{n.texImage2D(...arguments)}catch(A){st("WebGLState:",A)}}function me(){try{n.texImage3D(...arguments)}catch(A){st("WebGLState:",A)}}function le(A){return d[A]!==void 0?d[A]:n.getParameter(A)}function _e(A,re){d[A]!==re&&(n.pixelStorei(A,re),d[A]=re)}function Te(A){Z.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),Z.copy(A))}function ne(A){te.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),te.copy(A))}function ae(A,re){let fe=l.get(re);fe===void 0&&(fe=new WeakMap,l.set(re,fe));let be=fe.get(A);be===void 0&&(be=n.getUniformBlockIndex(re,A.name),n.uniformBlockBinding(re,be,be),fe.set(A,be))}function we(A,re,fe){let Pe=l.get(re).get(A);o[Pe]!==fe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,fe),o[Pe]=fe)}function Ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},H=null,se={},h={},o={},f=new WeakMap,x=[],_=null,m=!1,p=null,M=null,w=null,y=null,E=null,b=null,g=null,T=new St(0,0,0),L=0,P=!1,U=null,G=null,O=null,F=null,V=null,Z.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:he,disable:ie,bindFramebuffer:pe,getBoundFramebuffer:de,drawBuffers:We,useProgram:qe,setBlending:Qe,setMaterial:Ft,setFlipSided:rt,setCullFace:xt,setLineWidth:Lt,setPolygonOffset:nn,setScissorTest:vt,activeTexture:Rt,bindTexture:k,unbindTexture:Mn,compressedTexImage2D:Ot,compressedTexImage3D:wt,texImage2D:$,texImage3D:me,pixelStorei:_e,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:we,texStorage2D:R,texStorage3D:S,texSubImage2D:Ee,texSubImage3D:qt,compressedTexSubImage2D:Je,compressedTexSubImage3D:tt,scissor:Te,viewport:ne,reset:Ge}}function Jx(n,e,t,i,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,u=new WeakMap,d=new Set,h,f=new WeakMap,x=new Set,_=new FinalizationRegistry(R=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return m?new OffscreenCanvas(R,S):Dr("canvas")}function M(R,S,$){let me=1,le=tt(R);if((le.width>$||le.height>$)&&(me=$/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let _e=Math.floor(me*le.width),Te=Math.floor(me*le.height);h===void 0&&(h=p(_e,Te));let ne=S?p(_e,Te):h;return ne.width=_e,ne.height=Te,ne.getContext("2d").drawImage(R,0,0,_e,Te),it("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+Te+")."),ne}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function w(R){return R.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,S,$,me,le,_e=!1){if(R!==null){if(n[R]!==void 0)return n[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Te;me&&(Te=e.get("EXT_texture_norm16"),Te||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===n.RED&&($===n.FLOAT&&(ne=n.R32F),$===n.HALF_FLOAT&&(ne=n.R16F),$===n.UNSIGNED_BYTE&&(ne=n.R8),$===n.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),$===n.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),S===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.R8UI),$===n.UNSIGNED_SHORT&&(ne=n.R16UI),$===n.UNSIGNED_INT&&(ne=n.R32UI),$===n.BYTE&&(ne=n.R8I),$===n.SHORT&&(ne=n.R16I),$===n.INT&&(ne=n.R32I)),S===n.RG&&($===n.FLOAT&&(ne=n.RG32F),$===n.HALF_FLOAT&&(ne=n.RG16F),$===n.UNSIGNED_BYTE&&(ne=n.RG8),$===n.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),$===n.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),S===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RG8UI),$===n.UNSIGNED_SHORT&&(ne=n.RG16UI),$===n.UNSIGNED_INT&&(ne=n.RG32UI),$===n.BYTE&&(ne=n.RG8I),$===n.SHORT&&(ne=n.RG16I),$===n.INT&&(ne=n.RG32I)),S===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),$===n.UNSIGNED_INT&&(ne=n.RGB32UI),$===n.BYTE&&(ne=n.RGB8I),$===n.SHORT&&(ne=n.RGB16I),$===n.INT&&(ne=n.RGB32I)),S===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),$===n.UNSIGNED_INT&&(ne=n.RGBA32UI),$===n.BYTE&&(ne=n.RGBA8I),$===n.SHORT&&(ne=n.RGBA16I),$===n.INT&&(ne=n.RGBA32I)),S===n.RGB&&($===n.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),$===n.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),S===n.RGBA){let ae=_e?Ir:Mt.getTransfer(le);$===n.FLOAT&&(ne=n.RGBA32F),$===n.HALF_FLOAT&&(ne=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ne=ae===At?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),$===n.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(R,S){let $;return R?S===null||S===Sn||S===bs?$=n.DEPTH24_STENCIL8:S===Hn?$=n.DEPTH32F_STENCIL8:S===ar&&($=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Sn||S===bs?$=n.DEPTH_COMPONENT24:S===Hn?$=n.DEPTH_COMPONENT32F:S===ar&&($=n.DEPTH_COMPONENT16),$}function T(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==Gt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){let S=new WeakRef(R);i.get(R).__ref=S,x.add(S),_.register(R,S,S)}function P(R){let S=i.get(R).__ref;S!==void 0&&(x.delete(S),_.unregister(S))}function U(R){O(R.target)}function G(R){F(R.target)}function O(R){R.removeEventListener("dispose",U),P(R),j(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function F(R){R.removeEventListener("dispose",G),P(R),C(R)}function V(){for(let R of x){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):O(S))}x.clear(),d.clear()}function j(R){let S=i.get(R);if(S.__webglInit===void 0)return;let $=R.source,me=f.get($);if(me){let le=me[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&z(R),Object.keys(me).length===0&&f.delete($)}i.remove(R)}function z(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let $=R.source,me=f.get($);delete me[S.__cacheKey],a.memory.textures--}function C(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&O($),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let _e=0;_e<S.__webglFramebuffer[le].length;_e++)n.deleteFramebuffer(S.__webglFramebuffer[le][_e]);else n.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)n.deleteFramebuffer(S.__webglFramebuffer[le]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let me=R.textures;for(let le=0,_e=me.length;le<_e;le++){let Te=i.get(me[le]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),a.memory.textures--),i.remove(me[le])}i.remove(R)}let D=0;function H(){D=0}function se(){return D}function J(R){D=R}function xe(){let R=D;return R>=s.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function Z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function te(R,S){let $=i.get(R);if(R.isVideoTexture&&qt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let me=R.image;if(me===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe($,R,S);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+S)}function ue(R,S){let $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Qe($,R,S);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+S)}function Me(R,S){let $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Qe($,R,S);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+S)}function he(R,S){let $=i.get(R);if(R.version>0&&$.__version!==R.version){Ft($,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+S)}let ie={[Zs]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Ka]:n.MIRRORED_REPEAT},pe={[Vt]:n.NEAREST,[Eo]:n.NEAREST_MIPMAP_NEAREST,[Sc]:n.NEAREST_MIPMAP_LINEAR,[Gt]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[gn]:n.LINEAR_MIPMAP_LINEAR},de={[Ah]:n.NEVER,[Ic]:n.ALWAYS,[Rh]:n.LESS,[cr]:n.LEQUAL,[Ch]:n.EQUAL,[Pc]:n.GEQUAL,[Ph]:n.GREATER,[Ih]:n.NOTEQUAL};function We(R,S){let $=S.magFilter,me=S.minFilter;if(S.type===Hn&&S.format!==li&&S.format!==fi&&e.has("OES_texture_float_linear")===!1&&(($!==Vt||me!==Vt&&me!==Eo)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Vt,me=me!==Vt&&me!==Gt&&S.mipmaps.length>0?Eo:Vt),n.texParameteri(R,n.TEXTURE_WRAP_S,ie[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ie[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ie[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pe[$]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pe[me]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,de[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vt||S.minFilter!==Sc&&S.minFilter!==gn||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function qe(R,S){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",U),L(S));let me=S.source,le=f.get(me);le===void 0&&(le={},f.set(me,le));let _e=Z(S);if(_e!==R.__cacheKey){le[_e]===void 0&&(le[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),le[_e].usedTimes++;let Te=le[R.__cacheKey];Te!==void 0&&(le[R.__cacheKey].usedTimes--,Te.usedTimes===0&&z(S)),R.__cacheKey=_e,R.__webglTexture=le[_e].texture}return $}function Oe(R,S,$){return Math.floor(Math.floor(R/$)/S)}function Ke(R,S,$,me){let _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,$,me,S.data);else{_e.sort((Ge,A)=>Ge.start-A.start);let Te=0;for(let Ge=1;Ge<_e.length;Ge++){let A=_e[Te],re=_e[Ge],fe=A.start+A.count,be=Oe(re.start,S.width,4),Pe=Oe(A.start,S.width,4);re.start<=fe+1&&be===Pe&&Oe(re.start+re.count-1,S.width,4)===be?A.count=Math.max(A.count,re.start+re.count-A.start):(++Te,_e[Te]=re)}_e.length=Te+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ge=0,A=_e.length;Ge<A;Ge++){let re=_e[Ge],fe=Math.floor(re.start/4),be=Math.ceil(re.count/4),Pe=fe%S.width,Ce=Math.floor(fe/S.width),nt=be,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Pe,Ce,nt,ge,$,me,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function Qe(R,S,$){let me=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(me=n.TEXTURE_3D);let le=qe(R,S),_e=S.source;t.bindTexture(me,R.__webglTexture,n.TEXTURE0+$);let Te=i.get(_e);if(_e.version!==Te.__version||le===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ge=Mt.getPrimaries(Mt.workingColorSpace),ht=S.colorSpace===Li?null:Mt.getPrimaries(S.colorSpace),Ye=S.colorSpace===Li||ge===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=M(S.image,!1,s.maxTextureSize);ae=Je(S,ae);let we=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type),A=b(S.internalFormat,we,Ge,S.normalized,S.colorSpace,S.isVideoTexture);We(me,S);let re,fe=S.mipmaps,be=S.isVideoTexture!==!0,Pe=Te.__version===void 0||le===!0,Ce=_e.dataReady,nt=T(S,ae);if(S.isDepthTexture)A=g(S.format===fi,S.type),Pe&&(be?t.texStorage2D(n.TEXTURE_2D,1,A,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,A,ae.width,ae.height,0,we,Ge,null));else if(S.isDataTexture)if(fe.length>0){be&&Pe&&t.texStorage2D(n.TEXTURE_2D,nt,A,fe[0].width,fe[0].height);for(let ge=0,ht=fe.length;ge<ht;ge++)re=fe[ge],be?Ce&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,re.width,re.height,we,Ge,re.data):t.texImage2D(n.TEXTURE_2D,ge,A,re.width,re.height,0,we,Ge,re.data);S.generateMipmaps=!1}else be?(Pe&&t.texStorage2D(n.TEXTURE_2D,nt,A,ae.width,ae.height),Ce&&Ke(S,ae,we,Ge)):t.texImage2D(n.TEXTURE_2D,0,A,ae.width,ae.height,0,we,Ge,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){be&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,A,fe[0].width,fe[0].height,ae.depth);for(let ge=0,ht=fe.length;ge<ht;ge++)if(re=fe[ge],S.format!==Un)if(we!==null)if(be){if(Ce)if(S.layerUpdates.size>0){let Ye=Oc(re.width,re.height,S.format,S.type);for(let Ie of S.layerUpdates){let ft=re.data.subarray(Ie*Ye/re.data.BYTES_PER_ELEMENT,(Ie+1)*Ye/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,Ie,re.width,re.height,1,we,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,re.width,re.height,ae.depth,we,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,A,re.width,re.height,ae.depth,0,re.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,re.width,re.height,ae.depth,we,Ge,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,A,re.width,re.height,ae.depth,0,we,Ge,re.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{be&&Pe&&t.texStorage2D(n.TEXTURE_2D,nt,A,fe[0].width,fe[0].height);for(let ge=0,ht=fe.length;ge<ht;ge++)re=fe[ge],S.format!==Un?we!==null?be?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,A,re.width,re.height,0,re.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ce&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,re.width,re.height,we,Ge,re.data):t.texImage2D(n.TEXTURE_2D,ge,A,re.width,re.height,0,we,Ge,re.data)}else if(S.isDataArrayTexture)if(be){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,A,ae.width,ae.height,ae.depth),Ce)if(S.layerUpdates.size>0){let ge=Oc(ae.width,ae.height,S.format,S.type);for(let ht of S.layerUpdates){let Ye=ae.data.subarray(ht*ge/ae.data.BYTES_PER_ELEMENT,(ht+1)*ge/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,ae.width,ae.height,1,we,Ge,Ye)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,we,Ge,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,A,ae.width,ae.height,ae.depth,0,we,Ge,ae.data);else if(S.isData3DTexture)be?(Pe&&t.texStorage3D(n.TEXTURE_3D,nt,A,ae.width,ae.height,ae.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,we,Ge,ae.data)):t.texImage3D(n.TEXTURE_3D,0,A,ae.width,ae.height,ae.depth,0,we,Ge,ae.data);else if(S.isFramebufferTexture){if(Pe)if(be)t.texStorage2D(n.TEXTURE_2D,nt,A,ae.width,ae.height);else{let ge=ae.width,ht=ae.height;for(let Ye=0;Ye<nt;Ye++)t.texImage2D(n.TEXTURE_2D,Ye,A,ge,ht,0,we,Ge,null),ge>>=1,ht>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ge=n.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==ge){ge.appendChild(ae),d.add(S),ge.onpaint=ft=>{let Bt=ft.changedElements;for(let un of d)Bt.includes(un.image)&&(un.needsUpdate=!0)},ge.requestPaint();return}let ht;try{ht=ge.getElementImageDefaultSize(ae)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ge.requestPaint();return}let Ye=Math.ceil(ht.width),Ie=Math.ceil(ht.height);if(Ye===0||Ie===0)return;(Pe||R.__width!==Ye||R.__height!==Ie)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ye,Ie,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ye,R.__height=Ie),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:Ye,height:Ie}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(be&&Pe){let ge=tt(fe[0]);t.texStorage2D(n.TEXTURE_2D,nt,A,ge.width,ge.height)}for(let ge=0,ht=fe.length;ge<ht;ge++)re=fe[ge],be?Ce&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,we,Ge,re):t.texImage2D(n.TEXTURE_2D,ge,A,we,Ge,re);S.generateMipmaps=!1}else if(be){if(Pe){let ge=tt(ae);t.texStorage2D(n.TEXTURE_2D,nt,A,ge.width,ge.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Ge,ae)}else t.texImage2D(n.TEXTURE_2D,0,A,we,Ge,ae);w(S)&&S.mipmapsAutoUpdate===!0&&y(me),Te.__version=_e.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ft(R,S,$){if(S.image.length!==6)return;let me=qe(R,S),le=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);let _e=i.get(le);if(le.version!==_e.__version||me===!0){t.activeTexture(n.TEXTURE0+$);let Te=Mt.getPrimaries(Mt.workingColorSpace),ne=S.colorSpace===Li?null:Mt.getPrimaries(S.colorSpace),ae=S.colorSpace===Li||Te===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,Ge=S.image[0]&&S.image[0].isDataTexture,A=[];for(let Ie=0;Ie<6;Ie++)!we&&!Ge?A[Ie]=M(S.image[Ie],!0,s.maxCubemapSize):A[Ie]=Ge?S.image[Ie].image:S.image[Ie],A[Ie]=Je(S,A[Ie]);let re=A[0],fe=r.convert(S.format,S.colorSpace),be=r.convert(S.type),Pe=b(S.internalFormat,fe,be,S.normalized,S.colorSpace),Ce=S.isVideoTexture!==!0,nt=_e.__version===void 0||me===!0,ge=le.dataReady,ht=T(S,re);We(n.TEXTURE_CUBE_MAP,S);let Ye;if(S.isDepthTexture){if(Pe=g(S.format===fi,S.type),nt)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pe,re.width,re.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Pe,re.width,re.height,0,fe,be,null)}else if(we){Ce&&nt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Pe,re.width,re.height);for(let Ie=0;Ie<6;Ie++){Ye=A[Ie].mipmaps;for(let ft=0;ft<Ye.length;ft++){let Bt=Ye[ft];S.format!==Un?fe!==null?Ce?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,0,0,Bt.width,Bt.height,fe,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,Pe,Bt.width,Bt.height,0,Bt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,0,0,Bt.width,Bt.height,fe,be,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft,Pe,Bt.width,Bt.height,0,fe,be,Bt.data)}}}else{if(Ye=S.mipmaps,Ce&&nt){Ye.length>0&&ht++;let Ie=tt(A[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Pe,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Ge){Ce?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,A[Ie].width,A[Ie].height,fe,be,A[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Pe,A[Ie].width,A[Ie].height,0,fe,be,A[Ie].data);for(let ft=0;ft<Ye.length;ft++){let un=Ye[ft].image[Ie].image;Ce?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,0,0,un.width,un.height,fe,be,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,Pe,un.width,un.height,0,fe,be,un.data)}}else{Ce?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,fe,be,A[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Pe,fe,be,A[Ie]);for(let ft=0;ft<Ye.length;ft++){let Bt=Ye[ft];Ce?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,0,0,fe,be,Bt.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ft+1,Pe,fe,be,Bt.image[Ie])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),_e.__version=le.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function rt(R,S,$,me,le,_e){let Te=r.convert($.format,$.colorSpace),ne=r.convert($.type),ae=b($.internalFormat,Te,ne,$.normalized,$.colorSpace),we=i.get(S),Ge=i.get($);if(Ge.__renderTarget=S,!we.__hasExternalTextures){let A=Math.max(1,S.width>>_e),re=Math.max(1,S.height>>_e);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,ae,A,re,S.depth,0,Te,ne,null):t.texImage2D(le,_e,ae,A,re,0,Te,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,le,Ge.__webglTexture,0,wt(S)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,le,Ge.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(R,S,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let me=S.depthTexture,le=me&&me.isDepthTexture?me.type:null,_e=g(S.stencilBuffer,le),Te=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ee(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(S),_e,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(S),_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,R)}else{let me=S.textures;for(let le=0;le<me.length;le++){let _e=me[le],Te=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),ae=b(_e.internalFormat,Te,ne,_e.normalized,_e.colorSpace);Ee(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(S),ae,S.width,S.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(S),ae,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ae,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(R,S,$){let me=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(S.depthTexture);le.__renderTarget=S;let _e=me?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),me?he(S.depthTexture,0):te(S.depthTexture,0);let Te=le.__webglTexture,ne=wt(S),ae=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,we=S.depthTexture.format===fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===li)Ee(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ae,Te,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,we,ae,Te,0);else if(S.depthTexture.format===fi)Ee(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ae,Te,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,we,ae,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(R){let S=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let me=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),me){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=me}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let me=0;me<6;me++)Lt(S.__webglFramebuffer[me],R,me);else R.texture.mipmaps.length>0?Lt(S.__webglFramebuffer[0],R,0):Lt(S.__webglFramebuffer,R,0);else if($){S.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[me]),S.__webglDepthbuffer[me]===void 0)S.__webglDepthbuffer[me]=n.createRenderbuffer(),xt(S.__webglDepthbuffer[me],R,!1);else{let le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),xt(S.__webglDepthbuffer,R,!1);else{let le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(R,S,$){let me=i.get(R);S!==void 0&&rt(me.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&nn(R)}function Rt(R){let S=R.texture,$=i.get(R),me=i.get(S);R.addEventListener("dispose",G),L(R);let le=R.textures,_e=R.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=S.version,a.memory.textures++),_e){$.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){$.__webglFramebuffer[ne]=[];for(let ae=0;ae<S.mipmaps.length;ae++)$.__webglFramebuffer[ne][ae]=n.createFramebuffer()}else $.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)$.__webglFramebuffer[ne]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ne=0,ae=le.length;ne<ae;ne++){let we=i.get(le[ne]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ne=0;ne<le.length;ne++){let ae=le[ne];$.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ne]);let we=r.convert(ae.format,ae.colorSpace),Ge=r.convert(ae.type),A=b(ae.internalFormat,we,Ge,ae.normalized,ae.colorSpace,R.isXRRenderTarget===!0),re=wt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,A,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,$.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),xt($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),We(n.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)rt($.__webglFramebuffer[ne][ae],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else rt($.__webglFramebuffer[ne],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);w(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ae=le.length;ne<ae;ne++){let we=le[ne],Ge=i.get(we),A=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(A=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(A,Ge.__webglTexture),We(A,we),rt($.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+ne,A,0),w(we)&&y(A)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,me.__webglTexture),We(ne,S),S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)rt($.__webglFramebuffer[ae],R,S,n.COLOR_ATTACHMENT0,ne,ae);else rt($.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,ne,0);w(S)?y(ne):S.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&nn(R)}function k(R){let S=R.textures;for(let $=0,me=S.length;$<me;$++){let le=S[$];if(w(le)&&le.mipmapsAutoUpdate===!0){let _e=E(R),Te=i.get(le).__webglTexture;t.bindTexture(_e,Te),y(_e),t.unbindTexture()}}}let Mn=[];function Ot(R){if(R.samples>0){if(Ee(R)===!1){let S=R.textures,$=R.width,me=R.height,le=n.COLOR_BUFFER_BIT,_e=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(R),ne=S.length>1;if(ne)for(let we=0;we<S.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<S.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Ge=i.get(S[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ge,0)}n.blitFramebuffer(0,0,$,me,0,0,$,me,le,n.NEAREST),o===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mn.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let we=0;we<S.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let Ge=i.get(S[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&o){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function wt(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qt(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Je(R,S){let $=R.colorSpace,me=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==ps&&$!==Li&&(Mt.getTransfer($)===At?(me!==Un||le!==Nn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",$)),S}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=xe,this.resetTextureUnits=H,this.getTextureUnits=se,this.setTextureUnits=J,this.setTexture2D=te,this.setTexture2DArray=ue,this.setTexture3D=Me,this.setTextureCube=he,this.rebindTextures=vt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Ee,this.dispose=V}function Kx(n,e){function t(i,s=Li){let r,a=Mt.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===wo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ao)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ec)return n.BYTE;if(i===Zr)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===To)return n.INT;if(i===Sn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===Ac)return n.ALPHA;if(i===Rc)return n.RGB;if(i===Un)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===fi)return n.DEPTH_STENCIL;if(i===or)return n.RED;if(i===Ro)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===Co)return n.RG_INTEGER;if(i===lr)return n.RGBA_INTEGER;if(i===Jr||i===Kr||i===jr||i===Qr)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Po||i===Io||i===Lo||i===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===ea||i===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===No||i===Uo)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oo)return r.COMPRESSED_R11_EAC;if(i===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ea)return r.COMPRESSED_RG11_EAC;if(i===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ko||i===Vo||i===Ho||i===Go||i===Wo||i===qo||i===Xo||i===Yo||i===$o||i===Zo||i===Jo||i===Ko||i===jo||i===Qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===tl||i===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===il||i===sl||i===ta||i===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ln({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,d=null,h=null,f=null,x=null,_=typeof XRWebGLBinding<"u",m=new Yc,p={},M=t.getContextAttributes(),w=null,y=null,E=[],b=[],g=new gt,T=null,L=null,P=new an;P.viewport=new Pt;let U=new an;U.viewport=new Pt;let G=[P,U],O=new So,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=E[Z];return te===void 0&&(te=new Qs,E[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=E[Z];return te===void 0&&(te=new Qs,E[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=E[Z];return te===void 0&&(te=new Qs,E[Z]=te),te.getHandSpace()};function j(Z){let te=b.indexOf(Z.inputSource);if(te===-1)return;let ue=E[te];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,l||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",C);for(let Z=0;Z<E.length;Z++){let te=b[Z];te!==null&&(b[Z]=null,E[Z].disconnect(te))}F=null,V=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(w),f=null,h=null,d=null,s=null,y=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(g.width,g.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){c=Z,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",z),s.addEventListener("inputsourceschange",C),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Me=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?fi:li,Me=M.stencil?bs:Sn);let ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Jt(h.textureWidth,h.textureHeight,{format:Un,type:Nn,depthTexture:new kn(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jt(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(Z){for(let te=0;te<Z.removed.length;te++){let ue=Z.removed[te],Me=b.indexOf(ue);Me>=0&&(b[Me]=null,E[Me].disconnect(ue))}for(let te=0;te<Z.added.length;te++){let ue=Z.added[te],Me=b.indexOf(ue);if(Me===-1){for(let ie=0;ie<E.length;ie++)if(ie>=b.length){b.push(ue),Me=ie;break}else if(b[ie]===null){b[ie]=ue,Me=ie;break}if(Me===-1)break}let he=E[Me];he&&he.connect(ue)}}function D(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let te=Z.near,ue=Z.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),O.near=U.near=P.near=te,O.far=U.far=P.far=ue,(F!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,V=O.far),O.layers.mask=Z.layers.mask|6,P.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;let Me=Z.parent,he=O.cameras;D(O,Me);for(let ie=0;ie<he.length;ie++)D(he[ie],Me);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,O,Me)};function H(Z,te,ue){ue===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return o},this.setFoveation=function(Z){o=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let se=null;function J(Z,te){if(u=te.getViewerPose(l||a),x=te,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Me=!1;ue.length!==O.cameras.length&&(O.cameras.length=0,Me=!0);for(let de=0;de<ue.length;de++){let We=ue[de],qe=null;if(f!==null)qe=f.getViewport(We);else{let Ke=d.getViewSubImage(h,We);qe=Ke.viewport,de===0&&(e.setRenderTargetTextures(y,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(y))}let Oe=G[de];Oe===void 0&&(Oe=new an,Oe.layers.enable(de),Oe.viewport=new Pt,G[de]=Oe),Oe.matrix.fromArray(We.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(We.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(qe.x,qe.y,qe.width,qe.height),de===0&&(O.matrix.copy(Oe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Me===!0&&O.cameras.push(Oe)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let de=d.getDepthInformation(ue[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let de=0;de<ue.length;de++){let We=ue[de].camera;if(We){let qe=p[We];qe||(qe=new Vr,p[We]=qe);let Oe=d.getCameraImage(We);qe.sourceTexture=Oe}}}}for(let ue=0;ue<E.length;ue++){let Me=b[ue],he=E[ue];Me!==null&&he!==void 0&&he.update(Me,te,l||a)}se&&se(Z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),x=null}let xe=new ld;xe.setAnimationLoop(J),this.setAnimationLoop=function(Z){se=Z},this.dispose=function(){}}},ev=new Et,vd=new ct;vd.set(-1,0,0,0,1,0,0,0,1);function tv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Nc(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&c(m,p)):p.isPointsMaterial?o(m,p,M,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),w=M.envMap,y=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function c(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nv(n,e,t,i){let s={},r={};function a(M,w){let y=w.program;i.uniformBlockBinding(M,y,s[M.id])}function c(M,w){let y=s[M.id];y===void 0&&(x(M),y=o(M),s[M.id]=y,M.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(M,E);let b=e.render.frame;r[M.id]!==b&&(l(M),r[M.id]=b)}function o(M){let w=n.createBuffer(),y=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],y=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,g=y.length;b<g;b++){let T=y[b];if(Array.isArray(T))for(let L=0,P=T.length;L<P;L++)u(T[L],b,L,E);else u(T,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,w,y,E){if(h(M,w,y,E)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let T=0;for(let L=0;L<g.length;L++){let P=g[L],U=_(P,!0);d(P,M.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function d(M,w,y){typeof M=="number"||typeof M=="boolean"?w[y]=M:M.isMatrix3?(w[y]=M.elements[0],w[y+1]=M.elements[1],w[y+2]=M.elements[2],w[y+3]=0,w[y+4]=M.elements[3],w[y+5]=M.elements[4],w[y+6]=M.elements[5],w[y+7]=0,w[y+8]=M.elements[6],w[y+9]=M.elements[7],w[y+10]=M.elements[8],w[y+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-y),y):M.toArray(w,y)}function h(M,w,y,E){let b=M.value,g=w+"_"+y;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let T=E[g],L=!1;for(let P=0;P<b.length;P++)f(b[P],T,P)===!0&&(L=!0);return L}return f(b,E,g)}function f(M,w,y){if(w[y]===void 0)return typeof M=="number"||typeof M=="boolean"?w[y]=M:ArrayBuffer.isView(M)?w[y]=M.slice():w[y]=M.clone(),!0;{let E=w[y];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function x(M){let w=M.uniforms,y=0,E=16;for(let g=0,T=w.length;g<T;g++){let L=Array.isArray(w[g])?w[g]:[w[g]];for(let P=0,U=L.length;P<U;P++){let G=L[P],O=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(w[g])||Array.isArray(G.value),V=y;for(let z=0,C=O.length;z<C;z++){let D=O[z],H=_(D,F),se=y%E,J=se%H.boundary,xe=se+J;y+=J,xe!==0&&E-xe<H.storage&&(y+=E-xe),z===0&&(V=y),y+=H.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((y-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let b=y%E;return b>0&&(y+=E-b),M.__size=y,M.__cache={},this}function _(M,w){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let w=M.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:c,dispose:p}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function sv(){return pi===null&&(pi=new hi(iv,16,16,Yi,fn),pi.name="DFG_LUT",pi.minFilter=Gt,pi.magFilter=Gt,pi.wrapS=ai,pi.wrapT=ai,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var dl=class{constructor(e={}){let{canvas:t=Dh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Nn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=f,m=new Set([lr,Co,Ro]),p=new Set([Nn,Sn,ar,bs,wo,Ao]),M=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],T=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,G=null,O=null,F=null,V=null;this._outputColorSpace=Ln;let j=0,z=0,C=null,D=-1,H=null,se=new Pt,J=new Pt,xe=null,Z=new St(0),te=0,ue=t.width,Me=t.height,he=1,ie=null,pe=null,de=new Pt(0,0,ue,Me),We=new Pt(0,0,ue,Me),qe=!1,Oe=new vs,Ke=new so,Qe=!1,Ft=!1,rt=new Et,xt=new X,Lt=new Pt,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Rt(){return C===null?he:1}let k=i;function Mn(v,I){return t.getContext(v,I)}let Ot,wt,Ee,qt,Je,tt,R,S,$,me,le,_e,Te,ne,ae,we,Ge,A,re,fe,be,Pe,Ce;try{let v={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),k===null){let I="webgl2";if(k=Mn(I,v),k===null)throw Mn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(v){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),st("WebGLRenderer: "+v.message),v}function nt(){Ot=new mg(k),Ot.init(),be=new Kx(k,Ot),wt=new sg(k,Ot,e,be),Ee=new Zx(k,Ot),wt.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),O=k.createFramebuffer(),F=k.createFramebuffer(),V=k.createFramebuffer(),qt=new vg(k),Je=new Ux,tt=new Jx(k,Ot,Ee,Je,wt,be,qt),R=new pg(P),S=new xp(k),Pe=new ng(k,S),$=new gg(k,S,qt,Pe),me=new yg(k,$,S,Pe,qt),A=new _g(k,wt,tt),ae=new rg(Je),le=new Nx(P,R,Ot,wt,Pe,ae),_e=new tv(P,Je),Te=new Ox,ne=new Gx(Ot),Ge=new tg(P,R,Ee,me,x,o),we=new $x(P,me,wt),Ce=new nv(k,qt,wt,Ee),re=new ig(k,Ot,qt),fe=new xg(k,Ot,qt),qt.programs=le.programs,P.capabilities=wt,P.extensions=Ot,P.properties=Je,P.renderLists=Te,P.shadowMap=we,P.state=Ee,P.info=qt}_!==Nn&&(L=new bg(_,t.width,t.height,c,s,r));let ge=new $c(P,k);this.xr=ge,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let v=Ot.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Ot.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(v){v===void 0||v===he||(he=v,this.setSize(ue,Me,!1))},this.getSize=function(v){return v.set(ue,Me)},this.setSize=function(v,I,q=!0){if(ge.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=v,Me=I,t.width=Math.floor(v*he),t.height=Math.floor(I*he),q===!0&&(t.style.width=v+"px",t.style.height=I+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(ue*he,Me*he).floor()},this.setDrawingBufferSize=function(v,I,q){ue=v,Me=I,he=q,t.width=Math.floor(v*q),t.height=Math.floor(I*q),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(_===Nn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(se)},this.getViewport=function(v){return v.copy(de)},this.setViewport=function(v,I,q,W){v.isVector4?de.set(v.x,v.y,v.z,v.w):de.set(v,I,q,W),Ee.viewport(se.copy(de).multiplyScalar(Rt()).round())},this.getScissor=function(v){return v.copy(We)},this.setScissor=function(v,I,q,W){v.isVector4?We.set(v.x,v.y,v.z,v.w):We.set(v,I,q,W),Ee.scissor(J.copy(We).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(v){Ee.setScissorTest(qe=v)},this.setOpaqueSort=function(v){ie=v},this.setTransparentSort=function(v){pe=v},this.getClearColor=function(v){return v.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,q=!0){let W=0;if(v){let Y=!1;if(C!==null){let Se=C.texture.format;Y=m.has(Se)}if(Y){let Se=C.texture.type,He=p.has(Se),Ae=Ge.getClearColor(),Re=Ge.getClearAlpha(),Ue=Ae.r,je=Ae.g,ot=Ae.b;He?(M[0]=Ue,M[1]=je,M[2]=ot,M[3]=Re,k.clearBufferuiv(k.COLOR,0,M)):(w[0]=Ue,w[1]=je,w[2]=ot,w[3]=Re,k.clearBufferiv(k.COLOR,0,w))}else W|=k.COLOR_BUFFER_BIT}I&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),L!==null&&L.dispose(),Ge.dispose(),Te.dispose(),ne.dispose(),tt.dispose(),Je.dispose(),R.dispose(),me.dispose(),$.dispose(),Pe.dispose(),Ce.dispose(),le.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Cl),ge.removeEventListener("sessionend",Pl),ii.stop()};function ht(v){v.preventDefault(),Lc("WebGLRenderer: Context Lost."),U=!0}function Ye(){Lc("WebGLRenderer: Context Restored."),U=!1;let v=qt.autoReset,I=we.enabled,q=we.autoUpdate,W=we.needsUpdate,Y=we.type;nt(),qt.autoReset=v,we.enabled=I,we.autoUpdate=q,we.needsUpdate=W,we.type=Y}function Ie(v){st("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ft(v){let I=v.target;I.removeEventListener("dispose",ft),Bt(I)}function Bt(v){un(v),Je.remove(v)}function un(v){let I=Je.get(v).programs;I!==void 0&&(I.forEach(function(q){le.releaseProgram(q)}),(v.isShaderMaterial||v.isNodeMaterial)&&le.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,q,W,Y,Se){I===null&&(I=nn);let He=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ae=oe(v,I,q,W,Y);Ee.setMaterial(W,He);let Re=q.index,Ue=1;if(W.wireframe===!0){if(Re=$.getWireframeAttribute(q),Re===void 0)return;Ue=2}let je=q.drawRange,ot=q.attributes.position,Fe=je.start*Ue,lt=(je.start+je.count)*Ue;Se!==null&&(Fe=Math.max(Fe,Se.start*Ue),lt=Math.min(lt,(Se.start+Se.count)*Ue)),Re!==null?(Fe=Math.max(Fe,0),lt=Math.min(lt,Re.count)):ot!=null&&(Fe=Math.max(Fe,0),lt=Math.min(lt,ot.count));let ee=lt-Fe;if(ee<0||ee===1/0)return;Pe.setup(Y,W,Ae,q,Re);let ye,Xe=re;if(Re!==null&&(ye=S.get(Re),Xe=fe,Xe.setIndex(ye)),Y.isMesh)W.wireframe===!0?(Ee.setLineWidth(W.wireframeLinewidth*Rt()),Xe.setMode(k.LINES)):Xe.setMode(k.TRIANGLES);else if(Y.isLine){let De=W.linewidth;De===void 0&&(De=1),Ee.setLineWidth(De*Rt()),Y.isLineSegments?Xe.setMode(k.LINES):Y.isLineLoop?Xe.setMode(k.LINE_LOOP):Xe.setMode(k.LINE_STRIP)}else Y.isPoints?Xe.setMode(k.POINTS):Y.isSprite&&Xe.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Xe.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let De=Y._multiDrawStarts,ce=Y._multiDrawCounts,$e=Y._multiDrawCount,Ze=Re?S.get(Re).bytesPerElement:1,Tt=Je.get(W).currentProgram.getUniforms();for(let Dt=0;Dt<$e;Dt++)Tt.setValue(k,"_gl_DrawID",Dt),Xe.render(De[Dt]/Ze,ce[Dt])}else if(Y.isInstancedMesh)Xe.renderInstances(Fe,ee,Y.count);else if(q.isInstancedBufferGeometry){let De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ce=Math.min(q.instanceCount,De);Xe.renderInstances(Fe,ee,ce)}else Xe.render(Fe,ee)};function _i(v,I,q,W){G!==null&&v.isNodeMaterial&&G.setObject(W,v),Qe===!0&&ae.setState(v,q,!1),v.transparent===!0&&v.side===bn&&v.forceSinglePass===!1?(v.side=cn,v.needsUpdate=!0,ls(v,I,W),v.side=di,v.needsUpdate=!0,ls(v,I,W),v.side=bn):ls(v,I,W)}this.compile=function(v,I,q=null){q===null&&(q=v),G!==null&&G.renderStart(v,I,q),b=ne.get(q),b.init(I),T.push(b),q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),v!==q&&v.traverseVisible(function(Y){Y.isLight&&Y.layers.test(I.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),Ft=this.localClippingEnabled,Qe=ae.init(this.clippingPlanes,Ft),Qe===!0&&ae.setGlobalState(this.clippingPlanes,I),G!==null&&we.render(b.state.shadowsArray,q,I);let W=new Set;return v.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Se=Y.material;if(Se)if(Array.isArray(Se))for(let He=0;He<Se.length;He++){let Ae=Se[He];_i(Ae,q,I,Y),W.add(Ae)}else _i(Se,q,I,Y),W.add(Se)}),b=T.pop(),G!==null&&G.renderEnd(),W},this.compileAsync=function(v,I,q=null){let W=this.compile(v,I,q);return new Promise(Y=>{function Se(){if(W.forEach(function(He){let Re=Je.get(He).currentProgram;(Re===void 0||Re.isReady())&&W.delete(He)}),W.size===0){Y(v);return}setTimeout(Se,10)}Ot.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let yi=null;function Su(v){yi&&yi(v)}function Cl(){ii.stop()}function Pl(){ii.start()}let ii=new ld;ii.setAnimationLoop(Su),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(v){yi=v,ge.setAnimationLoop(v),v===null?ii.stop():ii.start()},ge.addEventListener("sessionstart",Cl),ge.addEventListener("sessionend",Pl),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(v,I);let q=ge.enabled===!0&&ge.isPresenting===!0,W=L!==null&&(C===null||q)&&L.begin(P,C);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(I),I=ge.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,I,C),b=ne.get(v,T.length),b.init(I),b.state.textureUnits=tt.getTextureUnits(),T.push(b),rt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ke.setFromArrayCamera(I):Oe.setFromProjectionMatrix(rt,On,I.reversedDepth),Ft=this.localClippingEnabled,Qe=ae.init(this.clippingPlanes,Ft),E=Te.get(v,g.length),E.init(),g.push(E),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let He=P.xr.getDepthSensingMesh();He!==null&&as(He,I,-1/0,P.sortObjects)}as(v,I,0,P.sortObjects),E.finish(),G!==null&&G.updateLights(b.state.lightsArray),P.sortObjects===!0&&E.sort(ie,pe),vt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,vt&&Ge.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&ae.beginShadows();let Y=b.state.shadowsArray;if(we.render(Y,v,I),Qe===!0&&ae.endShadows(),(W&&L.hasRenderPass())===!1){let He=E.opaque,Ae=E.transmissive;if(b.setupLights(),I.isArrayCamera){let Re=I.cameras;if(Ae.length>0)for(let Ue=0,je=Re.length;Ue<je;Ue++){let ot=Re[Ue];Sr(He,Ae,v,ot)}vt&&Ge.render(v);for(let Ue=0,je=Re.length;Ue<je;Ue++){let ot=Re[Ue];da(E,v,ot,ot.viewport)}}else Ae.length>0&&Sr(He,Ae,v,I),vt&&Ge.render(v),da(E,v,I)}C!==null&&z===0&&(tt.updateMultisampleRenderTarget(C),tt.updateRenderTargetMipmap(C)),W&&L.end(P),v.isScene===!0&&v.onAfterRender(P,v,I),Pe.resetDefaultState(),D=-1,H=null,T.pop(),T.length>0?(b=T[T.length-1],tt.setTextureUnits(b.state.textureUnits),Qe===!0&&ae.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,G!==null&&G.renderEnd()};function as(v,I,q,W){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let He=I.isArrayCamera?Ke:Oe;if(!v.frustumCulled||v.intersectsFrustum(He)){W&&Lt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(rt);let Ae=me.update(v),Re=v.material;Re.visible&&E.push(v,Ae,Re,q,Lt.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let He=I.isArrayCamera?Ke:Oe;if(!v.frustumCulled||v.intersectsFrustum(He)){let Ae=me.update(v),Re=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Lt.copy(v.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Lt.copy(Ae.boundingSphere.center)),Lt.applyMatrix4(v.matrixWorld).applyMatrix4(rt)),Array.isArray(Re)){let Ue=Ae.groups;for(let je=0,ot=Ue.length;je<ot;je++){let Fe=Ue[je],lt=Re[Fe.materialIndex];lt&&lt.visible&&E.push(v,Ae,lt,q,Lt.z,Fe,I)}}else Re.visible&&E.push(v,Ae,Re,q,Lt.z,null,I)}}}let Se=v.children;for(let He=0,Ae=Se.length;He<Ae;He++)as(Se[He],I,q,W)}function da(v,I,q,W){let{opaque:Y,transmissive:Se,transparent:He}=v;b.setupLightsView(q),Qe===!0&&ae.setGlobalState(P.clippingPlanes,q),W&&Ee.viewport(se.copy(W)),Y.length>0&&os(Y,I,q),Se.length>0&&os(Se,I,q),He.length>0&&os(He,I,q),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Sr(v,I,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Fe=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Jt(1,1,{generateMipmaps:!0,type:Fe?fn:Nn,minFilter:gn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Se=b.state.transmissionRenderTarget[W.id],He=W.viewport||se;Se.setSize(He.z*P.transmissionResolutionScale,He.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Re=P.getActiveCubeFace(),Ue=P.getActiveMipmapLevel();P.setRenderTarget(Se),P.getClearColor(Z),te=P.getClearAlpha(),te<1&&P.setClearColor(16777215,.5),P.clear(),vt&&Ge.render(q);let je=P.toneMapping;P.toneMapping=Vn;let ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),Qe===!0&&ae.setGlobalState(P.clippingPlanes,W),os(v,q,W),tt.updateMultisampleRenderTarget(Se),tt.updateRenderTargetMipmap(Se),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let lt=0,ee=I.length;lt<ee;lt++){let ye=I[lt],{object:Xe,geometry:De,material:ce,group:$e}=ye;if(ce.side===bn&&Xe.layers.test(W.layers)){let Ze=ce.side;ce.side=cn,ce.needsUpdate=!0,Er(Xe,q,W,De,ce,$e),ce.side=Ze,ce.needsUpdate=!0,Fe=!0}}Fe===!0&&(tt.updateMultisampleRenderTarget(Se),tt.updateRenderTargetMipmap(Se))}P.setRenderTarget(Ae,Re,Ue),P.setClearColor(Z,te),ot!==void 0&&(W.viewport=ot),P.toneMapping=je}function os(v,I,q){let W=I.isScene===!0?I.overrideMaterial:null;for(let Y=0,Se=v.length;Y<Se;Y++){let He=v[Y],{object:Ae,geometry:Re,group:Ue}=He,je=He.material;je.allowOverride===!0&&W!==null&&(je=W),Ae.layers.test(q.layers)&&Er(Ae,I,q,Re,je,Ue)}}function Er(v,I,q,W,Y,Se){G!==null&&Y.isNodeMaterial&&G.setObject(v,Y),v.onBeforeRender(P,I,q,W,Y,Se),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),Y.onBeforeRender(P,I,q,W,v,Se),Y.transparent===!0&&Y.side===bn&&Y.forceSinglePass===!1?(Y.side=cn,Y.needsUpdate=!0,P.renderBufferDirect(q,I,W,Y,v,Se),Y.side=di,Y.needsUpdate=!0,P.renderBufferDirect(q,I,W,Y,v,Se),Y.side=bn):P.renderBufferDirect(q,I,W,Y,v,Se),v.onAfterRender(P,I,q,W,Y,Se)}function fa(v){let I=0;for(let q of v)q.texture!==null&&I++;return I}function ls(v,I,q){I.isScene!==!0&&(I=nn);let W=Je.get(v),Y=b.state.lights,Se=b.state.shadowsArray,He=Y.state.version,Ae=le.getParameters(v,Y.state,Se,I,q,b.state.lightProbeGridArray),Re=le.getProgramCacheKey(Ae),Ue=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,W.fog=I.fog;let je=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;W.envMap=R.get(v.envMap||W.environment,je),W.envMapRotation=W.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Ue===void 0&&(v.addEventListener("dispose",ft),Ue=new Map,W.programs=Ue,W.programVariants=new Map);let ot=Ue.get(Re);if(ot!==void 0){if(W.currentProgram===ot&&W.lightsStateVersion===He)return Q(v,Ae),ot}else Ae.uniforms=le.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,q,Ae),v.onBeforeCompile(Ae,P),ot=le.acquireProgram(Ae,Re),Ue.set(Re,ot),W.uniforms=Ae.uniforms;let Fe=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Fe.clippingPlanes=ae.uniform),Q(v,Ae),W.needsLights=Be(v),W.lightsStateVersion=He,W.needsLights&&(Fe.ambientLightColor.value=Y.state.ambient,Fe.sunLights.value=Y.state.sun,Fe.sunLightShadows.value=Y.state.sunShadow,Fe.directionalLights.value=Y.state.directional,Fe.directionalLightShadows.value=Y.state.directionalShadow,Fe.spotLights.value=Y.state.spot,Fe.spotLightShadows.value=Y.state.spotShadow,Fe.rectAreaLights.value=Y.state.rectArea,Fe.ltc_1.value=Y.state.rectAreaLTC1,Fe.ltc_2.value=Y.state.rectAreaLTC2,Fe.pointLights.value=Y.state.point,Fe.pointLightShadows.value=Y.state.pointShadow,Fe.hemisphereLights.value=Y.state.hemi,Fe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Fe.sunShadowCascade.value=Y.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Y.state.spotLightMatrix,Fe.spotLightMap.value=Y.state.spotLightMap,Fe.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=fa(b.state.lightProbeGridArray),W.currentProgram=ot,W.uniformsList=null,ot}function N(v,I,q,W,Y){let Se=Je.get(v),He=Se.currentProgram.id+","+W+","+Y,Ae=Se.programVariants.get(He);return Ae===void 0?(Ae=ls(v,I,q),Se.programVariants.set(He,Ae)):(Se.currentProgram=Ae,Se.uniformsList=null,Se.outputColorSpace=W,Se.toneMapping=Y),Ae}function B(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=ur.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Q(v,I){let q=Je.get(v);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function oe(v,I,q,W,Y){I.isScene!==!0&&(I=nn),tt.resetTextureUnits();let Se=I.fog,He=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?I.environment:null,Ae=C===null?P.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Mt.workingColorSpace,Re=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ue=R.get(W.envMap||He,Re),je=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ot=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!q.morphAttributes.position,lt=!!q.morphAttributes.normal,ee=!!q.morphAttributes.color,ye=Vn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=P.toneMapping);let Xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,De=Xe!==void 0?Xe.length:0,ce=Je.get(W),$e=b.state.lights;if(Qe===!0&&(Ft===!0||v!==H)){let _t=v===H&&W.id===D;ae.setState(W,v,_t)}let Ze=!1,Tt=!1;W.version===ce.__version?ce.needsLights&&ce.lightsStateVersion!==$e.state.version||Y.isBatchedMesh&&ce.batching===!1||!Y.isBatchedMesh&&ce.batching===!0||Y.isBatchedMesh&&ce.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ce.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ce.instancing===!1||!Y.isInstancedMesh&&ce.instancing===!0||Y.isSkinnedMesh&&ce.skinning===!1||!Y.isSkinnedMesh&&ce.skinning===!0||Y.isInstancedMesh&&ce.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ce.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ce.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ce.instancingMorph===!1&&Y.morphTexture!==null||ce.envMap!==Ue||W.fog===!0&&ce.fog!==Se||ce.numClippingPlanes!==void 0&&(ce.numClippingPlanes!==ae.numPlanes||ce.numIntersection!==ae.numIntersection)||ce.vertexAlphas!==je||ce.vertexTangents!==ot||ce.morphTargets!==Fe||ce.morphNormals!==lt||ce.morphColors!==ee||ce.morphTargetsCount!==De||ce.numLightProbeGrids!==fa(b.state.lightProbeGridArray)?Ze=!0:(ce.outputColorSpace!==Ae||ce.toneMapping!==ye)&&(Tt=!0):(Ze=!0,ce.__version=W.version);let Dt=ce.currentProgram;(Ze===!0||Tt===!0)&&(Dt=Tt===!0?N(W,I,Y,Ae,ye):ls(W,I,Y),G&&W.isNodeMaterial&&G.onUpdateProgram(W,Dt,ce));let An=!1,Rn=!1,Yn=!1,pt=Dt.getUniforms(),$t=ce.uniforms;if(Ee.useProgram(Dt.program)&&(An=!0,Rn=!0,Yn=!0),W.id!==D&&(D=W.id,Rn=!0),An||H!==v){Ee.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),pt.setValue(k,"projectionMatrix",v.projectionMatrix),pt.setValue(k,"viewMatrix",v.matrixWorldInverse);let bt=pt.map.cameraPosition;bt!==void 0&&bt.setValue(k,xt.setFromMatrixPosition(v.matrixWorld)),wt.logarithmicDepthBuffer&&pt.setValue(k,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pt.setValue(k,"isOrthographic",v.isOrthographicCamera===!0),H!==v&&(H=v,Rn=!0,Yn=!0)}if(ce.needsLights&&($e.state.sunShadowMap.length>0&&pt.setValue(k,"sunShadowMap",$e.state.sunShadowMap,tt),$e.state.directionalShadowMap.length>0&&pt.setValue(k,"directionalShadowMap",$e.state.directionalShadowMap,tt),$e.state.spotShadowMap.length>0&&pt.setValue(k,"spotShadowMap",$e.state.spotShadowMap,tt),$e.state.pointShadowMap.length>0&&pt.setValue(k,"pointShadowMap",$e.state.pointShadowMap,tt)),Y.isSkinnedMesh){pt.setOptional(k,Y,"bindMatrix"),pt.setOptional(k,Y,"bindMatrixInverse");let _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),pt.setValue(k,"boneTexture",_t.boneTexture,tt))}Y.isBatchedMesh&&(pt.setOptional(k,Y,"batchingTexture"),pt.setValue(k,"batchingTexture",Y._matricesTexture,tt),pt.setOptional(k,Y,"batchingIdTexture"),pt.setValue(k,"batchingIdTexture",Y._indirectTexture,tt),pt.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&pt.setValue(k,"batchingColorTexture",Y._colorsTexture,tt));let Ct=q.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&A.update(Y,q,Dt),(Rn||ce.receiveShadow!==Y.receiveShadow)&&(ce.receiveShadow=Y.receiveShadow,pt.setValue(k,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&I.environment!==null&&($t.envMapIntensity.value=I.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=sv()),Rn){if(pt.setValue(k,"toneMappingExposure",P.toneMappingExposure),ce.needsLights&&ve($t,Yn),Se&&W.fog===!0&&_e.refreshFogUniforms($t,Se),_e.refreshMaterialUniforms($t,W,he,Me,b.state.transmissionRenderTarget[v.id]),ce.needsLights&&ce.numLightProbeGrids>0){let _t=y,bt=0;for(let zt of b.state.lightProbeGridArray)zt.texture!==null&&(_t.textures[bt]=zt.texture,_t.min[bt]=zt.boundingBox.min,_t.max[bt]=zt.boundingBox.max,_t.resolution[bt]=zt.resolution,_t.intensity[bt]=zt.intensity,bt++);for(let zt in _t)_t[zt].length=bt;$t.probesSH.value=_t.textures,$t.probesMin.value=_t.min,$t.probesMax.value=_t.max,$t.probesResolution.value=_t.resolution,$t.probesIntensity.value=_t.intensity}ur.upload(k,B(ce),$t,tt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ur.upload(k,B(ce),$t,tt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pt.setValue(k,"center",Y.center),pt.setValue(k,"modelViewMatrix",Y.modelViewMatrix),pt.setValue(k,"normalMatrix",Y.normalMatrix),pt.setValue(k,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let _t=W.uniformsGroups;for(let bt=0,zt=_t.length;bt<zt;bt++){let Cn=_t[bt];Ce.update(Cn,Dt),Ce.bind(Cn,Dt)}}return Dt}function ve(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Be(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(v,I,q){let W=Je.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Je.get(v.texture).__webglTexture=I,Je.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let q=Je.get(v);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,q=0){C=v,j=I,z=q;let W=null,Y=!1,Se=!1;if(v){let Ae=Je.get(v);if(Ae.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(k.FRAMEBUFFER,Ae.__webglFramebuffer),se.copy(v.viewport),J.copy(v.scissor),xe=v.scissorTest,Ee.viewport(se),Ee.scissor(J),Ee.setScissorTest(xe),D=-1;return}else if(Ae.__webglFramebuffer===void 0)tt.setupRenderTarget(v);else if(Ae.__hasExternalTextures)tt.rebindTextures(v,Je.get(v.texture).__webglTexture,Je.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let je=v.depthTexture;if(Ae.__boundDepthTexture!==je){if(je!==null&&Je.has(je)&&(v.width!==je.image.width||v.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(v)}}let Re=v.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);let Ue=Je.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ue[I])?W=Ue[I][q]:W=Ue[I],Y=!0):v.samples>0&&tt.useMultisampledRTT(v)===!1?W=Je.get(v).__webglMultisampledFramebuffer:Array.isArray(Ue)?W=Ue[q]:W=Ue,se.copy(v.viewport),J.copy(v.scissor),xe=v.scissorTest}else se.copy(de).multiplyScalar(he).round(),J.copy(We).multiplyScalar(he).round(),xe=qe;if(q!==0&&(W=O),Ee.bindFramebuffer(k.FRAMEBUFFER,W)&&Ee.drawBuffers(v,W),Ee.viewport(se),Ee.scissor(J),Ee.setScissorTest(xe),Y){let Ae=Je.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ae.__webglTexture,q)}else if(Se){let Ae=I;for(let Re=0;Re<v.textures.length;Re++){let Ue=Je.get(v.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Ue.__webglTexture,q,Ae)}}else if(v!==null&&q!==0){let Ae=Je.get(v.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,q)}D=-1};function ke(v){let I=Je.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=wt.textureFormatReadable(v.format),I.__typeReadable=wt.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,q,W,Y,Se,He,Ae=0){if(!(v&&v.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Je.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&He!==void 0&&(Re=Re[He]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ue=Ee.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Re);try{let je=v.textures[Ae],ot=je.format,Fe=je.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let lt=ke(je);if(lt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-W&&q>=0&&q<=v.height-Y&&k.readPixels(I,q,W,Y,be.convert(ot),be.convert(Fe),Se)}finally{Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(v,I,q,W,Y,Se,He,Ae=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Je.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&He!==void 0&&(Re=Re[He]),Array.isArray(Re)&&(Re=Re[0]),Re)if(I>=0&&I<=v.width-W&&q>=0&&q<=v.height-Y){let Ue=Ee.getBoundFramebuffer(k.READ_FRAMEBUFFER);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Re);let je=v.textures[Ae],ot=je.format,Fe=je.type;v.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ae);let lt=ke(je);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(I,q,W,Y,be.convert(ot),be.convert(Fe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Ue);let ye=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Uh(k,ye,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ee),k.deleteSync(ye),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,q=0){let W=Math.pow(2,-q),Y=Math.floor(v.image.width*W),Se=Math.floor(v.image.height*W),He=I!==null?I.x:0,Ae=I!==null?I.y:0;tt.setTexture2D(v,0),Ee.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,He,Ae,Y,Se),Ee.unbindTexture()},this.copyTextureToTexture=function(v,I,q=null,W=null,Y=0,Se=0){let He,Ae,Re,Ue,je,ot,Fe,lt,ee,ye=v.isCompressedTexture?v.mipmaps[Se]:v.image;if(q!==null)He=q.max.x-q.min.x,Ae=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,Ue=q.min.x,je=q.min.y,ot=q.isBox3?q.min.z:0;else{let pt=Math.pow(2,-Y);He=Math.floor(v.width*pt),Ae=Math.floor(v.height*pt),v.isDataArrayTexture?Re=ye.depth:v.isData3DTexture?Re=Math.floor(ye.depth*pt):Re=1,Ue=0,je=0,ot=0}W!==null?(Fe=W.x,lt=W.y,ee=W.z):(Fe=0,lt=0,ee=0);let Xe=be.convert(I.format),De=be.convert(I.type),ce;I.isData3DTexture?(tt.setTexture3D(I,0),ce=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(tt.setTexture2DArray(I,0),ce=k.TEXTURE_2D_ARRAY):(tt.setTexture2D(I,0),ce=k.TEXTURE_2D),Ee.activeTexture(k.TEXTURE0),Ee.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),Ee.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Ee.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);let $e=Ee.getParameter(k.UNPACK_ROW_LENGTH),Ze=Ee.getParameter(k.UNPACK_IMAGE_HEIGHT),Tt=Ee.getParameter(k.UNPACK_SKIP_PIXELS),Dt=Ee.getParameter(k.UNPACK_SKIP_ROWS),An=Ee.getParameter(k.UNPACK_SKIP_IMAGES);Ee.pixelStorei(k.UNPACK_ROW_LENGTH,ye.width),Ee.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye.height),Ee.pixelStorei(k.UNPACK_SKIP_PIXELS,Ue),Ee.pixelStorei(k.UNPACK_SKIP_ROWS,je),Ee.pixelStorei(k.UNPACK_SKIP_IMAGES,ot);let Rn=v.isDataArrayTexture||v.isData3DTexture,Yn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let pt=Je.get(v),$t=Je.get(I),Ct=Je.get(pt.__renderTarget),_t=Je.get($t.__renderTarget);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,Ct.__webglFramebuffer),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let bt=0;bt<Re;bt++)Rn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.get(v).__webglTexture,Y,ot+bt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.get(I).__webglTexture,Se,ee+bt)),k.blitFramebuffer(Ue,je,Ue+He,je+Ae,Fe,lt,Fe+He,lt+Ae,k.DEPTH_BUFFER_BIT,k.NEAREST);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||v.isRenderTargetTexture||Je.has(v)){let pt=Je.get(v),$t=Je.get(I);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,F),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let Ct=0;Ct<Re;Ct++)Rn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,pt.__webglTexture,Y,ot+Ct):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,Y),Yn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.__webglTexture,Se,ee+Ct):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$t.__webglTexture,Se),Y!==0?k.blitFramebuffer(Ue,je,Ue+He,je+Ae,Fe,lt,Fe+He,lt+Ae,k.COLOR_BUFFER_BIT,k.NEAREST):Yn?k.copyTexSubImage3D(ce,Se,Fe,lt,ee+Ct,Ue,je,He,Ae):k.copyTexSubImage2D(ce,Se,Fe,lt,Ue,je,He,Ae);Ee.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Yn?v.isDataTexture||v.isData3DTexture?k.texSubImage3D(ce,Se,Fe,lt,ee,He,Ae,Re,Xe,De,ye.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(ce,Se,Fe,lt,ee,ye.width,ye.height,Re,Xe,ye.data):k.texSubImage3D(ce,Se,Fe,lt,ee,He,Ae,Re,Xe,De,ye):v.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Fe,lt,He,Ae,Xe,De,ye.data):v.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Fe,lt,ye.width,ye.height,Xe,ye.data):k.texSubImage2D(k.TEXTURE_2D,Se,Fe,lt,He,Ae,Xe,De,ye);Ee.pixelStorei(k.UNPACK_ROW_LENGTH,$e),Ee.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ze),Ee.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),Ee.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),Ee.pixelStorei(k.UNPACK_SKIP_IMAGES,An),Se===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&k.generateMipmap(ce),Ee.unbindTexture()},this.initRenderTarget=function(v){Je.get(v).__webglFramebuffer===void 0&&tt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?tt.setTextureCube(v,0):v.isData3DTexture?tt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?tt.setTexture2DArray(v,0):tt.setTexture2D(v,0),Ee.unbindTexture()},this.resetState=function(){j=0,z=0,C=null,Ee.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Kt=2400,gi={x:-640,z:-380,l:1440},Di=(n,e,t)=>new X(n,e,t),ut={uTemps:{value:0},uPasse:{value:0},uSoleil:{value:Di(.4,.6,.7)},uCoulSoleil:{value:Di(3,2.8,2.5)},uCiel:{value:Di(.4,.55,.8)},uSolAmb:{value:Di(.12,.11,.08)},uBrume:{value:Di(.6,.7,.85)},uBrumeS:{value:Di(1,.85,.6)},uBrumeK:{value:42e-5},uSmog:{value:0},uSmogC:{value:Di(.45,.38,.28)},uNuit:{value:0},uExpo:{value:1},uNeige:{value:400},uSaison:{value:new Pt(0,1,0,0)},uP:{value:Di(0,0,0)},uPlafond:{value:null},uOmbreT:{value:null},uOmbreM:{value:new Et},uOmbreOn:{value:0},uLieuCam:{value:Di(0,0,1)},uGel:{value:0}},_d=`
precision highp float; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform float uTemps, uBrumeK, uSmog, uNuit, uExpo, uNeige, uOmbreOn, uGel; uniform int uPasse;
uniform vec3 uSoleil, uCoulSoleil, uCiel, uSolAmb, uBrume, uBrumeS, uSmogC, uP; uniform vec4 uSaison;
uniform sampler2D uPlafond; uniform sampler2DShadow uOmbreT; uniform mat4 uOmbreM;
#define T ${Kt.toFixed(1)}
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
float plafond(vec3 p){ return smoothstep(-5.,2.5, p.y-texture(uPlafond,p.xz/T+.5).r); }
float ombrePres(vec3 p, vec3 n){
  if(uOmbreOn<.5||uPasse==2) return 1.;
  vec4 q=uOmbreM*vec4(p+n*.35,1.); vec3 c=q.xyz*.5+.5; vec2 b=abs(c.xy-.5); float d=max(b.x,b.y); if(d>.495||c.z>1.) return 1.;
  float s=0.; const float e=1./2048.;
  for(int i=0;i<4;i++){ vec2 o=vec2(float(i&1)-.5,float(i>>1)-.5)*1.5*e; s+=texture(uOmbreT,vec3(c.xy+o,c.z-.0006)); }
  return mix(s*.25,1.,smoothstep(.42,.495,d));
}
vec3 eclaire(vec3 alb, vec3 n, float om, float ao, float trans){
  float l=dot(n,uSoleil), d=max(l,0.)*(1.-trans*.4)+trans*max(.5+.5*l,0.)*.45;
  vec3 amb=mix(uSolAmb,uCiel,.5+.5*n.y)*ao;
  return alb*(uCoulSoleil*d*om+amb);
}
vec3 brume(vec3 c, vec3 p){
  vec3 v=p-cameraPosition; float d=length(v); v/=d; float s=pow(max(dot(v,uSoleil),0.),6.);
  float k=1.-exp(-d*uBrumeK*(1.+uP.x*.8)*exp(-max(p.y,0.)*.0011)); c=mix(c,mix(uBrume,uBrumeS,s*.75),clamp(k,0.,.94));
  // nappe de pollution pos\xE9e au fond de la vall\xE9e
  float y0=cameraPosition.y, y1=p.y, H=46.; float e=abs(y1-y0)<1.?exp(-max(y0,0.)/H):H*(exp(-max(min(y0,y1),0.)/H)-exp(-max(max(y0,y1),0.)/H))/abs(y1-y0);
  float g=1.-exp(-d*e*uSmog*.0042); return mix(c,uSmogC*(.35+.65*dot(uBrume,vec3(.33)))*1.15,g*.82);
}
vec4 sortie(vec3 c){
  if(uPasse==2) return vec4(c,1.);
  c*=uExpo; c=c*(2.51*c*.62+.03)/(c*(2.43*c*.62+.59)+.14);
  float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.09); return vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);
}
`;function Gn(n){return new ln({glslVersion:$i,side:n.side??di,transparent:!!n.transparent,depthWrite:n.depthWrite??!0,alphaToCoverage:!!n.a2c,uniforms:{...ut,...n.uniforms||{}},defines:n.defines||{},vertexShader:_d+n.vs,fragmentShader:_d+`layout(location=0) out vec4 sort;
`+n.fs})}async function Ni(n){let e=await fetch(n);if(!e.ok)throw new Error(n);return createImageBitmap(await e.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}function Zc(n,e=n.width,t=n.height){let i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0});return s.drawImage(n,0,0,e,t),s.getImageData(0,0,e,t).data}async function fr(n,e,t,i){let s=e.length,r=new Uint8Array(t*t*4*s);await Promise.all(e.map(async(c,o)=>{let l=await Ni(`${n}${c}.webp`);r.set(Zc(l,t,t),o*t*t*4),l.close()}));let a=new ms(r,t,t,s);return a.format=Un,a.wrapS=a.wrapT=Zs,a.minFilter=gn,a.magFilter=Gt,a.generateMipmaps=!0,a.anisotropy=i,a.needsUpdate=!0,a}function Wn(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Xt=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},tn=(n,e,t)=>n+(e-n)*t;function ml(n,e={},t={}){return new ln({glslVersion:$i,side:n.side,transparent:n.transparent,depthWrite:n.depthWrite,alphaToCoverage:n.alphaToCoverage,uniforms:{...n.uniforms,...e},defines:{...n.defines,...t},vertexShader:n.vertexShader,fragmentShader:n.fragmentShader})}var It=1024,yd=384,Jc=12e3;async function Md(n,e){let[t,i]=await Promise.all([Ni("a/relief.webp"),Ni("a/loin.webp")]),s=(ie,pe,de,We)=>{let qe=Zc(ie),Oe=new Float32Array(pe*pe);for(let Ke=0;Ke<pe*pe;Ke++)Oe[Ke]=de+(qe[Ke*4]*256+qe[Ke*4+1])/65535*(We-de);return Oe},r=s(t,It,-20,560),a=s(i,yd,-300,1e3),c=(ie,pe,de)=>(We,qe)=>{let Oe=Math.max(0,Math.min(pe-1.001,(We/de+.5)*pe-.5)),Ke=Math.max(0,Math.min(pe-1.001,(qe/de+.5)*pe-.5)),Qe=Oe|0,Ft=Ke|0,rt=Oe-Qe,xt=Ke-Ft,Lt=Ft*pe+Qe;return(ie[Lt]*(1-rt)+ie[Lt+1]*rt)*(1-xt)+(ie[Lt+pe]*(1-rt)+ie[Lt+pe+1]*rt)*xt},o=c(r,It,Kt),l=c(a,yd,Jc),u=new Uint8Array(It*It*4),d=Kt/It;for(let ie=0;ie<It;ie++)for(let pe=0;pe<It;pe++){let de=ie*It+pe,We=(r[ie*It+Math.min(It-1,pe+1)]-r[ie*It+Math.max(0,pe-1)])/(2*d),qe=(r[Math.min(It-1,ie+1)*It+pe]-r[Math.max(0,ie-1)*It+pe])/(2*d),Oe=1/Math.hypot(We,1,qe),Ke=5,Qe=(r[ie*It+Math.min(It-1,pe+Ke)]+r[ie*It+Math.max(0,pe-Ke)]+r[Math.min(It-1,ie+Ke)*It+pe]+r[Math.max(0,ie-Ke)*It+pe])/4-r[de];u[de*4]=(-We*Oe*.5+.5)*255,u[de*4+1]=Oe*255,u[de*4+2]=(-qe*Oe*.5+.5)*255,u[de*4+3]=Math.max(0,Math.min(255,150-Qe*9))}let h=new hi(u,It,It);h.magFilter=Gt,h.minFilter=gn,h.generateMipmaps=!0,h.anisotropy=e,h.needsUpdate=!0;let f=new Uint16Array(It*It);for(let ie=0;ie<It*It;ie++)f[ie]=qr.toHalfFloat(r[ie]);let x=new hi(f,It,It,or,fn);x.magFilter=x.minFilter=Gt,x.needsUpdate=!0;let _=n>1?1024:512,m=[0,1,2,3,4,5,6,7],[p,M]=await Promise.all([fr("a/s",m,_,e),fr("a/s",m.map(ie=>ie+"n"),_,e)]),w=ie=>{let pe=document.createElement("canvas");return pe.width=pe.height=ie,pe},y=w(1024),E=w(2048),b=ie=>{let pe=new zr(ie);return pe.flipY=!1,pe.anisotropy=e,pe.premultiplyAlpha=!1,pe},g=b(y),T=b(E),L=Gn({uniforms:{uNor:{value:h},uSol:{value:p},uSolN:{value:M},uMonde:{value:g},uLocal:{value:T},uLoin:{value:0}},vs:"out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fs:`
in vec3 vP; uniform sampler2D uNor,uMonde,uLocal; uniform sampler2DArray uSol,uSolN; uniform float uLoin;
vec3 sg(vec3 c){ return pow(c,vec3(2.2)); }
void main(){
  if(uPasse==2 && vP.y<-.4) discard;
  vec2 uv=vP.xz/T+.5; vec4 nt; vec3 n;
  if(uLoin>.5){ if(max(abs(vP.x),abs(vP.z))<T*.5-6.) discard; n=normalize(cross(dFdx(vP),dFdy(vP))); if(n.y<0.)n=-n; nt=vec4(0,0,0,.6);} 
  else { nt=texture(uNor,uv); n=normalize(vec3(nt.x*2.-1.,max(nt.y,.02),nt.z*2.-1.)); }
  vec4 mo=uLoin>.5?vec4(smoothstep(330.,200.,vP.y)*smoothstep(.62,.8,n.y)*.8,0,0,1):texture(uMonde,uv);
  vec2 lu=(vP.xz-vec2(${gi.x}.,${gi.z}.))/${gi.l}.; vec4 lo=(any(lessThan(lu,vec2(0)))||any(greaterThan(lu,vec2(1)))||uLoin>.5)?vec4(0):texture(uLocal,lu);
  float dist=length(vP-cameraPosition), pres=1.-smoothstep(90.,420.,dist);
  float b1=fbm(vP.xz*.012), b2=vn(vP.xz*.11), b3=vn(vP.xz*.55); float y=vP.y+(b1-.5)*70.;
  float raide=1.-n.y;
  float roche=smoothstep(.27,.43,raide+(b2-.5)*.14+(b1-.5)*.1)*(1.-mo.g), eboulis=smoothstep(255.,345.,y)*(1.-roche)*.85+smoothstep(.2,.3,raide+(b2-.5)*.12)*(1.-roche)*.35;
  eboulis*=1.-mo.g;
  // mati\xE8res, chacune \xE0 deux \xE9chelles
  vec2 g=vP.xz; float e1=1./15., e2=1./73.;
  vec3 dH=texture(uSol,vec3(g*e1,0.)).rgb, dA=texture(uSol,vec3(g*e2,1.)).rgb;
  vec2 pr=abs(n.x)>abs(n.z)?vec2(vP.z,vP.y):vec2(vP.x,vP.y);
  vec3 dR=texture(uSol,vec3(pr/46.,2.)).rgb, dR2=texture(uSol,vec3(pr.yx/171.,2.)).rgb, dE=texture(uSol,vec3(g/13.,3.)).rgb;
  float k=1./.4627;
  // herbe selon la saison, jaunie l\xE0 o\xF9 l'on pi\xE9tine trop
  vec3 cPre=uSaison.x*vec3(.375,.435,.215)+uSaison.y*vec3(.335,.395,.195)+uSaison.z*vec3(.47,.405,.235)+uSaison.w*vec3(.42,.385,.27);
  vec3 cAlp=uSaison.x*vec3(.425,.43,.27)+uSaison.y*vec3(.41,.42,.245)+uSaison.z*vec3(.50,.395,.235)+uSaison.w*vec3(.46,.40,.27);
  float fane=clamp(mix(uP.y,uP.x,step(-120.,vP.x)*step(vP.y,60.))*1.35-.25,0.,1.)*smoothstep(.25,.75,b1*.6+b2*.5+.05);
  vec3 herbe=mix(cPre,cAlp,smoothstep(60.,240.,y)); herbe=mix(herbe,vec3(.50,.43,.29),fane*.85); herbe*=.80+.34*b1+.16*b2; herbe=mix(herbe,herbe*vec3(1.12,1.02,.86),smoothstep(.4,.7,vn(vP.xz*.021+40.)));
  vec3 c=herbe*mix(vec3(1.),dH*k,.35+.5*pres)*mix(vec3(1.),dA*k,.55);
  c=mix(c,vec3(.235,.245,.135)*mix(1.,dH.g*k,.8),mo.r*.88*(1.-roche*.7));                         // sous-bois
  c=mix(c,vec3(.55,.535,.50)*dE*k,clamp(eboulis,0.,1.)*(1.-mo.r*.8));
  vec3 cR=vec3(.565,.55,.52)*mix(vec3(1.),dR*k,.85)*mix(vec3(1.),dR2*k,.75); cR*=.80+.4*vn(vec2(vP.y*.07,b1*3.)); cR=mix(cR,vec3(.36,.39,.22),smoothstep(.55,.8,b2+b1*.4-raide*.7)*smoothstep(330.,200.,y)*.7);
  c=mix(c,cR,roche);
  // rives, sable, chemins, routes, pav\xE9s
  c=mix(c,vec3(.52,.49,.42)*dE*k,smoothstep(1.1+b3*.7,.1,vP.y)*step(-60.,-vP.x)*(1.-uLoin));
  vec3 grav=texture(uSol,vec3(g/7.,7.)).rgb, asp=texture(uSol,vec3(g/9.,5.)).rgb, pav=texture(uSol,vec3(g/5.5,6.)).rgb;
  float bord=(b3-.5)*.35+(b2-.5)*.25;
  float wC=smoothstep(.3,.62,lo.b+bord), wR=smoothstep(.36,.56,lo.r+bord*.35), wP=smoothstep(.36,.56,lo.g+bord*.3), wS=smoothstep(.3,.6,mo.b+bord*.5);
  c=mix(c,vec3(.62,.57,.48)*grav*k,wC); c=mix(c,vec3(.80,.73,.58)*mix(vec3(1),grav*k,.5),wS); c=mix(c,vec3(.34,.34,.345)*mix(vec3(1.),asp*k,.35),wR); c=mix(c,vec3(.55,.52,.48)*pav*k,wP);
  // relief fin
  vec3 dn=vec3(0.); if(pres>.01){ vec3 a=texture(uSolN,vec3(g*e1,0.)).xyz*(1.-roche); a+=texture(uSolN,vec3(pr/46.,2.)).xyz*roche; float w=max(wR,max(wC,wP));
    a=mix(a,wP>.5?texture(uSolN,vec3(g/5.5,6.)).xyz:wR>.5?texture(uSolN,vec3(g/9.,5.)).xyz:texture(uSolN,vec3(g/7.,7.)).xyz,w); dn=vec3(a.x-.5,0.,a.y-.5); }
  vec3 rn=texture(uSolN,vec3(pr/46.,2.)).xyz-.5; vec3 nf=normalize(n+dn*vec3(1.1,0,-1.1)*pres+roche*(abs(n.x)>abs(n.z)?vec3(0,rn.y,rn.x):vec3(rn.x,rn.y,0))*1.5);
  // neige
  float ns=smoothstep(uNeige-34.,uNeige+34.,y+b2*16.+mo.g*24.); ns*=smoothstep(.60,.36,raide+(b2-.5)*.18-(b3-.5)*.1); ns*=1.-.55*mo.r*(1.-pres*.5);
  float deg=max(max(wR,wP)*.86,wC*.45); ns*=1.-deg*smoothstep(-200.,60.,uNeige+160.); ns=clamp(ns,0.,1.);
  vec3 dN=texture(uSol,vec3(g/21.,4.)).rgb; vec3 cN=vec3(.90,.925,.96)*mix(vec3(1.),dN*k,.35); cN=mix(cN,vec3(.66,.63,.58),clamp(uP.y*1.2-.35,0.,.75)*(.5+.5*b2));
  c=mix(sg(clamp(c,0.,1.)),sg(clamp(cN,0.,1.)),ns); nf=normalize(mix(nf,n+vec3((b3-.5)*.12,0,(b2-.5)*.12),ns*.8));
  float ao=mix(.62,1.,nt.a*1.15)*(1.-.45*mo.r*pres);
  float om=uLoin>.5?1.:plafond(vP)*ombrePres(vP,n); om*=1.-.6*mo.r*(1.-ns*.3)*smoothstep(60.,260.,dist);
  vec3 l=eclaire(c,nf,om,min(ao,1.),ns*.25);
  if(ns>.3&&pres>.1){ float s=pow(max(dot(reflect(normalize(vP-cameraPosition),nf),uSoleil),0.),40.); l+=uCoulSoleil*s*.05*ns*om; }
  sort=sortie(brume(l,vP));
}`}),P=n>1?560:n>0?400:280,U=(ie,pe)=>{let de=[],We=0;for(let Oe=0;Oe<P;Oe++){let Ke=-Kt/2+(Oe+.5)/P*Kt,Qe=1+1.7*(1-Xt(ie-260,ie,Ke)*(1-Xt(pe,pe+260,Ke)));de.push(Qe),We+=Qe}let qe=[-Kt/2];for(let Oe=0;Oe<P;Oe++)qe.push(qe[Oe]+de[Oe]/We*Kt);return qe},G=U(-560,620),O=U(-160,420),F=new Ai,V=7;for(let ie=0;ie<V;ie++)for(let pe=0;pe<V;pe++){let de=Math.round(pe*P/V),We=Math.round((pe+1)*P/V),qe=Math.round(ie*P/V),Oe=Math.round((ie+1)*P/V),Ke=We-de+1,Qe=Oe-qe+1,Ft=new Float32Array(Ke*Qe*3),rt=new Uint16Array((Ke-1)*(Qe-1)*6),xt=0;for(let vt=qe;vt<=Oe;vt++)for(let Rt=de;Rt<=We;Rt++)Ft[xt++]=G[Rt],Ft[xt++]=o(G[Rt],O[vt])-(Rt===0||vt===0||Rt===P||vt===P?40:0),Ft[xt++]=O[vt];xt=0;for(let vt=0;vt<Qe-1;vt++)for(let Rt=0;Rt<Ke-1;Rt++){let k=vt*Ke+Rt;rt[xt++]=k,rt[xt++]=k+Ke,rt[xt++]=k+1,rt[xt++]=k+1,rt[xt++]=k+Ke,rt[xt++]=k+Ke+1}let Lt=new sn;Lt.setAttribute("position",new kt(Ft,3)),Lt.setIndex(new kt(rt,1));let nn=new Wt(Lt,L);nn.matrixAutoUpdate=!1,F.add(nn)}let j=ml(L,{uLoin:{value:1}}),z=170,C=new Float32Array((z+1)**2*3),D=[],H=0;for(let ie=0;ie<=z;ie++)for(let pe=0;pe<=z;pe++){let de=(pe/z-.5)*Jc*.98,We=(ie/z-.5)*Jc*.98;if(C[H++]=de,C[H++]=l(de,We),C[H++]=We,pe<z&&ie<z){let qe=ie*(z+1)+pe;D.push(qe,qe+z+1,qe+1,qe+1,qe+z+1,qe+z+2)}}let se=new sn;se.setAttribute("position",new kt(C,3)),se.setIndex(D);let J=new Wt(se,j);J.matrixAutoUpdate=!1;let xe=new Jt(512,512,{type:fn,format:or,depthBuffer:!1,magFilter:Gt,minFilter:Gt});ut.uPlafond.value=xe.texture;let Z=new ln({glslVersion:$i,uniforms:{uH:{value:x},uS:{value:new X}},depthTest:!1,vertexShader:"out vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; in vec2 u; uniform sampler2D uH; uniform vec3 uS; out vec4 o; void main(){ vec2 d=normalize(uS.xz); float t=uS.y/length(uS.xz), m=-500., s=7.; for(int i=0;i<60;i++){ vec2 q=u+d*s/${Kt}.; if(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))) break; m=max(m,textureLod(uH,q,0.).r-s*t); s*=1.075; s+=3.; } o=vec4(m,0,0,1); }`}),te=new gs;te.add(new Wt(new Ci(2,2),Z));let ue=new _s,Me=new X;function he(ie,pe){if(!pe&&Me.distanceTo(ut.uSoleil.value)<.012)return;Me.copy(ut.uSoleil.value),Z.uniforms.uS.value.copy(Me);let de=ie.getRenderTarget();ie.setRenderTarget(xe),ie.render(te,ue),ie.setRenderTarget(de)}return{hauteur:o,blocs:F,horizon:J,ombres:he,cMonde:y,cLocal:E,tMonde:g,tLocal:T,tH:x,tN:h}}function bd(){let n={value:new X},e={value:new X},t={value:.45},i={value:new X(1,1,1)},s=Gn({side:cn,depthWrite:!1,uniforms:{uCiel1:n,uCiel2:e,uNuages:t,uCoulN:i},vs:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fs:`in vec3 vD; uniform vec3 uCiel1,uCiel2,uCoulN; uniform float uNuages;
void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); float s=max(dot(d,uSoleil),0.);
  vec3 c=mix(uCiel2,uCiel1,1.-exp(-h*3.6)); c=mix(c,uBrume,exp(-h*13.)); c=mix(c,uBrumeS,pow(s,7.)*exp(-h*3.)*.62);
  if(uNuit<.9){ float dq=smoothstep(.99965,.99985,dot(d,uSoleil)); c+=uCoulSoleil*(dq*8.+pow(s,340.)*.55+pow(s,28.)*.05)*(1.-uNuit); }
  if(uNuit>.02&&uPasse==0){ vec3 g=d*210.; vec2 q=floor(g.xz/(.4+d.y)*1.0); float e=h1(q); vec2 f=fract(g.xz/(.4+d.y))-.5; c+=vec3(.8,.88,1.)*step(.985,e)*smoothstep(.22,.0,length(f))*uNuit*h*1.6*(1.-min(uSmog,.95)); float vl=fbm(vec2(d.x*2.+d.z,d.z*2.2-d.x)*2.1); c+=vec3(.10,.11,.16)*smoothstep(.45,.8,vl)*smoothstep(.55,0.,abs(d.x*.6-d.z*.5+.1))*uNuit*(1.-min(uSmog*1.4,1.)); }
  if(d.y>.015){ vec2 p=d.xz/(d.y+.09)*1.15+uTemps*.0035*vec2(1.,.35); float a=fbm(p+fbm(p*1.9)*.6), b=fbm(p+uSoleil.xz*.12+fbm(p*1.9)*.6); float k=smoothstep(1.-uNuages,1.-uNuages+.34,a)*smoothstep(.015,.17,d.y);
    float l=clamp(.72+(a-b)*3.2,0.25,1.25); vec3 cn=mix(uCiel2*.75,uCoulN,l); c=mix(c,cn,k*.9); }
  c=mix(c,uSmogC*(.35+.65*dot(uBrume,vec3(.33)))*1.1,min(uSmog,1.)*exp(-h*5.)*.7);
  sort=sortie(c); }`}),r=new Wt(new Hr(1,40,24),s);r.frustumCulled=!1,r.renderOrder=10;let a=[{e:-8,sol:[.1,.15,.3],c1:[.006,.011,.032],c2:[.02,.032,.07],br:[.022,.032,.062],bs:[.03,.04,.07],amb:[.035,.052,.115],n:[.05,.06,.09]},{e:-1,sol:[.55,.24,.1],c1:[.045,.075,.19],c2:[.3,.2,.24],br:[.26,.2,.26],bs:[.95,.42,.18],amb:[.13,.15,.26],n:[.55,.33,.3]},{e:6,sol:[3.1,1.6,.72],c1:[.1,.19,.43],c2:[.55,.47,.46],br:[.55,.47,.48],bs:[1.35,.8,.42],amb:[.24,.29,.43],n:[1.15,.86,.7]},{e:22,sol:[4.1,3.2,2.25],c1:[.1,.25,.6],c2:[.44,.57,.76],br:[.52,.61,.74],bs:[1.02,.92,.76],amb:[.25,.35,.55],n:[1.2,1.14,1.08]},{e:60,sol:[4.3,3.85,3.2],c1:[.085,.23,.62],c2:[.4,.58,.82],br:[.5,.63,.8],bs:[.82,.86,.86],amb:[.27,.39,.62],n:[1.25,1.25,1.25]}],c=(d,h,f,x)=>x.set(tn(d[0],h[0],f),tn(d[1],h[1],f),tn(d[2],h[2],f)),o=new X(-.45,.62,.64).normalize(),l=new X;function u(d,h,f,x){let _=h.x*46+h.y*58+h.z*38+h.w*28,m=.86,p;if(d<m){let L=d/m;p=-3+(_+3)*Math.pow(Math.sin(Math.PI*(.035+.965*L)),.8),L>.5&&(p=Math.min(p,tn(-4,_*1.2,(1-L)*2)))}else{let L=(d-m)/(1-m);p=-4-16*Math.sin(Math.PI*L),L>.5&&(p=Math.max(p,tn(-20,-3,(L-.5)*2)))}let M=tn(-1.05,1.45,Math.min(d/m,1)),w=p*Math.PI/180;l.set(-Math.sin(M)*Math.cos(w),Math.sin(w),Math.cos(M)*Math.cos(w));let y=Xt(1,-7,p);ut.uNuit.value=y,p>-1.5?ut.uSoleil.value.copy(l).setY(Math.max(l.y,.03)).normalize():ut.uSoleil.value.copy(l).setY(.03).normalize().lerp(o,Xt(-1.5,-7,p)).normalize();let E=0;for(;E<a.length-2&&p>a[E+1].e;)E++;let b=a[E],g=a[E+1],T=Math.max(0,Math.min(1,(p-b.e)/(g.e-b.e)));return c(b.sol,g.sol,T,ut.uCoulSoleil.value).multiplyScalar(1-x*.55),c(b.c1,g.c1,T,n.value),c(b.c2,g.c2,T,e.value),c(b.br,g.br,T,ut.uBrume.value),c(b.bs,g.bs,T,ut.uBrumeS.value).lerp(ut.uBrume.value,x*.7),c(b.amb,g.amb,T,ut.uCiel.value).multiplyScalar(1+h.w*.22),c(b.n,g.n,T,i.value).multiplyScalar(1-x*.3),ut.uSolAmb.value.set(.42,.4,.32).multiplyScalar(ut.uCiel.value.y*(1+h.w*.9)),ut.uExpo.value=tn(.74,1.75,y),t.value=tn(.42,.8,x)+h.z*.08,ut.uSmog.value=f,ut.uBrumeK.value=36e-5+x*5e-4+h.z*12e-5+f*2e-4,y}return{dome:r,regler:u}}function Sd(n,e){let t=new Jt(16,16,{type:fn,samples:0});t.texture.generateMipmaps=!1;let i={value:t.texture},s={value:new Et},r=Gn({uniforms:{uRef:i,uRefM:s,uH:{value:n.tH},uSillages:{value:Array.from({length:6},()=>new Pt(0,0,0,0))}},vs:"out vec3 vP; out vec4 vR; uniform mat4 uRefM; void main(){ vP=position; vR=uRefM*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fs:`in vec3 vP; in vec4 vR; uniform sampler2D uRef,uH; uniform vec4 uSillages[6];
float vag(vec2 p){ float t=uTemps; return vn(p*.23+vec2(t*.25,t*.13))*.55+vn(p*.71-vec2(t*.4,-t*.27))*.3+vn(p*1.9+vec2(-t*.6,t*.5))*.15; }
void main(){ float fond=-texture(uH,vP.xz/T+.5).r; if(fond<-.02) discard;
  vec3 V=normalize(cameraPosition-vP); float dist=length(cameraPosition-vP), fin=1.-smoothstep(120.,900.,dist)*.8; float e=.6;
  float h0=vag(vP.xz), hx=vag(vP.xz+vec2(e,0)), hz=vag(vP.xz+vec2(0,e)); vec2 pe=vec2(h0-hx,h0-hz)/e*.34*fin*(1.-uGel);
  float ecume=0.; for(int i=0;i<6;i++){ vec4 s=uSillages[i]; if(s.w<.01) continue; vec2 q=vP.xz-s.xy, d=vec2(cos(s.z),sin(s.z)); float a=-dot(q,d), b=abs(dot(q,vec2(-d.y,d.x))); if(a>-1.&&a<46.){ float v=abs(b-a*.24); ecume+=s.w*exp(-v*v*1.4)*exp(-a*.05)*.75+s.w*exp(-b*b*.9)*exp(-a*.09)*.5; pe+=vec2(-d.y,d.x)*sin(v*3.-uTemps*5.)*exp(-a*.06)*exp(-v*.5)*.12*s.w; } }
  vec3 n=normalize(vec3(pe.x,1.,pe.y)); float fr=.02+.98*pow(1.-max(dot(V,n),0.),5.);
  vec2 ru=vR.xy/vR.w+pe*vec2(.10,.16); vec3 refl=texture(uRef,clamp(ru,vec2(.002),vec2(.998))).rgb;
  float p=uP.z, f=max(fond,0.); vec3 prof=mix(vec3(.010,.105,.115),vec3(.075,.085,.028),smoothstep(.15,.85,p)); vec3 bord=mix(vec3(.10,.33,.29),vec3(.20,.19,.07),smoothstep(.2,.85,p));
  vec3 lum=uCoulSoleil*max(uSoleil.y,0.)*plafond(vP+vec3(0,.5,0))*.42+uCiel*.55; vec3 corps=mix(bord,prof,1.-exp(-f*(.30+p*.8)))*lum;
  // nappes d'algues
  float al=smoothstep(.80-p*.52,1.02-p*.42,fbm(vP.xz*.035+uTemps*.004)+.3*exp(-f*.35))*smoothstep(.22,.5,p); vec3 cal=mix(vec3(.16,.22,.045),vec3(.25,.21,.09),vn(vP.xz*.4))*lum*1.1;
  corps=mix(corps,cal,al*.9); fr*=1.-al*.65; fr*=1.-p*.25;
  vec3 c=mix(corps,refl,clamp(fr*1.15,0.,1.)); vec3 H=normalize(uSoleil+V); float om=plafond(vP+vec3(0,1,0)); c+=uCoulSoleil*pow(max(dot(n,H),0.),420.)*2.2*om*(1.-al);
  c=mix(c,vec3(.8)*lum*1.5,clamp(ecume,0.,.8)*(1.-uGel)); c=mix(c,vec3(.62,.70,.70)*lum,smoothstep(.5,.0,f)*.28*(.5+.5*sin(uTemps*.9+vP.x*.2+fbm(vP.xz*.2)*8.))*(1.-uGel));
  if(uGel>.01){ float cr=fbm(vP.xz*.05), fi=smoothstep(.03,.0,abs(vn(vP.xz*.13+cr*2.)-.5))*.35; vec3 g=mix(vec3(.50,.62,.68),vec3(.88,.92,.96),smoothstep(.35,.62,cr))-fi*.2; g=mix(g,vec3(.60,.58,.50),p*.5); vec3 gl=eclaire(pow(g,vec3(2.2)),vec3(0,1,0),om*ombrePres(vP,vec3(0,1,0)),1.,.1); gl=mix(gl,refl,.12+fr*.35*(1.-smoothstep(.4,.6,cr))); c=mix(c,gl,smoothstep(.25,.6,uGel*1.25-.5*fbm(vP.xz*.02)-.012*f)); }
  sort=sortie(brume(c,vP)); if(uPasse!=0) discard; }`}),a=new Ci(720,340,24,12);a.rotateX(-Math.PI/2),a.translate(-318,0,34);let c=new Wt(a,r);c.matrixAutoUpdate=!1;let o=new an,l=0;function u(d,h,f,x){let _=d.getDrawingBufferSize(new gt),m=e>1?.5:.33,p=Math.max(64,_.x*m|0),M=Math.max(64,_.y*m|0);if((t.width!==p||t.height!==M)&&t.setSize(p,M),ut.uGel.value>.97||l++%(e>1?1:2)&&l>3)return;o.projectionMatrix.copy(f.projectionMatrix),o.projectionMatrixInverse.copy(f.projectionMatrixInverse);let w=new Et().makeScale(1,-1,1);o.matrixAutoUpdate=!1,o.matrixWorldAutoUpdate=!1,o.matrixWorld.copy(w).multiply(f.matrixWorld).multiply(new Et().makeScale(1,-1,1)),o.matrixWorldInverse.copy(o.matrixWorld).invert(),s.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse);let y=d.getRenderTarget();c.visible=!1,x(!1),ut.uPasse.value=2,d.setRenderTarget(t),d.clear(),d.render(h,o),d.setRenderTarget(y),ut.uPasse.value=0,x(!0),c.visible=!0}return{lac:c,reflet:u,sillages:r.uniforms.uSillages.value}}var rv=[[7.4256,16.9728],[6.9283,20.1552],[7.6079,14.3208],[7.3261,18.0336]];async function Ed(n,e,t,i){let[s,r]=await Promise.all([Ni("a/arbres.webp"),Ni("a/arbresn.webp")]),a=L=>{let P=new jt(L);return P.flipY=!1,P.premultiplyAlpha=!1,P.generateMipmaps=!0,P.minFilter=gn,P.anisotropy=i,P.needsUpdate=!0,P},c=[5200,10500,19e3][e],o=Wn(77),l=[],u=[],d=0;for(;l.length<c&&d++<c*14;){let L=o()<.52,P=L?(o()-.5)*Kt*.97:-620+o()*1300,U=L?(o()-.5)*Kt*.97:-330+o()*800,G=t(P,U);if(o()>G.d){G.reserve&&o()<.3&&u.push([P,U,G.y]);continue}l.push([P,U,G.y])}let h=Math.min(u.length,[500,900,1500][e]),f=l.length+h,x=new Float32Array(f*4),_=new Float32Array(f*4);for(let L=0;L<f;L++){let[P,U,G]=L<l.length?l[L]:u[L-l.length],O=Xt(330,120,G),F=o()<.16+Xt(120,300,G)*.5,V=(.62+o()*.5)*(.55+.5*O);x.set([P,G-.25,U,V],L*4),_.set([F?3:o()*3|0,o(),o(),L<l.length?1:0],L*4)}let m=new Pi;m.setAttribute("position",new kt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),m.setIndex([0,1,2,0,2,3]);let p=new zn(x,4),M=new zn(_,4);m.setAttribute("iA",p),m.setAttribute("iB",M),m.instanceCount=f;let w={value:new X},y={value:0},E=Gn({side:bn,a2c:!0,uniforms:{uOeil:w,uPres:y,uA:{value:a(s)},uAn:{value:a(r)},uTaille:{value:1}},vs:`in vec4 iA,iB; uniform vec3 uOeil; uniform float uPres; out vec4 vU; out vec2 vL; out vec3 vP; flat out vec4 vI; out float vO; out float vH; 
const vec2 D[4]=vec2[4](${rv.map(L=>`vec2(${L[0]},${L[1]})`).join(",")});
void main(){ if(iB.w<.5){ gl_Position=vec4(2,2,2,1); return; }
  float pres=distance(uOeil,iA.xyz); if(pres<uPres&&uPasse==0){ gl_Position=vec4(2,2,2,1); return; } int k=int(iB.x+.5); vec2 d=D[k]*iA.w; vec3 c=iA.xyz+vec3(0,d.y*.4903,0); vec3 v=normalize(cameraPosition-c); if(uPasse==1) v=uSoleil;
  float el=asin(clamp(v.y,-1.,1.)), az=atan(-v.z,v.x)+iB.y*6.2832; float f=mod(az/6.283185*8.,8.); float a0=floor(f), a1=mod(a0+1.,8.), t=f-a0;
  float r=el>.75+(iB.z-.5)*.2?2.:el>.31+(iB.z-.5)*.16?1.:0.; vec3 dr=normalize(cross(vec3(0,1,0),v)), dh=normalize(cross(v,dr));
  vec3 p=c+dr*position.x*d.x+dh*position.y*d.y; p+=vec3(1,0,.4)*sin(uTemps*1.3+iA.x*.05+iA.z*.07)*.012*d.y*max(position.y+.5,0.); if(uPasse!=1) p+=v*1.2;
  vec2 u=vec2(position.x+.5,.5-position.y); float cy=float(k/2)*3.+r, cx=float(k%2)*8.; vU=vec4((cx+a0+clamp(u.x,.01,.99))/16.,(cy+u.y)/6.,(cx+a1+clamp(u.x,.01,.99))/16.,(cy+u.y)/6.); vL=vec2(t,iB.y*6.2832); vI=vec4(iB.x,iB.y,iB.z,iA.w); vP=p; vH=position.y+.5; vO=plafond(c)*(uPasse==0?ombrePres(iA.xyz+vec3(0,d.y*.8,0)+uSoleil*4.,vec3(0,1,0)):1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fs:`in vec4 vU; in vec2 vL; in vec3 vP; flat in vec4 vI; in float vO; in float vH; uniform sampler2D uA,uAn;
void main(){ float t=smoothstep(.25,.75,vL.x); vec4 c0=texture(uA,vU.xy), c1=texture(uA,vU.zw); float a=mix(c0.a,c1.a,t); 
  vec2 fw=fwidth(vU.xy*vec2(2048.,1920.)); float mip=log2(max(max(fw.x,fw.y),1.)); a=clamp(a*(1.+mip*.34),0.,1.);
  if(uPasse==1){ if(a<.5) discard; sort=vec4(1); return; } if(a<.22) discard;
  vec3 c=mix(c0.rgb*c0.a,c1.rgb*c1.a,t)/max(mix(c0.a,c1.a,t),.02); float flou=1.5*smoothstep(uNeige-30.,uNeige+20.,vP.y); vec3 n=mix(texture(uAn,vU.xy,flou).xyz,texture(uAn,vU.zw,flou).xyz,t)*2.-1.; float bord=smoothstep(.35,.9,length(n)); n=normalize(mix(vec3(0,.35,0),n,bord)); c*=mix(.22,1.,bord); float s=sin(vL.y),k=cos(vL.y); n=vec3(k*n.x-s*n.z,n.y,s*n.x+k*n.z);
  c=pow(c,vec3(2.2))/2.2*1.55; float teinte=vI.z; c*=mix(vec3(.80,.92,.86),vec3(1.22,1.12,.80),teinte);
  if(vI.x>2.5){ vec3 or=vec3(1.0,.60,.12)*dot(c,vec3(1.1))*2.6, bois=vec3(.42,.33,.25)*dot(c,vec3(1.2)); c=mix(c*vec3(1.35,1.4,.85),or,uSaison.z); c=mix(c,bois,uSaison.w); c=mix(c,c*vec3(1.3,1.5,.9),uSaison.x); if(uSaison.w>.5&&a<.22+uSaison.w*.42) discard; }
  float mort=smoothstep(.0,.09,(vP.x>-60.&&vP.y<70.?uP.x:uP.y)*1.05-.30-vI.y*.72); c=mix(c,vec3(.23,.135,.07)*(dot(c,vec3(3.))+.12),mort*.85); if(mort>.6&&a<.62) discard;
  float ns=smoothstep(uNeige-30.,uNeige+20.,vP.y+vI.z*20.)*smoothstep(-.1,.75,n.y+(vI.z-.5)*.5)*(.55+.35*vI.y); c=mix(c,vec3(.70,.76,.84),ns*.8); if(ns>.0) n=normalize(n+vec3(0,ns*.5,0));
  vec3 l=eclaire(c,normalize(n+vec3(0,.25,0)),vO*mix(.55,1.,vH),mix(.45,1.,vH),.55); sort=sortie(brume(l,vP)); sort.a=clamp((a-.22)/.4+.2,0.,1.); }`}),b=new Wt(m,E);b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.renderOrder=2;let g=l.length,T=new Uint8Array(f);return{mesh:b,nombre:f,uOeil:w,uPres:y,couper(L,P,U){for(let G=0;G<f;G++)Math.hypot(x[G*4]-L,x[G*4+2]-P)<U&&(T[G]=1,_[G*4+3]=0);M.needsUpdate=!0},replanter(L){let P=Math.round(h*L);for(let U=g;U<f;U++)_[U*4+3]=U-g<P&&!T[U]?1:0;M.needsUpdate=!0}}}var K={pierre:0,planche:1,bois:2,enduit:3,bardeau:4,tole:5,beton:6,volet:7,vitre:8,uni:9,eau:10,toile:11},Td=[3.2,3,2.6,4,4.2,5,6,1.6,1,1,1,1],Nt=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}quad(e,t,i,s,r,a,c,o=0){let l=this.p.length/3,u=t[0]-e[0],d=t[1]-e[1],h=t[2]-e[2],f=s[0]-e[0],x=s[1]-e[1],_=s[2]-e[2],m=d*_-h*x,p=h*f-u*_,M=u*x-d*f,w=Math.hypot(m,p,M)||1,y=Td[r],E=Math.hypot(u,d,h)/y,b=Math.hypot(f,x,_)/y;this.p.push(...e,...t,...i,...s);for(let T=0;T<4;T++)this.n.push(m/w,p/w,M/w),this.c.push(a[0],a[1],a[2],r+o*.5);let g=c||[e[0]*.37+e[2]*.21,e[1]/y];return this.u.push(g[0],g[1],g[0]+E,g[1],g[0]+E,g[1]+b,g[0],g[1]+b),this.i.push(l,l+1,l+2,l,l+2,l+3),this}tri(e,t,i,s,r){let a=this.p.length/3;this.quad(e,t,i,i,s,r),this.i.length-=3;let c=Td[s];return[e,t,i].forEach((o,l)=>{let u=Math.abs(t[0]-e[0])>Math.abs(t[2]-e[2])?o[0]:o[2];this.u[(a+l)*2]=u/c,this.u[(a+l)*2+1]=o[1]/c}),this}boite(e,t,i,s,r,a,c,o,l={}){let u=[e,t,a],d=[s,t,a],h=[s,r,a],f=[e,r,a],x=[e,t,i],_=[s,t,i],m=[s,r,i],p=[e,r,i];return l.sansZ||(this.quad(u,d,h,f,c,o),this.quad(_,x,p,m,c,o)),l.sansX||(this.quad(d,_,m,h,c,o),this.quad(x,u,f,p,c,o)),l.sansHaut||this.quad(f,h,m,p,l.haut??c,l.colHaut??o),l.bas&&this.quad(x,_,d,u,c,o),this}toit(e,t,i,s,r,a,c,o,l,u=.28,d=[.3,.2,.13]){let h=(e+i)/2,f=(i-e)/2,x=f*a,_=e-c,m=i+c,p=r-c*a,M=t-c*1.1,w=s+c*1.1,y=r+x,E=u;this.quad([m,p+E,w],[m,p+E,M],[h,y+E,M],[h,y+E,w],o,l),this.quad([_,p+E,M],[_,p+E,w],[h,y+E,w],[h,y+E,M],o,l),this.quad([m,p,M],[m,p,w],[h,y,w],[h,y,M],K.planche,[.42,.3,.2]),this.quad([_,p,w],[_,p,M],[h,y,M],[h,y,w],K.planche,[.42,.3,.2]),this.quad([m,p,w],[m,p,M],[m,p+E,M],[m,p+E,w],K.uni,d),this.quad([_,p,M],[_,p,w],[_,p+E,w],[_,p+E,M],K.uni,d);for(let[b,g]of[[w,1],[M,-1]]){let T=g>0?[[_,p,b],[h,y,b],[h,y+E,b],[_,p+E,b]]:[[h,y,b],[_,p,b],[_,p+E,b],[h,y+E,b]],L=g>0?[[h,y,b],[m,p,b],[m,p+E,b],[h,y+E,b]]:[[m,p,b],[h,y,b],[h,y+E,b],[m,p+E,b]];this.quad(...T,K.uni,d),this.quad(...L,K.uni,d)}return y}pignons(e,t,i,s,r,a,c,o){let l=(e+i)/2,u=r+(i-e)/2*a;this.tri([e,r,s],[i,r,s],[l,u,s],c,o),this.tri([i,r,t],[e,r,t],[l,u,t],c,o)}fenetre(e,t,i,s,r,a,c={}){let o=e[1]==="+"?1:-1,l=e[0]==="z",u=(_,m,p)=>l?[t+_*o,i+m,s+p*o]:[s+p*o,i+m,t-_*o],d=c.cadre||[.9,.88,.83],h=(_,m,p,M,w,y,E,b)=>this.quad(u(_,m,w),u(p,m,w),u(p,M,w),u(_,M,w),y,E,[0,0],b),f=r/2,x=.11;if(h(-f-x,-x,f+x,a+x,.035,K.uni,d),h(-f,0,f,a,.05,K.vitre,[Math.abs(t*7.3+i*3.1+s)%1,.5,.5],0),c.nu||(h(-.035,0,.035,a,.065,K.uni,d),a>1.3&&h(-f,a*.62,f,a*.62+.06,.065,K.uni,d)),c.volet)for(let _ of[-1,1]){let m=_<0?-f-x-f*.95:f+x,p=m+f*.95;h(m,-.05,p,a+.05,.09,K.volet,c.volet),this.quad(u(p,-.05,0),u(p,a+.05,0),u(p,a+.05,.09),u(p,-.05,.09),K.volet,c.volet)}if(c.jardi){let _=u(-f,-.32,0),m=u(f,-.02,.3);this.boite(Math.min(_[0],m[0]),_[1],Math.min(_[2],m[2]),Math.max(_[0],m[0]),m[1],Math.max(_[2],m[2]),K.volet,[.35,.22,.14]);let p=5;for(let M=0;M<p;M++){let w=u(-f+r*(M+.5)/p,0,.17),y=.15;this.boite(w[0]-y,w[1]-.06,w[2]-y,w[0]+y,w[1]+.17,w[2]+y,K.uni,M%2?[.72,.1,.12]:[.28,.38,.14])}}return this}balcon(e,t,i,s,r,a,c={}){let o=e[1]==="+"?1:-1,l=e[0]==="z",u=(f,x,_,m,p,M,w,y)=>{let E=r+_*o,b=r+M*o;l?this.boite(f,x,Math.min(E,b),m,p,Math.max(E,b),w,y,{bas:1}):this.boite(Math.min(E,b),x,f,Math.max(E,b),p,m,w,y,{bas:1})},d=c.col||[.4,.26,.16],h=c.mat??K.volet;if(u(t,s-.18,0,i,s,a,c.dalle??K.planche,c.colDalle||d),c.plein)u(t,s,a-.12,i,s+1,a,h,d),c.sansCotes||(u(t,s,0,t+.1,s+1,a,h,d),u(i-.1,s,0,i,s+1,a,h,d));else{u(t,s+.92,a-.12,i,s+1.04,a,K.uni,d);let f=Math.max(3,Math.round((i-t)/.42));for(let x=0;x<=f;x++){let _=t+(i-t-.16)*x/f;u(_,s,a-.08,_+.16,s+.94,a-.02,h,d)}for(let x of[t,i-.08])u(x,s+.1,0,x+.08,s+1.04,a,h,d)}return this}cylindre(e,t,i,s,r,a,c,o,l,u=!0){for(let d=0;d<c;d++){let h=d/c*6.2832,f=(d+1)/c*6.2832,x=[e+Math.cos(h)*s,t,i+Math.sin(h)*s],_=[e+Math.cos(f)*s,t,i+Math.sin(f)*s],m=[e+Math.cos(f)*r,t+a,i+Math.sin(f)*r],p=[e+Math.cos(h)*r,t+a,i+Math.sin(h)*r];this.quad(_,x,p,m,o,l),u&&r>.01&&this.tri(m,p,[e,t+a,i],o,l)}return this}tube(e,t,i,s,r){let a=new X(t[0]-e[0],t[1]-e[1],t[2]-e[2]),c=Math.abs(a.y)>.9*a.length()?new X(1,0,0):new X(0,1,0),o=a.clone().cross(c).setLength(i),l=a.clone().cross(o).setLength(i),u=(h,f,x)=>[h[0]+o.x*f+l.x*x,h[1]+o.y*f+l.y*x,h[2]+o.z*f+l.z*x],d=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let h=0;h<4;h++){let f=d[h],x=d[(h+1)%4];this.quad(u(e,...f),u(e,...x),u(t,...x),u(t,...f),s,r)}return this}geo(){let e=new sn,t=(i,s)=>new kt(new Float32Array(i),s);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("uv",t(this.u,2)),e.setAttribute("coul",t(this.c,4)),e.setIndex(this.i),e}},wd=[[.52,.13,.1],[.16,.3,.2],[.18,.27,.38],[.4,.24,.13],[.62,.52,.38]],Ad=[[.5,.34,.22],[.4,.26,.17],[.58,.42,.29],[.34,.24,.18]],Kc=[[.93,.9,.83],[.9,.85,.74],[.88,.88,.86]],Rd=[[.4,.37,.34],[.45,.4,.35],[.35,.34,.34]];function Es(n){let e=new Nt,{w:t,d:i,et:s=2,pente:r=.46,deb:a=1.5,v:c=0}=n,o=t/2,l=i/2,u=2.75,d=Ad[c%4],h=wd[(c*3+1)%5],f=n.pied??1,x=n.enduit?K.enduit:K.pierre,_=n.enduit?Kc[c%3]:[.6,.57,.52],m=.5+f*u,p=.5+s*u;e.boite(-o-.12,-7,-l-.12,o+.12,m,l+.12,x,_,{haut:K.uni,colHaut:[.3,.25,.2]}),n.enduit&&e.boite(-o-.2,-7,-l-.2,o+.2,.9,l+.2,K.pierre,[.55,.52,.48]),s>f&&e.boite(-o,m,-l,o,p,l,K.bois,d,{sansHaut:1});let M=s>f?K.bois:x,w=s>f?d:_;e.pignons(-o,-l,o,l,p,r,M,w);let y=e.toit(-o,-l,o,l,p,r,a,K.bardeau,Rd[c%3]);for(let b of[l+a*.9,-l-a*.9])for(let g of[-o,0,o]){let T=p+(o-Math.abs(g))*r-.3;e.boite(g-.12,T-.12,Math.min(b,Math.sign(b)*l),g+.12,T+.14,Math.max(b,Math.sign(b)*l),K.uni,[.28,.18,.11],{bas:1})}for(let b=0;b<s;b++){let g=.5+b*u+.85,T=b<f?.12:0,L=Math.max(2,Math.round(t/3.1)),P=Math.max(1,Math.round(i/4));for(let U=0;U<L;U++){let G=-o+t*(U+.5)/L;if(b===0&&U===L>>1){e.quad([G-.55,.5,l+T+.05],[G+.55,.5,l+T+.05],[G+.55,2.65,l+T+.05],[G-.55,2.65,l+T+.05],K.volet,h),e.boite(G-.8,.2,l,G+.8,.5,l+1.1,K.pierre,_),e.boite(G-.8,-.4,l,G+.8,.2,l+1.5,K.pierre,_);continue}b>0?e.fenetre("z+",G,g-.85+.05,l+T,1.15,2.05,{cadre:b<f?void 0:[.86,.8,.7]}):e.fenetre("z+",G,g,l+T,1,1.2,{volet:h,jardi:c%2===0})}for(let U=0;U<L;U++)e.fenetre("z-",o-t*(U+.5)/L,g,-l-T,.95,1.15,{volet:h});for(let U=0;U<P;U++){let G=-l+i*(U+.5)/P;e.fenetre("x+",G,g,o+T,.95,1.15,{volet:h,jardi:b>0&&c%3===0}),e.fenetre("x-",G,g,-o-T,.95,1.15,{volet:h})}b>0&&e.balcon("z+",-o+.1,o-.1,.5+b*u,l+T,1.25,{col:[d[0]*.82,d[1]*.8,d[2]*.78]})}e.fenetre("z+",0,p+.55,l,1.1,1.05,{cadre:[.86,.8,.7]}),t>11&&(e.fenetre("z+",-2.6,p+.4,l,.9,.95,{}),e.fenetre("z+",2.6,p+.4,l,.9,.95,{}));let E=o*.45;if(e.boite(E-.4,p,-l*.4-.4,E+.4,y+1.1,-l*.4+.4,K.pierre,[.6,.56,.5]),e.boite(E-.55,y+1.1,-l*.4-.55,E+.55,y+1.25,-l*.4+.55,K.pierre,[.4,.38,.36]),n.boutique){let b=[[.62,.12,.1],[.1,.3,.22],[.12,.22,.42],[.72,.5,.14]][c%4];e.quad([-o+.3,.5,l+.2],[o-.3,.5,l+.2],[o-.3,2.7,l+.2],[-o+.3,2.7,l+.2],K.vitre,[.2,.9,.5]);for(let T=-o+.3;T<o;T+=(t-.6)/3-.001)e.boite(T-.07,.4,l+.12,T+.07,2.8,l+.32,K.uni,b);e.boite(-o+.2,2.7,l+.1,o-.2,3.25,l+.36,K.uni,b);let g=10;for(let T=0;T<g;T++){let L=-o+.2+(t-.4)*T/g,P=-o+.2+(t-.4)*(T+1)/g;e.quad([L,2.25,l+2],[P,2.25,l+2],[P,2.75,l+.36],[L,2.75,l+.36],K.toile,T%2?b:[.92,.9,.84]),e.quad([P,2.24,l+2],[L,2.24,l+2],[L,2.74,l+.36],[P,2.74,l+.36],K.toile,[.4,.38,.35])}}return n.enseigne&&e.boite(o*.2,3.4,l+.15,o*.2+3.4,4.15,l+.3,K.volet,[.3,.19,.12]),e}function av(n){let e=new Nt,t=24,i=13,s=t/2,r=i/2,a=5,c=2.9,o=3.6+(a-1)*c,l=Ad[(n+1)%4],u=Kc[n%3];e.boite(-s,-8,-r,s,3.6,r,K.pierre,[.62,.59,.54],{haut:K.uni}),e.boite(-s+.1,3.6,-r+.1,s-.1,3.6+2*c,r-.1,K.enduit,u,{sansHaut:1}),e.boite(-s,3.6+2*c,-r,s,o,r,K.bois,l,{bas:1,sansHaut:1});let d=.5,h=1.7,f=r*d,x=o-h*d,_=-s-h,m=s+h,p=-r-h,M=r+h,w=.35,y=Rd[(n+1)%3];e.quad([_,x+w,M],[m,x+w,M],[m,o+f+w,0],[_,o+f+w,0],K.bardeau,y),e.quad([m,x+w,p],[_,x+w,p],[_,o+f+w,0],[m,o+f+w,0],K.bardeau,y),e.quad([m,x,M],[_,x,M],[_,o+f,0],[m,o+f,0],K.planche,[.4,.29,.2]),e.quad([_,x,p],[m,x,p],[m,o+f,0],[_,o+f,0],K.planche,[.4,.29,.2]),e.quad([_,x,M],[m,x,M],[m,x+w,M],[_,x+w,M],K.uni,[.28,.19,.12]),e.quad([m,x,p],[_,x,p],[_,x+w,p],[m,x+w,p],K.uni,[.28,.19,.12]);for(let[E,b]of[[s,1],[-s,-1]]){b>0?e.tri([E,o,r],[E,o,-r],[E,o+f,0],K.bois,l):e.tri([E,o,-r],[E,o,r],[E,o+f,0],K.bois,l);let g=E+b*h;for(let T of[1,-1]){let L=[g,x,T*M],P=[g,o+f,0],U=[g,o+f+w,0],G=[g,x+w,T*M];b*T>0?e.quad(L,P,U,G,K.uni,[.28,.19,.12]):e.quad(P,L,G,U,K.uni,[.28,.19,.12])}}for(let E=0;E<a;E++){let b=E?3.6+(E-1)*c:.5,g=7;for(let T=0;T<g;T++){let L=-s+t*(T+.5)/g;if(E)e.fenetre("z+",L,b+.05,r-(E<3?.1:0),1.5,2.1,{});else if(T===3){e.quad([L-1.5,0,r+.06],[L+1.5,0,r+.06],[L+1.5,2.9,r+.06],[L-1.5,2.9,r+.06],K.vitre,[.1,.9,.5]),e.boite(L-2.2,3,r,L+2.2,3.25,r+2.4,K.volet,l,{bas:1});for(let P of[-2,2])e.boite(L+P-.12,-2,r+2.1,L+P+.12,3,r+2.3,K.uni,[.3,.2,.13])}else e.fenetre("z+",L,.9,r,1.9,1.7,{});e.fenetre("z-",L,b+.8,-r+(E&&E<3?.1:0),1.1,1.3,{})}for(let T of[-3.6,0,3.6])e.fenetre("x+",T,b+.8,s-(E&&E<3?.1:0),1.1,1.3,{}),e.fenetre("x-",T,b+.8,-s+(E&&E<3?.1:0),1.1,1.3,{});E&&e.balcon("z+",-s+.3,s-.3,b,r-.1,1.6,{col:l,plein:E%2===n%2})}for(let E of[-6,5])e.boite(E-.6,o,-2.6,E+.6,o+f+1.2,-1.4,K.pierre,[.6,.56,.5]);return e.boite(-3.4,o+f*.15-1.4,r-.3,3.4,o+f*.15-.3,r-.2+.4,K.uni,[.22,.15,.1],{bas:1}),e}function ov(n){let e=new Nt,t=2.7,i=5,s=8.4,r=13,a=[.66,.63,.58],c=[[.36,.25,.18],[.42,.24,.15],[.3,.24,.2]][n%3];for(let o=0;o<i;o++){let l=(o-i/2)*s,u=l+s,d=[6,8,9,8,7][(o+n)%5],h=d*t+.6,f=r/2+((o+n)%2?.9:0),x=-r/2;e.boite(l,-9,x,u,h,f,K.beton,a,{haut:K.beton,colHaut:[.4,.4,.4]}),e.boite(l-.02,h,x-.05,u+.02,h+.9,x+.3,K.beton,a),e.boite(l-.02,h,f-.3,u+.02,h+.9,f+.05,K.volet,c),e.boite(l+2,h,-1.5,l+4.5,h+2.2,1.5,K.beton,[.55,.53,.5]);for(let _=0;_<d;_++){let m=.6+_*t;for(let p of[.27,.73])e.fenetre("z+",l+s*p,m+.1,f,2.7,2.1,{nu:1,cadre:[.3,.25,.2]}),e.fenetre("z-",l+s*p,m+.8,x,1.6,1.2,{nu:1,cadre:[.5,.48,.45]});_&&e.balcon("z+",l+.25,u-.25,m,f,1.5,{plein:1,col:(_+o)%3===0?[.62,.42,.22]:c,dalle:K.beton,colDalle:a})}for(let _=0;_<d;_++)for(let m of[-3,2.6])o===i-1&&e.fenetre("x+",m,.6+_*t+.8,u,1.4,1.2,{nu:1}),o===0&&e.fenetre("x-",m,.6+_*t+.8,l,1.4,1.2,{nu:1})}return e}function lv(n){let e=new Nt,t=34,i=16,s=t/2,r=i/2,a=5,c=3.3,o=4+(a-1)*c,l=[.94,.9,.82],u=[.3,.32,.36],d=[.62,.5,.28];e.boite(-s,-9,-r,s,4,r,K.pierre,[.78,.74,.66]),e.boite(-s+.15,4,-r+.15,s-.15,o,r-.15,K.enduit,l),e.boite(-s-.3,o,-r-.3,s+.3,o+.5,r+.3,K.uni,[.86,.82,.74],{bas:1});let h=o+.5,f=h+4.4,x=f+1.8,_=[[-s,h,r],[s,h,r],[s,h,-r],[-s,h,-r]],m=[[-s+2,f,r-2],[s-2,f,r-2],[s-2,f,-r+2],[-s+2,f,-r+2]],p=[[-s+8,x,0],[s-8,x,0]];for(let M=0;M<4;M++){let w=(M+1)%4;e.quad(_[M],_[w],m[w],m[M],K.bardeau,u)}e.quad(m[0],m[1],p[1],p[0],K.bardeau,u),e.quad(m[2],m[3],p[0],p[1],K.bardeau,u),e.tri(m[1],m[2],p[1],K.bardeau,u),e.tri(m[3],m[0],p[0],K.bardeau,u);for(let M of[-s,s]){e.cylindre(M,-9,r-.5,3.3,3.3,o+11,14,K.enduit,l),e.cylindre(M,o+2,r-.5,3.9,.02,9,14,K.bardeau,u,!1);for(let w=1;w<6;w++)for(let y of[.6,1.57,2.5]){let E=M+Math.cos(y)*3.32,b=r-.5+Math.sin(y)*3.32,g=-Math.sin(y)*.55,T=Math.cos(y)*.55,L=4.6+(w-1)*c;e.quad([E-g,L,b-T],[E+g,L,b+T],[E+g,L+1.9,b+T],[E-g,L+1.9,b-T].map(P=>P),K.vitre,[(y+w*.37)%1,.5,.5]),e.i.push(...e.i.slice(-6).map((P,U,G)=>G[5-U]))}}for(let M=0;M<a;M++){let w=M?4+(M-1)*c:.3,y=9;for(let E=0;E<y;E++){let b=-s+4.4+(t-8.8)*(E+.5)/y;M?(e.fenetre("z+",b,w+.15,r-.15,1.3,2.3,{}),M<4&&e.balcon("z+",b-1.1,b+1.1,w,r-.15,.9,{col:[.16,.16,.18],mat:K.uni,dalle:K.uni,colDalle:[.85,.81,.74]})):e.fenetre("z+",b,.5,r,2,2.8,{nu:0}),e.fenetre("z-",b,w+.6,-r+(M?.15:0),1.2,1.7,{})}for(let E of[-4.5,0])e.fenetre("x+",E,w+.6,s-(M?.15:0),1.2,1.7,{}),e.fenetre("x-",E,w+.6,-s+(M?.15:0),1.2,1.7,{})}for(let M=0;M<7;M++){let w=-s+6+(t-12)*M/6;e.boite(w-.9,h+.7,r-2.2,w+.9,h+2.8,r-.35,K.enduit,l),e.fenetre("z+",w,h+1,r-.35,1,1.5,{}),e.quad([w-1.2,h+2.7,r-.1],[w+1.2,h+2.7,r-.1],[w+.9,h+3.6,r-1.6],[w-.9,h+3.6,r-1.6],K.bardeau,u)}e.boite(-4,3.6,r,4,4,r+4.5,K.uni,d,{bas:1});for(let M of[-3.7,3.7])e.cylindre(M,-4,r+4.1,.28,.28,7.7,10,K.uni,[.88,.84,.76]);return e}function cv(n){let e=new Nt,t=17,i=10;e.boite(-t,-9,-i,t,.15,i,K.beton,[.58,.56,.53],{haut:K.beton,colHaut:[.27,.27,.28]});for(let s=0;s<=12;s++)for(let r of[-1,1]){let a=-t+1+s*2.66;e.quad([a-.06,.17,r>0?i-.4:-i+5.2],[a+.06,.17,r>0?i-.4:-i+5.2],[a+.06,.17,r>0?i-5.2:-i+.4],[a-.06,.17,r>0?i-5.2:-i+.4],K.uni,[.86,.86,.84])}for(let s of[-t,t-.25])e.boite(s,.15,-i,s+.25,.8,i,K.beton,[.6,.58,.55]);return e.boite(-t,.15,-i,t,.8,-i+.25,K.beton,[.6,.58,.55]),e}function Cd(n){let e=new Nt,t=17,i=10,s=t/2,r=i/2,a=7,c=Kc[(n+1)%3],o=wd[(n+2)%5];e.boite(-s,-7,-r,s,a,r,K.enduit,c,{sansHaut:1}),e.boite(-s-.1,-7,-r-.1,s+.1,1,r+.1,K.pierre,[.62,.59,.54]);let l=a,u=.55,d=.9,h=r*u;e.quad([-s-d,l-d*u+.2,r+d],[s+d,l-d*u+.2,r+d],[s+d-3,l+h,0],[-s-d+3,l+h,0],K.bardeau,[.42,.39,.36]),e.quad([s+d,l-d*u+.2,-r-d],[-s-d,l-d*u+.2,-r-d],[-s-d+3,l+h,0],[s+d-3,l+h,0],K.bardeau,[.42,.39,.36]),e.tri([s+d,l-d*u+.2,r+d],[s+d,l-d*u+.2,-r-d],[s+d-3,l+h,0],K.bardeau,[.42,.39,.36]),e.tri([-s-d,l-d*u+.2,-r-d],[-s-d,l-d*u+.2,r+d],[-s-d+3,l+h,0],K.bardeau,[.42,.39,.36]),e.boite(-s-d,l-d*u,-r-d,s+d,l-d*u+.22,r+d,K.uni,[.84,.8,.72],{bas:1});for(let x=0;x<2;x++)for(let _=0;_<6;_++){let m=-s+t*(_+.5)/6;e.fenetre("z+",m,1.2+x*3.1,r,1.2,1.7,{volet:x?o:null}),e.fenetre("z-",m,1.2+x*3.1,-r,1.2,1.7,{})}e.boite(-1.3,l+h-1,-1.3,1.3,l+h+2.2,1.3,K.enduit,c),e.quad([-.8,l+h+.3,1.34],[.8,l+h+.3,1.34],[.8,l+h+1.8,1.34],[-.8,l+h+1.8,1.34],K.uni,[.95,.94,.9]),e.boite(-.04,l+h+1,1.35,.04,l+h+1.65,1.38,K.uni,[.1,.1,.1]),e.boite(0,l+h+1,1.35,.45,l+h+1.08,1.38,K.uni,[.1,.1,.1]);let f=[[-1.6,0,1.6],[1.6,0,1.6],[1.6,0,-1.6],[-1.6,0,-1.6]].map(x=>[x[0],l+h+2.2,x[2]]);for(let x=0;x<4;x++)e.tri(f[x],f[(x+1)%4],[0,l+h+4.6,0],K.bardeau,[.4,.37,.35]);return e}function uv(){let n=new Nt,e=[.94,.91,.84];n.boite(-5,-7,-10,5,7,8,K.enduit,e,{sansHaut:1}),n.boite(-5.15,-7,-10.15,5.15,.9,8.15,K.pierre,[.6,.57,.52]),n.pignons(-5,-10,5,8,7,.85,K.enduit,e),n.toit(-5,-10,5,8,7,.85,.8,K.bardeau,[.38,.36,.35]);for(let i of["x+","x-"])for(let s of[-7,-3,1,5])n.fenetre(i,s,2.4,i==="x+"?5:-5,.9,3,{nu:1});n.boite(-2.3,-7,7.2,2.3,17,11.8,K.enduit,e),n.boite(-2.45,-7,7.05,2.45,1.4,11.95,K.pierre,[.6,.57,.52]),n.boite(-2.55,13,6.95,2.55,13.35,12.05,K.uni,[.85,.8,.72],{bas:1}),n.boite(-2.6,17,6.9,2.6,17.4,12.1,K.uni,[.85,.8,.72],{bas:1}),n.quad([-.85,.3,11.98],[.85,.3,11.98],[.85,3,11.98],[-.85,3,11.98],K.volet,[.36,.2,.12]);for(let i of[["z+",0,11.8],["x+",9.5,2.3],["x-",9.5,-2.3]])n.fenetre(i[0],i[1],14,i[2],1.1,2.1,{nu:1,cadre:[.7,.66,.6]});let t=[[2.6,17.4],[2.75,18],[2.1,19.2],[1.3,20],[1.35,20.6],[1.75,21.2],[1.65,22],[.9,22.9],[.28,24.2],[.1,27]];for(let i=0;i<t.length-1;i++)n.cylindre(0,t[i][1],9.5,t[i][0],t[i+1][0],t[i+1][1]-t[i][1],12,K.tole,[.44,.47,.46],!1);return n.boite(-.05,27,9.45,.05,28.6,9.55,K.uni,[.7,.58,.3]),n.boite(-.42,27.9,9.45,.42,28,9.55,K.uni,[.7,.58,.3]),n}function hv(){let n=Cd(0);n.boite(3.9,5.2,5,4,5.3,7,K.uni,[.6,.6,.6]),n.quad([4,3.9,5.4],[4,3.9,6],[4,5.2,6],[4,5.2,5.4],K.toile,[.08,.15,.42]),n.quad([4,3.9,6],[4,3.9,6.6],[4,5.2,6.6],[4,5.2,6],K.toile,[.92,.92,.9]),n.quad([4,3.9,6.6],[4,3.9,7.2],[4,5.2,7.2],[4,5.2,6.6],K.toile,[.75,.08,.12]);let e=n.i.length;return n.i.push(...n.i.slice(e-18).reverse()),n}function dv(n){let e=Es({w:11,d:8,et:2,pied:2,pente:.6,deb:.7,v:0});e.boite(-9,-4,3,9,.3,9,K.pierre,[.55,.52,.48]);for(let t of[-6,-2,6])e.boite(t-1,.9,6.3,t+1,1,7,K.planche,[.6,.45,.3],{bas:1});return e}function fv(n){let e=new Nt;e.boite(-16,-5,-7,10,4.4,2,K.planche,[.46,.33,.23],{haut:K.bardeau,colHaut:[.35,.4,.24]}),e.boite(-16.4,4.4,-7.4,10.4,4.8,3.6,K.uni,[.25,.22,.19],{bas:1,haut:K.uni,colHaut:[.31,.37,.2]});for(let t=0;t<8;t++)e.fenetre("z+",-14.2+t*3.1,.4,2,2.6,3.2,{nu:1,cadre:[.2,.17,.14]});e.boite(-18,-5,2,14,.2,13,K.beton,[.62,.59,.54],{haut:K.planche,colHaut:[.62,.47,.33]});for(let[t,i,s,r]of[[-9,7.5,12,7],[4.5,7.5,9,6]])e.boite(t-s/2-.3,.2,i-r/2-.3,t+s/2+.3,.5,i+r/2+.3,K.pierre,[.6,.58,.54]),e.quad([t-s/2,.54,i+r/2],[t+s/2,.54,i+r/2],[t+s/2,.54,i-r/2],[t-s/2,.54,i-r/2],K.eau,[.25,.62,.62]);return e}function pv(){let n=new Nt;for(let[e,t,i]of[[-5,0,4],[5,1,4]]){n.cylindre(e,-5,t,i,i,6.2,20,K.beton,[.66,.64,.6],!1),n.cylindre(e,-5,t,i-.35,i-.35,6.2,20,K.beton,[.5,.48,.45],!1);for(let s=0;s<20;s++){let r=s/20*6.2832,a=(s+1)/20*6.2832;n.tri([e+Math.cos(a)*i,.8,t+Math.sin(a)*i],[e+Math.cos(r)*i,.8,t+Math.sin(r)*i],[e,.8,t],K.eau,[.22,.3,.26])}n.boite(e-.2,1.2,t-i,e+.2,1.35,t+i,K.uni,[.5,.5,.5],{bas:1})}return n.boite(-3,-5,-9,3,3.4,-5,K.planche,[.46,.36,.27],{haut:K.uni,colHaut:[.33,.38,.24]}),n}function mv(){let n=Es({w:12,d:9,et:1,pied:0,pente:.35,deb:.8,v:3});n.cylindre(4,0,-2,.5,.42,12,12,K.tole,[.55,.55,.55]);for(let e=0;e<14;e++)for(let t=0;t<4;t++){let i=t*.55+.1,s=-4+e*.6;n.tube([7,i+.25,s],[10,i+.25,s],.26,K.uni,[.44+e%3*.04,.32,.21])}return n}var jc={gite:[0,1,2,3].map(n=>()=>Es({w:[8,7.4,8.6,7.8][n],d:9,et:2,v:n,pente:[.46,.5,.42,.46][n]})),logement:[0,1,2].map(n=>()=>Es({w:9.5,d:8.6,et:[2,3,2][n],pied:[1,2,2][n],enduit:1,v:n+1,deb:1.1,pente:.5})),auberge:[0,1].map(n=>()=>Es({w:14,d:11,et:3,pied:1,enduit:n,v:n+2,deb:1.9,pente:.42,enseigne:1})),commerce:[0,1,2,3].map(n=>()=>Es({w:9,d:9,et:2,pied:1,enduit:1,v:n,deb:1,boutique:1})),hotel:[0,1].map(n=>()=>av(n)),residence:[0,1].map(n=>()=>ov(n)),palace:[()=>lv(0)],parking:[()=>cv(0)],service:[0,1].map(n=>()=>Cd(n)),eglise:[uv],mairie:[hv],refuge:[()=>dv(0)],thermes:[()=>fv(0)],epuration:[pv],chaufferie:[mv],ferme:[()=>Es({w:11,d:14,et:2,pied:1,v:3,pente:.48,deb:1.8})]},Pd={gite:7,logement:7.5,auberge:10.5,commerce:7.5,hotel:16,residence:24,palace:21,parking:20,service:11,eglise:12,mairie:11,refuge:9,thermes:19,epuration:10,chaufferie:10,ferme:10.5};function Id(n,e){return Gn({uniforms:{uTex:{value:n},uTexN:{value:e},uDensite:{value:1}},vs:`in vec4 coul;
#ifdef INST
in mat4 iM; in vec4 iV;
#endif
out vec3 vP,vN,vL; out vec2 vU; flat out vec4 vC; out vec3 vTg; flat out float vG;
void main(){ vec3 p=position,n=normal; float g=0.; 
#ifdef INST
  float k=iV.x>=1.?1.:iV.x; g=iV.y; if(k<=0.){ gl_Position=vec4(2,2,2,1); return; } float e=k>=1.?1.:1.+2.2*pow(k-1.,3.)+1.2*pow(k-1.,2.); p.y=p.y*e; p.xz*=mix(.9,1.,min(k*2.,1.)); mat4 mm=iM;
#else
  mat4 mm=modelMatrix;
#endif
  vL=position; vec4 w=mm*vec4(p,1.); vP=w.xyz; mat3 r=mat3(mm); vN=normalize(r*n); vec3 t=abs(n.y)>.9?vec3(1,0,0):normalize(cross(vec3(0,1,0),n)); vTg=normalize(r*t); vU=uv; vC=coul;
#ifdef INST
  if(coul.r<0.){ int q=int(iV.z+.5); vC.rgb=q==0?vec3(.86,.87,.88):q==1?vec3(.12,.13,.15):q==2?vec3(.55,.57,.60):q==3?vec3(.52,.09,.09):q==4?vec3(.13,.24,.42):q==5?vec3(.80,.62,.20):q==6?vec3(.20,.38,.30):vec3(.83,.40,.18); vC.rgb*=-coul.r; }
#endif
  vG=g; gl_Position=projectionMatrix*viewMatrix*w; }`,fs:`in vec3 vP,vN,vL; in vec2 vU; flat in vec4 vC; in vec3 vTg; flat in float vG; uniform sampler2DArray uTex,uTexN;
void main(){ if(uPasse==1){ sort=vec4(1); return; } int m=int(vC.w+.01); vec3 n=normalize(vN), V=normalize(cameraPosition-vP); vec3 c=vC.rgb; float dist=length(cameraPosition-vP); vec3 em=vec3(0); float spec=0., pu=30.;
  if(m<8){ vec3 d=texture(uTex,vec3(vU,float(m))).rgb/.4627; c*=mix(vec3(1.),d,m==5?.6:.92); vec3 q=texture(uTexN,vec3(vU,float(m))).xyz; vec3 B=cross(n,vTg); float f=1.-smoothstep(120.,320.,dist); n=normalize(n+(vTg*(q.x*2.-1.)+B*(q.y*2.-1.))*.75*f); if(m==5){spec=.25;} }
  c*=.94+.12*h1(vec2(vG*7.1,float(m))); c=pow(clamp(c,0.,1.),vec3(2.2));
  float om=plafond(vP)*ombrePres(vP,normalize(vN)); float ao=mix(.55,1.,smoothstep(-1.,3.,vL.y));
  if(m==8){ // vitres : le ciel dedans le jour, une lampe la nuit
    float id=h1(vec2(floor(vC.r*97.)+vG*13.7,floor(vL.y*.36)+floor(vL.x*.33)*7.+floor(vL.z*.33)*3.)); vec3 R=reflect(-V,n); float fr=.10+.75*pow(1.-max(dot(n,V),0.),4.); vec3 rc=mix(uBrume,uCiel*1.7,smoothstep(0.,.6,R.y)); rc=mix(uSolAmb*1.4,rc,smoothstep(-.12,.08,R.y)); c=vec3(.018,.021,.026); vec3 l=eclaire(c,n,om,1.,0.)+rc*fr+uCoulSoleil*pow(max(dot(R,uSoleil),0.),260.)*2.5*om;
    float al=step(id,.62)*smoothstep(.25,.85,uNuit+h1(vec2(id,vG))*.25-.1); vec3 lampe=mix(vec3(1.,.56,.24),vec3(1.,.76,.46),fract(id*17.)); l+=lampe*al*(.55+.5*fract(id*31.))*(.75+.25*fract(vU.y*1.)); sort=sortie(brume(l,vP)); return; }
  if(m==10){ float t=uTemps; vec2 w=vec2(vn(vP.xz*1.5+t*.8),vn(vP.zx*1.5-t*.7))-.5; n=normalize(vec3(w.x*.3,1.,w.y*.3)); float fr=.04+.9*pow(1.-max(dot(n,V),0.),5.); vec3 l=eclaire(c,n,om,1.,0.)+uBrume*fr*.8+uCoulSoleil*pow(max(dot(reflect(-V,n),uSoleil),0.),200.)*om; l+=vec3(.1,.5,.55)*uNuit*.5; sort=sortie(brume(l,vP)); return; }
  float ns=smoothstep(uNeige-20.,uNeige+20.,vP.y+30.)*smoothstep(.45,.8,normalize(vN).y)*(m==9?.55:1.); c=mix(c,vec3(.80,.85,.92),ns*.94); if(ns>.4) n=normalize(vN);
  vec3 l=eclaire(c,n,om,ao,m==11?.6:0.); if(spec>0.) l+=uCoulSoleil*pow(max(dot(reflect(-V,n),uSoleil),0.),pu)*spec*om;
  l+=c*vec3(1.,.55,.25)*uNuit*.32*smoothstep(7.,0.,vL.y)*step(abs(vN.y),.5); if(fract(vC.w)>.3) l+=vC.rgb*(uNuit*3.+.15); sort=sortie(brume(l,vP)); }`,defines:{}})}var gl=class{constructor(e,t,i){let s=new Pi;s.index=e.index;for(let r in e.attributes)s.setAttribute(r,e.attributes[r]);this.M=new zn(new Float32Array(i*16),16),this.V=new zn(new Float32Array(i*4),4),s.setAttribute("iM",this.M),s.setAttribute("iV",this.V),s.instanceCount=0,this.max=i,this.n=0,this.g=s,this.mesh=new Wt(s,t),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1}poser(e,t=0,i=Math.random()){if(this.n>=this.max)return-1;let s=this.n++;return e.toArray(this.M.array,s*16),this.V.array[s*4]=t,this.V.array[s*4+1]=i,this.g.instanceCount=this.n,this.M.needsUpdate=this.V.needsUpdate=!0,s}bouger(e,t){t.toArray(this.M.array,e*16),this.M.needsUpdate=!0}pousse(e,t){this.V.array[e*4]=t,this.V.needsUpdate=!0}};function Ld(n){return ml(n,{},{INST:1})}var at=K.uni;function Qc(){let n=new Nt,e=[-1,-1,-1],t=[.05,.05,.06],i=2.15,s=.9,r=[[2.15,.42,.62,.72],[2.02,.3,.74,.84],[1.35,.26,.88,.9],[.85,.26,.95,.92],[-1.2,.26,.98,.92],[-1.85,.3,.98,.88],[-2.1,.4,.86,.78]];for(let u=0;u<r.length-1;u++){let[d,h,f,x]=r[u],[_,m,p,M]=r[u+1];n.quad([x,h,d],[M,m,_],[M,p,_],[x,f,d],at,e),n.quad([-M,m,_],[-x,h,d],[-x,f,d],[-M,p,_],at,e),n.quad([-x,f,d],[x,f,d],[M,p,_],[-M,p,_],at,e)}n.quad([-.72,.42,2.15],[.72,.42,2.15],[.72,.62,2.15],[-.72,.62,2.15],at,t),n.quad([.78,.4,-2.1],[-.78,.4,-2.1],[-.78,.86,-2.1],[.78,.86,-2.1],at,e);let a=[[.9,.95],[.35,1.42],[-1.05,1.46],[-1.8,.98]],c=[.62,.5],o=.84,l=.64;n.quad([-o,a[0][1],a[0][0]],[o,a[0][1],a[0][0]],[l,a[1][1],a[1][0]],[-l,a[1][1],a[1][0]],K.vitre,[.2,.9,.5]),n.quad([-l,a[1][1],a[1][0]],[l,a[1][1],a[1][0]],[l,a[2][1],a[2][0]],[-l,a[2][1],a[2][0]],at,e),n.quad([o,a[3][1],a[3][0]],[-o,a[3][1],a[3][0]],[-l,a[2][1],a[2][0]],[l,a[2][1],a[2][0]],K.vitre,[.2,.9,.5]),n.quad([o,a[0][1],a[0][0]],[o,a[3][1],a[3][0]],[l,a[2][1],a[2][0]],[l,a[1][1],a[1][0]],K.vitre,[.2,.9,.5]),n.quad([-o,a[3][1],a[3][0]],[-o,a[0][1],a[0][0]],[-l,a[1][1],a[1][0]],[-l,a[2][1],a[2][0]],K.vitre,[.2,.9,.5]);for(let u of[1.35,-1.3])for(let d of[-1,1]){let h=d*.8,f=.34;for(let x=0;x<10;x++){let _=x/10*6.2832,m=(x+1)/10*6.2832,p=(w,y)=>[h+y*d,.34+Math.sin(w)*f,u+Math.cos(w)*f];n.quad(p(_,.13),p(m,.13),p(m,-.1),p(_,-.1),at,t);let M=d>0?[p(m,.13),p(_,.13)]:[p(_,.13),p(m,.13)];n.tri(M[0],M[1],[h+.13*d,.34,u],at,x%2?[.35,.35,.37]:[.2,.2,.22])}}for(let u of[-1,1])n.quad([u*.62-.16,.56,2.13],[u*.62+.16,.56,2.13],[u*.62+.16,.72,2.06],[u*.62-.16,.72,2.06],at,[1,.95,.8],null,1),n.quad([u*.62+.16,.66,-2.11],[u*.62-.16,.66,-2.11],[u*.62-.16,.8,-2.11],[u*.62+.16,.8,-2.11],at,[.7,.04,.03],null,1);return n.geo()}function eu(n){let e=new Nt,t=n?[.92,.92,.9]:[.46,.28,.16],i=n?3.1:2.1,s=8,r=n?1.15:.75,a=n?.8:.5,c=o=>{let l=o/s,u=-i+2*i*l,d=r*(l<.5?1-.12*Math.pow(1-2*l,2):Math.sqrt(Math.max(0,1-Math.pow((l-.5)*2,2.4))));return[u,d,a+.25*Math.pow(l,3)]};for(let o=0;o<s;o++){let[l,u,d]=c(o),[h,f,x]=c(o+1);e.quad([u*.7,-.15,l],[u,d,l],[f,x,h],[f*.7,-.15,h],at,t),e.quad([-f*.7,-.15,h],[-f,x,h],[-u,d,l],[-u*.7,-.15,l],at,t),e.quad([f*.9,x,h],[u*.9,d,l],[u*.65,.1,l],[f*.65,.1,h],K.planche,[.62,.45,.3]),e.quad([-u*.9,d,l],[-f*.9,x,h],[-f*.65,.1,h],[-u*.65,.1,l],K.planche,[.62,.45,.3]),e.quad([-u*.7,.1,l],[u*.7,.1,l],[f*.7,.1,h],[-f*.7,.1,h],K.planche,[.55,.4,.27])}if(e.quad([r*.88,-.15,-i],[-r*.88,-.15,-i],[-r*.88,a,-i],[r*.88,a,-i],at,t),n)e.quad([-.8,a,.5],[.8,a,.5],[.6,a+.6,0],[-.6,a+.6,0],K.vitre,[.2,.9,.5]),e.boite(-.3,.3,-i-.35,.3,a+.5,-i+.05,at,[.1,.1,.12]),e.boite(-.8,.1,-1.4,.8,.55,-.9,at,[.75,.15,.12]),e.quad([r*1.01,a*.55,-i],[r*1.01,a*.8,-i],[r*1.01,a*.85,0],[r*1.01,a*.6,0],at,[.7,.1,.1]);else for(let o of[-.8,.5])e.boite(-.6,.3,o-.15,.6,.36,o+.15,K.planche,[.6,.44,.3],{bas:1});return e.geo()}function Dd(){let n=new Nt,e=[-1,-1,-1];n.boite(-.95,-3.1,-1.1,.95,-2.2,1.1,at,e,{bas:1}),n.boite(-.9,-2.2,-1.05,.9,-1.1,1.05,K.vitre,[.2,.9,.5]);for(let t of[-.9,.9])for(let i of[-1.05,1.05])n.boite(t-.07,-2.2,i-.07,t+.07,-1.1,i+.07,at,[.15,.15,.16]);return n.boite(-1,-1.1,-1.15,1,-.95,1.15,at,e,{bas:1}),n.boite(-.06,-.95,-.06,.06,.1,.06,at,[.3,.3,.32]),n.geo()}function Nd(){let n=new Nt,e=[.22,.23,.25];n.boite(-.05,-2.4,-.05,.05,0,.05,at,e),n.boite(-1.1,-2.6,-.05,1.1,-2.5,.55,at,[.12,.13,.16],{bas:1}),n.boite(-1.1,-2.5,-.1,1.1,-1.8,0,at,[.12,.13,.16]);for(let t of[-1.1,1.05])n.boite(t,-2.6,-.1,t+.06,-1.5,0,at,e);return n.boite(-1.1,-1.55,-.08,1.1,-1.48,-.02,at,e,{bas:1}),n.geo()}function Ud(){let n=new Nt;return n.boite(-.03,-3,-.03,.03,0,.03,at,[.3,.3,.32]),n.boite(-.35,-3.05,-.05,.35,-2.95,.05,at,[.7,.12,.1],{bas:1}),n.geo()}function Fd(n,e){let t=new Nt,i=[.5,.53,.53];t.cylindre(0,-5,0,.55,.34,n+5,10,K.tole,i),t.boite(-e-.5,n-.15,-.22,e+.5,n+.2,.22,at,i,{bas:1});for(let s of[-1,1])t.boite(s*e-.1,n-.55,-1.3,s*e+.1,n-.25,1.3,at,[.2,.2,.22],{bas:1});return t.geo()}function Od(n){let e=new Nt,t=n?7:3.6,i=n?11:6,s=n?7.5:4.4;if(e.boite(-t,-7,-i,t,.4,i,K.beton,[.6,.58,.55]),n){e.boite(-t,.4,-i,-t+.4,s-1,i,K.planche,[.5,.37,.26]),e.boite(t-.4,.4,-i,t,s-1,i,K.planche,[.5,.37,.26]),e.boite(-t-.5,s-1,-i-1,t+.5,s,i+1,K.tole,[.36,.38,.4],{bas:1});for(let r=0;r<5;r++)e.fenetre("x+",-8+r*4,1.6,t,2.6,2.6,{nu:1,cadre:[.2,.2,.2]}),e.fenetre("x-",-8+r*4,1.6,-t,2.6,2.6,{nu:1,cadre:[.2,.2,.2]})}else e.boite(-.4,.4,-.4,.4,s-.4,.4,K.beton,[.55,.55,.55]),e.boite(-1.9,s-.6,-4.5,1.9,s+.7,4.5,at,[.62,.12,.1],{bas:1}),e.boite(-t,.4,i-2.6,-t+2.3,3,i-.3,K.planche,[.52,.38,.26],{haut:K.bardeau,colHaut:[.4,.37,.34]});return e.cylindre(0,s-1,i*.62,2.2,2.2,.3,18,at,[.75,.6,.15]),e.geo()}function Bd(){let n=new Nt,e=[-1,-1,-1];return n.quad([1.4,0,1.7],[1.4,0,-1.7],[0,1.45,-1.5],[0,1.45,1.5],K.toile,e),n.quad([-1.4,0,-1.7],[-1.4,0,1.7],[0,1.45,1.5],[0,1.45,-1.5],K.toile,e),n.tri([-1.4,0,1.7],[1.4,0,1.7],[0,1.45,1.5],K.toile,[-.8,-1,-1]),n.tri([1.4,0,-1.7],[-1.4,0,-1.7],[0,1.45,-1.5],K.toile,[-.8,-1,-1]),n.geo()}function zd(){let n=new Nt,e=10;n.boite(-.03,0,-.03,.03,2.1,.03,at,[.8,.75,.65]);for(let t=0;t<e;t++){let i=t/e*6.2832,s=(t+1)/e*6.2832,r=t%2?[-1,-1,-1]:[.93,.91,.86],a=[Math.cos(i)*1.4,1.75,Math.sin(i)*1.4],c=[Math.cos(s)*1.4,1.75,Math.sin(s)*1.4];n.tri(c,a,[0,2.25,0],K.toile,r),n.tri(a,c,[0,2.2,0],K.toile,[.5,.48,.45])}return n.boite(.5,.02,-.9,1.15,.06,.9,K.toile,[-1,-1,-1]),n.boite(-1.2,.02,-.8,-.55,.06,1,K.toile,[.85,.83,.78]),n.geo()}function kd(){let n=new Nt,e=7,t=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<46;i++){let s=(t()-.5)*5.5,r=(t()-.5)*5.5,a=1.3+t()*1.5,c=t()*6.28,o=Math.cos(c)*.07,l=Math.sin(c)*.07,u=(t()-.5)*.7,d=(t()-.5)*.7,h=t()>.5?[.42,.47,.2]:[.55,.5,.27];n.tri([s-o,-.8,r-l],[s+o,-.8,r+l],[s+u,a,r+d],at,h),n.tri([s+o,-.8,r+l],[s-o,-.8,r-l],[s+u,a,r+d],at,h),i%4===0&&n.boite(s+u-.05,a-.1,r+d-.05,s+u+.05,a+.28,r+d+.05,at,[.32,.19,.1])}return n.geo()}function Vd(n){let e=new Nt;for(let t=0;t<n/.55;t++){let i=t*.55,s=.92+t*37%10*.012;e.boite(-1.3,.72,i,1.3,.84,i+.48,K.planche,[.6*s,.47*s,.34*s],{bas:1})}for(let t=1;t<n;t+=4)for(let i of[-1.2,1.2])e.cylindre(i,-7,t,.13,.13,8.6,7,at,[.36,.26,.18]);e.boite(-3.6,.72,n,3.6,.84,n+4.4,K.planche,[.6,.47,.34],{bas:1});for(let t of[-3.4,3.4])for(let i of[n+.3,n+4.1])e.cylindre(t,-7,i,.13,.13,8.8,7,at,[.36,.26,.18]);return e.geo()}function Hd(){let n=new Nt,e=11,t=()=>(e=e*16807%2147483647)/2147483647,i=7,s=Array.from({length:4},(a,c)=>Array.from({length:i},()=>[0,.42,.38,.06][c]*(.85+t()*.4))),r=[0,.12,.45,.72];for(let a=0;a<3;a++)for(let c=0;c<i;c++){let o=(l,u)=>{let d=u%i/i*6.2832;return[Math.cos(d)*s[l][u%i],r[l],Math.sin(d)*s[l][u%i]]};n.quad(o(a,c+1),o(a,c),o(a+1,c),o(a+1,c+1),at,[-1,-1,-1])}return n.boite(.5,0,.1,.62,.3,.22,at,[.75,.1,.1]),n.boite(-.6,0,-.3,-.4,.12,-.1,at,[.85,.85,.8]),n.geo()}function Gd(){let n=new Nt;n.cylindre(0,-1,0,.07,.05,4.6,6,at,[.12,.13,.13]),n.boite(-.17,3.5,-.17,.17,3.95,.17,at,[1,.72,.38]),n.c.slice(-0);let e=n.c.length;for(let t=e-80+3;t<e;t+=4)n.c[t]+=.5;return n.boite(-.24,3.95,-.24,.24,4.05,.24,at,[.1,.1,.1],{bas:1}),n.geo()}function Wd(){let n=new Nt;return n.boite(-.7,0,-.7,.7,.7,.7,at,[.75,.55,.1]),n.cylindre(0,.7,0,.12,.12,1,8,at,[.3,.3,.3]),n.tube([0,1.9,-.6],[0,2.5,.9],.55,at,[.8,.62,.15]),n.geo()}function qd(){let n=new Nt;n.boite(-6,-3,-4,6,.4,4,K.pierre,[.55,.52,.47],{haut:at,colHaut:[.35,.42,.2]}),n.quad([-5.4,.46,3.4],[5.4,.46,3.4],[5.4,.46,-3.4],[-5.4,.46,-3.4],K.eau,[.1,.24,.2]);let e=5,t=()=>(e=e*16807%2147483647)/2147483647;for(let i=0;i<60;i++){let s=(t()-.5)*10,r=(t()>.5?1:-1)*(1.8+t()*1.5),a=1.2+t();n.tri([s-.08,.4,r],[s+.08,.4,r],[s+.2,a,r],at,[.42,.5,.2]),n.tri([s+.08,.4,r],[s-.08,.4,r],[s+.2,a,r],at,[.42,.5,.2])}return n.geo()}async function xv(n){let e=await(await fetch(n)).arrayBuffer(),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;return i.map(r=>{let a=r.nv*r.nf,c=new Int16Array(e,s+r.p,a*3),o=new Int8Array(e,s+r.n,a*3),l=new Int16Array(a*4),u=new Uint8Array(a*4);for(let f=0;f<a;f++)l[f*4]=c[f*3],l[f*4+1]=c[f*3+1],l[f*4+2]=c[f*3+2],u[f*4]=o[f*3]+128,u[f*4+1]=o[f*3+1]+128,u[f*4+2]=o[f*3+2]+128;let d=new hi(l,r.nv,r.nf,lr,Zr);d.internalFormat="RGBA16I",d.magFilter=d.minFilter=Vt,d.needsUpdate=!0;let h=new hi(u,r.nv,r.nf);return h.magFilter=h.minFilter=Vt,h.needsUpdate=!0,{nv:r.nv,uv:new Uint16Array(e,s+r.uv,r.nv*2),i:new Uint16Array(e,s+r.i,r.ni),tp:d,tn:h}})}async function tu(n,e,t){let[i,s]=await Promise.all([xv(`a/${n}.bin`),Ni(`a/${n}.webp`)]),r=new jt(s);return r.flipY=!1,r.premultiplyAlpha=!1,r.anisotropy=t,r.generateMipmaps=!0,r.minFilter=gn,r.needsUpdate=!0,i.map(a=>{let c=new Pi;c.setAttribute("position",new kt(new Float32Array(a.nv*3),3));let o=new Float32Array(a.nv*2);for(let f=0;f<o.length;f++)o[f]=a.uv[f]/65535;c.setAttribute("uv",new kt(o,2)),c.setIndex(new kt(a.i,1));let l=new zn(new Float32Array(e*4),4),u=new zn(new Float32Array(e*4),4);c.setAttribute("iA",l),c.setAttribute("iB",u),c.instanceCount=0;let d=Gn({side:bn,uniforms:{uPos:{value:a.tp},uNo:{value:a.tn},uT:{value:r}},vs:`in vec4 iA,iB; uniform highp isampler2D uPos; uniform sampler2D uNo; out vec3 vP,vN; out vec2 vU; flat out float vK; out float vy;
void main(){ int f0=int(iB.x), f1=int(iB.y); float t=iB.z; vec3 p=mix(vec3(texelFetch(uPos,ivec2(gl_VertexID,f0),0).xyz),vec3(texelFetch(uPos,ivec2(gl_VertexID,f1),0).xyz),t)*(2.5/32767.); vec3 n=mix(texelFetch(uNo,ivec2(gl_VertexID,f0),0).xyz,texelFetch(uNo,ivec2(gl_VertexID,f1),0).xyz,t)*2.-1.;
 float e=floor(iB.w)*.01, s=sin(iA.w), c=cos(iA.w); vK=fract(iB.w); mat3 r=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vy=p.y; vP=iA.xyz+r*p*e; vN=normalize(r*n); vU=uv; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fs:`in vec3 vP,vN; in vec2 vU; flat in float vK; in float vy; uniform sampler2D uT;
void main(){ vec4 q=texture(uT,vU); if(q.a<.45) discard; if(uPasse==1){ sort=vec4(1); return; } vec3 c=pow(q.rgb,vec3(2.2)); if(vK>.05&&vU.x<.333&&vy>.75) c=mix(c,c*mix(vec3(.55,.75,1.35),vec3(1.4,.8,.55),vK),.8);
 vec3 n=normalize(vN); if(!gl_FrontFacing) n=n; float om=plafond(vP+vec3(0,1,0))*ombrePres(vP,n); vec3 l=eclaire(c,n,om,mix(.6,1.,smoothstep(0.,1.2,vy)),.18); l+=c*vec3(1.,.6,.3)*uNuit*.35; sort=sortie(brume(l,vP)); }`}),h=new Wt(c,d);return h.frustumCulled=!1,h.matrixAutoUpdate=!1,{mesh:h,max:e,n:0,debut(){this.n=0},mettre(f,x,_,m,p,M,w,y=1.25,E=0){if(this.n>=e)return;let b=this.n++*4;l.array[b]=f,l.array[b+1]=x,l.array[b+2]=_,l.array[b+3]=m,u.array[b]=p,u.array[b+1]=M,u.array[b+2]=w,u.array[b+3]=Math.round(y*100)+E*.98},fin(){c.instanceCount=this.n,h.visible=this.n>0,l.needsUpdate=u.needsUpdate=!0}}})}var ei=class{constructor(e,t=3){let i=[];for(let s=0;s<e.length-1;s++){let r=e[Math.max(0,s-1)],a=e[s],c=e[s+1],o=e[Math.min(e.length-1,s+2)],l=Math.max(1,Math.round(Math.hypot(c[0]-a[0],c[1]-a[1])/t));for(let u=0;u<l;u++){let d=u/l,h=f=>.5*(2*a[f]+(c[f]-r[f])*d+(2*r[f]-5*a[f]+4*c[f]-o[f])*d*d+(3*a[f]-r[f]-3*c[f]+o[f])*d*d*d);i.push([h(0),h(1)])}}i.push(e[e.length-1].slice()),this.p=i,this.s=[0];for(let s=1;s<i.length;s++)this.s.push(this.s[s-1]+Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]));this.l=this.s[i.length-1]}a(e,t=[0,0,0,0]){e=Math.max(0,Math.min(this.l-.001,e));let i=0,s=this.s.length-1;for(;s-i>1;){let d=i+s>>1;this.s[d]<=e?i=d:s=d}let r=(e-this.s[i])/(this.s[s]-this.s[i]||1),a=this.p[i],c=this.p[s],o=c[0]-a[0],l=c[1]-a[1],u=Math.hypot(o,l)||1;return t[0]=a[0]+o*r,t[1]=a[1]+l*r,t[2]=o/u,t[3]=l/u,t}};function Xd(n){let e=[{t:new ei([[1090,700],[960,560],[800,420],[700,325],[640,262],[560,215],[430,190],[300,172],[180,163],[90,140],[22,100],[-8,45],[-12,-20],[-34,-72]]),l:6.4,m:"r"},{t:new ei([[180,163],[196,140],[222,118],[300,108],[390,120],[470,150],[560,215]]),l:5.4,m:"p"},{t:new ei([[222,118],[180,84],[196,52],[260,42],[340,52],[430,78],[470,150]]),l:5,m:"p"},{t:new ei([[90,140],[104,104],[140,84],[180,84]]),l:4.6,m:"p"},{t:new ei([[196,52],[150,24],[92,20],[40,46],[-8,45]]),l:4.6,m:"r"},{t:new ei([[340,52],[352,14],[310,-8],[250,2],[196,52]]),l:4.4,m:"r"},{t:new ei([[90,140],[70,176],[40,196],[-60,194],[-150,196]]),l:4.4,m:"r"}],t=[222,118],i=[];for(let F of e)for(let V of F.t.p)i.push([V[0],V[1],F.l/2]);let s=(F,V)=>{let j=1e9;for(let z of i){let C=Math.hypot(z[0]-F,z[1]-V)-z[2];C<j&&(j=C)}return j},r={teleski:[[[64,214],[44,322]],[[-22,212],[-44,330]],[[-96,214],[-122,334]],[[-168,214],[-196,326]]],telesiege:[[[16,208],[-4,520]],[[-70,206],[-86,540]],[[-140,206],[-168,520]],[[118,226],[196,470]]],telecabine:[[[112,196],[-50,660]],[[392,-34],[640,-300]]]},a=[],c=Wn(5);for(let F in r)r[F].forEach((V,j)=>{if(F==="telecabine"&&j===1)return;let[z,C]=V,D=C[0]-z[0],H=C[1]-z[1],se=Math.hypot(D,H),J=-H/se,xe=D/se,Z=F==="telecabine"?-1:j%2?1:-1,te=F==="teleski"?13:F==="telesiege"?24:46,ue=Math.max(3,Math.round(se/75)),Me=[[C[0],C[1]+4]];for(let he=1;he<ue;he++){let ie=1-he/ue,pe=Z*te*(.8+.55*Math.sin(he*2.4+j))*Math.min(1,he*.8);Me.push([z[0]+D*ie+J*pe,z[1]+H*ie+xe*pe])}Me.push([z[0]+J*Z*7,z[1]-6]),a.push({type:F,i:j,t:new ei(Me,6),l:F==="teleski"?15:F==="telesiege"?20:25})});let o=14,l=-640,u=-700,d=130,h=130,f=new Float32Array(d*h);for(let F=0;F<h;F++)for(let V=0;V<d;V++)f[F*d+V]=n(l+V*o,u+F*o);let x=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1],[2,1],[1,2],[-1,2],[-2,1],[-2,-1],[-1,-2],[1,-2],[2,-1]];function _(F,V){let j=new Float32Array(d*h).fill(1e9),z=new Int32Array(d*h).fill(-1),C=new Uint8Array(d*h),D=he=>Math.round((he[1]-u)/o)*d+Math.round((he[0]-l)/o),H=D(F),se=D(V);j[H]=0;let J=[[0,H]],xe=he=>{J.push(he);let ie=J.length-1;for(;ie;){let pe=ie-1>>1;if(J[pe][0]<=J[ie][0])break;[J[pe],J[ie]]=[J[ie],J[pe]],ie=pe}},Z=()=>{let he=J[0],ie=J.pop();if(J.length){J[0]=ie;let pe=0;for(;;){let de=pe*2+1;if(de>=J.length||(de+1<J.length&&J[de+1][0]<J[de][0]&&de++,J[pe][0]<=J[de][0]))break;[J[de],J[pe]]=[J[pe],J[de]],pe=de}}return he};for(;J.length;){let[he,ie]=Z();if(C[ie])continue;if(C[ie]=1,ie===se)break;let pe=ie%d,de=ie/d|0;for(let[We,qe]of x){let Oe=pe+We,Ke=de+qe;if(Oe<0||Ke<0||Oe>=d||Ke>=h)continue;let Qe=Ke*d+Oe;if(f[Qe]<1.4)continue;let Ft=Math.hypot(We,qe)*o,rt=Math.abs(f[Qe]-f[ie])/Ft,xt=he+Ft*(1+(rt/.26)**3*2.2);xt<j[Qe]&&(j[Qe]=xt,z[Qe]=ie,xe([xt,Qe]))}}let te=[],ue=se;for(;ue>=0;)te.push([l+ue%d*o,u+(ue/d|0)*o]),ue=z[ue];if(te.reverse(),te.length<2)return null;let Me=te.filter((he,ie)=>ie===0||ie===te.length-1||ie%2===0);return new ei(Me,5)}let p=[[[250,2],[330,-170]],[[-34,-72],[-250,-150]],[[40,196],[150,380]],[[352,14],[560,-130]],[[-150,196],[-420,330]],[[330,-170],[470,-330]],[[-250,-150],[-120,-330]],[[150,380],[60,640]]].map(F=>_(...F)).filter(Boolean),M=[[338,-182],[156,396],[-430,345],[482,-338]],w=[],y=(F,V)=>Math.hypot(n(F+5,V)-n(F-5,V),n(F,V+5)-n(F,V-5))/10,E=[];for(let F in r)for(let V of r[F])E.push(V);let b=(F,V)=>{let j=1e9;for(let[z,C]of E){let D=C[0]-z[0],H=C[1]-z[1],se=Math.max(0,Math.min(1,((F-z[0])*D+(V-z[1])*H)/(D*D+H*H)));j=Math.min(j,Math.hypot(z[0]+D*se-F,z[1]+H*se-V))}return j},g=[];for(let F=-30;F<660;F+=7)for(let V=-75;V<262;V+=7){let j=F+(c()-.5)*5,z=V+(c()-.5)*5,C=n(j,z),D=y(j,z);C<1.6||D>.42||g.push({x:j,z,h:C,p:D,r:s(j,z),d:Math.hypot(j-t[0],z-t[1]),s:b(j,z)})}let T=(F,V)=>{let j=n(F-8,V)-n(F+8,V),z=n(F,V-8)-n(F,V+8);return j+=-.35,z+=.9,Math.atan2(j,z)+(c()-.5)*.16};function L(F,V,j=60,z=16){let C=Pd[F],D=null,H=1e9;for(let J of g){if(J.r<C*.62+1||J.s<C+7)continue;let xe=1;for(let te of w)if(Math.hypot(te.x-J.x,te.z-J.z)<(te.e+C)*.92){xe=0;break}if(!xe)continue;let Z=Math.abs(J.d-V)/j+Math.max(0,J.r-C-z)/26+J.p*1.2+(J.z<-30?.5:0);Z<H&&(H=Z,D=J)}if(!D)return null;let se={x:D.x,z:D.z,e:C,y:n(D.x,D.z),r:T(D.x,D.z),type:F};if(F==="parking"){let J=Math.cos(se.r),xe=Math.sin(se.r);for(let Z of[-17,-8,0,8,17])for(let te of[-10,0,10])se.y=Math.max(se.y,n(D.x+Z*J+te*xe,D.z-Z*xe+te*J))}return w.push(se),se}let P={};for(let F of["gite","logement","auberge","commerce","hotel","residence","palace","parking","service","epuration","chaufferie"])P[F]=[];let U=(F,V,j,z,C)=>{for(let D=0;D<V;D++){let H=L(F,j,z,C);H&&P[F].push(H)}},G={eglise:L("eglise",12),mairie:L("mairie",20)};return G.fermes=[L("ferme",40),L("ferme",62),L("ferme",90)].filter(Boolean),U("commerce",5,25,30),U("gite",5,60,50),U("logement",5,55,50),U("service",2,50,40),U("auberge",5,70,60),U("hotel",4,100,60),U("commerce",3,70,60),U("parking",2,150,60),U("service",3,110,70),U("palace",1,120,60,40),U("gite",9,130,70,30),U("logement",9,150,80,30),U("auberge",5,140,80,24),U("hotel",4,180,80,30),U("residence",8,230,90,46),U("parking",4,240,100,40),U("palace",2,180,90,60),U("epuration",1,380,80,60),U("chaufferie",1,280,90,60),{RUES:e,LIFTS:r,PISTES:a,SENTIERS:p,REFUGES:M,LOTS:P,fixes:G,place:t,dRue:s,dSeg:b,pente:y,boise:(F,V)=>{for(let j of w)if(Math.hypot(j.x-F,j.z-V)<j.e+2)return!1;return!0},pris:w}}var xl=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},nu=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i;return s=s*s*(3-2*s),r=r*r*(3-2*r),(xl(t,i)*(1-s)+xl(t+1,i)*s)*(1-r)+(xl(t,i+1)*(1-s)+xl(t+1,i+1)*s)*r},iu=(n,e)=>nu(n,e)*.55+nu(n*2.1+5,e*2.1)*.3+nu(n*4.3,e*4.3+7)*.15;var Ts=[-300,40];async function Yd(n,e,t,i){let s=new dl({canvas:n,context:n.getContext("webgl2",{alpha:!1,antialias:!0,depth:!0,stencil:!1,powerPreference:"high-performance"}),antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.outputColorSpace=ps,s.toneMapping=Vn,s.autoClear=!1,s.info.autoReset=!1;let r=Math.min(e>1?8:4,s.capabilities.getMaxAnisotropy()),a=new gs;a.matrixWorldAutoUpdate=!0;let c=new an(38,1,1.2,9e3);t(.05);let o=await Md(e,r);t(.35);let l=o.hauteur,u=Xd(l);t(.42);let{RUES:d,LIFTS:h,PISTES:f,SENTIERS:x,REFUGES:_,LOTS:m,fixes:p}=u;a.add(o.horizon,o.blocs);function M(N,B){let Q=l(N,B),oe=u.pente(N,B),ve=iu(N*.011,B*.011),Be=iu(N*.045+9,B*.045),ke=Xt(.4,.62,ve+.16+oe*.55)*(.7+.5*Be);ke*=Xt(345,285,Q+Be*60)*Xt(1.02,.72,oe)*Xt(1.6,3.4,Q);let v=Math.hypot((N-270)/300,(B-75)/140);return ke*=Xt(.75,1.15,v+(ve-.5)*.5)+.035,N>330&&B>120&&B<420&&Q<40&&(ke*=.25),ke>.004&&(u.dRue(N,B)<3.5&&(ke=0),u.dSeg(N,B)<6&&B>190&&(ke*=.5)),{d:ke*.95,y:Q,reserve:Q>20&&Q<270&&oe<.8&&v>1&&Math.abs(ve-.42)<.16}}let w=o.cMonde.getContext("2d"),y=o.cLocal.getContext("2d"),E=1024/Kt,b=2048/gi.l;{let N=w.createImageData(1024,1024);for(let B=0;B<1024;B+=4)for(let Q=0;Q<1024;Q+=4){let oe=Math.min(1,M(Q/E-Kt/2,B/E-Kt/2).d*1.15)*255;for(let ve=0;ve<4;ve++)for(let Be=0;Be<4;Be++){let ke=((B+ve)*1024+Q+Be)*4;N.data[ke]=oe,N.data[ke+3]=255}}w.putImageData(N,0,0),w.filter="blur(3px)",w.drawImage(o.cMonde,0,0),w.filter="none"}y.fillStyle="#000",y.fillRect(0,0,2048,2048);let g=(N,B,Q,oe,ve)=>{let Be=ve?E:b,ke=ve?-Kt/2:gi.x,v=ve?-Kt/2:gi.z;N.globalCompositeOperation="lighter",N.strokeStyle=oe,N.lineCap=N.lineJoin="round",N.lineWidth=Q*Be,N.beginPath(),B.p.forEach((I,q)=>N[q?"lineTo":"moveTo"]((I[0]-ke)*Be,(I[1]-v)*Be)),N.stroke(),N.globalCompositeOperation="source-over"},T=(N,B,Q,oe,ve,Be)=>{let ke=Be?E:b,v=Be?-Kt/2:gi.x,I=Be?-Kt/2:gi.z,q=(B-v)*ke,W=(Q-I)*ke,Y=N.createRadialGradient(q,W,0,q,W,oe*ke);Y.addColorStop(0,ve),Y.addColorStop(.62,ve),Y.addColorStop(1,"#000"),N.globalCompositeOperation="lighter",N.fillStyle=Y,N.beginPath(),N.arc(q,W,oe*ke,0,7),N.fill(),N.globalCompositeOperation="source-over"};d.forEach((N,B)=>{g(y,N.t,N.l+2.4,"#000050"),g(y,N.t,N.l,N.m==="p"?"#00ff00":"#ff0000")}),T(y,u.place[0],u.place[1],21,"#00ff00"),t(.45);let[L,P,U]=await Promise.all([Ed(o,e,M,r),fr("a/b",[0,1,2,3,4,5,6,7],512,r),fr("a/b",[0,1,2,3,4,5,6,7].map(N=>N+"n"),512,r)]);t(.65),a.add(L.mesh);let G=Id(P,U),O=Ld(G),F=Sd(o,e);a.add(F.lac);let V=bd();a.add(V.dome);let j=new Et,z=new Bn,C=new X,D=new X(1,1,1),H=new X(0,1,0),se=(N,B,Q,oe=0,ve=1)=>j.compose(C.set(N,B,Q),z.setFromAxisAngle(H,oe),D.clone().multiplyScalar(ve)),J={},xe=(N,B,Q)=>(J[N]||(J[N]=new gl(B(),O,Q),a.add(J[N].mesh)),J[N]),Z=[],te=[];function ue(N,B,Q,oe){let ve=B%jc[N].length,Be=xe("b"+N+ve,()=>jc[N][ve]().geo(),N==="gite"||N==="logement"?14:10),ke=Math.max(Q.y,l(Q.x,Q.z))+.1,v=Be.poser(se(Q.x,ke,Q.z,Q.r),oe?.001:1,(B*.37+Q.x*.01)%1);v<0||(T(y,Q.x,Q.z,Q.e+3,"#000090"),Me=!0,L.couper(Q.x,Q.z,Q.e+3),te.push([Q.x,Q.z,Q.e*.72]),Q.pose=1,oe&&Z.push({s:Be,k:v,t:0,lot:Q}))}let Me=!0;ue("eglise",0,p.eglise),ue("mairie",0,p.mairie),p.fermes.forEach((N,B)=>ue("ferme",B,N));let he=new sn;he.setAttribute("position",new kt(new Float32Array(6),3));let ie=[],pe=[];function de(N,B){let[Q,oe]=h[N][B],ve=N==="telecabine",Be=N==="teleski"?6:N==="telesiege"?9.5:15,ke=N==="teleski"?1.1:N==="telesiege"?2.2:3,v=oe[0]-Q[0],I=oe[1]-Q[1],q=Math.hypot(v,I),W=Math.atan2(v,I),Y=Math.max(2,Math.round(q/(ve?78:46))),Se=xe("gare"+(ve?1:0),()=>Od(ve),24),He=xe("pyl"+N,()=>Fd(Be,ke),60),Ae=ve?6.2:4;Se.poser(se(Q[0],l(Q[0],Q[1])+.2,Q[1],W+Math.PI),1),Se.poser(se(oe[0],l(oe[0],oe[1])+.2,oe[1],W),1);let Re=[[Q[0],l(Q[0],Q[1])+Ae,Q[1]]];for(let De=1;De<Y;De++){let ce=De/Y,$e=Q[0]+v*ce,Ze=Q[1]+I*ce,Tt=l($e,Ze);He.poser(se($e,Tt,Ze,W),1),Re.push([$e,Tt+Be-.4,Ze]),L.couper($e,Ze,4)}Re.push([oe[0],l(oe[0],oe[1])+Ae,oe[1]]);let Ue=[];for(let De=0;De<Y;De++)for(let ce=0;ce<8;ce++){let $e=ce/8,Ze=Re[De],Tt=Re[De+1];Ue.push([tn(Ze[0],Tt[0],$e),tn(Ze[1],Tt[1],$e)-4*$e*(1-$e)*(ve?3:1.4),tn(Ze[2],Tt[2],$e)])}Ue.push(Re[Y]);let je=I/q,ot=-v/q;for(let De of[-1,1])for(let ce=0;ce<Ue.length-1;ce++)ie.push(Ue[ce][0]+je*ke*De,Ue[ce][1],Ue[ce][2]+ot*ke*De,Ue[ce+1][0]+je*ke*De,Ue[ce+1][1],Ue[ce+1][2]+ot*ke*De);he.setAttribute("position",new kt(new Float32Array(ie),3)),he.computeBoundingSphere();let Fe=[0];for(let De=1;De<Ue.length;De++)Fe.push(Fe[De-1]+Math.hypot(Ue[De][0]-Ue[De-1][0],Ue[De][1]-Ue[De-1][1],Ue[De][2]-Ue[De-1][2]));let lt=Math.round(Fe[Fe.length-1]*2/(ve?34:N==="telesiege"?17:13)),ee=xe("v"+N,N==="teleski"?Ud:ve?Dd:Nd,N==="telecabine"?90:260),ye=[];for(let De=0;De<lt;De++){let ce=ee.poser(se(0,-50,0),1);ce>=0&&(ee.V.array[ce*4+2]=ve?[3,0,4][De%3]:0,ye.push(ce))}for(let De=0;De<1;De+=.012)L.couper(Q[0]+v*De,Q[1]+I*De,ve?7:5.5);pe.push({type:N,C:Ue,S:Fe,L:Fe[Fe.length-1],nx:je,nz:ot,br:ke,sv:ee,ids:ye,ry:W,v:ve?7:N==="teleski"?4:5});let Xe=f.find(De=>De.type===N&&De.i===B);if(Xe){g(w,Xe.t,Xe.l,"#00ff00",!0),Me=!0,Xe.ouverte=1;for(let De=0;De<Xe.t.l;De+=6){let ce=Xe.t.a(De);L.couper(ce[0],ce[1],Xe.l*.56)}}}let We=new ln({vertexShader:"void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.05,.055,.065,1.);}"}),qe=new Or(he,We);qe.frustumCulled=!1,a.add(qe);let Oe=[[-44,62,-Math.PI/2],[-60,112,-Math.PI/2-.25],[-62,0,-Math.PI/2+.35],[-150,148,Math.PI+.1]],Ke=[];function Qe(N,B,Q){let oe=0,ve=Math.sin(Q),Be=Math.cos(Q);for(;l(N,B)>.15&&oe++<90;)N+=ve,B+=Be;for(;l(N,B)<.3&&oe++<200;)N-=ve*.5,B-=Be*.5;return[N,B]}let Ft=[],rt=[],xt=[[-34,24],[-42,88],[-52,-32],[-84,146]],Lt=[],nn={gite:N=>ue("gite",N,m.gite[N],vt),logement:N=>ue("logement",N,m.logement[N],vt),auberge:N=>ue("auberge",N,m.auberge[N],vt),commerce:N=>ue("commerce",N,m.commerce[N],vt),hotel:N=>ue("hotel",N,m.hotel[N],vt),residence:N=>ue("residence",N,m.residence[N],vt),palace:N=>ue("palace",N,m.palace[N],vt),service:N=>ue("service",N,m.service[N],vt),parking:N=>{ue("parking",N,m.parking[N],vt);let B=m.parking[N],Q=xe("voitureP",Qc,170),oe=Math.cos(B.r),ve=Math.sin(B.r),Be=Wn(N+40);for(let ke=0;ke<24;ke++)if(Be()<.86){let v=-14.7+ke%12*2.66,I=ke<12?7.2:-7.2,q=Q.poser(se(B.x+v*oe+I*ve,B.y+.3,B.z-v*ve+I*oe,B.r+(ke<12?0:Math.PI)),1);q>=0&&(Q.V.array[q*4+2]=Be()*8|0)}},epuration:N=>{N===0&&m.epuration[0]&&ue("epuration",0,m.epuration[0],vt)},chaufferie:N=>{N===0&&m.chaufferie[0]&&ue("chaufferie",0,m.chaufferie[0],vt)},sentier:N=>{let B=x[N%x.length];if(B){g(y,B,2.1,"#0000e0"),Me=!0,B.ouvert=1;for(let Q=0;Q<B.l;Q+=4){let oe=B.a(Q);L.couper(oe[0],oe[1],2.4)}}},refuge:N=>{let B=_[N];ue("refuge",N,{x:B[0],z:B[1],e:9,y:l(B[0],B[1]),r:Math.atan2(-B[0]+50,60-B[1])},vt)},teleski:N=>de("teleski",N),telesiege:N=>de("telesiege",N),telecabine:N=>de("telecabine",N),canons:N=>{let B=f.filter(oe=>oe.ouverte),Q=xe("canon",Wd,40);for(let oe=0;oe<6;oe++){let ve=B[(N+oe)%Math.max(1,B.length)];if(!ve)return;let Be=ve.t.a(ve.t.l*(.15+oe*.13)),ke=Be[0]+Be[3]*ve.l*.5,v=Be[1]-Be[2]*ve.l*.5;Q.poser(se(ke,l(ke,v),v,oe),1)}},ponton:N=>{let B=Oe[N],[Q,oe]=Qe(...B);xe("ponton",()=>Vd(20),6).poser(se(Q-Math.sin(B[2])*3,0,oe-Math.cos(B[2])*3,B[2]),1),Ke.push([Q,oe,B[2]])},barques:N=>{for(let B=0;B<4;B++){let Q=xe("barque",()=>eu(!1),24),oe=Q.poser(se(0,-20,0),1);rt.push({s:Q,id:oe,a:B*1.6+N,r:.35+(B*.17+N*.11)%.5,v:.012+B*.003,lent:1})}},plage:N=>{let[B,Q]=xt[N];T(w,B,Q,26,"#0000ff",!0),Me=!0,L.couper(B,Q,26);let oe=xe("parasol",zd,80),ve=Wn(N+3);for(let Be=0;Be<18;Be++){let ke=ve()*6.28,v=ve()*19,I=B+Math.cos(ke)*v,q=Q+Math.sin(ke)*v;if(l(I,q)<.5||u.dRue(I,q)<1.5)continue;let W=oe.poser(se(I,l(I,q),q,ve()*.6-1.9),1);W>=0&&(oe.V.array[W*4+2]=[5,3,4,7][Be%4])}xt[N].ouverte=1},camping:N=>{let B=[[28,22],[40,160],[6,-48],[-190,186]][N],Q=xe("tente",Bd,130),oe=Wn(N+11);L.couper(B[0],B[1],24),T(y,B[0],B[1],22,"#000048"),Me=!0;let ve=0;for(let Be=0;Be<90&&ve<28;Be++){let ke=oe()*6.28,v=Math.sqrt(oe())*26,I=B[0]+Math.cos(ke)*v,q=B[1]+Math.sin(ke)*v;if(l(I,q)<1.2||u.dRue(I,q)<2||u.pente(I,q)>.4||!u.boise(I,q))continue;ve++;let W=Q.poser(se(I,l(I,q)-.05,q,oe()*6,1.15),1);W>=0&&(Q.V.array[W*4+2]=[5,4,7,6,3][oe()*5|0])}},moteur:N=>{for(let B=0;B<2;B++){let Q=xe("horsbord",()=>eu(!0),8),oe=Q.poser(se(0,-20,0),1);rt.push({s:Q,id:oe,a:B*3+N*1.3,r:.55+.1*((N+B)%3),v:.1+.02*B,moteur:1})}},thermes:N=>{let[B,Q,oe]=[[-96,182,Math.PI-.15],[-14,-86,-2.2]][N];ue("thermes",N,{x:B,z:Q,e:17,y:Math.max(1.4,l(B,Q)),r:oe},vt)},roseliere:N=>{let B=xe("roseau",kd,240),Q=Wn(N+70),oe=0;for(let ve=0;ve<900&&oe<26;ve++){let Be=.15+N*.78+Q()*.7,ke=.7+Q()*.45,v=Ts[0]+Math.cos(Be)*270*ke,I=Ts[1]+Math.sin(Be)*120*ke,q=l(v,I);q>.25||q<-1||(oe++,B.poser(se(v,-.1,I,Q()*6,.8+Q()*.5),1))}},filtration:N=>{let B=xe("bassin",qd,8),Q=6+N%3*15,oe=118+(N/3|0)*12+N%3*5;B.poser(se(Q,l(Q,oe)+.1,oe,.35),1)},reboisement:(N,B)=>L.replanter(B/6),agents(){},gardes(){},ramassage(){},berges(){}},vt=!1,Rt={},k=!1;function Mn(N,B=!0){vt=B;let Q=[];for(let oe in N)for(Rt[oe]??=0;Rt[oe]<N[oe];)nn[oe]?.(Rt[oe],Rt[oe]+1),Rt[oe]++,Q.push(oe);return Q}function Ot(N,B){let Q=m[N];if(Q?.[B])return[Q[B].x,Q[B].z,Q[B].e*5+45];if(N==="refuge")return[..._[B],90];if(h[N]){let[oe,ve]=h[N][B];return[oe[0]*.6+ve[0]*.4,oe[1]*.6+ve[1]*.4,260]}if(N==="sentier"){let oe=x[B%x.length],ve=oe.a(oe.l*.3);return[ve[0],ve[1],220]}return N==="plage"?[...xt[B],110]:N==="ponton"?[Oe[B][0]-14,Oe[B][1],100]:N==="thermes"?[...[[-96,182],[-14,-86]][B],120]:null}{let N=xe("lampe",Gd,90);for(let B of d.slice(1,4))for(let Q=10;Q<B.t.l;Q+=26){let oe=B.t.a(Q),ve=(Q/26|0)%2?1:-1,Be=oe[0]-oe[3]*(B.l/2+.7)*ve,ke=oe[1]+oe[2]*(B.l/2+.7)*ve;Math.hypot(Be-u.place[0],ke-u.place[1])>16&&N.poser(se(Be,l(Be,ke),ke),1)}}let wt=[40,70,110][e],Ee=xe("voiture",Qc,wt),qt=[];{let N=Wn(8);for(let B=0;B<wt;B++){let Q=Ee.poser(se(0,-60,0),1);Ee.V.array[Q*4+2]=N()*8|0,qt.push({id:Q,s:N()*d[0].t.l,sens:B%2?1:-1,v:9+N()*3,q:0})}}let Je=await tu("foule",[70,130,240][e],r);Je.forEach(N=>a.add(N.mesh)),t(.82);let tt={};async function R(N){if(!tt[N]){let[B]=await tu(N,1,r);a.add(B.mesh),tt[N]=B}for(let B in tt)tt[B].mesh.visible=B===N;return tt[N]}let S=Je.length*Je[0].max,$=[];{let N=Wn(21);for(let B=0;B<S;B++)$.push({c:B%4,a:N(),b:N(),d:N(),e:N(),s:N()*1e3,sens:N()<.5?1:-1,k:N()})}let me=xe("sac",Hd,260),le=[];{let N=Wn(31);for(let B=0;B<260;B++){let Q=B%3,oe,ve,Be=0;do if(Q===0){let v=d[N()*d.length|0].t.a(N()*480),I=(N()<.5?-1:1)*(4+N()*5);oe=v[0]-v[3]*I,ve=v[1]+v[2]*I}else if(Q===1){let v=x[N()*3|0].a(N()*500),I=(N()-.5)*14;oe=v[0]-v[3]*I,ve=v[1]+v[2]*I}else{let v=N()*6.28;oe=Ts[0]+Math.cos(v)*275,ve=Ts[1]+Math.sin(v)*118;for(let I=0;I<40&&l(oe,ve)<.4;I++)oe+=Math.cos(v)*2,ve+=Math.sin(v)*2}while((l(oe,ve)<.3||l(oe,ve)>330)&&Be++<20);let ke=me.poser(se(oe,l(oe,ve)-.04,ve,N()*6,.9+N()*.8),0);me.V.array[ke*4+2]=[1,1,0,4][N()*4|0],le.push({id:ke,x:oe,z:ve,l:Q})}}let _e=new Jt(e>0?2048:1024,e>0?2048:1024,{depthBuffer:!0});_e.depthTexture=new kn(_e.width,_e.width,Sn),_e.depthTexture.compareFunction=cr,_e.depthTexture.minFilter=_e.depthTexture.magFilter=Gt;let Te=new Jt(2,2);Te.depthTexture=new kn(2,2,Sn),Te.depthTexture.compareFunction=cr,s.setRenderTarget(Te),s.clear(),s.setRenderTarget(null),ut.uOmbreT.value=_e.depthTexture;let ne=new nr(-1,1,1,-1,1,1400),ae=[o.blocs,o.horizon,F.lac,V.dome,qe],we=0;function Ge(N,B){let Q=Math.max(60,Math.min(330,B*1.15)),oe=ut.uSoleil.value;ne.left=ne.bottom=-Q,ne.right=ne.top=Q,ne.updateProjectionMatrix();let ve=l(N.x,N.z),Be=2*Q/_e.width;ne.position.set(N.x,ve,N.z).addScaledVector(oe,700),ne.lookAt(N.x,ve,N.z),ne.updateMatrixWorld();let ke=new X(N.x,ve,N.z).applyMatrix4(ne.matrixWorldInverse),v=ke.x-Math.round(ke.x/Be)*Be;ne.translateX(v),ne.updateMatrixWorld(),ut.uOmbreM.value.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ae.forEach(I=>I.visible=!1),ut.uPasse.value=1,ut.uOmbreOn.value=0,ut.uOmbreT.value=Te.depthTexture,s.setRenderTarget(_e),s.clear(),s.render(a,ne),s.setRenderTarget(null),ut.uPasse.value=0,ut.uOmbreOn.value=1,ut.uOmbreT.value=_e.depthTexture,ae.forEach(I=>I.visible=!0)}let A={x:150,z:90,y:20,d:330,a:.62,p:.34,X:150,Z:90,D:330,A:.62,P:.34},re={t:1},fe={w:0,h:0,dpr:1};function be(N,B,Q){fe.w=N,fe.h=B,fe.dpr=Q,s.setPixelRatio(Q),s.setSize(N,B,!1),c.aspect=N/B,c.fov=N/B<.8?52:38,c.updateProjectionMatrix()}function Pe(N,B,Q,oe,ve){if(A.X=N,A.Z=B,Q&&(A.D=Q),oe!==void 0){let Be=(oe-A.A)%6.2832;Be>3.1416&&(Be-=6.2832),Be<-3.1416&&(Be+=6.2832),A.A+=Be}ve&&(A.P=ve)}let Ce={x:0,y:0};function nt(N,B){B&&(A.X=B.x,A.Z=B.z),A.X=Math.max(-620,Math.min(760,A.X)),A.Z=Math.max(-420,Math.min(640,A.Z)),A.D=Math.max(B?9:34,Math.min(B?60:720,A.D)),A.P=Math.max(B?.1:.13,Math.min(1.25,A.P));let Q=1-Math.exp(-N*(B?7:4.2));A.x+=(A.X-A.x)*Q,A.z+=(A.Z-A.z)*Q,A.d+=(A.D-A.d)*Q,A.a+=(A.A-A.a)*Q,A.p+=(A.P-A.p)*Q;let oe=Math.max(0,l(A.x,A.z))+(B?2:4);A.y+=(oe-A.y)*Q;let ve=A.x-Math.sin(A.a)*Math.cos(A.p)*A.d,Be=A.z+Math.cos(A.a)*Math.cos(A.p)*A.d,ke=A.y+Math.sin(A.p)*A.d;ke=Math.max(ke,l(ve,Be)+(B?1.6:9),1.6),c.position.set(ve,ke,Be),c.lookAt(A.x,A.y,A.z),c.clearViewOffset(),(Ce.x||Ce.y)&&c.setViewOffset(fe.w,fe.h,Ce.x,Ce.y,fe.w,fe.h),c.near=Math.max(.35,A.d*.02),c.updateProjectionMatrix(),c.updateMatrixWorld()}let ge=new Wr,ht=new gt;function Ye(N,B){ht.set(N/fe.w*2-1,1-B/fe.h*2),ge.setFromCamera(ht,c);let Q=ge.ray.origin,oe=ge.ray.direction,ve=0;for(let Be=0;Be<400;Be++){let ke=Q.x+oe.x*ve,v=Q.y+oe.y*ve,I=Q.z+oe.z*ve,q=Math.max(0,l(ke,I));if(v<q+.05)return[ke,I];if(ve+=Math.max(.4,(v-q)*.55),ve>3e3)return null}return null}let Ie=new X;function ft(N,B,Q){return Ie.set(N,B,Q).project(c),Ie.z>1?null:[(Ie.x*.5+.5)*fe.w,(.5-Ie.y*.5)*fe.h,c.position.distanceTo(C.set(N,B,Q))]}let Bt=ut.uSaison.value,un=[0,0,0,0],_i=[.05,.04,.04],yi=0,Su=0,Cl=1,Pl=0,ii=[[60,330],[420,470],[420,230],[40,-140]],as=0;function da(N,B){ut.uTemps.value+=N,yi++;let Q=B.f,oe=B.saison,ve=Xt(0,.16,Q);for(let ee=0;ee<4;ee++)Bt.setComponent(ee,0);Bt.setComponent((oe+3)%4,1-ve),Bt.setComponent(oe,Bt.getComponent(oe)+ve);let Be=ii[oe],ke=ii[(oe+3)%4][1],v=tn(Be[0],Be[1],Xt(.05,1,Q));v=tn(ke,v,Xt(0,.12,Q)),oe===3&&(v+=(1-(B.neige??1))*150),ut.uNeige.value=v,ut.uGel.value=oe===3?Xt(.12,.4,Q):oe===0?1-Xt(0,.18,Q):0;for(let ee=0;ee<3;ee++)_i[ee]+=(B.P[ee]-_i[ee])*Math.min(1,N*.8);ut.uP.value.set(..._i);let I=_i[0]*.6+_i[1]*.25+_i[2]*.15,q=Math.pow(Math.max(0,I-.14),1.25)*1.25,W=V.regler((Q+.13)%1,Bt,q,B.gris||0);o.ombres(s,yi<3),Me&&(o.tMonde.needsUpdate=o.tLocal.needsUpdate=!0,Me=!1);for(let ee=Z.length-1;ee>=0;ee--){let ye=Z[ee];ye.t+=N/1.5,ye.s.pousse(ye.k,Math.min(1,ye.t)),ye.t>=1&&Z.splice(ee,1)}let Y=Math.min(wt,B.V<=0?0:Math.round(3+11*Math.log10(1+B.V*(B.voitures??1))*(B.voitures??1))),Se=d[0].t,He=Xt(wt*.5,wt,Y);for(let ee of qt){if(ee.id>=Y){ee.vu!==0&&(ee.vu=0,Ee.pousse(ee.id,0));continue}ee.vu!==1&&(ee.vu=1,Ee.pousse(ee.id,1)),ee.s+=ee.sens*ee.v*N*(1-He*(.45+.5*Math.max(0,Math.sin(ee.s*.02+ut.uTemps.value*.3)))),ee.s<0&&(ee.s=Se.l),ee.s>Se.l&&(ee.s=0);let ye=Se.a(ee.s,un),Xe=-1.55*ee.sens,De=ye[0]-ye[3]*Xe,ce=ye[1]+ye[2]*Xe,$e=ye[2]*ee.sens,Ze=ye[3]*ee.sens,Tt=l(De,ce),Dt=l(De+$e*1.4,ce+Ze*1.4),An=l(De-$e*1.4,ce-Ze*1.4);z.setFromEuler(Sr.set(-Math.atan2(Dt-An,2.8),Math.atan2($e,Ze),0,"YXZ")),j.compose(C.set(De,(Dt+An)/2+.08,ce),z,os),Ee.bouger(ee.id,j)}for(let ee of pe){let ye=ee.type==="teleski"?oe===3||oe===0&&Q<.2:1;!ye&&ee.gele||(ee.gele=!ye,ee.t=((ee.t||0)+N*ee.v)%(2*ee.L),ee.ids.forEach((Xe,De)=>{let ce=(ee.t+De*2*ee.L/ee.ids.length)%(2*ee.L),$e=1;ce>ee.L&&(ce=2*ee.L-ce,$e=-1);let Ze=1;for(;Ze<ee.S.length-1&&ee.S[Ze]<ce;)Ze++;let Tt=(ce-ee.S[Ze-1])/(ee.S[Ze]-ee.S[Ze-1]),Dt=ee.C[Ze-1],An=ee.C[Ze];ee.sv.bouger(Xe,se(tn(Dt[0],An[0],Tt)+ee.nx*ee.br*$e,tn(Dt[1],An[1],Tt),tn(Dt[2],An[2],Tt)+ee.nz*ee.br*$e,ee.ry+($e<0?Math.PI:0)))}))}let Ae=ut.uGel.value>.3,Re=0;for(let ee of rt){let ye=ee.moteur&&B.sansMoteur;if(Ae||ye&&ee.moteur){ee.s.bouger(ee.id,se(0,-30,0));continue}ee.a+=ee.v*N*(ee.moteur,1);let Xe=Ts[0]-0+Math.cos(ee.a)*205*ee.r*1.05+25,De=Ts[1]+Math.sin(ee.a)*78*ee.r*1.1+Math.sin(ee.a*2.3)*8,ce=-Math.sin(ee.a)*205*ee.r,$e=Math.cos(ee.a)*78*ee.r,Ze=Math.atan2(ce,$e);if(z.setFromEuler(Sr.set(ee.moteur?-.09:0,Ze,Math.sin(ut.uTemps.value*1.4+ee.a*9)*.05,"YXZ")),j.compose(C.set(Xe,-.12+Math.sin(ut.uTemps.value*1.1+ee.id)*.05,De),z,os),ee.s.bouger(ee.id,j),ee.moteur&&Re<6){let Tt=Math.hypot(ce,$e);F.sillages[Re++].set(Xe-ce/Tt*2,De-$e/Tt*2,Math.atan2($e,ce),1)}}for(;Re<6;)F.sillages[Re++].w=0;Je.forEach(ee=>ee.debut());let Ue=Math.min(S,Math.round(6+58*Math.log10(1+B.V*.35+B.H*.1)*Xt(0,40,B.V+12)*tn(1,.25,W))),je=f.filter(ee=>ee.ouverte),ot=x.filter(ee=>ee.ouvert),Fe=oe===3||oe===0&&Q<.15,lt=ut.uTemps.value;for(let ee=0;ee<Ue;ee++){let ye=$[ee],Xe=Je[ye.c],De=ye.a,ce,$e,Ze;if(Fe&&je.length&&De<.42){let Ct=je[ye.b*je.length|0],_t=Ct.t.l,bt=(lt*(7+ye.d*5)+ye.s*9)%_t,zt=Ct.t.a(bt,un),Cn=Math.sin(bt*.11+ye.e*6)*Ct.l*.32,pa=Math.cos(bt*.11+ye.e*6)*Ct.l*.32*.11;ce=zt[0]-zt[3]*Cn,$e=zt[1]+zt[2]*Cn,Ze=Math.atan2(zt[2]-zt[3]*pa,zt[3]+zt[2]*pa),Xe.mettre(ce,l(ce,$e),$e,Ze,15,15,0,1.3,ye.k);continue}if(!Fe&&ot.length&&De<.34){let Ct=ot[ye.b*ot.length|0].l?ot[ye.b*ot.length|0]:ot[0],_t=Ct.l,bt=(lt*1.7*(.8+ye.d*.4)+ye.s*7)%(2*_t),zt=1;bt>_t&&(bt=2*_t-bt,zt=-1);let Cn=Ct.a(bt,un);ce=Cn[0]+(ye.e-.5),$e=Cn[1]+(ye.d-.5),Er(Xe,ce,$e,Math.atan2(Cn[2]*zt,Cn[3]*zt),lt+ye.s,1.3,ye.k);continue}if(oe===1&&Ke.length&&De<.42){let Ct=Ke[ye.b*Ke.length|0],_t=17+ye.d*7,bt=(ye.e-.5)*(_t>18?5.6:2);ce=Ct[0]+Math.sin(Ct[2])*_t+Math.cos(Ct[2])*bt,$e=Ct[1]+Math.cos(Ct[2])*_t-Math.sin(Ct[2])*bt,Xe.mettre(ce,.84,$e,ye.k*6,14,14,0,1.25,ye.k);continue}if(oe===1&&xt[0].ouverte&&De<.56){let Ct=xt.filter(pa=>pa.ouverte),_t=Ct[ye.b*Ct.length|0],bt=ye.d*6.28,zt=5+ye.e*16;ce=_t[0]+Math.cos(bt)*zt,$e=_t[1]+Math.sin(bt)*zt;let Cn=l(ce,$e);Cn>-.7&&Xe.mettre(ce,Cn,$e,ye.k*6,14,14,0,1.25,ye.k);continue}let Tt=ye.b<.3?d[0]:d[1+(ye.b*97|0)%5],Dt=Math.min(Tt.t.l,Tt===d[0]?520:1e9),An=Tt===d[0]?Tt.t.l-560:0,Rn=(lt*1.6*(.75+ye.d*.5)+ye.s*11)%(2*Dt),Yn=1;Rn>Dt&&(Rn=2*Dt-Rn,Yn=-1);let pt=Tt.t.a(An+Rn,un),$t=(ye.e<.5?-1:1)*(Tt.m==="p"?ye.e*Tt.l*.45:Tt.l*.5+.9);if(ce=pt[0]-pt[3]*$t,$e=pt[1]+pt[2]*$t,ye.d<.16){Xe.mettre(ce,l(ce,$e)+.04,$e,ye.k*6.28,14,14,0,1.25,ye.k);continue}Er(Xe,ce,$e,Math.atan2(pt[2]*Yn,pt[3]*Yn),lt*1+ye.s,1.25,ye.k)}if(Je.forEach(ee=>ee.fin()),B.maire){let ee=B.maire,ye=tt[ee.sexe];if(ye){ye.debut();let Xe=16,De=16,ce=0;if(ee.salut>0){let $e=(1-ee.salut)*25;Xe=16+Math.min(25,$e|0),De=Math.min(41,Xe+1),ce=$e%1}else if(ee.marche>.02){let $e=ee.pas%16;Xe=$e|0,De=(Xe+1)%16,ce=$e-Xe}ye.mettre(ee.x,l(ee.x,ee.z)+.05,ee.z,ee.r,Xe,De,ce,1.35,0),ye.fin()}}if(yi%20===1)for(let ee of le){let ye=B.P[ee.l],Xe=(ee.id/3|0)/87<Math.max(.04,Math.pow(Math.max(0,ye-.12),1.3)*1.15)?1:0;ee.pris&&ut.uTemps.value-ee.quand>45&&(ee.pris=0),ee.vu!==Xe&&!ee.pris&&(ee.vu=Xe,me.pousse(ee.id,Xe)),Xe||(ee.pris=0)}nt(N,B.suivi?B.maire:null),L.uOeil.value.copy(c.position),L.uPres.value=B.suivi?A.d*.55:A.d*.42,s.info.reset(),(--we<=0||B.net)&&(we=as?10:e>1?1:3,(W<.98||yi<5)&&Ge({x:A.x,z:A.z},A.d)),c.position.x-0<700&&A.x<420&&(!as||yi%3===0||B.net)&&F.reflet(s,a,c,ee=>{o.horizon.visible=ee||!0,V.dome.visible=!0,qe.visible=ee,Je.forEach(ye=>ye.mesh.visible=ee&&ye.n>0),J.voiture&&(J.voiture.mesh.visible=ee)}),s.setRenderTarget(null),s.clear(),s.render(a,c)}let Sr=new ui,os=new X(1,1,1);function Er(N,B,Q,oe,ve,Be,ke){let v=ve*13.5%14,I=v|0;N.mettre(B,l(B,Q)+.04,Q,oe,I,(I+1)%14,v-I,Be,ke)}let fa=(N,B)=>{if(l(N,B)<.5||u.pente(N,B)>1.1)return!1;for(let Q of te)if(Math.hypot(Q[0]-N,Q[1]-B)<Q[2])return!1;return!0};function ls(N){let B=le[N];return!B||!B.vu||B.pris?!1:(B.pris=1,B.quand=ut.uTemps.value,B.vu=0,me.pousse(B.id,0),!0)}return await R(i||"elle"),t(.9),{eco:N=>{as=N},r:s,scene:a,cam:c,C:A,H:l,plan:u,image:da,dimension:be,viser:Pe,sol:Ye,ecran:ft,decal:Ce,synchroniser:Mn,ouEst:Ot,maire:R,libre:fa,SACS:le,prendre:ls,taille:fe,foret:L,compiler:()=>s.compileAsync?s.compileAsync(a,c):null,LAC:Ts,relief:o,U:ut}}var vl=["Printemps","\xC9t\xE9","Automne","Hiver"],xn=["village","montagne","lac"],ws={village:"Le village",montagne:"La montagne",lac:"Le lac"},Ji=75,$d=6,qn=[{id:"gite",lieu:"village",groupe:"accueillir",nom:"G\xEEte",un:"un g\xEEte",d:"Un petit chalet \xE0 louer.",cout:250,k:1.2,max:14,lits:8,pers:1},{id:"commerce",lieu:"village",groupe:"accueillir",nom:"Commerce",un:"un commerce",d:"Boulangerie, fromagerie, magasin de sport.",cout:900,k:1.75,max:8,panier:.5,attr:6,s:[1,1,1,1],pers:3,pol:1},{id:"auberge",lieu:"village",groupe:"accueillir",nom:"Auberge",un:"une auberge",d:"Des chambres et une bonne table.",cout:5200,k:1.25,max:10,lits:34,panier:.05,pers:5,pol:3,si:n=>n.n.gite>=4},{id:"parking",lieu:"village",groupe:"accueillir",nom:"Parking",un:"un parking",d:"Les gens viennent \xE0 la journ\xE9e. Leurs voitures aussi.",cout:14e3,k:1.7,max:6,lits:110,pol:60,pers:1,si:n=>n.n.auberge>=2},{id:"hotel",lieu:"village",groupe:"accueillir",nom:"H\xF4tel",un:"un h\xF4tel",d:"Quatre \xE9tages, balcons plein sud.",cout:11e4,k:1.28,max:8,lits:160,panier:.15,pers:20,pol:20,si:n=>n.n.auberge>=4},{id:"residence",lieu:"village",groupe:"accueillir",nom:"R\xE9sidence",un:"une r\xE9sidence",d:"Des centaines de lits, et du b\xE9ton pour cinquante ans.",cout:32e5,k:1.38,max:8,lits:620,pers:35,pol:130,si:n=>n.n.hotel>=3},{id:"palace",lieu:"village",groupe:"accueillir",nom:"Palace",un:"un palace",d:"Peu de clients, qui d\xE9pensent beaucoup.",cout:6e7,k:2.4,max:3,lits:160,panier:2,attr:260,s:[.8,1,.8,1.2],pers:90,pol:60,si:n=>n.n.hotel>=5},{id:"logement",lieu:"village",groupe:"vivre",nom:"Logements",un:"des logements",d:"Sans habitants, personne pour faire tourner le village.",cout:1100,k:1.62,max:14,habx:1.36,hab:16},{id:"service",lieu:"village",groupe:"vivre",nom:"Service public",un:"un service public",d:"\xC9cole, m\xE9decin, cr\xE8che : la vie \xE0 l\u2019ann\xE9e.",cout:9e3,k:4.2,max:5,serv:7,pers:6,si:n=>n.n.logement>=3},{id:"agents",lieu:"village",groupe:"proteger",nom:"Agents de propret\xE9",un:"une \xE9quipe de propret\xE9",d:"Ils passent tous les matins.",cout:350,k:1.36,max:12,abs:9},{id:"epuration",lieu:"village",groupe:"proteger",nom:"Station d\u2019\xE9puration",un:"une station d\u2019\xE9puration",d:"Traite les eaux avant le lac.",cout:26e3,k:1.62,max:8,abs:85,absLac:30,si:n=>n.n.auberge>=2||n.n.agents>=5},{id:"chaufferie",lieu:"village",groupe:"proteger",nom:"Chaufferie bois",un:"une chaufferie bois",d:"Remplace le fioul des chaudi\xE8res.",cout:26e5,k:1.75,max:6,abs:620,si:n=>n.n.hotel>=2||n.n.epuration>=4},{id:"sentier",lieu:"montagne",groupe:"accueillir",nom:"Sentier balis\xE9",un:"un sentier",d:"Des traces de peinture et de belles vues.",cout:180,k:1.42,max:8,attr:12,s:[.7,1.3,1,.4]},{id:"refuge",lieu:"montagne",groupe:"accueillir",nom:"Refuge",un:"un refuge",d:"Une soupe et un dortoir \xE0 2 000 m\xE8tres.",cout:3800,k:1.9,max:4,lits:18,attr:42,s:[.6,1.4,.9,.5],panier:.1,pers:2,pol:3,si:n=>n.n.sentier>=2},{id:"teleski",lieu:"montagne",groupe:"accueillir",nom:"T\xE9l\xE9ski",un:"un t\xE9l\xE9ski",d:"La premi\xE8re perche. Seulement l\u2019hiver.",cout:16e3,k:1.62,max:4,attr:110,s:[.1,0,0,2.4],panier:.15,pers:4,pol:14,neige:1,si:n=>n.n.gite>=5},{id:"telesiege",lieu:"montagne",groupe:"accueillir",nom:"T\xE9l\xE9si\xE8ge",un:"un t\xE9l\xE9si\xE8ge",d:"Ski l\u2019hiver, v\xE9lo et marche l\u2019\xE9t\xE9.",cout:48e4,k:1.6,max:4,attr:560,s:[.3,.8,.4,2.2],panier:.35,pers:12,pol:60,neige:.8,si:n=>n.n.teleski>=2},{id:"telecabine",lieu:"montagne",groupe:"accueillir",nom:"T\xE9l\xE9cabine",un:"une t\xE9l\xE9cabine",d:"Le sommet pour tout le monde, en huit minutes.",cout:4e7,k:2.6,max:2,attr:3400,s:[.7,1.2,.8,1.8],panier:1,pers:45,pol:240,neige:.5,si:n=>n.n.telesiege>=2},{id:"canons",lieu:"montagne",groupe:"accueillir",nom:"Canons \xE0 neige",un:"des canons \xE0 neige",d:"Quand la neige manque. Ils boivent le lac.",cout:18e4,k:1.9,max:5,froid:.09,pol:45,polLac:45,si:n=>n.n.teleski>=1&&n.an>=2},{id:"gardes",lieu:"montagne",groupe:"proteger",nom:"Garde nature",un:"un garde nature",d:"Il conna\xEEt chaque marmotte.",cout:420,k:1.36,max:12,abs:9},{id:"ramassage",lieu:"montagne",groupe:"proteger",nom:"\xC9quipe de ramassage",un:"une \xE9quipe de ramassage",d:"\xC0 la fonte des neiges, tout r\xE9appara\xEEt.",cout:21e3,k:1.62,max:8,abs:85,si:n=>n.n.gardes>=3},{id:"reboisement",lieu:"montagne",groupe:"proteger",nom:"Reboisement",un:"une parcelle rebois\xE9e",d:"Des m\xE9l\xE8zes et des \xE9pic\xE9as, plant\xE9s \xE0 la main.",cout:22e5,k:1.75,max:6,abs:620,si:n=>n.n.ramassage>=2},{id:"ponton",lieu:"lac",groupe:"accueillir",nom:"Ponton",un:"un ponton",d:"Pour s\u2019asseoir les pieds dans l\u2019eau.",cout:650,k:1.7,max:4,attr:20,s:[.7,1.8,.7,.2]},{id:"barques",lieu:"lac",groupe:"accueillir",nom:"Barques",un:"des barques",d:"\xC0 la rame, sans bruit.",cout:4200,k:1.7,max:5,attr:46,s:[.6,1.9,.7,0],panier:.08,pers:1,pol:1,si:n=>n.n.ponton>=1},{id:"plage",lieu:"lac",groupe:"accueillir",nom:"Plage",un:"une plage",d:"Du sable apport\xE9 par camion.",cout:38e3,k:1.8,max:4,attr:190,s:[.3,2.4,.3,0],panier:.15,pers:4,pol:22,si:n=>n.n.barques>=1},{id:"camping",lieu:"lac",groupe:"accueillir",nom:"Camping",un:"un camping",d:"Vue sur l\u2019eau, sanitaires au fond.",cout:9e4,k:1.6,max:4,lits:210,pers:4,pol:65,si:n=>n.n.plage>=1},{id:"moteur",lieu:"lac",groupe:"accueillir",nom:"Bateaux \xE0 moteur",un:"des bateaux \xE0 moteur",d:"\xC7a va vite et \xE7a pla\xEEt. L\u2019eau, elle, s\u2019en souvient.",cout:9e5,k:1.7,max:4,attr:720,s:[.4,2.3,.5,0],panier:.5,pers:10,pol:210,si:n=>n.n.plage>=2},{id:"thermes",lieu:"lac",groupe:"accueillir",nom:"Bains du lac",un:"des bains",d:"Eau chaude, sapins, silence. Ouverts toute l\u2019ann\xE9e.",cout:5e7,k:2.6,max:2,attr:2300,s:[1.1,1,1.3,1.3],panier:1.5,pers:40,pol:90,si:n=>n.n.plage>=3},{id:"berges",lieu:"lac",groupe:"proteger",nom:"Entretien des berges",un:"une \xE9quipe pour les berges",d:"Ramasse avant que le vent n\u2019emporte.",cout:420,k:1.36,max:12,abs:9},{id:"roseliere",lieu:"lac",groupe:"proteger",nom:"Roseli\xE8re",un:"une roseli\xE8re",d:"Les roseaux filtrent l\u2019eau, les oiseaux reviennent.",cout:23e3,k:1.62,max:8,abs:85,si:n=>n.n.berges>=3},{id:"filtration",lieu:"lac",groupe:"proteger",nom:"Bassin de filtration",un:"un bassin de filtration",d:"Rien n\u2019arrive au lac sans passer par l\xE0.",cout:24e5,k:1.75,max:6,abs:620,si:n=>n.n.roseliere>=2}],Ki=Object.fromEntries(qn.map(n=>[n.id,n])),ji=[{id:"dechets",nom:"Remportez vos d\xE9chets",d:"Plus de poubelles au bord des sentiers.",plus:"Moins 12 % de pollution partout",moins:"Moins 3 % d\u2019envie de venir",em:{village:.88,montagne:.88,lac:.88},dem:.97,si:()=>!0},{id:"centre",nom:"Centre sans voiture",d:"On se gare \xE0 l\u2019entr\xE9e et on marche.",plus:"Moins 25 % de pollution au village",moins:"Moins 8 % d\u2019envie de venir, 3 points d\u2019humeur",em:{village:.75},dem:.92,hum:-3,si:n=>n.n.parking>=1},{id:"rames",nom:"Lac sans moteur",d:"Rames, voiles et bras seulement.",plus:"Les bateaux \xE0 moteur ne polluent plus",moins:"Ils n\u2019attirent presque plus",fixe:{moteur:.05},attrx:{moteur:.2},hum:2,si:n=>n.n.moteur>=1},{id:"calme",nom:"Zones de tranquillit\xE9",d:"L\u2019hiver, on laisse dormir la faune.",plus:"Moins 25 % de pollution en montagne",moins:"Moins 12 % d\u2019attrait en montagne",em:{montagne:.75},attrLieu:{montagne:.88},si:n=>n.n.teleski>=1},{id:"principale",nom:"Priorit\xE9 aux habitants",d:"Plus de nouvelles r\xE9sidences secondaires.",plus:"Un quart d\u2019habitants en plus, 8 points d\u2019humeur",moins:"Moins 12 % de places d\u2019accueil",habm:1.25,hum:8,litsx:.88,si:n=>n.n.hotel>=1},{id:"nuit",nom:"Nuit noire",d:"Le village \xE9teint \xE0 23 h. On revoit la Voie lact\xE9e.",plus:"Moins 10 % de pollution au village et en montagne",moins:"2 points d\u2019humeur",em:{village:.9,montagne:.9},hum:-2,si:n=>n.n.auberge>=3},{id:"neigevraie",nom:"Neige naturelle seulement",d:"Quand il neige, on skie. Sinon, on marche.",plus:"Les canons s\u2019arr\xEAtent, le lac garde son eau",moins:"Les hivers doux rapportent moins",fixe:{canons:0},froid0:1,si:n=>n.n.canons>=1}],Qi=[{id:"panneau",t:"c",nom:"Un panneau sur la route",d:"\xAB Village de montagne, 4 km. \xBB \xC7a suffit pour commencer.",cout:120,attrLieu:{montagne:1.5,village:1.5,lac:1.5},si:n=>n.gagne>=60},{id:"office",t:"c",nom:"Office de tourisme",d:"Quelqu\u2019un accueille les visiteurs \xE0 ta place, sans arr\xEAt.",cout:900,auto:1,si:n=>n.n.gite>=3},{id:"carte",t:"c",nom:"Carte des sentiers",d:"Les randonneurs restent un jour de plus.",cout:1600,panierx:1.25,si:n=>n.n.sentier>=3},{id:"compost",t:"p",nom:"Tri et compost",d:"Le village s\xE9pare ses d\xE9chets.",cout:2800,em:{village:.85},si:n=>n.n.agents>=2},{id:"marche",t:"v",nom:"March\xE9 du samedi",d:"Tomme, miel et comm\xE9rages.",cout:3600,panierx:1.2,hum:4,si:n=>n.n.commerce>=2},{id:"carnet",t:"c",nom:"Article dans un guide",d:"\xAB Un secret bien gard\xE9. \xBB Plus pour longtemps.",cout:9e3,attrLieu:{village:1.4,montagne:1.4,lac:1.4},si:n=>n.n.auberge>=1},{id:"consigne",t:"p",nom:"Refuges sans d\xE9chets",d:"Gourdes, consignes, rien ne reste l\xE0-haut.",cout:14e3,em:{montagne:.82},si:n=>n.n.refuge>=1},{id:"savon",t:"p",nom:"Cr\xE8mes solaires interdites au lac",d:"Un film gras de moins sur l\u2019eau.",cout:24e3,em:{lac:.82},si:n=>n.n.plage>=1},{id:"fete",t:"v",nom:"F\xEAte du village",d:"Pour ceux qui vivent ici, pas pour les autres.",cout:3e4,hum:6,si:n=>n.n.logement>=4},{id:"ecole",t:"c",nom:"\xC9cole de ski",d:"Des bonnets rouges en file indienne.",cout:46e3,attrx:{teleski:1.5,telesiege:1.5},si:n=>n.n.teleski>=2},{id:"influence",t:"c",nom:"Inviter un influenceur",d:"Deux millions d\u2019abonn\xE9s d\xE9couvrent ton ponton.",cout:9e4,attrLieu:{lac:1.9},em:{lac:1.15},si:n=>n.n.barques>=2},{id:"navette",t:"p",nom:"Navettes \xE9lectriques",d:"Toutes les dix minutes, depuis la gare d\u2019en bas.",cout:26e4,em:{village:.78},hum:2,si:n=>n.n.parking>=1},{id:"reserver",t:"v",nom:"R\xE9servation en ligne",d:"On sait enfin qui vient, et quand. D\xE9bloque les quotas.",cout:22e3,quota:1,si:n=>n.n.auberge>=3},{id:"fibre",t:"v",nom:"La fibre au village",d:"Certains viennent travailler ici, et restent.",cout:6e5,habm:1.25,hum:3,si:n=>n.n.hotel>=1},{id:"isolation",t:"p",nom:"R\xE9nover les chalets",d:"Moiti\xE9 moins de chauffage.",cout:14e5,em:{village:.8},si:n=>n.n.hotel>=2},{id:"alpages",t:"p",nom:"Rouvrir les alpages",d:"Les vaches entretiennent mieux que les machines.",cout:18e5,absx:{montagne:1.35},panierx:1.08,si:n=>n.n.gardes>=5},{id:"etoiles",t:"c",nom:"Classement \xAB Grande station \xBB",d:"Un logo sur les brochures. Et les cars arrivent.",cout:4e6,attrLieu:{village:1.5,montagne:1.5,lac:1.3},em:{village:1.1},si:n=>n.n.telesiege>=1},{id:"frayere",t:"p",nom:"Recr\xE9er les fray\xE8res",d:"Les truites retrouvent o\xF9 pondre.",cout:5e6,absx:{lac:1.4},si:n=>n.n.roseliere>=3},{id:"saisonniers",t:"v",nom:"Maison des saisonniers",d:"Dormir ailleurs que dans son camion.",cout:9e6,persx:.75,hum:5,si:n=>n.n.residence>=1},{id:"solaire",t:"p",nom:"Toits solaires",d:"Trois cents jours de soleil, autant s\u2019en servir.",cout:24e6,fixeTout:.75,si:n=>n.n.chaufferie>=1},{id:"festival",t:"c",nom:"Festival d\u2019altitude",d:"Quarante mille personnes, une prairie.",cout:3e7,attrLieu:{montagne:1.5,village:1.3},em:{montagne:1.15},hum:-4,si:n=>n.n.residence>=2},{id:"train",t:"p",nom:"Le train jusqu\u2019au village",d:"Neuf visiteurs sur dix laissent leur voiture chez eux.",cout:14e7,em:{village:.55,lac:.85,montagne:.85},attrLieu:{village:1.25},si:n=>n.projets.navette&&n.n.residence>=2},{id:"saison4",t:"c",nom:"Vivre les quatre saisons",d:"Brame du cerf, bains, raquettes : le printemps et l\u2019automne se remplissent.",cout:9e7,lisse:.5,si:n=>n.n.thermes>=1||n.n.telecabine>=1},{id:"heliport",t:"c",nom:"H\xE9liport priv\xE9",d:"Pour ceux qui trouvent la route trop longue.",cout:2e8,panierx:1.35,em:{montagne:1.25,village:1.12},hum:-8,si:n=>n.n.palace>=1},{id:"remise",t:"p",nom:"D\xE9monter une piste",d:"La for\xEAt reprend sa place en dix ans.",cout:26e7,absx:{montagne:1.5},em:{montagne:.85},si:n=>n.n.telecabine>=1},{id:"reserve",t:"p",nom:"Rive ouest en r\xE9serve",d:"Personne n\u2019y va. C\u2019est tout l\u2019int\xE9r\xEAt.",cout:3e8,absx:{lac:1.6},em:{lac:.8},si:n=>n.n.filtration>=2},{id:"patrimoine",t:"c",nom:"Classement au patrimoine",d:"On ne vient plus pour consommer, on vient pour voir.",cout:5e8,panierx:1.6,si:n=>Math.max(n.P.village,n.P.montagne,n.P.lac)<35&&n.n.palace>=1},{id:"cooperative",t:"v",nom:"Les habitants au capital",d:"Les remont\xE9es appartiennent \xE0 ceux qui vivent ici.",cout:8e8,hum:12,panierx:1.15,si:n=>n.n.telecabine>=2},{id:"parc",t:"p",nom:"Parc naturel de la vall\xE9e",d:"Le village grandit encore, la montagne a le dernier mot.",cout:15e8,absx:{village:1.4,montagne:1.6,lac:1.6},panierx:1.25,si:n=>n.projets.remise&&n.projets.reserve}],aa=Object.fromEntries(Qi.map(n=>[n.id,n])),pr=[{id:"meteo",titre:"Grand beau tout le week-end",d:"La route est d\xE9j\xE0 bouch\xE9e en bas de la vall\xE9e.",a:["Ouvrir le pr\xE9 aux voitures",{sec:14,P:{village:7}}],b:["Afficher complet",{hum:4,P:{village:-2}}],si:n=>n.V>60},{id:"promoteur",titre:"Un promoteur au bureau",d:"Il veut cent appartements face au lac. Il a apport\xE9 le champagne.",a:["Vendre le terrain",{sec:45,P:{lac:12,village:5},hum:-6}],b:["Le raccompagner",{hum:5}],si:n=>n.n.hotel>=1},{id:"loup",titre:"Un loup au-dessus du refuge",d:"Les \xE9leveurs s\u2019inqui\xE8tent, les photographes accourent.",a:["Organiser des safaris",{sec:16,P:{montagne:8}}],b:["Fermer le secteur",{sec:-4,P:{montagne:-6}}],si:n=>n.n.refuge>=1},{id:"algues",titre:"Le lac verdit",d:"Une nappe d\u2019algues contre les pontons.",a:["Traiter au produit",{sec:-3,P:{lac:6},dem:1.1,t:40}],b:["Fermer la baignade",{P:{lac:-9},dem:.8,t:40}],si:n=>n.P.lac>35&&n.n.ponton>=1},{id:"tournage",titre:"Un tournage",d:"Une s\xE9rie polici\xE8re veut ta place pendant un mois.",a:["Accepter",{sec:20,hum:-3,dem:1.25,t:70}],b:["Refuser poliment",{hum:3}],si:n=>n.n.commerce>=2},{id:"canicule",titre:"Canicule en plaine",d:"Quarante degr\xE9s \xE0 Lyon. Tout le monde veut monter.",a:["Les accueillir",{dem:1.6,t:45,P:{lac:6,village:4}}],b:["R\xE9server aux s\xE9jours",{dem:1.12,t:45,hum:2}],saison:1,si:n=>n.V>30},{id:"avalanche",titre:"Risque d\u2019avalanche",d:"Il est tomb\xE9 un m\xE8tre en deux jours.",a:["Ouvrir quand m\xEAme",{sec:12,hum:-9}],b:["Fermer le domaine",{dem:.6,t:25,hum:5}],saison:3,si:n=>n.n.teleski>=1},{id:"ecoliers",titre:"Une classe de CM2",d:"Vingt-six \xE9l\xE8ves veulent nettoyer le sentier.",a:["Leur pr\xEAter des gants",{P:{montagne:-8},hum:3}],b:["Leur vendre des glaces",{sec:5}],si:n=>n.n.sentier>=2},{id:"orage",titre:"Orage sur les cr\xEAtes",d:"Le torrent a emport\xE9 un bout de route.",a:["R\xE9parer tout de suite",{sec:-10}],b:["Attendre un peu",{dem:.65,t:60}],si:n=>n.V>40},{id:"marmottes",titre:"Des marmottes trop nourries",d:"Elles mangent des chips et ne dorment plus l\u2019hiver.",a:["Installer des panneaux",{sec:-3,P:{montagne:-5}}],b:["Vendre des graines",{sec:9,P:{montagne:5}}],si:n=>n.n.sentier>=3},{id:"fermeture",titre:"L\u2019\xE9cole risque de fermer",d:"Il manque quatre \xE9l\xE8ves.",a:["Baisser les loyers",{sec:-12,hum:9}],b:["Laisser faire",{hum:-8}],si:n=>n.n.logement>=2},{id:"jetski",titre:"Un loueur de jet-skis",d:"Dix machines, pr\xEAtes \xE0 l\u2019eau d\xE8s demain.",a:["Signer",{sec:26,P:{lac:14},hum:-4}],b:["Garder le silence du lac",{hum:4,P:{lac:-2}}],saison:1,si:n=>n.n.plage>=1},{id:"cars",titre:"Quarante cars par jour",d:"Une agence propose vingt minutes d\u2019arr\xEAt photo.",a:["Ouvrir l\u2019esplanade",{sec:32,P:{village:12},hum:-7}],b:["Exiger une nuit sur place",{sec:8,hum:2}],si:n=>n.n.hotel>=2},{id:"gypaete",titre:"Un couple de gypa\xE8tes",d:"Ils nichent juste au-dessus de la via ferrata.",a:["Fermer la falaise",{P:{montagne:-7},dem:.93,t:60,hum:3}],b:["Installer un belv\xE9d\xE8re",{sec:14,P:{montagne:6}}],saison:0,si:n=>n.n.refuge>=1},{id:"greve",titre:"Gr\xE8ve des saisonniers",d:"Dix-huit m\xE8tres carr\xE9s \xE0 quatre, \xE7a ne passe plus.",a:["Augmenter les salaires",{sec:-16,hum:7}],b:["Tenir bon",{dem:.6,t:40,hum:-5}],si:n=>n.n.hotel>=3},{id:"fuite",titre:"Une cuve de fioul fuit",d:"Derri\xE8re l\u2019h\xF4tel, vers le ruisseau.",a:["Tout pomper cette nuit",{sec:-14,P:{lac:-1}}],b:["Mettre du sable",{P:{lac:11,village:6}}],si:n=>n.n.hotel>=1},{id:"glacier",titre:"Une journaliste compare deux photos",d:"La m\xEAme cr\xEAte, \xE0 trente ans d\u2019\xE9cart. Il manque du blanc.",a:["Les afficher en mairie",{hum:4,dem:.95,t:40,P:{montagne:-4}}],b:["Parler d\u2019autre chose",{hum:-4}],si:n=>n.an>=3},{id:"nuitee",titre:"Camping sauvage au col",d:"Deux cents tentes, un seul point d\u2019eau.",a:["Limiter \xE0 une nuit",{P:{montagne:-5}}],b:["Faire payer l\u2019emplacement",{sec:15,P:{montagne:8}}],saison:1,si:n=>n.n.sentier>=5},{id:"don",titre:"La doyenne du village",d:"Elle l\xE8gue son pr\xE9 \xE0 la commune, \xE0 une condition : n\u2019y rien construire.",a:["Promettre",{hum:6,P:{village:-8}}],b:["Y faire des places de parking",{sec:22,P:{village:7},hum:-8}],si:n=>n.n.logement>=3}],su=[{t:"Dans une station de ski, 57 % des \xE9missions de gaz \xE0 effet de serre viennent du transport des visiteurs.",src:"ANMSM et Ademe, cit\xE9 par Mountain Riders, \xC9co-guide 2022"},{t:"Venir seul en voiture \xE9met environ 6 fois plus que venir en TER, et 60 fois plus qu\u2019en TGV.",src:"Mountain Riders, \xC9co-guide 2022"},{t:"Un m\xE9got jet\xE9 par terre peut polluer 500 litres d\u2019eau, ou un m\xE8tre cube de neige.",src:"Mountain Riders, \xC9co-guide 2022"},{t:"Une bouteille en plastique oubli\xE9e dans un alpage met 400 ans \xE0 se d\xE9composer.",src:"Mountain Riders, \xC9co-guide 2022"},{t:"En f\xE9vrier 2020, pr\xE8s de 180 000 voitures \xE9taient attendues vers les stations de Savoie.",src:"Mountain Riders, \xC9co-guide 2022"},{t:"Remont\xE9es, neige de culture et pistes r\xE9unies : 2 % des \xE9missions d\u2019une station. Le gros du probl\xE8me est sur la route.",src:"ANMSM et Ademe, cit\xE9 par Greenly"},{t:"Les Alpes se sont r\xE9chauff\xE9es d\u2019environ 2 \xB0C depuis la fin du XIXe si\xE8cle.",src:"Greenly, bilan carbone des stations de ski"}];var Zd=1.2,ti=(n,e,t)=>Math.max(e,Math.min(t,n));function Jd(n=Math.random()){let e={};for(let t of qn)e[t.id]=0;return{v:1,temps:0,saison:1,tSaison:0,an:1,fini:null,mandat:1,argent:150,gagne:0,record:0,n:e,projets:{},regles:{},prix:1,quota:1,quotaOn:!1,V:3,H:24,hum:70,vote:70,P:{village:6,montagne:4,lac:4},ferme:{},neige:.9,dem:[],evt:null,tEvt:70,evtVus:[],vert:0,label:!1,elan:0,alea:Math.floor(n*1e9)||1,stats:{visiteurs:0,clics:0,maxV:0,maxP:0,fermetures:0},hist:[],bilan:null}}function _l(n){return n.alea=n.alea*48271%2147483647,n.alea/2147483647}var ru=(n,e)=>vv(n.cout*Math.pow(n.k,e));function vv(n){let e=Math.pow(10,Math.max(0,Math.floor(Math.log10(n))-1));return Math.round(n/e)*e}var _v=n=>n<30?1:ti(1-Math.pow((n-30)/70,1.3)*.85,.12,1);function mr(n,e=n.saison){let t={attr:{village:14,montagne:26,lac:12},fixe:{village:0,montagne:0,lac:0},abs:{village:30,montagne:32,lac:26},em:{village:1,montagne:1,lac:1},lits:6,panier:1,pers:0,hab:24,serv:0,humR:0},i=ji.filter(y=>n.regles[y.id]),s=Qi.filter(y=>n.projets[y.id]),r=1,a=1,c=1,o=1,l=1,u=1,d=0,h=0,f={village:1,montagne:1,lac:1},x={village:1,montagne:1,lac:1},_={},m={};for(let y of[...i,...s]){y.dem&&(r*=y.dem),y.panierx&&(a*=y.panierx),y.litsx&&(c*=y.litsx),y.habm&&(o*=y.habm),y.persx&&(l*=y.persx),y.fixeTout&&(u*=y.fixeTout),y.lisse&&(d=y.lisse),y.hum&&(t.humR+=y.hum);for(let E in y.attrLieu||{})f[E]*=y.attrLieu[E];for(let E in y.absx||{})x[E]*=y.absx[E];for(let E in y.em||{})t.em[E]*=y.em[E];for(let E in y.attrx||{})_[E]=(_[E]||1)*y.attrx[E];for(let E in y.fixe||{})m[E]=y.fixe[E]}n.regles.neigevraie||(h=n.n.canons*Ki.canons.froid),t.neige=ti(n.neige+h,.1,1);for(let y of qn){let E=n.n[y.id];if(!E)continue;if(y.lits&&(t.lits+=y.lits*E),y.panier&&(t.panier+=y.panier*E),y.pers&&(t.pers+=y.pers*E),y.serv&&(t.serv+=y.serv*E),y.hab)for(let g=0;g<E;g++)t.hab+=y.hab*Math.pow(y.habx,g);y.abs&&(t.abs[y.lieu]+=y.abs*E),y.absLac&&(t.abs.lac+=y.absLac*E);let b=(m[y.id]??1)*u;if(y.pol&&(t.fixe[y.lieu]+=y.pol*E*b),y.polLac&&(t.fixe.lac+=y.polLac*E*b),y.attr){let g=y.s[e];d&&(g=Math.max(g,d*Math.max(...y.s)*.9)),e===3&&y.neige&&(g*=1-y.neige*(1-t.neige)),t.attr[y.lieu]+=y.attr*E*g*(_[y.id]||1)}}t.lits*=c,t.hab*=o,t.pers*=l,t.panier*=a,t.equipe=t.pers>0?ti(n.H*.55/t.pers,0,1):1;let p=.35+.65*t.equipe;for(let{m:y,t:E}of n.dem)E>0&&(r*=y);let M=0;t.part={};for(let y of xn)t.attr[y]*=f[y]*(n.ferme[y]?.02:_v(n.P[y])),M+=t.attr[y];for(let y of xn)t.part[y]=t.attr[y]/M,t.abs[y]*=x[y];t.demande=M*r*p*Math.pow(n.prix,-1.45),t.accueil=t.lits*p,t.plafond=n.quotaOn?t.lits*n.quota:1/0,t.cible=Math.min(t.demande,t.accueil,t.plafond),t.recette=n.V*t.panier*n.prix*Zd,t.E={},t.vers={};for(let y of xn)t.E[y]=n.V*t.part[y]*t.em[y]*1.55+t.fixe[y]*(.4+.6*Math.min(1,n.V/Math.max(1,t.lits)))+(y==="village"?n.H*.12:0),t.vers[y]=Math.min(115,50*Math.pow(t.E[y]/t.abs[y],.85));let w=n.V/Math.max(10,n.H*(2.2+t.serv*.05));return t.foule=w,t.humVers=ti(72+t.serv*.5+t.humR-26*Math.max(0,w-1)**.7-Math.max(0,n.P.village-25)*.55-Math.max(0,(n.P.montagne+n.P.lac)/2-35)*.5-12*(1-t.equipe),0,100),t.pollution=(n.P.village+n.P.montagne+n.P.lac)/3,t}function Kd(n,e){let t=Ki[e],i=n.n[e];if(i>=t.max||t.si&&!t.si(n))return!1;let s=ru(t,i);return n.argent<s?!1:(n.argent-=s,n.n[e]++,!0)}function jd(n,e){let t=aa[e];return n.projets[e]||t.si&&!n.vus?.[e]&&!t.si(n)||n.argent<t.cout?!1:(n.argent-=t.cout,n.projets[e]=1,!0)}function Ui(n,e){n.argent+=e,e>0&&(n.gagne+=e),n.record=Math.max(n.record,n.argent)}function Qd(n,e=mr(n)){n.elan=Math.min(1,n.elan+.12),n.stats.clics++;let t=Math.max(3,e.recette*.2)*(1+2*n.elan)*n.prix;return Ui(n,t),t}function ef(n,e){n.P[e]=Math.max(0,n.P[e]-1.2),n.stats.dechets=(n.stats.dechets||0)+1;let t=Math.max(5,mr(n).recette*1.2);return Ui(n,t),t}function au(n,e){let t=pr.find(r=>r.id===n.evt?.id);if(!t)return null;let i=(e==="a"?t.a:t.b)[1],s=mr(n);if(i.sec){let r=i.sec*Math.max(6,s.recette);i.sec>0?Ui(n,r):n.argent=Math.max(0,n.argent+r)}for(let r in i.P||{})n.P[r]=ti(n.P[r]+i.P[r],0,99);return i.hum&&(n.hum=ti(n.hum+i.hum,0,100),n.vote=ti(n.vote+i.hum*.3,0,100)),i.dem&&n.dem.push({m:i.dem,t:i.t}),n.evt=null,n.tEvt=45+_l(n)*45,i}var yv=n=>xn.every(e=>n.P[e]<30)&&n.hum>=65,gr=2e9,As=40,xr=n=>qn.reduce((e,t)=>e+(t.lieu==="village"&&t.groupe!=="proteger"?n.n[t.id]:0),0),tf=n=>({fortune:n.gagne>=gr,village:xr(n)>=As,vert:n.vert});function nf(n,e){let t=[];if(n.fini==="battu")return t;let i=mr(n);n.temps+=e,n.tSaison+=e,n.V+=(i.cible-n.V)*(1-Math.exp(-e/(i.cible>n.V?5:3))),n.V=Math.max(0,n.V),Ui(n,i.recette*e),n.stats.visiteurs+=n.V*e*Zd/4,n.projets.office&&Ui(n,i.recette*.06*e+1.5*e),n.stats.maxV=Math.max(n.stats.maxV,n.V),n.H+=(i.hab*ti(.35+n.hum/100,.4,1)-n.H)*(1-Math.exp(-e/14));for(let s of xn){let r=i.vers[s],a=n.P[s],c=r>a?38:62;n.P[s]=ti(a+(r-a)*(1-Math.exp(-e/c)),0,100),n.P[s]>=99.5&&!n.ferme[s]?(n.ferme[s]=1,n.stats.fermetures++,n.hum=Math.max(0,n.hum-12),t.push({t:"ferme",lieu:s})):n.ferme[s]&&n.P[s]<55&&(delete n.ferme[s],t.push({t:"rouvre",lieu:s})),a<60&&n.P[s]>=60&&t.push({t:"alerte",lieu:s}),n.stats.maxP=Math.max(n.stats.maxP,n.P[s])}if(n.hum+=(i.humVers-n.hum)*(1-Math.exp(-e/22)),n.vote+=(n.hum-n.vote)*(1-Math.exp(-e/260)),n.elan=Math.max(0,n.elan-e*.35),n.dem=n.dem.filter(s=>(s.t-=e)>0),n.evt)(n.evt.t-=e)<=0&&(au(n,"b"),t.push({t:"expire"}));else if((n.tEvt-=e)<=0){let s=pr.filter(r=>!n.evtVus.includes(r.id)&&(r.saison===void 0||r.saison===n.saison)&&r.si(n));if(s.length){let r=s[Math.floor(_l(n)*s.length)];n.evt={id:r.id,t:40},n.evtVus.push(r.id),n.evtVus.length>11&&n.evtVus.shift(),t.push({t:"evenement",e:r})}else n.tEvt=20}if(n.tSaison>=Ji){if(n.tSaison-=Ji,n.vert=yv(n)?n.vert+1:0,n.hist.push([Math.round(n.gagne),Math.round(n.V),Math.round(i.pollution),Math.round(n.hum)]),n.hist.length>200&&n.hist.shift(),n.saison=(n.saison+1)%4,n.saison===3&&(n.neige=ti(.98-.022*n.an+(_l(n)-.5)*.4-i.pollution*.002,.3,1)),t.push({t:"saison",saison:n.saison}),n.saison===1&&(n.an++,t.push({t:"an",an:n.an}),(n.an-1)%$d===0)){let s=ti(Math.round(n.vote*.82+8+(_l(n)-.5)*4),3,97),r=s>=50;t.push({t:"election",score:s,ok:r}),r?n.mandat++:n.fini="battu"}!n.label&&n.vert>=4&&n.gagne>=gr&&xr(n)>=As&&(n.label=!0,n.vert=0,t.push({t:"victoire"}))}return t}var bv=(n,e)=>t=>t.n[n]/e,Sv=n=>e=>e.projets[n]?1:0,Yt=(n,e,t,i,s)=>({t:n,d:s,p:bv(e,t),o:qn.find(r=>r.id===e).lieu,c:e,g:i,max:t}),xi=(n,e,t,i)=>({t:n,d:i,p:Sv(e),o:"projets",c:e,g:t}),Ev=(n,e)=>xn.reduce((t,i)=>t+Math.min(1,e/Math.max(1,n.P[i])),0)/3,vr=[{t:"Accueille les premiers visiteurs",d:"Appuie sur ton portrait, ou sur la barre d\u2019espace.",p:n=>n.stats.clics/8,g:60,max:8},Yt("Construis un premier g\xEEte","gite",1,60,"Il faut des lits pour que les gens restent."),Yt("Balise un sentier","sentier",1,80,"Il faut aussi une raison de venir."),xi("Pose un panneau sur la route","panneau",90,"Les projets ne se font qu\u2019une fois."),Yt("Ouvre trois g\xEEtes","gite",3,150),Yt("Ouvre un commerce","commerce",1,200,"Chaque visiteur d\xE9pensera un peu plus."),{t:"Ramasse cinq d\xE9chets",d:"Touche les rep\xE8res noirs dans la vall\xE9e.",p:n=>(n.stats.dechets||0)/5,g:250,max:5},xi("Ouvre un office de tourisme","office",300,"Quelqu\u2019un accueillera \xE0 ta place."),Yt("Embauche deux \xE9quipes de propret\xE9","agents",2,300,"La pollution monte plus vite qu\u2019elle ne redescend."),Yt("Loge des habitants","logement",1,500,"Sans eux, personne pour travailler."),Yt("Avance un ponton sur le lac","ponton",1,500),Yt("Prends un garde nature","gardes",1,500),{t:"Vote une premi\xE8re r\xE8gle",d:"Elle co\xFBte quelques clients, elle \xE9pargne la vall\xE9e.",p:n=>Object.values(n.regles).some(Boolean)?1:0,o:"regles",c:"dechets",g:800},Yt("Ouvre une auberge","auberge",1,1200),Yt("Ouvre un refuge l\xE0-haut","refuge",1,1500),xi("Mets en place le tri","compost",1500),Yt("Mets des barques \xE0 l\u2019eau","barques",1,2e3),{t:"Re\xE7ois 100 visiteurs \xE0 la fois",p:n=>n.V/100,g:3e3,max:100,u:"v"},Yt("Installe un premier t\xE9l\xE9ski","teleski",1,6e3,"L\u2019hiver devient une vraie saison."),Yt("Ouvre un service public","service",1,6e3),xi("Lance la r\xE9servation en ligne","reserver",8e3,"Tu pourras fixer un quota."),Yt("Traite les eaux du village","epuration",1,1e4),{t:"Garde les trois lieux sous 30 de pollution",p:n=>Ev(n,29.9),g:15e3},Yt("Ouvre un h\xF4tel","hotel",1,4e4),xi("Fais rouler des navettes","navette",6e4),{t:"Re\xE7ois 500 visiteurs \xE0 la fois",p:n=>n.V/500,g:8e4,max:500,u:"v"},Yt("Construis un t\xE9l\xE9si\xE8ge","telesiege",1,15e4),{t:"Gagne un million",p:n=>n.gagne/1e6,g:2e5},Yt("Prot\xE8ge les rives avec des roseaux","roseliere",2,15e4),Yt("Plante une for\xEAt","reboisement",1,6e5),{t:"Remporte une \xE9lection",d:"Les habitants votent tous les six ans.",p:n=>n.mandat>=2?1:(n.an-1+(n.saison+3)%4/4)/6,g:8e5},Yt("Chauffe le village au bois","chaufferie",1,9e5),{t:"Re\xE7ois 2 000 visiteurs \xE0 la fois",p:n=>n.V/2e3,g:2e6,max:2e3,u:"v"},Yt("Fais monter une t\xE9l\xE9cabine","telecabine",1,12e6),xi("Vis les quatre saisons","saison4",2e7),Yt("Ouvre les bains du lac","thermes",1,2e7),xi("Fais venir le train","train",3e7),Yt("Ouvre un palace","palace",1,3e7),{t:"Gagne un milliard",p:n=>n.gagne/1e9,g:5e7},xi("D\xE9monte une piste","remise",5e7),xi("Mets la rive ouest en r\xE9serve","reserve",5e7),{t:"Obtiens le label \xAB Haute Saison \xBB",d:`2 Md\u20AC gagn\xE9s, ${As} b\xE2timents, et un an avec toute la vall\xE9e sous 30 de pollution.`,p:n=>n.label?1:(Math.min(1,n.gagne/gr)+Math.min(1,xr(n)/As)+Math.min(1,n.vert/4))/3,g:1e8},xi("Cr\xE9e le parc naturel de la vall\xE9e","parc",2e8),{t:"Gagne dix milliards",p:n=>n.gagne/1e10,g:5e8}];var Ve=n=>document.querySelector(n),Ps=(n,e=0)=>n.toLocaleString("fr-FR",{minimumFractionDigits:e,maximumFractionDigits:e}).replace(/\s/g,"\u202F"),Xn=n=>Ps(Math.round(n));function vn(n){let e=Math.abs(n);return(e>=1e9?Ps(n/1e9,e<1e11?2:1)+" Md":e>=1e6?Ps(n/1e6,e<1e8?2:e<1e9?1:0)+" M":e<10&&e%1?Ps(n,1)+" ":Ps(Math.floor(n))+" ").replace(" ","\xA0")+"\u20AC"}var Rs=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,ni={pause:Rs('<path d="M8 5v14M16 5v14"/>'),jouer:Rs('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'),son:Rs('<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9a4 4 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/>'),muet:Rs('<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>'),menu:Rs('<path d="M4 7h16M4 12h16M4 17h16"/>'),sac:Rs('<path d="M5 7h14l-1.2 13H6.2zM9 7V4.5h6V7"/>'),main:Rs('<circle cx="12" cy="7" r="3.4"/><path d="M5 20.5c.4-4.6 3.2-7 7-7s6.6 2.4 7 7"/>')},sf={village:"Village",montagne:"Montagne",lac:"Lac",regles:"R\xE8gles",projets:"Projets"},rf={accueillir:"Attirer et loger",vivre:"Vivre \xE0 l\u2019ann\xE9e",proteger:"Prot\xE9ger"},Tv={c:"#ffc51f",p:"#1f6b4a",v:"#1d6f86"},wv=n=>n<30?"#1f6b4a":n<60?"#c98a12":"#b5411c",af=n=>n<15?"tr\xE8s propre":n<30?"propre":n<45?"\xE7a se d\xE9grade":n<60?"\xE0 surveiller":n<85?"critique":"au bord de la fermeture",En=(n,e)=>{n&&n.textContent!==e&&(n.textContent=e)},Cs=(n,e)=>{let t=e.toFixed(3);n.k!==t&&(n.k=t,n.style.setProperty("--k",t))},es=(n,e,t)=>n.classList.toggle(e,!!t);function of(n){let e="village",t="",i=[],s=0,r=0,a=new Set,c=Ve("#liste"),o=Ve("#onglets");for(let C in sf){let D=document.createElement("button");D.role="tab",D.dataset.o=C,D.innerHTML=sf[C]+'<i class="p"></i>',D.onclick=()=>d(C,!0),o.append(D)}let l=()=>matchMedia("(max-width:860px),(max-height:520px) and (pointer:coarse)").matches;function u(C){es(Ve("#panneau"),"plie",C),es(document.body,"ouvert",!C&&l()),n.cadrer?.()}function d(C,D){if(D&&l()&&C===e&&!Ve("#panneau").classList.contains("plie"))return u(!0);e=C,a.delete(C),t="",[...o.children].forEach(H=>{H.setAttribute("aria-selected",H.dataset.o===C),es(H,"neuf",a.has(H.dataset.o))}),c.scrollTop=0,u(!1),n.onglet(C,D),r=0,p()}let h=C=>{C===e&&!Ve("#panneau").classList.contains("plie")||(a.add(C),es(o.querySelector(`[data-o=${C}]`),"neuf",1))},f=(C,D)=>D.filter(H=>C.projets[H.id]!==void 0||C.vus[H.id]||!H.si||H.si(C));function x(C,D){let H=[];return C.lits&&H.push(`<span class="plus">+${Xn(C.lits)} lits</span>`),C.attr&&H.push(`<span class="plus">+${Xn(C.attr*Math.max(...C.s))} envie de venir</span>`),C.panier&&!C.lits&&C.panier>=.1&&H.push(`<span class="plus">+${vn(C.panier)} par visiteur</span>`),C.hab&&H.push(`<span class="plus">+${Xn(C.hab*C.habx**D.n[C.id])} habitants</span>`),C.serv&&H.push(`<span class="plus">+${C.serv} d\u2019humeur</span>`),C.froid&&H.push('<span class="plus">+9 % de neige</span>'),C.abs&&H.push(`<span class="plus">Nettoie ${Xn(C.abs)}</span>`),C.pol&&H.push(`<span class="moins">Pollue ${Xn(C.pol)}</span>`),H.join("")}function _(C,D){C.c.onclick=()=>{(C.projet?n.lancer(D):n.acheter(D))&&(C.c.animate?.([{transform:"scale(.92)"},{transform:"scale(1)"}],220),r=0,p())}}function m(C,D,H){let se=n.s(),J=document.createElement("div");J.className="a"+(D?" p":""),J.dataset.id=C.id,D&&J.style.setProperty("--t",Tv[C.t]),J.innerHTML=`<div class="n">${C.nom}${D?"":"<small></small>"}</div><div class="d">${C.d}</div><div class="e">${D?"":x(C,se)}</div><button class="c"><span></span></button>`;let xe={x:C,projet:D,fini:H,d:J,n:J.querySelector("small"),e:J.querySelector(".e"),c:J.querySelector(".c"),t:J.querySelector(".c span")};return _(xe,C.id),xe}function p(){let C=n.s();if(!C)return;let D=e,H=qn.filter(te=>te.lieu===e),se=f(C,H),J=f(C,Qi);if(e==="projets"?D+=J.map(te=>te.id+(C.projets[te.id]?1:0)):e==="regles"?D+=f(C,ji).map(te=>te.id+!!C.regles[te.id])+!!C.projets.reserver+C.quotaOn:D+=se.map(te=>te.id),D!==t){let te=new Set(i.map(ie=>ie.x?.id)),ue=t.startsWith(e);t=D,i=[];let Me=c.scrollTop;c.textContent="";let he=ie=>c.insertAdjacentHTML("beforeend",ie);if(Ki[H[0]?.id]){he(`<h2>${ws[e]}</h2><p class="etat"></p>`);for(let ie in rf){let pe=se.filter(We=>We.groupe===ie),de=H.find(We=>We.groupe===ie&&!se.includes(We));pe.length&&(he(`<h3>${rf[ie]}</h3>`),pe.forEach(We=>{let qe=m(We);ue&&!te.has(We.id)&&qe.d.classList.add("entre"),i.push(qe),c.append(qe.d)}),de&&he(`<p class="etat" style="margin-top:9px">Ensuite : ${de.nom.toLowerCase()}</p>`))}}else if(e==="projets"){he('<h2>Les projets</h2><p class="etat">Une seule fois chacun, et pour toujours.</p>');let ie=J.filter(pe=>C.projets[pe.id]);J.filter(pe=>!C.projets[pe.id]).sort((pe,de)=>pe.cout-de.cout).forEach(pe=>{let de=m(pe,!0);ue&&!te.has(pe.id)&&de.d.classList.add("entre"),i.push(de),c.append(de.d)}),ie.length===J.length&&he('<p class="etat" style="margin-top:14px">Rien \xE0 lancer pour l\u2019instant. D\u2019autres id\xE9es viendront quand le village grandira.</p>'),ie.length&&(he("<h3>R\xE9alis\xE9s</h3>"),ie.forEach(pe=>{let de=m(pe,!0,!0);c.append(de.d),de.c.className="c fini",de.c.disabled=!0,de.t.textContent="Fait"}))}else{he('<h2>Les r\xE8gles</h2><p class="etat">Gratuites. Tu peux changer d\u2019avis.</p>');let ie=(de,We,qe,Oe,Ke,Qe,Ft)=>{let rt=document.createElement("div");rt.className="curseur",rt.innerHTML=`<div><span>${de}</span><span>${Qe(Ke)}</span></div><p>${We}</p><input type="range" aria-label="${de}" min="${qe}" max="${Oe}" step=".05" value="${Ke}">`,rt.lastChild.oninput=xt=>{Ft(+xt.target.value),rt.firstChild.lastChild.textContent=Qe(+xt.target.value)},c.append(rt)};ie("Prix du s\xE9jour","Plus cher : moins de monde, mais qui d\xE9pense plus.",.8,2,C.prix,de=>"\xD7 "+Ps(de,2),n.prix);let pe=(de,We,qe,Oe,Ke)=>{let Qe=document.createElement("button");Qe.className="regle",Qe.dataset.id=de,Qe.setAttribute("aria-pressed",!!We),Qe.innerHTML=`<span class="n">${qe}</span><span class="d">${Oe}</span><span class="e">${Ke}</span><span class="i"></span>`,Qe.onclick=()=>{n.regle(de),r=0,p()},c.append(Qe)};C.projets.reserver&&(pe("quota",C.quotaOn,"Quota de visiteurs","On ferme les r\xE9servations au-del\xE0 du chiffre choisi.",""),C.quotaOn&&ie("Lits ouverts","Limiter le monde, c\u2019est laisser souffler la vall\xE9e.",.3,1,C.quota,de=>Ps(de*100)+" %",n.quota)),f(C,ji).forEach(de=>pe(de.id,C.regles[de.id],de.nom,de.d,`<span class="plus">${de.plus}</span><span class="moins">${de.moins}</span>`)),f(C,ji).length<7&&he('<p class="etat" style="margin-top:12px">D\u2019autres r\xE8gles arriveront avec les probl\xE8mes.</p>')}ue&&(c.scrollTop=Me)}let xe=c.querySelector(".etat");if(Ki[H[0]?.id]&&xe){let te=C.P[e],ue=n.R(),Me=C.ferme[e]?"<b>Ferm\xE9 au public</b>, il faut redescendre sous 55":`Pollution <b>${Math.round(te)}</b>, ${af(te)}${ue.vers[e]>te+4?", en hausse":ue.vers[e]<te-4?", en baisse":""}`;xe.h!==Me&&(xe.innerHTML=xe.h=Me),es(xe,"mal",te>=60)}let Z=vr[n.jeu().but];for(let te of i){let ue=te.x;if(te.projet){let Me=C.argent>=ue.cout;te.c.className="c"+(Me?" ok":""),Cs(te.c,Math.min(1,C.argent/ue.cout)),En(te.t,vn(ue.cout))}else{let Me=C.n[ue.id],he=ru(ue,Me),ie=Me>=ue.max,pe=!ie&&C.argent>=he;te.c.className="c"+(ie?" fini":pe?" ok":""),En(te.t,ie?"Complet":vn(he)),Cs(te.c,Math.min(1,C.argent/he)),En(te.n,`${Me}/${ue.max}`),ue.hab&&te.nn!==Me&&(te.nn=Me,te.e.innerHTML=x(ue,C))}es(te.d,"cible",Z?.c===ue.id&&te.c.classList.contains("ok"))}}let M={m:Ve("#jMonde"),p:Ve("#jPol"),h:Ve("#jHum")},w=(C,D)=>C.querySelector(D),y=[...Ve("#course").children],E=[...M.p.querySelectorAll("u")];M.p.querySelectorAll("u").forEach((C,D)=>C.title=ws[xn[D]]);function b(C){let D=n.s(),H=n.R();if(s+=(D.argent-s)*(1-Math.exp(-Math.min(400,C-(b.t??C))/70)),b.t=C,Math.abs(D.argent-s)<Math.max(.6,D.argent*1e-4)&&(s=D.argent),En(Ve("#argent"),vn(Math.max(0,Math.floor(s)))),C-r<160)return;r=C,En(Ve("#debit"),`+${vn(H.recette)} par sec.`),En(Ve("#saison"),`${vl[D.saison]}, an ${D.an}`),En(Ve("#village"),n.jeu().village);let se=[1,2,3,0],J=se.indexOf(D.saison);y.forEach((Me,he)=>Cs(Me,he<J?1:he>J?0:D.tSaison/Ji)),En(w(M.m,"b"),Xn(D.V)),Cs(w(M.m,"u"),Math.min(1,D.V/Math.max(1,H.accueil))),w(M.m,"s").style.setProperty("--m",D.quotaOn?Math.min(.985,H.plafond/Math.max(1,H.accueil)):-9),En(w(M.m,"em"),D.quotaOn&&H.plafond<=H.demande&&H.plafond<H.accueil?"Quota atteint":H.demande>H.accueil*1.04?`Il manque ${Xn(H.demande-H.accueil)} lits`:`${Xn(Math.max(0,H.accueil-D.V))} lits vides`);let xe=xn.reduce((Me,he)=>D.P[Me]>D.P[he]?Me:he),Z=D.P[xe];En(w(M.p,"b"),Xn(Z)),xn.forEach((Me,he)=>{Cs(E[he],D.P[Me]/100),E[he].style.setProperty("--c",wv(D.P[Me]))}),En(w(M.p,"em"),Z<30?"Vall\xE9e propre":{village:"Village",montagne:"Montagne",lac:"Lac"}[xe]+" : "+(Z>=85?"presque ferm\xE9":af(Z))),es(M.p,"mal",Z>=60),En(w(M.h,"b"),Xn(D.H)),Cs(w(M.h,"u"),D.hum/100),w(M.h,"u").style.setProperty("--c",D.hum>=60?"#1f6b4a":D.hum>=45?"#c98a12":"#b5411c"),w(M.h,"s").style.setProperty("--m",.5),En(w(M.h,"em"),H.equipe<.93?"Il manque des bras":D.hum>=65?"De bonne humeur":D.hum>=50?"Partag\xE9s":"En col\xE8re"),es(M.h,"mal",D.hum<50||H.equipe<.8),En(Ve("#gainMain"),`+${vn(Math.max(3,H.recette*.2)*(1+2*D.elan)*D.prix)}`),Ve("#elan").style.transform=`scaleX(${D.elan.toFixed(2)})`;let te=vr[n.jeu().but],ue=Ve("#but");if(te){let Me=Math.min(1,te.p(D));ue.i!==n.jeu().but&&(ue.i=n.jeu().but,Ve("#butTexte").innerHTML=te.t+(te.d?`<small>${te.d}</small>`:"<small></small>"),Ve("#butVoir").hidden=!te.o),te.d||(w(ue,"small").textContent=te.max>1?`${Xn(Math.floor(Me*te.max+.001))} sur ${Xn(te.max)}`:"",w(ue,"small").hidden=!(te.max>1)),Cs(Ve("#butBarre u"),Me)}ue.hidden=!te,T(),document.body.classList.contains("titre")||p()}let g=0;function T(){let C=innerWidth>=1800?1.15:1,D=Math.round(Ve("#haut").getBoundingClientRect().bottom);if(D===g)return;g=D;let H=l();Ve("#but").style.top=H?D+6+"px":"",Ve("#messages").style.top=(H?D+66:D/C+9)+"px"}function L(C,D="",H=5200,se){let J=document.createElement("div"),xe=Ve("#messages");if(J.className="m "+D,J.textContent=C,se){let Z=document.createElement("small");Z.textContent=se,J.append(Z)}for(xe.append(J);xe.children.length>3;)xe.firstChild.remove();setTimeout(()=>{J.classList.add("sort"),setTimeout(()=>J.remove(),420)},H)}function P(C){let D=Ve("#evenement");if(!C){D.hidden=!0;return}let H=n.R(),se=J=>{let xe=[];J.sec&&xe.push((J.sec>0?"+":"\u2212")+vn(Math.abs(J.sec)*Math.max(6,H.recette)));for(let te in J.P||{})xe.push(`${{village:"village",montagne:"montagne",lac:"lac"}[te]} plus ${J.P[te]<0?"propre":te==="montagne"?"pollu\xE9e":"pollu\xE9"}`);J.hum&&xe.push(J.hum>0?"habitants contents":"habitants f\xE2ch\xE9s"),J.dem&&xe.push(J.dem>1?"plus de monde":"moins de monde");let Z=xe.join(", ");return Z?Z[0].toUpperCase()+Z.slice(1):"Rien ne change"};D.innerHTML=`<i></i><h3>${C.titre}</h3><p>${C.d}</p>`;for(let J of["a","b"]){let xe=document.createElement("button");xe.innerHTML=`${C[J][0]}<small>${se(C[J][1])}</small>`,xe.onclick=()=>n.repondre(J),D.append(xe)}D.hidden=!1}let U=C=>{Ve("#evenement i").style.transform=`scaleX(${C})`};function G(C,D,H){let se=document.createElement("div");se.className="gain",se.textContent=H,se.style.left=C+"px",se.style.top=D+"px",Ve("#reperes").append(se),setTimeout(()=>se.remove(),1050),Ve("#reperes").querySelectorAll(".gain").length>9&&Ve("#reperes .gain").remove()}let O=Ve("#fenetre"),F=null;O.addEventListener("close",()=>{let C=F;F=null,C?.(),n.reprise?.()}),O.addEventListener("cancel",C=>{O.dataset.ferme&&C.preventDefault()});function V(C,D,H){F=null,O.dataset.ferme=H?1:"",O.innerHTML=C;let se=document.createElement("div");se.className="actions",D.forEach(([xe,Z,te])=>{let ue=document.createElement("button");ue.className="b "+(te||""),ue.textContent=xe,ue.onclick=()=>{F=Z,O.close()},se.append(ue)}),O.append(se);let J=O.querySelector(".avap");if(J){let xe=Z=>{let te=J.getBoundingClientRect();J.style.setProperty("--x",Math.max(0,Math.min(100,(Z.clientX-te.left)/te.width*100))+"%")};J.onpointerdown=Z=>{J.setPointerCapture(Z.pointerId),xe(Z),J.onpointermove=xe},J.onpointerup=()=>J.onpointermove=null}O.open||O.showModal(),O.scrollTop=0}return{image:b,panneau:p,ouvrir:d,plier:u,nouveau:h,dire:L,evenement:P,chrono:U,gain:G,fenetre:V,avap:C=>C[0]&&C[1]?`<div class="avap"><img src="${C[0]}" alt="La vall\xE9e la premi\xE8re ann\xE9e"><img src="${C[1]}" alt="La vall\xE9e aujourd\u2019hui"><span>An 1</span><span>Aujourd\u2019hui</span></div>`:"",bilan:C=>{let D=tf(C);return`<ul><li class="${D.fortune?"ok":""}">Argent gagn\xE9<b>${vn(C.gagne)} sur ${vn(gr)}</b></li><li class="${D.village?"ok":""}">B\xE2timents du village<b>${xr(C)} sur ${As}</b></li><li class="${C.vert>=4?"ok":""}">Saisons de suite avec une vall\xE9e propre<b>${Math.min(4,C.vert)} sur 4</b></li></ul>`},mobile:l,get ong(){return e},caler:()=>{g=0},plie:()=>Ve("#panneau").classList.contains("plie")}}var rn=null,_r,ou,uf,yl=!0,lf=0,Av=()=>{let n=rn.createBuffer(1,rn.sampleRate*3,rn.sampleRate),e=n.getChannelData(0),t=0;for(let s=0;s<e.length;s++)t=t*.97+(Math.random()*2-1)*.03,e[s]=t*9;let i=rn.createBufferSource();return i.buffer=n,i.loop=!0,i};function lu(){if(rn||!window.AudioContext)return;rn=new AudioContext,_r=rn.createGain(),_r.gain.value=yl?.8:0,_r.connect(rn.destination);let n=(e,t)=>{let i=Av(),s=rn.createGain(),r=rn.createBiquadFilter();return r.type="bandpass",r.frequency.value=e,r.Q.value=t,s.gain.value=0,i.connect(r).connect(s).connect(_r),i.start(),{g:s,t:r}};ou=n(420,.5),uf=n(95,.8)}function oa(n){yl=!n,rn&&_r.gain.setTargetAtTime(yl?.8:0,rn.currentTime,.08)}function Tn(n,e,t,i="sine",s=n,r=0){if(!rn||!yl)return;let a=rn.currentTime+r,c=rn.createOscillator(),o=rn.createGain();c.type=i,c.frequency.setValueAtTime(n,a),c.frequency.exponentialRampToValueAtTime(s,a+e),o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(t,a+.006),o.gain.exponentialRampToValueAtTime(4e-4,a+e),c.connect(o).connect(_r),c.start(a),c.stop(a+e+.02)}var cf=[392,440,523,587,659,784],mn={piece:n=>{Tn(cf[Math.min(5,n*6|0)]*2,.16,.07,"triangle"),Tn(cf[Math.min(5,n*6|0)]*4.02,.08,.025)},achat:()=>{Tn(150,.16,.22,"sine",70),Tn(523,.2,.06,"triangle",523,.05),Tn(784,.3,.06,"triangle",784,.13)},non:()=>Tn(170,.12,.08,"triangle",140),projet:()=>[523,659,784,1046].forEach((n,e)=>Tn(n,.45,.06,"triangle",n,e*.08)),cloche:()=>{for(let n=0;n<3;n++)for(let[e,t,i]of[[1,.1,2.2],[2.01,.05,1.6],[2.76,.035,1.1],[5.4,.015,.5]])Tn(311*e,i,t,"sine",311*e,n*1.1)},alerte:()=>{Tn(233,.35,.1,"triangle"),Tn(220,.5,.1,"triangle",215,.25)},balai:()=>{Tn(900,.09,.04,"triangle",1500),Tn(660,.14,.06,"triangle",880,.06)},victoire:()=>[392,523,659,784,1046,1318].forEach((n,e)=>Tn(n,1,.07,"triangle",n,e*.13))};function hf(n){if(!rn)return;let e=rn.currentTime;if(ou.g.gain.setTargetAtTime(.1+n.haut*.16+(n.hiver?.05:0),e,.6),ou.t.frequency.setTargetAtTime(330+160*Math.sin(e*.23)+n.haut*260,e,.8),uf.g.gain.setTargetAtTime(Math.min(.5,n.foule*.5),e,1),e>lf&&(lf=e+.5+Math.random()*3*(1+n.pol*9)*(n.hiver?3:1),!n.nuit&&Math.random()>n.pol*1.25)){let t=2300+Math.random()*1900,i=2+Math.random()*5|0;for(let s=0;s<i;s++)Tn(t*(1+(Math.random()-.5)*.16),.07+Math.random()*.07,.012+Math.random()*.014,"sine",t*(.8+Math.random()*.5),s*.11)}}var bl=new URLSearchParams(location.search),ha="haute-saison",xu=matchMedia("(prefers-reduced-motion:reduce)").matches,Ds=matchMedia("(pointer:coarse)").matches,vu=bl.has("essai"),Ut=null,Le=null,ss=null,ze=null,_n=!1,Mr=!1,Sl=1,ns=!1,Rv=()=>{try{let n=JSON.parse(localStorage.getItem(ha));return n?.v===1&&n.s?.n?n:null}catch{return null}};function rs(){if(!(!Ut||!_n)){Ut.quand=Date.now();try{localStorage.setItem(ha,JSON.stringify(Ut))}catch{try{localStorage.setItem(ha,JSON.stringify({...Ut,photos:[]}))}catch{}}}}var hu=n=>JSON.parse(JSON.stringify(n));function du(n,e){let t=Jd();return t.vus={},{v:1,s:t,sexe:n,village:e,but:0,photos:[],debut:hu(t),quand:Date.now(),repere:0}}var dt={sexe:"elle",x:222,z:112,r:-.5,salut:0,marche:0,pas:0,but:null},br={village:[205,100,320,.62,.4],montagne:[170,-60,560,.85,.3],lac:[-70,50,350,1.12,.2]},vi=()=>{ss=mr(Le)},et=of({s:()=>Le,jeu:()=>Ut,R:()=>ss,prix:n=>{Le.prix=n,vi()},quota:n=>{Le.quota=n,vi()},regle:n=>{n==="quota"?Le.quotaOn=!Le.quotaOn:Le.regles[n]=Le.regles[n]?0:1,vi(),mn.projet()},acheter(n){let e=Le.n[n],t=Ki[n];if(!Kd(Le,n))return mn.non(),!1;if(mn.achat(),vi(),ze){ze.synchroniser(Le.n,!xu);let i=ze.ouEst(n,e);if(i&&!yn){let s=ze.ecran(i[0],ze.H(i[0],i[1])+3,i[1]),r=_f();(e===0||!s||s[0]<r.x+40||s[0]>r.x+r.w-40||s[1]<r.y+40||s[1]>r.y+r.h-40||s[2]>520)&&ze.viser(i[0],i[1],Math.max(i[2]*1.3,130),void 0,.46)}i&&Cv(i,t.nom)}return!0},lancer(n){return jd(Le,n)?(mn.projet(),vi(),et.dire(aa[n].nom+" : c\u2019est fait.","bien",3200),aa[n].quota&&et.dire("Tu peux maintenant fixer un quota dans les r\xE8gles.","",6e3),!0):(mn.non(),!1)},onglet(n,e){e&&ze&&br[n]&&!yn&&ze.viser(...br[n])},cadrer:Al,reprise:()=>{Is=0},repondre(n){pr.find(t=>t.id===Le.evt?.id)&&(au(Le,n),vi(),et.evenement(null),mn.achat())}});function Cv(n,e){let t=ze.ecran(n[0],ze.H(n[0],n[1])+12,n[1]);t&&et.gain(t[0]-20,t[1],e)}function vf(n){if(!_n||ca())return;let e=Qd(Le,ss);mn.piece(Le.elan),dt.salut<=.35&&(dt.salut=1);let t=Ve("#bAccueil").getBoundingClientRect(),i=n?.clientX?[n.clientX,n.clientY]:[t.left+t.width*.6,t.top+10];et.gain(i[0]+Math.random()*30-15,i[1]-18,"+"+vn(e)),Ve("#argent").classList.remove("bond"),Ve("#argent").offsetWidth,Ve("#argent").classList.add("bond")}var ca=()=>Mr||Ve("#fenetre").open,Ls=[],df=25;function ff(n,e,t,i,s=1e9,r){let a=document.createElement("button");a.className="r "+n,a.innerHTML=`<span>${n==="d"?ni.sac:ni.main}</span>`,a.ariaLabel=n==="d"?"Ramasser un d\xE9chet":"Aider un visiteur";let c={b:a,x:e,z:t,y:ze.H(e,t)+2.4,vie:s,type:n,...r,fin(){a.remove();let o=Ls.indexOf(c);o>=0&&Ls.splice(o,1)},prendre(){let o=ze.ecran(e,c.y,t),l=i();c.fin(),l&&o&&et.gain(o[0]-20,o[1]-40,"+"+vn(l))}};return a.onclick=c.prendre,Ve("#reperes").append(a),Ls.push(c),c}function Pv(n){let e=ze.SACS[n];if(!ze.prendre(n))return 0;mn.balai();let t=ef(Le,xn[e.l]);return vi(),t}var pf=0;function Iv(n){if((pf-=n)<0){pf=.7;let e=Math.min(Ds?4:6,2+(ss.pollution/11|0)),t=_f(),i=Ls.filter(s=>s.type==="d").length;for(let s of[...Ls])s.type==="d"&&!ze.SACS[s.i].vu&&s.fin();if(i<e&&Le.stats.clics>3){let s=[];if(ze.SACS.forEach((r,a)=>{if(!r.vu||Ls.some(o=>o.i===a||Math.hypot(o.x-r.x,o.z-r.z)<14))return;let c=ze.ecran(r.x,ze.H(r.x,r.z)+2,r.z);c&&c[0]>t.x+30&&c[0]<t.x+t.w-30&&c[1]>t.y+70&&c[1]<t.y+t.h-20&&c[2]<620&&s.push([a,r])}),s.length){let[r,a]=s[Math.random()*s.length|0];ff("d",a.x,a.z,()=>Pv(r),1e9,{i:r})}}}if(Le.projets.office&&(df-=n)<0){df=22+Math.random()*25;let e=ze.plan.RUES[1+Math.random()*4|0].t.a(20+Math.random()*120);ff("v",e[0],e[1],()=>{let t=Math.max(40,ss.recette*9);return Ui(Le,t),Le.hum=Math.min(100,Le.hum+.8),mn.projet(),t},14)}for(let e of[...Ls]){if((e.vie-=n)<0){e.fin();continue}let t=ze.ecran(e.x,e.y,e.z);if(!t||t[0]<0||t[1]<60||t[0]>innerWidth||t[1]>innerHeight+40){e.b.style.visibility="hidden",e.type==="d"&&(e.hors=(e.hors||0)+n)>2&&e.fin();continue}e.hors=0,e.b.style.visibility="",e.b.style.transform=`translate(${t[0].toFixed(1)}px,${t[1].toFixed(1)}px)`,yn&&Math.hypot(e.x-dt.x,e.z-dt.z)<4.5&&e.prendre()}}function _f(){let n=innerWidth,e=innerHeight;return _n?et.mobile()?{x:0,y:175,w:n,h:e-175-(et.plie()?60:e*.46+60)}:{x:0,y:90,w:n-372*yf(),h:e-90}:{x:0,y:0,w:n,h:e}}var yf=()=>innerWidth>=1800?1.15:1,ua=0,El=0;function Al(){_n?et.mobile()?(ua=0,El=et.plie()?0:innerHeight*.17):(ua=186*yf(),El=0):(ua=innerWidth>860?-innerWidth*.1:innerWidth*.3,El=0)}var wl=()=>Math.min(devicePixelRatio||1,Ds?1.35:1.75),ts=Ds?1.2:1.25;function fu(){Al(),ze?.dimension(innerWidth,innerHeight,Math.min(ts,wl()))}var yn=!1,Rl=new Set,Fi=new Map,yr=0,cu=0,uu=0;function _u(n){yn=n,Ve("#bMarche").textContent=n?"Revenir \xE0 la vue d\u2019ensemble":"Marcher dans le village",dt.but=null,ze&&(n?(et.mobile()&&et.plier(!0),ze.viser(dt.x,dt.z,17,ze.C.A,.2),et.dire(Ds?"Touche un endroit pour y aller. Tu ramasses les d\xE9chets en passant.":"Fl\xE8ches ou ZQSD pour marcher. Tu ramasses les d\xE9chets en passant.","",6e3)):ze.viser(dt.x,dt.z,300,ze.C.A,.36))}{let n=Ve("#vue");n.addEventListener("contextmenu",i=>i.preventDefault()),n.addEventListener("pointerdown",i=>{n.setPointerCapture(i.pointerId),Fi.set(i.pointerId,[i.clientX,i.clientY]),Fi.size===1?yr=0:(yr=99,e()),n.classList.add("tient"),lu()});let e=()=>{let[i,s]=[...Fi.values()];cu=Math.hypot(i[0]-s[0],i[1]-s[1]),uu=Math.atan2(s[1]-i[1],s[0]-i[0])};n.addEventListener("pointermove",i=>{let s=Fi.get(i.pointerId);if(!s||!ze||!_n)return;let r=i.clientX-s[0],a=i.clientY-s[1],c=ze.C;if(s[0]=i.clientX,s[1]=i.clientY,yr+=Math.abs(r)+Math.abs(a),Fi.size===2){let d=cu,h=uu;e(),c.D*=d/Math.max(20,cu);let f=uu-h;f>3&&(f-=6.283),f<-3&&(f+=6.283),c.A-=f,c.P+=a*.002;return}if(yr<6)return;if(yn||i.buttons&2||i.shiftKey){c.A+=r*.005,c.P+=a*.004;return}let o=c.D*.00135*(ze.cam.fov/38)*(820/innerHeight),l=-a*o/Math.max(.32,Math.sin(c.P))*.75,u=-r*o;c.X+=Math.cos(c.A)*u-Math.sin(c.A)*l,c.Z+=Math.sin(c.A)*u+Math.cos(c.A)*l});let t=i=>{if(Fi.delete(i.pointerId))if(Fi.size||n.classList.remove("tient"),i.type==="pointerup"&&yr<6&&yn&&ze){let s=ze.sol(i.clientX,i.clientY);s&&(dt.but=s)}else Fi.size===1&&(yr=99)};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("wheel",i=>{if(i.preventDefault(),!ze||!_n)return;let s=ze.C,r=Math.exp(Math.max(-60,Math.min(60,i.deltaY*(i.deltaMode?20:1)))*.0022),a=!yn&&r<1&&ze.sol(i.clientX,i.clientY);s.D*=r,a&&s.D>40&&(s.X+=(a[0]-s.X)*(1-r),s.Z+=(a[1]-s.Z)*(1-r))},{passive:!1})}var Lv=n=>/INPUT|TEXTAREA/.test(n.target.tagName)&&n.target.type!=="range";addEventListener("keydown",n=>{if(!(!_n||Lv(n)||Ve("#fenetre").open)){if(n.code==="Space"){n.preventDefault(),n.repeat||vf();return}if(/^Digit[1-5]$/.test(n.code))return et.ouvrir(["village","montagne","lac","regles","projets"][n.code[5]-1],!0);if(n.code==="KeyP")return wf();if(n.code==="Escape"&&yn)return _u(!1);/^(Arrow|Key[WASDQE])/.test(n.code)&&(n.code.startsWith("Arrow")&&n.preventDefault(),Rl.add(n.code))}});addEventListener("keyup",n=>{Rl.delete(n.code)});addEventListener("blur",()=>Rl.clear());var Ml=(...n)=>n.some(e=>Rl.has(e))?1:0;function Dv(n){let e=Ml("ArrowRight","KeyD")-Ml("ArrowLeft","KeyA"),t=Ml("ArrowUp","KeyW")-Ml("ArrowDown","KeyS"),i=ze.C;if(!yn){if(e||t){let h=i.D*n*.7;i.X+=(Math.cos(i.A)*e+Math.sin(i.A)*t)*h,i.Z+=(Math.sin(i.A)*e-Math.cos(i.A)*t)*h}dt.marche=0;return}let s=0,r=0;e||t?(dt.but=null,s=Math.cos(i.a)*e+Math.sin(i.a)*t,r=Math.sin(i.a)*e-Math.cos(i.a)*t):dt.but&&(s=dt.but[0]-dt.x,r=dt.but[1]-dt.z,Math.hypot(s,r)<.6&&(dt.but=null,s=r=0));let a=Math.hypot(s,r);if(a<.01){dt.marche=0;return}s/=a,r/=a;let c=5*n,o=dt.x+s*c,l=dt.z+r*c;if(!ze.libre(o,l)&&ze.libre(dt.x,dt.z)){let h=0;for(let f of[.6,-.6,1.2,-1.2]){let x=Math.cos(f),_=Math.sin(f),m=dt.x+(s*x-r*_)*c,p=dt.z+(s*_+r*x)*c;if(ze.libre(m,p)){o=m,l=p,h=1;break}}if(!h){dt.marche=0,dt.but=null;return}}let d=Math.atan2(o-dt.x,l-dt.z)-dt.r;for(;d>Math.PI;)d-=2*Math.PI;for(;d<-Math.PI;)d+=2*Math.PI;if(dt.r+=d*Math.min(1,n*10),dt.x=o,dt.z=l,dt.marche=1,dt.salut=0,dt.pas+=c/2.5*16,!Fi.size&&t>=0){let h=Math.atan2(s,-r)-i.A;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;Math.abs(h)<2.4&&(i.A+=h*Math.min(1,n*.9))}}var pu=0,mu=0,mf=0;function Mf(n){for(let e of n)switch(e.t){case"ferme":et.dire(`${ws[e.lieu]} est ferm\xE9 au public : trop pollu\xE9. Nettoie pour rouvrir.`,"alerte",9e3),mn.alerte();break;case"alerte":et.dire(`${ws[e.lieu]} : pollution critique. \xC0 100, on ferme.`,"alerte",7e3),mn.alerte(),et.nouveau(e.lieu);break;case"rouvre":et.dire(`${ws[e.lieu]} rouvre. Les visiteurs reviennent.`,"bien");break;case"evenement":et.evenement(e.e),mn.balai(),et.mobile()&&et.plier(!0);break;case"expire":et.evenement(null);break;case"saison":{et.dire(`${vl[e.saison]}. La saison a rapport\xE9 ${vn(Le.gagne-pu)}.${Le.vert?` Vall\xE9e propre depuis ${Le.vert} saison${Le.vert>1?"s":""}.`:""}`,"",7e3),pu=Le.gagne;let t=su[Ut.repere++%su.length];setTimeout(()=>et.dire(t.t,"",12e3,t.src),9e3),e.saison===3&&Le.neige<.55&&Le.n.teleski&&et.dire("Hiver doux, peu de neige : les skieurs h\xE9sitent.","",8e3),rs();break}case"election":Nv(e);break;case"victoire":mn.victoire(),et.fenetre(`<h2>La vall\xE9e tient debout.</h2><p>${Ut.village} re\xE7oit le label \xAB Haute Saison \xBB : une fortune, un vrai village, et une ann\xE9e enti\xE8re sans ab\xEEmer la montagne ni le lac. Peu de maires y arrivent.</p>${et.avap(Ut.photos)}${et.bilan({...Le,vert:4})}<p>La partie continue si tu veux voir jusqu\u2019o\xF9 monte la caisse.</p>`,[["Continuer",rs]]);break}}function Nv(n){mn.cloche(),rs();let e=`<h2>${n.ok?"R\xE9\xE9lu"+(Ut.sexe==="elle"?"e.":"."):"Battu"+(Ut.sexe==="elle"?"e.":".")}</h2><div class="gros">${n.score} %</div><p>${n.ok?"Le village te fait confiance pour six ans de plus.":Le.P.village>55||Le.P.lac>55?"Trop de monde, trop de d\xE9chets. Les habitants ne reconnaissent plus leur vall\xE9e.":"Les habitants ne se sentent plus chez eux."}</p>${et.avap(Ut.photos)}`;n.ok?(Ut.debut=hu(Le),et.fenetre(e+et.bilan(Le),[["Nouveau mandat",rs]],!0)):et.fenetre(e+"<p>Moins de foule, plus de logements, une vall\xE9e plus propre : c\u2019est ce qui fait voter pour toi.</p>",[["Rejouer ce mandat",()=>{let t=Ut.photos;Ut.s=hu(Ut.debut),Ut.photos=t,Uv()}],["Nouvelle partie",bf,"s"]],!0)}function Uv(){yu(Ut),location.reload()}function yu(n){try{n?localStorage.setItem(ha,JSON.stringify(n)):localStorage.removeItem(ha),n&&sessionStorage.setItem("hs-reprendre",1)}catch{}_n=!1}function bf(){yu(null),location.reload()}function Sf(n){let e=n*Sl;for(;e>0;){let i=Math.min(.2,e);e-=i;let s=nf(Le,i);if(s.length&&Mf(s),Le.fini)break}vi(),Le.evt?et.chrono(Math.max(0,Le.evt.t/40)):Ve("#evenement").hidden||et.evenement(null),ze||(Le.stats.dechets=5);let t=vr[Ut.but];if(t&&t.p(Le)>=1){let i=Math.max(t.g,0);Ui(Le,i),Ut.but++,mn.projet(),et.dire(`${t.t} : r\xE9ussi. Prime de ${vn(i)}.`,"bien",3600),Ve("#but").classList.remove("fait"),Ve("#but").offsetWidth,Ve("#but").classList.add("fait")}if((mu-=n)<0){mu=.5;for(let i of[qn,Qi,ji])for(let s of i)!Le.vus[s.id]&&(!s.si||s.si(Le))&&(Le.vus[s.id]=1,s.si&&et.nouveau(i===qn?s.lieu:i===Qi?"projets":"regles"));ze&&ze.synchroniser(Le.n,!0),ze&&Le.saison===1&&Le.tSaison>20&&Le.tSaison<24&&Ut.photoAn!==Le.an&&Ef()}(mf-=n)<0&&(mf=8,rs())}var gu=n=>({saison:Le.saison,f:n??Le.tSaison/Ji,P:xn.map(e=>Le.P[e]/100),V:Le.V,H:Le.H,maire:dt,suivi:yn,neige:ss.neige,gris:Le.evt?.id==="orage"?1:0,voitures:(Le.regles.centre?.55:1)*(Le.projets.train?.5:1)*(Le.projets.navette?.8:1),sansMoteur:Le.regles.rames});function Ef(){Ut.photoAn=Le.an;let n=ze.C,e={...n},t={...ze.decal},i=yn;Object.assign(n,{x:190,z:95,d:370,a:.62,p:.42,X:190,Z:95,D:370,A:.62,P:.42,y:18}),ze.decal.x=ze.decal.y=0,yn=!1,ze.image(0,{...gu(.35),net:1});let s=ze.r.domElement,r=document.createElement("canvas"),a=Math.min(s.width/16,s.height/9);r.width=800,r.height=450,r.getContext("2d").drawImage(s,(s.width-a*16)/2,(s.height-a*9)/2,a*16,a*9,0,0,800,450);let c=r.toDataURL("image/jpeg",.72);Ut.photos[Ut.photos.length?1:0]=c,Object.assign(n,e),Object.assign(ze.decal,t),yn=i}var Is=0,la=[],Tl=!1,gf=0;function Tf(n){let e=Math.min(.1,Is?(n-Is)/1e3:.016),t=Is?n-Is:16;if(Is=n,_n&&!ca()&&Sf(e),!!Le){if(ze&&(_n?ca()||Dv(e):xu||(gf+=e,ze.C.A=1.02+Math.sin(gf*.05)*.1),dt.salut>0&&(dt.salut=Math.max(0,dt.salut-e*.85)),ze.decal.x+=(ua-ze.decal.x)*Math.min(1,e*5),ze.decal.y+=(El-ze.decal.y)*Math.min(1,e*5),ze.image(ca()&&_n?e*.15:e,_n?gu():{...gu(.2),saison:Le.saison}),_n&&Iv(ca()?0:e),!vu&&(la.push(t),la.length>=50))){la.sort((s,r)=>s-r);let i=la[25];la=[],i>24&&ts>.7?(ts=Math.max(.7,ts-.15),fu()):i>28?ze.eco(1):i<12&&ts<wl()&&!Ds&&(ts=Math.min(wl(),ts+.1),fu())}_n&&(et.image(n),hf({haut:ze?Math.min(1,ze.C.d/700):.5,hiver:Le.saison===3,foule:Math.min(1,Le.V/1500),pol:Math.min(1,ss.pollution/70),nuit:Math.abs(Le.tSaison/Ji-.8)<.08}))}}var Mu=n=>{Tl||(Tf(n),requestAnimationFrame(Mu))};document.addEventListener("visibilitychange",()=>{document.hidden?(Tl=!0,rs(),oa(!0)):Tl&&(Tl=!1,Is=0,oa(ns),vu||requestAnimationFrame(Mu))});addEventListener("pagehide",rs);addEventListener("resize",()=>{et.caler(),fu()});function wf(){Mr=!Mr,Ve("#bPause").innerHTML=Mr?ni.jouer:ni.pause,Ve("#bPause").ariaLabel=Mr?"Reprendre":"Pause",Mr&&et.dire("La vall\xE9e est en pause.","",2500)}var Fv={monde:"Visiteurs pr\xE9sents. La barre montre les lits remplis. Plus de monde rapporte plus, et pollue plus.",pollution:"Village, montagne, lac. Au-del\xE0 de 30, les visiteurs viennent moins. \xC0 100, le lieu ferme. La nature gu\xE9rit lentement.",humeur:"Habitants \xE0 l\u2019ann\xE9e. Ils travaillent pour l\u2019accueil et votent tous les six ans : il te faut la moiti\xE9 des voix."};function Ov(){et.fenetre(`<h2>${Af(Ut.village)}</h2><p>Pour gagner, il faut trois choses en m\xEAme temps : une fortune, un vrai village, et une vall\xE9e propre une ann\xE9e enti\xE8re (les trois lieux sous 30, habitants contents).</p>${et.bilan(Le)}<p>Trop de monde&nbsp;? Monte les prix, vote des r\xE8gles, fixe un quota, ach\xE8te de quoi nettoyer.${Ds?" Un doigt pour glisser, deux pour tourner et zoomer.":" Espace pour accueillir, clic droit pour tourner, molette pour zoomer, P pour la pause."}</p>`,[["Reprendre",null],["Sources et cr\xE9dits",Bv,"s"],["Nouvelle partie",()=>et.fenetre("<h2>Tout effacer ?</h2><p>Le village actuel sera perdu.</p>",[["Garder mon village",null],["Effacer et recommencer",bf,"s"]]),"s"]])}var Af=n=>n.replace(/[<>&"]/g,e=>`&#${e.charCodeAt(0)};`),xf=(n,e)=>`<a href="${n}" target="_blank" rel="noopener">${e}</a>`;function Bv(){et.fenetre(`<h2>Sources</h2><p>Les chiffres montr\xE9s pendant la partie viennent de ${xf("https://www.mountain-riders.org/app/uploads/2022/12/A5_Eco-Guide_2022_HR_compressed-1.pdf","l\u2019\xC9co-guide 2022 de Mountain Riders")} et de ${xf("https://greenly.earth/blog/secteurs/bilan-carbone-station-de-ski","Greenly")}. L\u2019\xE9conomie du jeu, elle, est invent\xE9e.</p><p>Relief r\xE9el du Haldensee, dans le Tyrol : AWS Terrain Tiles, \xA9 offene Daten \xD6sterreichs. Le village est imaginaire.</p><p>Mati\xE8res et mod\xE8les d\u2019arbres : Poly Haven, CC0. Personnages : Microsoft Rocketbox, licence MIT. Three.js, licence MIT. Lettres : Overpass, licence OFL.</p><p>Un jeu d\u2019Obtura Studio.</p>`,[["Revenir au jeu",null]])}Ve("#bAccueil").addEventListener("click",n=>vf(n.detail?n:null));Ve("#bMarche").onclick=()=>_u(!yn);Ve("#bPause").onclick=wf;Ve("#bMenu").onclick=Ov;Ve("#bPause").innerHTML=ni.pause;Ve("#bSon").innerHTML=ni.son;Ve("#bMenu").innerHTML=ni.menu;Ve("#bVite").onclick=()=>{Sl=Sl%3+1,Ve("#bVite").textContent="\xD7"+Sl};Ve("#bSon").onclick=()=>{ns=!ns,oa(ns),Ve("#bSon").innerHTML=ns?ni.muet:ni.son;try{localStorage.setItem("hs-muet",ns?1:"")}catch{}};document.querySelectorAll(".j").forEach(n=>n.onclick=()=>et.dire(Fv[n.dataset.aide],"",8e3));Ve("#butVoir").onclick=()=>{let n=vr[Ut.but];n?.o&&(et.ouvrir(n.o),ze&&br[n.o]&&!yn&&ze.viser(...br[n.o]),requestAnimationFrame(()=>Ve(`#liste [data-id=${n.c}]`)?.scrollIntoView({block:"center",behavior:xu?"auto":"smooth"})))};try{ns=!!localStorage.getItem("hs-muet")}catch{}ns&&(oa(!0),Ve("#bSon").innerHTML=ni.muet);var zv=()=>{try{let n=document.createElement("canvas").getContext("webgl2"),e=n.getParameter(n.RENDERER)+(n.getExtension("WEBGL_debug_renderer_info")?n.getParameter(37446):"");return n.getExtension("WEBGL_lose_context")?.loseContext(),/NVIDIA|GeForce|Radeon (RX|Pro)|Apple M\d/i.test(e)}catch{return!1}},wn=Rv();Le=(wn||du("elle","")).s;Le.vus||={};vi();if(wn){let n=Ve("#bReprendre");n.hidden=!1,n.textContent=`Reprendre ${wn.village}`,Ve("#depart").classList.add("reprise")}var is=Ve("#depart");is.addEventListener("change",()=>{dt.sexe=is.sexe.value,ze?.maire(is.sexe.value)});function bu(n,e){if(Ut=n,Le=n.s,Le.vus||={},vi(),pu=Le.gagne,dt.sexe=n.sexe,ze?.maire(n.sexe),Ve("#portrait").src=`a/portrait-${n.sexe}.webp`,_n=!0,document.body.classList.remove("titre"),document.activeElement?.blur(),lu(),et.ouvrir("village"),et.mobile()&&et.plier(!0),Al(),mu=0,ze&&(ze.synchroniser(Le.n,!1),ze.viser(...br.village)),Le.evt&&et.evenement(pr.find(t=>t.id===Le.evt.id)),e)et.dire(`Bienvenue \xE0 la mairie de ${n.village}. Un lac, une montagne, et presque personne.`,"",8e3),rs();else{let t=Math.min(3600,(Date.now()-n.quand)/1e3);if(t>120){let i=ss.recette*t*.3;Ui(Le,i),et.fenetre(`<h2>Te revoil\xE0.</h2><p>Pendant ton absence, l\u2019adjoint a gard\xE9 la mairie ouverte.</p><div class="gros">+${vn(i)}</div>`,[["Au travail",null]])}}}is.addEventListener("submit",n=>{n.preventDefault();let e=()=>{if(wn&&ze&&Object.values(wn.s.n).some(Boolean)){let t=du(is.sexe.value,is.village.value.trim()||"Combe-Neuve");yu(t),location.reload();return}bu(du(is.sexe.value,is.village.value.trim()||"Combe-Neuve"),!0)};wn?et.fenetre(`<h2>Repartir de z\xE9ro ?</h2><p>${Af(wn.village)} sera effac\xE9.</p>`,[["Garder",null],["Nouveau village",e,"s"]]):e()});Ve("#bReprendre").onclick=()=>bu(wn);(async()=>{let n=t=>{Ve("#charge i").style.transform=`scaleX(${t})`},e;try{e=sessionStorage.getItem("hs-reprendre"),sessionStorage.removeItem("hs-reprendre")}catch{}try{if(bl.has("sans3d"))throw 0;let t=bl.has("q")?+bl.get("q"):Ds||innerWidth<800?0:zv()?2:1,i=await Yd(Ve("#vue"),t,n,wn?.sexe||"elle");wn&&(dt.sexe=wn.sexe),i.synchroniser(Le.n,!1),ze=i,Object.assign(i.C,{x:-20,z:60,d:330,a:1.02,p:.17,X:-20,Z:60,D:330,A:1.02,P:.17}),i.dimension(innerWidth,innerHeight,Math.min(ts,wl())),Al(),i.decal.x=ua,await i.compiler?.()}catch(t){t&&console.warn("Vall\xE9e en image fixe :",t),document.body.classList.add("plat")}n(1),Ve("#bJouer").disabled=!1,document.body.classList.add("pret"),vu?window.hs={get s(){return Le},get monde(){return ze},get jeu(){return Ut},image:Tf,maire:dt,UI:et,VUES:br,avancer:Sf,marcher:_u,photo:Ef,suivre:Mf}:requestAnimationFrame(Mu),e&&wn&&bu(wn,!wn.s.temps)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
