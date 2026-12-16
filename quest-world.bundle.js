(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pl=0,mo=1,Dl=2;var go=1,Rr=2,v0=3,R0=0,Ve=1,Qe=2,N0=0,cn=1,ri=2,_o=3,xo=4,Ll=5,q0=100,Ul=101,Nl=102,Fl=103,Ol=104,Bl=200,zl=201,kl=202,Hl=203,Zs=204,Js=205,Vl=206,Gl=207,Wl=208,Xl=209,ql=210,Yl=211,Zl=212,Jl=213,$l=214,Cr=0,Ir=1,Pr=2,hn=3,Dr=4,Lr=5,Ur=6,Nr=7,vo=0,Kl=1,Ql=2,F0=0,jl=1,tc=2,ec=3,Fr=4,nc=5,ic=6,sc=7;var yo=300,_n=301,xn=302,Or=303,Br=304,us=306,$s=1e3,X0=1001,Ks=1002,Le=1003,rc=1004;var ds=1005;var o0=1006,zr=1007;var K0=1008;var h0=1009,Mo=1010,So=1011,ai=1012,kr=1013,Q0=1014,u0=1015,oi=1016,Hr=1017,Vr=1018,li=1020,bo=35902,Eo=35899,To=1021,wo=1022,je=1023,Wn=1026,ci=1027,Gr=1028,Wr=1029,Ao=1030,Xr=1031;var qr=1033,fs=33776,ps=33777,ms=33778,gs=33779,Yr=35840,Zr=35841,Jr=35842,$r=35843,Kr=36196,Qr=37492,jr=37496,ta=37808,ea=37809,na=37810,ia=37811,sa=37812,ra=37813,aa=37814,oa=37815,la=37816,ca=37817,ha=37818,ua=37819,da=37820,fa=37821,pa=36492,ma=36494,ga=36495,_a=36283,xa=36284,va=36285,ya=36286;var Di=2300,Qs=2301,Ys=2302,io=2400,so=2401,ro=2402;var ac=3200,oc=3201;var Ro=0,lc=1,O0="",Ee="srgb",un="srgb-linear",Li="linear",fe="srgb";var on=7680;var ao=519,cc=512,hc=513,uc=514,Co=515,dc=516,fc=517,pc=518,mc=519,js=35044;var Io="300 es",a0=2e3,Ui=2001;var C0=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tl=1234567,Ri=Math.PI/180,Xn=180/Math.PI;function p0(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Po(i,t){return(i%t+t)%t}function nh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ih(i,t,e){return i!==t?(e-i)/(t-i):0}function Ci(i,t,e){return(1-e)*i+e*t}function sh(i,t,e,n){return Ci(i,t,1-Math.exp(-e*n))}function rh(i,t=1){return t-Math.abs(Po(i,t*2)-t)}function ah(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function oh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ch(i,t){return i+Math.random()*(t-i)}function hh(i){return i*(.5-Math.random())}function uh(i){i!==void 0&&(tl=i);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dh(i){return i*Ri}function fh(i){return i*Xn}function ph(i){return(i&i-1)===0&&i!==0}function mh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _h(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function r0(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vn={DEG2RAD:Ri,RAD2DEG:Xn,generateUUID:p0,clamp:ie,euclideanModulo:Po,mapLinear:nh,inverseLerp:ih,lerp:Ci,damp:sh,pingpong:rh,smoothstep:ah,smootherstep:oh,randInt:lh,randFloat:ch,randFloatSpread:hh,seededRandom:uh,degToRad:dh,radToDeg:fh,isPowerOfTwo:ph,ceilPowerOfTwo:mh,floorPowerOfTwo:gh,setQuaternionFromProperEuler:_h,normalize:ue,denormalize:r0},_t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},I0=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=_,t[e+3]=y;return}if(u!==y||l!==f||c!==d||h!==_){let m=1-o,p=l*f+c*d+h*_+u*y,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),R=Math.atan2(A,p*w);m=Math.sin(m*R)/A,o=Math.sin(o*R)/A}let M=o*w;if(l=l*m+f*M,c=c*m+d*M,h=h*m+_*M,u=u*m+y*M,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*d-c*f,t[e+1]=l*_+h*f+c*u-o*d,t[e+2]=c*_+h*d+o*f-l*u,t[e+3]=h*_-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(el.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(el.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new L,el=new I0,te=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],y=s[0],m=s[3],p=s[6],w=s[1],b=s[4],M=s[7],A=s[2],R=s[5],U=s[8];return r[0]=a*y+o*w+l*A,r[3]=a*m+o*b+l*R,r[6]=a*p+o*M+l*U,r[1]=c*y+h*w+u*A,r[4]=c*m+h*b+u*R,r[7]=c*p+h*M+u*U,r[2]=f*y+d*w+_*A,r[5]=f*m+d*b+_*R,r[8]=f*p+d*M+_*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=e*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new te;function Do(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ni(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gc(){let i=Ni("canvas");return i.style.display="block",i}var nl={};function qn(i){i in nl||(nl[i]=!0,console.warn(i))}function _c(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var il=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xh(){let i={enabled:!0,workingColorSpace:un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=A0(s.r),s.g=A0(s.g),s.b=A0(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===O0?Li:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[un]:{primaries:t,whitePoint:n,transfer:Li,toXYZ:il,fromXYZ:sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:il,fromXYZ:sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var ae=xh();function A0(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wn,tr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{wn===void 0&&(wn=Ni("canvas")),wn.width=t.width,wn.height=t.height;let s=wn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=wn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ni("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=A0(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(A0(e[n]/255)*255):e[n]=A0(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vh=0,Yn=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=p0(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yh=0,Da=new L,He=class i extends C0{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=X0,s=X0,r=o0,a=K0,o=je,l=h0,c=i.DEFAULT_ANISOTROPY,h=O0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=p0(),this.name="",this.source=new Yn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Da).x}get height(){return this.source.getSize(Da).y}get depth(){return this.source.getSize(Da).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case X0:t.x=t.x<0?0:1;break;case Ks:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case X0:t.y=t.y<0?0:1;break;case Ks:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=yo;He.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,A=(p+1)/2,R=(h+f)/4,U=(u+y)/4,B=(_+m)/4;return b>M&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=U/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=B/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=U/r,s=B/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-_)*(m-_)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(u-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends C0{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o0,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new He(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:o0,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yn(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=class extends er{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fi=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=X0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nr=class extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=X0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var g0=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(n0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(n0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=n0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,n0):n0.fromBufferAttribute(r,a),n0.applyMatrix4(t.matrixWorld),this.expandByPoint(n0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,n0),n0.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gi),Ms.subVectors(this.max,gi),An.subVectors(t.a,gi),Rn.subVectors(t.b,gi),Cn.subVectors(t.c,gi),z0.subVectors(Rn,An),k0.subVectors(Cn,Rn),nn.subVectors(An,Cn);let e=[0,-z0.z,z0.y,0,-k0.z,k0.y,0,-nn.z,nn.y,z0.z,0,-z0.x,k0.z,0,-k0.x,nn.z,0,-nn.x,-z0.y,z0.x,0,-k0.y,k0.x,0,-nn.y,nn.x,0];return!La(e,An,Rn,Cn,Ms)||(e=[1,0,0,0,1,0,0,0,1],!La(e,An,Rn,Cn,Ms))?!1:(Ss.crossVectors(z0,k0),e=[Ss.x,Ss.y,Ss.z],La(e,An,Rn,Cn,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,n0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(n0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(M0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),M0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),M0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),M0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),M0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),M0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),M0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),M0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(M0),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},M0=[new L,new L,new L,new L,new L,new L,new L,new L],n0=new L,ys=new g0,An=new L,Rn=new L,Cn=new L,z0=new L,k0=new L,nn=new L,gi=new L,Ms=new L,Ss=new L,sn=new L;function La(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sn.fromArray(i,r);let o=s.x*Math.abs(sn.x)+s.y*Math.abs(sn.y)+s.z*Math.abs(sn.z),l=t.dot(sn),c=e.dot(sn),h=n.dot(sn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mh=new g0,_i=new L,Ua=new L,P0=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_i.subVectors(t,this.center);let e=_i.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_i,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_i.copy(t.center).add(Ua)),this.expandByPoint(_i.copy(t.center).sub(Ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S0=new L,Na=new L,bs=new L,H0=new L,Fa=new L,Es=new L,Oa=new L,Oi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,S0)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=S0.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(S0.copy(this.origin).addScaledVector(this.direction,e),S0.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Na.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),H0.copy(this.origin).sub(Na);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bs),o=H0.dot(this.direction),l=-H0.dot(bs),c=H0.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Na).addScaledVector(bs,f),d}intersectSphere(t,e){S0.subVectors(t.center,this.origin);let n=S0.dot(this.direction),s=S0.dot(S0)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,S0)!==null}intersectTriangle(t,e,n,s,r){Fa.subVectors(e,t),Es.subVectors(n,t),Oa.crossVectors(Fa,Es);let a=this.direction.dot(Oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;H0.subVectors(this.origin,t);let l=o*this.direction.dot(Es.crossVectors(H0,Es));if(l<0)return null;let c=o*this.direction.dot(Fa.cross(H0));if(c<0||l+c>a)return null;let h=-o*H0.dot(Oa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,_,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,_,y,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/In.setFromMatrixColumn(t,0).length(),r=1/In.setFromMatrixColumn(t,1).length(),a=1/In.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,_=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,_=c*h,y=c*u;e[0]=f+y*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,_=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,_=o*h,y=o*u;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=_*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+_,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sh,t,bh)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),V0.crossVectors(n,qe),V0.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),V0.crossVectors(n,qe)),V0.normalize(),Ts.crossVectors(qe,V0),s[0]=V0.x,s[4]=Ts.x,s[8]=qe.x,s[1]=V0.y,s[5]=Ts.y,s[9]=qe.y,s[2]=V0.z,s[6]=Ts.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],y=n[6],m=n[10],p=n[14],w=n[3],b=n[7],M=n[11],A=n[15],R=s[0],U=s[4],B=s[8],S=s[12],g=s[1],D=s[5],H=s[9],V=s[13],W=s[2],$=s[6],Z=s[10],ct=s[14],Y=s[3],vt=s[7],Rt=s[11],Pt=s[15];return r[0]=a*R+o*g+l*W+c*Y,r[4]=a*U+o*D+l*$+c*vt,r[8]=a*B+o*H+l*Z+c*Rt,r[12]=a*S+o*V+l*ct+c*Pt,r[1]=h*R+u*g+f*W+d*Y,r[5]=h*U+u*D+f*$+d*vt,r[9]=h*B+u*H+f*Z+d*Rt,r[13]=h*S+u*V+f*ct+d*Pt,r[2]=_*R+y*g+m*W+p*Y,r[6]=_*U+y*D+m*$+p*vt,r[10]=_*B+y*H+m*Z+p*Rt,r[14]=_*S+y*V+m*ct+p*Pt,r[3]=w*R+b*g+M*W+A*Y,r[7]=w*U+b*D+M*$+A*vt,r[11]=w*B+b*H+M*Z+A*Rt,r[15]=w*S+b*V+M*ct+A*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],y=t[7],m=t[11],p=t[15];return _*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+y*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],y=t[13],m=t[14],p=t[15],w=u*m*c-y*f*c+y*l*d-o*m*d-u*l*p+o*f*p,b=_*f*c-h*m*c-_*l*d+a*m*d+h*l*p-a*f*p,M=h*y*c-_*u*c+_*o*d-a*y*d-h*o*p+a*u*p,A=_*u*l-h*y*l-_*o*f+a*y*f+h*o*m-a*u*m,R=e*w+n*b+s*M+r*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=w*U,t[1]=(y*f*r-u*m*r-y*s*d+n*m*d+u*s*p-n*f*p)*U,t[2]=(o*m*r-y*l*r+y*s*c-n*m*c-o*s*p+n*l*p)*U,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*U,t[4]=b*U,t[5]=(h*m*r-_*f*r+_*s*d-e*m*d-h*s*p+e*f*p)*U,t[6]=(_*l*r-a*m*r-_*s*c+e*m*c+a*s*p-e*l*p)*U,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*U,t[8]=M*U,t[9]=(_*u*r-h*y*r-_*n*d+e*y*d+h*n*p-e*u*p)*U,t[10]=(a*y*r-_*o*r+_*n*c-e*y*c-a*n*p+e*o*p)*U,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*U,t[12]=A*U,t[13]=(h*y*s-_*u*s+_*n*f-e*y*f-h*n*m+e*u*m)*U,t[14]=(_*o*s-a*y*s-_*n*l+e*y*l+a*n*m-e*o*m)*U,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,y=a*h,m=a*u,p=o*u,w=l*c,b=l*h,M=l*u,A=n.x,R=n.y,U=n.z;return s[0]=(1-(y+p))*A,s[1]=(d+M)*A,s[2]=(_-b)*A,s[3]=0,s[4]=(d-M)*R,s[5]=(1-(f+p))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(_+b)*U,s[9]=(m-w)*U,s[10]=(1-(f+y))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=In.set(s[0],s[1],s[2]).length(),a=In.set(s[4],s[5],s[6]).length(),o=In.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],i0.copy(this);let c=1/r,h=1/a,u=1/o;return i0.elements[0]*=c,i0.elements[1]*=c,i0.elements[2]*=c,i0.elements[4]*=h,i0.elements[5]*=h,i0.elements[6]*=h,i0.elements[8]*=u,i0.elements[9]*=u,i0.elements[10]*=u,e.setFromRotationMatrix(i0),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=a0,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===a0)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ui)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=a0,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===a0)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ui)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},In=new L,i0=new le,Sh=new L(0,0,0),bh=new L(1,1,1),V0=new L,Ts=new L,qe=new L,rl=new le,al=new I0,l0=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return al.setFromEuler(this),this.setFromQuaternion(al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};l0.DEFAULT_ORDER="XYZ";var Bi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eh=0,ol=new L,Pn=new I0,b0=new le,ws=new L,xi=new L,Th=new L,wh=new I0,ll=new L(1,0,0),cl=new L(0,1,0),hl=new L(0,0,1),ul={type:"added"},Ah={type:"removed"},Dn={type:"childadded",child:null},Ba={type:"childremoved",child:null},ye=class i extends C0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=p0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new l0,n=new I0,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new te}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pn.setFromAxisAngle(t,e),this.quaternion.multiply(Pn),this}rotateOnWorldAxis(t,e){return Pn.setFromAxisAngle(t,e),this.quaternion.premultiply(Pn),this}rotateX(t){return this.rotateOnAxis(ll,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ll,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(b0.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?b0.lookAt(xi,ws,this.up):b0.lookAt(ws,xi,this.up),this.quaternion.setFromRotationMatrix(b0),s&&(b0.extractRotation(s.matrixWorld),Pn.setFromRotationMatrix(b0),this.quaternion.premultiply(Pn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ul),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ah),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),b0.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),b0.multiply(t.parent.matrixWorld)),t.applyMatrix4(b0),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ul),Dn.child=t,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xi,t,Th),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xi,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new L(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var s0=new L,E0=new L,za=new L,T0=new L,Ln=new L,Un=new L,dl=new L,ka=new L,Ha=new L,Va=new L,Ga=new de,Wa=new de,Xa=new de,w0=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),s0.subVectors(t,e),s.cross(s0);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){s0.subVectors(s,e),E0.subVectors(n,e),za.subVectors(t,e);let a=s0.dot(s0),o=s0.dot(E0),l=s0.dot(za),c=E0.dot(E0),h=E0.dot(za),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,T0)===null?!1:T0.x>=0&&T0.y>=0&&T0.x+T0.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,T0)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,T0.x),l.addScaledVector(a,T0.y),l.addScaledVector(o,T0.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,s){return s0.subVectors(n,e),E0.subVectors(t,e),s0.cross(E0).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return s0.subVectors(this.c,this.b),E0.subVectors(this.a,this.b),s0.cross(E0).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ln.subVectors(s,n),Un.subVectors(r,n),ka.subVectors(t,n);let l=Ln.dot(ka),c=Un.dot(ka);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,s);let h=Ln.dot(Ha),u=Un.dot(Ha);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ln,a);Va.subVectors(t,r);let d=Ln.dot(Va),_=Un.dot(Va);if(_>=0&&d<=_)return e.copy(r);let y=d*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Un,o);let m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return dl.subVectors(r,s),o=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(dl,o);let p=1/(m+y+f);return a=y*p,o=f*p,e.copy(n).addScaledVector(Ln,a).addScaledVector(Un,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},G0={h:0,s:0,l:0},As={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Po(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qa(a,r,t+1/3),this.g=qa(a,r,t),this.b=qa(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=xc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=A0(t.r),this.g=A0(t.g),this.b=A0(t.b),this}copyLinearToSRGB(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ae.workingToColorSpace(Fe.copy(this),t),Math.round(ie(Fe.r*255,0,255))*65536+Math.round(ie(Fe.g*255,0,255))*256+Math.round(ie(Fe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ee){ae.workingToColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(G0),this.setHSL(G0.h+t,G0.s+e,G0.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(G0),t.getHSL(As);let n=Ci(G0.h,As.h,e),s=Ci(G0.s,As.s,e),r=Ci(G0.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new Qt;Qt.NAMES=xc;var Rh=0,_0=class extends C0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=p0(),this.name="",this.type="Material",this.blending=cn,this.side=R0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zs,this.blendDst=Js,this.blendEquation=q0,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=hn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=on,this.stencilZFail=on,this.stencilZPass=on,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cn&&(n.blending=this.blending),this.side!==R0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zs&&(n.blendSrc=this.blendSrc),this.blendDst!==Js&&(n.blendDst=this.blendDst),this.blendEquation!==q0&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==on&&(n.stencilFail=this.stencilFail),this.stencilZFail!==on&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==on&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ke=class extends _0{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l0,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new L,Rs=new _t,Ch=0,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ch++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=js,this.updateRanges=[],this.gpuType=u0,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rs.fromBufferAttribute(this,e),Rs.applyMatrix3(t),this.setXY(e,Rs.x,Rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=r0(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=r0(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=r0(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=r0(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=r0(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==js&&(t.usage=this.usage),t}};var zi=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ki=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ih=0,$e=new le,Ya=new ye,Nn=new L,Ye=new g0,vi=new g0,Ce=new L,Ie=class i extends C0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=p0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Do(t)?ki:zi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $e.makeRotationFromQuaternion(t),this.applyMatrix4($e),this}rotateX(t){return $e.makeRotationX(t),this.applyMatrix4($e),this}rotateY(t){return $e.makeRotationY(t),this.applyMatrix4($e),this}rotateZ(t){return $e.makeRotationZ(t),this.applyMatrix4($e),this}translate(t,e,n){return $e.makeTranslation(t,e,n),this.applyMatrix4($e),this}scale(t,e,n){return $e.makeScale(t,e,n),this.applyMatrix4($e),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new g0);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new P0);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(Ye.min,vi.min),Ye.expandByPoint(Ce),Ce.addVectors(Ye.max,vi.max),Ye.expandByPoint(Ce)):(Ye.expandByPoint(vi.min),Ye.expandByPoint(vi.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ce.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(t,c),Ce.add(Nn)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new L,l[B]=new L;let c=new L,h=new L,u=new L,f=new _t,d=new _t,_=new _t,y=new L,m=new L;function p(B,S,g){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,g),f.fromBufferAttribute(r,B),d.fromBufferAttribute(r,S),_.fromBufferAttribute(r,g),h.sub(c),u.sub(c),d.sub(f),_.sub(f);let D=1/(d.x*_.y-_.x*d.y);isFinite(D)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(D),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(D),o[B].add(y),o[S].add(y),o[g].add(y),l[B].add(m),l[S].add(m),l[g].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let B=0,S=w.length;B<S;++B){let g=w[B],D=g.start,H=g.count;for(let V=D,W=D+H;V<W;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new L,M=new L,A=new L,R=new L;function U(B){A.fromBufferAttribute(s,B),R.copy(A);let S=o[B];b.copy(S),b.sub(A.multiplyScalar(A.dot(S))).normalize(),M.crossVectors(R,S);let D=M.dot(l[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,D)}for(let B=0,S=w.length;B<S;++B){let g=w[B],D=g.start,H=g.count;for(let V=D,W=D+H;V<W;V+=3)U(t.getX(V+0)),U(t.getX(V+1)),U(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let _=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let p=0;p<h;p++)f[_++]=c[d++]}return new ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fl=new le,rn=new Oi,Cs=new P0,pl=new L,Is=new L,Ps=new L,Ds=new L,Za=new L,Ls=new L,ml=new L,Us=new L,Pe=class extends ye{constructor(t=new Ie,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ls.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Za.fromBufferAttribute(u,t),a?Ls.addScaledVector(Za,h):Ls.addScaledVector(Za.sub(e),h))}e.add(Ls)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),rn.copy(t.ray).recast(t.near),!(Cs.containsPoint(rn.origin)===!1&&(rn.intersectSphere(Cs,pl)===null||rn.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(r).invert(),rn.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&rn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let m=f[_],p=a[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,A=b;M<A;M+=3){let R=o.getX(M),U=o.getX(M+1),B=o.getX(M+2);s=Ns(this,p,t,n,c,h,u,R,U,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let m=_,p=y;m<p;m+=3){let w=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Ns(this,a,t,n,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){let m=f[_],p=a[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=w,A=b;M<A;M+=3){let R=M,U=M+1,B=M+2;s=Ns(this,p,t,n,c,h,u,R,U,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=_,p=y;m<p;m+=3){let w=m,b=m+1,M=m+2;s=Ns(this,a,t,n,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ph(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===R0,o),l===null)return null;Us.copy(o),Us.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Us);return c<e.near||c>e.far?null:{distance:c,point:Us.clone(),object:i}}function Ns(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Is),i.getVertexPosition(l,Ps),i.getVertexPosition(c,Ds);let h=Ph(i,t,e,n,Is,Ps,Ds,ml);if(h){let u=new L;w0.getBarycoord(ml,Is,Ps,Ds,u),s&&(h.uv=w0.getInterpolatedAttribute(s,o,l,c,u,new _t)),r&&(h.uv1=w0.getInterpolatedAttribute(r,o,l,c,u,new _t)),a&&(h.normal=w0.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};w0.getNormal(Is,Ps,Ds,f.normal),h.face=f,h.barycoord=u}return h}var Y0=class i extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function _(y,m,p,w,b,M,A,R,U,B,S){let g=M/U,D=A/B,H=M/2,V=A/2,W=R/2,$=U+1,Z=B+1,ct=0,Y=0,vt=new L;for(let Rt=0;Rt<Z;Rt++){let Pt=Rt*D-V;for(let Xt=0;Xt<$;Xt++){let Zt=Xt*g-H;vt[y]=Zt*w,vt[m]=Pt*b,vt[p]=W,c.push(vt.x,vt.y,vt.z),vt[y]=0,vt[m]=0,vt[p]=R>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push(Xt/U),u.push(1-Rt/B),ct+=1}}for(let Rt=0;Rt<B;Rt++)for(let Pt=0;Pt<U;Pt++){let Xt=f+Pt+$*Rt,Zt=f+Pt+$*(Rt+1),re=f+(Pt+1)+$*(Rt+1),Jt=f+(Pt+1)+$*Rt;l.push(Xt,Zt,Jt),l.push(Zt,re,Jt),Y+=6}o.addGroup(d,Y,S),d+=Y,f+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=yn(i[e]);for(let s in n)t[s]=n[s]}return t}function Dh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var vc={clone:yn,merge:Oe},Lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,c0=class extends _0{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lh,this.fragmentShader=Uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yn(t.uniforms),this.uniformsGroups=Dh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hi=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=a0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},W0=new L,gl=new _t,_l=new _t,De=class extends Hi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ri*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xn*2*Math.atan(Math.tan(Ri*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){W0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(W0.x,W0.y).multiplyScalar(-t/W0.z),W0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(W0.x,W0.y).multiplyScalar(-t/W0.z)}getViewSize(t,e){return this.getViewBounds(t,gl,_l),e.subVectors(_l,gl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ri*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fn=-90,On=1,ir=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Fn,On,t,e);s.layers=this.layers,this.add(s);let r=new De(Fn,On,t,e);r.layers=this.layers,this.add(r);let a=new De(Fn,On,t,e);a.layers=this.layers,this.add(a);let o=new De(Fn,On,t,e);o.layers=this.layers,this.add(o);let l=new De(Fn,On,t,e);l.layers=this.layers,this.add(l);let c=new De(Fn,On,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===a0)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ui)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Vi=class extends He{constructor(t=[],e=_n,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sr=class extends m0{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vi(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Y0(5,5,5),r=new c0({name:"CubemapFromEquirect",uniforms:yn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:N0});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===K0&&(e.minFilter=o0),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ge=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nh={type:"move"},Zn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Gi=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jn=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new l0,this.environmentIntensity=1,this.environmentRotation=new l0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=js,this.updateRanges=[],this.version=0,this.uuid=p0()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=p0()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=p0()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ze=new L,Wi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=r0(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=r0(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=r0(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=r0(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=r0(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},x0=class extends _0{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bn,yi=new L,zn=new L,kn=new L,Hn=new _t,Mi=new _t,yc=new le,Fs=new L,Si=new L,Os=new L,xl=new _t,Ja=new _t,vl=new _t,D0=class extends ye{constructor(t=new x0){if(super(),this.isSprite=!0,this.type="Sprite",Bn===void 0){Bn=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rr(e,5);Bn.setIndex([0,1,2,0,2,3]),Bn.setAttribute("position",new Wi(n,3,0,!1)),Bn.setAttribute("uv",new Wi(n,2,3,!1))}this.geometry=Bn,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zn.setFromMatrixScale(this.matrixWorld),yc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zn.multiplyScalar(-kn.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Bs(Fs.set(-.5,-.5,0),kn,a,zn,s,r),Bs(Si.set(.5,-.5,0),kn,a,zn,s,r),Bs(Os.set(.5,.5,0),kn,a,zn,s,r),xl.set(0,0),Ja.set(1,0),vl.set(1,1);let o=t.ray.intersectTriangle(Fs,Si,Os,!1,yi);if(o===null&&(Bs(Si.set(-.5,.5,0),kn,a,zn,s,r),Ja.set(0,1),o=t.ray.intersectTriangle(Fs,Os,Si,!1,yi),o===null))return;let l=t.ray.origin.distanceTo(yi);l<t.near||l>t.far||e.push({distance:l,point:yi.clone(),uv:w0.getInterpolation(yi,Fs,Si,Os,xl,Ja,vl,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Bs(i,t,e,n,s,r){Hn.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Mi.x=r*Hn.x-s*Hn.y,Mi.y=s*Hn.x+r*Hn.y):Mi.copy(Hn),i.copy(t),i.x+=Mi.x,i.y+=Mi.y,i.applyMatrix4(yc)}var ar=class extends He{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Le,h=Le,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vn=new le,yl=new le,zs=[],Ml=new g0,Fh=new le,bi=new Pe,Ei=new P0,L0=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new g0),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vn),Ml.copy(t.boundingBox).applyMatrix4(Vn),this.boundingBox.union(Ml)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new P0),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vn),Ei.copy(t.boundingSphere).applyMatrix4(Vn),this.boundingSphere.union(Ei)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bi.geometry=this.geometry,bi.material=this.material,bi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ei.copy(this.boundingSphere),Ei.applyMatrix4(n),t.ray.intersectsSphere(Ei)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vn),yl.multiplyMatrices(n,Vn),bi.matrixWorld=yl,bi.raycast(t,zs);for(let a=0,o=zs.length;a<o;a++){let l=zs[a];l.instanceId=r,l.object=this,e.push(l)}zs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,Gr,u0));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$a=new L,Oh=new L,Bh=new te,f0=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$a.subVectors(n,e).cross(Oh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bh.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},an=new P0,zh=new _t(.5,.5),ks=new L,$n=class{constructor(t=new f0,e=new f0,n=new f0,s=new f0,r=new f0,a=new f0){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=a0,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],y=r[9],m=r[10],p=r[11],w=r[12],b=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,p-_,A-w).normalize(),s[1].setComponents(c+a,d+h,p+_,A+w).normalize(),s[2].setComponents(c+o,d+u,p+y,A+b).normalize(),s[3].setComponents(c-o,d-u,p-y,A-b).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,p-m,A-M).normalize();else if(s[4].setComponents(c-l,d-f,p-m,A-M).normalize(),e===a0)s[5].setComponents(c+l,d+f,p+m,A+M).normalize();else if(e===Ui)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),an.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),an.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(an)}intersectsSprite(t){an.center.set(0,0,0);let e=zh.distanceTo(t.center);return an.radius=.7071067811865476+e,an.applyMatrix4(t.matrixWorld),this.intersectsSphere(an)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ks.x=s.normal.x>0?t.max.x:t.min.x,ks.y=s.normal.y>0?t.max.y:t.min.y,ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kn=class extends _0{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},or=new L,lr=new L,Sl=new le,Ti=new Oi,Hs=new P0,Ka=new L,bl=new L,qi=class extends ye{constructor(t=new Ie,e=new Kn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)or.fromBufferAttribute(e,s-1),lr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=or.distanceTo(lr);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(s),Hs.radius+=r,t.ray.intersectsSphere(Hs)===!1)return;Sl.copy(s).invert(),Ti.copy(t.ray).applyMatrix4(Sl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=d,m=_-1;y<m;y+=c){let p=h.getX(y),w=h.getX(y+1),b=Vs(this,t,Ti,l,p,w,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(_-1),m=h.getX(d),p=Vs(this,t,Ti,l,y,m,_-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let y=d,m=_-1;y<m;y+=c){let p=Vs(this,t,Ti,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Vs(this,t,Ti,l,_-1,d,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vs(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(or.fromBufferAttribute(o,s),lr.fromBufferAttribute(o,r),e.distanceSqToSegment(or,lr,Ka,bl)>n)return;Ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ka);if(!(c<t.near||c>t.far))return{distance:c,point:bl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var U0=class extends He{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends He{constructor(t,e,n=Q0,s,r,a,o=Le,l=Le,c,h=Wn,u=1){if(h!==Wn&&h!==ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zi=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Qn=class i extends Ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class i extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],_=0,y=[],m=n/2,p=0;w(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function w(){let M=new L,A=new L,R=0,U=(e-t)/n;for(let B=0;B<=r;B++){let S=[],g=B/r,D=g*(e-t)+t;for(let H=0;H<=s;H++){let V=H/s,W=V*l+o,$=Math.sin(W),Z=Math.cos(W);A.x=D*$,A.y=-g*n+m,A.z=D*Z,u.push(A.x,A.y,A.z),M.set($,U,Z).normalize(),f.push(M.x,M.y,M.z),d.push(V,1-g),S.push(_++)}y.push(S)}for(let B=0;B<s;B++)for(let S=0;S<r;S++){let g=y[S][B],D=y[S+1][B],H=y[S+1][B+1],V=y[S][B+1];(t>0||S!==0)&&(h.push(g,D,V),R+=3),(e>0||S!==r-1)&&(h.push(D,H,V),R+=3)}c.addGroup(p,R,0),p+=R}function b(M){let A=_,R=new _t,U=new L,B=0,S=M===!0?t:e,g=M===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*g,0),f.push(0,g,0),d.push(.5,.5),_++;let D=_;for(let H=0;H<=s;H++){let W=H/s*l+o,$=Math.cos(W),Z=Math.sin(W);U.x=S*Z,U.y=m*g,U.z=S*$,u.push(U.x,U.y,U.z),f.push(0,g,0),R.x=$*.5+.5,R.y=Z*.5*g+.5,d.push(R.x,R.y),_++}for(let H=0;H<s;H++){let V=A+H,W=D+H;M===!0?h.push(W,W+1,V):h.push(W+1,W,V),B+=3}c.addGroup(p,B,M===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $i=class i extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let b=new L,M=new L,A=new L;for(let R=0;R<e.length;R+=3)d(e[R+0],b),d(e[R+1],M),d(e[R+2],A),l(b,M,A,w)}function l(w,b,M,A){let R=A+1,U=[];for(let B=0;B<=R;B++){U[B]=[];let S=w.clone().lerp(M,B/R),g=b.clone().lerp(M,B/R),D=R-B;for(let H=0;H<=D;H++)H===0&&B===R?U[B][H]=S:U[B][H]=S.clone().lerp(g,H/D)}for(let B=0;B<R;B++)for(let S=0;S<2*(R-B)-1;S++){let g=Math.floor(S/2);S%2===0?(f(U[B][g+1]),f(U[B+1][g]),f(U[B][g])):(f(U[B][g+1]),f(U[B+1][g+1]),f(U[B+1][g]))}}function c(w){let b=new L;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(w),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let w=new L;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];let M=m(w)/2/Math.PI+.5,A=p(w)/Math.PI+.5;a.push(M,1-A)}_(),u()}function u(){for(let w=0;w<a.length;w+=6){let b=a[w+0],M=a[w+2],A=a[w+4],R=Math.max(b,M,A),U=Math.min(b,M,A);R>.9&&U<.1&&(b<.2&&(a[w+0]+=1),M<.2&&(a[w+2]+=1),A<.2&&(a[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,b){let M=w*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function _(){let w=new L,b=new L,M=new L,A=new L,R=new _t,U=new _t,B=new _t;for(let S=0,g=0;S<r.length;S+=9,g+=6){w.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),R.set(a[g+0],a[g+1]),U.set(a[g+2],a[g+3]),B.set(a[g+4],a[g+5]),A.copy(w).add(b).add(M).divideScalar(3);let D=m(A);y(R,g+0,w,D),y(U,g+2,b,D),y(B,g+4,M,D)}}function y(w,b,M,A){A<0&&w.x===1&&(a[b]=w.x-1),M.x===0&&M.z===0&&(a[b]=A/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new _t:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new le;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jn=class extends Ze{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cr=class extends jn{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Gs=new L,Qa=new Uo,ja=new Uo,to=new Uo,hr=class extends Ze{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Gs.subVectors(s[0],s[1]).add(s[0]),c=Gs);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Gs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Qa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,y,m),ja.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,y,m),to.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,y,m)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),to.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qa.calc(l),ja.calc(l),to.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function El(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function kh(i,t){let e=1-i;return e*e*t}function Hh(i,t){return 2*(1-i)*i*t}function Vh(i,t){return i*i*t}function Ii(i,t,e,n){return kh(i,t)+Hh(i,e)+Vh(i,n)}function Gh(i,t){let e=1-i;return e*e*e*t}function Wh(i,t){let e=1-i;return 3*e*e*i*t}function Xh(i,t){return 3*(1-i)*i*i*t}function qh(i,t){return i*i*i*t}function Pi(i,t,e,n,s){return Gh(i,t)+Wh(i,e)+Xh(i,n)+qh(i,s)}var Ki=class extends Ze{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pi(t,s.x,r.x,a.x,o.x),Pi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ur=class extends Ze{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Pi(t,s.x,r.x,a.x,o.x),Pi(t,s.y,r.y,a.y,o.y),Pi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qi=class extends Ze{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Ze{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ji=class extends Ze{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ii(t,s.x,r.x,a.x),Ii(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends Ze{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ii(t,s.x,r.x,a.x),Ii(t,s.y,r.y,a.y),Ii(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ts=class extends Ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(El(o,l.x,c.x,h.x,u.x),El(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},oo=Object.freeze({__proto__:null,ArcCurve:cr,CatmullRomCurve3:hr,CubicBezierCurve:Ki,CubicBezierCurve3:ur,EllipseCurve:jn,LineCurve:Qi,LineCurve3:dr,QuadraticBezierCurve:ji,QuadraticBezierCurve3:fr,SplineCurve:ts}),pr=class extends Ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oo[s.type]().fromJSON(s))}return this}},es=class extends pr{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qi(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ji(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ki(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ts(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new jn(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class extends es{constructor(t){super(t),this.uuid=p0(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new es().fromJSON(s))}return this}};function Yh(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Mc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Qh(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],_=i[f+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ns(r,a,e,o,l,c,0),a}function Mc(i,t,e,n,s){let r;if(s===cu(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Tl(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Tl(a/n|0,i[a],i[a+1],r);return r&&ei(r,r.next)&&(ss(r),r=r.next),r}function dn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ei(e,e.next)||xe(e.prev,e,e.next)===0)){if(ss(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ns(i,t,e,n,s,r,a){if(!i)return;!a&&r&&iu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jh(i,n,s,r):Zh(i)){t.push(l.i,i.i,c.i),ss(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=$h(dn(i),t),ns(i,t,e,n,s,r,2)):a===2&&Kh(i,t,e,n,s,r):ns(dn(i),t,e,n,s,r,1);break}}}function Zh(i){let t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&Ai(s,o,r,l,a,c,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Jh(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),_=Math.min(h,u,f),y=Math.max(o,l,c),m=Math.max(h,u,f),p=lo(d,_,t,e,n),w=lo(y,m,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=p&&M&&M.z<=w;){if(b.x>=d&&b.x<=y&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&Ai(o,h,l,u,c,f,b.x,b.y)&&xe(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=y&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Ai(o,h,l,u,c,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=y&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&Ai(o,h,l,u,c,f,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=w;){if(M.x>=d&&M.x<=y&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&Ai(o,h,l,u,c,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $h(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ei(n,s)&&bc(n,e,e.next,s)&&is(n,s)&&is(s,n)&&(t.push(n.i,e.i,s.i),ss(e),ss(e.next),e=i=s),e=e.next}while(e!==i);return dn(e)}function Kh(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&au(a,o)){let l=Ec(a,o);a=dn(a,a.next),l=dn(l,l.next),ns(a,t,e,n,s,r,0),ns(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Qh(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Mc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ru(c))}s.sort(jh);for(let r=0;r<s.length;r++)e=tu(s[r],e);return e}function jh(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tu(i,t){let e=eu(i,t);if(!e)return t;let n=Ec(e,i);return dn(n,n.next),dn(e,e.next)}function eu(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ei(i,e))return e;do{if(ei(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Sc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);is(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&nu(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function nu(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function iu(i,t,e,n){let s=i;do s.z===0&&(s.z=lo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,su(s)}function su(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function lo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ru(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Sc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ai(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Sc(i,t,e,n,s,r,a,o)}function au(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ou(i,t)&&(is(i,t)&&is(t,i)&&lu(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||ei(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ei(i,t){return i.x===t.x&&i.y===t.y}function bc(i,t,e,n){let s=Xs(xe(i,t,e)),r=Xs(xe(i,t,n)),a=Xs(xe(e,n,i)),o=Xs(xe(e,n,t));return!!(s!==r&&a!==o||s===0&&Ws(i,e,t)||r===0&&Ws(i,n,t)||a===0&&Ws(e,i,n)||o===0&&Ws(e,t,n))}function Ws(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xs(i){return i>0?1:i<0?-1:0}function ou(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function is(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function lu(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ec(i,t){let e=co(i.i,i.x,i.y),n=co(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tl(i,t,e,n){let s=co(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ss(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function co(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cu(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ho=class{static triangulate(t,e,n=2){return Yh(t,e,n)}},ln=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wl(t),Al(n,t);let a=t.length;e.forEach(wl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Al(n,e[l]);let o=ho.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Al(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rs=class i extends Ie{constructor(t=new ti([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:hu,b,M=!1,A,R,U,B;p&&(b=p.getSpacedPoints(h),M=!0,f=!1,A=p.computeFrenetFrames(h,!1),R=new L,U=new L,B=new L),f||(m=0,d=0,_=0,y=0);let S=o.extractPoints(c),g=S.shape,D=S.holes;if(!ln.isClockWise(g)){g=g.reverse();for(let ot=0,it=D.length;ot<it;ot++){let nt=D[ot];ln.isClockWise(nt)&&(D[ot]=nt.reverse())}}function V(ot){let nt=10000000000000001e-36,tt=ot[0];for(let yt=1;yt<=ot.length;yt++){let dt=yt%ot.length,Mt=ot[dt],qt=Mt.x-tt.x,Yt=Mt.y-tt.y,T=qt*qt+Yt*Yt,v=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(tt.x),Math.abs(tt.y)),k=nt*v*v;if(T<=k){ot.splice(dt,1),yt--;continue}tt=Mt}}V(g),D.forEach(V);let W=D.length,$=g;for(let ot=0;ot<W;ot++){let it=D[ot];g=g.concat(it)}function Z(ot,it,nt){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(it,nt)}let ct=g.length;function Y(ot,it,nt){let tt,yt,dt,Mt=ot.x-it.x,qt=ot.y-it.y,Yt=nt.x-ot.x,T=nt.y-ot.y,v=Mt*Mt+qt*qt,k=Mt*T-qt*Yt;if(Math.abs(k)>Number.EPSILON){let q=Math.sqrt(v),at=Math.sqrt(Yt*Yt+T*T),J=it.x-qt/q,zt=it.y+Mt/q,gt=nt.x-T/at,Bt=nt.y+Yt/at,Ft=((gt-J)*T-(Bt-zt)*Yt)/(Mt*T-qt*Yt);tt=J+Mt*Ft-ot.x,yt=zt+qt*Ft-ot.y;let ft=tt*tt+yt*yt;if(ft<=2)return new _t(tt,yt);dt=Math.sqrt(ft/2)}else{let q=!1;Mt>Number.EPSILON?Yt>Number.EPSILON&&(q=!0):Mt<-Number.EPSILON?Yt<-Number.EPSILON&&(q=!0):Math.sign(qt)===Math.sign(T)&&(q=!0),q?(tt=-qt,yt=Mt,dt=Math.sqrt(v)):(tt=Mt,yt=qt,dt=Math.sqrt(v/2))}return new _t(tt/dt,yt/dt)}let vt=[];for(let ot=0,it=$.length,nt=it-1,tt=ot+1;ot<it;ot++,nt++,tt++)nt===it&&(nt=0),tt===it&&(tt=0),vt[ot]=Y($[ot],$[nt],$[tt]);let Rt=[],Pt,Xt=vt.concat();for(let ot=0,it=W;ot<it;ot++){let nt=D[ot];Pt=[];for(let tt=0,yt=nt.length,dt=yt-1,Mt=tt+1;tt<yt;tt++,dt++,Mt++)dt===yt&&(dt=0),Mt===yt&&(Mt=0),Pt[tt]=Y(nt[tt],nt[dt],nt[Mt]);Rt.push(Pt),Xt=Xt.concat(Pt)}let Zt;if(m===0)Zt=ln.triangulateShape($,D);else{let ot=[],it=[];for(let nt=0;nt<m;nt++){let tt=nt/m,yt=d*Math.cos(tt*Math.PI/2),dt=_*Math.sin(tt*Math.PI/2)+y;for(let Mt=0,qt=$.length;Mt<qt;Mt++){let Yt=Z($[Mt],vt[Mt],dt);Ht(Yt.x,Yt.y,-yt),tt===0&&ot.push(Yt)}for(let Mt=0,qt=W;Mt<qt;Mt++){let Yt=D[Mt];Pt=Rt[Mt];let T=[];for(let v=0,k=Yt.length;v<k;v++){let q=Z(Yt[v],Pt[v],dt);Ht(q.x,q.y,-yt),tt===0&&T.push(q)}tt===0&&it.push(T)}}Zt=ln.triangulateShape(ot,it)}let re=Zt.length,Jt=_+y;for(let ot=0;ot<ct;ot++){let it=f?Z(g[ot],Xt[ot],Jt):g[ot];M?(U.copy(A.normals[0]).multiplyScalar(it.x),R.copy(A.binormals[0]).multiplyScalar(it.y),B.copy(b[0]).add(U).add(R),Ht(B.x,B.y,B.z)):Ht(it.x,it.y,0)}for(let ot=1;ot<=h;ot++)for(let it=0;it<ct;it++){let nt=f?Z(g[it],Xt[it],Jt):g[it];M?(U.copy(A.normals[ot]).multiplyScalar(nt.x),R.copy(A.binormals[ot]).multiplyScalar(nt.y),B.copy(b[ot]).add(U).add(R),Ht(B.x,B.y,B.z)):Ht(nt.x,nt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let it=ot/m,nt=d*Math.cos(it*Math.PI/2),tt=_*Math.sin(it*Math.PI/2)+y;for(let yt=0,dt=$.length;yt<dt;yt++){let Mt=Z($[yt],vt[yt],tt);Ht(Mt.x,Mt.y,u+nt)}for(let yt=0,dt=D.length;yt<dt;yt++){let Mt=D[yt];Pt=Rt[yt];for(let qt=0,Yt=Mt.length;qt<Yt;qt++){let T=Z(Mt[qt],Pt[qt],tt);M?Ht(T.x,T.y+b[h-1].y,b[h-1].x+nt):Ht(T.x,T.y,u+nt)}}}K(),lt();function K(){let ot=s.length/3;if(f){let it=0,nt=ct*it;for(let tt=0;tt<re;tt++){let yt=Zt[tt];Nt(yt[2]+nt,yt[1]+nt,yt[0]+nt)}it=h+m*2,nt=ct*it;for(let tt=0;tt<re;tt++){let yt=Zt[tt];Nt(yt[0]+nt,yt[1]+nt,yt[2]+nt)}}else{for(let it=0;it<re;it++){let nt=Zt[it];Nt(nt[2],nt[1],nt[0])}for(let it=0;it<re;it++){let nt=Zt[it];Nt(nt[0]+ct*h,nt[1]+ct*h,nt[2]+ct*h)}}n.addGroup(ot,s.length/3-ot,0)}function lt(){let ot=s.length/3,it=0;Lt($,it),it+=$.length;for(let nt=0,tt=D.length;nt<tt;nt++){let yt=D[nt];Lt(yt,it),it+=yt.length}n.addGroup(ot,s.length/3-ot,1)}function Lt(ot,it){let nt=ot.length;for(;--nt>=0;){let tt=nt,yt=nt-1;yt<0&&(yt=ot.length-1);for(let dt=0,Mt=h+m*2;dt<Mt;dt++){let qt=ct*dt,Yt=ct*(dt+1),T=it+tt+qt,v=it+yt+qt,k=it+yt+Yt,q=it+tt+Yt;Wt(T,v,k,q)}}}function Ht(ot,it,nt){l.push(ot),l.push(it),l.push(nt)}function Nt(ot,it,nt){oe(ot),oe(it),oe(nt);let tt=s.length/3,yt=w.generateTopUV(n,s,tt-3,tt-2,tt-1);P(yt[0]),P(yt[1]),P(yt[2])}function Wt(ot,it,nt,tt){oe(ot),oe(it),oe(tt),oe(it),oe(nt),oe(tt);let yt=s.length/3,dt=w.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);P(dt[0]),P(dt[1]),P(dt[3]),P(dt[1]),P(dt[2]),P(dt[3])}function oe(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function P(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return uu(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oo[s.type]().fromJSON(s)),new i(n,t.options)}},hu={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,a),new _t(o,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _t(a,1-l),new _t(c,1-u),new _t(f,1-_),new _t(y,1-p)]:[new _t(o,1-l),new _t(h,1-u),new _t(d,1-_),new _t(m,1-p)]}};function uu(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class i extends $i{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var fn=class i extends $i{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},pn=class i extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],_=[],y=[],m=[];for(let p=0;p<h;p++){let w=p*f-a;for(let b=0;b<c;b++){let M=b*u-r;_.push(M,-w,0),y.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let b=w+c*p,M=w+c*(p+1),A=w+1+c*(p+1),R=w+1+c*p;d.push(b,M,R),d.push(M,A,R)}this.setIndex(d),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},os=class i extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new L,_=new _t;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let w=p+m,b=w,M=w+n+1,A=w+n+2,R=w+1;o.push(b,M,R),o.push(M,A,R)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ls=class i extends Ie{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){let y=_/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){let y=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,w=(s+1)*d+_;a.push(y,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Z0=class extends _0{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new l0,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mr=class extends _0{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ac,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gr=class extends _0{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function du(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var mn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_r=class extends mn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:io,endingEnd:io}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case so:r=t,o=2*e-n;break;case ro:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case so:a=t,l=2*n-e;break;case ro:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-f*m+2*f*y-f*_,w=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*_+1,b=(-1-d)*m+(1.5+d)*y+.5*_,M=d*m-d*y;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+w*a[c+A]+b*a[l+A]+M*a[u+A];return r}},xr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},vr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _r(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Di:e=this.InterpolantFactoryMethodDiscrete;break;case Qs:e=this.InterpolantFactoryMethodLinear;break;case Ys:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Di;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Ys}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&du(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ys,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let y=e[u+_];if(y!==e[f+_]||y!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Qs;var J0=class extends Je{constructor(t,e,n){super(t,e,n)}};J0.prototype.ValueTypeName="bool";J0.prototype.ValueBufferType=Array;J0.prototype.DefaultInterpolation=Di;J0.prototype.InterpolantFactoryMethodLinear=void 0;J0.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};yr.prototype.ValueTypeName="color";var Mr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Mr.prototype.ValueTypeName="number";var Sr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)I0.slerpFlat(r,0,a,c-o,a,c,l);return r}},cs=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sr(this.times,this.values,this.getValueSize(),t)}};cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;var $0=class extends Je{constructor(t,e,n){super(t,e,n)}};$0.prototype.ValueTypeName="string";$0.prototype.ValueBufferType=Array;$0.prototype.DefaultInterpolation=Di;$0.prototype.InterpolantFactoryMethodLinear=void 0;$0.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};br.prototype.ValueTypeName="vector";var Er=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tc=new Er,Tr=class{constructor(t){this.manager=t!==void 0?t:Tc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ni=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ii=class extends ni{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},eo=new le,Rl=new L,Cl=new L,wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=h0,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $n,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rl),Cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cl),e.updateMatrixWorld(),eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Il=new le,wi=new L,no=new L,uo=class extends wr{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wi.setFromMatrixPosition(t.matrixWorld),n.position.copy(wi),no.copy(n.position),no.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(no),n.updateMatrixWorld(),s.makeTranslation(-wi.x,-wi.y,-wi.z),Il.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,n.coordinateSystem,n.reversedDepth)}},hs=class extends ni{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gn=class extends Hi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fo=class extends wr{constructor(){super(new gn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},si=class extends ni{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new fo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ar=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var No="\\[\\]\\.:\\/",fu=new RegExp("["+No+"]","g"),Fo="[^"+No+"]",pu="[^"+No.replace("\\.","")+"]",mu=/((?:WC+[\/:])*)/.source.replace("WC",Fo),gu=/(WCOD+)?/.source.replace("WCOD",pu),_u=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fo),xu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fo),vu=new RegExp("^"+mu+gu+_u+xu+"$"),yu=["material","materials","bones","map"],po=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fu,"")}static parseTrackName(t){let e=vu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=po;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ep=new Float32Array(1);function Oo(i,t,e,n){let s=Mu(n);switch(e){case To:return i*t;case Gr:return i*t/s.components*s.byteLength;case Wr:return i*t/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case Xr:return i*t*2/s.components*s.byteLength;case wo:return i*t*3/s.components*s.byteLength;case je:return i*t*4/s.components*s.byteLength;case qr:return i*t*4/s.components*s.byteLength;case fs:case ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ms:case gs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:case $r:return Math.max(i,16)*Math.max(t,8)/4;case Yr:case Jr:return Math.max(i,8)*Math.max(t,8)/2;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pa:case ma:case ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _a:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mu(i){switch(i){case h0:case Mo:return{byteLength:1,components:1};case ai:case So:case oi:return{byteLength:2,components:1};case Hr:case Vr:return{byteLength:2,components:4};case Q0:case kr:case u0:return{byteLength:4,components:1};case bo:case Eo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){let _=u[f],y=u[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,wu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iu=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yu=`#define PI 3.141592653589793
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
} // validated`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,S1=`struct PhysicalMaterial {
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
}`,b1=`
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
#endif`,E1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`#ifdef USE_MORPHTARGETS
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
#endif`,k1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,td=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ld=`float getShadowMask() {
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
}`,cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dd=`#ifdef USE_SKINNING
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
#endif`,fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,md=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,xd=`#ifdef USE_TRANSMISSION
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ed=`uniform sampler2D t2D;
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ad=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`#include <common>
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
}`,Id=`#if DEPTH_PACKING == 3200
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
}`,Pd=`#define DISTANCE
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
}`,Dd=`#define DISTANCE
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
}`,Ld=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nd=`uniform float scale;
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
}`,Fd=`uniform vec3 diffuse;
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
}`,Od=`#include <common>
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#define LAMBERT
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
}`,kd=`#define LAMBERT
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
}`,Hd=`#define MATCAP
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
}`,Vd=`#define MATCAP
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
}`,Gd=`#define NORMAL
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
}`,Wd=`#define NORMAL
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
}`,Xd=`#define PHONG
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
}`,qd=`#define PHONG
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
}`,Yd=`#define STANDARD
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
}`,Zd=`#define STANDARD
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
}`,Jd=`#define TOON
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
}`,$d=`#define TOON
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
}`,Kd=`uniform float size;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,jd=`#include <common>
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
}`,t2=`uniform vec3 color;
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
}`,e2=`uniform float rotation;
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
}`,n2=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:wu,alphamap_pars_fragment:Au,alphatest_fragment:Ru,alphatest_pars_fragment:Cu,aomap_fragment:Iu,aomap_pars_fragment:Pu,batching_pars_vertex:Du,batching_vertex:Lu,begin_vertex:Uu,beginnormal_vertex:Nu,bsdfs:Fu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:zu,clipping_planes_pars_fragment:ku,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Vu,color_fragment:Gu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:qu,common:Yu,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Ju,displacementmap_pars_vertex:$u,displacementmap_vertex:Ku,emissivemap_fragment:Qu,emissivemap_pars_fragment:ju,colorspace_fragment:t1,colorspace_pars_fragment:e1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:s1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:g1,envmap_vertex:a1,fog_vertex:o1,fog_pars_vertex:l1,fog_fragment:c1,fog_pars_fragment:h1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:d1,lights_lambert_fragment:f1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:_1,lights_toon_pars_fragment:x1,lights_phong_fragment:v1,lights_phong_pars_fragment:y1,lights_physical_fragment:M1,lights_physical_pars_fragment:S1,lights_fragment_begin:b1,lights_fragment_maps:E1,lights_fragment_end:T1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:A1,logdepthbuf_pars_vertex:R1,logdepthbuf_vertex:C1,map_fragment:I1,map_pars_fragment:P1,map_particle_fragment:D1,map_particle_pars_fragment:L1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:N1,morphinstance_vertex:F1,morphcolor_vertex:O1,morphnormal_vertex:B1,morphtarget_pars_vertex:z1,morphtarget_vertex:k1,normal_fragment_begin:H1,normal_fragment_maps:V1,normal_pars_fragment:G1,normal_pars_vertex:W1,normal_vertex:X1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:Z1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:$1,opaque_fragment:K1,packing:Q1,premultiplied_alpha_fragment:j1,project_vertex:td,dithering_fragment:ed,dithering_pars_fragment:nd,roughnessmap_fragment:id,roughnessmap_pars_fragment:sd,shadowmap_pars_fragment:rd,shadowmap_pars_vertex:ad,shadowmap_vertex:od,shadowmask_pars_fragment:ld,skinbase_vertex:cd,skinning_pars_vertex:hd,skinning_vertex:ud,skinnormal_vertex:dd,specularmap_fragment:fd,specularmap_pars_fragment:pd,tonemapping_fragment:md,tonemapping_pars_fragment:gd,transmission_fragment:_d,transmission_pars_fragment:xd,uv_pars_fragment:vd,uv_pars_vertex:yd,uv_vertex:Md,worldpos_vertex:Sd,background_vert:bd,background_frag:Ed,backgroundCube_vert:Td,backgroundCube_frag:wd,cube_vert:Ad,cube_frag:Rd,depth_vert:Cd,depth_frag:Id,distanceRGBA_vert:Pd,distanceRGBA_frag:Dd,equirect_vert:Ld,equirect_frag:Ud,linedashed_vert:Nd,linedashed_frag:Fd,meshbasic_vert:Od,meshbasic_frag:Bd,meshlambert_vert:zd,meshlambert_frag:kd,meshmatcap_vert:Hd,meshmatcap_frag:Vd,meshnormal_vert:Gd,meshnormal_frag:Wd,meshphong_vert:Xd,meshphong_frag:qd,meshphysical_vert:Yd,meshphysical_frag:Zd,meshtoon_vert:Jd,meshtoon_frag:$d,points_vert:Kd,points_frag:Qd,shadow_vert:jd,shadow_frag:t2,sprite_vert:e2,sprite_frag:n2},wt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},y0={basic:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Oe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Oe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Oe([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Oe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Oe([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Oe([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Oe([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Oe([wt.lights,wt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};y0.physical={uniforms:Oe([y0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Ma={r:0,b:0,g:0},Mn=new l0,i2=new le;function s2(i,t,e,n,s,r,a){let o=new Qt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function y(b){let M=!1,A=_(b);A===null?p(o,l):A&&A.isColor&&(p(A,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){let A=_(M);A&&(A.isCubeTexture||A.mapping===us)?(h===void 0&&(h=new Pe(new Y0(1,1,1),new c0({name:"BackgroundCubeMaterial",uniforms:yn(y0.backgroundCube.uniforms),vertexShader:y0.backgroundCube.vertexShader,fragmentShader:y0.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,U,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mn.copy(M.backgroundRotation),Mn.x*=-1,Mn.y*=-1,Mn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Mn.y*=-1,Mn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i2.makeRotationFromEuler(Mn)),h.material.toneMapped=ae.getTransfer(A.colorSpace)!==fe,(u!==A||f!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Pe(new pn(2,2),new c0({name:"BackgroundMaterial",uniforms:yn(y0.background.uniforms),vertexShader:y0.background.vertexShader,fragmentShader:y0.background.fragmentShader,side:R0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ma,Lo(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:y,addToRenderList:m,dispose:w}}function r2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(g,D,H,V,W){let $=!1,Z=u(V,H,D);r!==Z&&(r=Z,c(r.object)),$=d(g,V,H,W),$&&_(g,V,H,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(g,D,H,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,D,H){let V=H.wireframe===!0,W=n[g.id];W===void 0&&(W={},n[g.id]=W);let $=W[D.id];$===void 0&&($={},W[D.id]=$);let Z=$[V];return Z===void 0&&(Z=f(l()),$[V]=Z),Z}function f(g){let D=[],H=[],V=[];for(let W=0;W<e;W++)D[W]=0,H[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:V,object:g,attributes:{},index:null}}function d(g,D,H,V){let W=r.attributes,$=D.attributes,Z=0,ct=H.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let Rt=W[Y],Pt=$[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&g.instanceMatrix&&(Pt=g.instanceMatrix),Y==="instanceColor"&&g.instanceColor&&(Pt=g.instanceColor)),Rt===void 0||Rt.attribute!==Pt||Pt&&Rt.data!==Pt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==V}function _(g,D,H,V){let W={},$=D.attributes,Z=0,ct=H.getAttributes();for(let Y in ct)if(ct[Y].location>=0){let Rt=$[Y];Rt===void 0&&(Y==="instanceMatrix"&&g.instanceMatrix&&(Rt=g.instanceMatrix),Y==="instanceColor"&&g.instanceColor&&(Rt=g.instanceColor));let Pt={};Pt.attribute=Rt,Rt&&Rt.data&&(Pt.data=Rt.data),W[Y]=Pt,Z++}r.attributes=W,r.attributesNum=Z,r.index=V}function y(){let g=r.newAttributes;for(let D=0,H=g.length;D<H;D++)g[D]=0}function m(g){p(g,0)}function p(g,D){let H=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;H[g]=1,V[g]===0&&(i.enableVertexAttribArray(g),V[g]=1),W[g]!==D&&(i.vertexAttribDivisor(g,D),W[g]=D)}function w(){let g=r.newAttributes,D=r.enabledAttributes;for(let H=0,V=D.length;H<V;H++)D[H]!==g[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function b(g,D,H,V,W,$,Z){Z===!0?i.vertexAttribIPointer(g,D,H,W,$):i.vertexAttribPointer(g,D,H,V,W,$)}function M(g,D,H,V){y();let W=V.attributes,$=H.getAttributes(),Z=D.defaultAttributeValues;for(let ct in $){let Y=$[ct];if(Y.location>=0){let vt=W[ct];if(vt===void 0&&(ct==="instanceMatrix"&&g.instanceMatrix&&(vt=g.instanceMatrix),ct==="instanceColor"&&g.instanceColor&&(vt=g.instanceColor)),vt!==void 0){let Rt=vt.normalized,Pt=vt.itemSize,Xt=t.get(vt);if(Xt===void 0)continue;let Zt=Xt.buffer,re=Xt.type,Jt=Xt.bytesPerElement,K=re===i.INT||re===i.UNSIGNED_INT||vt.gpuType===kr;if(vt.isInterleavedBufferAttribute){let lt=vt.data,Lt=lt.stride,Ht=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<Y.locationSize;Nt++)p(Y.location+Nt,lt.meshPerAttribute);g.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Nt=0;Nt<Y.locationSize;Nt++)m(Y.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Nt=0;Nt<Y.locationSize;Nt++)b(Y.location+Nt,Pt/Y.locationSize,re,Rt,Lt*Jt,(Ht+Pt/Y.locationSize*Nt)*Jt,K)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<Y.locationSize;lt++)p(Y.location+lt,vt.meshPerAttribute);g.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<Y.locationSize;lt++)m(Y.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let lt=0;lt<Y.locationSize;lt++)b(Y.location+lt,Pt/Y.locationSize,re,Rt,Pt*Jt,Pt/Y.locationSize*lt*Jt,K)}}else if(Z!==void 0){let Rt=Z[ct];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(Y.location,Rt);break;case 3:i.vertexAttrib3fv(Y.location,Rt);break;case 4:i.vertexAttrib4fv(Y.location,Rt);break;default:i.vertexAttrib1fv(Y.location,Rt)}}}}w()}function A(){B();for(let g in n){let D=n[g];for(let H in D){let V=D[H];for(let W in V)h(V[W].object),delete V[W];delete D[H]}delete n[g]}}function R(g){if(n[g.id]===void 0)return;let D=n[g.id];for(let H in D){let V=D[H];for(let W in V)h(V[W].object),delete V[W];delete D[H]}delete n[g.id]}function U(g){for(let D in n){let H=n[D];if(H[g.id]===void 0)continue;let V=H[g.id];for(let W in V)h(V[W].object),delete V[W];delete H[g.id]}}function B(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function a2(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let _=0;for(let y=0;y<u;y++)_+=h[y]*f[y];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function o2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==je&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let B=U===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==h0&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==u0&&!B)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:A,maxSamples:R}}function l2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new f0,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,b=w*4,M=p.clippingState||null;l.value=M,M=h(_,f,b,d);for(let A=0;A!==b;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,_){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=d+y*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,M=d;b!==y;++b,M+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function c2(i){let t=new WeakMap;function e(a,o){return o===Or?a.mapping=_n:o===Br&&(a.mapping=xn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Or||o===Br)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ui=4,wc=[.125,.215,.35,.446,.526,.582],En=20,Bo=new gn,Ac=new Qt,zo=null,ko=0,Ho=0,Vo=!1,bn=(1+Math.sqrt(5))/2,hi=1/bn,Rc=[new L(-bn,hi,0),new L(bn,hi,0),new L(-hi,0,bn),new L(hi,0,bn),new L(0,bn,-hi),new L(0,bn,hi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],h2=new L,Ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=h2}=r;zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,ko,Ho),this._renderer.xr.enabled=Vo,t.scissorTest=!1,Sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_n||t.mapping===xn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:o0,minFilter:o0,generateMipmaps:!1,type:oi,format:je,colorSpace:un,depthBuffer:!1},s=Cc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u2(r)),this._blurMaterial=d2(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,s,r){let l=new De(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ac),u.toneMapping=F0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Ke({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new Pe(new Y0,y),p=!1,w=t.background;w?w.isColor&&(y.color.copy(w),t.background=null,p=!0):(y.color.copy(Ac),p=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let A=this._cubeSize;Sa(s,M*A,b>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=w}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===_n||t.mapping===xn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ic());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Bo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Rc[(s-r-1)%Rc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*En-1),y=r/_,m=isFinite(r)?1+Math.floor(h*y):En;m>En&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${En}`);let p=[],w=0;for(let U=0;U<En;++U){let B=U/y,S=Math.exp(-B*B/2);p.push(S),U===0?w+=S:U<m&&(w+=2*S)}for(let U=0;U<p.length;U++)p[U]=p[U]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-n;let M=this._sizeLods[s],A=3*M*(s>b-ui?s-b+ui:0),R=4*(this._cubeSize-M);Sa(e,A,R,3*M,2*M),l.setRenderTarget(e),l.render(u,Bo)}};function u2(i){let t=[],e=[],n=[],s=i,r=i-ui+1+wc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ui?l=wc[a-i+ui-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,y=3,m=2,p=1,w=new Float32Array(y*_*d),b=new Float32Array(m*_*d),M=new Float32Array(p*_*d);for(let R=0;R<d;R++){let U=R%3*2/3-1,B=R>2?0:-1,S=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];w.set(S,y*_*R),b.set(f,m*_*R);let g=[R,R,R,R,R,R];M.set(g,p*_*R)}let A=new Ie;A.setAttribute("position",new ke(w,y)),A.setAttribute("uv",new ke(b,m)),A.setAttribute("faceIndex",new ke(M,p)),t.push(A),s>ui&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cc(i,t,e){let n=new m0(i,t,e);return n.texture.mapping=us,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d2(i,t,e){let n=new Float32Array(En),s=new L(0,1,0);return new c0({name:"SphericalGaussianBlur",defines:{n:En,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:N0,depthTest:!1,depthWrite:!1})}function Ic(){return new c0({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:N0,depthTest:!1,depthWrite:!1})}function Pc(){return new c0({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:N0,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function f2(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Or||l===Br,h=l===_n||l===xn;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ea(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ea(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function p2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m2(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,_=u.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let b=0,M=w.length;b<M;b+=3){let A=w[b+0],R=w[b+1],U=w[b+2];f.push(A,R,R,U,U,A)}}else if(_!==void 0){let w=_.array;y=_.version;for(let b=0,M=w.length/3-1;b<M;b+=3){let A=b+0,R=b+1,U=b+2;f.push(A,R,R,U,U,A)}}else return;let m=new(Do(f)?ki:zi)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function g2(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*a,_),e.update(d,n,_))}function h(f,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,n,1)}function u(f,d,_,y){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,_);let p=0;for(let w=0;w<_;w++)p+=d[w]*y[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x2(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),y===!0&&(b=3);let M=o.attributes.position.count*b,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*A*4*u),U=new Fi(R,M,A,u);U.type=u0,U.needsUpdate=!0;let B=b*4;for(let g=0;g<u;g++){let D=m[g],H=p[g],V=w[g],W=M*A*4*g;for(let $=0;$<D.count;$++){let Z=$*B;d===!0&&(s.fromBufferAttribute(D,$),R[W+Z+0]=s.x,R[W+Z+1]=s.y,R[W+Z+2]=s.z,R[W+Z+3]=0),_===!0&&(s.fromBufferAttribute(H,$),R[W+Z+4]=s.x,R[W+Z+5]=s.y,R[W+Z+6]=s.z,R[W+Z+7]=0),y===!0&&(s.fromBufferAttribute(V,$),R[W+Z+8]=s.x,R[W+Z+9]=s.y,R[W+Z+10]=s.z,R[W+Z+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new _t(M,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function v2(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var $c=new He,Dc=new Yi(1,1),Kc=new Fi,Qc=new nr,jc=new Vi,Lc=[],Uc=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function fi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lc[s];if(r===void 0&&(r=new Float32Array(s),Lc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function E2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Ae(e,n)}}function T2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Ae(e,n)}}function w2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Nc.set(n),i.uniformMatrix4fv(this.addr,!1,Nc),Ae(e,n)}}function A2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function C2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function I2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function P2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function L2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function U2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function N2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dc.compareFunction=Co,r=Dc):r=$c,e.setTexture2D(t||r,s)}function F2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qc,s)}function O2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jc,s)}function B2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kc,s)}function z2(i){switch(i){case 5126:return y2;case 35664:return M2;case 35665:return S2;case 35666:return b2;case 35674:return E2;case 35675:return T2;case 35676:return w2;case 5124:case 35670:return A2;case 35667:case 35671:return R2;case 35668:case 35672:return C2;case 35669:case 35673:return I2;case 5125:return P2;case 36294:return D2;case 36295:return L2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return F2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return B2}}function k2(i,t){i.uniform1fv(this.addr,t)}function H2(i,t){let e=fi(t,this.size,2);i.uniform2fv(this.addr,e)}function V2(i,t){let e=fi(t,this.size,3);i.uniform3fv(this.addr,e)}function G2(i,t){let e=fi(t,this.size,4);i.uniform4fv(this.addr,e)}function W2(i,t){let e=fi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X2(i,t){let e=fi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q2(i,t){let e=fi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y2(i,t){i.uniform1iv(this.addr,t)}function Z2(i,t){i.uniform2iv(this.addr,t)}function J2(i,t){i.uniform3iv(this.addr,t)}function $2(i,t){i.uniform4iv(this.addr,t)}function K2(i,t){i.uniform1uiv(this.addr,t)}function Q2(i,t){i.uniform2uiv(this.addr,t)}function j2(i,t){i.uniform3uiv(this.addr,t)}function tf(i,t){i.uniform4uiv(this.addr,t)}function ef(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$c,r[a])}function nf(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qc,r[a])}function sf(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jc,r[a])}function rf(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kc,r[a])}function af(i){switch(i){case 5126:return k2;case 35664:return H2;case 35665:return V2;case 35666:return G2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return Z2;case 35668:case 35672:return J2;case 35669:case 35673:return $2;case 5125:return K2;case 36294:return Q2;case 36295:return j2;case 36296:return tf;case 35678:case 36198:case 36298:case 36306:case 35682:return ef;case 35679:case 36299:case 36307:return nf;case 35680:case 36300:case 36308:case 36293:return sf;case 36289:case 36303:case 36311:case 36292:return rf}}var Wo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z2(e.type)}},Xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=af(e.type)}},qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Bc(i,t){i.seq.push(t),i.map[t.id]=t}function of(i,t,e){let n=i.name,s=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),a=Go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bc(e,c===void 0?new Wo(o,i,t):new Xo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qo(o),Bc(e,u)),e=u}}}var di=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);of(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lf=37297,cf=0;function hf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kc=new te;function uf(i){ae._getMatrix(kc,ae.workingColorSpace,i);let t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Li:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+hf(i.getShaderSource(t),o)}else return r}function df(i,t){let e=uf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ff(i,t){let e;switch(t){case jl:e="Linear";break;case tc:e="Reinhard";break;case ec:e="Cineon";break;case Fr:e="ACESFilmic";break;case ic:e="AgX";break;case sc:e="Neutral";break;case nc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ba=new L;function pf(){ae.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function gf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _f(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _s(i){return i!==""}function Vc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(xf,yf)}var vf=new Map;function yf(i,t){let e=ne[t];if(e===void 0){let n=vf.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}var Mf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(Mf,Sf)}function Sf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===go?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rr?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===v0&&(t="SHADOWMAP_TYPE_VSM"),t}function Ef(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _n:case xn:t="ENVMAP_TYPE_CUBE";break;case us:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xn:t="ENVMAP_MODE_REFRACTION";break}return t}function wf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case Kl:t="ENVMAP_BLENDING_MIX";break;case Ql:t="ENVMAP_BLENDING_ADD";break}return t}function Af(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rf(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bf(e),c=Ef(e),h=Tf(e),u=wf(e),f=Af(e),d=mf(e),_=gf(r),y=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==F0?"#define TONE_MAPPING":"",e.toneMapping!==F0?ne.tonemapping_pars_fragment:"",e.toneMapping!==F0?ff("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,df("linearToOutputTexel",e.outputColorSpace),pf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),a=Yo(a),a=Vc(a,e),a=Gc(a,e),o=Yo(o),o=Vc(o,e),o=Gc(o,e),a=Wc(a),o=Wc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+a,M=w+p+o,A=zc(s,s.VERTEX_SHADER,b),R=zc(s,s.FRAGMENT_SHADER,M);s.attachShader(y,A),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(R)||"",$=H.trim(),Z=V.trim(),ct=W.trim(),Y=!0,vt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,A,R);else{let Rt=Hc(s,A,"vertex"),Pt=Hc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+Rt+`
`+Pt)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Z===""||ct==="")&&(vt=!1);vt&&(D.diagnostics={runnable:Y,programLog:$,vertexShader:{log:Z,prefix:m},fragmentShader:{log:ct,prefix:p}})}s.deleteShader(A),s.deleteShader(R),B=new di(s,y),S=_f(s,y)}let B;this.getUniforms=function(){return B===void 0&&U(this),B};let S;this.getAttributes=function(){return S===void 0&&U(this),S};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(y,lf)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cf++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=R,this}var Cf=0,Zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jo(t),e.set(t,n)),n}},Jo=class{constructor(t){this.id=Cf++,this.code=t,this.usedTimes=0}};function If(i,t,e,n,s,r,a){let o=new Bi,l=new Zo,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,g,D,H,V){let W=H.fog,$=V.geometry,Z=S.isMeshStandardMaterial?H.environment:null,ct=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),Y=ct&&ct.mapping===us?ct.image.height:null,vt=_[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pt=Rt!==void 0?Rt.length:0,Xt=0;$.morphAttributes.position!==void 0&&(Xt=1),$.morphAttributes.normal!==void 0&&(Xt=2),$.morphAttributes.color!==void 0&&(Xt=3);let Zt,re,Jt,K;if(vt){let se=y0[vt];Zt=se.vertexShader,re=se.fragmentShader}else Zt=S.vertexShader,re=S.fragmentShader,l.update(S),Jt=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);let lt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ht=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,Wt=!!S.map,oe=!!S.matcap,P=!!ct,ot=!!S.aoMap,it=!!S.lightMap,nt=!!S.bumpMap,tt=!!S.normalMap,yt=!!S.displacementMap,dt=!!S.emissiveMap,Mt=!!S.metalnessMap,qt=!!S.roughnessMap,Yt=S.anisotropy>0,T=S.clearcoat>0,v=S.dispersion>0,k=S.iridescence>0,q=S.sheen>0,at=S.transmission>0,J=Yt&&!!S.anisotropyMap,zt=T&&!!S.clearcoatMap,gt=T&&!!S.clearcoatNormalMap,Bt=T&&!!S.clearcoatRoughnessMap,Ft=k&&!!S.iridescenceMap,ft=k&&!!S.iridescenceThicknessMap,At=q&&!!S.sheenColorMap,Gt=q&&!!S.sheenRoughnessMap,kt=!!S.specularMap,Et=!!S.specularColorMap,$t=!!S.specularIntensityMap,F=at&&!!S.transmissionMap,mt=at&&!!S.thicknessMap,St=!!S.gradientMap,Dt=!!S.alphaMap,pt=S.alphaTest>0,et=!!S.alphaHash,It=!!S.extensions,Vt=F0;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let ce={shaderID:vt,shaderType:S.type,shaderName:S.name,vertexShader:Zt,fragmentShader:re,defines:S.defines,customVertexShaderID:Jt,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&V.instanceColor!==null,instancingMorph:Ht&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:un,alphaToCoverage:!!S.alphaToCoverage,map:Wt,matcap:oe,envMap:P,envMapMode:P&&ct.mapping,envMapCubeUVHeight:Y,aoMap:ot,lightMap:it,bumpMap:nt,normalMap:tt,displacementMap:f&&yt,emissiveMap:dt,normalMapObjectSpace:tt&&S.normalMapType===lc,normalMapTangentSpace:tt&&S.normalMapType===Ro,metalnessMap:Mt,roughnessMap:qt,anisotropy:Yt,anisotropyMap:J,clearcoat:T,clearcoatMap:zt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Bt,dispersion:v,iridescence:k,iridescenceMap:Ft,iridescenceThicknessMap:ft,sheen:q,sheenColorMap:At,sheenRoughnessMap:Gt,specularMap:kt,specularColorMap:Et,specularIntensityMap:$t,transmission:at,transmissionMap:F,thicknessMap:mt,gradientMap:St,opaque:S.transparent===!1&&S.blending===cn&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:pt,alphaHash:et,combine:S.combine,mapUv:Wt&&y(S.map.channel),aoMapUv:ot&&y(S.aoMap.channel),lightMapUv:it&&y(S.lightMap.channel),bumpMapUv:nt&&y(S.bumpMap.channel),normalMapUv:tt&&y(S.normalMap.channel),displacementMapUv:yt&&y(S.displacementMap.channel),emissiveMapUv:dt&&y(S.emissiveMap.channel),metalnessMapUv:Mt&&y(S.metalnessMap.channel),roughnessMapUv:qt&&y(S.roughnessMap.channel),anisotropyMapUv:J&&y(S.anisotropyMap.channel),clearcoatMapUv:zt&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:gt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&y(S.sheenRoughnessMap.channel),specularMapUv:kt&&y(S.specularMap.channel),specularColorMapUv:Et&&y(S.specularColorMap.channel),specularIntensityMapUv:$t&&y(S.specularIntensityMap.channel),transmissionMapUv:F&&y(S.transmissionMap.channel),thicknessMapUv:mt&&y(S.thicknessMap.channel),alphaMapUv:Dt&&y(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(tt||Yt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!$.attributes.uv&&(Wt||Dt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Lt,skinning:V.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Xt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:dt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Qe,flipSided:S.side===Ve,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function p(S){let g=[];if(S.shaderID?g.push(S.shaderID):(g.push(S.customVertexShaderID),g.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)g.push(D),g.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(w(g,S),b(g,S),g.push(i.outputColorSpace)),g.push(S.customProgramCacheKey),g.join()}function w(S,g){S.push(g.precision),S.push(g.outputColorSpace),S.push(g.envMapMode),S.push(g.envMapCubeUVHeight),S.push(g.mapUv),S.push(g.alphaMapUv),S.push(g.lightMapUv),S.push(g.aoMapUv),S.push(g.bumpMapUv),S.push(g.normalMapUv),S.push(g.displacementMapUv),S.push(g.emissiveMapUv),S.push(g.metalnessMapUv),S.push(g.roughnessMapUv),S.push(g.anisotropyMapUv),S.push(g.clearcoatMapUv),S.push(g.clearcoatNormalMapUv),S.push(g.clearcoatRoughnessMapUv),S.push(g.iridescenceMapUv),S.push(g.iridescenceThicknessMapUv),S.push(g.sheenColorMapUv),S.push(g.sheenRoughnessMapUv),S.push(g.specularMapUv),S.push(g.specularColorMapUv),S.push(g.specularIntensityMapUv),S.push(g.transmissionMapUv),S.push(g.thicknessMapUv),S.push(g.combine),S.push(g.fogExp2),S.push(g.sizeAttenuation),S.push(g.morphTargetsCount),S.push(g.morphAttributeCount),S.push(g.numDirLights),S.push(g.numPointLights),S.push(g.numSpotLights),S.push(g.numSpotLightMaps),S.push(g.numHemiLights),S.push(g.numRectAreaLights),S.push(g.numDirLightShadows),S.push(g.numPointLightShadows),S.push(g.numSpotLightShadows),S.push(g.numSpotLightShadowsWithMaps),S.push(g.numLightProbes),S.push(g.shadowMapType),S.push(g.toneMapping),S.push(g.numClippingPlanes),S.push(g.numClipIntersection),S.push(g.depthPacking)}function b(S,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),g.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let g=_[S.type],D;if(g){let H=y0[g];D=vc.clone(H.uniforms)}else D=S.uniforms;return D}function A(S,g){let D;for(let H=0,V=h.length;H<V;H++){let W=h[H];if(W.cacheKey===g){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Rf(i,g,S,r),h.push(D)),D}function R(S){if(--S.usedTimes===0){let g=h.indexOf(S);h[g]=h[h.length-1],h.pop(),S.destroy()}}function U(S){l.remove(S)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:A,releaseProgram:R,releaseShaderCache:U,programs:h,dispose:B}}function Pf(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,_,y,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:_,renderOrder:u.renderOrder,z:y,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function o(u,f,d,_,y,m){let p=a(u,f,d,_,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,_,y,m){let p=a(u,f,d,_,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Df),n.length>1&&n.sort(f||qc),s.length>1&&s.sort(f||qc)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Lf(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yc,i.set(n,[a])):s>=r.length?(a=new Yc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Uf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Qt};break;case"SpotLight":e={position:new L,direction:new L,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Nf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ff=0;function Of(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bf(i){let t=new Uf,e=Nf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new le,a=new le;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,_=0,y=0,m=0,p=0,w=0,b=0,M=0,A=0,R=0,U=0;c.sort(Of);for(let S=0,g=c.length;S<g;S++){let D=c[S],H=D.color,V=D.intensity,W=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*V,u+=H.g*V,f+=H.b*V;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],V);U++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ct=D.shadow,Y=e.get(D);Y.shadowIntensity=ct.intensity,Y.shadowBias=ct.bias,Y.shadowNormalBias=ct.normalBias,Y.shadowRadius=ct.radius,Y.shadowMapSize=ct.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=D.shadow.matrix,w++}n.directional[d]=Z,d++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(H).multiplyScalar(V),Z.distance=W,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[y]=Z;let ct=D.shadow;if(D.map&&(n.spotLightMap[A]=D.map,A++,ct.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=ct.matrix,D.castShadow){let Y=e.get(D);Y.shadowIntensity=ct.intensity,Y.shadowBias=ct.bias,Y.shadowNormalBias=ct.normalBias,Y.shadowRadius=ct.radius,Y.shadowMapSize=ct.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=$,M++}y++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(H).multiplyScalar(V),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=Z,m++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let ct=D.shadow,Y=e.get(D);Y.shadowIntensity=ct.intensity,Y.shadowBias=ct.bias,Y.shadowNormalBias=ct.normalBias,Y.shadowRadius=ct.radius,Y.shadowMapSize=ct.mapSize,Y.shadowCameraNear=ct.camera.near,Y.shadowCameraFar=ct.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=D.shadow.matrix,b++}n.point[_]=Z,_++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(V),Z.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[p]=Z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let B=n.hash;(B.directionalLength!==d||B.pointLength!==_||B.spotLength!==y||B.rectAreaLength!==m||B.hemiLength!==p||B.numDirectionalShadows!==w||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==A||B.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+A-R,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=U,B.directionalLength=d,B.pointLength=_,B.spotLength=y,B.rectAreaLength=m,B.hemiLength=p,B.numDirectionalShadows=w,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=A,B.numLightProbes=U,n.version=Ff++)}function l(c,h){let u=0,f=0,d=0,_=0,y=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:n}}function Zc(i){let t=new Bf(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function zf(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zc(i),t.set(s,[o])):r>=a.length?(o=new Zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hf=`uniform sampler2D shadow_pass;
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
}`;function Vf(i,t,e){let n=new $n,s=new _t,r=new _t,a=new de,o=new mr({depthPacking:oc}),l=new gr,c={},h=e.maxTextureSize,u={[R0]:Ve,[Ve]:R0,[Qe]:Qe},f=new c0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:kf,fragmentShader:Hf}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Ie;_.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let p=this.type;this.render=function(R,U,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),g=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(N0),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=p!==v0&&this.type===v0,W=p===v0&&this.type!==v0;for(let $=0,Z=R.length;$<Z;$++){let ct=R[$],Y=ct.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let vt=Y.getFrameExtents();if(s.multiply(vt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||W===!0){let Pt=this.type!==v0?{minFilter:Le,magFilter:Le}:{};Y.map!==null&&Y.map.dispose(),Y.map=new m0(s.x,s.y,Pt),Y.map.texture.name=ct.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Rt=Y.getViewportCount();for(let Pt=0;Pt<Rt;Pt++){let Xt=Y.getViewport(Pt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),H.viewport(a),Y.updateMatrices(ct,Pt),n=Y.getFrustum(),M(U,B,Y.camera,ct,this.type)}Y.isPointLightShadow!==!0&&this.type===v0&&w(Y,B),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,g,D)};function w(R,U){let B=t.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new m0(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(U,null,B,f,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(U,null,B,d,y,null)}function b(R,U,B,S){let g=null,D=B.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)g=D;else if(g=B.isPointLight===!0?l:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let H=g.uuid,V=U.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let $=W[V];$===void 0&&($=g.clone(),W[V]=$,U.addEventListener("dispose",A)),g=$}if(g.visible=U.visible,g.wireframe=U.wireframe,S===v0?g.side=U.shadowSide!==null?U.shadowSide:U.side:g.side=U.shadowSide!==null?U.shadowSide:u[U.side],g.alphaMap=U.alphaMap,g.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,g.map=U.map,g.clipShadows=U.clipShadows,g.clippingPlanes=U.clippingPlanes,g.clipIntersection=U.clipIntersection,g.displacementMap=U.displacementMap,g.displacementScale=U.displacementScale,g.displacementBias=U.displacementBias,g.wireframeLinewidth=U.wireframeLinewidth,g.linewidth=U.linewidth,B.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let H=i.properties.get(g);H.light=B}return g}function M(R,U,B,S,g){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&g===v0)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,R.matrixWorld);let V=t.update(R),W=R.material;if(Array.isArray(W)){let $=V.groups;for(let Z=0,ct=$.length;Z<ct;Z++){let Y=$[Z],vt=W[Y.materialIndex];if(vt&&vt.visible){let Rt=b(R,vt,S,g);R.onBeforeShadow(i,R,U,B,V,Rt,Y),i.renderBufferDirect(B,null,V,Rt,R,Y),R.onAfterShadow(i,R,U,B,V,Rt,Y)}}}else if(W.visible){let $=b(R,W,S,g);R.onBeforeShadow(i,R,U,B,V,$,null),i.renderBufferDirect(B,null,V,$,R,null),R.onAfterShadow(i,R,U,B,V,$,null)}}let H=R.children;for(let V=0,W=H.length;V<W;V++)M(H[V],U,B,S,g)}function A(R){R.target.removeEventListener("dispose",A);for(let B in c){let S=c[B],g=R.target.uuid;g in S&&(S[g].dispose(),delete S[g])}}}var Gf={[Cr]:Ir,[Pr]:Ur,[Dr]:Nr,[hn]:Lr,[Ir]:Cr,[Ur]:Pr,[Nr]:Dr,[Lr]:hn};function Wf(i,t){function e(){let F=!1,mt=new de,St=null,Dt=new de(0,0,0,0);return{setMask:function(pt){St!==pt&&!F&&(i.colorMask(pt,pt,pt,pt),St=pt)},setLocked:function(pt){F=pt},setClear:function(pt,et,It,Vt,ce){ce===!0&&(pt*=Vt,et*=Vt,It*=Vt),mt.set(pt,et,It,Vt),Dt.equals(mt)===!1&&(i.clearColor(pt,et,It,Vt),Dt.copy(mt))},reset:function(){F=!1,St=null,Dt.set(-1,0,0,0)}}}function n(){let F=!1,mt=!1,St=null,Dt=null,pt=null;return{setReversed:function(et){if(mt!==et){let It=t.get("EXT_clip_control");et?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),mt=et;let Vt=pt;pt=null,this.setClear(Vt)}},getReversed:function(){return mt},setTest:function(et){et?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(et){St!==et&&!F&&(i.depthMask(et),St=et)},setFunc:function(et){if(mt&&(et=Gf[et]),Dt!==et){switch(et){case Cr:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Pr:i.depthFunc(i.LESS);break;case hn:i.depthFunc(i.LEQUAL);break;case Dr:i.depthFunc(i.EQUAL);break;case Lr:i.depthFunc(i.GEQUAL);break;case Ur:i.depthFunc(i.GREATER);break;case Nr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=et}},setLocked:function(et){F=et},setClear:function(et){pt!==et&&(mt&&(et=1-et),i.clearDepth(et),pt=et)},reset:function(){F=!1,St=null,Dt=null,pt=null,mt=!1}}}function s(){let F=!1,mt=null,St=null,Dt=null,pt=null,et=null,It=null,Vt=null,ce=null;return{setTest:function(se){F||(se?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(se){mt!==se&&!F&&(i.stencilMask(se),mt=se)},setFunc:function(se,We,Be){(St!==se||Dt!==We||pt!==Be)&&(i.stencilFunc(se,We,Be),St=se,Dt=We,pt=Be)},setOp:function(se,We,Be){(et!==se||It!==We||Vt!==Be)&&(i.stencilOp(se,We,Be),et=se,It=We,Vt=Be)},setLocked:function(se){F=se},setClear:function(se){ce!==se&&(i.clearStencil(se),ce=se)},reset:function(){F=!1,mt=null,St=null,Dt=null,pt=null,et=null,It=null,Vt=null,ce=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],_=null,y=!1,m=null,p=null,w=null,b=null,M=null,A=null,R=null,U=new Qt(0,0,0),B=0,S=!1,g=null,D=null,H=null,V=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ct=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=ct>=1):Y.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=ct>=2);let vt=null,Rt={},Pt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),Zt=new de().fromArray(Pt),re=new de().fromArray(Xt);function Jt(F,mt,St,Dt){let pt=new Uint8Array(4),et=i.createTexture();i.bindTexture(F,et),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<St;It++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(mt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return et}let K={};K[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(hn),nt(!1),tt(mo),lt(i.CULL_FACE),ot(N0);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Lt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ht(F,mt){return u[F]!==mt?(i.bindFramebuffer(F,mt),u[F]=mt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Nt(F,mt){let St=d,Dt=!1;if(F){St=f.get(mt),St===void 0&&(St=[],f.set(mt,St));let pt=F.textures;if(St.length!==pt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let et=0,It=pt.length;et<It;et++)St[et]=i.COLOR_ATTACHMENT0+et;St.length=pt.length,Dt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(St)}function Wt(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let oe={[q0]:i.FUNC_ADD,[Ul]:i.FUNC_SUBTRACT,[Nl]:i.FUNC_REVERSE_SUBTRACT};oe[Fl]=i.MIN,oe[Ol]=i.MAX;let P={[Bl]:i.ZERO,[zl]:i.ONE,[kl]:i.SRC_COLOR,[Zs]:i.SRC_ALPHA,[ql]:i.SRC_ALPHA_SATURATE,[Wl]:i.DST_COLOR,[Vl]:i.DST_ALPHA,[Hl]:i.ONE_MINUS_SRC_COLOR,[Js]:i.ONE_MINUS_SRC_ALPHA,[Xl]:i.ONE_MINUS_DST_COLOR,[Gl]:i.ONE_MINUS_DST_ALPHA,[Yl]:i.CONSTANT_COLOR,[Zl]:i.ONE_MINUS_CONSTANT_COLOR,[Jl]:i.CONSTANT_ALPHA,[$l]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(F,mt,St,Dt,pt,et,It,Vt,ce,se){if(F===N0){y===!0&&(Lt(i.BLEND),y=!1);return}if(y===!1&&(lt(i.BLEND),y=!0),F!==Ll){if(F!==m||se!==S){if((p!==q0||M!==q0)&&(i.blendEquation(i.FUNC_ADD),p=q0,M=q0),se)switch(F){case cn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _o:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,b=null,A=null,R=null,U.set(0,0,0),B=0,m=F,S=se}return}pt=pt||mt,et=et||St,It=It||Dt,(mt!==p||pt!==M)&&(i.blendEquationSeparate(oe[mt],oe[pt]),p=mt,M=pt),(St!==w||Dt!==b||et!==A||It!==R)&&(i.blendFuncSeparate(P[St],P[Dt],P[et],P[It]),w=St,b=Dt,A=et,R=It),(Vt.equals(U)===!1||ce!==B)&&(i.blendColor(Vt.r,Vt.g,Vt.b,ce),U.copy(Vt),B=ce),m=F,S=!1}function it(F,mt){F.side===Qe?Lt(i.CULL_FACE):lt(i.CULL_FACE);let St=F.side===Ve;mt&&(St=!St),nt(St),F.blending===cn&&F.transparent===!1?ot(N0):ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Dt=F.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(F){g!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),g=F)}function tt(F){F!==Pl?(lt(i.CULL_FACE),F!==D&&(F===mo?i.cullFace(i.BACK):F===Dl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),D=F}function yt(F){F!==H&&(Z&&i.lineWidth(F),H=F)}function dt(F,mt,St){F?(lt(i.POLYGON_OFFSET_FILL),(V!==mt||W!==St)&&(i.polygonOffset(mt,St),V=mt,W=St)):Lt(i.POLYGON_OFFSET_FILL)}function Mt(F){F?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function qt(F){F===void 0&&(F=i.TEXTURE0+$-1),vt!==F&&(i.activeTexture(F),vt=F)}function Yt(F,mt,St){St===void 0&&(vt===null?St=i.TEXTURE0+$-1:St=vt);let Dt=Rt[St];Dt===void 0&&(Dt={type:void 0,texture:void 0},Rt[St]=Dt),(Dt.type!==F||Dt.texture!==mt)&&(vt!==St&&(i.activeTexture(St),vt=St),i.bindTexture(F,mt||K[F]),Dt.type=F,Dt.texture=mt)}function T(){let F=Rt[vt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(F){Zt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Zt.copy(F))}function Gt(F){re.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),re.copy(F))}function kt(F,mt){let St=c.get(mt);St===void 0&&(St=new WeakMap,c.set(mt,St));let Dt=St.get(F);Dt===void 0&&(Dt=i.getUniformBlockIndex(mt,F.name),St.set(F,Dt))}function Et(F,mt){let Dt=c.get(mt).get(F);l.get(mt)!==Dt&&(i.uniformBlockBinding(mt,Dt,F.__bindingPointIndex),l.set(mt,Dt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},vt=null,Rt={},u={},f=new WeakMap,d=[],_=null,y=!1,m=null,p=null,w=null,b=null,M=null,A=null,R=null,U=new Qt(0,0,0),B=0,S=!1,g=null,D=null,H=null,V=null,W=null,Zt.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:Ht,drawBuffers:Nt,useProgram:Wt,setBlending:ot,setMaterial:it,setFlipSided:nt,setCullFace:tt,setLineWidth:yt,setPolygonOffset:dt,setScissorTest:Mt,activeTexture:qt,bindTexture:Yt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:Ft,texImage3D:ft,updateUBOMapping:kt,uniformBlockBinding:Et,texStorage2D:gt,texStorage3D:Bt,texSubImage2D:q,texSubImage3D:at,compressedTexSubImage2D:J,compressedTexSubImage3D:zt,scissor:At,viewport:Gt,reset:$t}}function Xf(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(T,v){return d?new OffscreenCanvas(T,v):Ni("canvas")}function y(T,v,k){let q=1,at=Yt(T);if((at.width>k||at.height>k)&&(q=k/Math.max(at.width,at.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(q*at.width),zt=Math.floor(q*at.height);u===void 0&&(u=_(J,zt));let gt=v?_(J,zt):u;return gt.width=J,gt.height=zt,gt.getContext("2d").drawImage(T,0,0,J,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+J+"x"+zt+")."),gt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,k,q,at=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=v;if(v===i.RED&&(k===i.FLOAT&&(J=i.R32F),k===i.HALF_FLOAT&&(J=i.R16F),k===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.R8UI),k===i.UNSIGNED_SHORT&&(J=i.R16UI),k===i.UNSIGNED_INT&&(J=i.R32UI),k===i.BYTE&&(J=i.R8I),k===i.SHORT&&(J=i.R16I),k===i.INT&&(J=i.R32I)),v===i.RG&&(k===i.FLOAT&&(J=i.RG32F),k===i.HALF_FLOAT&&(J=i.RG16F),k===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RG8UI),k===i.UNSIGNED_SHORT&&(J=i.RG16UI),k===i.UNSIGNED_INT&&(J=i.RG32UI),k===i.BYTE&&(J=i.RG8I),k===i.SHORT&&(J=i.RG16I),k===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGB8UI),k===i.UNSIGNED_SHORT&&(J=i.RGB16UI),k===i.UNSIGNED_INT&&(J=i.RGB32UI),k===i.BYTE&&(J=i.RGB8I),k===i.SHORT&&(J=i.RGB16I),k===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),k===i.UNSIGNED_INT&&(J=i.RGBA32UI),k===i.BYTE&&(J=i.RGBA8I),k===i.SHORT&&(J=i.RGBA16I),k===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let zt=at?Li:ae.getTransfer(q);k===i.FLOAT&&(J=i.RGBA32F),k===i.HALF_FLOAT&&(J=i.RGBA16F),k===i.UNSIGNED_BYTE&&(J=zt===fe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function M(T,v){let k;return T?v===null||v===Q0||v===li?k=i.DEPTH24_STENCIL8:v===u0?k=i.DEPTH32F_STENCIL8:v===ai&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Q0||v===li?k=i.DEPTH_COMPONENT24:v===u0?k=i.DEPTH_COMPONENT32F:v===ai&&(k=i.DEPTH_COMPONENT16),k}function A(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Le&&T.minFilter!==o0?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function R(T){let v=T.target;v.removeEventListener("dispose",R),B(v),v.isVideoTexture&&h.delete(v)}function U(T){let v=T.target;v.removeEventListener("dispose",U),g(v)}function B(T){let v=n.get(T);if(v.__webglInit===void 0)return;let k=T.source,q=f.get(k);if(q){let at=q[v.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(T),Object.keys(q).length===0&&f.delete(k)}n.remove(T)}function S(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let k=T.source,q=f.get(k);delete q[v.__cacheKey],a.memory.textures--}function g(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let at=0;at<v.__webglFramebuffer[q].length;at++)i.deleteFramebuffer(v.__webglFramebuffer[q][at]);else i.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)i.deleteFramebuffer(v.__webglFramebuffer[q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=T.textures;for(let q=0,at=k.length;q<at;q++){let J=n.get(k[q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(T)}let D=0;function H(){D=0}function V(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function W(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function $(T,v){let k=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,T,v);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function Z(T,v){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function ct(T,v){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){K(k,T,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function Y(T,v){let k=n.get(T);if(T.version>0&&k.__version!==T.version){lt(k,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let vt={[$s]:i.REPEAT,[X0]:i.CLAMP_TO_EDGE,[Ks]:i.MIRRORED_REPEAT},Rt={[Le]:i.NEAREST,[rc]:i.NEAREST_MIPMAP_NEAREST,[ds]:i.NEAREST_MIPMAP_LINEAR,[o0]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[K0]:i.LINEAR_MIPMAP_LINEAR},Pt={[cc]:i.NEVER,[mc]:i.ALWAYS,[hc]:i.LESS,[Co]:i.LEQUAL,[uc]:i.EQUAL,[pc]:i.GEQUAL,[dc]:i.GREATER,[fc]:i.NOTEQUAL};function Xt(T,v){if(v.type===u0&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===o0||v.magFilter===zr||v.magFilter===ds||v.magFilter===K0||v.minFilter===o0||v.minFilter===zr||v.minFilter===ds||v.minFilter===K0)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,vt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,vt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,vt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Rt[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Rt[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Le||v.minFilter!==ds&&v.minFilter!==K0||v.type===u0&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Zt(T,v){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",R));let q=v.source,at=f.get(q);at===void 0&&(at={},f.set(q,at));let J=W(v);if(J!==T.__cacheKey){at[J]===void 0&&(at[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),at[J].usedTimes++;let zt=at[T.__cacheKey];zt!==void 0&&(at[T.__cacheKey].usedTimes--,zt.usedTimes===0&&S(v)),T.__cacheKey=J,T.__webglTexture=at[J].texture}return k}function re(T,v,k){return Math.floor(Math.floor(T/k)/v)}function Jt(T,v,k,q){let J=T.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,q,v.data);else{J.sort((ft,At)=>ft.start-At.start);let zt=0;for(let ft=1;ft<J.length;ft++){let At=J[zt],Gt=J[ft],kt=At.start+At.count,Et=re(Gt.start,v.width,4),$t=re(At.start,v.width,4);Gt.start<=kt+1&&Et===$t&&re(Gt.start+Gt.count-1,v.width,4)===Et?At.count=Math.max(At.count,Gt.start+Gt.count-At.start):(++zt,J[zt]=Gt)}J.length=zt+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Bt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ft=0,At=J.length;ft<At;ft++){let Gt=J[ft],kt=Math.floor(Gt.start/4),Et=Math.ceil(Gt.count/4),$t=kt%v.width,F=Math.floor(kt/v.width),mt=Et,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,$t,F,mt,St,k,q,v.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function K(T,v,k){let q=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=i.TEXTURE_3D);let at=Zt(T,v),J=v.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+k);let zt=n.get(J);if(J.version!==zt.__version||at===!0){e.activeTexture(i.TEXTURE0+k);let gt=ae.getPrimaries(ae.workingColorSpace),Bt=v.colorSpace===O0?null:ae.getPrimaries(v.colorSpace),Ft=v.colorSpace===O0||gt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ft=y(v.image,!1,s.maxTextureSize);ft=qt(v,ft);let At=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),kt=b(v.internalFormat,At,Gt,v.colorSpace,v.isVideoTexture);Xt(q,v);let Et,$t=v.mipmaps,F=v.isVideoTexture!==!0,mt=zt.__version===void 0||at===!0,St=J.dataReady,Dt=A(v,ft);if(v.isDepthTexture)kt=M(v.format===ci,v.type),mt&&(F?e.texStorage2D(i.TEXTURE_2D,1,kt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,kt,ft.width,ft.height,0,At,Gt,null));else if(v.isDataTexture)if($t.length>0){F&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,kt,$t[0].width,$t[0].height);for(let pt=0,et=$t.length;pt<et;pt++)Et=$t[pt],F?St&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et.width,Et.height,At,Gt,Et.data):e.texImage2D(i.TEXTURE_2D,pt,kt,Et.width,Et.height,0,At,Gt,Et.data);v.generateMipmaps=!1}else F?(mt&&e.texStorage2D(i.TEXTURE_2D,Dt,kt,ft.width,ft.height),St&&Jt(v,ft,At,Gt)):e.texImage2D(i.TEXTURE_2D,0,kt,ft.width,ft.height,0,At,Gt,ft.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,kt,$t[0].width,$t[0].height,ft.depth);for(let pt=0,et=$t.length;pt<et;pt++)if(Et=$t[pt],v.format!==je)if(At!==null)if(F){if(St)if(v.layerUpdates.size>0){let It=Oo(Et.width,Et.height,v.format,v.type);for(let Vt of v.layerUpdates){let ce=Et.data.subarray(Vt*It/Et.data.BYTES_PER_ELEMENT,(Vt+1)*It/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Vt,Et.width,Et.height,1,At,ce)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Et.width,Et.height,ft.depth,At,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,kt,Et.width,Et.height,ft.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,Et.width,Et.height,ft.depth,At,Gt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,kt,Et.width,Et.height,ft.depth,0,At,Gt,Et.data)}else{F&&mt&&e.texStorage2D(i.TEXTURE_2D,Dt,kt,$t[0].width,$t[0].height);for(let pt=0,et=$t.length;pt<et;pt++)Et=$t[pt],v.format!==je?At!==null?F?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,Et.width,Et.height,At,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,kt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?St&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et.width,Et.height,At,Gt,Et.data):e.texImage2D(i.TEXTURE_2D,pt,kt,Et.width,Et.height,0,At,Gt,Et.data)}else if(v.isDataArrayTexture)if(F){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,kt,ft.width,ft.height,ft.depth),St)if(v.layerUpdates.size>0){let pt=Oo(ft.width,ft.height,v.format,v.type);for(let et of v.layerUpdates){let It=ft.data.subarray(et*pt/ft.data.BYTES_PER_ELEMENT,(et+1)*pt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ft.width,ft.height,1,At,Gt,It)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,Gt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ft.width,ft.height,ft.depth,0,At,Gt,ft.data);else if(v.isData3DTexture)F?(mt&&e.texStorage3D(i.TEXTURE_3D,Dt,kt,ft.width,ft.height,ft.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,Gt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ft.width,ft.height,ft.depth,0,At,Gt,ft.data);else if(v.isFramebufferTexture){if(mt)if(F)e.texStorage2D(i.TEXTURE_2D,Dt,kt,ft.width,ft.height);else{let pt=ft.width,et=ft.height;for(let It=0;It<Dt;It++)e.texImage2D(i.TEXTURE_2D,It,kt,pt,et,0,At,Gt,null),pt>>=1,et>>=1}}else if($t.length>0){if(F&&mt){let pt=Yt($t[0]);e.texStorage2D(i.TEXTURE_2D,Dt,kt,pt.width,pt.height)}for(let pt=0,et=$t.length;pt<et;pt++)Et=$t[pt],F?St&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,At,Gt,Et):e.texImage2D(i.TEXTURE_2D,pt,kt,At,Gt,Et);v.generateMipmaps=!1}else if(F){if(mt){let pt=Yt(ft);e.texStorage2D(i.TEXTURE_2D,Dt,kt,pt.width,pt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Gt,ft)}else e.texImage2D(i.TEXTURE_2D,0,kt,At,Gt,ft);m(v)&&p(q),zt.__version=J.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function lt(T,v,k){if(v.image.length!==6)return;let q=Zt(T,v),at=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let J=n.get(at);if(at.version!==J.__version||q===!0){e.activeTexture(i.TEXTURE0+k);let zt=ae.getPrimaries(ae.workingColorSpace),gt=v.colorSpace===O0?null:ae.getPrimaries(v.colorSpace),Bt=v.colorSpace===O0||zt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Ft=v.isCompressedTexture||v.image[0].isCompressedTexture,ft=v.image[0]&&v.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!Ft&&!ft?At[et]=y(v.image[et],!0,s.maxCubemapSize):At[et]=ft?v.image[et].image:v.image[et],At[et]=qt(v,At[et]);let Gt=At[0],kt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),$t=b(v.internalFormat,kt,Et,v.colorSpace),F=v.isVideoTexture!==!0,mt=J.__version===void 0||q===!0,St=at.dataReady,Dt=A(v,Gt);Xt(i.TEXTURE_CUBE_MAP,v);let pt;if(Ft){F&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,$t,Gt.width,Gt.height);for(let et=0;et<6;et++){pt=At[et].mipmaps;for(let It=0;It<pt.length;It++){let Vt=pt[It];v.format!==je?kt!==null?F?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,0,0,Vt.width,Vt.height,kt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,$t,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,0,0,Vt.width,Vt.height,kt,Et,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,$t,Vt.width,Vt.height,0,kt,Et,Vt.data)}}}else{if(pt=v.mipmaps,F&&mt){pt.length>0&&Dt++;let et=Yt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,$t,et.width,et.height)}for(let et=0;et<6;et++)if(ft){F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,kt,Et,At[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,At[et].width,At[et].height,0,kt,Et,At[et].data);for(let It=0;It<pt.length;It++){let ce=pt[It].image[et].image;F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,0,0,ce.width,ce.height,kt,Et,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,$t,ce.width,ce.height,0,kt,Et,ce.data)}}else{F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,kt,Et,At[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,kt,Et,At[et]);for(let It=0;It<pt.length;It++){let Vt=pt[It];F?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,0,0,kt,Et,Vt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,$t,kt,Et,Vt.image[et])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),J.__version=at.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Lt(T,v,k,q,at,J){let zt=r.convert(k.format,k.colorSpace),gt=r.convert(k.type),Bt=b(k.internalFormat,zt,gt,k.colorSpace),Ft=n.get(v),ft=n.get(k);if(ft.__renderTarget=v,!Ft.__hasExternalTextures){let At=Math.max(1,v.width>>J),Gt=Math.max(1,v.height>>J);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,J,Bt,At,Gt,v.depth,0,zt,gt,null):e.texImage2D(at,J,Bt,At,Gt,0,zt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),dt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,at,ft.__webglTexture,0,yt(v)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,at,ft.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(T,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let q=v.depthTexture,at=q&&q.isDepthTexture?q.type:null,J=M(v.stencilBuffer,at),zt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=yt(v);dt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,J,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,T)}else{let q=v.textures;for(let at=0;at<q.length;at++){let J=q[at],zt=r.convert(J.format,J.colorSpace),gt=r.convert(J.type),Bt=b(J.internalFormat,zt,gt,J.colorSpace),Ft=yt(v);k&&dt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Bt,v.width,v.height):dt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,Bt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);let at=q.__webglTexture,J=yt(v);if(v.depthTexture.format===Wn)dt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(v.depthTexture.format===ci)dt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Wt(T){let v=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let at=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",at)};q.addEventListener("dispose",at),v.__depthDisposeCallback=at}v.__boundDepthTexture=q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let q=T.texture.mipmaps;q&&q.length>0?Nt(v.__webglFramebuffer[0],T):Nt(v.__webglFramebuffer,T)}else if(k){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=i.createRenderbuffer(),Ht(v.__webglDepthbuffer[q],T,!1);else{let at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,J)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ht(v.__webglDepthbuffer,T,!1);else{let at=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(T,v,k){let q=n.get(T);v!==void 0&&Lt(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Wt(T)}function P(T){let v=T.texture,k=n.get(T),q=n.get(v);T.addEventListener("dispose",U);let at=T.textures,J=T.isWebGLCubeRenderTarget===!0,zt=at.length>1;if(zt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=v.version,a.memory.textures++),J){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let Bt=0;Bt<v.mipmaps.length;Bt++)k.__webglFramebuffer[gt][Bt]=i.createFramebuffer()}else k.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<v.mipmaps.length;gt++)k.__webglFramebuffer[gt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(zt)for(let gt=0,Bt=at.length;gt<Bt;gt++){let Ft=n.get(at[gt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&dt(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<at.length;gt++){let Bt=at[gt];k.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);let Ft=r.convert(Bt.format,Bt.colorSpace),ft=r.convert(Bt.type),At=b(Bt.internalFormat,Ft,ft,Bt.colorSpace,T.isXRRenderTarget===!0),Gt=yt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,At,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,v);for(let gt=0;gt<6;gt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Bt=0;Bt<v.mipmaps.length;Bt++)Lt(k.__webglFramebuffer[gt][Bt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt);else Lt(k.__webglFramebuffer[gt],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let gt=0,Bt=at.length;gt<Bt;gt++){let Ft=at[gt],ft=n.get(Ft),At=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(At=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,ft.__webglTexture),Xt(At,Ft),Lt(k.__webglFramebuffer,T,Ft,i.COLOR_ATTACHMENT0+gt,At,0),m(Ft)&&p(At)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(gt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,q.__webglTexture),Xt(gt,v),v.mipmaps&&v.mipmaps.length>0)for(let Bt=0;Bt<v.mipmaps.length;Bt++)Lt(k.__webglFramebuffer[Bt],T,v,i.COLOR_ATTACHMENT0,gt,Bt);else Lt(k.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,gt,0);m(v)&&p(gt),e.unbindTexture()}T.depthBuffer&&Wt(T)}function ot(T){let v=T.textures;for(let k=0,q=v.length;k<q;k++){let at=v[k];if(m(at)){let J=w(T),zt=n.get(at).__webglTexture;e.bindTexture(J,zt),p(J),e.unbindTexture()}}}let it=[],nt=[];function tt(T){if(T.samples>0){if(dt(T)===!1){let v=T.textures,k=T.width,q=T.height,at=i.COLOR_BUFFER_BIT,J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(T),gt=v.length>1;if(gt)for(let Ft=0;Ft<v.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Bt=T.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<v.length;Ft++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let ft=n.get(v[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,k,q,0,0,k,q,at,i.NEAREST),l===!0&&(it.length=0,nt.length=0,it.push(i.COLOR_ATTACHMENT0+Ft),T.depthBuffer&&T.resolveDepthBuffer===!1&&(it.push(J),nt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Ft=0;Ft<v.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let ft=n.get(v[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function yt(T){return Math.min(s.maxSamples,T.samples)}function dt(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function qt(T,v){let k=T.colorSpace,q=T.format,at=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==un&&k!==O0&&(ae.getTransfer(k)===fe?(q!==je||at!==h0)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function Yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=ct,this.setTextureCube=Y,this.rebindTextures=oe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=dt}function qf(i,t){function e(n,s=O0){let r,a=ae.getTransfer(s);if(n===h0)return i.UNSIGNED_BYTE;if(n===Hr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mo)return i.BYTE;if(n===So)return i.SHORT;if(n===ai)return i.UNSIGNED_SHORT;if(n===kr)return i.INT;if(n===Q0)return i.UNSIGNED_INT;if(n===u0)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===wo)return i.RGB;if(n===je)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Gr)return i.RED;if(n===Wr)return i.RED_INTEGER;if(n===Ao)return i.RG;if(n===Xr)return i.RG_INTEGER;if(n===qr)return i.RGBA_INTEGER;if(n===fs||n===ps||n===ms||n===gs)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ms)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===Zr||n===Jr||n===$r)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===Qr||n===jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===Qr)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jr)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ta)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===na)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ia)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ra)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ha)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ua)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fa)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pa||n===ma||n===ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pa)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===xa||n===va||n===ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zf=`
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

}`,$o=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zi(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new c0({vertexShader:Yf,fragmentShader:Zf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ko=class extends C0{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,y=typeof XRWebGLBinding<"u",m=new $o,p={},w=e.getContextAttributes(),b=null,M=null,A=[],R=[],U=new _t,B=null,S=new De;S.viewport=new de;let g=new De;g.viewport=new de;let D=[S,g],H=new Ar,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=A[K];return lt===void 0&&(lt=new Zn,A[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=A[K];return lt===void 0&&(lt=new Zn,A[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=A[K];return lt===void 0&&(lt=new Zn,A[K]=lt),lt.getHandSpace()};function $(K){let lt=R.indexOf(K.inputSource);if(lt===-1)return;let Lt=A[lt];Lt!==void 0&&(Lt.update(K.inputSource,K.frame,c||a),Lt.dispatchEvent({type:K.type,data:K.inputSource}))}function Z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ct);for(let K=0;K<A.length;K++){let lt=R[K];lt!==null&&(R[K]=null,A[K].disconnect(lt))}V=null,W=null,m.reset();for(let K in p)delete p[K];t.setRenderTarget(b),d=null,f=null,u=null,s=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ct),w.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(U),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Ht=null,Nt=null;w.depth&&(Nt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=w.stencil?ci:Wn,Ht=w.stencil?li:Q0);let Wt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new m0(f.textureWidth,f.textureHeight,{format:je,type:h0,depthTexture:new Yi(f.textureWidth,f.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new m0(d.framebufferWidth,d.framebufferHeight,{format:je,type:h0,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ct(K){for(let lt=0;lt<K.removed.length;lt++){let Lt=K.removed[lt],Ht=R.indexOf(Lt);Ht>=0&&(R[Ht]=null,A[Ht].disconnect(Lt))}for(let lt=0;lt<K.added.length;lt++){let Lt=K.added[lt],Ht=R.indexOf(Lt);if(Ht===-1){for(let Wt=0;Wt<A.length;Wt++)if(Wt>=R.length){R.push(Lt),Ht=Wt;break}else if(R[Wt]===null){R[Wt]=Lt,Ht=Wt;break}if(Ht===-1)break}let Nt=A[Ht];Nt&&Nt.connect(Lt)}}let Y=new L,vt=new L;function Rt(K,lt,Lt){Y.setFromMatrixPosition(lt.matrixWorld),vt.setFromMatrixPosition(Lt.matrixWorld);let Ht=Y.distanceTo(vt),Nt=lt.projectionMatrix.elements,Wt=Lt.projectionMatrix.elements,oe=Nt[14]/(Nt[10]-1),P=Nt[14]/(Nt[10]+1),ot=(Nt[9]+1)/Nt[5],it=(Nt[9]-1)/Nt[5],nt=(Nt[8]-1)/Nt[0],tt=(Wt[8]+1)/Wt[0],yt=oe*nt,dt=oe*tt,Mt=Ht/(-nt+tt),qt=Mt*-nt;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qt),K.translateZ(Mt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Yt=oe+Mt,T=P+Mt,v=yt-qt,k=dt+(Ht-qt),q=ot*P/T*Yt,at=it*P/T*Yt;K.projectionMatrix.makePerspective(v,k,q,at,Yt,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Pt(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,Lt=K.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),H.near=g.near=S.near=lt,H.far=g.far=S.far=Lt,(V!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),V=H.near,W=H.far),H.layers.mask=K.layers.mask|6,S.layers.mask=H.layers.mask&3,g.layers.mask=H.layers.mask&5;let Ht=K.parent,Nt=H.cameras;Pt(H,Ht);for(let Wt=0;Wt<Nt.length;Wt++)Pt(Nt[Wt],Ht);Nt.length===2?Rt(H,S,g):H.projectionMatrix.copy(S.projectionMatrix),Xt(K,H,Ht)};function Xt(K,lt,Lt){Lt===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(Lt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Xn*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(K){return p[K]};let Zt=null;function re(K,lt){if(h=lt.getViewerPose(c||a),_=lt,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ht=!1;Lt.length!==H.cameras.length&&(H.cameras.length=0,Ht=!0);for(let P=0;P<Lt.length;P++){let ot=Lt[P],it=null;if(d!==null)it=d.getViewport(ot);else{let tt=u.getViewSubImage(f,ot);it=tt.viewport,P===0&&(t.setRenderTargetTextures(M,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(M))}let nt=D[P];nt===void 0&&(nt=new De,nt.layers.enable(P),nt.viewport=new de,D[P]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(it.x,it.y,it.width,it.height),P===0&&(H.matrix.copy(nt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ht===!0&&H.cameras.push(nt)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let P=u.getDepthInformation(Lt[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Nt&&Nt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<Lt.length;P++){let ot=Lt[P].camera;if(ot){let it=p[ot];it||(it=new Zi,p[ot]=it);let nt=u.getCameraImage(ot);it.sourceTexture=nt}}}}for(let Lt=0;Lt<A.length;Lt++){let Ht=R[Lt],Nt=A[Lt];Ht!==null&&Nt!==void 0&&Nt.update(Ht,lt,c||a)}Zt&&Zt(K,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),_=null}let Jt=new Jc;Jt.setAnimationLoop(re),this.setAnimationLoop=function(K){Zt=K},this.dispose=function(){}}},Sn=new l0,Jf=new le;function $f(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Lo(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,Sn.copy(M),Sn.x*=-1,Sn.y*=-1,Sn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Sn.y*=-1,Sn.z*=-1),m.envMapRotation.value.setFromMatrix4(Jf.makeRotationFromEuler(Sn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kf(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let M=b.program;n.uniformBlockBinding(w,M)}function c(w,b){let M=s[w.id];M===void 0&&(_(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(w,A);let R=t.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){let b=u();w.__bindingPointIndex=b;let M=i.createBuffer(),A=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],M=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,U=M.length;R<U;R++){let B=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,g=B.length;S<g;S++){let D=B[S];if(d(D,R,S,A)===!0){let H=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],W=0;for(let $=0;$<V.length;$++){let Z=V[$],ct=y(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,H+W,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,W),W+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,b,M,A){let R=w.value,U=b+"_"+M;if(A[U]===void 0)return typeof R=="number"||typeof R=="boolean"?A[U]=R:A[U]=R.clone(),!0;{let B=A[U];if(typeof R=="number"||typeof R=="boolean"){if(B!==R)return A[U]=R,!0}else if(B.equals(R)===!1)return B.copy(R),!0}return!1}function _(w){let b=w.uniforms,M=0,A=16;for(let U=0,B=b.length;U<B;U++){let S=Array.isArray(b[U])?b[U]:[b[U]];for(let g=0,D=S.length;g<D;g++){let H=S[g],V=Array.isArray(H.value)?H.value:[H.value];for(let W=0,$=V.length;W<$;W++){let Z=V[W],ct=y(Z),Y=M%A,vt=Y%ct.boundary,Rt=Y+vt;M+=vt,Rt!==0&&A-Rt<ct.storage&&(M+=A-Rt),H.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=ct.storage}}}let R=M%A;return R>0&&(M+=A-R),w.__size=M,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ta=class{constructor(t={}){let{canvas:e=gc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=F0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1;this._outputColorSpace=Ee;let R=0,U=0,B=null,S=-1,g=null,D=new de,H=new de,V=null,W=new Qt(0),$=0,Z=e.width,ct=e.height,Y=1,vt=null,Rt=null,Pt=new de(0,0,Z,ct),Xt=new de(0,0,Z,ct),Zt=!1,re=new $n,Jt=!1,K=!1,lt=new le,Lt=new L,Ht=new de,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function oe(){return B===null?Y:1}let P=n;function ot(x,E){return e.getContext(x,E)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),P===null){let E="webgl2";if(P=ot(E,x),P===null)throw ot(E)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let it,nt,tt,yt,dt,Mt,qt,Yt,T,v,k,q,at,J,zt,gt,Bt,Ft,ft,At,Gt,kt,Et,$t;function F(){it=new p2(P),it.init(),kt=new qf(P,it),nt=new o2(P,it,t,kt),tt=new Wf(P,it),nt.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),yt=new _2(P),dt=new Pf,Mt=new Xf(P,it,tt,dt,nt,kt,yt),qt=new c2(M),Yt=new f2(M),T=new bu(P),Et=new r2(P,T),v=new m2(P,T,yt,Et),k=new v2(P,v,T,yt),ft=new x2(P,nt,Mt),gt=new l2(dt),q=new If(M,qt,Yt,it,nt,Et,gt),at=new $f(M,dt),J=new Lf,zt=new zf(it),Ft=new s2(M,qt,Yt,tt,k,d,l),Bt=new Vf(M,k,nt),$t=new Kf(P,yt,nt,tt),At=new a2(P,it,yt),Gt=new g2(P,it,yt),yt.programs=q.programs,M.capabilities=nt,M.extensions=it,M.properties=dt,M.renderLists=J,M.shadowMap=Bt,M.state=tt,M.info=yt}F();let mt=new Ko(M,P);this.xr=mt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=it.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=it.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(x){x!==void 0&&(Y=x,this.setSize(Z,ct,!1))},this.getSize=function(x){return x.set(Z,ct)},this.setSize=function(x,E,N=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=x,ct=E,e.width=Math.floor(x*Y),e.height=Math.floor(E*Y),N===!0&&(e.style.width=x+"px",e.style.height=E+"px"),this.setViewport(0,0,x,E)},this.getDrawingBufferSize=function(x){return x.set(Z*Y,ct*Y).floor()},this.setDrawingBufferSize=function(x,E,N){Z=x,ct=E,Y=N,e.width=Math.floor(x*N),e.height=Math.floor(E*N),this.setViewport(0,0,x,E)},this.getCurrentViewport=function(x){return x.copy(D)},this.getViewport=function(x){return x.copy(Pt)},this.setViewport=function(x,E,N,z){x.isVector4?Pt.set(x.x,x.y,x.z,x.w):Pt.set(x,E,N,z),tt.viewport(D.copy(Pt).multiplyScalar(Y).round())},this.getScissor=function(x){return x.copy(Xt)},this.setScissor=function(x,E,N,z){x.isVector4?Xt.set(x.x,x.y,x.z,x.w):Xt.set(x,E,N,z),tt.scissor(H.copy(Xt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(x){tt.setScissorTest(Zt=x)},this.setOpaqueSort=function(x){vt=x},this.setTransparentSort=function(x){Rt=x},this.getClearColor=function(x){return x.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(x=!0,E=!0,N=!0){let z=0;if(x){let I=!1;if(B!==null){let j=B.texture.format;I=j===qr||j===Xr||j===Wr}if(I){let j=B.texture.type,Q=j===h0||j===Q0||j===ai||j===li||j===Hr||j===Vr,rt=Ft.getClearColor(),st=Ft.getClearAlpha(),Ct=rt.r,bt=rt.g,Ot=rt.b;Q?(_[0]=Ct,_[1]=bt,_[2]=Ot,_[3]=st,P.clearBufferuiv(P.COLOR,0,_)):(y[0]=Ct,y[1]=bt,y[2]=Ot,y[3]=st,P.clearBufferiv(P.COLOR,0,y))}else z|=P.COLOR_BUFFER_BIT}E&&(z|=P.DEPTH_BUFFER_BIT),N&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Ft.dispose(),J.dispose(),zt.dispose(),dt.dispose(),qt.dispose(),Yt.dispose(),k.dispose(),Et.dispose(),$t.dispose(),q.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Be),mt.removeEventListener("sessionend",pi),d0.stop()};function St(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let x=yt.autoReset,E=Bt.enabled,N=Bt.autoUpdate,z=Bt.needsUpdate,I=Bt.type;F(),yt.autoReset=x,Bt.enabled=E,Bt.autoUpdate=N,Bt.needsUpdate=z,Bt.type=I}function pt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function et(x){let E=x.target;E.removeEventListener("dispose",et),It(E)}function It(x){Vt(x),dt.remove(x)}function Vt(x){let E=dt.get(x).programs;E!==void 0&&(E.forEach(function(N){q.releaseProgram(N)}),x.isShaderMaterial&&q.releaseShaderCache(x))}this.renderBufferDirect=function(x,E,N,z,I,j){E===null&&(E=Nt);let Q=I.isMesh&&I.matrixWorld.determinant()<0,rt=vs(x,E,N,z,I);tt.setMaterial(z,Q);let st=N.index,Ct=1;if(z.wireframe===!0){if(st=v.getWireframeAttribute(N),st===void 0)return;Ct=2}let bt=N.drawRange,Ot=N.attributes.position,Kt=bt.start*Ct,G=(bt.start+bt.count)*Ct;j!==null&&(Kt=Math.max(Kt,j.start*Ct),G=Math.min(G,(j.start+j.count)*Ct)),st!==null?(Kt=Math.max(Kt,0),G=Math.min(G,st.count)):Ot!=null&&(Kt=Math.max(Kt,0),G=Math.min(G,Ot.count));let ut=G-Kt;if(ut<0||ut===1/0)return;Et.setup(I,z,rt,N,st);let Tt,Ut=At;if(st!==null&&(Tt=T.get(st),Ut=Gt,Ut.setIndex(Tt)),I.isMesh)z.wireframe===!0?(tt.setLineWidth(z.wireframeLinewidth*oe()),Ut.setMode(P.LINES)):Ut.setMode(P.TRIANGLES);else if(I.isLine){let xt=z.linewidth;xt===void 0&&(xt=1),tt.setLineWidth(xt*oe()),I.isLineSegments?Ut.setMode(P.LINES):I.isLineLoop?Ut.setMode(P.LINE_LOOP):Ut.setMode(P.LINE_STRIP)}else I.isPoints?Ut.setMode(P.POINTS):I.isSprite&&Ut.setMode(P.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)qn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ut.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Ut.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let xt=I._multiDrawStarts,jt=I._multiDrawCounts,ee=I._multiDrawCount,Me=st?T.get(st).bytesPerElement:1,e0=dt.get(z).currentProgram.getUniforms();for(let Re=0;Re<ee;Re++)e0.setValue(P,"_gl_DrawID",Re),Ut.render(xt[Re]/Me,jt[Re])}else if(I.isInstancedMesh)Ut.renderInstances(Kt,ut,I.count);else if(N.isInstancedBufferGeometry){let xt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,jt=Math.min(N.instanceCount,xt);Ut.renderInstances(Kt,ut,jt)}else Ut.render(Kt,ut)};function ce(x,E,N){x.transparent===!0&&x.side===Qe&&x.forceSinglePass===!1?(x.side=Ve,x.needsUpdate=!0,tn(x,E,N),x.side=R0,x.needsUpdate=!0,tn(x,E,N),x.side=Qe):tn(x,E,N)}this.compile=function(x,E,N=null){N===null&&(N=x),p=zt.get(N),p.init(E),b.push(p),N.traverseVisible(function(I){I.isLight&&I.layers.test(E.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),x!==N&&x.traverseVisible(function(I){I.isLight&&I.layers.test(E.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();let z=new Set;return x.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let j=I.material;if(j)if(Array.isArray(j))for(let Q=0;Q<j.length;Q++){let rt=j[Q];ce(rt,N,I),z.add(rt)}else ce(j,N,I),z.add(j)}),p=b.pop(),z},this.compileAsync=function(x,E,N=null){let z=this.compile(x,E,N);return new Promise(I=>{function j(){if(z.forEach(function(Q){dt.get(Q).currentProgram.isReady()&&z.delete(Q)}),z.size===0){I(x);return}setTimeout(j,10)}it.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let se=null;function We(x){se&&se(x)}function Be(){d0.stop()}function pi(){d0.start()}let d0=new Jc;d0.setAnimationLoop(We),typeof self<"u"&&d0.setContext(self),this.setAnimationLoop=function(x){se=x,mt.setAnimationLoop(x),x===null?d0.stop():d0.start()},mt.addEventListener("sessionstart",Be),mt.addEventListener("sessionend",pi),this.render=function(x,E){if(E!==void 0&&E.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(E),E=mt.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,E,B),p=zt.get(x,b.length),p.init(E),b.push(p),lt.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),re.setFromProjectionMatrix(lt,a0,E.reversedDepth),K=this.localClippingEnabled,Jt=gt.init(this.clippingPlanes,K),m=J.get(x,w.length),m.init(),w.push(m),mt.enabled===!0&&mt.isPresenting===!0){let j=M.xr.getDepthSensingMesh();j!==null&&_e(j,E,-1/0,M.sortObjects)}_e(x,E,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(vt,Rt),Wt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Wt&&Ft.addToRenderList(m,x),this.info.render.frame++,Jt===!0&&gt.beginShadows();let N=p.state.shadowsArray;Bt.render(N,x,E),Jt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,I=m.transmissive;if(p.setupLights(),E.isArrayCamera){let j=E.cameras;if(I.length>0)for(let Q=0,rt=j.length;Q<rt;Q++){let st=j[Q];xs(z,I,x,st)}Wt&&Ft.render(x);for(let Q=0,rt=j.length;Q<rt;Q++){let st=j[Q];B0(m,x,st,st.viewport)}}else I.length>0&&xs(z,I,x,E),Wt&&Ft.render(x),B0(m,x,E);B!==null&&U===0&&(Mt.updateMultisampleRenderTarget(B),Mt.updateRenderTargetMipmap(B)),x.isScene===!0&&x.onAfterRender(M,x,E),Et.resetDefaultState(),S=-1,g=null,b.pop(),b.length>0?(p=b[b.length-1],Jt===!0&&gt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function _e(x,E,N,z){if(x.visible===!1)return;if(x.layers.test(E.layers)){if(x.isGroup)N=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(E);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||re.intersectsSprite(x)){z&&Ht.setFromMatrixPosition(x.matrixWorld).applyMatrix4(lt);let Q=k.update(x),rt=x.material;rt.visible&&m.push(x,Q,rt,N,Ht.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||re.intersectsObject(x))){let Q=k.update(x),rt=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ht.copy(x.boundingSphere.center)):(Q.boundingSphere===null&&Q.computeBoundingSphere(),Ht.copy(Q.boundingSphere.center)),Ht.applyMatrix4(x.matrixWorld).applyMatrix4(lt)),Array.isArray(rt)){let st=Q.groups;for(let Ct=0,bt=st.length;Ct<bt;Ct++){let Ot=st[Ct],Kt=rt[Ot.materialIndex];Kt&&Kt.visible&&m.push(x,Q,Kt,N,Ht.z,Ot)}}else rt.visible&&m.push(x,Q,rt,N,Ht.z,null)}}let j=x.children;for(let Q=0,rt=j.length;Q<rt;Q++)_e(j[Q],E,N,z)}function B0(x,E,N,z){let I=x.opaque,j=x.transmissive,Q=x.transparent;p.setupLightsView(N),Jt===!0&&gt.setGlobalState(M.clippingPlanes,N),z&&tt.viewport(D.copy(z)),I.length>0&&Tn(I,E,N),j.length>0&&Tn(j,E,N),Q.length>0&&Tn(Q,E,N),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function xs(x,E,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new m0(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?oi:h0,minFilter:K0,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let j=p.state.transmissionRenderTarget[z.id],Q=z.viewport||D;j.setSize(Q.z*M.transmissionResolutionScale,Q.w*M.transmissionResolutionScale);let rt=M.getRenderTarget(),st=M.getActiveCubeFace(),Ct=M.getActiveMipmapLevel();M.setRenderTarget(j),M.getClearColor(W),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Wt&&Ft.render(N);let bt=M.toneMapping;M.toneMapping=F0;let Ot=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),Jt===!0&&gt.setGlobalState(M.clippingPlanes,z),Tn(x,N,z),Mt.updateMultisampleRenderTarget(j),Mt.updateRenderTargetMipmap(j),it.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let G=0,ut=E.length;G<ut;G++){let Tt=E[G],Ut=Tt.object,xt=Tt.geometry,jt=Tt.material,ee=Tt.group;if(jt.side===Qe&&Ut.layers.test(z.layers)){let Me=jt.side;jt.side=Ve,jt.needsUpdate=!0,j0(Ut,N,z,xt,jt,ee),jt.side=Me,jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(Mt.updateMultisampleRenderTarget(j),Mt.updateRenderTargetMipmap(j))}M.setRenderTarget(rt,st,Ct),M.setClearColor(W,$),Ot!==void 0&&(z.viewport=Ot),M.toneMapping=bt}function Tn(x,E,N){let z=E.isScene===!0?E.overrideMaterial:null;for(let I=0,j=x.length;I<j;I++){let Q=x[I],rt=Q.object,st=Q.geometry,Ct=Q.group,bt=Q.material;bt.allowOverride===!0&&z!==null&&(bt=z),rt.layers.test(N.layers)&&j0(rt,E,N,st,bt,Ct)}}function j0(x,E,N,z,I,j){x.onBeforeRender(M,E,N,z,I,j),x.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),I.onBeforeRender(M,E,N,z,x,j),I.transparent===!0&&I.side===Qe&&I.forceSinglePass===!1?(I.side=Ve,I.needsUpdate=!0,M.renderBufferDirect(N,E,z,I,x,j),I.side=R0,I.needsUpdate=!0,M.renderBufferDirect(N,E,z,I,x,j),I.side=Qe):M.renderBufferDirect(N,E,z,I,x,j),x.onAfterRender(M,E,N,z,I,j)}function tn(x,E,N){E.isScene!==!0&&(E=Nt);let z=dt.get(x),I=p.state.lights,j=p.state.shadowsArray,Q=I.state.version,rt=q.getParameters(x,I.state,j,E,N),st=q.getProgramCacheKey(rt),Ct=z.programs;z.environment=x.isMeshStandardMaterial?E.environment:null,z.fog=E.fog,z.envMap=(x.isMeshStandardMaterial?Yt:qt).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?E.environmentRotation:x.envMapRotation,Ct===void 0&&(x.addEventListener("dispose",et),Ct=new Map,z.programs=Ct);let bt=Ct.get(st);if(bt!==void 0){if(z.currentProgram===bt&&z.lightsStateVersion===Q)return Xe(x,rt),bt}else rt.uniforms=q.getUniforms(x),x.onBeforeCompile(rt,M),bt=q.acquireProgram(rt,st),Ct.set(st,bt),z.uniforms=rt.uniforms;let Ot=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ot.clippingPlanes=gt.uniform),Xe(x,rt),z.needsLights=C(x),z.lightsStateVersion=Q,z.needsLights&&(Ot.ambientLightColor.value=I.state.ambient,Ot.lightProbe.value=I.state.probe,Ot.directionalLights.value=I.state.directional,Ot.directionalLightShadows.value=I.state.directionalShadow,Ot.spotLights.value=I.state.spot,Ot.spotLightShadows.value=I.state.spotShadow,Ot.rectAreaLights.value=I.state.rectArea,Ot.ltc_1.value=I.state.rectAreaLTC1,Ot.ltc_2.value=I.state.rectAreaLTC2,Ot.pointLights.value=I.state.point,Ot.pointLightShadows.value=I.state.pointShadow,Ot.hemisphereLights.value=I.state.hemi,Ot.directionalShadowMap.value=I.state.directionalShadowMap,Ot.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Ot.spotShadowMap.value=I.state.spotShadowMap,Ot.spotLightMatrix.value=I.state.spotLightMatrix,Ot.spotLightMap.value=I.state.spotLightMap,Ot.pointShadowMap.value=I.state.pointShadowMap,Ot.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=bt,z.uniformsList=null,bt}function mi(x){if(x.uniformsList===null){let E=x.currentProgram.getUniforms();x.uniformsList=di.seqWithValue(E.seq,x.uniforms)}return x.uniformsList}function Xe(x,E){let N=dt.get(x);N.outputColorSpace=E.outputColorSpace,N.batching=E.batching,N.batchingColor=E.batchingColor,N.instancing=E.instancing,N.instancingColor=E.instancingColor,N.instancingMorph=E.instancingMorph,N.skinning=E.skinning,N.morphTargets=E.morphTargets,N.morphNormals=E.morphNormals,N.morphColors=E.morphColors,N.morphTargetsCount=E.morphTargetsCount,N.numClippingPlanes=E.numClippingPlanes,N.numIntersection=E.numClipIntersection,N.vertexAlphas=E.vertexAlphas,N.vertexTangents=E.vertexTangents,N.toneMapping=E.toneMapping}function vs(x,E,N,z,I){E.isScene!==!0&&(E=Nt),Mt.resetTextureUnits();let j=E.fog,Q=z.isMeshStandardMaterial?E.environment:null,rt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:un,st=(z.isMeshStandardMaterial?Yt:qt).get(z.envMap||Q),Ct=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,bt=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ot=!!N.morphAttributes.position,Kt=!!N.morphAttributes.normal,G=!!N.morphAttributes.color,ut=F0;z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ut=M.toneMapping);let Tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ut=Tt!==void 0?Tt.length:0,xt=dt.get(z),jt=p.state.lights;if(Jt===!0&&(K===!0||x!==g)){let Se=x===g&&z.id===S;gt.setState(z,x,Se)}let ee=!1;z.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==jt.state.version||xt.outputColorSpace!==rt||I.isBatchedMesh&&xt.batching===!1||!I.isBatchedMesh&&xt.batching===!0||I.isBatchedMesh&&xt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&xt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&xt.instancing===!1||!I.isInstancedMesh&&xt.instancing===!0||I.isSkinnedMesh&&xt.skinning===!1||!I.isSkinnedMesh&&xt.skinning===!0||I.isInstancedMesh&&xt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&xt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&xt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&xt.instancingMorph===!1&&I.morphTexture!==null||xt.envMap!==st||z.fog===!0&&xt.fog!==j||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==gt.numPlanes||xt.numIntersection!==gt.numIntersection)||xt.vertexAlphas!==Ct||xt.vertexTangents!==bt||xt.morphTargets!==Ot||xt.morphNormals!==Kt||xt.morphColors!==G||xt.toneMapping!==ut||xt.morphTargetsCount!==Ut)&&(ee=!0):(ee=!0,xt.__version=z.version);let Me=xt.currentProgram;ee===!0&&(Me=tn(z,E,I));let e0=!1,Re=!1,Ue=!1,he=Me.getUniforms(),ve=xt.uniforms;if(tt.useProgram(Me.program)&&(e0=!0,Re=!0,Ue=!0),z.id!==S&&(S=z.id,Re=!0),e0||g!==x){tt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),he.setValue(P,"projectionMatrix",x.projectionMatrix),he.setValue(P,"viewMatrix",x.matrixWorldInverse);let Ge=he.map.cameraPosition;Ge!==void 0&&Ge.setValue(P,Lt.setFromMatrixPosition(x.matrixWorld)),nt.logarithmicDepthBuffer&&he.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),g!==x&&(g=x,Re=!0,Ue=!0)}if(I.isSkinnedMesh){he.setOptional(P,I,"bindMatrix"),he.setOptional(P,I,"bindMatrixInverse");let Se=I.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),he.setValue(P,"boneTexture",Se.boneTexture,Mt))}I.isBatchedMesh&&(he.setOptional(P,I,"batchingTexture"),he.setValue(P,"batchingTexture",I._matricesTexture,Mt),he.setOptional(P,I,"batchingIdTexture"),he.setValue(P,"batchingIdTexture",I._indirectTexture,Mt),he.setOptional(P,I,"batchingColorTexture"),I._colorsTexture!==null&&he.setValue(P,"batchingColorTexture",I._colorsTexture,Mt));let Te=N.morphAttributes;if((Te.position!==void 0||Te.normal!==void 0||Te.color!==void 0)&&ft.update(I,N,Me),(Re||xt.receiveShadow!==I.receiveShadow)&&(xt.receiveShadow=I.receiveShadow,he.setValue(P,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ve.envMap.value=st,ve.flipEnvMap.value=st.isCubeTexture&&st.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&E.environment!==null&&(ve.envMapIntensity.value=E.environmentIntensity),Re&&(he.setValue(P,"toneMappingExposure",M.toneMappingExposure),xt.needsLights&&Aa(ve,Ue),j&&z.fog===!0&&at.refreshFogUniforms(ve,j),at.refreshMaterialUniforms(ve,z,Y,ct,p.state.transmissionRenderTarget[x.id]),di.upload(P,mi(xt),ve,Mt)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(di.upload(P,mi(xt),ve,Mt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(P,"center",I.center),he.setValue(P,"modelViewMatrix",I.modelViewMatrix),he.setValue(P,"normalMatrix",I.normalMatrix),he.setValue(P,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Se=z.uniformsGroups;for(let Ge=0,Ra=Se.length;Ge<Ra;Ge++){let en=Se[Ge];$t.update(en,Me),$t.bind(en,Me)}}return Me}function Aa(x,E){x.ambientLightColor.needsUpdate=E,x.lightProbe.needsUpdate=E,x.directionalLights.needsUpdate=E,x.directionalLightShadows.needsUpdate=E,x.pointLights.needsUpdate=E,x.pointLightShadows.needsUpdate=E,x.spotLights.needsUpdate=E,x.spotLightShadows.needsUpdate=E,x.rectAreaLights.needsUpdate=E,x.hemisphereLights.needsUpdate=E}function C(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(x,E,N){let z=dt.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),dt.get(x.texture).__webglTexture=E,dt.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:N,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,E){let N=dt.get(x);N.__webglFramebuffer=E,N.__useDefaultFramebuffer=E===void 0};let O=P.createFramebuffer();this.setRenderTarget=function(x,E=0,N=0){B=x,R=E,U=N;let z=!0,I=null,j=!1,Q=!1;if(x){let st=dt.get(x);if(st.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(st.__webglFramebuffer===void 0)Mt.setupRenderTarget(x);else if(st.__hasExternalTextures)Mt.rebindTextures(x,dt.get(x.texture).__webglTexture,dt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ot=x.depthTexture;if(st.__boundDepthTexture!==Ot){if(Ot!==null&&dt.has(Ot)&&(x.width!==Ot.image.width||x.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(x)}}let Ct=x.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Q=!0);let bt=dt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(bt[E])?I=bt[E][N]:I=bt[E],j=!0):x.samples>0&&Mt.useMultisampledRTT(x)===!1?I=dt.get(x).__webglMultisampledFramebuffer:Array.isArray(bt)?I=bt[N]:I=bt,D.copy(x.viewport),H.copy(x.scissor),V=x.scissorTest}else D.copy(Pt).multiplyScalar(Y).floor(),H.copy(Xt).multiplyScalar(Y).floor(),V=Zt;if(N!==0&&(I=O),tt.bindFramebuffer(P.FRAMEBUFFER,I)&&z&&tt.drawBuffers(x,I),tt.viewport(D),tt.scissor(H),tt.setScissorTest(V),j){let st=dt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+E,st.__webglTexture,N)}else if(Q){let st=E;for(let Ct=0;Ct<x.textures.length;Ct++){let bt=dt.get(x.textures[Ct]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ct,bt.__webglTexture,N,st)}}else if(x!==null&&N!==0){let st=dt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,st.__webglTexture,N)}S=-1},this.readRenderTargetPixels=function(x,E,N,z,I,j,Q,rt=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=dt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Q!==void 0&&(st=st[Q]),st){tt.bindFramebuffer(P.FRAMEBUFFER,st);try{let Ct=x.textures[rt],bt=Ct.format,Ot=Ct.type;if(!nt.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=x.width-z&&N>=0&&N<=x.height-I&&(x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+rt),P.readPixels(E,N,z,I,kt.convert(bt),kt.convert(Ot),j))}finally{let Ct=B!==null?dt.get(B).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(x,E,N,z,I,j,Q,rt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=dt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Q!==void 0&&(st=st[Q]),st)if(E>=0&&E<=x.width-z&&N>=0&&N<=x.height-I){tt.bindFramebuffer(P.FRAMEBUFFER,st);let Ct=x.textures[rt],bt=Ct.format,Ot=Ct.type;if(!nt.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Kt),P.bufferData(P.PIXEL_PACK_BUFFER,j.byteLength,P.STREAM_READ),x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+rt),P.readPixels(E,N,z,I,kt.convert(bt),kt.convert(Ot),0);let G=B!==null?dt.get(B).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,G);let ut=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await _c(P,ut,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,j),P.deleteBuffer(Kt),P.deleteSync(ut),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,E=null,N=0){let z=Math.pow(2,-N),I=Math.floor(x.image.width*z),j=Math.floor(x.image.height*z),Q=E!==null?E.x:0,rt=E!==null?E.y:0;Mt.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,N,0,0,Q,rt,I,j),tt.unbindTexture()};let X=P.createFramebuffer(),ht=P.createFramebuffer();this.copyTextureToTexture=function(x,E,N=null,z=null,I=0,j=null){j===null&&(I!==0?(qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=I,I=0):j=0);let Q,rt,st,Ct,bt,Ot,Kt,G,ut,Tt=x.isCompressedTexture?x.mipmaps[j]:x.image;if(N!==null)Q=N.max.x-N.min.x,rt=N.max.y-N.min.y,st=N.isBox3?N.max.z-N.min.z:1,Ct=N.min.x,bt=N.min.y,Ot=N.isBox3?N.min.z:0;else{let Te=Math.pow(2,-I);Q=Math.floor(Tt.width*Te),rt=Math.floor(Tt.height*Te),x.isDataArrayTexture?st=Tt.depth:x.isData3DTexture?st=Math.floor(Tt.depth*Te):st=1,Ct=0,bt=0,Ot=0}z!==null?(Kt=z.x,G=z.y,ut=z.z):(Kt=0,G=0,ut=0);let Ut=kt.convert(E.format),xt=kt.convert(E.type),jt;E.isData3DTexture?(Mt.setTexture3D(E,0),jt=P.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?(Mt.setTexture2DArray(E,0),jt=P.TEXTURE_2D_ARRAY):(Mt.setTexture2D(E,0),jt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,E.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=P.getParameter(P.UNPACK_ROW_LENGTH),Me=P.getParameter(P.UNPACK_IMAGE_HEIGHT),e0=P.getParameter(P.UNPACK_SKIP_PIXELS),Re=P.getParameter(P.UNPACK_SKIP_ROWS),Ue=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Tt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ct),P.pixelStorei(P.UNPACK_SKIP_ROWS,bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ot);let he=x.isDataArrayTexture||x.isData3DTexture,ve=E.isDataArrayTexture||E.isData3DTexture;if(x.isDepthTexture){let Te=dt.get(x),Se=dt.get(E),Ge=dt.get(Te.__renderTarget),Ra=dt.get(Se.__renderTarget);tt.bindFramebuffer(P.READ_FRAMEBUFFER,Ge.__webglFramebuffer),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ra.__webglFramebuffer);for(let en=0;en<st;en++)he&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(x).__webglTexture,I,Ot+en),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.get(E).__webglTexture,j,ut+en)),P.blitFramebuffer(Ct,bt,Q,rt,Kt,G,Q,rt,P.DEPTH_BUFFER_BIT,P.NEAREST);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(I!==0||x.isRenderTargetTexture||dt.has(x)){let Te=dt.get(x),Se=dt.get(E);tt.bindFramebuffer(P.READ_FRAMEBUFFER,X),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ht);for(let Ge=0;Ge<st;Ge++)he?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.__webglTexture,I,Ot+Ge):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,I),ve?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.__webglTexture,j,ut+Ge):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,j),I!==0?P.blitFramebuffer(Ct,bt,Q,rt,Kt,G,Q,rt,P.COLOR_BUFFER_BIT,P.NEAREST):ve?P.copyTexSubImage3D(jt,j,Kt,G,ut+Ge,Ct,bt,Q,rt):P.copyTexSubImage2D(jt,j,Kt,G,Ct,bt,Q,rt);tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ve?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(jt,j,Kt,G,ut,Q,rt,st,Ut,xt,Tt.data):E.isCompressedArrayTexture?P.compressedTexSubImage3D(jt,j,Kt,G,ut,Q,rt,st,Ut,Tt.data):P.texSubImage3D(jt,j,Kt,G,ut,Q,rt,st,Ut,xt,Tt):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,j,Kt,G,Q,rt,Ut,xt,Tt.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,j,Kt,G,Tt.width,Tt.height,Ut,Tt.data):P.texSubImage2D(P.TEXTURE_2D,j,Kt,G,Q,rt,Ut,xt,Tt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ee),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Me),P.pixelStorei(P.UNPACK_SKIP_PIXELS,e0),P.pixelStorei(P.UNPACK_SKIP_ROWS,Re),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue),j===0&&E.generateMipmaps&&P.generateMipmap(jt),tt.unbindTexture()},this.initRenderTarget=function(x){dt.get(x).__webglFramebuffer===void 0&&Mt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Mt.setTextureCube(x,0):x.isData3DTexture?Mt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Mt.setTexture2DArray(x,0):Mt.setTexture2D(x,0),tt.unbindTexture()},this.resetState=function(){R=0,U=0,B=null,tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return a0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var th={stockbit:{ratio:.3875,spans:[[.49062,.19062,.01875,.00625,2105376],[.49062,.18438,.01875,.00625,2105376],[.49062,.17813,.01875,.00625,2105376],[.49062,.17188,.01875,.00625,2105376],[.43125,.16562,.025,.00625,2105376],[.42812,.15937,.01875,.00625,2105376],[.33437,.15313,.14375,.00625,2105376],[.43125,.15313,.025,.00625,2105376],[.33437,.14688,.14375,.00625,2105376],[.47187,.14688,.01875,.00625,2105376],[.33437,.14062,.14375,.00625,2105376],[.46875,.14062,.025,.00625,2105376],[.34375,.13437,.1625,.00625,2105376],[.46875,.13437,.025,.00625,2105376],[.34687,.12812,.16875,.00625,2105376],[.46875,.12812,.025,.00625,2105376],[.33437,.12187,.14375,.00625,2105376],[.40937,.12187,.00625,.00625,16448],[.41875,.12187,.0125,.00625,2105376],[.33125,.11563,.1375,.00625,2105376],[.40313,.11563,.00625,.00625,32832],[.40937,.11563,.00625,.00625,41056],[.41563,.11563,.00625,.00625,32832],[.425,.11563,.0125,.00625,2105376],[.32812,.10938,.13125,.00625,2105376],[.39687,.10938,.00625,.00625,32864],[.40937,.10938,.01875,.00625,41056],[.43438,.10938,.03125,.00625,2105376],[.27187,.10312,.01875,.00625,2105376],[.28437,.10312,.00625,.00625,6299680],[.29063,.10312,.00625,.00625,4202528],[.31562,.10312,.04375,.00625,2105376],[.34063,.10312,.00625,.00625,6307872],[.34687,.10312,.00625,.00625,14721024],[.35313,.10312,.00625,.00625,12615680],[.35938,.10312,.00625,.00625,4210720],[.36562,.10312,.00625,.00625,8224],[.375,.10312,.0125,.00625,2105376],[.38438,.10312,.00625,.00625,2113568],[.4,.10312,.025,.00625,41056],[.41563,.10312,.00625,.00625,2113568],[.43438,.10312,.03125,.00625,2105376],[.26875,.09688,.0125,.00625,2105376],[.27813,.09688,.00625,.00625,10493984],[.28437,.09688,.00625,.00625,14696512],[.29063,.09688,.00625,.00625,12599360],[.29688,.09688,.00625,.00625,4202528],[.31562,.09688,.03125,.00625,2105376],[.33437,.09688,.00625,.00625,4210752],[.35,.09688,.025,.00625,14721024],[.36562,.09688,.00625,.00625,8413184],[.37188,.09688,.00625,.00625,2105376],[.37812,.09688,.00625,.00625,16448],[.39062,.09688,.01875,.00625,41056],[.40313,.09688,.00625,.00625,32864],[.42812,.09688,.04375,.00625,2105376],[.26875,.09062,.0125,.00625,2105376],[.27813,.09062,.00625,.00625,12599360],[.2875,.09062,.0125,.00625,14696512],[.29688,.09062,.00625,.00625,12599360],[.30312,.09062,.00625,.00625,4202528],[.31562,.09062,.01875,.00625,2105376],[.32812,.09062,.00625,.00625,6307936],[.33437,.09062,.00625,.00625,8405152],[.34063,.09062,.00625,.00625,8405088],[.34687,.09062,.00625,.00625,14712832],[.35625,.09062,.0125,.00625,14721024],[.36562,.09062,.00625,.00625,14712832],[.37188,.09062,.00625,.00625,2129984],[.38438,.09062,.01875,.00625,41056],[.39687,.09062,.00625,.00625,32832],[.425,.09062,.05,.00625,2105376],[.27187,.08438,.01875,.00625,2105376],[.28437,.08438,.00625,.00625,12599360],[.29375,.08438,.0125,.00625,14696512],[.30312,.08438,.00625,.00625,12599360],[.30938,.08438,.00625,.00625,4202528],[.31562,.08438,.00625,.00625,2105376],[.32188,.08438,.00625,.00625,6307968],[.33437,.08438,.01875,.00625,8405152],[.34687,.08438,.00625,.00625,4202560],[.35313,.08438,.00625,.00625,10510336],[.35938,.08438,.00625,.00625,14721024],[.36562,.08438,.00625,.00625,2129984],[.37812,.08438,.01875,.00625,41056],[.39062,.08438,.00625,.00625,24640],[.42188,.08438,.05625,.00625,2105376],[.275,.07812,.025,.00625,2105376],[.29063,.07812,.00625,.00625,12599360],[.29688,.07812,.00625,.00625,14696512],[.30312,.07812,.00625,.00625,14696480],[.30938,.07812,.00625,.00625,10494016],[.31562,.07812,.00625,.00625,6307968],[.32812,.07812,.01875,.00625,8405152],[.34063,.07812,.00625,.00625,4202560],[.35,.07812,.0125,.00625,2105376],[.35938,.07812,.00625,.00625,2113568],[.37188,.07812,.01875,.00625,41056],[.38438,.07812,.00625,.00625,24640],[.41875,.07812,.0625,.00625,2105376],[.27813,.07187,.03125,.00625,2105376],[.29688,.07187,.00625,.00625,12599360],[.30312,.07187,.00625,.00625,10494048],[.30938,.07187,.00625,.00625,6308e3],[.31875,.07187,.0125,.00625,8405152],[.32812,.07187,.00625,.00625,6307968],[.33437,.07187,.00625,.00625,2105408],[.35313,.07187,.03125,.00625,2105376],[.37188,.07187,.00625,.00625,24640],[.37812,.07187,.00625,.00625,16448],[.41563,.07187,.06875,.00625,2105376],[.28125,.06563,.0375,.00625,2105376],[.30312,.06563,.00625,.00625,6307968],[.3125,.06563,.0125,.00625,8405152],[.32188,.06563,.00625,.00625,6307968],[.3875,.06563,.125,.00625,2105376],[.28437,.05937,.04375,.00625,2105376],[.30938,.05937,.00625,.00625,6307968],[.31562,.05937,.00625,.00625,4210784],[.38438,.05937,.13125,.00625,2105376],[.35625,.05312,.1875,.00625,2105376],[.35625,.04688,.1875,.00625,2105376],[.35625,.04063,.1875,.00625,2105376],[-.42812,.03438,.01875,.00625,2105376],[.05937,.03438,.03125,.00625,2105376],[.35625,.03438,.1875,.00625,2105376],[-.42188,.02813,.08125,.00625,2105376],[.05937,.02813,.03125,.00625,2105376],[.2,.02813,.025,.00625,2105376],[.35625,.02813,.0375,.00625,2105376],[-.425,.02187,.1,.00625,2105376],[.05937,.02187,.03125,.00625,2105376],[.2,.02187,.025,.00625,2105376],[.35625,.02187,.025,.00625,2105376],[-.42812,.01562,.10625,.00625,2105376],[.05937,.01562,.03125,.00625,2105376],[.2,.01562,.025,.00625,2105376],[.35938,.01562,.01875,.00625,2105376],[-.46875,.00937,.0375,.00625,2105376],[-.39062,.00937,.03125,.00625,2105376],[.05937,.00937,.03125,.00625,2105376],[.2,.00937,.025,.00625,2105376],[.35625,.00937,.0125,.00625,2105376],[-.47813,.00313,.03125,.00625,2105376],[-.3875,.00313,.025,.00625,2105376],[.05937,.00313,.03125,.00625,2105376],[.2,.00313,.025,.00625,2105376],[.44688,.00313,.00625,.00625,2105376],[-.47813,-.00313,.03125,.00625,2105376],[-.3875,-.00313,.025,.00625,2105376],[-.30938,-.00313,.00625,.00625,2105376],[.05937,-.00313,.03125,.00625,2105376],[.2,-.00313,.025,.00625,2105376],[.44375,-.00313,.0125,.00625,2105376],[-.48438,-.00937,.03125,.00625,2105376],[-.38438,-.00937,.01875,.00625,2105376],[-.3125,-.00937,.0125,.00625,2105376],[.05937,-.00937,.03125,.00625,2105376],[.2,-.00937,.025,.00625,2105376],[.44062,-.00937,.01875,.00625,2105376],[-.48438,-.01562,.03125,.00625,2105376],[-.38438,-.01562,.01875,.00625,2105376],[-.31562,-.01562,.01875,.00625,2105376],[.05937,-.01562,.03125,.00625,2105376],[.2,-.01562,.025,.00625,2105376],[.4375,-.01562,.025,.00625,2105376],[-.48438,-.02187,.03125,.00625,2105376],[-.37812,-.02187,.00625,.00625,2105376],[-.31875,-.02187,.025,.00625,2105376],[.05937,-.02187,.03125,.00625,2105376],[.2,-.02187,.025,.00625,2105376],[.43438,-.02187,.03125,.00625,2105376],[-.48438,-.02813,.03125,.00625,2105376],[-.32188,-.02813,.03125,.00625,2105376],[.05937,-.02813,.03125,.00625,2105376],[.2,-.02813,.025,.00625,2105376],[.43438,-.02813,.03125,.00625,2105376],[-.48438,-.03438,.03125,.00625,2105376],[-.30312,-.03438,.08125,.00625,2105376],[-.18125,-.03438,.05,.00625,2105376],[-.0125,-.03438,.0625,.00625,2105376],[.05937,-.03438,.03125,.00625,2105376],[.14688,-.03438,.03125,.00625,2105376],[.2,-.03438,.025,.00625,2105376],[.2625,-.03438,.05,.00625,2105376],[.35625,-.03438,.05,.00625,2105376],[.45,-.03438,.075,.00625,2105376],[-.48438,-.04063,.03125,.00625,2105376],[-.30625,-.04063,.0875,.00625,2105376],[-.18438,-.04063,.08125,.00625,2105376],[-.01562,-.04063,.08125,.00625,2105376],[.05937,-.04063,.03125,.00625,2105376],[.14375,-.04063,.0375,.00625,2105376],[.2,-.04063,.025,.00625,2105376],[.2625,-.04063,.075,.00625,2105376],[.35625,-.04063,.05,.00625,2105376],[.45,-.04063,.0875,.00625,2105376],[-.48125,-.04688,.0375,.00625,2105376],[-.30938,-.04688,.09375,.00625,2105376],[-.18125,-.04688,.1,.00625,2105376],[-.02187,-.04688,.09375,.00625,2105376],[.05937,-.04688,.03125,.00625,2105376],[.14062,-.04688,.03125,.00625,2105376],[.2,-.04688,.025,.00625,2105376],[.2625,-.04688,.0875,.00625,2105376],[.35625,-.04688,.05,.00625,2105376],[.44688,-.04688,.09375,.00625,2105376],[-.47813,-.05312,.04375,.00625,2105376],[-.30938,-.05312,.09375,.00625,2105376],[-.18125,-.05312,.1125,.00625,2105376],[-.025,-.05312,.1,.00625,2105376],[.05937,-.05312,.03125,.00625,2105376],[.13437,-.05312,.03125,.00625,2105376],[.25,-.05312,.125,.00625,2105376],[.35625,-.05312,.05,.00625,2105376],[.44062,-.05312,.09375,.00625,2105376],[-.45625,-.05937,.075,.00625,2105376],[-.32188,-.05937,.03125,.00625,2105376],[-.22187,-.05937,.04375,.00625,2105376],[-.14375,-.05937,.0375,.00625,2105376],[-.05937,-.05937,.04375,.00625,2105376],[.01562,-.05937,.00625,.00625,2105376],[.05937,-.05937,.03125,.00625,2105376],[.13125,-.05937,.0375,.00625,2105376],[.2125,-.05937,.05,.00625,2105376],[.29375,-.05937,.0375,.00625,2105376],[.36562,-.05937,.03125,.00625,2105376],[.43438,-.05937,.03125,.00625,2105376],[-.44062,-.06563,.09375,.00625,2105376],[-.32188,-.06563,.03125,.00625,2105376],[-.22812,-.06563,.03125,.00625,2105376],[-.1375,-.06563,.0375,.00625,2105376],[-.0625,-.06563,.0375,.00625,2105376],[.05937,-.06563,.03125,.00625,2105376],[.12812,-.06563,.03125,.00625,2105376],[.20938,-.06563,.04375,.00625,2105376],[.3,-.06563,.0375,.00625,2105376],[.36562,-.06563,.03125,.00625,2105376],[.43438,-.06563,.03125,.00625,2105376],[-.4375,-.07187,.1,.00625,2105376],[-.32188,-.07187,.03125,.00625,2105376],[-.23125,-.07187,.0375,.00625,2105376],[-.13437,-.07187,.03125,.00625,2105376],[-.06875,-.07187,.0375,.00625,2105376],[.05937,-.07187,.03125,.00625,2105376],[.12187,-.07187,.03125,.00625,2105376],[.20625,-.07187,.0375,.00625,2105376],[.30312,-.07187,.03125,.00625,2105376],[.36562,-.07187,.03125,.00625,2105376],[.43438,-.07187,.03125,.00625,2105376],[-.425,-.07812,.1,.00625,2105376],[-.32188,-.07812,.03125,.00625,2105376],[-.23438,-.07812,.03125,.00625,2105376],[-.12812,-.07812,.03125,.00625,2105376],[-.07187,-.07812,.03125,.00625,2105376],[.05937,-.07812,.03125,.00625,2105376],[.11875,-.07812,.0375,.00625,2105376],[.20312,-.07812,.03125,.00625,2105376],[.30625,-.07812,.0375,.00625,2105376],[.36562,-.07812,.03125,.00625,2105376],[.43438,-.07812,.03125,.00625,2105376],[-.41563,-.08438,.09375,.00625,2105376],[-.32188,-.08438,.03125,.00625,2105376],[-.23438,-.08438,.03125,.00625,2105376],[-.12812,-.08438,.03125,.00625,2105376],[-.07187,-.08438,.03125,.00625,2105376],[.05937,-.08438,.03125,.00625,2105376],[.11563,-.08438,.03125,.00625,2105376],[.20312,-.08438,.03125,.00625,2105376],[.30625,-.08438,.0375,.00625,2105376],[.36562,-.08438,.03125,.00625,2105376],[.43438,-.08438,.03125,.00625,2105376],[-.4,-.09062,.0625,.00625,2105376],[-.32188,-.09062,.03125,.00625,2105376],[-.2375,-.09062,.0375,.00625,2105376],[-.12812,-.09062,.03125,.00625,2105376],[-.075,-.09062,.0375,.00625,2105376],[.05937,-.09062,.03125,.00625,2105376],[.10938,-.09062,.03125,.00625,2105376],[.2,-.09062,.025,.00625,2105376],[.30938,-.09062,.03125,.00625,2105376],[.36562,-.09062,.03125,.00625,2105376],[.43438,-.09062,.03125,.00625,2105376],[-.3875,-.09688,.05,.00625,2105376],[-.32188,-.09688,.03125,.00625,2105376],[-.24063,-.09688,.03125,.00625,2105376],[-.12812,-.09688,.03125,.00625,2105376],[-.07812,-.09688,.03125,.00625,2105376],[.05937,-.09688,.03125,.00625,2105376],[.10625,-.09688,.0375,.00625,2105376],[.2,-.09688,.025,.00625,2105376],[.30938,-.09688,.03125,.00625,2105376],[.36562,-.09688,.03125,.00625,2105376],[.43438,-.09688,.03125,.00625,2105376],[-.38125,-.10312,.0375,.00625,2105376],[-.32188,-.10312,.03125,.00625,2105376],[-.24063,-.10312,.03125,.00625,2105376],[-.125,-.10312,.0375,.00625,2105376],[-.07812,-.10312,.03125,.00625,2105376],[.05937,-.10312,.03125,.00625,2105376],[.10312,-.10312,.03125,.00625,2105376],[.2,-.10312,.025,.00625,2105376],[.30938,-.10312,.03125,.00625,2105376],[.36562,-.10312,.03125,.00625,2105376],[.43438,-.10312,.03125,.00625,2105376],[-.37812,-.10938,.03125,.00625,2105376],[-.32188,-.10938,.03125,.00625,2105376],[-.24063,-.10938,.03125,.00625,2105376],[-.12187,-.10938,.03125,.00625,2105376],[-.07812,-.10938,.03125,.00625,2105376],[.05937,-.10938,.03125,.00625,2105376],[.1,-.10938,.0375,.00625,2105376],[.2,-.10938,.025,.00625,2105376],[.30938,-.10938,.03125,.00625,2105376],[.36562,-.10938,.03125,.00625,2105376],[.43438,-.10938,.03125,.00625,2105376],[-.37812,-.11563,.03125,.00625,2105376],[-.32188,-.11563,.03125,.00625,2105376],[-.24063,-.11563,.03125,.00625,2105376],[-.12187,-.11563,.03125,.00625,2105376],[-.07812,-.11563,.03125,.00625,2105376],[.05937,-.11563,.03125,.00625,2105376],[.10312,-.11563,.03125,.00625,2105376],[.2,-.11563,.025,.00625,2105376],[.30938,-.11563,.03125,.00625,2105376],[.36562,-.11563,.03125,.00625,2105376],[.43438,-.11563,.03125,.00625,2105376],[-.37812,-.12187,.03125,.00625,2105376],[-.32188,-.12187,.03125,.00625,2105376],[-.24063,-.12187,.03125,.00625,2105376],[-.125,-.12187,.0375,.00625,2105376],[-.07812,-.12187,.03125,.00625,2105376],[.05937,-.12187,.03125,.00625,2105376],[.10625,-.12187,.0375,.00625,2105376],[.2,-.12187,.025,.00625,2105376],[.30938,-.12187,.03125,.00625,2105376],[.36562,-.12187,.03125,.00625,2105376],[.43438,-.12187,.03125,.00625,2105376],[-.37812,-.12812,.03125,.00625,2105376],[-.32188,-.12812,.03125,.00625,2105376],[-.24063,-.12812,.03125,.00625,2105376],[-.12812,-.12812,.03125,.00625,2105376],[-.07812,-.12812,.03125,.00625,2105376],[.05937,-.12812,.03125,.00625,2105376],[.1125,-.12812,.0375,.00625,2105376],[.2,-.12812,.025,.00625,2105376],[.30938,-.12812,.03125,.00625,2105376],[.36562,-.12812,.03125,.00625,2105376],[.43438,-.12812,.03125,.00625,2105376],[-.4875,-.13437,.025,.00625,2105376],[-.37812,-.13437,.03125,.00625,2105376],[-.32188,-.13437,.03125,.00625,2105376],[-.2375,-.13437,.0375,.00625,2105376],[-.12812,-.13437,.03125,.00625,2105376],[-.075,-.13437,.0375,.00625,2105376],[.05937,-.13437,.03125,.00625,2105376],[.11875,-.13437,.0375,.00625,2105376],[.2,-.13437,.025,.00625,2105376],[.30625,-.13437,.0375,.00625,2105376],[.36562,-.13437,.03125,.00625,2105376],[.43438,-.13437,.03125,.00625,2105376],[-.4875,-.14062,.025,.00625,2105376],[-.37812,-.14062,.03125,.00625,2105376],[-.32188,-.14062,.03125,.00625,2105376],[-.23438,-.14062,.03125,.00625,2105376],[-.12812,-.14062,.03125,.00625,2105376],[-.07187,-.14062,.03125,.00625,2105376],[.05937,-.14062,.03125,.00625,2105376],[.12187,-.14062,.03125,.00625,2105376],[.2,-.14062,.025,.00625,2105376],[.30312,-.14062,.03125,.00625,2105376],[.36562,-.14062,.03125,.00625,2105376],[.43438,-.14062,.03125,.00625,2105376],[-.4875,-.14688,.025,.00625,2105376],[-.37812,-.14688,.03125,.00625,2105376],[-.32188,-.14688,.03125,.00625,2105376],[-.23438,-.14688,.03125,.00625,2105376],[-.12812,-.14688,.03125,.00625,2105376],[-.07187,-.14688,.03125,.00625,2105376],[.05937,-.14688,.03125,.00625,2105376],[.125,-.14688,.0375,.00625,2105376],[.2,-.14688,.025,.00625,2105376],[.3,-.14688,.0375,.00625,2105376],[.36562,-.14688,.03125,.00625,2105376],[.43438,-.14688,.03125,.00625,2105376],[-.4875,-.15313,.025,.00625,2105376],[-.37812,-.15313,.03125,.00625,2105376],[-.32188,-.15313,.03125,.00625,2105376],[-.23125,-.15313,.0375,.00625,2105376],[-.13437,-.15313,.03125,.00625,2105376],[-.06875,-.15313,.0375,.00625,2105376],[.05937,-.15313,.03125,.00625,2105376],[.13125,-.15313,.0375,.00625,2105376],[.2,-.15313,.025,.00625,2105376],[.3,-.15313,.0375,.00625,2105376],[.36562,-.15313,.03125,.00625,2105376],[.43438,-.15313,.03125,.00625,2105376],[-.48438,-.15937,.03125,.00625,2105376],[-.38438,-.15937,.03125,.00625,2105376],[-.31562,-.15937,.03125,.00625,2105376],[-.225,-.15937,.0375,.00625,2105376],[-.1375,-.15937,.0375,.00625,2105376],[-.0625,-.15937,.0375,.00625,2105376],[.05937,-.15937,.03125,.00625,2105376],[.13437,-.15937,.03125,.00625,2105376],[.2,-.15937,.025,.00625,2105376],[.29063,-.15937,.04375,.00625,2105376],[.36562,-.15937,.03125,.00625,2105376],[.4375,-.15937,.0375,.00625,2105376],[-.48125,-.16562,.0375,.00625,2105376],[-.39062,-.16562,.03125,.00625,2105376],[-.3125,-.16562,.0375,.00625,2105376],[-.22187,-.16562,.04375,.00625,2105376],[-.14375,-.16562,.0375,.00625,2105376],[-.05625,-.16562,.05,.00625,2105376],[.01875,-.16562,.0125,.00625,2105376],[.05937,-.16562,.03125,.00625,2105376],[.1375,-.16562,.0375,.00625,2105376],[.20312,-.16562,.03125,.00625,2105376],[.28125,-.16562,.05,.00625,2105376],[.36562,-.16562,.03125,.00625,2105376],[.44375,-.16562,.0375,.00625,2105376],[-.47187,-.17188,.05625,.00625,2105376],[-.40313,-.17188,.05625,.00625,2105376],[-.29688,-.17188,.06875,.00625,2105376],[-.18438,-.17188,.10625,.00625,2105376],[-.025,-.17188,.1,.00625,2105376],[.05937,-.17188,.03125,.00625,2105376],[.14375,-.17188,.0375,.00625,2105376],[.24375,-.17188,.1125,.00625,2105376],[.36562,-.17188,.03125,.00625,2105376],[.45937,-.17188,.06875,.00625,2105376],[-.4375,-.17813,.1,.00625,2105376],[-.29375,-.17813,.0625,.00625,2105376],[-.18438,-.17813,.09375,.00625,2105376],[-.02187,-.17813,.09375,.00625,2105376],[.05937,-.17813,.03125,.00625,2105376],[.14688,-.17813,.03125,.00625,2105376],[.24063,-.17813,.10625,.00625,2105376],[.36562,-.17813,.03125,.00625,2105376],[.4625,-.17813,.0625,.00625,2105376],[-.43438,-.18438,.08125,.00625,2105376],[-.29063,-.18438,.05625,.00625,2105376],[-.18125,-.18438,.075,.00625,2105376],[-.01562,-.18438,.08125,.00625,2105376],[.05937,-.18438,.03125,.00625,2105376],[.15313,-.18438,.03125,.00625,2105376],[.23438,-.18438,.09375,.00625,2105376],[.36562,-.18438,.03125,.00625,2105376],[.46563,-.18438,.05625,.00625,2105376],[-.4375,-.19062,.05,.00625,2105376],[-.28437,-.19062,.04375,.00625,2105376],[-.18125,-.19062,.05,.00625,2105376],[-.01562,-.19062,.05625,.00625,2105376],[.05937,-.19062,.03125,.00625,2105376],[.15625,-.19062,.0375,.00625,2105376],[.2375,-.19062,.0625,.00625,2105376],[.36562,-.19062,.03125,.00625,2105376],[.46875,-.19062,.0375,.00625,2105376]]},"telkom-id":{ratio:.24375,spans:[[.39062,.11875,.00625,.00625,14688288],[.39062,.1125,.01875,.00625,14688288],[.3875,.10625,.025,.00625,14688288],[.33437,.1,.00625,.00625,14688288],[.3875,.1,.025,.00625,14688288],[.45312,.1,.01875,.00625,14688288],[.33125,.09375,.0125,.00625,14688288],[.38438,.09375,.03125,.00625,14688288],[.45,.09375,.025,.00625,14688288],[.33437,.0875,.01875,.00625,14688288],[.38125,.0875,.025,.00625,14688288],[.44375,.0875,.025,.00625,14688288],[.33125,.08125,.025,.00625,14688288],[.37812,.08125,.03125,.00625,14688288],[.44062,.08125,.03125,.00625,14688288],[.33125,.075,.025,.00625,14688288],[.37812,.075,.03125,.00625,14688288],[.43438,.075,.03125,.00625,14688288],[.33125,.06875,.025,.00625,14688288],[.375,.06875,.0375,.00625,14688288],[.43125,.06875,.0375,.00625,14688288],[.33125,.0625,.025,.00625,14688288],[.375,.0625,.0375,.00625,14688288],[.425,.0625,.0375,.00625,14688288],[.37812,.05625,.11875,.00625,14688288],[.32188,.05,.00625,.00625,14688256],[.32812,.05,.00625,.00625,14680064],[.34375,.05,.025,.00625,14688256],[.35938,.05,.00625,.00625,14680064],[.36562,.05,.00625,.00625,14688256],[.40313,.05,.06875,.00625,14688288],[.4875,.05,.025,.00625,14688288],[.32188,.04375,.00625,.00625,14704704],[.32812,.04375,.00625,.00625,14712960],[.33437,.04375,.00625,.00625,14721184],[.34063,.04375,.00625,.00625,14729408],[.34687,.04375,.00625,.00625,14729376],[.35313,.04375,.00625,.00625,14721184],[.35938,.04375,.00625,.00625,14712960],[.36562,.04375,.00625,.00625,14696512],[.375,.04375,.0125,.00625,14688256],[.40625,.04375,.05,.00625,14688288],[.48125,.04375,.0375,.00625,14688288],[.31562,.0375,.00625,.00625,10518688],[.34375,.0375,.05,.00625,14737632],[.37188,.0375,.00625,.00625,14729408],[.37812,.0375,.00625,.00625,14704736],[.3875,.0375,.0125,.00625,14688256],[.4125,.0375,.0375,.00625,14688288],[.47187,.0375,.04375,.00625,14688288],[.30625,.03125,.0125,.00625,6316128],[.31562,.03125,.00625,.00625,8421504],[.35,.03125,.0625,.00625,14737632],[.38438,.03125,.00625,.00625,14729376],[.39062,.03125,.00625,.00625,14688288],[.39687,.03125,.00625,.00625,14688256],[.44375,.03125,.0875,.00625,14688288],[.30625,.025,.025,.00625,6316128],[.325,.025,.0125,.00625,14737632],[.3375,.025,.0125,.00625,14729408],[.36875,.025,.05,.00625,14737632],[.39687,.025,.00625,.00625,14696512],[.40313,.025,.00625,.00625,14688256],[.44375,.025,.075,.00625,14688288],[.30312,.01875,.03125,.00625,6316128],[.32188,.01875,.00625,.00625,12607584],[.32812,.01875,.00625,.00625,14688288],[.3375,.01875,.0125,.00625,14688256],[.34687,.01875,.00625,.00625,14688288],[.35313,.01875,.00625,.00625,14696512],[.35938,.01875,.00625,.00625,14712960],[.38125,.01875,.0375,.00625,14737632],[.40313,.01875,.00625,.00625,14688288],[.40937,.01875,.00625,.00625,14688256],[.44375,.01875,.0625,.00625,14688288],[-.39062,.0125,.00625,.00625,0],[-.36875,.0125,.0125,.00625,0],[-.04063,.0125,.00625,.00625,0],[.29375,.0125,.025,.00625,6316128],[.3375,.0125,.025,.00625,14688288],[.35313,.0125,.00625,.00625,14688256],[.35938,.0125,.00625,.00625,14680064],[.36562,.0125,.00625,.00625,14696512],[.37188,.0125,.00625,.00625,14729408],[.3875,.0125,.025,.00625,14737632],[.40313,.0125,.00625,.00625,14729376],[.40937,.0125,.00625,.00625,14688256],[.4375,.0125,.05,.00625,14688288],[-.47187,.00625,.05625,.00625,0],[-.39062,.00625,.00625,.00625,0],[-.36875,.00625,.0125,.00625,0],[-.1625,.00625,.0125,.00625,0],[-.04375,.00625,.0125,.00625,0],[.2875,.00625,.025,.00625,6316128],[.34375,.00625,.0375,.00625,14688288],[.36562,.00625,.00625,.00625,14688256],[.37188,.00625,.00625,.00625,14688288],[.39062,.00625,.03125,.00625,14737632],[.40937,.00625,.00625,.00625,14704736],[.41563,.00625,.00625,.00625,14688256],[.4375,.00625,.0375,.00625,14688288],[-.46875,0,.0125,.00625,0],[-.39062,0,.00625,.00625,0],[-.36875,0,.0125,.00625,0],[-.1625,0,.0125,.00625,0],[-.04375,0,.0125,.00625,0],[.2875,0,.025,.00625,6316128],[.35,0,.0375,.00625,14688288],[.37188,0,.00625,.00625,14688256],[.37812,0,.00625,.00625,14704704],[.39375,0,.025,.00625,14737632],[.40937,0,.00625,.00625,14729408],[.41563,0,.00625,.00625,14688256],[.43125,0,.025,.00625,14688288],[-.46875,-.00625,.0125,.00625,0],[-.425,-.00625,.025,.00625,0],[-.39062,-.00625,.00625,.00625,0],[-.36875,-.00625,.0125,.00625,0],[-.33437,-.00625,.00625,.00625,0],[-.3,-.00625,.025,.00625,0],[-.2625,-.00625,.0125,.00625,0],[-.24063,-.00625,.01875,.00625,0],[-.20938,-.00625,.01875,.00625,0],[-.1625,-.00625,.0125,.00625,0],[-.11875,-.00625,.0125,.00625,0],[-.06563,-.00625,.01875,.00625,0],[-.04375,-.00625,.0125,.00625,0],[-.00313,-.00625,.01875,.00625,0],[.05625,-.00625,.0125,.00625,0],[.10938,-.00625,.01875,.00625,0],[.15937,-.00625,.01875,.00625,0],[.19062,-.00625,.00625,.00625,0],[.22812,-.00625,.01875,.00625,0],[.28437,-.00625,.01875,.00625,6316128],[.35313,-.00625,.04375,.00625,14688288],[.37812,-.00625,.00625,.00625,14688256],[.38438,-.00625,.00625,.00625,14729408],[.4,-.00625,.025,.00625,14737632],[.41563,-.00625,.00625,.00625,14696480],[.42188,-.00625,.00625,.00625,14688256],[.43125,-.00625,.0125,.00625,14688288],[-.46875,-.0125,.0125,.00625,0],[-.425,-.0125,.0375,.00625,0],[-.39062,-.0125,.00625,.00625,0],[-.36875,-.0125,.0125,.00625,0],[-.34063,-.0125,.01875,.00625,0],[-.30312,-.0125,.04375,.00625,0],[-.23125,-.0125,.075,.00625,0],[-.1625,-.0125,.0125,.00625,0],[-.12187,-.0125,.04375,.00625,0],[-.05937,-.0125,.04375,.00625,0],[-.00313,-.0125,.04375,.00625,0],[.05312,-.0125,.04375,.00625,0],[.10938,-.0125,.03125,.00625,0],[.15937,-.0125,.03125,.00625,0],[.19062,-.0125,.00625,.00625,0],[.225,-.0125,.0375,.00625,0],[.28125,-.0125,.025,.00625,6316128],[.35625,-.0125,.0375,.00625,14688288],[.37812,-.0125,.00625,.00625,14680064],[.38438,-.0125,.00625,.00625,14712960],[.4,-.0125,.025,.00625,14737632],[.41563,-.0125,.00625,.00625,14704736],[.42188,-.0125,.00625,.00625,14688256],[.42812,-.0125,.00625,.00625,14688288],[-.46875,-.01875,.0125,.00625,0],[-.44375,-.01875,.0125,.00625,0],[-.40937,-.01875,.00625,.00625,0],[-.39062,-.01875,.00625,.00625,0],[-.36875,-.01875,.0125,.00625,0],[-.34687,-.01875,.01875,.00625,0],[-.31875,-.01875,.0125,.00625,0],[-.28125,-.01875,.0125,.00625,0],[-.2625,-.01875,.0125,.00625,0],[-.23125,-.01875,.0125,.00625,0],[-.19375,-.01875,.0125,.00625,0],[-.1625,-.01875,.0125,.00625,0],[-.1375,-.01875,.0125,.00625,0],[-.10312,-.01875,.00625,.00625,0],[-.08125,-.01875,.0125,.00625,0],[-.04375,-.01875,.0125,.00625,0],[-.02187,-.01875,.00625,.00625,0],[.01562,-.01875,.00625,.00625,0],[.0375,-.01875,.0125,.00625,0],[.07187,-.01875,.00625,.00625,0],[.09375,-.01875,.0125,.00625,0],[.125,-.01875,.0125,.00625,0],[.14375,-.01875,.0125,.00625,0],[.19062,-.01875,.00625,.00625,0],[.24375,-.01875,.0125,.00625,0],[.28125,-.01875,.025,.00625,6316128],[.35938,-.01875,.03125,.00625,14688288],[.37812,-.01875,.00625,.00625,14688256],[.38438,-.01875,.00625,.00625,14704736],[.4,-.01875,.025,.00625,14737632],[.41563,-.01875,.00625,.00625,14712960],[.42188,-.01875,.00625,.00625,14688256],[.42812,-.01875,.00625,.00625,14688288],[-.46875,-.025,.0125,.00625,0],[-.44375,-.025,.0125,.00625,0],[-.40937,-.025,.01875,.00625,0],[-.39062,-.025,.00625,.00625,0],[-.35938,-.025,.03125,.00625,0],[-.325,-.025,.0125,.00625,0],[-.28125,-.025,.0125,.00625,0],[-.2625,-.025,.0125,.00625,0],[-.22812,-.025,.00625,.00625,0],[-.19375,-.025,.0125,.00625,0],[-.1625,-.025,.0125,.00625,0],[-.1375,-.025,.0125,.00625,0],[-.10312,-.025,.00625,.00625,0],[-.08438,-.025,.00625,.00625,0],[-.04375,-.025,.0125,.00625,0],[-.025,-.025,.0125,.00625,0],[.01875,-.025,.0125,.00625,0],[.0375,-.025,.0125,.00625,0],[.07187,-.025,.00625,.00625,0],[.09062,-.025,.00625,.00625,0],[.12812,-.025,.00625,.00625,0],[.15,-.025,.0125,.00625,0],[.19062,-.025,.00625,.00625,0],[.23438,-.025,.03125,.00625,0],[.28125,-.025,.025,.00625,6316128],[.3625,-.025,.025,.00625,14688288],[.37812,-.025,.00625,.00625,14688256],[.38438,-.025,.00625,.00625,14704736],[.4,-.025,.025,.00625,14737632],[.41563,-.025,.00625,.00625,14712960],[.42188,-.025,.00625,.00625,14688256],[.42812,-.025,.00625,.00625,14688288],[-.46875,-.03125,.0125,.00625,0],[-.42812,-.03125,.04375,.00625,0],[-.39062,-.03125,.00625,.00625,0],[-.35938,-.03125,.03125,.00625,0],[-.325,-.03125,.0125,.00625,0],[-.28125,-.03125,.0125,.00625,0],[-.2625,-.03125,.0125,.00625,0],[-.23125,-.03125,.0125,.00625,0],[-.19375,-.03125,.0125,.00625,0],[-.1625,-.03125,.0125,.00625,0],[-.1375,-.03125,.0125,.00625,0],[-.10312,-.03125,.00625,.00625,0],[-.08438,-.03125,.00625,.00625,0],[-.04375,-.03125,.0125,.00625,0],[-.025,-.03125,.0125,.00625,0],[.01875,-.03125,.0125,.00625,0],[.0375,-.03125,.0125,.00625,0],[.07187,-.03125,.00625,.00625,0],[.10938,-.03125,.04375,.00625,0],[.1625,-.03125,.025,.00625,0],[.19062,-.03125,.00625,.00625,0],[.22812,-.03125,.04375,.00625,0],[.28125,-.03125,.025,.00625,6316128],[.36562,-.03125,.01875,.00625,14688288],[.37812,-.03125,.00625,.00625,14680064],[.38438,-.03125,.00625,.00625,14721152],[.4,-.03125,.025,.00625,14737632],[.41563,-.03125,.00625,.00625,14712928],[.42188,-.03125,.00625,.00625,14680064],[.44688,-.03125,.04375,.00625,14688288],[-.46875,-.0375,.0125,.00625,0],[-.44375,-.0375,.0125,.00625,0],[-.39062,-.0375,.00625,.00625,0],[-.36875,-.0375,.0125,.00625,0],[-.34375,-.0375,.0125,.00625,0],[-.32188,-.0375,.00625,.00625,0],[-.28125,-.0375,.0125,.00625,0],[-.2625,-.0375,.0125,.00625,0],[-.22812,-.0375,.00625,.00625,0],[-.19375,-.0375,.0125,.00625,0],[-.1625,-.0375,.0125,.00625,0],[-.1375,-.0375,.0125,.00625,0],[-.10312,-.0375,.00625,.00625,0],[-.08438,-.0375,.00625,.00625,0],[-.04375,-.0375,.0125,.00625,0],[-.025,-.0375,.0125,.00625,0],[.01875,-.0375,.0125,.00625,0],[.0375,-.0375,.0125,.00625,0],[.07187,-.0375,.00625,.00625,0],[.09062,-.0375,.00625,.00625,0],[.16875,-.0375,.0125,.00625,0],[.19062,-.0375,.00625,.00625,0],[.20938,-.0375,.00625,.00625,0],[.24375,-.0375,.0125,.00625,0],[.28125,-.0375,.025,.00625,6316128],[.37188,-.0375,.01875,.00625,14688288],[.38438,-.0375,.00625,.00625,14737600],[.4,-.0375,.025,.00625,14737632],[.41563,-.0375,.00625,.00625,14704704],[.42188,-.0375,.00625,.00625,14688256],[.45312,-.0375,.05625,.00625,14688288],[-.46875,-.04375,.0125,.00625,0],[-.44375,-.04375,.0125,.00625,0],[-.40937,-.04375,.00625,.00625,0],[-.39062,-.04375,.00625,.00625,0],[-.36875,-.04375,.0125,.00625,0],[-.34375,-.04375,.0125,.00625,0],[-.31875,-.04375,.0125,.00625,0],[-.2875,-.04375,.0125,.00625,0],[-.2625,-.04375,.0125,.00625,0],[-.23125,-.04375,.0125,.00625,0],[-.19375,-.04375,.0125,.00625,0],[-.1625,-.04375,.0125,.00625,0],[-.1375,-.04375,.0125,.00625,0],[-.10312,-.04375,.00625,.00625,0],[-.08125,-.04375,.0125,.00625,0],[-.04688,-.04375,.01875,.00625,0],[-.01875,-.04375,.0125,.00625,0],[.0125,-.04375,.0125,.00625,0],[.0375,-.04375,.0125,.00625,0],[.07187,-.04375,.00625,.00625,0],[.09375,-.04375,.0125,.00625,0],[.12812,-.04375,.00625,.00625,0],[.14062,-.04375,.00625,.00625,0],[.17188,-.04375,.00625,.00625,0],[.19062,-.04375,.00625,.00625,0],[.20938,-.04375,.00625,.00625,0],[.24375,-.04375,.0125,.00625,0],[.2875,-.04375,.025,.00625,6316128],[.37812,-.04375,.00625,.00625,14712960],[.39687,-.04375,.03125,.00625,14737632],[.44688,-.04375,.06875,.00625,14688288],[-.46875,-.05,.0125,.00625,0],[-.425,-.05,.0375,.00625,0],[-.39062,-.05,.00625,.00625,0],[-.36875,-.05,.0125,.00625,0],[-.3375,-.05,.0125,.00625,0],[-.30312,-.05,.03125,.00625,0],[-.2625,-.05,.0125,.00625,0],[-.22812,-.05,.00625,.00625,0],[-.19375,-.05,.0125,.00625,0],[-.1625,-.05,.0125,.00625,0],[-.1375,-.05,.0125,.00625,0],[-.10312,-.05,.00625,.00625,0],[-.05937,-.05,.04375,.00625,0],[-.00313,-.05,.03125,.00625,0],[.0375,-.05,.0125,.00625,0],[.07187,-.05,.00625,.00625,0],[.1125,-.05,.0375,.00625,0],[.15625,-.05,.0375,.00625,0],[.19062,-.05,.00625,.00625,0],[.22812,-.05,.04375,.00625,0],[.29063,-.05,.03125,.00625,6316128],[.37812,-.05,.00625,.00625,6324352],[.38438,-.05,.00625,.00625,10526880],[.39062,-.05,.00625,.00625,12632256],[.4,-.05,.0125,.00625,14737632],[.40937,-.05,.00625,.00625,14721184],[.41563,-.05,.00625,.00625,14688256],[.44375,-.05,.05,.00625,14688288],[-.06563,-.05625,.00625,.00625,0],[-.00313,-.05625,.00625,.00625,0],[.1125,-.05625,.0125,.00625,0],[.15937,-.05625,.00625,.00625,0],[.22187,-.05625,.00625,.00625,0],[.29688,-.05625,.03125,.00625,6316128],[.38438,-.05625,.03125,.00625,6316128],[.40313,-.05625,.00625,.00625,8421504],[.40937,-.05625,.00625,.00625,14696512],[.41563,-.05625,.00625,.00625,14688256],[.43438,-.05625,.03125,.00625,14688288],[.30312,-.0625,.04375,.00625,6316128],[.37812,-.0625,.04375,.00625,6316128],[.34375,-.06875,.1125,.00625,6316128],[.34375,-.075,.1,.00625,6316128],[.34063,-.08125,.08125,.00625,6316128],[.34063,-.0875,.05625,.00625,6316128],[-.49688,-.1,.00625,.00625,0],[-.475,-.1,.0125,.00625,0],[-.45312,-.1,.00625,.00625,0],[-.39062,-.1,.00625,.00625,0],[-.375,-.1,.0125,.00625,0],[-.34063,-.1,.00625,.00625,0],[-.30625,-.1,.0125,.00625,0],[-.2125,-.1,.0125,.00625,0],[-.1875,-.1,.0125,.00625,0],[-.16562,-.1,.00625,.00625,0],[-.14375,-.1,.0125,.00625,0],[-.11563,-.1,.00625,.00625,0],[-.49688,-.10625,.00625,.00625,0],[-.48438,-.10625,.00625,.00625,0],[-.4625,-.10625,.0125,.00625,0],[-.42188,-.10625,.01875,.00625,0],[-.40313,-.10625,.00625,.00625,0],[-.38125,-.10625,.0125,.00625,0],[-.35938,-.10625,.00625,.00625,0],[-.34063,-.10625,.00625,.00625,0],[-.27813,-.10625,.00625,.00625,0],[-.24375,-.10625,.0125,.00625,0],[-.21563,-.10625,.00625,.00625,0],[-.17813,-.10625,.00625,.00625,0],[-.15937,-.10625,.00625,.00625,0],[-.13437,-.10625,.00625,.00625,0],[-.11563,-.10625,.00625,.00625,0],[-.49688,-.1125,.00625,.00625,0],[-.45937,-.1125,.00625,.00625,0],[-.42812,-.1125,.00625,.00625,0],[-.41563,-.1125,.00625,.00625,0],[-.35,-.1125,.0125,.00625,0],[-.27813,-.1125,.00625,.00625,0],[-.25938,-.1125,.00625,.00625,0],[-.22812,-.1125,.00625,.00625,0],[-.17188,-.1125,.00625,.00625,0],[-.12812,-.1125,.00625,.00625,0],[-.11563,-.1125,.00625,.00625,0]]},"telkom-uni":{ratio:1.2222222222222223,spans:[[-.18889,.60556,.04444,.01111,14688288],[.26111,.60556,.05556,.01111,10493984],[-.11667,.59444,.18889,.01111,14688288],[.17778,.59444,.17778,.01111,10493984],[.27222,.59444,.01111,.01111,12591136],[.28333,.59444,.01111,.01111,10493984],[-.1,.58333,.22222,.01111,14688288],[.17778,.58333,.22222,.01111,10493984],[-.09444,.57222,.23333,.01111,14688288],[.05,.57222,.01111,.01111,10493984],[.06111,.57222,.01111,.01111,12591136],[.17778,.57222,.22222,.01111,10493984],[-.08889,.56111,.24444,.01111,14688288],[.16111,.56111,.25556,.01111,10493984],[-.08889,.55,.24444,.01111,14688288],[.16111,.55,.25556,.01111,10493984],[-.08889,.53889,.24444,.01111,14688288],[.16111,.53889,.25556,.01111,10493984],[-.08889,.52778,.24444,.01111,14688288],[.16111,.52778,.25556,.01111,10493984],[-.08889,.51667,.24444,.01111,14688288],[.16111,.51667,.25556,.01111,10493984],[-.08889,.50556,.24444,.01111,14688288],[.16111,.50556,.25556,.01111,10493984],[-.08889,.49444,.24444,.01111,14688288],[.16111,.49444,.25556,.01111,10493984],[-.08889,.48333,.24444,.01111,14688288],[.15,.48333,.23333,.01111,10493984],[.27222,.48333,.01111,.01111,12591136],[.28333,.48333,.01111,.01111,10493984],[-.08889,.47222,.24444,.01111,14688288],[.16111,.47222,.25556,.01111,10493984],[-.02222,.46111,.11111,.01111,14688288],[.08889,.46111,.11111,.01111,10493984],[.00556,.45,.05556,.01111,14688288],[.06111,.45,.05556,.01111,10493984],[.01667,.43889,.03333,.01111,14688288],[.05,.43889,.03333,.01111,10493984],[.02222,.42778,.02222,.01111,14688288],[.04444,.42778,.02222,.01111,10493984],[.02778,.41667,.01111,.01111,14688288],[.03889,.41667,.01111,.01111,12591136],[-.13889,.31667,.14444,.01111,8421504],[.21667,.31667,.14444,.01111,8421504],[-.13889,.30556,.14444,.01111,8421504],[.21111,.30556,.15556,.01111,8421504],[-.13333,.29444,.15556,.01111,8421504],[.20556,.29444,.16667,.01111,8421504],[-.13333,.28333,.15556,.01111,8421504],[.20556,.28333,.16667,.01111,8421504],[-.13333,.27222,.15556,.01111,8421504],[.20556,.27222,.16667,.01111,8421504],[-.13333,.26111,.15556,.01111,8421504],[.20556,.26111,.16667,.01111,8421504],[-.13333,.25,.15556,.01111,8421504],[.20556,.25,.16667,.01111,8421504],[-.13333,.23889,.15556,.01111,8421504],[.20556,.23889,.16667,.01111,8421504],[-.13333,.22778,.15556,.01111,8421504],[.20556,.22778,.16667,.01111,8421504],[-.13333,.21667,.15556,.01111,8421504],[.20556,.21667,.16667,.01111,8421504],[-.13333,.20556,.15556,.01111,8421504],[.20556,.20556,.16667,.01111,8421504],[-.13333,.19444,.15556,.01111,8421504],[.20556,.19444,.16667,.01111,8421504],[-.13333,.18333,.15556,.01111,8421504],[.20556,.18333,.16667,.01111,8421504],[-.13333,.17222,.15556,.01111,8421504],[.20556,.17222,.16667,.01111,8421504],[-.13333,.16111,.15556,.01111,8421504],[.20556,.16111,.16667,.01111,8421504],[-.13333,.15,.15556,.01111,8421504],[.20556,.15,.16667,.01111,8421504],[-.13333,.13889,.15556,.01111,8421504],[.20556,.13889,.16667,.01111,8421504],[-.13333,.12778,.15556,.01111,8421504],[.20556,.12778,.16667,.01111,8421504],[-.13333,.11667,.15556,.01111,8421504],[.20556,.11667,.16667,.01111,8421504],[-.13333,.10556,.15556,.01111,8421504],[-.05,.10556,.01111,.01111,6316128],[.2,.10556,.15556,.01111,8421504],[-.13333,.09444,.15556,.01111,8421504],[-.05,.09444,.01111,.01111,6316128],[.11667,.09444,.01111,.01111,6316128],[.2,.09444,.15556,.01111,8421504],[-.13333,.08333,.15556,.01111,8421504],[-.05,.08333,.01111,.01111,6316128],[-.03889,.08333,.01111,.01111,4210752],[.11667,.08333,.01111,.01111,6316128],[.2,.08333,.15556,.01111,8421504],[-.13333,.07222,.15556,.01111,8421504],[-.04444,.07222,.02222,.01111,6316128],[.11111,.07222,.02222,.01111,6316128],[.2,.07222,.15556,.01111,8421504],[-.12778,.06111,.14444,.01111,8421504],[-.05,.06111,.01111,.01111,6316128],[-.03889,.06111,.01111,.01111,4210784],[-.02222,.06111,.02222,.01111,6316128],[.10556,.06111,.03333,.01111,6316128],[.2,.06111,.15556,.01111,8421504],[-.12778,.05,.14444,.01111,8421504],[-.05,.05,.01111,.01111,6316128],[-.03889,.05,.01111,.01111,4210784],[-.01111,.05,.04444,.01111,6316128],[.08333,.05,.03333,.01111,6316128],[.10556,.05,.01111,.01111,4210784],[.11667,.05,.01111,.01111,6316128],[.19444,.05,.14444,.01111,8421504],[-.12778,.03889,.14444,.01111,8421504],[-.05,.03889,.01111,.01111,6316128],[-.03889,.03889,.01111,.01111,4210784],[0,.03889,.06667,.01111,6316128],[.03889,.03889,.01111,.01111,4210784],[.07222,.03889,.05556,.01111,6316128],[.10556,.03889,.01111,.01111,4210784],[.11667,.03889,.01111,.01111,6316128],[.19444,.03889,.14444,.01111,8421504],[-.12222,.02778,.13333,.01111,8421504],[-.05,.02778,.01111,.01111,6316128],[-.03889,.02778,.01111,.01111,4210784],[-.02222,.02778,.02222,.01111,6316128],[.00556,.02778,.03333,.01111,4210784],[.03889,.02778,.03333,.01111,6316128],[.06667,.02778,.02222,.01111,4210784],[.08889,.02778,.02222,.01111,6316128],[.10556,.02778,.01111,.01111,4210784],[.11667,.02778,.01111,.01111,6316128],[.19444,.02778,.14444,.01111,8421504],[-.12222,.01667,.13333,.01111,8421504],[-.05,.01667,.01111,.01111,6316128],[-.03889,.01667,.01111,.01111,4210784],[.03333,.01667,.13333,.01111,6316128],[.10556,.01667,.01111,.01111,4210784],[.11667,.01667,.01111,.01111,6316128],[.18889,.01667,.13333,.01111,8421504],[-.11667,.00556,.12222,.01111,8421504],[-.05,.00556,.01111,.01111,6316128],[-.03889,.00556,.01111,.01111,4210784],[.03333,.00556,.13333,.01111,6316128],[.10556,.00556,.01111,.01111,4210784],[.11667,.00556,.01111,.01111,6316128],[.18333,.00556,.12222,.01111,8421504],[-.11667,-.00556,.12222,.01111,8421504],[-.05,-.00556,.01111,.01111,6316128],[-.03889,-.00556,.01111,.01111,4210784],[.03333,-.00556,.13333,.01111,6316128],[.10556,-.00556,.01111,.01111,4210784],[.11667,-.00556,.01111,.01111,6316128],[.18333,-.00556,.12222,.01111,8421504],[-.11111,-.01667,.11111,.01111,8421504],[-.05,-.01667,.01111,.01111,6316128],[-.03889,-.01667,.01111,.01111,4210784],[.03333,-.01667,.13333,.01111,6316128],[.10556,-.01667,.01111,.01111,4210784],[.11667,-.01667,.01111,.01111,6316128],[.17778,-.01667,.11111,.01111,8421504],[-.10556,-.02778,.1,.01111,8421504],[-.05,-.02778,.01111,.01111,6316128],[-.03889,-.02778,.01111,.01111,4210784],[.03333,-.02778,.13333,.01111,6316128],[.10556,-.02778,.01111,.01111,4210784],[.11667,-.02778,.01111,.01111,6316128],[.17222,-.02778,.1,.01111,8421504],[-.1,-.03889,.08889,.01111,8421504],[-.05,-.03889,.01111,.01111,6316128],[-.03889,-.03889,.01111,.01111,4210784],[.03333,-.03889,.13333,.01111,6316128],[.10556,-.03889,.01111,.01111,4210784],[.11667,-.03889,.01111,.01111,6316128],[.16667,-.03889,.08889,.01111,8421504],[-.09444,-.05,.07778,.01111,8421504],[-.05,-.05,.01111,.01111,6316128],[-.03889,-.05,.01111,.01111,4210784],[.03333,-.05,.13333,.01111,6316128],[.10556,-.05,.01111,.01111,4210784],[.11667,-.05,.01111,.01111,6316128],[.16111,-.05,.07778,.01111,8421504],[-.08889,-.06111,.06667,.01111,8421504],[-.05,-.06111,.01111,.01111,6316128],[-.03889,-.06111,.01111,.01111,4210784],[.03333,-.06111,.13333,.01111,6316128],[.10556,-.06111,.01111,.01111,4210784],[.11667,-.06111,.01111,.01111,6316128],[.15556,-.06111,.06667,.01111,8421504],[-.08333,-.07222,.05556,.01111,8421504],[-.05,-.07222,.01111,.01111,6316128],[-.03889,-.07222,.01111,.01111,4210784],[.03333,-.07222,.13333,.01111,6316128],[.10556,-.07222,.01111,.01111,4210784],[.11667,-.07222,.01111,.01111,6316128],[.15,-.07222,.05556,.01111,8421504],[-.07222,-.08333,.03333,.01111,8421504],[-.05,-.08333,.01111,.01111,6316128],[-.03889,-.08333,.01111,.01111,4210784],[.03333,-.08333,.13333,.01111,6316128],[.10556,-.08333,.01111,.01111,4210784],[.11667,-.08333,.01111,.01111,6316128],[.13889,-.08333,.03333,.01111,8421504],[-.06111,-.09444,.01111,.01111,8421504],[-.02778,-.09444,.05556,.01111,6316128],[.00556,-.09444,.01111,.01111,4210784],[.03333,-.09444,.04444,.01111,6316128],[.06111,-.09444,.01111,.01111,4210784],[.07222,-.09444,.01111,.01111,6316128],[.08333,-.09444,.01111,.01111,4210784],[.10556,-.09444,.03333,.01111,6316128],[.13333,-.09444,.02222,.01111,8421504],[.03333,-.10556,.15556,.01111,6316128],[.03333,-.11667,.06667,.01111,6316128],[-.41667,-.20556,.16667,.01111,2105376],[-.13333,-.20556,.04444,.01111,2105376],[-.04444,-.20556,.04444,.01111,2105376],[-.41111,-.21667,.17778,.01111,2105376],[-.13333,-.21667,.04444,.01111,2105376],[-.04444,-.21667,.04444,.01111,2105376],[-.41111,-.22778,.17778,.01111,2105376],[-.13333,-.22778,.04444,.01111,2105376],[-.04444,-.22778,.04444,.01111,2105376],[-.41111,-.23889,.04444,.01111,2105376],[-.13333,-.23889,.04444,.01111,2105376],[-.04444,-.23889,.04444,.01111,2105376],[-.41111,-.25,.04444,.01111,2105376],[-.13333,-.25,.04444,.01111,2105376],[-.04444,-.25,.04444,.01111,2105376],[-.41111,-.26111,.04444,.01111,2105376],[-.26667,-.26111,.11111,.01111,2105376],[-.13333,-.26111,.04444,.01111,2105376],[-.04444,-.26111,.04444,.01111,2105376],[.05556,-.26111,.04444,.01111,2105376],[.17222,-.26111,.1,.01111,2105376],[.38333,-.26111,.18889,.01111,2105376],[-.41111,-.27222,.04444,.01111,2105376],[-.26667,-.27222,.13333,.01111,2105376],[-.13333,-.27222,.04444,.01111,2105376],[-.04444,-.27222,.04444,.01111,2105376],[.04444,-.27222,.04444,.01111,2105376],[.17778,-.27222,.13333,.01111,2105376],[.38889,-.27222,.2,.01111,2105376],[-.41111,-.28333,.04444,.01111,2105376],[-.26111,-.28333,.14444,.01111,2105376],[-.13333,-.28333,.04444,.01111,2105376],[-.04444,-.28333,.04444,.01111,2105376],[.03333,-.28333,.04444,.01111,2105376],[.17222,-.28333,.14444,.01111,2105376],[.39444,-.28333,.21111,.01111,2105376],[-.41111,-.29444,.04444,.01111,2105376],[-.31111,-.29444,.04444,.01111,2105376],[-.21111,-.29444,.04444,.01111,2105376],[-.13333,-.29444,.04444,.01111,2105376],[-.04444,-.29444,.04444,.01111,2105376],[.02222,-.29444,.04444,.01111,2105376],[.12778,-.29444,.05556,.01111,2105376],[.22222,-.29444,.04444,.01111,2105376],[.31111,-.29444,.04444,.01111,2105376],[.39444,-.29444,.05556,.01111,2105376],[.47222,-.29444,.05556,.01111,2105376],[-.41111,-.30556,.04444,.01111,2105376],[-.31111,-.30556,.04444,.01111,2105376],[-.21111,-.30556,.04444,.01111,2105376],[-.13333,-.30556,.04444,.01111,2105376],[-.04444,-.30556,.04444,.01111,2105376],[.01667,-.30556,.05556,.01111,2105376],[.12222,-.30556,.04444,.01111,2105376],[.22222,-.30556,.04444,.01111,2105376],[.31111,-.30556,.04444,.01111,2105376],[.38889,-.30556,.04444,.01111,2105376],[.47778,-.30556,.04444,.01111,2105376],[-.41111,-.31667,.04444,.01111,2105376],[-.31111,-.31667,.04444,.01111,2105376],[-.21667,-.31667,.05556,.01111,2105376],[-.13333,-.31667,.04444,.01111,2105376],[-.04444,-.31667,.04444,.01111,2105376],[.01111,-.31667,.04444,.01111,2105376],[.12222,-.31667,.04444,.01111,2105376],[.22222,-.31667,.04444,.01111,2105376],[.31111,-.31667,.04444,.01111,2105376],[.39444,-.31667,.05556,.01111,2105376],[.47778,-.31667,.04444,.01111,2105376],[-.41111,-.32778,.04444,.01111,2105376],[-.26111,-.32778,.14444,.01111,2105376],[-.13333,-.32778,.04444,.01111,2105376],[-.02222,-.32778,.08889,.01111,2105376],[.12222,-.32778,.04444,.01111,2105376],[.22222,-.32778,.04444,.01111,2105376],[.31111,-.32778,.04444,.01111,2105376],[.39444,-.32778,.05556,.01111,2105376],[.47778,-.32778,.04444,.01111,2105376],[-.41111,-.33889,.04444,.01111,2105376],[-.26111,-.33889,.14444,.01111,2105376],[-.13333,-.33889,.04444,.01111,2105376],[-.01667,-.33889,.1,.01111,2105376],[.12222,-.33889,.04444,.01111,2105376],[.22222,-.33889,.04444,.01111,2105376],[.31111,-.33889,.04444,.01111,2105376],[.39444,-.33889,.05556,.01111,2105376],[.47778,-.33889,.04444,.01111,2105376],[-.41111,-.35,.04444,.01111,2105376],[-.26667,-.35,.13333,.01111,2105376],[-.13333,-.35,.04444,.01111,2105376],[-.04444,-.35,.04444,.01111,2105376],[.01111,-.35,.04444,.01111,2105376],[.12222,-.35,.04444,.01111,2105376],[.22222,-.35,.04444,.01111,2105376],[.31111,-.35,.04444,.01111,2105376],[.39444,-.35,.05556,.01111,2105376],[.47778,-.35,.04444,.01111,2105376],[-.41111,-.36111,.04444,.01111,2105376],[-.31111,-.36111,.04444,.01111,2105376],[-.13333,-.36111,.04444,.01111,2105376],[-.04444,-.36111,.04444,.01111,2105376],[.01667,-.36111,.05556,.01111,2105376],[.12222,-.36111,.04444,.01111,2105376],[.22222,-.36111,.04444,.01111,2105376],[.31111,-.36111,.04444,.01111,2105376],[.39444,-.36111,.05556,.01111,2105376],[.47778,-.36111,.04444,.01111,2105376],[-.41111,-.37222,.04444,.01111,2105376],[-.31111,-.37222,.04444,.01111,2105376],[-.13333,-.37222,.04444,.01111,2105376],[-.04444,-.37222,.04444,.01111,2105376],[.02778,-.37222,.05556,.01111,2105376],[.12222,-.37222,.04444,.01111,2105376],[.22222,-.37222,.04444,.01111,2105376],[.31111,-.37222,.04444,.01111,2105376],[.39444,-.37222,.05556,.01111,2105376],[.47778,-.37222,.04444,.01111,2105376],[-.41111,-.38333,.04444,.01111,2105376],[-.30556,-.38333,.05556,.01111,2105376],[-.13333,-.38333,.04444,.01111,2105376],[-.04444,-.38333,.04444,.01111,2105376],[.03333,-.38333,.04444,.01111,2105376],[.12778,-.38333,.05556,.01111,2105376],[.21667,-.38333,.05556,.01111,2105376],[.31111,-.38333,.04444,.01111,2105376],[.39444,-.38333,.05556,.01111,2105376],[.47778,-.38333,.04444,.01111,2105376],[-.41111,-.39444,.04444,.01111,2105376],[-.26111,-.39444,.14444,.01111,2105376],[-.13333,-.39444,.04444,.01111,2105376],[-.04444,-.39444,.04444,.01111,2105376],[.03889,-.39444,.05556,.01111,2105376],[.17222,-.39444,.14444,.01111,2105376],[.31111,-.39444,.04444,.01111,2105376],[.38889,-.39444,.04444,.01111,2105376],[.47778,-.39444,.04444,.01111,2105376],[-.41111,-.40556,.04444,.01111,2105376],[-.25556,-.40556,.13333,.01111,2105376],[-.13333,-.40556,.04444,.01111,2105376],[-.04444,-.40556,.04444,.01111,2105376],[.05,-.40556,.05556,.01111,2105376],[.17222,-.40556,.12222,.01111,2105376],[.31111,-.40556,.04444,.01111,2105376],[.39444,-.40556,.05556,.01111,2105376],[.47778,-.40556,.04444,.01111,2105376],[-.41111,-.41667,.04444,.01111,2105376],[-.25,-.41667,.12222,.01111,2105376],[-.12778,-.41667,.03333,.01111,2105376],[-.05,-.41667,.03333,.01111,2105376],[.05556,-.41667,.04444,.01111,2105376],[.17222,-.41667,.1,.01111,2105376],[.31111,-.41667,.04444,.01111,2105376],[.39444,-.41667,.03333,.01111,2105376],[.47778,-.41667,.04444,.01111,2105376],[-.42222,-.46111,.02222,.01111,2105376],[-.35,-.46111,.01111,.01111,2105376],[-.17778,-.46111,.02222,.01111,2105376],[.27778,-.46111,.02222,.01111,2105376],[.34444,-.46111,.02222,.01111,2105376],[-.42222,-.47222,.02222,.01111,2105376],[-.35,-.47222,.01111,.01111,4202528],[-.33889,-.47222,.01111,.01111,2105376],[-.17778,-.47222,.02222,.01111,2105376],[.27778,-.47222,.02222,.01111,2105376],[.34444,-.47222,.02222,.01111,2105376],[-.42222,-.48333,.02222,.01111,2105376],[-.34444,-.48333,.02222,.01111,2105376],[.34444,-.48333,.02222,.01111,2105376],[-.42222,-.49444,.02222,.01111,2105376],[-.34444,-.49444,.02222,.01111,2105376],[-.26667,-.49444,.06667,.01111,2105376],[-.17778,-.49444,.02222,.01111,2105376],[-.13889,-.49444,.01111,.01111,2105376],[-.12778,-.49444,.01111,.01111,4202528],[-.11667,-.49444,.01111,.01111,2105376],[-.05556,-.49444,.02222,.01111,2105376],[.01111,-.49444,.06667,.01111,2105376],[.11667,-.49444,.05556,.01111,2105376],[.2,-.49444,.06667,.01111,2105376],[.27778,-.49444,.02222,.01111,2105376],[.31667,-.49444,.01111,.01111,2105376],[.32778,-.49444,.01111,.01111,4202528],[.35,-.49444,.03333,.01111,2105376],[.37222,-.49444,.01111,.01111,4202528],[.38333,-.49444,.01111,.01111,2105376],[.43333,-.49444,.02222,.01111,2105376],[.48889,-.49444,.02222,.01111,2105376],[-.42222,-.50556,.02222,.01111,2105376],[-.34444,-.50556,.02222,.01111,2105376],[-.28333,-.50556,.03333,.01111,2105376],[-.23889,-.50556,.03333,.01111,2105376],[-.17778,-.50556,.02222,.01111,2105376],[-.12222,-.50556,.02222,.01111,2105376],[-.06667,-.50556,.02222,.01111,2105376],[-.01111,-.50556,.02222,.01111,2105376],[.03889,-.50556,.03333,.01111,2105376],[.10556,-.50556,.03333,.01111,2105376],[.17778,-.50556,.02222,.01111,2105376],[.27778,-.50556,.02222,.01111,2105376],[.35,-.50556,.03333,.01111,2105376],[.43333,-.50556,.02222,.01111,2105376],[.48889,-.50556,.02222,.01111,2105376],[-.42222,-.51667,.02222,.01111,2105376],[-.34444,-.51667,.02222,.01111,2105376],[-.28889,-.51667,.02222,.01111,2105376],[-.23333,-.51667,.02222,.01111,2105376],[-.17778,-.51667,.02222,.01111,2105376],[-.12222,-.51667,.02222,.01111,2105376],[-.06667,-.51667,.02222,.01111,2105376],[-.01111,-.51667,.02222,.01111,2105376],[.04444,-.51667,.02222,.01111,2105376],[.1,-.51667,.02222,.01111,2105376],[.17222,-.51667,.03333,.01111,2105376],[.27778,-.51667,.02222,.01111,2105376],[.34444,-.51667,.02222,.01111,2105376],[.43333,-.51667,.02222,.01111,2105376],[.48889,-.51667,.02222,.01111,2105376],[-.42222,-.52778,.02222,.01111,2105376],[-.34444,-.52778,.02222,.01111,2105376],[-.28889,-.52778,.02222,.01111,2105376],[-.23333,-.52778,.02222,.01111,2105376],[-.17778,-.52778,.02222,.01111,2105376],[-.11667,-.52778,.03333,.01111,2105376],[-.06667,-.52778,.02222,.01111,2105376],[.01667,-.52778,.07778,.01111,2105376],[.1,-.52778,.02222,.01111,2105376],[.2,-.52778,.06667,.01111,2105376],[.27778,-.52778,.02222,.01111,2105376],[.34444,-.52778,.02222,.01111,2105376],[.43333,-.52778,.02222,.01111,2105376],[.48889,-.52778,.02222,.01111,2105376],[-.42222,-.53889,.02222,.01111,2105376],[-.34444,-.53889,.02222,.01111,2105376],[-.28889,-.53889,.02222,.01111,2105376],[-.23333,-.53889,.02222,.01111,2105376],[-.17778,-.53889,.02222,.01111,2105376],[-.11111,-.53889,.02222,.01111,2105376],[-.07778,-.53889,.02222,.01111,2105376],[.01111,-.53889,.06667,.01111,2105376],[.1,-.53889,.02222,.01111,2105376],[.20556,-.53889,.05556,.01111,2105376],[.27778,-.53889,.02222,.01111,2105376],[.34444,-.53889,.02222,.01111,2105376],[.43333,-.53889,.02222,.01111,2105376],[.48889,-.53889,.02222,.01111,2105376],[-.42222,-.55,.02222,.01111,2105376],[-.35,-.55,.03333,.01111,2105376],[-.28889,-.55,.02222,.01111,2105376],[-.23333,-.55,.02222,.01111,2105376],[-.17778,-.55,.02222,.01111,2105376],[-.09444,-.55,.05556,.01111,2105376],[-.01111,-.55,.02222,.01111,2105376],[.1,-.55,.02222,.01111,2105376],[.22778,-.55,.03333,.01111,2105376],[.27778,-.55,.02222,.01111,2105376],[.34444,-.55,.02222,.01111,2105376],[.43333,-.55,.02222,.01111,2105376],[.48889,-.55,.02222,.01111,2105376],[-.38889,-.56111,.08889,.01111,2105376],[-.28889,-.56111,.02222,.01111,2105376],[-.23333,-.56111,.02222,.01111,2105376],[-.17778,-.56111,.02222,.01111,2105376],[-.08889,-.56111,.04444,.01111,2105376],[.01111,-.56111,.06667,.01111,2105376],[.09444,-.56111,.01111,.01111,4202528],[.10556,-.56111,.01111,.01111,2105376],[.2,-.56111,.06667,.01111,2105376],[.27778,-.56111,.02222,.01111,2105376],[.36111,-.56111,.05556,.01111,2105376],[.46111,-.56111,.07778,.01111,2105376],[-.38333,-.57222,.07778,.01111,2105376],[-.28889,-.57222,.02222,.01111,2105376],[-.23333,-.57222,.02222,.01111,2105376],[-.17778,-.57222,.02222,.01111,2105376],[-.09444,-.57222,.03333,.01111,2105376],[.01667,-.57222,.05556,.01111,2105376],[.09444,-.57222,.01111,.01111,2105376],[.19444,-.57222,.05556,.01111,2105376],[.27778,-.57222,.02222,.01111,2105376],[.36667,-.57222,.04444,.01111,2105376],[.46667,-.57222,.06667,.01111,2105376],[.48889,-.58333,.02222,.01111,2105376],[.46667,-.59444,.06667,.01111,2105376],[.45556,-.60556,.06667,.01111,2105376]]},"kb-bank":{ratio:1,spans:[[0,.49545,1,.00909,14737632],[0,.48636,1,.00909,14737632],[0,.47727,1,.00909,14737632],[0,.46818,1,.00909,14737632],[0,.45909,1,.00909,14737632],[0,.45,1,.00909,14737632],[0,.44091,1,.00909,14737632],[0,.43182,1,.00909,14737632],[0,.42273,1,.00909,14737632],[0,.41364,1,.00909,14737632],[0,.40455,1,.00909,14737632],[0,.39545,1,.00909,14737632],[0,.38636,1,.00909,14737632],[0,.37727,1,.00909,14737632],[0,.36818,1,.00909,14737632],[0,.35909,1,.00909,14737632],[0,.35,1,.00909,14737632],[0,.34091,1,.00909,14737632],[0,.33182,1,.00909,14737632],[0,.32273,1,.00909,14737632],[0,.31364,1,.00909,14737632],[0,.30455,1,.00909,14737632],[0,.29545,1,.00909,14737632],[0,.28636,1,.00909,14737632],[0,.27727,1,.00909,14737632],[0,.26818,1,.00909,14737632],[0,.25909,1,.00909,14737632],[0,.25,1,.00909,14737632],[0,.24091,1,.00909,14737632],[0,.23182,1,.00909,14737632],[0,.22273,1,.00909,14737632],[0,.21364,1,.00909,14737632],[0,.20455,1,.00909,14737632],[0,.19545,1,.00909,14737632],[0,.18636,1,.00909,14737632],[0,.17727,1,.00909,14737632],[0,.16818,1,.00909,14737632],[0,.15909,1,.00909,14737632],[0,.15,1,.00909,14737632],[0,.14091,1,.00909,14737632],[0,.13182,1,.00909,14737632],[0,.12273,1,.00909,14737632],[0,.11364,1,.00909,14737632],[0,.10455,1,.00909,14737632],[0,.09545,1,.00909,14737632],[0,.08636,1,.00909,14737632],[0,.07727,1,.00909,14737632],[-.44091,.06818,.11818,.00909,14737632],[-.37727,.06818,.00909,.00909,14737600],[.06364,.06818,.87273,.00909,14737632],[-.44545,.05909,.10909,.00909,14737632],[-.38636,.05909,.00909,.00909,14721088],[-.37727,.05909,.00909,.00909,14721056],[-.35,.05909,.04545,.00909,14737632],[-.32273,.05909,.00909,.00909,14737568],[-.31364,.05909,.00909,.00909,14729344],[.09545,.05909,.80909,.00909,14737632],[-.44545,.05,.10909,.00909,14737632],[-.38636,.05,.00909,.00909,14721024],[-.37727,.05,.00909,.00909,14729312],[-.35455,.05,.03636,.00909,14737632],[-.33182,.05,.00909,.00909,14729280],[-.32273,.05,.00909,.00909,14721024],[-.31364,.05,.00909,.00909,14729312],[-.26364,.05,.09091,.00909,14737632],[-.21364,.05,.00909,.00909,12632256],[-.18636,.05,.04545,.00909,14737632],[-.15455,.05,.01818,.00909,12632256],[-.13636,.05,.01818,.00909,14737632],[-.1,.05,.05455,.00909,12632256],[-.04091,.05,.06364,.00909,14737632],[-.00455,.05,.00909,.00909,14729408],[.02273,.05,.04545,.00909,12632256],[.1,.05,.10909,.00909,14737632],[.15909,.05,.00909,.00909,12632256],[.26364,.05,.2,.00909,14737632],[.36818,.05,.00909,.00909,12632256],[.43636,.05,.12727,.00909,14737632],[-.47273,.04091,.05455,.00909,14737632],[-.44091,.04091,.00909,.00909,14737600],[-.41818,.04091,.03636,.00909,14737632],[-.39545,.04091,.00909,.00909,14737568],[-.38636,.04091,.00909,.00909,14721024],[-.37727,.04091,.00909,.00909,14729344],[-.36364,.04091,.01818,.00909,14737632],[-.35,.04091,.00909,.00909,14737568],[-.33636,.04091,.01818,.00909,14721024],[-.32273,.04091,.00909,.00909,14737568],[-.27273,.04091,.09091,.00909,14737632],[-.22273,.04091,.00909,.00909,10526880],[-.21364,.04091,.00909,.00909,6316096],[-.19091,.04091,.03636,.00909,14737632],[-.16818,.04091,.00909,.00909,10526848],[-.15909,.04091,.00909,.00909,6307904],[-.15,.04091,.00909,.00909,10526880],[-.13636,.04091,.01818,.00909,14737632],[-.12273,.04091,.00909,.00909,8413280],[-.11364,.04091,.00909,.00909,6316096],[-.09545,.04091,.02727,.00909,8421472],[-.07727,.04091,.00909,.00909,8413280],[-.06818,.04091,.00909,.00909,6316096],[-.05909,.04091,.00909,.00909,10518656],[-.03182,.04091,.04545,.00909,14737632],[-.00455,.04091,.00909,.00909,8421504],[.00455,.04091,.00909,.00909,6307904],[.02727,.04091,.03636,.00909,6316128],[.05,.04091,.00909,.00909,6316096],[.05909,.04091,.00909,.00909,12632224],[.10455,.04091,.08182,.00909,14737632],[.15,.04091,.00909,.00909,12632256],[.15909,.04091,.00909,.00909,6307904],[.16818,.04091,.00909,.00909,14737600],[.26818,.04091,.19091,.00909,14737632],[.36818,.04091,.00909,.00909,6316096],[.37727,.04091,.00909,.00909,10526848],[.44091,.04091,.11818,.00909,14737632],[-.47273,.03182,.05455,.00909,14737632],[-.44091,.03182,.00909,.00909,14721056],[-.43182,.03182,.00909,.00909,14721024],[-.42273,.03182,.00909,.00909,14729344],[-.40909,.03182,.01818,.00909,14737632],[-.39545,.03182,.00909,.00909,14729344],[-.38636,.03182,.00909,.00909,14721024],[-.37727,.03182,.00909,.00909,14737568],[-.36818,.03182,.00909,.00909,14737600],[-.35909,.03182,.00909,.00909,14721056],[-.35,.03182,.00909,.00909,14721024],[-.34091,.03182,.00909,.00909,14729312],[-.28182,.03182,.10909,.00909,14737632],[-.22273,.03182,.00909,.00909,10526880],[-.21364,.03182,.00909,.00909,6316128],[-.19545,.03182,.02727,.00909,14737632],[-.17727,.03182,.00909,.00909,8421504],[-.16818,.03182,.00909,.00909,6316096],[-.15909,.03182,.00909,.00909,12632256],[-.14091,.03182,.02727,.00909,14737632],[-.12273,.03182,.00909,.00909,8413280],[-.11364,.03182,.00909,.00909,10518656],[-.09091,.03182,.03636,.00909,14737632],[-.06818,.03182,.00909,.00909,12632256],[-.05909,.03182,.00909,.00909,6307904],[-.05,.03182,.00909,.00909,12632256],[-.02727,.03182,.03636,.00909,14737632],[-.00455,.03182,.00909,.00909,8421504],[.00455,.03182,.00909,.00909,6316128],[.02727,.03182,.03636,.00909,14737632],[.05,.03182,.00909,.00909,8421504],[.05909,.03182,.00909,.00909,6316128],[.10455,.03182,.08182,.00909,14737632],[.15,.03182,.00909,.00909,12632256],[.15909,.03182,.00909,.00909,6316096],[.33182,.03182,.33636,.00909,14737632],[-.47273,.02273,.05455,.00909,14737632],[-.44091,.02273,.00909,.00909,14737600],[-.43182,.02273,.00909,.00909,14729280],[-.42273,.02273,.00909,.00909,14721024],[-.41364,.02273,.00909,.00909,14721056],[-.40455,.02273,.00909,.00909,14737568],[-.39545,.02273,.00909,.00909,14729312],[-.38636,.02273,.00909,.00909,14721024],[-.37727,.02273,.00909,.00909,14729280],[-.36818,.02273,.00909,.00909,14721024],[-.35909,.02273,.00909,.00909,14729280],[-.35,.02273,.00909,.00909,14737600],[-.33636,.02273,.01818,.00909,14737632],[-.31818,.02273,.01818,.00909,14729344],[-.26818,.02273,.08182,.00909,14737632],[-.22273,.02273,.00909,.00909,10526880],[-.21364,.02273,.00909,.00909,6316096],[-.2,.02273,.01818,.00909,14737632],[-.18636,.02273,.00909,.00909,6316128],[-.17727,.02273,.00909,.00909,8413280],[-.15,.02273,.04545,.00909,14737632],[-.12273,.02273,.00909,.00909,8413280],[-.11364,.02273,.00909,.00909,10518656],[-.08636,.02273,.04545,.00909,14737632],[-.05909,.02273,.00909,.00909,6307904],[-.05,.02273,.00909,.00909,12632224],[-.02727,.02273,.03636,.00909,14737632],[-.00455,.02273,.00909,.00909,8421504],[.00455,.02273,.00909,.00909,6316128],[.02727,.02273,.03636,.00909,14737632],[.05,.02273,.00909,.00909,10526880],[.05909,.02273,.00909,.00909,6316096],[.06818,.02273,.00909,.00909,14737632],[.07727,.02273,.00909,.00909,12632256],[.08636,.02273,.00909,.00909,6316128],[.09545,.02273,.00909,.00909,14737600],[.10909,.02273,.01818,.00909,14737632],[.12273,.02273,.00909,.00909,10526880],[.13182,.02273,.00909,.00909,8413280],[.14091,.02273,.00909,.00909,14737632],[.15,.02273,.00909,.00909,12632256],[.15909,.02273,.00909,.00909,6307904],[.16818,.02273,.00909,.00909,14737600],[.18182,.02273,.01818,.00909,14737632],[.19545,.02273,.00909,.00909,10518656],[.20455,.02273,.00909,.00909,6316128],[.21364,.02273,.00909,.00909,12632256],[.22273,.02273,.00909,.00909,14737632],[.23182,.02273,.00909,.00909,10526880],[.24091,.02273,.00909,.00909,6316128],[.25,.02273,.00909,.00909,6316096],[.25909,.02273,.00909,.00909,6316128],[.26818,.02273,.00909,.00909,12632256],[.28182,.02273,.01818,.00909,14737632],[.30455,.02273,.02727,.00909,8421504],[.32273,.02273,.00909,.00909,6316096],[.33182,.02273,.00909,.00909,6316128],[.34091,.02273,.00909,.00909,10526880],[.35455,.02273,.01818,.00909,14737632],[.36818,.02273,.00909,.00909,8421504],[.37727,.02273,.00909,.00909,12624032],[.38636,.02273,.00909,.00909,14737632],[.4,.02273,.01818,.00909,10518656],[.41364,.02273,.00909,.00909,8421504],[.42273,.02273,.00909,.00909,6316128],[.43182,.02273,.00909,.00909,8413280],[.44091,.02273,.00909,.00909,12632256],[.47273,.02273,.05455,.00909,14737632],[-.46364,.01364,.07273,.00909,14737632],[-.42273,.01364,.00909,.00909,14737568],[-.41364,.01364,.00909,.00909,14721056],[-.39545,.01364,.02727,.00909,14721024],[-.37727,.01364,.00909,.00909,14721056],[-.36818,.01364,.00909,.00909,14737568],[-.34545,.01364,.03636,.00909,14737632],[-.32273,.01364,.00909,.00909,14721056],[-.31364,.01364,.00909,.00909,14729280],[-.26818,.01364,.08182,.00909,14737632],[-.22273,.01364,.00909,.00909,10526880],[-.21364,.01364,.00909,.00909,6316128],[-.20455,.01364,.00909,.00909,12632224],[-.19545,.01364,.00909,.00909,6316128],[-.18636,.01364,.00909,.00909,10518656],[-.15455,.01364,.05455,.00909,14737632],[-.12273,.01364,.00909,.00909,8413280],[-.11364,.01364,.00909,.00909,8421504],[-.10455,.01364,.00909,.00909,14737600],[-.09091,.01364,.01818,.00909,14729408],[-.07727,.01364,.00909,.00909,12632256],[-.06818,.01364,.00909,.00909,10518656],[-.05909,.01364,.00909,.00909,8421472],[-.03182,.01364,.04545,.00909,14737632],[-.00455,.01364,.00909,.00909,8421504],[.00455,.01364,.00909,.00909,6316128],[.01364,.01364,.00909,.00909,14729408],[.02727,.01364,.01818,.00909,14737632],[.04091,.01364,.00909,.00909,12632256],[.05,.01364,.00909,.00909,8413280],[.05909,.01364,.00909,.00909,10526848],[.06818,.01364,.00909,.00909,14737632],[.07727,.01364,.00909,.00909,12632256],[.08636,.01364,.00909,.00909,6307904],[.09545,.01364,.00909,.00909,12632256],[.10909,.01364,.01818,.00909,14737632],[.12273,.01364,.00909,.00909,10526880],[.13182,.01364,.00909,.00909,6316096],[.14091,.01364,.00909,.00909,14737632],[.15,.01364,.00909,.00909,12632256],[.15909,.01364,.00909,.00909,6307904],[.17273,.01364,.01818,.00909,14737632],[.18636,.01364,.00909,.00909,8421472],[.19545,.01364,.00909,.00909,6316096],[.20455,.01364,.00909,.00909,12632256],[.21364,.01364,.00909,.00909,14737632],[.22273,.01364,.00909,.00909,10526880],[.23182,.01364,.00909,.00909,6307904],[.24091,.01364,.00909,.00909,10526880],[.25,.01364,.00909,.00909,12632256],[.25909,.01364,.00909,.00909,8421504],[.26818,.01364,.00909,.00909,6307904],[.27727,.01364,.00909,.00909,12632256],[.28636,.01364,.00909,.00909,14737632],[.29545,.01364,.00909,.00909,8421472],[.30455,.01364,.00909,.00909,6316096],[.31364,.01364,.00909,.00909,10526880],[.32273,.01364,.00909,.00909,12632256],[.33182,.01364,.00909,.00909,10526848],[.34091,.01364,.00909,.00909,6307904],[.35,.01364,.00909,.00909,12632256],[.35909,.01364,.00909,.00909,14737632],[.36818,.01364,.00909,.00909,6316096],[.37727,.01364,.00909,.00909,10526848],[.38636,.01364,.00909,.00909,14737632],[.39545,.01364,.00909,.00909,8421472],[.40455,.01364,.00909,.00909,6307904],[.41364,.01364,.00909,.00909,10526848],[.42273,.01364,.00909,.00909,12632256],[.43182,.01364,.00909,.00909,8421472],[.44091,.01364,.00909,.00909,6316096],[.47273,.01364,.05455,.00909,14737632],[-.45455,.00455,.09091,.00909,14737632],[-.40455,.00455,.00909,.00909,14721056],[-.39091,.00455,.01818,.00909,14721024],[-.37727,.00455,.00909,.00909,14729312],[-.35,.00455,.04545,.00909,14737632],[-.32273,.00455,.00909,.00909,14721056],[-.31364,.00455,.00909,.00909,14729312],[-.30455,.00455,.00909,.00909,14729344],[-.29091,.00455,.01818,.00909,14721056],[-.27727,.00455,.00909,.00909,14729312],[-.25,.00455,.04545,.00909,14737632],[-.22273,.00455,.00909,.00909,10526880],[-.21364,.00455,.00909,.00909,6316128],[-.20455,.00455,.00909,.00909,8421504],[-.19545,.00455,.00909,.00909,6307904],[-.18636,.00455,.00909,.00909,12632256],[-.15455,.00455,.05455,.00909,14737632],[-.12273,.00455,.00909,.00909,8421472],[-.11364,.00455,.00909,.00909,6316128],[-.09545,.00455,.02727,.00909,8413280],[-.07727,.00455,.00909,.00909,6316128],[-.06818,.00455,.00909,.00909,6316096],[-.05909,.00455,.00909,.00909,12632256],[-.03182,.00455,.04545,.00909,14737632],[-.00455,.00455,.00909,.00909,8421504],[.00455,.00455,.00909,.00909,6316096],[.01364,.00455,.00909,.00909,6316128],[.02273,.00455,.00909,.00909,6316096],[.03182,.00455,.00909,.00909,6316128],[.04545,.00455,.01818,.00909,6316096],[.05909,.00455,.00909,.00909,12632256],[.06818,.00455,.00909,.00909,14737632],[.07727,.00455,.00909,.00909,12632256],[.08636,.00455,.00909,.00909,6316096],[.09545,.00455,.00909,.00909,14729408],[.10909,.00455,.01818,.00909,14737632],[.12273,.00455,.00909,.00909,10526880],[.13182,.00455,.00909,.00909,6316096],[.14091,.00455,.00909,.00909,14737632],[.15,.00455,.00909,.00909,12632256],[.15909,.00455,.00909,.00909,6316096],[.16818,.00455,.00909,.00909,12632256],[.17727,.00455,.00909,.00909,8421504],[.18636,.00455,.00909,.00909,6316128],[.19545,.00455,.00909,.00909,14737600],[.20909,.00455,.01818,.00909,14737632],[.22273,.00455,.00909,.00909,6316128],[.23182,.00455,.00909,.00909,10518656],[.25,.00455,.02727,.00909,14737632],[.26818,.00455,.00909,.00909,8413280],[.27727,.00455,.00909,.00909,8421504],[.28636,.00455,.00909,.00909,14737632],[.29545,.00455,.00909,.00909,8413280],[.30455,.00455,.00909,.00909,8421504],[.32273,.00455,.02727,.00909,14737632],[.34091,.00455,.00909,.00909,6316128],[.35,.00455,.00909,.00909,10526848],[.35909,.00455,.00909,.00909,14737632],[.36818,.00455,.00909,.00909,6316128],[.37727,.00455,.00909,.00909,10526880],[.38636,.00455,.00909,.00909,14737632],[.4,.00455,.01818,.00909,8421472],[.42273,.00455,.02727,.00909,14737632],[.44091,.00455,.00909,.00909,6316096],[.45,.00455,.00909,.00909,12624032],[.47727,.00455,.04545,.00909,14737632],[-.46364,-.00455,.07273,.00909,14737632],[-.42273,-.00455,.00909,.00909,14737568],[-.41364,-.00455,.00909,.00909,14721056],[-.40455,-.00455,.00909,.00909,14729280],[-.39545,-.00455,.00909,.00909,14721088],[-.38182,-.00455,.01818,.00909,14721024],[-.36818,-.00455,.00909,.00909,14721056],[-.35909,-.00455,.00909,.00909,14737600],[-.34091,-.00455,.02727,.00909,14737632],[-.32273,-.00455,.00909,.00909,14721056],[-.31364,-.00455,.00909,.00909,14721024],[-.30455,-.00455,.00909,.00909,14721056],[-.29091,-.00455,.01818,.00909,14737568],[-.27727,-.00455,.00909,.00909,14721024],[-.26818,-.00455,.00909,.00909,14729280],[-.24545,-.00455,.03636,.00909,14737632],[-.22273,-.00455,.00909,.00909,10526880],[-.21364,-.00455,.00909,.00909,6316096],[-.20455,-.00455,.00909,.00909,14737632],[-.19545,-.00455,.00909,.00909,10526880],[-.18636,-.00455,.00909,.00909,6307904],[-.17727,-.00455,.00909,.00909,10526880],[-.15,-.00455,.04545,.00909,14737632],[-.12273,-.00455,.00909,.00909,8413280],[-.11364,-.00455,.00909,.00909,8421504],[-.09091,-.00455,.03636,.00909,14737632],[-.06818,-.00455,.00909,.00909,12632224],[-.05909,-.00455,.00909,.00909,6316096],[-.05,-.00455,.00909,.00909,12624032],[-.02727,-.00455,.03636,.00909,14737632],[-.00455,-.00455,.00909,.00909,8421504],[.00455,-.00455,.00909,.00909,6316128],[.01364,-.00455,.00909,.00909,14737600],[.02727,-.00455,.01818,.00909,14737632],[.04091,-.00455,.00909,.00909,12632256],[.05,-.00455,.00909,.00909,8421504],[.05909,-.00455,.00909,.00909,6316096],[.06818,-.00455,.00909,.00909,14737632],[.07727,-.00455,.00909,.00909,12632256],[.08636,-.00455,.00909,.00909,6307904],[.09545,-.00455,.00909,.00909,14729408],[.10909,-.00455,.01818,.00909,14737632],[.12273,-.00455,.00909,.00909,10526880],[.13182,-.00455,.00909,.00909,6316096],[.14091,-.00455,.00909,.00909,14737632],[.15,-.00455,.00909,.00909,12632256],[.15909,-.00455,.00909,.00909,6316096],[.16818,-.00455,.00909,.00909,8421472],[.17727,-.00455,.00909,.00909,6307904],[.18636,-.00455,.00909,.00909,12632256],[.20455,-.00455,.02727,.00909,14737632],[.22273,-.00455,.00909,.00909,6316096],[.23182,-.00455,.00909,.00909,12624032],[.25,-.00455,.02727,.00909,14737632],[.26818,-.00455,.00909,.00909,10518656],[.27727,-.00455,.00909,.00909,8413280],[.28636,-.00455,.00909,.00909,14737632],[.29545,-.00455,.00909,.00909,8413280],[.30455,-.00455,.00909,.00909,8421504],[.32273,-.00455,.02727,.00909,14737632],[.34091,-.00455,.00909,.00909,8421472],[.35,-.00455,.00909,.00909,8421504],[.35909,-.00455,.00909,.00909,14737632],[.36818,-.00455,.00909,.00909,6316128],[.37727,-.00455,.00909,.00909,10526880],[.38636,-.00455,.00909,.00909,14737632],[.39545,-.00455,.00909,.00909,8413280],[.40455,-.00455,.00909,.00909,8421504],[.42273,-.00455,.02727,.00909,14737632],[.44091,-.00455,.00909,.00909,6316096],[.45,-.00455,.00909,.00909,10526880],[.47727,-.00455,.04545,.00909,14737632],[-.46818,-.01364,.06364,.00909,14737632],[-.43182,-.01364,.00909,.00909,14729280],[-.42273,-.01364,.00909,.00909,14721056],[-.41364,-.01364,.00909,.00909,14729376],[-.40455,-.01364,.00909,.00909,14737632],[-.39545,-.01364,.00909,.00909,14729312],[-.38636,-.01364,.00909,.00909,14721024],[-.37727,-.01364,.00909,.00909,14737568],[-.36818,-.01364,.00909,.00909,14721056],[-.35909,-.01364,.00909,.00909,14721024],[-.35,-.01364,.00909,.00909,14729344],[-.33636,-.01364,.01818,.00909,14737632],[-.31818,-.01364,.01818,.00909,14721024],[-.29545,-.01364,.02727,.00909,14737632],[-.27273,-.01364,.01818,.00909,14721056],[-.24545,-.01364,.03636,.00909,14737632],[-.22273,-.01364,.00909,.00909,10526880],[-.21364,-.01364,.00909,.00909,6316096],[-.2,-.01364,.01818,.00909,14737632],[-.18636,-.01364,.00909,.00909,10526880],[-.17727,-.01364,.00909,.00909,6307904],[-.16818,-.01364,.00909,.00909,10526880],[-.14545,-.01364,.03636,.00909,14737632],[-.12273,-.01364,.00909,.00909,8413280],[-.11364,-.01364,.00909,.00909,10518656],[-.08636,-.01364,.04545,.00909,14737632],[-.05455,-.01364,.01818,.00909,8421472],[-.02727,-.01364,.03636,.00909,14737632],[-.00455,-.01364,.00909,.00909,8421504],[.00455,-.01364,.00909,.00909,6316128],[.03182,-.01364,.04545,.00909,14737632],[.05909,-.01364,.00909,.00909,6307904],[.07273,-.01364,.01818,.00909,12632256],[.08636,-.01364,.00909,.00909,6307904],[.09545,-.01364,.00909,.00909,14729408],[.10909,-.01364,.01818,.00909,14737632],[.12273,-.01364,.00909,.00909,10526880],[.13182,-.01364,.00909,.00909,6316096],[.14091,-.01364,.00909,.00909,14737632],[.15,-.01364,.00909,.00909,12632256],[.15909,-.01364,.00909,.00909,6316096],[.16818,-.01364,.00909,.00909,12632256],[.17727,-.01364,.00909,.00909,8421504],[.18636,-.01364,.00909,.00909,6316128],[.20455,-.01364,.02727,.00909,14737632],[.22273,-.01364,.00909,.00909,6316096],[.23182,-.01364,.00909,.00909,10526880],[.25,-.01364,.02727,.00909,14737632],[.26818,-.01364,.00909,.00909,8421504],[.27727,-.01364,.00909,.00909,8413280],[.28636,-.01364,.00909,.00909,14737632],[.29545,-.01364,.00909,.00909,8413280],[.30455,-.01364,.00909,.00909,10518656],[.32273,-.01364,.02727,.00909,14737632],[.34091,-.01364,.00909,.00909,8421472],[.35,-.01364,.00909,.00909,8421504],[.35909,-.01364,.00909,.00909,14737632],[.36818,-.01364,.00909,.00909,6316128],[.37727,-.01364,.00909,.00909,10526880],[.38636,-.01364,.00909,.00909,14737632],[.39545,-.01364,.00909,.00909,8413280],[.40455,-.01364,.00909,.00909,8421504],[.42273,-.01364,.02727,.00909,14737632],[.44091,-.01364,.00909,.00909,6316096],[.45,-.01364,.00909,.00909,10526880],[.47727,-.01364,.04545,.00909,14737632],[-.47727,-.02273,.04545,.00909,14737632],[-.45,-.02273,.00909,.00909,14737600],[-.44091,-.02273,.00909,.00909,14721056],[-.43182,-.02273,.00909,.00909,14729312],[-.41364,-.02273,.02727,.00909,14737632],[-.39545,-.02273,.00909,.00909,14729312],[-.38636,-.02273,.00909,.00909,14721024],[-.37273,-.02273,.01818,.00909,14737632],[-.35909,-.02273,.00909,.00909,14729312],[-.35,-.02273,.00909,.00909,14721024],[-.34091,-.02273,.00909,.00909,14721056],[-.33182,-.02273,.00909,.00909,14737568],[-.32273,-.02273,.00909,.00909,14729280],[-.31364,-.02273,.00909,.00909,14729344],[-.3,-.02273,.01818,.00909,14737632],[-.28636,-.02273,.00909,.00909,14729344],[-.27727,-.02273,.00909,.00909,14721024],[-.26818,-.02273,.00909,.00909,14737568],[-.24545,-.02273,.03636,.00909,14737632],[-.22273,-.02273,.00909,.00909,10526880],[-.21364,-.02273,.00909,.00909,6316128],[-.19545,-.02273,.02727,.00909,14737632],[-.17727,-.02273,.00909,.00909,12624032],[-.16818,-.02273,.00909,.00909,6307904],[-.15909,-.02273,.00909,.00909,10518656],[-.14091,-.02273,.02727,.00909,14737632],[-.12273,-.02273,.00909,.00909,8413280],[-.11364,-.02273,.00909,.00909,10518656],[-.08636,-.02273,.04545,.00909,14737632],[-.05909,-.02273,.00909,.00909,6316128],[-.05,-.02273,.00909,.00909,8421504],[-.02727,-.02273,.03636,.00909,14737632],[-.00455,-.02273,.00909,.00909,8421504],[.00455,-.02273,.00909,.00909,6316128],[.02727,-.02273,.03636,.00909,14737632],[.05,-.02273,.00909,.00909,10526880],[.05909,-.02273,.00909,.00909,6307904],[.06818,-.02273,.00909,.00909,12632256],[.07727,-.02273,.00909,.00909,14737632],[.08636,-.02273,.00909,.00909,6307904],[.09545,-.02273,.00909,.00909,10526880],[.10909,-.02273,.01818,.00909,14737632],[.12273,-.02273,.00909,.00909,8421472],[.13182,-.02273,.00909,.00909,6316128],[.14091,-.02273,.00909,.00909,14737632],[.15,-.02273,.00909,.00909,12632256],[.15909,-.02273,.00909,.00909,6316096],[.17273,-.02273,.01818,.00909,14737632],[.18636,-.02273,.00909,.00909,8413280],[.19545,-.02273,.00909,.00909,6316128],[.20909,-.02273,.01818,.00909,14737632],[.22273,-.02273,.00909,.00909,8421504],[.23182,-.02273,.00909,.00909,6316128],[.24545,-.02273,.01818,.00909,14737632],[.25909,-.02273,.00909,.00909,12632256],[.26818,-.02273,.00909,.00909,6307904],[.27727,-.02273,.00909,.00909,10526880],[.28636,-.02273,.00909,.00909,14737632],[.29545,-.02273,.00909,.00909,8421472],[.30455,-.02273,.00909,.00909,8413280],[.32273,-.02273,.02727,.00909,14737632],[.34091,-.02273,.00909,.00909,6307904],[.35,-.02273,.00909,.00909,10526880],[.35909,-.02273,.00909,.00909,14737632],[.36818,-.02273,.00909,.00909,6316128],[.37727,-.02273,.00909,.00909,10526880],[.38636,-.02273,.00909,.00909,14737632],[.39545,-.02273,.00909,.00909,8421472],[.40455,-.02273,.00909,.00909,8421504],[.42273,-.02273,.02727,.00909,14737632],[.44091,-.02273,.00909,.00909,6316096],[.45,-.02273,.00909,.00909,10526880],[.47727,-.02273,.04545,.00909,14737632],[-.45,-.03182,.1,.00909,14737632],[-.39545,-.03182,.00909,.00909,14729312],[-.38636,-.03182,.00909,.00909,14721024],[-.37727,-.03182,.00909,.00909,14737600],[-.36364,-.03182,.01818,.00909,14737632],[-.35,-.03182,.00909,.00909,14737600],[-.34091,-.03182,.00909,.00909,14729280],[-.33182,-.03182,.00909,.00909,14721024],[-.32273,-.03182,.00909,.00909,14729312],[-.31364,-.03182,.00909,.00909,14737568],[-.30455,-.03182,.00909,.00909,14729312],[-.29091,-.03182,.01818,.00909,14721056],[-.27727,-.03182,.00909,.00909,14737568],[-.25,-.03182,.04545,.00909,14737632],[-.22273,-.03182,.00909,.00909,10526880],[-.21364,-.03182,.00909,.00909,6307904],[-.19091,-.03182,.03636,.00909,14737632],[-.16818,-.03182,.00909,.00909,12632256],[-.15909,-.03182,.00909,.00909,6307904],[-.15,-.03182,.00909,.00909,8421472],[-.13636,-.03182,.01818,.00909,14737632],[-.11818,-.03182,.01818,.00909,6316128],[-.10455,-.03182,.00909,.00909,10526848],[-.09091,-.03182,.01818,.00909,10518656],[-.07727,-.03182,.00909,.00909,8421504],[-.06364,-.03182,.01818,.00909,6316128],[-.05,-.03182,.00909,.00909,14729408],[-.02727,-.03182,.03636,.00909,14737632],[-.00455,-.03182,.00909,.00909,8421504],[.00455,-.03182,.00909,.00909,6307904],[.02273,-.03182,.02727,.00909,8421504],[.04091,-.03182,.00909,.00909,8413280],[.05,-.03182,.00909,.00909,6307904],[.05909,-.03182,.00909,.00909,8421504],[.07273,-.03182,.01818,.00909,14737632],[.08636,-.03182,.00909,.00909,8421504],[.09545,-.03182,.00909,.00909,6307904],[.10455,-.03182,.00909,.00909,8421472],[.11364,-.03182,.00909,.00909,8413280],[.12727,-.03182,.01818,.00909,6316096],[.14091,-.03182,.00909,.00909,14737632],[.15,-.03182,.00909,.00909,12632256],[.15909,-.03182,.00909,.00909,6307904],[.16818,-.03182,.00909,.00909,14729408],[.18182,-.03182,.01818,.00909,14737632],[.19545,-.03182,.00909,.00909,6316128],[.20455,-.03182,.00909,.00909,6316096],[.21364,-.03182,.00909,.00909,14729408],[.22273,-.03182,.00909,.00909,14737632],[.23182,-.03182,.00909,.00909,6316128],[.24091,-.03182,.00909,.00909,6316096],[.25,-.03182,.00909,.00909,8421472],[.25909,-.03182,.00909,.00909,6316096],[.26818,-.03182,.00909,.00909,8421472],[.28182,-.03182,.01818,.00909,14737632],[.29545,-.03182,.00909,.00909,8421472],[.30455,-.03182,.00909,.00909,6316096],[.31364,-.03182,.00909,.00909,6316128],[.32273,-.03182,.00909,.00909,8421472],[.33182,-.03182,.00909,.00909,6316096],[.34091,-.03182,.00909,.00909,8413280],[.35455,-.03182,.01818,.00909,14737632],[.36818,-.03182,.00909,.00909,6316096],[.37727,-.03182,.00909,.00909,10526848],[.38636,-.03182,.00909,.00909,14737632],[.39545,-.03182,.00909,.00909,8413280],[.40455,-.03182,.00909,.00909,8421504],[.42273,-.03182,.02727,.00909,14737632],[.44091,-.03182,.00909,.00909,6307904],[.45,-.03182,.00909,.00909,10526880],[.47727,-.03182,.04545,.00909,14737632],[-.45,-.04091,.1,.00909,14737632],[-.39545,-.04091,.00909,.00909,14729344],[-.38636,-.04091,.00909,.00909,14721024],[-.37727,-.04091,.00909,.00909,14737600],[-.35455,-.04091,.03636,.00909,14737632],[-.33182,-.04091,.00909,.00909,14737568],[-.32273,-.04091,.00909,.00909,14721056],[-.31364,-.04091,.00909,.00909,14721024],[-.30455,-.04091,.00909,.00909,14729312],[-.29545,-.04091,.00909,.00909,14737568],[-.25909,-.04091,.06364,.00909,14737632],[-.22273,-.04091,.00909,.00909,12632256],[-.21364,-.04091,.00909,.00909,10526880],[-.18636,-.04091,.04545,.00909,14737632],[-.15909,-.04091,.00909,.00909,12632256],[-.15,-.04091,.00909,.00909,10526848],[-.14091,-.04091,.00909,.00909,12632256],[-.13182,-.04091,.00909,.00909,14737632],[-.12273,-.04091,.00909,.00909,12624032],[-.09545,-.04091,.04545,.00909,10526880],[-.06818,-.04091,.00909,.00909,12632224],[-.03636,-.04091,.05455,.00909,14737632],[-.00455,-.04091,.00909,.00909,12632256],[.02273,-.04091,.04545,.00909,10526880],[.05,-.04091,.00909,.00909,12632256],[.07273,-.04091,.03636,.00909,14737632],[.09545,-.04091,.00909,.00909,12632224],[.10455,-.04091,.00909,.00909,10526848],[.11818,-.04091,.01818,.00909,12632256],[.13182,-.04091,.00909,.00909,12632224],[.14545,-.04091,.01818,.00909,14737632],[.15909,-.04091,.00909,.00909,10526880],[.18182,-.04091,.03636,.00909,14737632],[.20455,-.04091,.00909,.00909,10526880],[.21364,-.04091,.00909,.00909,12624032],[.22727,-.04091,.01818,.00909,14737632],[.24091,-.04091,.00909,.00909,10526880],[.25,-.04091,.00909,.00909,10526848],[.25909,-.04091,.00909,.00909,12632224],[.27727,-.04091,.02727,.00909,14737632],[.29545,-.04091,.00909,.00909,8413280],[.30455,-.04091,.00909,.00909,10518656],[.31364,-.04091,.00909,.00909,12632256],[.32273,-.04091,.00909,.00909,10526848],[.33182,-.04091,.00909,.00909,10526880],[.35,-.04091,.02727,.00909,14737632],[.36818,-.04091,.00909,.00909,10526880],[.37727,-.04091,.00909,.00909,12632256],[.38636,-.04091,.00909,.00909,14737632],[.39545,-.04091,.00909,.00909,12624032],[.40455,-.04091,.00909,.00909,12632256],[.42273,-.04091,.02727,.00909,14737632],[.44091,-.04091,.00909,.00909,10526880],[.45,-.04091,.00909,.00909,12632256],[.47727,-.04091,.04545,.00909,14737632],[-.45,-.05,.1,.00909,14737632],[-.39545,-.05,.00909,.00909,14737600],[-.38636,-.05,.00909,.00909,14721024],[-.37727,-.05,.00909,.00909,14737568],[-.04091,-.05,.66364,.00909,14737632],[.29545,-.05,.00909,.00909,8413280],[.30455,-.05,.00909,.00909,8421504],[.40455,-.05,.19091,.00909,14737632],[-.44545,-.05909,.10909,.00909,14737632],[-.38636,-.05909,.00909,.00909,14721056],[-.37727,-.05909,.00909,.00909,14737568],[-.04091,-.05909,.66364,.00909,14737632],[.29545,-.05909,.00909,.00909,10518656],[.30455,-.05909,.00909,.00909,12632256],[.40455,-.05909,.19091,.00909,14737632],[0,-.06818,1,.00909,14737632],[0,-.07727,1,.00909,14737632],[0,-.08636,1,.00909,14737632],[0,-.09545,1,.00909,14737632],[0,-.10455,1,.00909,14737632],[0,-.11364,1,.00909,14737632],[0,-.12273,1,.00909,14737632],[0,-.13182,1,.00909,14737632],[0,-.14091,1,.00909,14737632],[0,-.15,1,.00909,14737632],[0,-.15909,1,.00909,14737632],[0,-.16818,1,.00909,14737632],[0,-.17727,1,.00909,14737632],[0,-.18636,1,.00909,14737632],[0,-.19545,1,.00909,14737632],[0,-.20455,1,.00909,14737632],[0,-.21364,1,.00909,14737632],[0,-.22273,1,.00909,14737632],[0,-.23182,1,.00909,14737632],[0,-.24091,1,.00909,14737632],[0,-.25,1,.00909,14737632],[0,-.25909,1,.00909,14737632],[0,-.26818,1,.00909,14737632],[0,-.27727,1,.00909,14737632],[0,-.28636,1,.00909,14737632],[0,-.29545,1,.00909,14737632],[0,-.30455,1,.00909,14737632],[0,-.31364,1,.00909,14737632],[0,-.32273,1,.00909,14737632],[0,-.33182,1,.00909,14737632],[0,-.34091,1,.00909,14737632],[0,-.35,1,.00909,14737632],[0,-.35909,1,.00909,14737632],[0,-.36818,1,.00909,14737632],[0,-.37727,1,.00909,14737632],[0,-.38636,1,.00909,14737632],[0,-.39545,1,.00909,14737632],[0,-.40455,1,.00909,14737632],[0,-.41364,1,.00909,14737632],[0,-.42273,1,.00909,14737632],[0,-.43182,1,.00909,14737632],[0,-.44091,1,.00909,14737632],[0,-.45,1,.00909,14737632],[0,-.45909,1,.00909,14737632],[0,-.46818,1,.00909,14737632],[0,-.47727,1,.00909,14737632],[0,-.48636,1,.00909,14737632],[0,-.49545,1,.00909,14737632]]},mediarumu:{ratio:.6125,spans:[[-.22187,.30312,.00625,.00625,6332512],[-.25312,.29688,.00625,.00625,8437856],[-.24375,.29688,.0125,.00625,12640384],[-.225,.29688,.025,.00625,12640352],[-.20938,.29688,.00625,.00625,14737536],[-.20312,.29688,.00625,.00625,12640384],[-.19687,.29688,.00625,.00625,12640352],[-.19062,.29688,.00625,.00625,10535008],[-.27187,.29063,.00625,.00625,12640384],[-.26562,.29063,.00625,.00625,10535008],[-.25938,.29063,.00625,.00625,14737536],[-.25312,.29063,.00625,.00625,12640384],[-.22187,.29063,.05625,.00625,12640352],[-.1875,.29063,.0125,.00625,12640384],[-.17813,.29063,.00625,.00625,10535008],[-.275,.28437,.0125,.00625,12640384],[-.225,.28437,.0875,.00625,12640352],[-.17188,.28437,.01875,.00625,12640384],[-.29063,.27813,.00625,.00625,8429664],[-.28437,.27813,.00625,.00625,12640384],[-.27813,.27813,.00625,.00625,14737504],[-.23125,.27813,.0875,.00625,12640352],[-.18438,.27813,.00625,.00625,14737504],[-.175,.27813,.0125,.00625,12640352],[-.1625,.27813,.0125,.00625,12640384],[-.29688,.27187,.00625,.00625,8437856],[-.29063,.27187,.00625,.00625,12640384],[-.2375,.27187,.1,.00625,12640352],[-.18125,.27187,.0125,.00625,14737504],[-.16562,.27187,.01875,.00625,12640352],[-.15313,.27187,.00625,.00625,12640384],[-.30312,.26562,.00625,.00625,8437856],[-.29688,.26562,.00625,.00625,12640384],[-.29063,.26562,.00625,.00625,14737504],[-.21875,.26562,.1375,.00625,12640352],[-.14688,.26562,.00625,.00625,12640384],[-.30312,.25938,.00625,.00625,12640384],[-.29688,.25938,.00625,.00625,12640352],[-.29063,.25938,.00625,.00625,14737504],[-.21875,.25938,.1375,.00625,12640352],[-.14688,.25938,.00625,.00625,14737536],[-.14062,.25938,.00625,.00625,10543232],[-.30625,.25312,.0125,.00625,12640384],[-.22187,.25312,.15625,.00625,12640352],[-.14062,.25312,.00625,.00625,12640384],[-.13437,.25312,.00625,.00625,10543232],[-.31562,.24688,.00625,.00625,8437856],[-.30938,.24688,.00625,.00625,12640384],[-.2375,.24688,.1375,.00625,12640352],[-.16562,.24688,.00625,.00625,12640320],[-.15,.24688,.025,.00625,12640352],[-.13437,.24688,.00625,.00625,12640384],[-.31562,.24063,.00625,.00625,12640384],[-.24063,.24063,.14375,.00625,12640352],[-.16562,.24063,.00625,.00625,12640320],[-.15,.24063,.025,.00625,12640352],[-.13437,.24063,.00625,.00625,12640384],[-.12812,.24063,.00625,.00625,10535008],[-.32188,.23438,.00625,.00625,8437856],[-.3,.23438,.0375,.00625,12640352],[-.27813,.23438,.00625,.00625,14737504],[-.20312,.23438,.14375,.00625,12640352],[-.12812,.23438,.00625,.00625,12640384],[-.32812,.22812,.00625,.00625,6324288],[-.32188,.22812,.00625,.00625,12640384],[-.23125,.22812,.175,.00625,12640352],[-.14062,.22812,.00625,.00625,14737504],[-.13437,.22812,.00625,.00625,12640352],[-.12812,.22812,.00625,.00625,12640384],[-.12187,.22812,.00625,.00625,8437856],[-.32812,.22187,.00625,.00625,10535008],[-.23125,.22187,.1875,.00625,12640352],[-.13437,.22187,.00625,.00625,14737504],[-.12812,.22187,.00625,.00625,12640352],[-.12187,.22187,.00625,.00625,10543200],[-.33437,.21563,.00625,.00625,6324288],[-.32812,.21563,.00625,.00625,12640352],[-.32188,.21563,.00625,.00625,14737504],[-.22812,.21563,.18125,.00625,12640352],[-.13437,.21563,.00625,.00625,14737504],[-.12812,.21563,.00625,.00625,12640352],[-.12187,.21563,.00625,.00625,12640384],[.12187,.21563,.00625,.00625,6332480],[.12812,.21563,.00625,.00625,10535008],[.1375,.21563,.0125,.00625,12640384],[.15313,.21563,.01875,.00625,12640352],[.16562,.21563,.00625,.00625,12640384],[.17188,.21563,.00625,.00625,12640352],[.17813,.21563,.00625,.00625,10535008],[.18438,.21563,.00625,.00625,6332480],[-.33437,.20938,.00625,.00625,10543200],[-.23438,.20938,.19375,.00625,12640352],[-.13437,.20938,.00625,.00625,14737504],[-.12812,.20938,.00625,.00625,12640352],[-.12187,.20938,.00625,.00625,12640384],[.10938,.20938,.00625,.00625,8437856],[.11875,.20938,.0125,.00625,12640384],[.15313,.20938,.05625,.00625,12640352],[.1875,.20938,.0125,.00625,12640384],[.19687,.20938,.00625,.00625,10543200],[-.33437,.20312,.00625,.00625,12640384],[-.32812,.20312,.00625,.00625,14737504],[-.22187,.20312,.20625,.00625,12640352],[-.11563,.20312,.00625,.00625,8429664],[.09688,.20312,.00625,.00625,10543232],[.10312,.20312,.00625,.00625,12640384],[.11563,.20312,.01875,.00625,12640352],[.13437,.20312,.01875,.00625,14737504],[.15,.20312,.0125,.00625,12640352],[.1625,.20312,.0125,.00625,14737504],[.18125,.20312,.025,.00625,12640352],[.19687,.20312,.00625,.00625,14737536],[.20625,.20312,.0125,.00625,12640384],[-.34063,.19687,.00625,.00625,10535008],[-.33437,.19687,.00625,.00625,14737536],[-.32812,.19687,.00625,.00625,12640352],[-.32188,.19687,.00625,.00625,14737504],[-.22187,.19687,.19375,.00625,12640352],[-.12187,.19687,.00625,.00625,12640384],[-.11563,.19687,.00625,.00625,10535040],[.08438,.19687,.00625,.00625,6332480],[.09375,.19687,.0125,.00625,12640384],[.15313,.19687,.10625,.00625,12640352],[.20938,.19687,.00625,.00625,14737536],[.21563,.19687,.00625,.00625,10543200],[-.34063,.19062,.00625,.00625,12640384],[-.33437,.19062,.00625,.00625,12640352],[-.32812,.19062,.00625,.00625,14737504],[-.225,.19062,.2,.00625,12640352],[-.11875,.19062,.0125,.00625,12640384],[.07812,.19062,.00625,.00625,6332480],[.08438,.19062,.00625,.00625,12640384],[.09062,.19062,.00625,.00625,14737536],[.09688,.19062,.00625,.00625,12640352],[.10312,.19062,.00625,.00625,14737504],[.1625,.19062,.1125,.00625,12640352],[.22187,.19062,.00625,.00625,12640384],[-.34687,.18438,.00625,.00625,8429664],[-.34063,.18438,.00625,.00625,12640384],[-.225,.18438,.225,.00625,12640352],[.07187,.18438,.00625,.00625,6332480],[.07812,.18438,.00625,.00625,12640384],[.15313,.18438,.14375,.00625,12640352],[.22812,.18438,.00625,.00625,12640384],[-.34687,.17813,.00625,.00625,12640384],[-.22812,.17813,.23125,.00625,12640352],[-.10938,.17813,.00625,.00625,6324288],[.07187,.17813,.00625,.00625,10543232],[.07812,.17813,.00625,.00625,12640384],[.08438,.17813,.00625,.00625,12640352],[.09062,.17813,.00625,.00625,14737504],[.15937,.17813,.13125,.00625,12640352],[.23125,.17813,.0125,.00625,12640384],[-.35313,.17188,.00625,.00625,8429664],[-.34687,.17188,.00625,.00625,12640384],[-.22812,.17188,.23125,.00625,12640352],[-.10938,.17188,.00625,.00625,10535008],[.06563,.17188,.00625,.00625,10543232],[.07187,.17188,.00625,.00625,12640384],[.15313,.17188,.15625,.00625,12640352],[.23438,.17188,.00625,.00625,12640384],[.24063,.17188,.00625,.00625,10535008],[-.35938,.16562,.00625,.00625,4227136],[-.35313,.16562,.00625,.00625,12640384],[-.23438,.16562,.23125,.00625,12640352],[-.11563,.16562,.00625,.00625,14737536],[-.10938,.16562,.00625,.00625,12640384],[.05937,.16562,.00625,.00625,8429632],[.06563,.16562,.00625,.00625,12640384],[.15313,.16562,.16875,.00625,12640352],[.24063,.16562,.00625,.00625,12640384],[-.35938,.15937,.00625,.00625,10535008],[-.35313,.15937,.00625,.00625,12640384],[-.23438,.15937,.23125,.00625,12640352],[-.11563,.15937,.00625,.00625,14737504],[-.10938,.15937,.00625,.00625,12640384],[.05937,.15937,.00625,.00625,12640384],[.075,.15937,.025,.00625,12640352],[.09062,.15937,.00625,.00625,14737504],[.15937,.15937,.13125,.00625,12640352],[.22812,.15937,.00625,.00625,14737504],[.2375,.15937,.0125,.00625,12640352],[.24688,.15937,.00625,.00625,10543200],[-.36562,.15313,.00625,.00625,6324288],[-.35938,.15313,.00625,.00625,12640384],[-.2375,.15313,.2375,.00625,12640352],[-.11563,.15313,.00625,.00625,14737504],[-.10938,.15313,.00625,.00625,12640384],[-.10312,.15313,.00625,.00625,6324288],[.05312,.15313,.00625,.00625,10535008],[.05937,.15313,.00625,.00625,14737536],[.15625,.15313,.1875,.00625,12640352],[-.36562,.14688,.00625,.00625,12640384],[-.35938,.14688,.00625,.00625,14737536],[-.23438,.14688,.24375,.00625,12640352],[-.10938,.14688,.00625,.00625,12640384],[.04688,.14688,.00625,.00625,8429664],[.05312,.14688,.00625,.00625,12640384],[.14375,.14688,.175,.00625,12640352],[.23438,.14688,.00625,.00625,14737504],[.24063,.14688,.00625,.00625,12640352],[.24688,.14688,.00625,.00625,14737504],[.25312,.14688,.00625,.00625,10535008],[-.36562,.14062,.00625,.00625,12640384],[-.35938,.14062,.00625,.00625,14737504],[-.23438,.14062,.24375,.00625,12640352],[-.10938,.14062,.00625,.00625,14737536],[.04688,.14062,.00625,.00625,12640384],[.15,.14062,.2,.00625,12640352],[.25312,.14062,.00625,.00625,12640384],[-.36562,.13437,.00625,.00625,14737536],[-.2375,.13437,.25,.00625,12640352],[-.10938,.13437,.00625,.00625,14737536],[-.10312,.13437,.00625,.00625,12640384],[.04063,.13437,.00625,.00625,10535008],[.04688,.13437,.00625,.00625,12640384],[.15,.13437,.2,.00625,12640352],[.25312,.13437,.00625,.00625,14737536],[-.24375,.12812,.2625,.00625,12640352],[-.10938,.12812,.00625,.00625,14737504],[-.10312,.12812,.00625,.00625,10535008],[.04063,.12812,.00625,.00625,12640384],[.15,.12812,.2125,.00625,12640352],[.25938,.12812,.00625,.00625,8429664],[-.37188,.12187,.00625,.00625,14737536],[-.23438,.12187,.26875,.00625,12640352],[.03438,.12187,.00625,.00625,12640384],[.14688,.12187,.21875,.00625,12640352],[.25938,.12187,.00625,.00625,12640384],[-.37812,.11563,.00625,.00625,12640384],[-.24063,.11563,.26875,.00625,12640352],[-.10312,.11563,.00625,.00625,14737536],[.02813,.11563,.00625,.00625,8437856],[.03438,.11563,.00625,.00625,12640384],[.14375,.11563,.2125,.00625,12640352],[.25312,.11563,.00625,.00625,14737504],[.25938,.11563,.00625,.00625,12640384],[.26562,.11563,.00625,.00625,6332480],[-.38438,.10938,.00625,.00625,10535008],[-.37812,.10938,.00625,.00625,12640384],[-.24063,.10938,.26875,.00625,12640352],[-.10312,.10938,.00625,.00625,14737536],[.02187,.10938,.00625,.00625,8437856],[.02813,.10938,.00625,.00625,12640384],[.14688,.10938,.23125,.00625,12640352],[.26562,.10938,.00625,.00625,8437856],[-.24688,.10312,.28125,.00625,12640352],[-.10312,.10312,.00625,.00625,14737536],[-.09688,.10312,.00625,.00625,8429664],[.02187,.10312,.00625,.00625,12640352],[.02813,.10312,.00625,.00625,14737504],[.14688,.10312,.23125,.00625,12640352],[.26562,.10312,.00625,.00625,12640384],[-.39062,.09688,.00625,.00625,8437856],[-.38438,.09688,.00625,.00625,12640352],[-.375,.09688,.0125,.00625,14737504],[-.2375,.09688,.2625,.00625,12640352],[-.10312,.09688,.00625,.00625,14737536],[-.09688,.09688,.00625,.00625,10535008],[.01562,.09688,.00625,.00625,10543232],[.02187,.09688,.00625,.00625,14737536],[.14688,.09688,.24375,.00625,12640352],[.27187,.09688,.00625,.00625,6324288],[.46563,.09688,.00625,.00625,6332480],[.47187,.09688,.00625,.00625,8429664],[.48125,.09688,.0125,.00625,8437856],[.49062,.09688,.00625,.00625,10543232],[.49688,.09688,.00625,.00625,8437888],[-.39062,.09062,.00625,.00625,12640384],[-.24375,.09062,.2875,.00625,12640352],[-.09688,.09062,.00625,.00625,12640384],[.00937,.09062,.00625,.00625,8429664],[.01562,.09062,.00625,.00625,12640384],[.025,.09062,.0125,.00625,12640352],[.03438,.09062,.00625,.00625,14737504],[.15,.09062,.225,.00625,12640352],[.26562,.09062,.00625,.00625,12640384],[.27187,.09062,.00625,.00625,10535040],[.42812,.09062,.00625,.00625,8429664],[.43438,.09062,.00625,.00625,10535008],[.44062,.09062,.00625,.00625,10543200],[.44688,.09062,.00625,.00625,12640384],[.45937,.09062,.01875,.00625,14737536],[.475,.09062,.0125,.00625,12640352],[.48438,.09062,.00625,.00625,12640384],[.49062,.09062,.00625,.00625,10543232],[-.39687,.08438,.00625,.00625,10535008],[-.39062,.08438,.00625,.00625,12640384],[-.24375,.08438,.2875,.00625,12640352],[-.09688,.08438,.00625,.00625,12640384],[.13437,.08438,.25625,.00625,12640352],[.26562,.08438,.00625,.00625,14737504],[.27187,.08438,.00625,.00625,10543200],[.39687,.08438,.00625,.00625,8429632],[.4125,.08438,.025,.00625,12640384],[.42812,.08438,.00625,.00625,14737536],[.44375,.08438,.025,.00625,12640352],[.45937,.08438,.00625,.00625,14737504],[.47187,.08438,.01875,.00625,12640352],[.48438,.08438,.00625,.00625,12640384],[-.39687,.07812,.00625,.00625,12640384],[-.39062,.07812,.00625,.00625,14737504],[-.24375,.07812,.2875,.00625,12640352],[-.09688,.07812,.00625,.00625,12640384],[-.09062,.07812,.00625,.00625,6332480],[.00313,.07812,.00625,.00625,10535008],[.00937,.07812,.00625,.00625,14737504],[.025,.07812,.025,.00625,12640352],[.04063,.07812,.00625,.00625,14737504],[.15937,.07812,.23125,.00625,12640352],[.27813,.07812,.00625,.00625,6332480],[.38438,.07812,.00625,.00625,10535008],[.39375,.07812,.0125,.00625,12640384],[.40625,.07812,.0125,.00625,14737536],[.41563,.07812,.00625,.00625,14737504],[.44375,.07812,.05,.00625,12640352],[.47187,.07812,.00625,.00625,14737536],[.47813,.07812,.00625,.00625,12640384],[-.39687,.07187,.00625,.00625,14737536],[-.24375,.07187,.3,.00625,12640352],[-.09062,.07187,.00625,.00625,8429632],[-.00313,.07187,.00625,.00625,6332480],[.00313,.07187,.00625,.00625,12640384],[.1375,.07187,.2625,.00625,12640352],[.27187,.07187,.00625,.00625,12640384],[.37188,.07187,.00625,.00625,10535008],[.37812,.07187,.00625,.00625,12640384],[.38438,.07187,.00625,.00625,12640352],[.39062,.07187,.00625,.00625,12640384],[.40625,.07187,.025,.00625,12640352],[.42188,.07187,.00625,.00625,14737504],[.44688,.07187,.04375,.00625,12640352],[.47187,.07187,.00625,.00625,10543232],[-.40313,.06563,.00625,.00625,10543200],[-.24688,.06563,.30625,.00625,12640352],[-.09062,.06563,.00625,.00625,10535008],[-.00313,.06563,.00625,.00625,12640384],[.13437,.06563,.26875,.00625,12640352],[.27187,.06563,.00625,.00625,14737504],[.27813,.06563,.00625,.00625,12640352],[.35938,.06563,.00625,.00625,10535008],[.36562,.06563,.00625,.00625,12640384],[.41875,.06563,.1,.00625,12640352],[.47187,.06563,.00625,.00625,4227136],[-.40937,.05937,.00625,.00625,8437856],[-.40313,.05937,.00625,.00625,14737536],[-.24688,.05937,.30625,.00625,12640352],[-.09062,.05937,.00625,.00625,12640384],[-.00937,.05937,.00625,.00625,10535008],[-.00313,.05937,.00625,.00625,12640384],[.1375,.05937,.275,.00625,12640352],[.27813,.05937,.00625,.00625,12640384],[.34687,.05937,.00625,.00625,8437856],[.35313,.05937,.00625,.00625,12640384],[.39375,.05937,.075,.00625,12640352],[.43438,.05937,.00625,.00625,14737504],[.44375,.05937,.0125,.00625,12640352],[.45625,.05937,.0125,.00625,12640384],[.46563,.05937,.00625,.00625,6332480],[-.40937,.05312,.00625,.00625,10543232],[-.25,.05312,.3125,.00625,12640352],[-.09062,.05312,.00625,.00625,12640384],[-.08438,.05312,.00625,.00625,4227136],[-.00937,.05312,.00625,.00625,12640384],[.13437,.05312,.28125,.00625,12640352],[.27813,.05312,.00625,.00625,14737536],[.33437,.05312,.00625,.00625,10535008],[.34063,.05312,.00625,.00625,12640384],[.3875,.05312,.0875,.00625,12640352],[.43438,.05312,.00625,.00625,14737504],[.44375,.05312,.0125,.00625,12640352],[.45312,.05312,.00625,.00625,12640384],[.45937,.05312,.00625,.00625,10535008],[-.41563,.04688,.00625,.00625,8429664],[-.40937,.04688,.00625,.00625,12640384],[-.32812,.04688,.15625,.00625,12640352],[-.24688,.04688,.00625,.00625,10535008],[-.24063,.04688,.00625,.00625,12632160],[-.1625,.04688,.15,.00625,12640352],[-.08438,.04688,.00625,.00625,6332480],[-.01562,.04688,.00625,.00625,12640384],[-.00937,.04688,.00625,.00625,14737536],[.1375,.04688,.2875,.00625,12640352],[.28437,.04688,.00625,.00625,10535008],[.32188,.04688,.00625,.00625,6332480],[.32812,.04688,.00625,.00625,12640384],[.33437,.04688,.00625,.00625,12640352],[.34063,.04688,.00625,.00625,14737504],[.35,.04688,.0125,.00625,12640352],[.35938,.04688,.00625,.00625,14737504],[.40313,.04688,.08125,.00625,12640352],[.44688,.04688,.00625,.00625,14737536],[.45312,.04688,.00625,.00625,10543232],[-.41563,.04063,.00625,.00625,12640384],[-.33437,.04063,.15625,.00625,12640352],[-.25312,.04063,.00625,.00625,14737536],[-.24063,.04063,.00625,.00625,10535008],[-.1625,.04063,.15,.00625,12640352],[-.08438,.04063,.00625,.00625,10535008],[-.02187,.04063,.00625,.00625,8429664],[-.01562,.04063,.00625,.00625,12640384],[.13437,.04063,.29375,.00625,12640352],[.28437,.04063,.00625,.00625,12640384],[.31562,.04063,.00625,.00625,10535008],[.32188,.04063,.00625,.00625,12640384],[.33437,.04063,.01875,.00625,12640352],[.35313,.04063,.01875,.00625,14737504],[.4,.04063,.075,.00625,12640352],[.44062,.04063,.00625,.00625,14737536],[.44688,.04063,.00625,.00625,10535008],[-.42188,.03438,.00625,.00625,8429664],[-.41563,.03438,.00625,.00625,12640384],[-.33437,.03438,.15625,.00625,12640352],[-.25312,.03438,.00625,.00625,12640384],[-.24063,.03438,.00625,.00625,6332480],[-.23438,.03438,.00625,.00625,12640384],[-.22187,.03438,.01875,.00625,12640352],[-.20625,.03438,.0125,.00625,12640320],[-.14688,.03438,.10625,.00625,12640352],[-.09062,.03438,.00625,.00625,14737504],[-.08438,.03438,.00625,.00625,12640384],[-.02187,.03438,.00625,.00625,12640384],[.12812,.03438,.29375,.00625,12640352],[.27813,.03438,.00625,.00625,14737504],[.28437,.03438,.00625,.00625,14737536],[.30312,.03438,.00625,.00625,6332480],[.30938,.03438,.00625,.00625,10543200],[.31562,.03438,.00625,.00625,12640384],[.37812,.03438,.11875,.00625,12640352],[.44062,.03438,.00625,.00625,12640384],[.44688,.03438,.00625,.00625,6324288],[-.42188,.02813,.00625,.00625,12640384],[-.41563,.02813,.00625,.00625,12640352],[-.40937,.02813,.00625,.00625,12640320],[-.33437,.02813,.14375,.00625,12640352],[-.25938,.02813,.00625,.00625,14737536],[-.25312,.02813,.00625,.00625,10535008],[-.23438,.02813,.00625,.00625,12640384],[-.22187,.02813,.01875,.00625,12640352],[-.20625,.02813,.0125,.00625,12640320],[-.14688,.02813,.10625,.00625,12640352],[-.09062,.02813,.00625,.00625,14737504],[-.08438,.02813,.00625,.00625,12640384],[-.02813,.02813,.00625,.00625,10535040],[-.02187,.02813,.00625,.00625,14737504],[.125,.02813,.2875,.00625,12640352],[.27187,.02813,.00625,.00625,14737504],[.28125,.02813,.0125,.00625,12640352],[.29063,.02813,.00625,.00625,10535008],[.29688,.02813,.00625,.00625,8437856],[.30312,.02813,.00625,.00625,12640384],[.30938,.02813,.00625,.00625,14737504],[.37188,.02813,.11875,.00625,12640352],[.43438,.02813,.00625,.00625,12640384],[-.42188,.02187,.00625,.00625,12640384],[-.34063,.02187,.15625,.00625,12640352],[-.25938,.02187,.00625,.00625,12640384],[-.23438,.02187,.00625,.00625,12640384],[-.16875,.02187,.125,.00625,12640352],[-.10312,.02187,.00625,.00625,14737504],[-.09062,.02187,.01875,.00625,12640352],[-.03438,.02187,.00625,.00625,12640384],[-.02813,.02187,.00625,.00625,14737536],[.13437,.02187,.31875,.00625,12640352],[.29688,.02187,.00625,.00625,12640384],[.3625,.02187,.125,.00625,12640352],[.42812,.02187,.00625,.00625,12640384],[-.42812,.01562,.00625,.00625,10543232],[-.42188,.01562,.00625,.00625,12640384],[-.34063,.01562,.15625,.00625,12640352],[-.25938,.01562,.00625,.00625,10535008],[-.23438,.01562,.00625,.00625,10535040],[-.16875,.01562,.125,.00625,12640352],[-.10312,.01562,.00625,.00625,14737504],[-.09062,.01562,.01875,.00625,12640352],[-.07812,.01562,.00625,.00625,8429632],[-.04063,.01562,.00625,.00625,8429664],[-.03438,.01562,.00625,.00625,12640384],[.04688,.01562,.15625,.00625,12640352],[.12812,.01562,.00625,.00625,14737504],[.275,.01562,.2875,.00625,12640352],[.42188,.01562,.00625,.00625,12640384],[.42812,.01562,.00625,.00625,10535008],[-.42812,.00937,.00625,.00625,12640384],[-.34687,.00937,.15625,.00625,12640352],[-.26562,.00937,.00625,.00625,12640384],[-.25938,.00937,.00625,.00625,4227136],[-.23438,.00937,.00625,.00625,8429664],[-.15625,.00937,.15,.00625,12640352],[-.07812,.00937,.00625,.00625,12640384],[-.04063,.00937,.00625,.00625,10543200],[-.03438,.00937,.00625,.00625,14737536],[.05,.00937,.1625,.00625,12640352],[.13437,.00937,.00625,.00625,14737504],[.27813,.00937,.28125,.00625,12640352],[.42188,.00937,.00625,.00625,12640384],[-.43438,.00313,.00625,.00625,10535008],[-.35313,.00313,.15625,.00625,12640352],[-.27187,.00313,.00625,.00625,12640384],[-.26562,.00313,.00625,.00625,8429664],[-.23438,.00313,.00625,.00625,6332480],[-.15937,.00313,.14375,.00625,12640352],[-.08438,.00313,.00625,.00625,14737504],[-.07812,.00313,.00625,.00625,12640384],[-.04688,.00313,.00625,.00625,10543200],[-.04063,.00313,.00625,.00625,14737536],[.04375,.00313,.1625,.00625,12640352],[.12812,.00313,.00625,.00625,12640384],[.13437,.00313,.00625,.00625,10535008],[.26562,.00313,.25625,.00625,12640352],[.39687,.00313,.00625,.00625,14737504],[.40625,.00313,.0125,.00625,12640352],[.41563,.00313,.00625,.00625,12640384],[.42188,.00313,.00625,.00625,8429664],[-.44062,-.00313,.00625,.00625,8429664],[-.43438,-.00313,.00625,.00625,12640384],[-.35313,-.00313,.15625,.00625,12640352],[-.27187,-.00313,.00625,.00625,12640384],[-.22812,-.00313,.00625,.00625,12640384],[-.15937,-.00313,.13125,.00625,12640352],[-.0875,-.00313,.0125,.00625,14737504],[-.07812,-.00313,.00625,.00625,10543232],[-.05312,-.00313,.00625,.00625,6332480],[-.04688,-.00313,.00625,.00625,12640384],[-.04063,-.00313,.00625,.00625,12640320],[.025,-.00313,.125,.00625,12640352],[.09062,-.00313,.00625,.00625,14737504],[.10938,-.00313,.03125,.00625,12640352],[.12812,-.00313,.00625,.00625,12640384],[.13437,-.00313,.00625,.00625,6332480],[.14062,-.00313,.00625,.00625,8437824],[.14688,-.00313,.00625,.00625,12640384],[.28125,-.00313,.2625,.00625,12640352],[.41563,-.00313,.00625,.00625,10535008],[-.44062,-.00937,.00625,.00625,10535008],[-.35625,-.00937,.1625,.00625,12640352],[-.27187,-.00937,.00625,.00625,8429664],[-.1625,-.00937,.1375,.00625,12640352],[-.0875,-.00937,.0125,.00625,14737504],[-.07812,-.00937,.00625,.00625,12640384],[-.05312,-.00937,.00625,.00625,10543232],[.02187,-.00937,.14375,.00625,12640352],[.09688,-.00937,.00625,.00625,14737504],[.1125,-.00937,.025,.00625,12640352],[.12812,-.00937,.00625,.00625,10535008],[.14062,-.00937,.00625,.00625,6324288],[.14688,-.00937,.00625,.00625,12640384],[.27813,-.00937,.25625,.00625,12640352],[.40937,-.00937,.00625,.00625,12640384],[-.44688,-.01562,.00625,.00625,8429632],[-.44062,-.01562,.00625,.00625,12640384],[-.35938,-.01562,.15625,.00625,12640352],[-.27813,-.01562,.00625,.00625,12640384],[-.22812,-.01562,.00625,.00625,10535008],[-.15937,-.01562,.13125,.00625,12640352],[-.0875,-.01562,.0125,.00625,14737504],[-.07812,-.01562,.00625,.00625,14737536],[-.05937,-.01562,.00625,.00625,8437856],[-.05312,-.01562,.00625,.00625,12640384],[-.04688,-.01562,.00625,.00625,12640352],[-.04063,-.01562,.00625,.00625,14737504],[.04063,-.01562,.15625,.00625,12640352],[.12187,-.01562,.00625,.00625,10543200],[.14688,-.01562,.00625,.00625,12640384],[.26875,-.01562,.2375,.00625,12640352],[.39062,-.01562,.00625,.00625,14737504],[.4,-.01562,.0125,.00625,12640352],[.40937,-.01562,.00625,.00625,6332480],[-.44688,-.02187,.00625,.00625,12640384],[-.36562,-.02187,.15625,.00625,12640352],[-.28437,-.02187,.00625,.00625,12640384],[-.27813,-.02187,.00625,.00625,10535008],[-.22812,-.02187,.00625,.00625,8429632],[-.15313,-.02187,.14375,.00625,12640352],[-.07812,-.02187,.00625,.00625,14737536],[-.07187,-.02187,.00625,.00625,10535040],[-.06563,-.02187,.00625,.00625,6324256],[-.05937,-.02187,.00625,.00625,12640384],[.02813,-.02187,.16875,.00625,12640352],[.11563,-.02187,.00625,.00625,12640384],[.12187,-.02187,.00625,.00625,6332480],[.14688,-.02187,.00625,.00625,8429664],[.27187,-.02187,.24375,.00625,12640352],[.39687,-.02187,.00625,.00625,12640384],[.40313,-.02187,.00625,.00625,10535008],[-.45312,-.02813,.00625,.00625,8429664],[-.44688,-.02813,.00625,.00625,12640384],[-.36562,-.02813,.15625,.00625,12640352],[-.28437,-.02813,.00625,.00625,12640384],[-.22187,-.02813,.00625,.00625,14737536],[-.14688,-.02813,.14375,.00625,12640352],[-.07187,-.02813,.00625,.00625,10535008],[-.06563,-.02813,.00625,.00625,10543200],[.02187,-.02813,.16875,.00625,12640352],[.10938,-.02813,.00625,.00625,12640384],[.11563,-.02813,.00625,.00625,10543200],[.14688,-.02813,.00625,.00625,6324288],[.15313,-.02813,.00625,.00625,12640384],[.275,-.02813,.2375,.00625,12640352],[.39687,-.02813,.00625,.00625,12640384],[-.45312,-.03438,.00625,.00625,10543232],[-.44688,-.03438,.00625,.00625,14737536],[-.36562,-.03438,.15625,.00625,12640352],[-.28437,-.03438,.00625,.00625,10543232],[-.22187,-.03438,.00625,.00625,12640384],[-.12812,-.03438,.18125,.00625,12640352],[-.03438,-.03438,.00625,.00625,14737504],[.01875,-.03438,.1,.00625,12640352],[.07187,-.03438,.00625,.00625,14737504],[.09062,-.03438,.03125,.00625,12640352],[.10938,-.03438,.00625,.00625,10543232],[.15313,-.03438,.00625,.00625,10543232],[.27187,-.03438,.23125,.00625,12640352],[.39062,-.03438,.00625,.00625,12640384],[.39687,-.03438,.00625,.00625,8437856],[-.45312,-.04063,.00625,.00625,12640384],[-.37188,-.04063,.15625,.00625,12640352],[-.29063,-.04063,.00625,.00625,12640384],[-.28437,-.04063,.00625,.00625,4227136],[-.22187,-.04063,.00625,.00625,12640384],[-.05937,-.04063,.31875,.00625,12640352],[.10312,-.04063,.00625,.00625,12640384],[.15313,-.04063,.00625,.00625,8429664],[.15937,-.04063,.00625,.00625,12640384],[.27187,-.04063,.21875,.00625,12640352],[.3875,-.04063,.0125,.00625,12640384],[-.45937,-.04688,.00625,.00625,10535008],[-.45312,-.04688,.00625,.00625,14737504],[-.37188,-.04688,.15625,.00625,12640352],[-.29063,-.04688,.00625,.00625,10535008],[-.22187,-.04688,.00625,.00625,10535008],[-.21563,-.04688,.00625,.00625,14737504],[-.05937,-.04688,.30625,.00625,12640352],[.09688,-.04688,.00625,.00625,12640384],[.10312,-.04688,.00625,.00625,10543232],[.15937,-.04688,.00625,.00625,14737536],[.26875,-.04688,.2125,.00625,12640352],[.37812,-.04688,.00625,.00625,14737504],[.38438,-.04688,.00625,.00625,12640384],[.39062,-.04688,.00625,.00625,6332480],[-.45937,-.05312,.00625,.00625,12640384],[-.375,-.05312,.1625,.00625,12640352],[-.29063,-.05312,.00625,.00625,6324288],[-.21563,-.05312,.00625,.00625,14737536],[-.13437,-.05312,.15625,.00625,12640352],[-.05312,-.05312,.00625,.00625,14737504],[.02187,-.05312,.14375,.00625,12640352],[.09688,-.05312,.00625,.00625,10543232],[.26562,-.05312,.21875,.00625,12640352],[.37812,-.05312,.00625,.00625,14737504],[.38438,-.05312,.00625,.00625,8437824],[-.46563,-.05937,.00625,.00625,10535008],[-.45312,-.05937,.01875,.00625,12640352],[-.44062,-.05937,.00625,.00625,14737504],[-.36875,-.05937,.1375,.00625,12640352],[-.29688,-.05937,.00625,.00625,10535008],[-.21563,-.05937,.00625,.00625,14737536],[-.05937,-.05937,.30625,.00625,12640352],[.15937,-.05937,.00625,.00625,10535008],[.16562,-.05937,.00625,.00625,14737536],[.27187,-.05937,.20625,.00625,12640352],[.37812,-.05937,.00625,.00625,12640384],[-.47187,-.06563,.00625,.00625,6324288],[-.3875,-.06563,.1625,.00625,12640352],[-.30312,-.06563,.00625,.00625,12640384],[-.06563,-.06563,.30625,.00625,12640352],[.09062,-.06563,.00625,.00625,8437856],[.16562,-.06563,.00625,.00625,14737536],[.26875,-.06563,.2,.00625,12640352],[.37188,-.06563,.00625,.00625,12640384],[-.47187,-.07187,.00625,.00625,10535008],[-.39062,-.07187,.15625,.00625,12640352],[-.30938,-.07187,.00625,.00625,14737536],[-.30312,-.07187,.00625,.00625,10535008],[-.21563,-.07187,.00625,.00625,10543200],[-.20938,-.07187,.00625,.00625,14737504],[-.0625,-.07187,.2875,.00625,12640352],[.08438,-.07187,.00625,.00625,10543200],[.16562,-.07187,.00625,.00625,12640352],[.17188,-.07187,.00625,.00625,14737536],[.26875,-.07187,.1875,.00625,12640352],[.36562,-.07187,.00625,.00625,14737504],[.37188,-.07187,.00625,.00625,12640384],[-.47813,-.07812,.00625,.00625,6324288],[-.47187,-.07812,.00625,.00625,12640384],[-.39062,-.07812,.15625,.00625,12640352],[-.30938,-.07812,.00625,.00625,12640384],[-.21563,-.07812,.00625,.00625,12640384],[-.20938,-.07812,.00625,.00625,14737536],[-.06563,-.07812,.28125,.00625,12640352],[.07812,-.07812,.00625,.00625,12640384],[.08438,-.07812,.00625,.00625,6324288],[.16562,-.07812,.00625,.00625,12640384],[.17188,-.07812,.00625,.00625,14737536],[.26875,-.07812,.1875,.00625,12640352],[.36562,-.07812,.00625,.00625,12640384],[-.47813,-.08438,.00625,.00625,10535008],[-.39687,-.08438,.15625,.00625,12640352],[-.31562,-.08438,.00625,.00625,14737536],[-.30938,-.08438,.00625,.00625,10535008],[-.21563,-.08438,.00625,.00625,12640384],[-.20938,-.08438,.00625,.00625,14737536],[-.06563,-.08438,.28125,.00625,12640352],[.07812,-.08438,.00625,.00625,10543200],[.16562,-.08438,.00625,.00625,8437856],[.17188,-.08438,.00625,.00625,12640384],[.17813,-.08438,.00625,.00625,14737504],[.26875,-.08438,.175,.00625,12640352],[.35938,-.08438,.00625,.00625,14737504],[.36562,-.08438,.00625,.00625,10543232],[-.48438,-.09062,.00625,.00625,8429664],[-.47813,-.09062,.00625,.00625,12640384],[-.39687,-.09062,.15625,.00625,12640352],[-.31562,-.09062,.00625,.00625,12640384],[-.30938,-.09062,.00625,.00625,8429664],[-.21563,-.09062,.00625,.00625,10535008],[-.20938,-.09062,.00625,.00625,12640384],[-.06875,-.09062,.275,.00625,12640352],[.07187,-.09062,.00625,.00625,10543232],[.17188,-.09062,.00625,.00625,12640384],[.17813,-.09062,.00625,.00625,14737504],[.19687,-.09062,.03125,.00625,12640352],[.21563,-.09062,.00625,.00625,14737504],[.29063,-.09062,.14375,.00625,12640352],[.36562,-.09062,.00625,.00625,8429664],[-.48438,-.09688,.00625,.00625,10535008],[-.47813,-.09688,.00625,.00625,14737536],[-.4,-.09688,.15,.00625,12640352],[-.32188,-.09688,.00625,.00625,14737504],[-.31562,-.09688,.00625,.00625,12640352],[-.21563,-.09688,.00625,.00625,6332512],[-.075,-.09688,.275,.00625,12640352],[.06563,-.09688,.00625,.00625,12640384],[.07187,-.09688,.00625,.00625,8429664],[.17188,-.09688,.00625,.00625,12640384],[.17813,-.09688,.00625,.00625,14737504],[.19687,-.09688,.03125,.00625,12640352],[.21563,-.09688,.00625,.00625,14737504],[.2875,-.09688,.1375,.00625,12640352],[.35938,-.09688,.00625,.00625,10543232],[-.48438,-.10312,.00625,.00625,12640384],[-.47813,-.10312,.00625,.00625,12640352],[-.47187,-.10312,.00625,.00625,14737504],[-.39687,-.10312,.14375,.00625,12640352],[-.32188,-.10312,.00625,.00625,12640384],[-.31562,-.10312,.00625,.00625,6332480],[-.07812,-.10312,.26875,.00625,12640352],[.05937,-.10312,.00625,.00625,12640384],[.06563,-.10312,.00625,.00625,10535008],[.17188,-.10312,.00625,.00625,8429632],[.19375,-.10312,.0375,.00625,12640352],[.21563,-.10312,.00625,.00625,14737504],[.28437,-.10312,.13125,.00625,12640352],[.35313,-.10312,.00625,.00625,12640384],[.35938,-.10312,.00625,.00625,6332480],[-.49062,-.10938,.00625,.00625,10543232],[-.48438,-.10938,.00625,.00625,14737536],[-.40313,-.10938,.15625,.00625,12640352],[-.32188,-.10938,.00625,.00625,10535008],[-.20938,-.10938,.00625,.00625,12640384],[-.0875,-.10938,.2375,.00625,12640352],[.03438,-.10938,.00625,.00625,14737504],[.04688,-.10938,.01875,.00625,12640352],[.05937,-.10938,.00625,.00625,12640384],[.06563,-.10938,.00625,.00625,4218912],[.17188,-.10938,.00625,.00625,4227104],[.17813,-.10938,.00625,.00625,12640384],[.25312,-.10938,.14375,.00625,12640352],[.32812,-.10938,.00625,.00625,12640320],[.34063,-.10938,.01875,.00625,12640352],[.35313,-.10938,.00625,.00625,10535008],[-.49062,-.11563,.00625,.00625,12640384],[-.40937,-.11563,.15625,.00625,12640352],[-.32812,-.11563,.00625,.00625,12640384],[-.20938,-.11563,.00625,.00625,10535008],[-.09375,-.11563,.225,.00625,12640352],[.02187,-.11563,.00625,.00625,14737504],[.0375,-.11563,.025,.00625,12640352],[.05312,-.11563,.00625,.00625,12640384],[.05937,-.11563,.00625,.00625,8429664],[.17813,-.11563,.00625,.00625,10535040],[.25312,-.11563,.14375,.00625,12640352],[.32812,-.11563,.00625,.00625,12640320],[.3375,-.11563,.0125,.00625,12640352],[.34687,-.11563,.00625,.00625,12640384],[.35313,-.11563,.00625,.00625,6332480],[-.49688,-.12187,.00625,.00625,8429664],[-.49062,-.12187,.00625,.00625,12640384],[-.4125,-.12187,.15,.00625,12640352],[-.33437,-.12187,.00625,.00625,12640384],[-.32812,-.12187,.00625,.00625,10535008],[-.20938,-.12187,.00625,.00625,8429632],[-.09375,-.12187,.225,.00625,12640352],[.02187,-.12187,.00625,.00625,14737504],[.03438,-.12187,.01875,.00625,12640352],[.04688,-.12187,.00625,.00625,12640384],[.05312,-.12187,.00625,.00625,8437856],[.17813,-.12187,.00625,.00625,8429632],[.18438,-.12187,.00625,.00625,12640384],[.2625,-.12187,.15,.00625,12640352],[.34063,-.12187,.00625,.00625,12640384],[.34687,-.12187,.00625,.00625,10535008],[-.49688,-.12812,.00625,.00625,12640384],[-.41563,-.12812,.15625,.00625,12640352],[-.33437,-.12812,.00625,.00625,12640384],[-.20938,-.12812,.00625,.00625,6324256],[-.20312,-.12812,.00625,.00625,12640384],[-.08125,-.12812,.2375,.00625,12640352],[.04063,-.12812,.00625,.00625,12640384],[.04688,-.12812,.00625,.00625,10543232],[.18438,-.12812,.00625,.00625,12640384],[.2625,-.12812,.15,.00625,12640352],[.34063,-.12812,.00625,.00625,12640384],[-.49688,-.13437,.00625,.00625,12640384],[-.41875,-.13437,.15,.00625,12640352],[-.34063,-.13437,.00625,.00625,14737504],[-.33437,-.13437,.00625,.00625,10535040],[-.20312,-.13437,.00625,.00625,12640384],[-.08125,-.13437,.2375,.00625,12640352],[.04063,-.13437,.00625,.00625,12640384],[.18438,-.13437,.00625,.00625,10535008],[.25938,-.13437,.14375,.00625,12640352],[.33437,-.13437,.00625,.00625,14737536],[.34063,-.13437,.00625,.00625,10535008],[-.49688,-.14062,.00625,.00625,12640384],[-.41875,-.14062,.15,.00625,12640352],[-.34063,-.14062,.00625,.00625,14737536],[-.20312,-.14062,.00625,.00625,10543232],[-.08438,-.14062,.23125,.00625,12640352],[.03438,-.14062,.00625,.00625,12640384],[.04063,-.14062,.00625,.00625,10535008],[.18438,-.14062,.00625,.00625,8429632],[.19062,-.14062,.00625,.00625,14737536],[.25938,-.14062,.13125,.00625,12640352],[.32812,-.14062,.00625,.00625,14737504],[.33437,-.14062,.00625,.00625,12640384],[-.49688,-.14688,.00625,.00625,10535008],[-.42188,-.14688,.14375,.00625,12640352],[-.34687,-.14688,.00625,.00625,14737536],[-.34063,-.14688,.00625,.00625,12640384],[-.20312,-.14688,.00625,.00625,8437856],[-.08438,-.14688,.23125,.00625,12640352],[.03438,-.14688,.00625,.00625,12640384],[.19062,-.14688,.00625,.00625,14737536],[.25,-.14688,.1125,.00625,12640352],[.30938,-.14688,.00625,.00625,14737504],[.31875,-.14688,.0125,.00625,12640352],[.32812,-.14688,.00625,.00625,12640384],[.33437,-.14688,.00625,.00625,10535008],[-.49062,-.15313,.00625,.00625,12640384],[-.41875,-.15313,.1375,.00625,12640352],[-.34687,-.15313,.00625,.00625,12640384],[-.34063,-.15313,.00625,.00625,8429664],[-.20312,-.15313,.00625,.00625,6332480],[-.0875,-.15313,.225,.00625,12640352],[.02813,-.15313,.00625,.00625,12640384],[.03438,-.15313,.00625,.00625,6332480],[.19062,-.15313,.00625,.00625,12640384],[.19687,-.15313,.00625,.00625,14737536],[.2625,-.15313,.125,.00625,12640352],[.32812,-.15313,.00625,.00625,12640384],[-.49062,-.15937,.00625,.00625,12640384],[-.41875,-.15937,.1375,.00625,12640352],[-.34687,-.15937,.00625,.00625,10543232],[-.19687,-.15937,.00625,.00625,14737536],[-.0875,-.15937,.2125,.00625,12640352],[.02187,-.15937,.00625,.00625,12640384],[.02813,-.15937,.00625,.00625,10535008],[.19687,-.15937,.00625,.00625,12640384],[.25938,-.15937,.11875,.00625,12640352],[.32188,-.15937,.00625,.00625,12640384],[.32812,-.15937,.00625,.00625,8429664],[-.49062,-.16562,.00625,.00625,10535008],[-.48438,-.16562,.00625,.00625,14737504],[-.41875,-.16562,.125,.00625,12640352],[-.35313,-.16562,.00625,.00625,12640384],[-.34687,-.16562,.00625,.00625,8429632],[-.19687,-.16562,.00625,.00625,12640384],[-.08438,-.16562,.21875,.00625,12640352],[.19687,-.16562,.00625,.00625,10543232],[.20312,-.16562,.00625,.00625,14737536],[.2125,-.16562,.0125,.00625,12640352],[.22187,-.16562,.00625,.00625,14737504],[.26875,-.16562,.0875,.00625,12640352],[.31562,-.16562,.00625,.00625,12640384],[.32188,-.16562,.00625,.00625,10535040],[-.48438,-.17188,.00625,.00625,14737536],[-.41875,-.17188,.125,.00625,12640352],[-.35313,-.17188,.00625,.00625,10535008],[-.19687,-.17188,.00625,.00625,10535008],[-.09062,-.17188,.20625,.00625,12640352],[.01562,-.17188,.00625,.00625,12640384],[.02187,-.17188,.00625,.00625,8429632],[.20312,-.17188,.00625,.00625,10535008],[.20938,-.17188,.00625,.00625,14737536],[.25938,-.17188,.09375,.00625,12640352],[.3125,-.17188,.0125,.00625,12640384],[-.48438,-.17813,.00625,.00625,12640384],[-.47813,-.17813,.00625,.00625,14737504],[-.41875,-.17813,.1125,.00625,12640352],[-.35938,-.17813,.00625,.00625,12640384],[-.19687,-.17813,.00625,.00625,8437856],[-.19062,-.17813,.00625,.00625,12640384],[-.09062,-.17813,.19375,.00625,12640352],[.00937,-.17813,.00625,.00625,14737504],[.01562,-.17813,.00625,.00625,12640384],[.20938,-.17813,.00625,.00625,8437856],[.21563,-.17813,.00625,.00625,12640384],[.25938,-.17813,.08125,.00625,12640352],[.30312,-.17813,.00625,.00625,12640384],[.30938,-.17813,.00625,.00625,10543232],[-.48438,-.18438,.00625,.00625,12640384],[-.47813,-.18438,.00625,.00625,14737536],[-.47187,-.18438,.00625,.00625,12640320],[-.41563,-.18438,.10625,.00625,12640352],[-.35938,-.18438,.00625,.00625,10535008],[-.19062,-.18438,.00625,.00625,14737536],[-.0875,-.18438,.2,.00625,12640352],[.22187,-.18438,.00625,.00625,12640384],[.25625,-.18438,.0625,.00625,12640352],[.29063,-.18438,.00625,.00625,12640384],[.29688,-.18438,.00625,.00625,12640352],[.30312,-.18438,.00625,.00625,8437856],[-.47813,-.19062,.00625,.00625,12640352],[-.47187,-.19062,.00625,.00625,14737504],[-.41875,-.19062,.1,.00625,12640352],[-.36562,-.19062,.00625,.00625,14737536],[-.19062,-.19062,.00625,.00625,12640384],[-.17813,-.19062,.01875,.00625,12640352],[-.16562,-.19062,.00625,.00625,14737504],[-.08125,-.19062,.1625,.00625,12640352],[.00313,-.19062,.00625,.00625,12640384],[.00937,-.19062,.00625,.00625,8437856],[.22187,-.19062,.00625,.00625,6324288],[.22812,-.19062,.00625,.00625,8437856],[.24063,-.19062,.01875,.00625,12640384],[.25312,-.19062,.00625,.00625,14737536],[.25938,-.19062,.00625,.00625,12640352],[.26562,-.19062,.00625,.00625,14737536],[.27813,-.19062,.01875,.00625,12640384],[.29063,-.19062,.00625,.00625,10535008],[-.47813,-.19687,.00625,.00625,12640384],[-.47187,-.19687,.00625,.00625,14737504],[-.42188,-.19687,.09375,.00625,12640352],[-.36875,-.19687,.0125,.00625,12640384],[-.19062,-.19687,.00625,.00625,10535008],[-.18438,-.19687,.00625,.00625,14737536],[-.17188,-.19687,.01875,.00625,12640352],[-.15937,-.19687,.00625,.00625,14737504],[-.08125,-.19687,.15,.00625,12640352],[-.00313,-.19687,.00625,.00625,12640384],[.00313,-.19687,.00625,.00625,10535008],[.24063,-.19687,.00625,.00625,6332512],[.24688,-.19687,.00625,.00625,10535040],[.25312,-.19687,.00625,.00625,10543232],[.2625,-.19687,.0125,.00625,12640384],[.27187,-.19687,.00625,.00625,10535008],[.27813,-.19687,.00625,.00625,8429664],[-.47813,-.20312,.00625,.00625,8429664],[-.47187,-.20312,.00625,.00625,12640384],[-.42188,-.20312,.09375,.00625,12640352],[-.37188,-.20312,.00625,.00625,12640384],[-.18438,-.20312,.00625,.00625,12640384],[-.09688,-.20312,.16875,.00625,12640352],[-.00625,-.20312,.0125,.00625,12640384],[-.47187,-.20938,.00625,.00625,12640384],[-.425,-.20938,.0875,.00625,12640352],[-.375,-.20938,.0125,.00625,12640384],[-.18438,-.20938,.00625,.00625,8437856],[-.175,-.20938,.0125,.00625,12640384],[-.1625,-.20938,.0125,.00625,12640352],[-.15313,-.20938,.00625,.00625,14737504],[-.08125,-.20938,.1375,.00625,12640352],[-.00937,-.20938,.00625,.00625,12640384],[-.47187,-.21563,.00625,.00625,8429664],[-.46563,-.21563,.00625,.00625,14737536],[-.45937,-.21563,.00625,.00625,14737504],[-.425,-.21563,.0625,.00625,12640352],[-.39062,-.21563,.00625,.00625,14737504],[-.38438,-.21563,.00625,.00625,12640352],[-.37812,-.21563,.00625,.00625,12640384],[-.37188,-.21563,.00625,.00625,8437856],[-.17813,-.21563,.00625,.00625,10543232],[-.17188,-.21563,.00625,.00625,12640384],[-.09375,-.21563,.15,.00625,12640352],[-.01562,-.21563,.00625,.00625,12640384],[-.00937,-.21563,.00625,.00625,8437856],[-.46563,-.22187,.00625,.00625,12640384],[-.425,-.22187,.075,.00625,12640352],[-.38438,-.22187,.00625,.00625,14737504],[-.37812,-.22187,.00625,.00625,10543200],[-.16875,-.22187,.0125,.00625,12640384],[-.09375,-.22187,.1375,.00625,12640352],[-.02187,-.22187,.00625,.00625,12640384],[-.01562,-.22187,.00625,.00625,10543200],[-.46563,-.22812,.00625,.00625,8437856],[-.45937,-.22812,.00625,.00625,12640384],[-.425,-.22812,.0625,.00625,12640352],[-.39062,-.22812,.00625,.00625,14737504],[-.38438,-.22812,.00625,.00625,12640384],[-.37812,-.22812,.00625,.00625,8437856],[-.1625,-.22812,.0125,.00625,12640384],[-.09375,-.22812,.125,.00625,12640352],[-.02813,-.22812,.00625,.00625,12640384],[-.02187,-.22812,.00625,.00625,10543232],[-.45937,-.23438,.00625,.00625,12640384],[-.45,-.23438,.0125,.00625,12640352],[-.44062,-.23438,.00625,.00625,14737504],[-.4125,-.23438,.05,.00625,12640352],[-.38438,-.23438,.00625,.00625,10543232],[-.15625,-.23438,.0125,.00625,12640384],[-.09375,-.23438,.1125,.00625,12640352],[-.03438,-.23438,.00625,.00625,12640384],[-.02813,-.23438,.00625,.00625,10535008],[-.45937,-.24063,.00625,.00625,10535008],[-.45312,-.24063,.00625,.00625,12640384],[-.42188,-.24063,.05625,.00625,12640352],[-.39062,-.24063,.00625,.00625,14737504],[-.15313,-.24063,.00625,.00625,10535008],[-.14688,-.24063,.00625,.00625,12640384],[-.09375,-.24063,.1,.00625,12640352],[-.04063,-.24063,.00625,.00625,12640384],[-.03438,-.24063,.00625,.00625,8429664],[-.45312,-.24688,.00625,.00625,10543232],[-.42188,-.24688,.05625,.00625,12640352],[-.39062,-.24688,.00625,.00625,10543200],[-.14688,-.24688,.00625,.00625,6324288],[-.14062,-.24688,.00625,.00625,10543232],[-.13437,-.24688,.00625,.00625,12640384],[-.09062,-.24688,.08125,.00625,12640352],[-.04688,-.24688,.00625,.00625,10543232],[-.45312,-.25312,.00625,.00625,8429664],[-.44688,-.25312,.00625,.00625,12640384],[-.42188,-.25312,.04375,.00625,12640352],[-.39687,-.25312,.00625,.00625,14737536],[-.12812,-.25312,.00625,.00625,12640384],[-.12187,-.25312,.00625,.00625,10535008],[-.1125,-.25312,.0125,.00625,12640384],[-.1,-.25312,.0125,.00625,14737536],[-.09062,-.25312,.00625,.00625,12640384],[-.08438,-.25312,.00625,.00625,14737536],[-.07187,-.25312,.01875,.00625,12640384],[-.05937,-.25312,.00625,.00625,10543200],[-.05312,-.25312,.00625,.00625,6332480],[-.44688,-.25938,.00625,.00625,10535008],[-.425,-.25938,.0375,.00625,12640352],[-.40313,-.25938,.00625,.00625,14737536],[-.39687,-.25938,.00625,.00625,12640384],[-.11563,-.25938,.00625,.00625,8429664],[-.10938,-.25938,.00625,.00625,10535008],[-.10312,-.25938,.00625,.00625,10543232],[-.09375,-.25938,.0125,.00625,12640384],[-.08438,-.25938,.00625,.00625,10543232],[-.07812,-.25938,.00625,.00625,10535008],[-.07187,-.25938,.00625,.00625,6332512],[-.44062,-.26562,.00625,.00625,12640384],[-.42188,-.26562,.03125,.00625,12640352],[-.40313,-.26562,.00625,.00625,14737536],[-.44062,-.27187,.00625,.00625,8429664],[-.43438,-.27187,.00625,.00625,12640384],[-.42188,-.27187,.01875,.00625,12640352],[-.40937,-.27187,.00625,.00625,14737504],[-.40313,-.27187,.00625,.00625,10543200],[-.39687,-.27187,.00625,.00625,4227136],[-.43438,-.27813,.00625,.00625,10543232],[-.425,-.27813,.0125,.00625,12640352],[-.41563,-.27813,.00625,.00625,12640320],[-.40937,-.27813,.00625,.00625,12640384],[-.40313,-.27813,.00625,.00625,10535008],[-.42812,-.28437,.00625,.00625,12640384],[-.41875,-.28437,.0125,.00625,12640352],[-.40937,-.28437,.00625,.00625,12640384],[-.42812,-.29063,.00625,.00625,10535008],[-.41875,-.29063,.0125,.00625,12640384],[-.40937,-.29063,.00625,.00625,8429632],[-.42188,-.29688,.00625,.00625,12640384],[-.41563,-.29688,.00625,.00625,12640416],[-.42188,-.30312,.00625,.00625,6332512]]}};var t0=window.matchMedia("(prefers-reduced-motion: reduce)").matches,jo=new Map;function eh(i){return jo.has(i)||jo.set(i,new Z0({color:i,roughness:.9,flatShading:!0})),jo.get(i)}function jf(i){let{MAP:t,T:e,BUILDINGS:n,NPCS:s,FACT_PEOPLE:r,SIGNPOST:a,PORTAL:o,BUG_CAGE:l,DEFECTS:c=[],defectState:h,particles:u}=i,f=new Ta({antialias:!0,alpha:!1,powerPreference:"high-performance"});f.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),f.shadowMap.enabled=!0,f.shadowMap.type=Rr,f.outputColorSpace=Ee,f.toneMapping=Fr,f.toneMappingExposure=1.22,f.domElement.id="world-canvas",f.domElement.setAttribute("aria-hidden","true");let d=new Jn;d.background=new Qt("#253f4c"),d.fog=new Gi("#253f4c",85,145);let _=new gn(-20,20,14,-14,.1,180),y=new L(28,0,18),m=new L(0,31,28),p=innerWidth/innerHeight,w=performance.now(),b=38,M=new ii("#e6f6ff","#476b3c",2.4);d.add(M);let A=new si("#fff1cb",3.4);A.position.set(-16,42,4),A.target.position.set(26,0,19),A.castShadow=!0;let R=innerWidth<700?1024:2048;A.shadow.mapSize.set(R,R),Object.assign(A.shadow.camera,{left:-39,right:39,top:35,bottom:-35,near:1,far:110}),A.shadow.normalBias=.045,A.shadow.bias=-25e-5,A.shadow.radius=3,d.add(A,A.target);function U(C,O,X=0,ht=0,x=0,E=d){let N=new Pe(C,eh(O));return N.position.set(X,ht,x),N.castShadow=!0,N.receiveShadow=!0,E.add(N),N}let B=new Y0(1,1,1),S=new as(1,1);function g(C,O,X,ht,x,E,N,z){let I=U(B,N,C,O,X,z);return I.scale.set(ht,x,E),I}function D(C,O,X,ht,x="#859788",E){let N=U(S,x,C,O,X,E);return N.scale.set(ht,ht*.75,ht*.85),N.rotation.set(.2,C*3.71,.1),N}function H(C,O,X,ht,x,E=4.8){let N=document.createElement("canvas");N.width=768,N.height=192;let z=N.getContext("2d");z.fillStyle="#173c39",z.beginPath(),z.roundRect(8,8,752,176,30),z.fill(),z.strokeStyle="#ffffff33",z.lineWidth=3,z.stroke(),z.textAlign="center",z.fillStyle="#ffffff",z.font="600 49px Inter, sans-serif",z.fillText(C,384,83),z.fillStyle="#c5eb9c",z.font="500 28px Inter, sans-serif",z.fillText(O,384,135);let I=new U0(N);I.colorSpace=Ee;let j=new D0(new x0({map:I,depthTest:!0,transparent:!0}));return j.position.set(X,ht,x),j.scale.set(E,E/4,1),d.add(j),j}let V=window.QuestCity,W=new ti;W.moveTo(1,3),W.lineTo(3,1),W.lineTo(53,1),W.lineTo(55,3),W.lineTo(55,33),W.lineTo(53,35),W.lineTo(3,35),W.lineTo(1,33),W.closePath();let $=new rs(W,{depth:1.1,bevelEnabled:!0,bevelThickness:.3,bevelSize:.3,bevelSegments:1,steps:1});$.rotateX(Math.PI/2),U($,"#c2c9c5",0,-.3,0),g(28,-1.4,18,51,.6,31,"#61777b");let Z="#485b65",ct="#e1e4da";for(let C of[13,28]){g(28,.01,C,51,.06,3,Z);for(let O of[-1,1])g(28,.055,C+O*1.6,51,.15,.2,ct);for(let O=7;O<50;O+=3)g(O,.052,C,1.3,.014,.065,"#e9d99b");for(let O of[8,20,33,46]){for(let X=0;X<6;X++)g(O,.06,C-1.2+X*.48,1.35,.015,.22,"#f4f0df");for(let X of[-1,1])g(O,.14,C+X*1.85,1.4,.03,.3,"#e4c578")}}for(let C of[4,52]){g(C,.025,20.5,3,.06,17.9,Z);for(let O=16;O<27;O+=2.8)g(C,.065,O,.065,.012,1.2,"#e9d99b");for(let O of[-1,1])g(C+O*1.6,.05,20.5,.2,.15,11.4,ct)}for(let C=7;C<51;C+=4)g(C,.015,20.4,.022,.012,10.8,"#acb9b5");for(let C of[17,21,24])g(28,.017,C,43,.012,.022,"#acb9b5");function Y(C,O){g(C,.13,O,.9,.26,.9,"#72887b"),g(C,.29,O,.78,.07,.78,"#557344"),g(C,1.1,O,.15,1.8,.15,"#80654d"),D(C,2.1,O,.9,"#52885e"),D(C-.25,2.6,O,.6,"#6b9c6d")}for(let C=1;C<t.length-1;C++)for(let O=1;O<t[C].length-1;O++)t[C][O]===e.TREE&&Y(O+.5,C+.5),t[C][O]===e.GRASS&&g(O+.5,.04,C+.5,1,.08,1,"#83a374"),t[C][O]===e.LANTERN&&(g(O+.5,1.55,C+.5,.09,3.1,.09,"#526a70"),g(O+.75,3.1,C+.5,.7,.12,.18,"#354f5d"),g(O+.85,3.04,C+.5,.38,.035,.14,"#fff0bd"));for(let[C,O]of[[12,20],[38,20],[23,19],[33,19]]){g(C,.42,O,1.45,.13,.5,"#a7835c"),g(C,.73,O-.23,1.45,.5,.09,"#b4936c");for(let X of[-.55,.55])g(C+X,.2,O,.08,.4,.4,"#53635e")}for(let C=0;C<5;C++)g(35+C*1.8,.025,3,.055,.025,2,"#eff0df"),g(35.9+C*1.8,.025,2,1.8,.025,.05,"#eff0df");let vt=[],Rt=[];for(let C of n){let O=new ge;O.position.set(C.x+C.w/2,0,C.y+C.h/2),d.add(O);let X={stockbit:7.7,"telkom-uni":5.4,"telkom-id":9.2,extra:6.4,"kb-bank":6,mediarumu:4.7}[C.id],ht=C.id==="extra";if(g(0,.12,0,4.15,.24,3.2,ht?"#a9a494":"#e2e3d9",O),ht){for(let I of[.4,2.4,4.4,6.4])if(g(0,I,0,3.7,.18,2.7,"#aab3b0",O),I<6)for(let j of[-1.6,0,1.6])for(let Q of[-1.1,1.1])g(j,I+1,Q,.17,2,.17,"#d3d4c8",O);g(-.9,1.3,-1.22,1.8,1.6,.2,"#b69b7d",O);for(let I of[-2,2]){g(I,3.1,1.6,.07,6.2,.07,"#d4a453",O);for(let j of[1,3,5])g(I,j,0,.07,.07,3.3,"#d4a453",O)}for(let I=0;I<7;I++)g(-1.8+I*.6,.6,1.9,.55,1.1,.07,I%2?"#e8c779":"#465c61",O);let E=new ge;E.position.set(1.45,0,-.65),O.add(E);for(let I of[-.22,.22])for(let j of[-.22,.22])g(I,4.8,j,.1,9.6,.1,"#e6b34f",E);for(let I=.6;I<9.6;I+=.7){g(0,I,0,.55,.055,.55,"#e6b34f",E);let j=g(0,I,.22,.06,.8,.05,"#c89538",E);j.rotation.z=.65}g(0,9.5,0,7.5,.3,.4,"#edbd5d",E),g(-2.9,9.25,0,1,.6,.7,"#677878",E),g(.65,9,0,.65,.65,.6,"#81b1b9",E);let N=g(2.7,7.2,0,.025,4.4,.025,"#56696b",E),z=g(2.7,4.9,0,.65,.35,.7,"#ba9a72",E);N.userData.dynamic=!0,z.userData.dynamic=!0,Rt.push({cable:N,load:z}),H("Coming Soon","UNDER CONSTRUCTION",C.x+2,7.5,C.y+1.5,4.6)}else{let E=C.id==="stockbit"?"#65a69d":C.id==="telkom-id"?"#7aaaba":C.id==="kb-bank"?"#b5b598":"#91b6be";g(0,X/2,0,3.6,X,2.65,"#d8dfd7",O),g(0,.7,1.37,3.55,1.2,.06,"#3c6671",O);for(let N=1.6;N<X-.4;N+=1.25){for(let z of[-1.22,-.4,.4,1.22])g(z,N+.36,1.355,.68,.88,.045,E,O);for(let z of[-.85,0,.85])g(1.815,N+.36,z,.035,.88,.7,E,O);g(0,N-.19,1.4,3.8,.13,.14,"#edf0e4",O)}g(-1.66,X/2,1.44,.23,X,.18,C.color,O),g(1.66,X/2,1.44,.23,X,.18,C.color,O),g(0,X+.1,0,3.85,.24,2.85,"#e4e7da",O),g(.65,X+.38,-.3,1,.45,.8,"#82948d",O);for(let N=0;N<4;N++)g(.3+N*.2,X+.62,-.3,.055,.02,.66,"#596f70",O);g(0,.74,1.41,.9,1.45,.07,"#85b7be",O),g(0,.74,1.46,.055,1.45,.035,"#e7e5d7",O),g(0,1.65,1.72,1.8,.13,.75,C.color,O),g(0,.06,1.75,1.7,.16,.6,"#e8e5d9",O),C.id==="telkom-id"&&(g(-.7,X+1,-.5,.06,1.8,.06,"#788888",O),g(-.7,X+1.5,-.5,.8,.05,.05,"#bdcec7",O)),C.id==="mediarumu"&&g(0,X-.45,1.48,2.8,.56,.1,"#ac84b5",O),H(C.name,C.tag,C.x+2,X+1.05,C.y+1.5,4.4)}let x=new Map;O.traverse(E=>{if(!(!E.isMesh||E.userData.dynamic)){if(!x.has(E.material.uuid)){let N=E.material.clone();N.transparent=!0,N.userData.window=["65a69d","7aaaba","b5b598","91b6be","3c6671","85b7be"].includes(N.color.getHexString()),x.set(E.material.uuid,N)}E.material=x.get(E.material.uuid)}}),vt.push({bounds:C,height:X,materials:[...x.values()]})}d.updateMatrixWorld(!0);let Pt=new Map;d.traverse(C=>{if(!C.isMesh||C.userData.dynamic)return;let O=`${C.geometry.uuid}:${C.material.uuid}:${C.castShadow}`;Pt.has(O)||Pt.set(O,[]),Pt.get(O).push(C)});for(let C of Pt.values()){if(C.length<3)continue;let O=C[0],X=new L0(O.geometry,O.material,C.length);X.castShadow=O.castShadow,X.receiveShadow=!0,C.forEach((ht,x)=>{X.setMatrixAt(x,ht.matrixWorld),ht.removeFromParent()}),X.instanceMatrix.needsUpdate=!0,X.computeBoundingSphere(),d.add(X)}function Xt(C,O=!1,X=!1){let ht=new ge;d.add(ht);let x=new ge;ht.add(x);let E=g(-.12,.2,0,.18,.4,.22,"#294951",x),N=g(.12,.2,0,.18,.4,.22,"#294951",x);g(0,.64,0,.52,.54,.32,C,x),D(0,1.1,0,.3,"#efbc8d",x),X||D(0,1.29,-.025,.3,O?"#df714e":"#554738",x),O&&g(0,1.22,.23,.37,.06,.26,"#df714e",x);let z=[];for(let I of[-1,1])z.push(g(I*.33,.61,0,.15,.45,.2,C,x)),X||D(I*.33,.36,.015,.095,"#efbc8d",x),X||g(I*.11,1.1,.26,.045,.05,.025,"#23333b",x);return O&&g(0,.7,-.23,.39,.4,.2,"#c89954",x),ht.userData={body:x,leftLeg:E,rightLeg:N,arms:z},ht}let Zt=Xt("#ffce63",!0),re=U(new os(.45,.5,40),"#e6f9ac",0,.09,0);re.rotation.x=-Math.PI/2,re.castShadow=!1,s.forEach(C=>{Xt(C.color).position.set(C.x+.4,0,C.y+.4)});let Jt=a.x+.38,K=a.y+.44;g(Jt,.09,K,3.2,.18,2.35,"#dce4e3"),g(Jt-.9,1.35,K-.6,.22,2.7,.5,"#26434d"),g(Jt,2.75,K,3.25,.16,2.35,"#edf4f0"),g(Jt+.55,2.86,K-.25,2.4,.08,1.85,"#344f58");let lt=g(Jt+.48,1.35,K-.74,1.9,2.5,.055,"#9bc9d1");lt.material=new Z0({color:"#a6d3dd",transparent:!0,opacity:.3,roughness:.18,metalness:.2,depthWrite:!1}),g(Jt+.5,.6,K+.15,1.5,1.05,.55,"#e8eeeb"),g(Jt+.5,1.16,K+.15,1.6,.09,.64,"#32555e"),g(Jt-1,1.25,K+.5,.52,2.35,.24,"#203a47");let Lt=g(Jt-1,1.47,K+.64,.43,1.3,.025,"#91e9d9");Lt.material=new Ke({color:"#91e9d9"}),H("i","ABOUT",Jt-1,1.65,K+.68,1.25),H("ABOUT AFFAN","PROFILE & CV",Jt,3.45,K,4.3);let Ht=[];for(let C of vt){let O=C.bounds,X=th[O.id];if(!X)continue;let ht=X.ratio>1?1.1:2.65,x=ht*X.ratio;g(O.x+2,C.height-.45,O.y+3.02,ht+.3,x+.25,.16,"#f6f3e8");let E=new L0(B,new Z0({roughness:.65}),X.spans.length),N=new ye,z=new Qt;X.spans.forEach(([rt,st,Ct,bt,Ot],Kt)=>{N.position.set(O.x+2+rt*ht,C.height-.45+st*ht,O.y+3.15),N.scale.set(Ct*ht,bt*ht,.13),N.updateMatrix(),E.setMatrixAt(Kt,N.matrix),E.setColorAt(Kt,z.setHex(Ot))}),E.castShadow=!0,d.add(E);let I=new ge;I.position.set(O.x+2,.08,O.y+1.5),d.add(I);for(let rt=0;rt<C.height-.8;rt+=1.25){g(0,rt,0,3.45,.065,2.5,"#cbd8d6",I);for(let st of[-1.1,0,1.1])for(let Ct of[-.65,.2]){g(st,rt+.32,Ct,.75,.05,.38,"#bda181",I),g(st,rt+.47,Ct+.12,.3,.22,.035,"#335665",I),g(st,rt+.47,Ct+.145,.25,.16,.015,"#b4e1d2",I);let bt=Xt(O.id==="telkom-uni"?"#bf685e":"#7392aa",!1,!0);bt.removeFromParent(),I.add(bt),bt.position.set(st,rt,Ct-.28),bt.scale.setScalar(.42),bt.userData.arms.forEach(Ot=>Ot.rotation.x=-1),bt.userData.leftLeg.rotation.x=-1.2,bt.userData.rightLeg.rotation.x=-1.2}}I.updateWorldMatrix(!0,!0);let j=I.matrixWorld.clone().invert(),Q=new Map;I.traverse(rt=>{if(!rt.isMesh)return;let st=rt.geometry.uuid+rt.material.uuid;Q.has(st)||Q.set(st,[]),Q.get(st).push(rt)});for(let rt of Q.values()){let st=rt[0],Ct=new L0(st.geometry,st.material,rt.length);rt.forEach((bt,Ot)=>{Ct.setMatrixAt(Ot,new le().multiplyMatrices(j,bt.matrixWorld)),bt.removeFromParent()}),I.add(Ct)}for(let rt=0;rt<C.height-.8;rt+=1.25){let st=Xt(O.id==="telkom-uni"?"#d59b64":"#9daec9",!1,!0);st.removeFromParent(),I.add(st),st.scale.setScalar(.43),st.position.set(0,rt,.95),st.userData.floor=rt,Ht.push(st)}I.visible=!1,C.interior=I}g(45.42,.6,7.85,.9,1.2,.3,"#b89b7c"),H("NEXT CHAPTER","OPEN TO OPPORTUNITIES",49,3.25,9,4.8);let Nt=[];for(let[C,O]of[[6.5,10.5],[23,10.5],[36,10.5],[49,10.5],[6.5,30],[23,26],[38,26],[49,30]]){g(C,1.5,O,.09,3,.09,"#526269");let X=g(C,3,O,.4,.18,.4,"#fff1b4");X.material=new Z0({color:"#fff2bd",emissive:"#ffd08a",emissiveIntensity:1});let ht=new hs("#ffdaa2",5,7,2);ht.position.set(C,2.8,O),d.add(ht),Nt.push({bulb:X,light:ht,x:C,z:O})}let Wt=new L0(new fn(1),new Ke({transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,blending:ri,toneMapped:!1}),2400);Wt.name="district-fireworks",Wt.renderOrder=5,Wt.count=0,Wt.frustumCulled=!1,d.add(Wt);let oe=new ye,P=new Qt,ot=-1,it=1,nt=U(new ls(.64,.15,6,20),"#b1eab9",o.x+.5,.94,o.y+.5),tt=U(new Qn(.52,32),"#5cbca0",o.x+.5,.94,o.y+.51);tt.material=new Ke({color:"#a2efbb",transparent:!0,opacity:.6,side:Qe}),H("Portal","BACK TO START",o.x+.5,2.6,o.y+.5,3),g(l.x+.4,.06,l.y,1.6,.12,1.05,"#708d88"),g(l.x+.4,.55,l.y-.5,1.6,1.1,.2,"#476a70");for(let C=0;C<3;C++)g(l.x-.1+C*.5,.8,l.y-.38,.25,.11,.025,"#b7e2a3");H("Service Hub","ROBOT SUPPORT",l.x+.4,2,l.y,3.2);function yt(C,O,X,ht=!1){let x=document.createElement("canvas");x.width=C,x.height=O,X(x.getContext("2d"),C,O);let E=new U0(x);return E.colorSpace=Ee,ht&&(E.magFilter=Le,E.minFilter=Le,E.generateMipmaps=!1),E}function dt(C,O,X,ht,x,E){let N=new Pe(new pn(O,X),new Ke({map:C,toneMapped:!1}));return N.position.set(ht,x,E),d.add(N),N}let Mt=yt(128,128,C=>{C.fillStyle="#bce898",C.beginPath(),C.arc(64,64,54,0,Math.PI*2),C.fill(),C.strokeStyle="#1e4538",C.lineWidth=14,C.lineCap="round",C.lineJoin="round",C.beginPath(),C.moveTo(38,66),C.lineTo(56,84),C.lineTo(91,45),C.stroke()});function qt(C,O,X,ht,x,E,N,z){let I=document.createElement("canvas");I.width=E,I.height=N;let j=new U0(I);j.colorSpace=Ee;let Q=(...st)=>{let Ct=I.getContext("2d");Ct.clearRect(0,0,E,N),z(Ct,E,N,...st),j.needsUpdate=!0};Q();let rt=dt(j,C,O,X,ht,x);return rt.userData.redraw=Q,rt}function Yt(){let C=Xt("#f08a3c",!1,!0);D(0,1.34,0,.32,"#ffd066",C.userData.body),g(0,.68,.18,.5,.12,.04,"#edf2bb",C.userData.body);let O=new ge;return O.position.set(.4,.8,.15),C.userData.body.add(O),g(0,.16,0,.06,.42,.06,"#71838a",O),g(0,.38,0,.22,.09,.09,"#9aa8ad",O),C.userData.tool=O,C.visible=!1,C}function T(){let C=document.createElement("canvas");C.width=320,C.height=104;let O=new U0(C);O.colorSpace=Ee;let X=new D0(new x0({map:O,transparent:!0,depthTest:!1}));X.scale.set(2.9,.94,1),X.renderOrder=5,X.visible=!1,d.add(X);let ht="";return X.userData.set=x=>{if(x===ht)return;ht=x;let E=C.getContext("2d");E.clearRect(0,0,320,104),E.fillStyle="#173c39",E.beginPath(),E.roundRect(4,4,312,96,24),E.fill(),E.strokeStyle="#e8d28c",E.lineWidth=4,E.stroke(),E.textAlign="center",E.fillStyle="#e8d28c",E.font="700 23px Inter, sans-serif",E.fillText("\u{1F527} FIXING",160,40),E.fillStyle="#ffffff",E.font='700 38px "JetBrains Mono", monospace',E.fillText(x,160,84),O.needsUpdate=!0},X}let v=[],k=null;for(let C of c){let{x:O,y:X}=C,ht=2.4,x=[],E=[],N=null;if(C.id==="typo"){g(O,1.2,X,.12,2.4,.12,"#526269"),g(O,2.4,X-.04,3.5,1.1,.08,"#173c39");let Q=rt=>(st,Ct,bt)=>{st.fillStyle="#173c39",st.fillRect(0,0,Ct,bt),st.fillStyle="#ffffff",st.font="700 76px Inter, sans-serif",st.textAlign="center",st.textBaseline="middle",st.fillText(rt,Ct/2,bt/2+3)};x.push(qt(3.4,1.04,O,2.4,X+.005,768,240,Q("Infromation Centre \u2192"))),E.push(qt(3.4,1.04,O,2.4,X+.006,768,240,Q("Information Centre \u2192"))),ht=3.4}else if(C.id==="clock"){g(O,1.3,X,.14,2.6,.14,"#526269"),g(O,3,X,2.1,.9,.32,"#26434d");let Q=Ct=>(bt,Ot,Kt,G="NaN:NaN")=>{bt.fillStyle="#111a1d",bt.fillRect(0,0,Ot,Kt),bt.fillStyle=Ct,bt.font='700 92px "JetBrains Mono", monospace',bt.textAlign="center",bt.textBaseline="middle",bt.fillText(G,Ot/2,Kt/2+4)};x.push(qt(1.92,.72,O,3,X+.165,384,144,Q("#ff5a4a")));let rt=qt(1.92,.72,O,3,X+.166,384,144,Q("#9ff0b8"));E.push(rt);let st="";N=()=>{let Ct=new Date,bt=String(Ct.getHours()).padStart(2,"0")+":"+String(Ct.getMinutes()).padStart(2,"0");bt!==st&&(st=bt,rt.userData.redraw(bt))},ht=4}else if(C.id==="lamp"){if(k=Nt.reduce((Q,rt)=>!Q||Math.hypot(rt.x-O,rt.z-X)<Math.hypot(Q.x-O,Q.z-X)?rt:Q,null),k){let Q=new D0(new x0({map:yt(128,128,rt=>{let st=rt.createRadialGradient(64,64,4,64,64,62);st.addColorStop(0,"#fff6cfff"),st.addColorStop(.35,"#ffd27a99"),st.addColorStop(1,"#ffd27a00"),rt.fillStyle=st,rt.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,blending:ri,toneMapped:!1}));Q.scale.set(2.2,2.2,1),Q.position.set(k.x,3,k.z),d.add(Q),k.halo=Q}ht=4.1}else C.id==="atm"&&(g(O,1,X,1.05,2,.6,"#3a4f57"),g(O,1.98,X+.02,1.08,.12,.64,"#c9962a"),g(O,.88,X+.33,.66,.09,.14,"#22343a"),g(O,.66,X+.32,.46,.18,.03,"#d9dccf"),x.push(qt(.84,.56,O,1.4,X+.305,256,170,(Q,rt,st)=>{Q.fillStyle="#1d4ed8",Q.fillRect(0,0,rt,st),Q.fillStyle="#ffffff",Q.textAlign="center",Q.font="800 72px Inter, sans-serif",Q.fillText("500",rt/2,86),Q.font="600 22px Inter, sans-serif",Q.fillText("Internal Server Error",rt/2,130)})),E.push(qt(.84,.56,O,1.4,X+.306,256,170,(Q,rt,st)=>{Q.fillStyle="#0f5f4a",Q.fillRect(0,0,rt,st),Q.fillStyle="#ffffff",Q.textAlign="center",Q.font="800 44px Inter, sans-serif",Q.fillText("WELCOME",rt/2,80),Q.font="600 22px Inter, sans-serif",Q.fillText("Insert your card",rt/2,124)})),ht=2.6);let z=new D0(new x0({map:Mt,transparent:!0,depthTest:!1}));z.scale.set(.6,.6,1),z.position.set(O,ht,X),z.visible=!1,z.renderOrder=4,d.add(z);let I=T();I.position.set(O,ht+.55,X);let j=Yt();E.forEach(Q=>{Q.visible=!1}),v.push({id:C.id,x:O,z:X,marker:z,countdown:I,tech:j,broken:x,fixed:E,onFixedFrame:N,isLamp:C.id==="lamp"})}function q(C,O){let X=document.createElement("canvas");X.width=128,X.height=128;let ht=X.getContext("2d");ht.fillStyle=O,ht.beginPath(),ht.roundRect(10,8,108,90,25),ht.fill(),ht.beginPath(),ht.moveTo(52,96),ht.lineTo(64,114),ht.lineTo(76,96),ht.fill(),ht.fillStyle="#25414b",ht.font="bold 60px Inter, sans-serif",ht.textAlign="center",ht.fillText(C,64,73);let x=new U0(X);return x.colorSpace=Ee,x}let at=q("\u2026","#fff4cb"),J=q("\u2713","#bde1c2"),zt=new Map,gt=[];function Bt(C){let O=g(.34,.96,.14,.13,.4,.13,"#e8b951",C.userData.body);O.visible=!1,C.userData.launcher=O,gt.push(C)}for(let C of[...V.stories,...V.crowd,...V.workers]){let O=Xt(C.color,!1,!0);if(Bt(O),C.id.startsWith("f")){let X=new D0(new x0({map:at,transparent:!0,depthTest:!1}));X.scale.set(.65,.65,1),X.position.y=1.95,O.add(X),O.userData.bubble=X}if(C.id.startsWith("worker")&&(D(0,1.34,0,.32,"#ffd066",O.userData.body),g(0,.68,.18,.5,.12,.04,"#edf2bb",O.userData.body),C.id==="worker-carry"&&g(0,.55,.46,.55,.42,.42,"#b8a07d",O.userData.body),C.id==="worker-hammer")){let X=new ge;X.position.set(.4,.8,.15),O.userData.body.add(X),g(0,.15,0,.05,.4,.05,"#927954",X),g(0,.34,0,.27,.13,.13,"#71838a",X),O.userData.hammer=X}zt.set(C.id,O)}function Ft(C,O,X,ht,x){let E=U(new Ji(ht,ht,.16,10),"#31464e",C,O,X,x);return E.rotation.z=Math.PI/2,E}let ft=new Map,At=new Map;for(let C of V.traffic){let O=new ge;d.add(O);let X=new ge;if(O.add(X),O.userData.rider=X,C.kind==="car"){g(0,.44,0,1.05,.46,1.95,C.color,O),g(0,.85,-.13,.87,.45,1.08,"#bbd8d8",O),g(0,1.1,-.18,.92,.08,1.08,C.color,O),g(0,.84,.43,.76,.32,.035,"#456c7d",O);for(let E of[-.54,.54])for(let N of[-.63,.63])Ft(E,.25,N,.24,O);for(let E of[-.32,.32])g(E,.48,.99,.24,.12,.035,"#fff0bd",O),g(E,.48,-.99,.2,.1,.035,"#d66e61",O);let x=new ge;x.position.set(.55,.55,.42),O.add(x),g(0,0,-.42,.065,.45,.85,C.color,x),O.userData.door=x,D(0,.99,-.07,.18,"#edbc91",X)}else{for(let x of[-.54,.54])Ft(0,.29,x,.28,O);g(0,.5,0,.26,.25,.85,C.color,O),g(0,.7,-.2,.35,.13,.46,"#354d53",O),g(0,.85,.39,.68,.06,.08,"#526970",O),g(0,1.01,-.08,.42,.5,.29,C.color,X),D(0,1.45,-.02,.25,"#f0dabb",X),D(0,1.59,-.04,.27,"#3d6473",X),g(0,.64,.55,.22,.19,.11,"#f9e6b3",O)}ft.set(C.id,O);let ht=Xt(C.color,!1,!0);ht.name="celebrating-driver-"+C.id,ht.visible=!1,Bt(ht),At.set(C.id,ht)}let Gt=new Map;function kt(){let C=new ge;d.add(C),g(0,.39,0,.65,.53,.78,"#e4e8d9",C),g(0,.63,0,.7,.09,.8,"#6f999d",C),g(0,.4,.4,.43,.19,.03,"#385a69",C);for(let E of[-.12,.12])g(E,.42,.43,.075,.045,.025,"#d3ebec",C);for(let E of[-.35,.35])for(let N of[-.24,.24])Ft(E,.17,N,.15,C);g(.2,.83,-.2,.03,.32,.03,"#52676b",C);let O=D(.2,1,-.2,.11,"#ef9670",C);C.userData.status=O;let X=H("\u26A0 ERROR","NAVIGATION FAULT",0,0,0,2.3);d.remove(X),C.add(X),X.position.y=2,C.userData.warning=X;let ht=[];for(let E=0;E<3;E++){let N=D(0,1+E*.3,0,.18,"#69747b",C);N.material=N.material.clone(),N.material.transparent=!0,ht.push(N)}C.userData.smoke=ht;let x=new qi(new Ie().setFromPoints([new L(-.4,.8,0),new L(-.7,1.05,0),new L(-.48,1.1,0),new L(-.65,1.35,0)]),new Kn({color:"#ffce64"}));return C.add(x),C.userData.arc=x,C}let Et=[];for(let[C,O,X]of[[7,-3,1],[24,-5,1.3],[51,2,1],[58,22,.8]]){let ht=new ge;ht.position.set(C,9.5,O),d.add(ht);for(let x=0;x<4;x++){let E=D((x-1.5)*.95,Math.sin(x*2)*.2,0,.95,"#e8f0df",ht);E.castShadow=!1}ht.scale.setScalar(X),Et.push({object:ht,x:C})}let $t=U(new fn(.16),"#fff5bc",0,2,0),F=new L0(new fn(1),new Ke({color:"#ffffff"}),128);F.count=0,F.frustumCulled=!1,d.add(F);let mt=new ye,St=new Qt,Dt=new Jn;Dt.add(new ii("#f4fbff","#5b6f4e",2.5));let pt=new si("#fff1cb",2.4);pt.position.set(-3,6,6),Dt.add(pt);let et=new De(30,1,.1,200),It=new ge;Dt.add(It);let Vt=new ge;It.add(Vt);let ce=[-1,1].map(C=>{let O=new ge;return O.position.set(C*.12,.42,0),Vt.add(O),g(0,-.2,0,.18,.4,.22,"#294951",O),g(0,-.39,.05,.2,.07,.3,"#1d2b30",O),O});g(0,.66,0,.54,.56,.32,"#7cc59a",Vt),g(0,.68,.165,.15,.19,.02,"#f6f3e8",Vt),g(0,.8,.165,.03,.1,.02,"#2f6f52",Vt),D(0,1.12,0,.3,"#efbc8d",Vt),D(0,1.3,-.025,.31,"#3b2f26",Vt);for(let C of[-1,1])g(C*.11,1.12,.26,.045,.06,.025,"#23333b",Vt);g(0,1.01,.26,.12,.025,.02,"#a8574a",Vt);let se=[-1,1].map(C=>{let O=new ge;return O.position.set(C*.34,.86,0),Vt.add(O),g(0,-.22,0,.15,.45,.2,"#7cc59a",O),D(0,-.48,.015,.095,"#efbc8d",O),O}),We=new Pe(new Qn(.45,28),new Ke({color:"#08161b",transparent:!0,opacity:.3,depthWrite:!1}));We.rotation.x=-Math.PI/2,We.position.y=.004,It.add(We),It.traverse(C=>{C.castShadow=!1,C.receiveShadow=!1});let Be=3600,pi=-44,d0=Math.tan(vn.degToRad(15)),_e={start:0,arrived:!1,done:!1,anchor:null},B0=new L;function xs(){let C=p<.9,O=C?-.7:-.86,X=C?.02:-.06,ht=C?0:.5,x=1.48/(X-O);return{k:x,dist:x/d0,height:-O*x,x:ht*x*p}}function Tn(C,O){if(_e.done)return;_e.start||(_e.start=C);let X=xs();et.aspect=p,et.position.set(0,X.height,X.dist),et.lookAt(0,X.height,0),et.updateProjectionMatrix();let ht=t0?1:Math.min((C-_e.start)/Be,1),x=1-Math.pow(1-ht,2.2),E=.08*(X.dist-pi)*d0*p;It.position.set(E+(X.x-E)*x,0,pi*(1-x));let N=ht<1,z=N?Math.sin(O*9):0;if(ce[0].rotation.x=z*.55,ce[1].rotation.x=-z*.55,se[0].rotation.x=-z*.45,Vt.position.y=N?Math.abs(z)*.05:0,N)se[1].rotation.set(z*.45,0,0),Vt.rotation.y=0;else{let Q=(C-_e.start-Be)/1e3;Vt.rotation.y=p<.9?0:-.22,se[1].rotation.set(0,0,2.5+(t0?0:Math.sin(Q*7)*.35)),Vt.position.y=t0?0:Math.max(0,Math.sin(Q*2.2))*.02}f.autoClear=!1,f.clearDepth(),f.render(Dt,et),f.autoClear=!0,B0.set(It.position.x,1.55,It.position.z).project(et);let I=(B0.x*.5+.5)*innerWidth,j=(-B0.y*.5+.5)*innerHeight;B0.set(It.position.x+.4,1.55,It.position.z).project(et),_e.anchor={x:I,y:j,r:Math.abs((B0.x*.5+.5)*innerWidth-I)},!N&&!_e.arrived&&(_e.arrived=!0,window.dispatchEvent(new CustomEvent("greeter:arrived")))}let j0=new L,tn=new L;function mi(C,O,X=1.9){return j0.set(C/32,X,O/32).project(_),{x:(j0.x*.5+.5)*innerWidth,y:(-j0.y*.5+.5)*innerHeight,visible:j0.z<1}}let Xe=document.createElement("div");Xe.id="world-direction",Xe.setAttribute("aria-hidden","true"),Xe.innerHTML="<span>\u27A4</span>",document.getElementById("game-root").appendChild(Xe);function vs(){p=innerWidth/innerHeight,f.setSize(innerWidth,innerHeight)}window.addEventListener("resize",vs),vs();function Aa(C,O,X){let ht=performance.now(),x=Math.min((ht-w)/1e3,.05);w=ht;let E=t0?0:ht/1e3,N=C.state==="celebration",z=V.celebrationMix,I=C.state==="title"||C.state==="celebration",j=new Date,Q=j.getHours()*60+j.getMinutes();if(Q!==ot){ot=Q;let{daylight:G,phase:ut}=V.getTimeOfDay(j);it=G,M.intensity=.85+G*1.55,A.intensity=.45+G*2.95,A.color.set(G<.9?"#b8ccff":"#fff1cb"),d.background.set("#101e38").lerp(new Qt("#638b99"),G),d.fog.color.copy(d.background),Nt.forEach(({bulb:Ut,light:xt})=>{xt.intensity=(1-G)*8,Ut.material.emissiveIntensity=1-G}),vt.forEach(Ut=>Ut.materials.forEach(xt=>{xt.userData.window&&(xt.emissive.set("#efc986"),xt.emissiveIntensity=(1-G)*.55)}));let Tt=document.getElementById("time-badge");Tt&&(Tt.textContent={night:"\u263E NIGHT",dawn:"\u2600 DAWN",day:"\u2600 DAY",dusk:"\u25D0 DUSK"}[ut]+" \xB7 "+j.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))}let rt=I?p<1?49:42:p<1?24:21,st=t0?1:1-Math.exp(-x*4);b+=(rt-b)*st,tn.set(I?28:C.player.x/32+.32,N?3:0,I?17:C.player.y/32+.4),y.lerp(tn,st),_.position.copy(y).add(m),_.lookAt(y),_.left=-b*p/2,_.right=b*p/2,_.top=b/2,_.bottom=-b/2,_.updateProjectionMatrix(),_.updateMatrixWorld(),Zt.position.set(C.player.x/32+.32,.03,C.player.y/32+.4);let Ct=Zt.userData.body;Ct.rotation.y={down:0,up:Math.PI,left:-Math.PI/2,right:Math.PI/2}[C.player.dir];let bt=C.player.moving&&C.state==="playing"?Math.sin(E*14):0;Zt.userData.leftLeg.rotation.x=bt*.6,Zt.userData.rightLeg.rotation.x=-bt*.6,Ct.position.y=Math.abs(bt)*.055,re.position.set(Zt.position.x,.09,Zt.position.z);for(let G of[...V.stories,...V.crowd,...V.workers]){let ut=zt.get(G.id);ut.position.set(G.x,.06,G.z),ut.userData.body.rotation.y=G.angle,ut.userData.launcher.visible=N,ut.userData.arms[1].rotation.x=N?-2.6:0;let Tt=G.moving?Math.sin(E*9+G.x)*.5:0;if(ut.userData.leftLeg.rotation.x=Tt,ut.userData.rightLeg.rotation.x=-Tt,ut.userData.bubble&&(ut.userData.bubble.visible=!N,ut.userData.bubble.material.map=G.heard?J:at),ut.userData.hammer){ut.userData.hammer.visible=!N;let Ut=-.8+Math.sin(E*5)*1.1;ut.userData.hammer.rotation.x=Ut,N||(ut.userData.arms[1].rotation.x=Ut)}}for(let G of V.traffic){let ut=ft.get(G.id);ut.position.set(G.x,.08,G.z),ut.rotation.y=G.angle;let Tt=At.get(G.id),Ut=z>.02;Tt.visible=Ut,ut.userData.rider.visible=!Ut;let xt=z*z*(3-2*z);Tt.position.set(G.x+Math.cos(G.angle)*1.55*xt,.08+(1-xt)*.25,G.z-Math.sin(G.angle)*1.55*xt),Tt.userData.body.rotation.y=G.angle,Tt.userData.launcher.visible=N&&z>.8,Tt.userData.arms[1].rotation.x=N&&z>.8?-2.6:0;let jt=!t0&&z>0&&z<1?Math.sin(E*12)*.5:0;Tt.userData.leftLeg.rotation.x=jt,Tt.userData.rightLeg.rotation.x=-jt,ut.userData.door&&(ut.userData.door.rotation.y=-Math.sin(z*Math.PI)*1.35)}for(let{cable:G,load:ut}of Rt){let Tt=Math.sin(E*.45)*.65;ut.position.y=4.9+Tt,G.scale.y=4.4-Tt,G.position.y=7.2+Tt/2}for(let G of vt){let ut=G.bounds,Tt=!I&&Zt.position.x>ut.x-.65&&Zt.position.x<ut.x+ut.w+.65&&Zt.position.z<ut.y+ut.h&&Zt.position.z>ut.y-G.height*1.05;G.interior&&(G.interior.visible=Tt);for(let Ut of G.materials)Ut.opacity+=((Tt?.2:1)-Ut.opacity)*st,Ut.depthWrite=Ut.opacity>.95}Ht.forEach((G,ut)=>{let Tt=E*.7+ut,Ut=!t0;G.position.x=Math.sin(Tt)*1.3,G.userData.body.rotation.y=Math.cos(Tt)>0?Math.PI/2:-Math.PI/2,G.userData.leftLeg.rotation.x=Ut?Math.sin(E*8+ut)*.45:0,G.userData.rightLeg.rotation.x=-G.userData.leftLeg.rotation.x});let Ot=(ht-C.celebrationTime)/1e3;Wt.count=0,N&&!t0&&gt.forEach((G,ut)=>{if(!G.visible||!G.userData.launcher.visible)return;let Tt=Ot-1-ut*.07;if(Tt<0)return;let Ut=Tt%4.6,xt=1.25,jt=Ut-xt;G.updateWorldMatrix(!0,!0);let ee=G.userData.launcher.getWorldPosition(new L),Me=new L(ee.x+(28-ee.x)*.24,10+ut%4*1.3,ee.z+(16-ee.z)*.24),e0=(ut*.137+Math.floor(Tt/4.6)*.17)%1,Re=Ut<xt?8:48;for(let Ue=0;Ue<Re;Ue++){let he;if(Ut<xt){let ve=Math.max(0,(Ut-Ue*.023)/xt);oe.position.copy(ee).lerp(Me,ve),he=(1-Ue/9)*.13}else{let ve=jt*3.1,Te=Math.acos(1-2*(Ue+.5)/48),Se=Ue*2.39996;oe.position.set(Me.x+Math.sin(Te)*Math.cos(Se)*ve,Me.y+Math.cos(Te)*ve-jt*jt*.65,Me.z+Math.sin(Te)*Math.sin(Se)*ve),he=Math.max(0,1-jt/3.35)*(.12+Ue%3*.028)}oe.scale.setScalar(he),oe.updateMatrix(),Wt.setMatrixAt(Wt.count,oe.matrix),Wt.setColorAt(Wt.count,P.setHSL(e0,.85,Ut<xt?.78:.65)),Wt.count++}}),Wt.instanceMatrix.needsUpdate=!0,Wt.instanceColor&&(Wt.instanceColor.needsUpdate=!0);let Kt=O.reduce((G,ut)=>G+Number(ut.caught),0);for(let G of O){Gt.has(G.id)||Gt.set(G.id,kt());let ut=Gt.get(G.id);if(ut.userData.warning.visible=!G.caught,ut.userData.arc.visible=!G.caught,ut.userData.smoke.forEach((Tt,Ut)=>{Tt.visible=!G.caught;let xt=(E*.5+Ut/3)%1;Tt.position.set(Math.sin(Ut+E)*.12,1+xt,.05),Tt.scale.setScalar(.12+xt*.3),Tt.material.opacity=(1-xt)*.6}),ut.rotation.z=G.caught?0:Math.sin(E*7)*.06,G.caught){ut.visible=G.cageIdx>=Kt-6;let Tt=Math.max(0,Math.min(1,((ht-(G.repairedAt||0))/1e3-1)/7)),Ut=Tt*Tt*(3-2*Tt),xt=l.x+.05+G.cageIdx%3*.4,jt=l.y-.05+Math.floor(G.cageIdx/3)%2*.35;ut.position.set(vn.lerp(G.px/32+.3,xt,Ut),.08,vn.lerp(G.py/32+.4,jt,Ut)),ut.rotation.y=Tt<1?Math.atan2(xt-G.px/32,jt-G.py/32):0,ut.userData.status.material=eh("#8fd3a1"),ut.scale.setScalar(1-Ut*.35)}else ut.position.set(G.px/32+.3,.035+Math.abs(Math.sin(E*10))*.035,G.py/32+.4),ut.rotation.y=Math.atan2(G.targetTx-G.px/32,G.targetTy-G.py/32)}for(let G of v){let ut=h?h(G.id):{status:"open",remaining:0,elapsed:0},Tt=ut.status==="fixed",Ut=ut.status==="fixing";if(G.broken.forEach(xt=>{xt.visible=!Tt}),G.fixed.forEach(xt=>{xt.visible=Tt}),Tt&&G.onFixedFrame&&G.onFixedFrame(),G.isLamp&&k)if(Tt)k.bulb.material.emissiveIntensity=1-it,k.light.intensity=(1-it)*8,k.halo&&(k.halo.visible=!1);else{let xt=Math.sin(ht/1e3*23)+Math.sin(ht/1e3*7.3)+Math.sin(ht/1e3*1.7),jt=t0||xt>-.5;k.bulb.material.emissiveIntensity=jt?2.6:.04,k.light.intensity=jt?7:0,k.halo&&(k.halo.visible=jt)}if(G.marker.visible=!I&&Tt,G.countdown.visible=!I&&Ut,G.tech.visible=Ut,Ut){let xt=Math.ceil(ut.remaining/1e3);G.countdown.userData.set(Math.floor(xt/60)+":"+String(xt%60).padStart(2,"0"));let jt=Math.min(1,ut.elapsed/2500),ee=jt*jt*(3-2*jt),Me=G.x+.95,e0=G.z+.7,Re=G.x+4.5,Ue=G.z+2.2;G.tech.position.set(vn.lerp(Re,Me,ee),.06,vn.lerp(Ue,e0,ee));let he=G.tech.userData.body,ve=jt<1;he.rotation.y=ve?Math.atan2(Me-Re,e0-Ue):-Math.PI*.75;let Te=ve&&!t0?Math.sin(E*12)*.5:0;G.tech.userData.leftLeg.rotation.x=Te,G.tech.userData.rightLeg.rotation.x=-Te;let Se=ve||t0?0:-.9+Math.sin(E*6)*.8;G.tech.userData.tool.rotation.x=Se,G.tech.userData.arms[1].rotation.x=Se}}Et.forEach((G,ut)=>{G.object.position.x=G.x+Math.sin(E*.13+ut)*1.2}),nt.rotation.z=Math.sin(E*.6)*.05,tt.material.opacity=.5+Math.sin(E*2)*.12,F.count=t0?0:Math.min(u.length,128);for(let G=0;G<F.count;G++){let ut=u[G],Tt=Math.max(0,ut.life/ut.maxLife);mt.position.set(ut.x/32,.3+Tt*.7,ut.y/32),mt.scale.setScalar(ut.size/32*Tt),mt.updateMatrix(),F.setMatrixAt(G,mt.matrix),F.setColorAt(G,St.set(ut.color))}if(F.instanceMatrix.needsUpdate=!0,F.instanceColor&&(F.instanceColor.needsUpdate=!0),$t.visible=!!X&&!I,X&&($t.position.set(X.x/32,2.5+Math.sin(E*3)*.16,X.y/32),$t.rotation.y=E),Xe.style.display="none",X&&C.state==="playing"){let G=mi(X.x,X.y),ut=48;if(G.x<ut||G.x>innerWidth-ut||G.y<ut||G.y>innerHeight-ut){let Tt=G.x-innerWidth/2,Ut=G.y-innerHeight/2,xt=Math.min((innerWidth/2-ut)/Math.max(Math.abs(Tt),.001),(innerHeight/2-ut)/Math.max(Math.abs(Ut),.001));Xe.style.display="grid",Xe.style.left=innerWidth/2+Tt*xt+"px",Xe.style.top=innerHeight/2+Ut*xt+"px",Xe.firstElementChild.style.transform=`rotate(${Math.atan2(Ut,Tt)}rad)`}}f.render(d,_),C.state!=="title"&&_e.start&&(_e.done=!0),C.state==="title"&&typeof f.clearDepth=="function"&&Tn(ht,E)}return document.getElementById("game-root").prepend(f.domElement),f.domElement.addEventListener("webglcontextlost",C=>{C.preventDefault(),delete window.QuestWorld3D,document.body.classList.remove("world-3d"),Xe.style.display="none"}),document.body.classList.add("world-3d"),{render:Aa,project:mi,greeterAnchor:()=>_e.arrived&&!_e.done?_e.anchor:null,skipGreeter:()=>{!_e.arrived&&_e.start&&(_e.start=performance.now()-Be)},resetGreeter:()=>{_e.done=!1,_e.arrived=!1,_e.start=performance.now()-Be}}}async function tp(){try{document.fonts?.ready&&await document.fonts.ready,window.QuestWorld3D=jf(window.QuestWorldData())}catch(i){console.warn("3D rendering unavailable.",i)}}window.QuestWorldReady=tp();})();
