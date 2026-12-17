(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cl=0,go=1,Il=2;var gs=1,Pl=2,T0=3,O0=0,Ze=1,Ke=2,G0=0,Sn=1,Dn=2,_o=3,xo=4,Dl=5,tn=100,Ll=101,Ul=102,Nl=103,Fl=104,Ol=200,Bl=201,zl=202,kl=203,er=204,nr=205,Hl=206,Vl=207,Gl=208,Wl=209,Xl=210,ql=211,Yl=212,Zl=213,Jl=214,Lr=0,Ur=1,Nr=2,bn=3,Fr=4,Or=5,Br=6,zr=7,vo=0,$l=1,Kl=2,W0=0,Ql=1,jl=2,tc=3,_s=4,ec=5,nc=6,ic=7;var yo=300,Ln=301,Un=302,kr=303,Hr=304,xs=306,ir=1e3,j0=1001,sr=1002,ke=1003,sc=1004;var vs=1005;var p0=1006,Vr=1007;var un=1008;var _0=1009,Mo=1010,So=1011,fi=1012,Gr=1013,dn=1014,x0=1015,pi=1016,Wr=1017,Xr=1018,mi=1020,bo=35902,Eo=35899,To=1021,wo=1022,a0=1023,si=1026,gi=1027,qr=1028,Yr=1029,Ao=1030,Zr=1031;var Jr=1033,ys=33776,Ms=33777,Ss=33778,bs=33779,$r=35840,Kr=35841,Qr=35842,jr=35843,ta=36196,ea=37492,na=37496,ia=37808,sa=37809,ra=37810,aa=37811,oa=37812,la=37813,ca=37814,ha=37815,ua=37816,da=37817,fa=37818,pa=37819,ma=37820,ga=37821,_a=36492,xa=36494,va=36495,ya=36283,Ma=36284,Sa=36285,ba=36286;var Hi=2300,rr=2301,tr=2302,so=2400,ro=2401,ao=2402;var rc=3200,ac=3201;var Ro=0,oc=1,X0="",Ue="srgb",En="srgb-linear",Vi="linear",ye="srgb";var yn=7680;var oo=519,lc=512,cc=513,hc=514,Co=515,uc=516,dc=517,fc=518,pc=519,ar=35044;var Io="300 es",f0=2e3,Gi=2001;var B0=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],el=1234567,Oi=Math.PI/180,ri=180/Math.PI;function M0(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Po(i,t){return(i%t+t)%t}function e2(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function n2(i,t,e){return i!==t?(e-i)/(t-i):0}function Bi(i,t,e){return(1-e)*i+e*t}function i2(i,t,e,n){return Bi(i,t,1-Math.exp(-e*n))}function s2(i,t=1){return t-Math.abs(Po(i,t*2)-t)}function r2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function o2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function l2(i,t){return i+Math.random()*(t-i)}function c2(i){return i*(.5-Math.random())}function h2(i){i!==void 0&&(el=i);let t=el+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u2(i){return i*Oi}function d2(i){return i*ri}function f2(i){return(i&i-1)===0&&i!==0}function p2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function m2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function g2(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),p=a((t-n)/2),d=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function d0(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _i={DEG2RAD:Oi,RAD2DEG:ri,generateUUID:M0,clamp:ue,euclideanModulo:Po,mapLinear:e2,inverseLerp:n2,lerp:Bi,damp:i2,pingpong:s2,smoothstep:r2,smootherstep:a2,randInt:o2,randFloat:l2,randFloatSpread:c2,seededRandom:h2,degToRad:u2,radToDeg:d2,isPowerOfTwo:f2,ceilPowerOfTwo:p2,floorPowerOfTwo:m2,setQuaternionFromProperEuler:g2,normalize:ve,denormalize:d0},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z0=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],_=r[a+2],M=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=_,t[e+3]=M;return}if(u!==M||l!==p||c!==d||h!==_){let g=1-o,f=l*p+c*d+h*_+u*M,R=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let C=Math.sqrt(w),I=Math.atan2(C,f*R);g=Math.sin(g*I)/C,o=Math.sin(o*I)/C}let v=o*R;if(l=l*g+p*v,c=c*g+d*v,h=h*g+_*v,u=u*g+M*v,g===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*u+l*d-c*p,t[e+1]=l*_+h*p+c*u-o*d,t[e+2]=c*_+h*d+o*p-l*u,t[e+3]=h*_-o*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*d*_,this._y=c*d*u-p*h*_,this._z=c*h*_+p*d*u,this._w=c*h*u-p*d*_;break;case"YXZ":this._x=p*h*u+c*d*_,this._y=c*d*u-p*h*_,this._z=c*h*_-p*d*u,this._w=c*h*u+p*d*_;break;case"ZXY":this._x=p*h*u-c*d*_,this._y=c*d*u+p*h*_,this._z=c*h*_+p*d*u,this._w=c*h*u-p*d*_;break;case"ZYX":this._x=p*h*u-c*d*_,this._y=c*d*u+p*h*_,this._z=c*h*_-p*d*u,this._w=c*h*u+p*d*_;break;case"YZX":this._x=p*h*u+c*d*_,this._y=c*d*u+p*h*_,this._z=c*h*_-p*d*u,this._w=c*h*u-p*d*_;break;case"XZY":this._x=p*h*u-c*d*_,this._y=c*d*u-p*h*_,this._z=c*h*_+p*d*u,this._w=c*h*u+p*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new F,nl=new z0,oe=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],_=n[8],M=s[0],g=s[3],f=s[6],R=s[1],w=s[4],v=s[7],C=s[2],I=s[5],L=s[8];return r[0]=a*M+o*R+l*C,r[3]=a*g+o*w+l*I,r[6]=a*f+o*v+l*L,r[1]=c*M+h*R+u*C,r[4]=c*g+h*w+u*I,r[7]=c*f+h*v+u*L,r[2]=p*M+d*R+_*C,r[5]=p*g+d*w+_*I,r[8]=p*f+d*v+_*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,d=c*r-a*l,_=e*u+n*p+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=p*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=d*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new oe;function Do(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mc(){let i=Wi("canvas");return i.style.display="block",i}var il={};function ai(i){i in il||(il[i]=!0,console.warn(i))}function gc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sl=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _2(){let i={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=F0(s.r),s.g=F0(s.g),s.b=F0(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===X0?Vi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ai("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ai("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[En]:{primaries:t,whitePoint:n,transfer:Vi,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var fe=_2();function F0(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ii(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kn,or=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{kn===void 0&&(kn=Wi("canvas")),kn.width=t.width,kn.height=t.height;let s=kn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=kn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=F0(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(F0(e[n]/255)*255):e[n]=F0(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x2=0,oi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=M0(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ua(s[a].image)):r.push(Ua(s[a]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var v2=0,Na=new F,Ye=class i extends B0{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=j0,s=j0,r=p0,a=un,o=a0,l=_0,c=i.DEFAULT_ANISOTROPY,h=X0){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=M0(),this.name="",this.source=new oi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case j0:t.x=t.x<0?0:1;break;case sr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case j0:t.y=t.y<0?0:1;break;case sr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=yo;Ye.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],_=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(d+1)/2,C=(f+1)/2,I=(h+p)/4,L=(u+M)/4,N=(_+g)/4;return w>v&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=L/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=I/s,r=N/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=N/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-_)*(g-_)+(u-M)*(u-M)+(p-h)*(p-h));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(u-M)/R,this.z=(p-h)/R,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends B0{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:p0,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ye(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:p0,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},S0=class extends lr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xi=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=j0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cr=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=j0,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var b0=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(c0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(c0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=c0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,c0):c0.fromBufferAttribute(r,a),c0.applyMatrix4(t.matrixWorld),this.expandByPoint(c0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,c0),c0.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ai),Is.subVectors(this.max,Ai),Hn.subVectors(t.a,Ai),Vn.subVectors(t.b,Ai),Gn.subVectors(t.c,Ai),Y0.subVectors(Vn,Hn),Z0.subVectors(Gn,Vn),gn.subVectors(Hn,Gn);let e=[0,-Y0.z,Y0.y,0,-Z0.z,Z0.y,0,-gn.z,gn.y,Y0.z,0,-Y0.x,Z0.z,0,-Z0.x,gn.z,0,-gn.x,-Y0.y,Y0.x,0,-Z0.y,Z0.x,0,-gn.y,gn.x,0];return!Fa(e,Hn,Vn,Gn,Is)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,Hn,Vn,Gn,Is))?!1:(Ps.crossVectors(Y0,Z0),e=[Ps.x,Ps.y,Ps.z],Fa(e,Hn,Vn,Gn,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,c0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(c0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(I0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),I0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),I0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),I0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),I0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),I0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),I0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),I0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(I0),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},I0=[new F,new F,new F,new F,new F,new F,new F,new F],c0=new F,Cs=new b0,Hn=new F,Vn=new F,Gn=new F,Y0=new F,Z0=new F,gn=new F,Ai=new F,Is=new F,Ps=new F,_n=new F;function Fa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_n.fromArray(i,r);let o=s.x*Math.abs(_n.x)+s.y*Math.abs(_n.y)+s.z*Math.abs(_n.z),l=t.dot(_n),c=e.dot(_n),h=n.dot(_n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var y2=new b0,Ri=new F,Oa=new F,en=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):y2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ri.subVectors(t,this.center);let e=Ri.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ri,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ri.copy(t.center).add(Oa)),this.expandByPoint(Ri.copy(t.center).sub(Oa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P0=new F,Ba=new F,Ds=new F,J0=new F,za=new F,Ls=new F,ka=new F,hr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,P0)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=P0.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(P0.copy(this.origin).addScaledVector(this.direction,e),P0.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ba.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),J0.copy(this.origin).sub(Ba);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ds),o=J0.dot(this.direction),l=-J0.dot(Ds),c=J0.lengthSq(),h=Math.abs(1-a*a),u,p,d,_;if(h>0)if(u=a*l-o,p=a*o-l,_=r*h,u>=0)if(p>=-_)if(p<=_){let M=1/h;u*=M,p*=M,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-_?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=_?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ba).addScaledVector(Ds,p),d}intersectSphere(t,e){P0.subVectors(t.center,this.origin);let n=P0.dot(this.direction),s=P0.dot(P0)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,P0)!==null}intersectTriangle(t,e,n,s,r){za.subVectors(e,t),Ls.subVectors(n,t),ka.crossVectors(za,Ls);let a=this.direction.dot(ka),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;J0.subVectors(this.origin,t);let l=o*this.direction.dot(Ls.crossVectors(J0,Ls));if(l<0)return null;let c=o*this.direction.dot(za.cross(J0));if(c<0||l+c>a)return null;let h=-o*J0.dot(ka);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,p,d,_,M,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,d,_,M,g)}set(t,e,n,s,r,a,o,l,c,h,u,p,d,_,M,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=_,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Wn.setFromMatrixColumn(t,0).length(),r=1/Wn.setFromMatrixColumn(t,1).length(),a=1/Wn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,d=a*u,_=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+_*c,e[5]=p-M*c,e[9]=-o*l,e[2]=M-p*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,_=c*h,M=c*u;e[0]=p+M*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=M+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,_=c*h,M=c*u;e[0]=p-M*o,e[4]=-a*u,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=M-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*u,_=o*h,M=o*u;e[0]=l*h,e[4]=_*c-d,e[8]=p*c+M,e[1]=l*u,e[5]=M*c+p,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-p*u,e[8]=_*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+_,e[10]=p-M*u}else if(t.order==="XZY"){let p=a*l,d=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+M,e[5]=a*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=o*h,e[10]=M*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M2,t,S2)}lookAt(t,e,n){let s=this.elements;return t0.subVectors(t,e),t0.lengthSq()===0&&(t0.z=1),t0.normalize(),$0.crossVectors(n,t0),$0.lengthSq()===0&&(Math.abs(n.z)===1?t0.x+=1e-4:t0.z+=1e-4,t0.normalize(),$0.crossVectors(n,t0)),$0.normalize(),Us.crossVectors(t0,$0),s[0]=$0.x,s[4]=Us.x,s[8]=t0.x,s[1]=$0.y,s[5]=Us.y,s[9]=t0.y,s[2]=$0.z,s[6]=Us.z,s[10]=t0.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],_=n[2],M=n[6],g=n[10],f=n[14],R=n[3],w=n[7],v=n[11],C=n[15],I=s[0],L=s[4],N=s[8],b=s[12],m=s[1],D=s[5],H=s[9],W=s[13],q=s[2],Z=s[6],Q=s[10],ut=s[14],$=s[3],bt=s[7],wt=s[11],Lt=s[15];return r[0]=a*I+o*m+l*q+c*$,r[4]=a*L+o*D+l*Z+c*bt,r[8]=a*N+o*H+l*Q+c*wt,r[12]=a*b+o*W+l*ut+c*Lt,r[1]=h*I+u*m+p*q+d*$,r[5]=h*L+u*D+p*Z+d*bt,r[9]=h*N+u*H+p*Q+d*wt,r[13]=h*b+u*W+p*ut+d*Lt,r[2]=_*I+M*m+g*q+f*$,r[6]=_*L+M*D+g*Z+f*bt,r[10]=_*N+M*H+g*Q+f*wt,r[14]=_*b+M*W+g*ut+f*Lt,r[3]=R*I+w*m+v*q+C*$,r[7]=R*L+w*D+v*Z+C*bt,r[11]=R*N+w*H+v*Q+C*wt,r[15]=R*b+w*W+v*ut+C*Lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],_=t[3],M=t[7],g=t[11],f=t[15];return _*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*d-n*l*d)+M*(+e*l*d-e*c*p+r*a*p-s*a*d+s*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],_=t[12],M=t[13],g=t[14],f=t[15],R=u*g*c-M*p*c+M*l*d-o*g*d-u*l*f+o*p*f,w=_*p*c-h*g*c-_*l*d+a*g*d+h*l*f-a*p*f,v=h*M*c-_*u*c+_*o*d-a*M*d-h*o*f+a*u*f,C=_*u*l-h*M*l-_*o*p+a*M*p+h*o*g-a*u*g,I=e*R+n*w+s*v+r*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return t[0]=R*L,t[1]=(M*p*r-u*g*r-M*s*d+n*g*d+u*s*f-n*p*f)*L,t[2]=(o*g*r-M*l*r+M*s*c-n*g*c-o*s*f+n*l*f)*L,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*d-n*l*d)*L,t[4]=w*L,t[5]=(h*g*r-_*p*r+_*s*d-e*g*d-h*s*f+e*p*f)*L,t[6]=(_*l*r-a*g*r-_*s*c+e*g*c+a*s*f-e*l*f)*L,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*d+e*l*d)*L,t[8]=v*L,t[9]=(_*u*r-h*M*r-_*n*d+e*M*d+h*n*f-e*u*f)*L,t[10]=(a*M*r-_*o*r+_*n*c-e*M*c-a*n*f+e*o*f)*L,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*L,t[12]=C*L,t[13]=(h*M*s-_*u*s+_*n*p-e*M*p-h*n*g+e*u*g)*L,t[14]=(_*o*s-a*M*s-_*n*l+e*M*l+a*n*g-e*o*g)*L,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,d=r*h,_=r*u,M=a*h,g=a*u,f=o*u,R=l*c,w=l*h,v=l*u,C=n.x,I=n.y,L=n.z;return s[0]=(1-(M+f))*C,s[1]=(d+v)*C,s[2]=(_-w)*C,s[3]=0,s[4]=(d-v)*I,s[5]=(1-(p+f))*I,s[6]=(g+R)*I,s[7]=0,s[8]=(_+w)*L,s[9]=(g-R)*L,s[10]=(1-(p+M))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Wn.set(s[0],s[1],s[2]).length(),a=Wn.set(s[4],s[5],s[6]).length(),o=Wn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],h0.copy(this);let c=1/r,h=1/a,u=1/o;return h0.elements[0]*=c,h0.elements[1]*=c,h0.elements[2]*=c,h0.elements[4]*=h,h0.elements[5]*=h,h0.elements[6]*=h,h0.elements[8]*=u,h0.elements[9]*=u,h0.elements[10]*=u,e.setFromRotationMatrix(h0),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=f0,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===f0)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Gi)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=f0,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===f0)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Gi)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wn=new F,h0=new Me,M2=new F(0,0,0),S2=new F(1,1,1),$0=new F,Us=new F,t0=new F,al=new Me,ol=new z0,m0=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ol.setFromEuler(this),this.setFromQuaternion(ol,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};m0.DEFAULT_ORDER="XYZ";var qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},b2=0,ll=new F,Xn=new z0,D0=new Me,Ns=new F,Ci=new F,E2=new F,T2=new z0,cl=new F(1,0,0),hl=new F(0,1,0),ul=new F(0,0,1),dl={type:"added"},w2={type:"removed"},qn={type:"childadded",child:null},Ha={type:"childremoved",child:null},De=class i extends B0{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b2++}),this.uuid=M0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new m0,n=new z0,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new oe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.multiply(Xn),this}rotateOnWorldAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.premultiply(Xn),this}rotateX(t){return this.rotateOnAxis(cl,t)}rotateY(t){return this.rotateOnAxis(hl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cl,t)}translateY(t){return this.translateOnAxis(hl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(D0.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?D0.lookAt(Ci,Ns,this.up):D0.lookAt(Ns,Ci,this.up),this.quaternion.setFromRotationMatrix(D0),s&&(D0.extractRotation(s.matrixWorld),Xn.setFromRotationMatrix(D0),this.quaternion.premultiply(Xn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),qn.child=t,this.dispatchEvent(qn),qn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w2),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),D0.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),D0.multiply(t.parent.matrixWorld)),t.applyMatrix4(D0),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),qn.child=t,this.dispatchEvent(qn),qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,t,E2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,T2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new F(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var u0=new F,L0=new F,Va=new F,U0=new F,Yn=new F,Zn=new F,fl=new F,Ga=new F,Wa=new F,Xa=new F,qa=new Ce,Ya=new Ce,Za=new Ce,N0=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),u0.subVectors(t,e),s.cross(u0);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){u0.subVectors(s,e),L0.subVectors(n,e),Va.subVectors(t,e);let a=u0.dot(u0),o=u0.dot(L0),l=u0.dot(Va),c=L0.dot(L0),h=L0.dot(Va),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,_=(a*h-o*l)*p;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,U0)===null?!1:U0.x>=0&&U0.y>=0&&U0.x+U0.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,U0)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,U0.x),l.addScaledVector(a,U0.y),l.addScaledVector(o,U0.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return qa.setScalar(0),Ya.setScalar(0),Za.setScalar(0),qa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qa,r.x),a.addScaledVector(Ya,r.y),a.addScaledVector(Za,r.z),a}static isFrontFacing(t,e,n,s){return u0.subVectors(n,e),L0.subVectors(t,e),u0.cross(L0).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return u0.subVectors(this.c,this.b),L0.subVectors(this.a,this.b),u0.cross(L0).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Yn.subVectors(s,n),Zn.subVectors(r,n),Ga.subVectors(t,n);let l=Yn.dot(Ga),c=Zn.dot(Ga);if(l<=0&&c<=0)return e.copy(n);Wa.subVectors(t,s);let h=Yn.dot(Wa),u=Zn.dot(Wa);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Yn,a);Xa.subVectors(t,r);let d=Yn.dot(Xa),_=Zn.dot(Xa);if(_>=0&&d<=_)return e.copy(r);let M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Zn,o);let g=h*_-d*u;if(g<=0&&u-h>=0&&d-_>=0)return fl.subVectors(r,s),o=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(fl,o);let f=1/(g+M+p);return a=M*f,o=p*f,e.copy(n).addScaledVector(Yn,a).addScaledVector(Zn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},K0={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Po(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ja(a,r,t+1/3),this.g=Ja(a,r,t),this.b=Ja(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=_c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=F0(t.r),this.g=F0(t.g),this.b=F0(t.b),this}copyLinearToSRGB(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return fe.workingToColorSpace(Ge.copy(this),t),Math.round(ue(Ge.r*255,0,255))*65536+Math.round(ue(Ge.g*255,0,255))*256+Math.round(ue(Ge.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ue){fe.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(K0),this.setHSL(K0.h+t,K0.s+e,K0.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(K0),t.getHSL(Fs);let n=Bi(K0.h,Fs.h,e),s=Bi(K0.s,Fs.s,e),r=Bi(K0.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new se;se.NAMES=_c;var A2=0,k0=class extends B0{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A2++}),this.uuid=M0(),this.name="",this.type="Material",this.blending=Sn,this.side=O0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=er,this.blendDst=nr,this.blendEquation=tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yn,this.stencilZFail=yn,this.stencilZPass=yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sn&&(n.blending=this.blending),this.side!==O0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==er&&(n.blendSrc=this.blendSrc),this.blendDst!==nr&&(n.blendDst=this.blendDst),this.blendEquation!==tn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Be=class extends k0{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new m0,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new F,Os=new vt,R2=0,qe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ar,this.updateRanges=[],this.gpuType=x0,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Os.fromBufferAttribute(this,e),Os.applyMatrix3(t),this.setXY(e,Os.x,Os.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=d0(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=d0(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=d0(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=d0(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=d0(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ar&&(t.usage=this.usage),t}};var Yi=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zi=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},C2=0,r0=new Me,$a=new De,Jn=new F,e0=new b0,Ii=new b0,Oe=new F,$e=class i extends B0{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C2++}),this.uuid=M0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Do(t)?Zi:Yi)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return r0.makeRotationFromQuaternion(t),this.applyMatrix4(r0),this}rotateX(t){return r0.makeRotationX(t),this.applyMatrix4(r0),this}rotateY(t){return r0.makeRotationY(t),this.applyMatrix4(r0),this}rotateZ(t){return r0.makeRotationZ(t),this.applyMatrix4(r0),this}translate(t,e,n){return r0.makeTranslation(t,e,n),this.applyMatrix4(r0),this}scale(t,e,n){return r0.makeScale(t,e,n),this.applyMatrix4(r0),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jn).negate(),this.translate(Jn.x,Jn.y,Jn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new b0);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];e0.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,e0.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,e0.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(e0.min),this.boundingBox.expandByPoint(e0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(e0.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ii.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(e0.min,Ii.min),e0.expandByPoint(Oe),Oe.addVectors(e0.max,Ii.max),e0.expandByPoint(Oe)):(e0.expandByPoint(Ii.min),e0.expandByPoint(Ii.max))}e0.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oe.fromBufferAttribute(o,c),l&&(Jn.fromBufferAttribute(t,c),Oe.add(Jn)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new F,l[N]=new F;let c=new F,h=new F,u=new F,p=new vt,d=new vt,_=new vt,M=new F,g=new F;function f(N,b,m){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,m),p.fromBufferAttribute(r,N),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,m),h.sub(c),u.sub(c),d.sub(p),_.sub(p);let D=1/(d.x*_.y-_.x*d.y);isFinite(D)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(D),o[N].add(M),o[b].add(M),o[m].add(M),l[N].add(g),l[b].add(g),l[m].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,b=R.length;N<b;++N){let m=R[N],D=m.start,H=m.count;for(let W=D,q=D+H;W<q;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let w=new F,v=new F,C=new F,I=new F;function L(N){C.fromBufferAttribute(s,N),I.copy(C);let b=o[N];w.copy(b),w.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(I,b);let D=v.dot(l[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,D)}for(let N=0,b=R.length;N<b;++N){let m=R[N],D=m.start,H=m.count;for(let W=D,q=D+H;W<q;W+=3)L(t.getX(W+0)),L(t.getX(W+1)),L(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let p=0,d=t.count;p<d;p+=3){let _=t.getX(p+0),M=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let f=0;f<h;f++)p[_++]=c[d++]}return new qe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pl=new Me,xn=new hr,Bs=new en,ml=new F,zs=new F,ks=new F,Hs=new F,Ka=new F,Vs=new F,gl=new F,Gs=new F,Ie=class extends De{constructor(t=new $e,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,t),a?Vs.addScaledVector(Ka,h):Vs.addScaledVector(Ka.sub(e),h))}e.add(Vs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),xn.copy(t.ray).recast(t.near),!(Bs.containsPoint(xn.origin)===!1&&(xn.intersectSphere(Bs,ml)===null||xn.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(pl.copy(r).invert(),xn.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){let g=p[_],f=a[g.materialIndex],R=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=R,C=w;v<C;v+=3){let I=o.getX(v),L=o.getX(v+1),N=o.getX(v+2);s=Ws(this,f,t,n,c,h,u,I,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=_,f=M;g<f;g+=3){let R=o.getX(g),w=o.getX(g+1),v=o.getX(g+2);s=Ws(this,a,t,n,c,h,u,R,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){let g=p[_],f=a[g.materialIndex],R=Math.max(g.start,d.start),w=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=R,C=w;v<C;v+=3){let I=v,L=v+1,N=v+2;s=Ws(this,f,t,n,c,h,u,I,L,N),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,f=M;g<f;g+=3){let R=g,w=g+1,v=g+2;s=Ws(this,a,t,n,c,h,u,R,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function I2(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===O0,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gs);return c<e.near||c>e.far?null:{distance:c,point:Gs.clone(),object:i}}function Ws(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,zs),i.getVertexPosition(l,ks),i.getVertexPosition(c,Hs);let h=I2(i,t,e,n,zs,ks,Hs,gl);if(h){let u=new F;N0.getBarycoord(gl,zs,ks,Hs,u),s&&(h.uv=N0.getInterpolatedAttribute(s,o,l,c,u,new vt)),r&&(h.uv1=N0.getInterpolatedAttribute(r,o,l,c,u,new vt)),a&&(h.normal=N0.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};N0.getNormal(zs,ks,Hs,p.normal),h.face=p,h.barycoord=u}return h}var nn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function _(M,g,f,R,w,v,C,I,L,N,b){let m=v/L,D=C/N,H=v/2,W=C/2,q=I/2,Z=L+1,Q=N+1,ut=0,$=0,bt=new F;for(let wt=0;wt<Q;wt++){let Lt=wt*D-W;for(let ne=0;ne<Z;ne++){let ce=ne*m-H;bt[M]=ce*R,bt[g]=Lt*w,bt[f]=q,c.push(bt.x,bt.y,bt.z),bt[M]=0,bt[g]=0,bt[f]=I>0?1:-1,h.push(bt.x,bt.y,bt.z),u.push(ne/L),u.push(1-wt/N),ut+=1}}for(let wt=0;wt<N;wt++)for(let Lt=0;Lt<L;Lt++){let ne=p+Lt+Z*wt,ce=p+Lt+Z*(wt+1),de=p+(Lt+1)+Z*(wt+1),re=p+(Lt+1)+Z*wt;l.push(ne,ce,re),l.push(ce,de,re),$+=6}o.addGroup(d,$,b),d+=$,p+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Nn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Nn(i[e]);for(let s in n)t[s]=n[s]}return t}function P2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var xc={clone:Nn,merge:We},D2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,g0=class extends k0{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D2,this.fragmentShader=L2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nn(t.uniforms),this.uniformsGroups=P2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ji=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=f0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Q0=new F,_l=new vt,xl=new vt,ze=class extends Ji{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ri*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ri*2*Math.atan(Math.tan(Oi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Q0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Q0.x,Q0.y).multiplyScalar(-t/Q0.z),Q0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Q0.x,Q0.y).multiplyScalar(-t/Q0.z)}getViewSize(t,e){return this.getViewBounds(t,_l,xl),e.subVectors(xl,_l)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$n=-90,Kn=1,ur=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze($n,Kn,t,e);s.layers=this.layers,this.add(s);let r=new ze($n,Kn,t,e);r.layers=this.layers,this.add(r);let a=new ze($n,Kn,t,e);a.layers=this.layers,this.add(a);let o=new ze($n,Kn,t,e);o.layers=this.layers,this.add(o);let l=new ze($n,Kn,t,e);l.layers=this.layers,this.add(l);let c=new ze($n,Kn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===f0)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$i=class extends Ye{constructor(t=[],e=Ln,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dr=class extends S0{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $i(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new g0({name:"CubemapFromEquirect",uniforms:Nn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:G0});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===un&&(e.minFilter=p0),new ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},we=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},U2={type:"move"},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),f=this._getHandJoint(c,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&p>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ki=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tn=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new m0,this.environmentIntensity=1,this.environmentRotation=new m0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ar,this.updateRanges=[],this.version=0,this.uuid=M0()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=M0()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=M0()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xe=new F,Qi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=d0(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=d0(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=d0(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=d0(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=d0(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},H0=class extends k0{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qn,Pi=new F,jn=new F,ti=new F,ei=new vt,Di=new vt,vc=new Me,Xs=new F,Li=new F,qs=new F,vl=new vt,Qa=new vt,yl=new vt,sn=class extends De{constructor(t=new H0){if(super(),this.isSprite=!0,this.type="Sprite",Qn===void 0){Qn=new $e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fr(e,5);Qn.setIndex([0,1,2,0,2,3]),Qn.setAttribute("position",new Qi(n,3,0,!1)),Qn.setAttribute("uv",new Qi(n,2,3,!1))}this.geometry=Qn,this.material=t,this.center=new vt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jn.setFromMatrixScale(this.matrixWorld),vc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ti.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jn.multiplyScalar(-ti.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ys(Xs.set(-.5,-.5,0),ti,a,jn,s,r),Ys(Li.set(.5,-.5,0),ti,a,jn,s,r),Ys(qs.set(.5,.5,0),ti,a,jn,s,r),vl.set(0,0),Qa.set(1,0),yl.set(1,1);let o=t.ray.intersectTriangle(Xs,Li,qs,!1,Pi);if(o===null&&(Ys(Li.set(-.5,.5,0),ti,a,jn,s,r),Qa.set(0,1),o=t.ray.intersectTriangle(Xs,qs,Li,!1,Pi),o===null))return;let l=t.ray.origin.distanceTo(Pi);l<t.near||l>t.far||e.push({distance:l,point:Pi.clone(),uv:N0.getInterpolation(Pi,Xs,Li,qs,vl,Qa,yl,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ys(i,t,e,n,s,r){ei.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Di.x=r*ei.x-s*ei.y,Di.y=s*ei.x+r*ei.y):Di.copy(ei),i.copy(t),i.x+=Di.x,i.y+=Di.y,i.applyMatrix4(vc)}var pr=class extends Ye{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,h=ke,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ni=new Me,Ml=new Me,Zs=[],Sl=new b0,N2=new Me,Ui=new Ie,Ni=new en,E0=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new b0),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ni),Sl.copy(t.boundingBox).applyMatrix4(ni),this.boundingBox.union(Sl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ni),Ni.copy(t.boundingSphere).applyMatrix4(ni),this.boundingSphere.union(Ni)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ui.geometry=this.geometry,Ui.material=this.material,Ui.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ni.copy(this.boundingSphere),Ni.applyMatrix4(n),t.ray.intersectsSphere(Ni)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ni),Ml.multiplyMatrices(n,ni),Ui.matrixWorld=Ml,Ui.raycast(t,Zs);for(let a=0,o=Zs.length;a<o;a++){let l=Zs[a];l.instanceId=r,l.object=this,e.push(l)}Zs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,qr,x0));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ja=new F,F2=new F,O2=new oe,y0=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ja.subVectors(n,e).cross(F2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||O2.getNormalMatrix(t),s=this.coplanarPoint(ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vn=new en,B2=new vt(.5,.5),Js=new F,ci=class{constructor(t=new y0,e=new y0,n=new y0,s=new y0,r=new y0,a=new y0){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=f0,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],_=r[8],M=r[9],g=r[10],f=r[11],R=r[12],w=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-a,d-h,f-_,C-R).normalize(),s[1].setComponents(c+a,d+h,f+_,C+R).normalize(),s[2].setComponents(c+o,d+u,f+M,C+w).normalize(),s[3].setComponents(c-o,d-u,f-M,C-w).normalize(),n)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,d-p,f-g,C-v).normalize();else if(s[4].setComponents(c-l,d-p,f-g,C-v).normalize(),e===f0)s[5].setComponents(c+l,d+p,f+g,C+v).normalize();else if(e===Gi)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vn)}intersectsSprite(t){vn.center.set(0,0,0);let e=B2.distanceTo(t.center);return vn.radius=.7071067811865476+e,vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(vn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Js.x=s.normal.x>0?t.max.x:t.min.x,Js.y=s.normal.y>0?t.max.y:t.min.y,Js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rn=class extends Ye{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Ye{constructor(t,e,n=dn,s,r,a,o=ke,l=ke,c,h=si,u=1){if(h!==si&&h!==gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},es=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ns=class i extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wn=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],_=0,M=[],g=n/2,f=0;R(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(p,3)),this.setAttribute("uv",new Ae(d,2));function R(){let v=new F,C=new F,I=0,L=(e-t)/n;for(let N=0;N<=r;N++){let b=[],m=N/r,D=m*(e-t)+t;for(let H=0;H<=s;H++){let W=H/s,q=W*l+o,Z=Math.sin(q),Q=Math.cos(q);C.x=D*Z,C.y=-m*n+g,C.z=D*Q,u.push(C.x,C.y,C.z),v.set(Z,L,Q).normalize(),p.push(v.x,v.y,v.z),d.push(W,1-m),b.push(_++)}M.push(b)}for(let N=0;N<s;N++)for(let b=0;b<r;b++){let m=M[b][N],D=M[b+1][N],H=M[b+1][N+1],W=M[b][N+1];(t>0||b!==0)&&(h.push(m,D,W),I+=3),(e>0||b!==r-1)&&(h.push(D,H,W),I+=3)}c.addGroup(f,I,0),f+=I}function w(v){let C=_,I=new vt,L=new F,N=0,b=v===!0?t:e,m=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*m,0),p.push(0,m,0),d.push(.5,.5),_++;let D=_;for(let H=0;H<=s;H++){let q=H/s*l+o,Z=Math.cos(q),Q=Math.sin(q);L.x=b*Q,L.y=g*m,L.z=b*Z,u.push(L.x,L.y,L.z),p.push(0,m,0),I.x=Z*.5+.5,I.y=Q*.5*m+.5,d.push(I.x,I.y),_++}for(let H=0;H<s;H++){let W=C+H,q=D+H;v===!0?h.push(q,q+1,W):h.push(q+1,q,W),N+=3}c.addGroup(f,N,v===!0?1:2),f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var is=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){let w=new F,v=new F,C=new F;for(let I=0;I<e.length;I+=3)d(e[I+0],w),d(e[I+1],v),d(e[I+2],C),l(w,v,C,R)}function l(R,w,v,C){let I=C+1,L=[];for(let N=0;N<=I;N++){L[N]=[];let b=R.clone().lerp(v,N/I),m=w.clone().lerp(v,N/I),D=I-N;for(let H=0;H<=D;H++)H===0&&N===I?L[N][H]=b:L[N][H]=b.clone().lerp(m,H/D)}for(let N=0;N<I;N++)for(let b=0;b<2*(I-N)-1;b++){let m=Math.floor(b/2);b%2===0?(p(L[N][m+1]),p(L[N+1][m]),p(L[N][m])):(p(L[N][m+1]),p(L[N+1][m+1]),p(L[N+1][m]))}}function c(R){let w=new F;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(R),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let R=new F;for(let w=0;w<r.length;w+=3){R.x=r[w+0],R.y=r[w+1],R.z=r[w+2];let v=g(R)/2/Math.PI+.5,C=f(R)/Math.PI+.5;a.push(v,1-C)}_(),u()}function u(){for(let R=0;R<a.length;R+=6){let w=a[R+0],v=a[R+2],C=a[R+4],I=Math.max(w,v,C),L=Math.min(w,v,C);I>.9&&L<.1&&(w<.2&&(a[R+0]+=1),v<.2&&(a[R+2]+=1),C<.2&&(a[R+4]+=1))}}function p(R){r.push(R.x,R.y,R.z)}function d(R,w){let v=R*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function _(){let R=new F,w=new F,v=new F,C=new F,I=new vt,L=new vt,N=new vt;for(let b=0,m=0;b<r.length;b+=9,m+=6){R.set(r[b+0],r[b+1],r[b+2]),w.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),I.set(a[m+0],a[m+1]),L.set(a[m+2],a[m+3]),N.set(a[m+4],a[m+5]),C.copy(R).add(w).add(v).divideScalar(3);let D=g(C);M(I,m+0,R,D),M(L,m+2,w,D),M(N,m+4,v,D)}}function M(R,w,v,C){C<0&&R.x===1&&(a[w]=R.x-1),v.x===0&&v.z===0&&(a[w]=C/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function f(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var n0=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Me;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},hi=class extends n0{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mr=class extends hi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Uo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $s=new F,to=new Uo,eo=new Uo,no=new Uo,gr=class extends n0{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:($s.subVectors(s[0],s[1]).add(s[0]),c=$s);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($s.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$s),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),to.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,_,M,g),eo.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,_,M,g),no.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,_,M,g)}else this.curveType==="catmullrom"&&(to.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),eo.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),no.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(to.calc(l),eo.calc(l),no.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function z2(i,t){let e=1-i;return e*e*t}function k2(i,t){return 2*(1-i)*i*t}function H2(i,t){return i*i*t}function zi(i,t,e,n){return z2(i,t)+k2(i,e)+H2(i,n)}function V2(i,t){let e=1-i;return e*e*e*t}function G2(i,t){let e=1-i;return 3*e*e*i*t}function W2(i,t){return 3*(1-i)*i*i*t}function X2(i,t){return i*i*i*t}function ki(i,t,e,n,s){return V2(i,t)+G2(i,e)+W2(i,n)+X2(i,s)}var ss=class extends n0{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ki(t,s.x,r.x,a.x,o.x),ki(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_r=class extends n0{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ki(t,s.x,r.x,a.x,o.x),ki(t,s.y,r.y,a.y,o.y),ki(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rs=class extends n0{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends n0{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},as=class extends n0{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zi(t,s.x,r.x,a.x),zi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends n0{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zi(t,s.x,r.x,a.x),zi(t,s.y,r.y,a.y),zi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},os=class extends n0{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(bl(o,l.x,c.x,h.x,u.x),bl(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},lo=Object.freeze({__proto__:null,ArcCurve:mr,CatmullRomCurve3:gr,CubicBezierCurve:ss,CubicBezierCurve3:_r,EllipseCurve:hi,LineCurve:rs,LineCurve3:xr,QuadraticBezierCurve:as,QuadraticBezierCurve3:vr,SplineCurve:os}),yr=class extends n0{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lo[s.type]().fromJSON(s))}return this}},ls=class extends yr{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new rs(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new as(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ss(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new os(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new hi(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ui=class extends ls{constructor(t){super(t),this.uuid=M0(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ls().fromJSON(s))}return this}};function q2(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=K2(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<s;p+=e){let d=i[p],_=i[p+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return cs(r,a,e,o,l,c,0),a}function yc(i,t,e,n,s){let r;if(s===l1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=El(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=El(a/n|0,i[a],i[a+1],r);return r&&di(r,r.next)&&(us(r),r=r.next),r}function An(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(di(e,e.next)||Re(e.prev,e,e.next)===0)){if(us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&n1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Z2(i,n,s,r):Y2(i)){t.push(l.i,i.i,c.i),us(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=J2(An(i),t),cs(i,t,e,n,s,r,2)):a===2&&$2(i,t,e,n,s,r):cs(An(i),t,e,n,s,r,1);break}}}function Y2(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),p=Math.max(s,r,a),d=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=d&&Fi(s,o,r,l,a,c,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Z2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,d=Math.min(o,l,c),_=Math.min(h,u,p),M=Math.max(o,l,c),g=Math.max(h,u,p),f=co(d,_,t,e,n),R=co(M,g,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=f&&v&&v.z<=R;){if(w.x>=d&&w.x<=M&&w.y>=_&&w.y<=g&&w!==s&&w!==a&&Fi(o,h,l,u,c,p,w.x,w.y)&&Re(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&Fi(o,h,l,u,c,p,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=f;){if(w.x>=d&&w.x<=M&&w.y>=_&&w.y<=g&&w!==s&&w!==a&&Fi(o,h,l,u,c,p,w.x,w.y)&&Re(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=R;){if(v.x>=d&&v.x<=M&&v.y>=_&&v.y<=g&&v!==s&&v!==a&&Fi(o,h,l,u,c,p,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function J2(i,t){let e=i;do{let n=e.prev,s=e.next.next;!di(n,s)&&Sc(n,e,e.next,s)&&hs(n,s)&&hs(s,n)&&(t.push(n.i,e.i,s.i),us(e),us(e.next),e=i=s),e=e.next}while(e!==i);return An(e)}function $2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&r1(a,o)){let l=bc(a,o);a=An(a,a.next),l=An(l,l.next),cs(a,t,e,n,s,r,0),cs(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function K2(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yc(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(s1(c))}s.sort(Q2);for(let r=0;r<s.length;r++)e=j2(s[r],e);return e}function Q2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function j2(i,t){let e=t1(i,t);if(!e)return t;let n=bc(e,i);return An(n,n.next),An(e,e.next)}function t1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(di(i,e))return e;do{if(di(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mc(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);hs(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&e1(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function e1(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function n1(i,t,e,n){let s=i;do s.z===0&&(s.z=co(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i1(s)}function i1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function co(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function s1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mc(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Fi(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Mc(i,t,e,n,s,r,a,o)}function r1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!a1(i,t)&&(hs(i,t)&&hs(t,i)&&o1(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||di(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function di(i,t){return i.x===t.x&&i.y===t.y}function Sc(i,t,e,n){let s=Qs(Re(i,t,e)),r=Qs(Re(i,t,n)),a=Qs(Re(e,n,i)),o=Qs(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Ks(i,e,t)||r===0&&Ks(i,n,t)||a===0&&Ks(e,i,n)||o===0&&Ks(e,t,n))}function Ks(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qs(i){return i>0?1:i<0?-1:0}function a1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hs(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function o1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bc(i,t){let e=ho(i.i,i.x,i.y),n=ho(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function El(i,t,e,n){let s=ho(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ho(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function l1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var uo=class{static triangulate(t,e,n=2){return q2(t,e,n)}},Mn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Tl(t),wl(n,t);let a=t.length;e.forEach(Tl);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,wl(n,e[l]);let o=uo.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ds=class i extends $e{constructor(t=new ui([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:c1,w,v=!1,C,I,L,N;f&&(w=f.getSpacedPoints(h),v=!0,p=!1,C=f.computeFrenetFrames(h,!1),I=new F,L=new F,N=new F),p||(g=0,d=0,_=0,M=0);let b=o.extractPoints(c),m=b.shape,D=b.holes;if(!Mn.isClockWise(m)){m=m.reverse();for(let ct=0,at=D.length;ct<at;ct++){let j=D[ct];Mn.isClockWise(j)&&(D[ct]=j.reverse())}}function W(ct){let j=10000000000000001e-36,et=ct[0];for(let Mt=1;Mt<=ct.length;Mt++){let pt=Mt%ct.length,St=ct[pt],Kt=St.x-et.x,Qt=St.y-et.y,A=Kt*Kt+Qt*Qt,x=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(et.x),Math.abs(et.y)),k=j*x*x;if(A<=k){ct.splice(pt,1),Mt--;continue}et=St}}W(m),D.forEach(W);let q=D.length,Z=m;for(let ct=0;ct<q;ct++){let at=D[ct];m=m.concat(at)}function Q(ct,at,j){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(at,j)}let ut=m.length;function $(ct,at,j){let et,Mt,pt,St=ct.x-at.x,Kt=ct.y-at.y,Qt=j.x-ct.x,A=j.y-ct.y,x=St*St+Kt*Kt,k=St*A-Kt*Qt;if(Math.abs(k)>Number.EPSILON){let J=Math.sqrt(x),lt=Math.sqrt(Qt*Qt+A*A),K=at.x-Kt/J,Vt=at.y+St/J,xt=j.x-A/lt,Bt=j.y+Qt/lt,zt=((xt-K)*A-(Bt-Vt)*Qt)/(St*A-Kt*Qt);et=K+St*zt-ct.x,Mt=Vt+Kt*zt-ct.y;let mt=et*et+Mt*Mt;if(mt<=2)return new vt(et,Mt);pt=Math.sqrt(mt/2)}else{let J=!1;St>Number.EPSILON?Qt>Number.EPSILON&&(J=!0):St<-Number.EPSILON?Qt<-Number.EPSILON&&(J=!0):Math.sign(Kt)===Math.sign(A)&&(J=!0),J?(et=-Kt,Mt=St,pt=Math.sqrt(x)):(et=St,Mt=Kt,pt=Math.sqrt(x/2))}return new vt(et/pt,Mt/pt)}let bt=[];for(let ct=0,at=Z.length,j=at-1,et=ct+1;ct<at;ct++,j++,et++)j===at&&(j=0),et===at&&(et=0),bt[ct]=$(Z[ct],Z[j],Z[et]);let wt=[],Lt,ne=bt.concat();for(let ct=0,at=q;ct<at;ct++){let j=D[ct];Lt=[];for(let et=0,Mt=j.length,pt=Mt-1,St=et+1;et<Mt;et++,pt++,St++)pt===Mt&&(pt=0),St===Mt&&(St=0),Lt[et]=$(j[et],j[pt],j[St]);wt.push(Lt),ne=ne.concat(Lt)}let ce;if(g===0)ce=Mn.triangulateShape(Z,D);else{let ct=[],at=[];for(let j=0;j<g;j++){let et=j/g,Mt=d*Math.cos(et*Math.PI/2),pt=_*Math.sin(et*Math.PI/2)+M;for(let St=0,Kt=Z.length;St<Kt;St++){let Qt=Q(Z[St],bt[St],pt);Xt(Qt.x,Qt.y,-Mt),et===0&&ct.push(Qt)}for(let St=0,Kt=q;St<Kt;St++){let Qt=D[St];Lt=wt[St];let A=[];for(let x=0,k=Qt.length;x<k;x++){let J=Q(Qt[x],Lt[x],pt);Xt(J.x,J.y,-Mt),et===0&&A.push(J)}et===0&&at.push(A)}}ce=Mn.triangulateShape(ct,at)}let de=ce.length,re=_+M;for(let ct=0;ct<ut;ct++){let at=p?Q(m[ct],ne[ct],re):m[ct];v?(L.copy(C.normals[0]).multiplyScalar(at.x),I.copy(C.binormals[0]).multiplyScalar(at.y),N.copy(w[0]).add(L).add(I),Xt(N.x,N.y,N.z)):Xt(at.x,at.y,0)}for(let ct=1;ct<=h;ct++)for(let at=0;at<ut;at++){let j=p?Q(m[at],ne[at],re):m[at];v?(L.copy(C.normals[ct]).multiplyScalar(j.x),I.copy(C.binormals[ct]).multiplyScalar(j.y),N.copy(w[ct]).add(L).add(I),Xt(N.x,N.y,N.z)):Xt(j.x,j.y,u/h*ct)}for(let ct=g-1;ct>=0;ct--){let at=ct/g,j=d*Math.cos(at*Math.PI/2),et=_*Math.sin(at*Math.PI/2)+M;for(let Mt=0,pt=Z.length;Mt<pt;Mt++){let St=Q(Z[Mt],bt[Mt],et);Xt(St.x,St.y,u+j)}for(let Mt=0,pt=D.length;Mt<pt;Mt++){let St=D[Mt];Lt=wt[Mt];for(let Kt=0,Qt=St.length;Kt<Qt;Kt++){let A=Q(St[Kt],Lt[Kt],et);v?Xt(A.x,A.y+w[h-1].y,w[h-1].x+j):Xt(A.x,A.y,u+j)}}}nt(),st();function nt(){let ct=s.length/3;if(p){let at=0,j=ut*at;for(let et=0;et<de;et++){let Mt=ce[et];Ht(Mt[2]+j,Mt[1]+j,Mt[0]+j)}at=h+g*2,j=ut*at;for(let et=0;et<de;et++){let Mt=ce[et];Ht(Mt[0]+j,Mt[1]+j,Mt[2]+j)}}else{for(let at=0;at<de;at++){let j=ce[at];Ht(j[2],j[1],j[0])}for(let at=0;at<de;at++){let j=ce[at];Ht(j[0]+ut*h,j[1]+ut*h,j[2]+ut*h)}}n.addGroup(ct,s.length/3-ct,0)}function st(){let ct=s.length/3,at=0;At(Z,at),at+=Z.length;for(let j=0,et=D.length;j<et;j++){let Mt=D[j];At(Mt,at),at+=Mt.length}n.addGroup(ct,s.length/3-ct,1)}function At(ct,at){let j=ct.length;for(;--j>=0;){let et=j,Mt=j-1;Mt<0&&(Mt=ct.length-1);for(let pt=0,St=h+g*2;pt<St;pt++){let Kt=ut*pt,Qt=ut*(pt+1),A=at+et+Kt,x=at+Mt+Kt,k=at+Mt+Qt,J=at+et+Qt;he(A,x,k,J)}}}function Xt(ct,at,j){l.push(ct),l.push(at),l.push(j)}function Ht(ct,at,j){ge(ct),ge(at),ge(j);let et=s.length/3,Mt=R.generateTopUV(n,s,et-3,et-2,et-1);P(Mt[0]),P(Mt[1]),P(Mt[2])}function he(ct,at,j,et){ge(ct),ge(at),ge(et),ge(at),ge(j),ge(et);let Mt=s.length/3,pt=R.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);P(pt[0]),P(pt[1]),P(pt[3]),P(pt[1]),P(pt[2]),P(pt[3])}function ge(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function P(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return h1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lo[s.type]().fromJSON(s)),new i(n,t.options)}},c1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],d=t[s*3+1],_=t[s*3+2],M=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-u),new vt(p,1-_),new vt(M,1-f)]:[new vt(o,1-l),new vt(h,1-u),new vt(d,1-_),new vt(g,1-f)]}};function h1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fs=class i extends is{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Rn=class i extends is{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},V0=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,d=[],_=[],M=[],g=[];for(let f=0;f<h;f++){let R=f*p-a;for(let w=0;w<c;w++){let v=w*u-r;_.push(v,-R,0),M.push(0,0,1),g.push(w/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let R=0;R<o;R++){let w=R+c*f,v=R+c*(f+1),C=R+1+c*(f+1),I=R+1+c*f;d.push(w,v,I),d.push(v,C,I)}this.setIndex(d),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(M,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},an=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/s,d=new F,_=new vt;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){let f=r+g/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}u+=p}for(let M=0;M<s;M++){let g=M*(n+1);for(let f=0;f<n;f++){let R=f+g,w=R,v=R+n+1,C=R+n+2,I=R+1;o.push(w,v,I),o.push(v,C,I)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var on=class extends k0{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new m0,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Mr=class extends k0{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sr=class extends k0{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function u1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},br=class extends Cn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:so,endingEnd:so}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ro:r=t,o=2*e-n;break;case ao:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ro:a=t,l=2*n-e;break;case ao:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),M=_*_,g=M*_,f=-p*g+2*p*M-p*_,R=(1+p)*g+(-1.5-2*p)*M+(-.5+p)*_+1,w=(-1-d)*g+(1.5+d)*M+.5*_,v=d*g-d*M;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+R*a[c+C]+w*a[l+C]+v*a[u+C];return r}},Er=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Tr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},i0=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Er(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new br(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hi:e=this.InterpolantFactoryMethodDiscrete;break;case rr:e=this.InterpolantFactoryMethodLinear;break;case tr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return tr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&u1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,d=u+n;for(let _=0;_!==n;++_){let M=e[u+_];if(M!==e[p+_]||M!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};i0.prototype.ValueTypeName="";i0.prototype.TimeBufferType=Float32Array;i0.prototype.ValueBufferType=Float32Array;i0.prototype.DefaultInterpolation=rr;var ln=class extends i0{constructor(t,e,n){super(t,e,n)}};ln.prototype.ValueTypeName="bool";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=Hi;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends i0{constructor(t,e,n,s){super(t,e,n,s)}};wr.prototype.ValueTypeName="color";var Ar=class extends i0{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="number";var Rr=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)z0.slerpFlat(r,0,a,c-o,a,c,l);return r}},ps=class extends i0{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rr(this.times,this.values,this.getValueSize(),t)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends i0{constructor(t,e,n){super(t,e,n)}};cn.prototype.ValueTypeName="string";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=Hi;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends i0{constructor(t,e,n,s){super(t,e,n,s)}};Cr.prototype.ValueTypeName="vector";var Ir=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ec=new Ir,Pr=class{constructor(t){this.manager=t!==void 0?t:Ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},In=class extends ms{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},io=new Me,Al=new F,Rl=new F,fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=_0,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Al.setFromMatrixPosition(t.matrixWorld),e.position.copy(Al),Rl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rl),e.updateMatrixWorld(),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pn=class extends Ji{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},po=class extends fo{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hn=class extends ms{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new po}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dr=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var No="\\[\\]\\.:\\/",d1=new RegExp("["+No+"]","g"),Fo="[^"+No+"]",f1="[^"+No.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",Fo),m1=/(WCOD+)?/.source.replace("WCOD",f1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fo),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fo),x1=new RegExp("^"+p1+m1+g1+_1+"$"),v1=["material","materials","bones","map"],mo=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(t){let e=x1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=mo;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e5=new Float32Array(1);function Oo(i,t,e,n){let s=y1(n);switch(e){case To:return i*t;case qr:return i*t/s.components*s.byteLength;case Yr:return i*t/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case Zr:return i*t*2/s.components*s.byteLength;case wo:return i*t*3/s.components*s.byteLength;case a0:return i*t*4/s.components*s.byteLength;case Jr:return i*t*4/s.components*s.byteLength;case ys:case Ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ss:case bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kr:case jr:return Math.max(i,16)*Math.max(t,8)/4;case $r:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case xa:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sa:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y1(i){switch(i){case _0:case Mo:return{byteLength:1,components:1};case fi:case So:case pi:return{byteLength:2,components:1};case Wr:case Xr:return{byteLength:2,components:4};case dn:case Gr:case x0:return{byteLength:4,components:1};case bo:case Eo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S1(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,_)=>d.start-_.start);let p=0;for(let d=1;d<u.length;d++){let _=u[p],M=u[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,u[p]=M)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let M=u[d];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var b1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F1=`#ifdef USE_IRIDESCENCE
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
#endif`,O1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j1="gl_FragColor = linearToOutputTexel( gl_FragColor );",th=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eh=`#ifdef USE_ENVMAP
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
#endif`,nh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ih=`#ifdef USE_ENVMAP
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
#endif`,sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rh=`#ifdef USE_ENVMAP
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
#endif`,ah=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hh=`#ifdef USE_GRADIENTMAP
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
}`,uh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ph=`uniform bool receiveShadow;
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
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yh=`PhysicalMaterial material;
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
#endif`,Mh=`struct PhysicalMaterial {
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
}`,Sh=`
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
#endif`,bh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Th=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ah=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ch=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ih=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ph=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dh=`#if defined( USE_POINTS_UV )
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
#endif`,Lh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Oh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bh=`#ifdef USE_MORPHTARGETS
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
#endif`,zh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xh=`#ifdef USE_NORMALMAP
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
#endif`,qh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$h=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ru=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ou=`float getShadowMask() {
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
}`,lu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cu=`#ifdef USE_SKINNING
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
#endif`,hu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uu=`#ifdef USE_SKINNING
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
#endif`,du=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#ifdef USE_TRANSMISSION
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
#endif`,xu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Su=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bu=`uniform sampler2D t2D;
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
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Au=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`#include <common>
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
}`,Cu=`#if DEPTH_PACKING == 3200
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
}`,Iu=`#define DISTANCE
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
}`,Pu=`#define DISTANCE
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
}`,Du=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uu=`uniform float scale;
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Fu=`#include <common>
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
}`,Ou=`uniform vec3 diffuse;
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
}`,Bu=`#define LAMBERT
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
}`,zu=`#define LAMBERT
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
}`,ku=`#define MATCAP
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
}`,Hu=`#define MATCAP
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
}`,Vu=`#define NORMAL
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
}`,Gu=`#define NORMAL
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
}`,Wu=`#define PHONG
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
}`,Xu=`#define PHONG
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
}`,qu=`#define STANDARD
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
}`,Yu=`#define STANDARD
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
}`,Zu=`#define TOON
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
}`,Ju=`#define TOON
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
}`,$u=`uniform float size;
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
}`,Ku=`uniform vec3 diffuse;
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
}`,Qu=`#include <common>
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
}`,ju=`uniform vec3 color;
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
}`,td=`uniform float rotation;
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
}`,ed=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:b1,alphahash_pars_fragment:E1,alphamap_fragment:T1,alphamap_pars_fragment:w1,alphatest_fragment:A1,alphatest_pars_fragment:R1,aomap_fragment:C1,aomap_pars_fragment:I1,batching_pars_vertex:P1,batching_vertex:D1,begin_vertex:L1,beginnormal_vertex:U1,bsdfs:N1,iridescence_fragment:F1,bumpmap_pars_fragment:O1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:H1,color_fragment:V1,color_pars_fragment:G1,color_pars_vertex:W1,color_vertex:X1,common:q1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:J1,displacementmap_vertex:$1,emissivemap_fragment:K1,emissivemap_pars_fragment:Q1,colorspace_fragment:j1,colorspace_pars_fragment:th,envmap_fragment:eh,envmap_common_pars_fragment:nh,envmap_pars_fragment:ih,envmap_pars_vertex:sh,envmap_physical_pars_fragment:mh,envmap_vertex:rh,fog_vertex:ah,fog_pars_vertex:oh,fog_fragment:lh,fog_pars_fragment:ch,gradientmap_pars_fragment:hh,lightmap_pars_fragment:uh,lights_lambert_fragment:dh,lights_lambert_pars_fragment:fh,lights_pars_begin:ph,lights_toon_fragment:gh,lights_toon_pars_fragment:_h,lights_phong_fragment:xh,lights_phong_pars_fragment:vh,lights_physical_fragment:yh,lights_physical_pars_fragment:Mh,lights_fragment_begin:Sh,lights_fragment_maps:bh,lights_fragment_end:Eh,logdepthbuf_fragment:Th,logdepthbuf_pars_fragment:wh,logdepthbuf_pars_vertex:Ah,logdepthbuf_vertex:Rh,map_fragment:Ch,map_pars_fragment:Ih,map_particle_fragment:Ph,map_particle_pars_fragment:Dh,metalnessmap_fragment:Lh,metalnessmap_pars_fragment:Uh,morphinstance_vertex:Nh,morphcolor_vertex:Fh,morphnormal_vertex:Oh,morphtarget_pars_vertex:Bh,morphtarget_vertex:zh,normal_fragment_begin:kh,normal_fragment_maps:Hh,normal_pars_fragment:Vh,normal_pars_vertex:Gh,normal_vertex:Wh,normalmap_pars_fragment:Xh,clearcoat_normal_fragment_begin:qh,clearcoat_normal_fragment_maps:Yh,clearcoat_pars_fragment:Zh,iridescence_pars_fragment:Jh,opaque_fragment:$h,packing:Kh,premultiplied_alpha_fragment:Qh,project_vertex:jh,dithering_fragment:tu,dithering_pars_fragment:eu,roughnessmap_fragment:nu,roughnessmap_pars_fragment:iu,shadowmap_pars_fragment:su,shadowmap_pars_vertex:ru,shadowmap_vertex:au,shadowmask_pars_fragment:ou,skinbase_vertex:lu,skinning_pars_vertex:cu,skinning_vertex:hu,skinnormal_vertex:uu,specularmap_fragment:du,specularmap_pars_fragment:fu,tonemapping_fragment:pu,tonemapping_pars_fragment:mu,transmission_fragment:gu,transmission_pars_fragment:_u,uv_pars_fragment:xu,uv_pars_vertex:vu,uv_vertex:yu,worldpos_vertex:Mu,background_vert:Su,background_frag:bu,backgroundCube_vert:Eu,backgroundCube_frag:Tu,cube_vert:wu,cube_frag:Au,depth_vert:Ru,depth_frag:Cu,distanceRGBA_vert:Iu,distanceRGBA_frag:Pu,equirect_vert:Du,equirect_frag:Lu,linedashed_vert:Uu,linedashed_frag:Nu,meshbasic_vert:Fu,meshbasic_frag:Ou,meshlambert_vert:Bu,meshlambert_frag:zu,meshmatcap_vert:ku,meshmatcap_frag:Hu,meshnormal_vert:Vu,meshnormal_frag:Gu,meshphong_vert:Wu,meshphong_frag:Xu,meshphysical_vert:qu,meshphysical_frag:Yu,meshtoon_vert:Zu,meshtoon_frag:Ju,points_vert:$u,points_frag:Ku,shadow_vert:Qu,shadow_frag:ju,sprite_vert:td,sprite_frag:ed},It={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},w0={basic:{uniforms:We([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:We([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:We([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:We([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:We([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new se(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:We([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:We([It.points,It.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:We([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:We([It.common,It.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:We([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:We([It.sprite,It.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:We([It.common,It.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:We([It.lights,It.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};w0.physical={uniforms:We([w0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ea={r:0,b:0,g:0},Fn=new m0,nd=new Me;function id(i,t,e,n,s,r,a){let o=new se(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function _(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function M(w){let v=!1,C=_(w);C===null?f(o,l):C&&C.isColor&&(f(C,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){let C=_(v);C&&(C.isCubeTexture||C.mapping===xs)?(h===void 0&&(h=new Ie(new nn(1,1,1),new g0({name:"BackgroundCubeMaterial",uniforms:Nn(w0.backgroundCube.uniforms),vertexShader:w0.backgroundCube.vertexShader,fragmentShader:w0.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fn.copy(v.backgroundRotation),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(nd.makeRotationFromEuler(Fn)),h.material.toneMapped=fe.getTransfer(C.colorSpace)!==ye,(u!==C||p!==C.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,p=C.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ie(new V0(2,2),new g0({name:"BackgroundMaterial",uniforms:Nn(w0.background.uniforms),vertexShader:w0.background.vertexShader,fragmentShader:w0.background.fragmentShader,side:O0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=fe.getTransfer(C.colorSpace)!==ye,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||p!==C.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,p=C.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,v){w.getRGB(Ea,Lo(i)),n.buffers.color.setClear(Ea.r,Ea.g,Ea.b,v,a)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:M,addToRenderList:g,dispose:R}}function sd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(m,D,H,W,q){let Z=!1,Q=u(W,H,D);r!==Q&&(r=Q,c(r.object)),Z=d(m,W,H,q),Z&&_(m,W,H,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(m,D,H,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(m){return i.bindVertexArray(m)}function h(m){return i.deleteVertexArray(m)}function u(m,D,H){let W=H.wireframe===!0,q=n[m.id];q===void 0&&(q={},n[m.id]=q);let Z=q[D.id];Z===void 0&&(Z={},q[D.id]=Z);let Q=Z[W];return Q===void 0&&(Q=p(l()),Z[W]=Q),Q}function p(m){let D=[],H=[],W=[];for(let q=0;q<e;q++)D[q]=0,H[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:W,object:m,attributes:{},index:null}}function d(m,D,H,W){let q=r.attributes,Z=D.attributes,Q=0,ut=H.getAttributes();for(let $ in ut)if(ut[$].location>=0){let wt=q[$],Lt=Z[$];if(Lt===void 0&&($==="instanceMatrix"&&m.instanceMatrix&&(Lt=m.instanceMatrix),$==="instanceColor"&&m.instanceColor&&(Lt=m.instanceColor)),wt===void 0||wt.attribute!==Lt||Lt&&wt.data!==Lt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==W}function _(m,D,H,W){let q={},Z=D.attributes,Q=0,ut=H.getAttributes();for(let $ in ut)if(ut[$].location>=0){let wt=Z[$];wt===void 0&&($==="instanceMatrix"&&m.instanceMatrix&&(wt=m.instanceMatrix),$==="instanceColor"&&m.instanceColor&&(wt=m.instanceColor));let Lt={};Lt.attribute=wt,wt&&wt.data&&(Lt.data=wt.data),q[$]=Lt,Q++}r.attributes=q,r.attributesNum=Q,r.index=W}function M(){let m=r.newAttributes;for(let D=0,H=m.length;D<H;D++)m[D]=0}function g(m){f(m,0)}function f(m,D){let H=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;H[m]=1,W[m]===0&&(i.enableVertexAttribArray(m),W[m]=1),q[m]!==D&&(i.vertexAttribDivisor(m,D),q[m]=D)}function R(){let m=r.newAttributes,D=r.enabledAttributes;for(let H=0,W=D.length;H<W;H++)D[H]!==m[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function w(m,D,H,W,q,Z,Q){Q===!0?i.vertexAttribIPointer(m,D,H,q,Z):i.vertexAttribPointer(m,D,H,W,q,Z)}function v(m,D,H,W){M();let q=W.attributes,Z=H.getAttributes(),Q=D.defaultAttributeValues;for(let ut in Z){let $=Z[ut];if($.location>=0){let bt=q[ut];if(bt===void 0&&(ut==="instanceMatrix"&&m.instanceMatrix&&(bt=m.instanceMatrix),ut==="instanceColor"&&m.instanceColor&&(bt=m.instanceColor)),bt!==void 0){let wt=bt.normalized,Lt=bt.itemSize,ne=t.get(bt);if(ne===void 0)continue;let ce=ne.buffer,de=ne.type,re=ne.bytesPerElement,nt=de===i.INT||de===i.UNSIGNED_INT||bt.gpuType===Gr;if(bt.isInterleavedBufferAttribute){let st=bt.data,At=st.stride,Xt=bt.offset;if(st.isInstancedInterleavedBuffer){for(let Ht=0;Ht<$.locationSize;Ht++)f($.location+Ht,st.meshPerAttribute);m.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ht=0;Ht<$.locationSize;Ht++)g($.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Ht=0;Ht<$.locationSize;Ht++)w($.location+Ht,Lt/$.locationSize,de,wt,At*re,(Xt+Lt/$.locationSize*Ht)*re,nt)}else{if(bt.isInstancedBufferAttribute){for(let st=0;st<$.locationSize;st++)f($.location+st,bt.meshPerAttribute);m.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let st=0;st<$.locationSize;st++)g($.location+st);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let st=0;st<$.locationSize;st++)w($.location+st,Lt/$.locationSize,de,wt,Lt*re,Lt/$.locationSize*st*re,nt)}}else if(Q!==void 0){let wt=Q[ut];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv($.location,wt);break;case 3:i.vertexAttrib3fv($.location,wt);break;case 4:i.vertexAttrib4fv($.location,wt);break;default:i.vertexAttrib1fv($.location,wt)}}}}R()}function C(){N();for(let m in n){let D=n[m];for(let H in D){let W=D[H];for(let q in W)h(W[q].object),delete W[q];delete D[H]}delete n[m]}}function I(m){if(n[m.id]===void 0)return;let D=n[m.id];for(let H in D){let W=D[H];for(let q in W)h(W[q].object),delete W[q];delete D[H]}delete n[m.id]}function L(m){for(let D in n){let H=n[D];if(H[m.id]===void 0)continue;let W=H[m.id];for(let q in W)h(W[q].object),delete W[q];delete H[m.id]}}function N(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:M,enableAttribute:g,disableUnusedAttributes:R}}function rd(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];e.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)a(c[_],h[_],p[_]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let _=0;for(let M=0;M<u;M++)_+=h[M]*p[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ad(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==a0&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let N=L===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==_0&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==x0&&!N)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:C,maxSamples:I}}function od(i){let t=this,e=null,n=0,s=!1,r=!1,a=new y0,o=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let _=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let R=r?0:n,w=R*4,v=f.clippingState||null;l.value=v,v=h(_,p,w,d);for(let C=0;C!==w;++C)v[C]=e[C];f.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,_){let M=u!==null?u.length:0,g=null;if(M!==0){if(g=l.value,_!==!0||g===null){let f=d+M*4,R=p.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,v=d;w!==M;++w,v+=4)a.copy(u[w]).applyMatrix4(R,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function ld(i){let t=new WeakMap;function e(a,o){return o===kr?a.mapping=Ln:o===Hr&&(a.mapping=Un),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===kr||o===Hr)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new dr(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vi=4,Tc=[.125,.215,.35,.446,.526,.582],zn=20,Bo=new Pn,wc=new se,zo=null,ko=0,Ho=0,Vo=!1,Bn=(1+Math.sqrt(5))/2,xi=1/Bn,Ac=[new F(-Bn,xi,0),new F(Bn,xi,0),new F(-xi,0,Bn),new F(xi,0,Bn),new F(0,Bn,-xi),new F(0,Bn,xi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],cd=new F,Aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=cd}=r;zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zo,ko,Ho),this._renderer.xr.enabled=Vo,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ln||t.mapping===Un?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:p0,minFilter:p0,generateMipmaps:!1,type:pi,format:a0,colorSpace:En,depthBuffer:!1},s=Rc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hd(r)),this._blurMaterial=ud(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Bo)}_sceneToCubeUV(t,e,n,s,r){let l=new ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(wc),u.toneMapping=W0,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let M=new Be({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Ie(new nn,M),f=!1,R=t.background;R?R.isColor&&(M.color.copy(R),t.background=null,f=!0):(M.color.copy(wc),f=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):v===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let C=this._cubeSize;Ta(s,v*C,w>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=R}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ln||t.mapping===Un;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Bo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ac[(s-r-1)%Ac.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zn-1),M=r/_,g=isFinite(r)?1+Math.floor(h*M):zn;g>zn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zn}`);let f=[],R=0;for(let L=0;L<zn;++L){let N=L/M,b=Math.exp(-N*N/2);f.push(b),L===0?R+=b:L<g&&(R+=2*b)}for(let L=0;L<f.length;L++)f[L]=f[L]/R;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:w}=this;p.dTheta.value=_,p.mipInt.value=w-n;let v=this._sizeLods[s],C=3*v*(s>w-vi?s-w+vi:0),I=4*(this._cubeSize-v);Ta(e,C,I,3*v,2*v),l.setRenderTarget(e),l.render(u,Bo)}};function hd(i){let t=[],e=[],n=[],s=i,r=i-vi+1+Tc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-vi?l=Tc[a-i+vi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,M=3,g=2,f=1,R=new Float32Array(M*_*d),w=new Float32Array(g*_*d),v=new Float32Array(f*_*d);for(let I=0;I<d;I++){let L=I%3*2/3-1,N=I>2?0:-1,b=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];R.set(b,M*_*I),w.set(p,g*_*I);let m=[I,I,I,I,I,I];v.set(m,f*_*I)}let C=new $e;C.setAttribute("position",new qe(R,M)),C.setAttribute("uv",new qe(w,g)),C.setAttribute("faceIndex",new qe(v,f)),t.push(C),s>vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rc(i,t,e){let n=new S0(i,t,e);return n.texture.mapping=xs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ud(i,t,e){let n=new Float32Array(zn),s=new F(0,1,0);return new g0({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:G0,depthTest:!1,depthWrite:!1})}function Cc(){return new g0({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qo(),fragmentShader:`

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
		`,blending:G0,depthTest:!1,depthWrite:!1})}function Ic(){return new g0({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:G0,depthTest:!1,depthWrite:!1})}function Qo(){return`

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
	`}function dd(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===kr||l===Hr,h=l===Ln||l===Un;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Aa(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Aa(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function fd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ai("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pd(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,_=u.attributes.position,M=0;if(d!==null){let R=d.array;M=d.version;for(let w=0,v=R.length;w<v;w+=3){let C=R[w+0],I=R[w+1],L=R[w+2];p.push(C,I,I,L,L,C)}}else if(_!==void 0){let R=_.array;M=_.version;for(let w=0,v=R.length/3-1;w<v;w+=3){let C=w+0,I=w+1,L=w+2;p.push(C,I,I,L,L,C)}}else return;let g=new(Do(p)?Zi:Yi)(p,1);g.version=M;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function md(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,p*a,_),e.update(d,n,_))}function h(p,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,_);let g=0;for(let f=0;f<_;f++)g+=d[f];e.update(g,n,1)}function u(p,d,_,M){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/a,d[f],M[f]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,M,0,_);let f=0;for(let R=0;R<_;R++)f+=d[R]*M[R];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _d(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let b=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),M===!0&&(w=3);let v=o.attributes.position.count*w,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let I=new Float32Array(v*C*4*u),L=new Xi(I,v,C,u);L.type=x0,L.needsUpdate=!0;let N=w*4;for(let m=0;m<u;m++){let D=g[m],H=f[m],W=R[m],q=v*C*4*m;for(let Z=0;Z<D.count;Z++){let Q=Z*N;d===!0&&(s.fromBufferAttribute(D,Z),I[q+Q+0]=s.x,I[q+Q+1]=s.y,I[q+Q+2]=s.z,I[q+Q+3]=0),_===!0&&(s.fromBufferAttribute(H,Z),I[q+Q+4]=s.x,I[q+Q+5]=s.y,I[q+Q+6]=s.z,I[q+Q+7]=0),M===!0&&(s.fromBufferAttribute(W,Z),I[q+Q+8]=s.x,I[q+Q+9]=s.y,I[q+Q+10]=s.z,I[q+Q+11]=W.itemSize===4?s.w:1)}}p={count:u,texture:L,size:new vt(v,C)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function xd(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Jc=new Ye,Pc=new ts(1,1),$c=new Xi,Kc=new cr,Qc=new $i,Dc=[],Lc=[],Uc=new Float32Array(16),Nc=new Float32Array(9),Fc=new Float32Array(4);function Mi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ra(i,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Md(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Sd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function bd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Fc.set(n),i.uniformMatrix2fv(this.addr,!1,Fc),Fe(e,n)}}function Ed(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Nc.set(n),i.uniformMatrix3fv(this.addr,!1,Nc),Fe(e,n)}}function Td(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),Fe(e,n)}}function wd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ad(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Rd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Cd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Id(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function Dd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Ld(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Ud(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pc.compareFunction=Co,r=Pc):r=Jc,e.setTexture2D(t||r,s)}function Nd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kc,s)}function Fd(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qc,s)}function Od(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$c,s)}function Bd(i){switch(i){case 5126:return vd;case 35664:return yd;case 35665:return Md;case 35666:return Sd;case 35674:return bd;case 35675:return Ed;case 35676:return Td;case 5124:case 35670:return wd;case 35667:case 35671:return Ad;case 35668:case 35672:return Rd;case 35669:case 35673:return Cd;case 5125:return Id;case 36294:return Pd;case 36295:return Dd;case 36296:return Ld;case 35678:case 36198:case 36298:case 36306:case 35682:return Ud;case 35679:case 36299:case 36307:return Nd;case 35680:case 36300:case 36308:case 36293:return Fd;case 36289:case 36303:case 36311:case 36292:return Od}}function zd(i,t){i.uniform1fv(this.addr,t)}function kd(i,t){let e=Mi(t,this.size,2);i.uniform2fv(this.addr,e)}function Hd(i,t){let e=Mi(t,this.size,3);i.uniform3fv(this.addr,e)}function Vd(i,t){let e=Mi(t,this.size,4);i.uniform4fv(this.addr,e)}function Gd(i,t){let e=Mi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wd(i,t){let e=Mi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xd(i,t){let e=Mi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qd(i,t){i.uniform1iv(this.addr,t)}function Yd(i,t){i.uniform2iv(this.addr,t)}function Zd(i,t){i.uniform3iv(this.addr,t)}function Jd(i,t){i.uniform4iv(this.addr,t)}function $d(i,t){i.uniform1uiv(this.addr,t)}function Kd(i,t){i.uniform2uiv(this.addr,t)}function Qd(i,t){i.uniform3uiv(this.addr,t)}function jd(i,t){i.uniform4uiv(this.addr,t)}function tf(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Jc,r[a])}function ef(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kc,r[a])}function nf(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Qc,r[a])}function sf(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$c,r[a])}function rf(i){switch(i){case 5126:return zd;case 35664:return kd;case 35665:return Hd;case 35666:return Vd;case 35674:return Gd;case 35675:return Wd;case 35676:return Xd;case 5124:case 35670:return qd;case 35667:case 35671:return Yd;case 35668:case 35672:return Zd;case 35669:case 35673:return Jd;case 5125:return $d;case 36294:return Kd;case 36295:return Qd;case 36296:return jd;case 35678:case 36198:case 36298:case 36306:case 35682:return tf;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return nf;case 36289:case 36303:case 36311:case 36292:return sf}}var Wo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bd(e.type)}},Xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rf(e.type)}},qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Oc(i,t){i.seq.push(t),i.map[t.id]=t}function af(i,t,e){let n=i.name,s=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),a=Go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oc(e,c===void 0?new Wo(o,i,t):new Xo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qo(o),Oc(e,u)),e=u}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);af(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var of=37297,lf=0;function cf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zc=new oe;function hf(i){fe._getMatrix(zc,fe.workingColorSpace,i);let t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Vi:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cf(i.getShaderSource(t),o)}else return r}function uf(i,t){let e=hf(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function df(i,t){let e;switch(t){case Ql:e="Linear";break;case jl:e="Reinhard";break;case tc:e="Cineon";break;case _s:e="ACESFilmic";break;case nc:e="AgX";break;case ic:e="Neutral";break;case ec:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wa=new F;function ff(){fe.getLuminanceCoefficients(wa);let i=wa.x.toFixed(4),t=wa.y.toFixed(4),e=wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function mf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Es(i){return i!==""}function Hc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _f=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(_f,vf)}var xf=new Map;function vf(i,t){let e=le[t];if(e===void 0){let n=xf.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}var yf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(yf,Mf)}function Mf(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gs?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===T0&&(t="SHADOWMAP_TYPE_VSM"),t}function bf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ln:case Un:t="ENVMAP_TYPE_CUBE";break;case xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ef(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Un:t="ENVMAP_MODE_REFRACTION";break}return t}function Tf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case $l:t="ENVMAP_BLENDING_MIX";break;case Kl:t="ENVMAP_BLENDING_ADD";break}return t}function wf(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Af(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Sf(e),c=bf(e),h=Ef(e),u=Tf(e),p=wf(e),d=pf(e),_=mf(r),M=s.createProgram(),g,f,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Es).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Es).join(`
`),f.length>0&&(f+=`
`)):(g=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),f=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==W0?"#define TONE_MAPPING":"",e.toneMapping!==W0?le.tonemapping_pars_fragment:"",e.toneMapping!==W0?df("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,uf("linearToOutputTexel",e.outputColorSpace),ff(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Es).join(`
`)),a=Yo(a),a=Hc(a,e),a=Vc(a,e),o=Yo(o),o=Hc(o,e),o=Vc(o,e),a=Gc(a),o=Gc(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=R+g+a,v=R+f+o,C=Bc(s,s.VERTEX_SHADER,w),I=Bc(s,s.FRAGMENT_SHADER,v);s.attachShader(M,C),s.attachShader(M,I),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function L(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(M)||"",W=s.getShaderInfoLog(C)||"",q=s.getShaderInfoLog(I)||"",Z=H.trim(),Q=W.trim(),ut=q.trim(),$=!0,bt=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,C,I);else{let wt=kc(s,C,"vertex"),Lt=kc(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+wt+`
`+Lt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Q===""||ut==="")&&(bt=!1);bt&&(D.diagnostics={runnable:$,programLog:Z,vertexShader:{log:Q,prefix:g},fragmentShader:{log:ut,prefix:f}})}s.deleteShader(C),s.deleteShader(I),N=new yi(s,M),b=gf(s,M)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let m=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(M,of)),m},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lf++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=C,this.fragmentShader=I,this}var Rf=0,Zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jo(t),e.set(t,n)),n}},Jo=class{constructor(t){this.id=Rf++,this.code=t,this.usedTimes=0}};function Cf(i,t,e,n,s,r,a){let o=new qi,l=new Zo,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,m,D,H,W){let q=H.fog,Z=W.geometry,Q=b.isMeshStandardMaterial?H.environment:null,ut=(b.isMeshStandardMaterial?e:t).get(b.envMap||Q),$=ut&&ut.mapping===xs?ut.image.height:null,bt=_[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Lt=wt!==void 0?wt.length:0,ne=0;Z.morphAttributes.position!==void 0&&(ne=1),Z.morphAttributes.normal!==void 0&&(ne=2),Z.morphAttributes.color!==void 0&&(ne=3);let ce,de,re,nt;if(bt){let pe=w0[bt];ce=pe.vertexShader,de=pe.fragmentShader}else ce=b.vertexShader,de=b.fragmentShader,l.update(b),re=l.getVertexShaderID(b),nt=l.getFragmentShaderID(b);let st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Xt=W.isInstancedMesh===!0,Ht=W.isBatchedMesh===!0,he=!!b.map,ge=!!b.matcap,P=!!ut,ct=!!b.aoMap,at=!!b.lightMap,j=!!b.bumpMap,et=!!b.normalMap,Mt=!!b.displacementMap,pt=!!b.emissiveMap,St=!!b.metalnessMap,Kt=!!b.roughnessMap,Qt=b.anisotropy>0,A=b.clearcoat>0,x=b.dispersion>0,k=b.iridescence>0,J=b.sheen>0,lt=b.transmission>0,K=Qt&&!!b.anisotropyMap,Vt=A&&!!b.clearcoatMap,xt=A&&!!b.clearcoatNormalMap,Bt=A&&!!b.clearcoatRoughnessMap,zt=k&&!!b.iridescenceMap,mt=k&&!!b.iridescenceThicknessMap,Tt=J&&!!b.sheenColorMap,Zt=J&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Rt=!!b.specularColorMap,ae=!!b.specularIntensityMap,B=lt&&!!b.transmissionMap,_t=lt&&!!b.thicknessMap,Et=!!b.gradientMap,Ot=!!b.alphaMap,gt=b.alphaTest>0,tt=!!b.alphaHash,Nt=!!b.extensions,ie=W0;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ie=i.toneMapping);let _e={shaderID:bt,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:de,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:nt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&W._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&W.instanceColor!==null,instancingMorph:Xt&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:En,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:ge,envMap:P,envMapMode:P&&ut.mapping,envMapCubeUVHeight:$,aoMap:ct,lightMap:at,bumpMap:j,normalMap:et,displacementMap:p&&Mt,emissiveMap:pt,normalMapObjectSpace:et&&b.normalMapType===oc,normalMapTangentSpace:et&&b.normalMapType===Ro,metalnessMap:St,roughnessMap:Kt,anisotropy:Qt,anisotropyMap:K,clearcoat:A,clearcoatMap:Vt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Bt,dispersion:x,iridescence:k,iridescenceMap:zt,iridescenceThicknessMap:mt,sheen:J,sheenColorMap:Tt,sheenRoughnessMap:Zt,specularMap:Wt,specularColorMap:Rt,specularIntensityMap:ae,transmission:lt,transmissionMap:B,thicknessMap:_t,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Sn&&b.alphaToCoverage===!1,alphaMap:Ot,alphaTest:gt,alphaHash:tt,combine:b.combine,mapUv:he&&M(b.map.channel),aoMapUv:ct&&M(b.aoMap.channel),lightMapUv:at&&M(b.lightMap.channel),bumpMapUv:j&&M(b.bumpMap.channel),normalMapUv:et&&M(b.normalMap.channel),displacementMapUv:Mt&&M(b.displacementMap.channel),emissiveMapUv:pt&&M(b.emissiveMap.channel),metalnessMapUv:St&&M(b.metalnessMap.channel),roughnessMapUv:Kt&&M(b.roughnessMap.channel),anisotropyMapUv:K&&M(b.anisotropyMap.channel),clearcoatMapUv:Vt&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:xt&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&M(b.sheenRoughnessMap.channel),specularMapUv:Wt&&M(b.specularMap.channel),specularColorMapUv:Rt&&M(b.specularColorMap.channel),specularIntensityMapUv:ae&&M(b.specularIntensityMap.channel),transmissionMapUv:B&&M(b.transmissionMap.channel),thicknessMapUv:_t&&M(b.thicknessMap.channel),alphaMapUv:Ot&&M(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(et||Qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(he||Ot),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:At,skinning:W.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:ne,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&fe.getTransfer(b.map.colorSpace)===ye,decodeVideoTextureEmissive:pt&&b.emissiveMap.isVideoTexture===!0&&fe.getTransfer(b.emissiveMap.colorSpace)===ye,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function f(b){let m=[];if(b.shaderID?m.push(b.shaderID):(m.push(b.customVertexShaderID),m.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)m.push(D),m.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(R(m,b),w(m,b),m.push(i.outputColorSpace)),m.push(b.customProgramCacheKey),m.join()}function R(b,m){b.push(m.precision),b.push(m.outputColorSpace),b.push(m.envMapMode),b.push(m.envMapCubeUVHeight),b.push(m.mapUv),b.push(m.alphaMapUv),b.push(m.lightMapUv),b.push(m.aoMapUv),b.push(m.bumpMapUv),b.push(m.normalMapUv),b.push(m.displacementMapUv),b.push(m.emissiveMapUv),b.push(m.metalnessMapUv),b.push(m.roughnessMapUv),b.push(m.anisotropyMapUv),b.push(m.clearcoatMapUv),b.push(m.clearcoatNormalMapUv),b.push(m.clearcoatRoughnessMapUv),b.push(m.iridescenceMapUv),b.push(m.iridescenceThicknessMapUv),b.push(m.sheenColorMapUv),b.push(m.sheenRoughnessMapUv),b.push(m.specularMapUv),b.push(m.specularColorMapUv),b.push(m.specularIntensityMapUv),b.push(m.transmissionMapUv),b.push(m.thicknessMapUv),b.push(m.combine),b.push(m.fogExp2),b.push(m.sizeAttenuation),b.push(m.morphTargetsCount),b.push(m.morphAttributeCount),b.push(m.numDirLights),b.push(m.numPointLights),b.push(m.numSpotLights),b.push(m.numSpotLightMaps),b.push(m.numHemiLights),b.push(m.numRectAreaLights),b.push(m.numDirLightShadows),b.push(m.numPointLightShadows),b.push(m.numSpotLightShadows),b.push(m.numSpotLightShadowsWithMaps),b.push(m.numLightProbes),b.push(m.shadowMapType),b.push(m.toneMapping),b.push(m.numClippingPlanes),b.push(m.numClipIntersection),b.push(m.depthPacking)}function w(b,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),m.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reversedDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let m=_[b.type],D;if(m){let H=w0[m];D=xc.clone(H.uniforms)}else D=b.uniforms;return D}function C(b,m){let D;for(let H=0,W=h.length;H<W;H++){let q=h[H];if(q.cacheKey===m){D=q,++D.usedTimes;break}}return D===void 0&&(D=new Af(i,m,b,r),h.push(D)),D}function I(b){if(--b.usedTimes===0){let m=h.indexOf(b);h[m]=h[h.length-1],h.pop(),b.destroy()}}function L(b){l.remove(b)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:C,releaseProgram:I,releaseShaderCache:L,programs:h,dispose:N}}function If(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,d,_,M,g){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:_,renderOrder:u.renderOrder,z:M,group:g},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=M,f.group=g),t++,f}function o(u,p,d,_,M,g){let f=a(u,p,d,_,M,g);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(u,p,d,_,M,g){let f=a(u,p,d,_,M,g);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||Pf),n.length>1&&n.sort(p||Xc),s.length>1&&s.sort(p||Xc)}function h(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Df(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qc,i.set(n,[a])):s>=r.length?(a=new qc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new se};break;case"SpotLight":e={position:new F,direction:new F,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Uf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nf=0;function Ff(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Of(i){let t=new Lf,e=Uf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Me,a=new Me;function o(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,_=0,M=0,g=0,f=0,R=0,w=0,v=0,C=0,I=0,L=0;c.sort(Ff);for(let b=0,m=c.length;b<m;b++){let D=c[b],H=D.color,W=D.intensity,q=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=H.r*W,u+=H.g*W,p+=H.b*W;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(D.sh.coefficients[Q],W);L++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ut=D.shadow,$=e.get(D);$.shadowIntensity=ut.intensity,$.shadowBias=ut.bias,$.shadowNormalBias=ut.normalBias,$.shadowRadius=ut.radius,$.shadowMapSize=ut.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=D.shadow.matrix,R++}n.directional[d]=Q,d++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(H).multiplyScalar(W),Q.distance=q,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[M]=Q;let ut=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,ut.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[M]=ut.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=ut.intensity,$.shadowBias=ut.bias,$.shadowNormalBias=ut.normalBias,$.shadowRadius=ut.radius,$.shadowMapSize=ut.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=Z,v++}M++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(H).multiplyScalar(W),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=Q,g++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let ut=D.shadow,$=e.get(D);$.shadowIntensity=ut.intensity,$.shadowBias=ut.bias,$.shadowNormalBias=ut.normalBias,$.shadowRadius=ut.radius,$.shadowMapSize=ut.mapSize,$.shadowCameraNear=ut.camera.near,$.shadowCameraFar=ut.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=D.shadow.matrix,w++}n.point[_]=Q,_++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(W),Q.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[f]=Q,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let N=n.hash;(N.directionalLength!==d||N.pointLength!==_||N.spotLength!==M||N.rectAreaLength!==g||N.hemiLength!==f||N.numDirectionalShadows!==R||N.numPointShadows!==w||N.numSpotShadows!==v||N.numSpotMaps!==C||N.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,N.directionalLength=d,N.pointLength=_,N.spotLength=M,N.rectAreaLength=g,N.hemiLength=f,N.numDirectionalShadows=R,N.numPointShadows=w,N.numSpotShadows=v,N.numSpotMaps=C,N.numLightProbes=L,n.version=Nf++)}function l(c,h){let u=0,p=0,d=0,_=0,M=0,g=h.matrixWorldInverse;for(let f=0,R=c.length;f<R;f++){let w=c[f];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(w.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let v=n.hemi[M];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:n}}function Yc(i){let t=new Of(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Bf(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yc(i),t.set(s,[o])):r>=a.length?(o=new Yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var zf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kf=`uniform sampler2D shadow_pass;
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
}`;function Hf(i,t,e){let n=new ci,s=new vt,r=new vt,a=new Ce,o=new Mr({depthPacking:ac}),l=new Sr,c={},h=e.maxTextureSize,u={[O0]:Ze,[Ze]:O0,[Ke]:Ke},p=new g0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:zf,fragmentShader:kf}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let _=new $e;_.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ie(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let f=this.type;this.render=function(I,L,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let b=i.getRenderTarget(),m=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(G0),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let W=f!==T0&&this.type===T0,q=f===T0&&this.type!==T0;for(let Z=0,Q=I.length;Z<Q;Z++){let ut=I[Z],$=ut.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let bt=$.getFrameExtents();if(s.multiply(bt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/bt.x),s.x=r.x*bt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/bt.y),s.y=r.y*bt.y,$.mapSize.y=r.y)),$.map===null||W===!0||q===!0){let Lt=this.type!==T0?{minFilter:ke,magFilter:ke}:{};$.map!==null&&$.map.dispose(),$.map=new S0(s.x,s.y,Lt),$.map.texture.name=ut.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let wt=$.getViewportCount();for(let Lt=0;Lt<wt;Lt++){let ne=$.getViewport(Lt);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),H.viewport(a),$.updateMatrices(ut,Lt),n=$.getFrustum(),v(L,N,$.camera,ut,this.type)}$.isPointLightShadow!==!0&&this.type===T0&&R($,N),$.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(b,m,D)};function R(I,L){let N=t.update(M);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new S0(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(L,null,N,p,M,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(L,null,N,d,M,null)}function w(I,L,N,b){let m=null,D=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)m=D;else if(m=N.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let H=m.uuid,W=L.uuid,q=c[H];q===void 0&&(q={},c[H]=q);let Z=q[W];Z===void 0&&(Z=m.clone(),q[W]=Z,L.addEventListener("dispose",C)),m=Z}if(m.visible=L.visible,m.wireframe=L.wireframe,b===T0?m.side=L.shadowSide!==null?L.shadowSide:L.side:m.side=L.shadowSide!==null?L.shadowSide:u[L.side],m.alphaMap=L.alphaMap,m.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,m.map=L.map,m.clipShadows=L.clipShadows,m.clippingPlanes=L.clippingPlanes,m.clipIntersection=L.clipIntersection,m.displacementMap=L.displacementMap,m.displacementScale=L.displacementScale,m.displacementBias=L.displacementBias,m.wireframeLinewidth=L.wireframeLinewidth,m.linewidth=L.linewidth,N.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let H=i.properties.get(m);H.light=N}return m}function v(I,L,N,b,m){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&m===T0)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);let W=t.update(I),q=I.material;if(Array.isArray(q)){let Z=W.groups;for(let Q=0,ut=Z.length;Q<ut;Q++){let $=Z[Q],bt=q[$.materialIndex];if(bt&&bt.visible){let wt=w(I,bt,b,m);I.onBeforeShadow(i,I,L,N,W,wt,$),i.renderBufferDirect(N,null,W,wt,I,$),I.onAfterShadow(i,I,L,N,W,wt,$)}}}else if(q.visible){let Z=w(I,q,b,m);I.onBeforeShadow(i,I,L,N,W,Z,null),i.renderBufferDirect(N,null,W,Z,I,null),I.onAfterShadow(i,I,L,N,W,Z,null)}}let H=I.children;for(let W=0,q=H.length;W<q;W++)v(H[W],L,N,b,m)}function C(I){I.target.removeEventListener("dispose",C);for(let N in c){let b=c[N],m=I.target.uuid;m in b&&(b[m].dispose(),delete b[m])}}}var Vf={[Lr]:Ur,[Nr]:Br,[Fr]:zr,[bn]:Or,[Ur]:Lr,[Br]:Nr,[zr]:Fr,[Or]:bn};function Gf(i,t){function e(){let B=!1,_t=new Ce,Et=null,Ot=new Ce(0,0,0,0);return{setMask:function(gt){Et!==gt&&!B&&(i.colorMask(gt,gt,gt,gt),Et=gt)},setLocked:function(gt){B=gt},setClear:function(gt,tt,Nt,ie,_e){_e===!0&&(gt*=ie,tt*=ie,Nt*=ie),_t.set(gt,tt,Nt,ie),Ot.equals(_t)===!1&&(i.clearColor(gt,tt,Nt,ie),Ot.copy(_t))},reset:function(){B=!1,Et=null,Ot.set(-1,0,0,0)}}}function n(){let B=!1,_t=!1,Et=null,Ot=null,gt=null;return{setReversed:function(tt){if(_t!==tt){let Nt=t.get("EXT_clip_control");tt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),_t=tt;let ie=gt;gt=null,this.setClear(ie)}},getReversed:function(){return _t},setTest:function(tt){tt?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(tt){Et!==tt&&!B&&(i.depthMask(tt),Et=tt)},setFunc:function(tt){if(_t&&(tt=Vf[tt]),Ot!==tt){switch(tt){case Lr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Nr:i.depthFunc(i.LESS);break;case bn:i.depthFunc(i.LEQUAL);break;case Fr:i.depthFunc(i.EQUAL);break;case Or:i.depthFunc(i.GEQUAL);break;case Br:i.depthFunc(i.GREATER);break;case zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ot=tt}},setLocked:function(tt){B=tt},setClear:function(tt){gt!==tt&&(_t&&(tt=1-tt),i.clearDepth(tt),gt=tt)},reset:function(){B=!1,Et=null,Ot=null,gt=null,_t=!1}}}function s(){let B=!1,_t=null,Et=null,Ot=null,gt=null,tt=null,Nt=null,ie=null,_e=null;return{setTest:function(pe){B||(pe?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(pe){_t!==pe&&!B&&(i.stencilMask(pe),_t=pe)},setFunc:function(pe,s0,Qe){(Et!==pe||Ot!==s0||gt!==Qe)&&(i.stencilFunc(pe,s0,Qe),Et=pe,Ot=s0,gt=Qe)},setOp:function(pe,s0,Qe){(tt!==pe||Nt!==s0||ie!==Qe)&&(i.stencilOp(pe,s0,Qe),tt=pe,Nt=s0,ie=Qe)},setLocked:function(pe){B=pe},setClear:function(pe){_e!==pe&&(i.clearStencil(pe),_e=pe)},reset:function(){B=!1,_t=null,Et=null,Ot=null,gt=null,tt=null,Nt=null,ie=null,_e=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],_=null,M=!1,g=null,f=null,R=null,w=null,v=null,C=null,I=null,L=new se(0,0,0),N=0,b=!1,m=null,D=null,H=null,W=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ut=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec($)[1]),Q=ut>=1):$.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Q=ut>=2);let bt=null,wt={},Lt=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ce=new Ce().fromArray(Lt),de=new Ce().fromArray(ne);function re(B,_t,Et,Ot){let gt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(B,tt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Et;Nt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(_t+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return tt}let nt={};nt[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(bn),j(!1),et(go),st(i.CULL_FACE),ct(G0);function st(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function At(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Xt(B,_t){return u[B]!==_t?(i.bindFramebuffer(B,_t),u[B]=_t,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ht(B,_t){let Et=d,Ot=!1;if(B){Et=p.get(_t),Et===void 0&&(Et=[],p.set(_t,Et));let gt=B.textures;if(Et.length!==gt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Nt=gt.length;tt<Nt;tt++)Et[tt]=i.COLOR_ATTACHMENT0+tt;Et.length=gt.length,Ot=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Ot=!0);Ot&&i.drawBuffers(Et)}function he(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let ge={[tn]:i.FUNC_ADD,[Ll]:i.FUNC_SUBTRACT,[Ul]:i.FUNC_REVERSE_SUBTRACT};ge[Nl]=i.MIN,ge[Fl]=i.MAX;let P={[Ol]:i.ZERO,[Bl]:i.ONE,[zl]:i.SRC_COLOR,[er]:i.SRC_ALPHA,[Xl]:i.SRC_ALPHA_SATURATE,[Gl]:i.DST_COLOR,[Hl]:i.DST_ALPHA,[kl]:i.ONE_MINUS_SRC_COLOR,[nr]:i.ONE_MINUS_SRC_ALPHA,[Wl]:i.ONE_MINUS_DST_COLOR,[Vl]:i.ONE_MINUS_DST_ALPHA,[ql]:i.CONSTANT_COLOR,[Yl]:i.ONE_MINUS_CONSTANT_COLOR,[Zl]:i.CONSTANT_ALPHA,[Jl]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(B,_t,Et,Ot,gt,tt,Nt,ie,_e,pe){if(B===G0){M===!0&&(At(i.BLEND),M=!1);return}if(M===!1&&(st(i.BLEND),M=!0),B!==Dl){if(B!==g||pe!==b){if((f!==tn||v!==tn)&&(i.blendEquation(i.FUNC_ADD),f=tn,v=tn),pe)switch(B){case Sn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFunc(i.ONE,i.ONE);break;case _o:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _o:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}R=null,w=null,C=null,I=null,L.set(0,0,0),N=0,g=B,b=pe}return}gt=gt||_t,tt=tt||Et,Nt=Nt||Ot,(_t!==f||gt!==v)&&(i.blendEquationSeparate(ge[_t],ge[gt]),f=_t,v=gt),(Et!==R||Ot!==w||tt!==C||Nt!==I)&&(i.blendFuncSeparate(P[Et],P[Ot],P[tt],P[Nt]),R=Et,w=Ot,C=tt,I=Nt),(ie.equals(L)===!1||_e!==N)&&(i.blendColor(ie.r,ie.g,ie.b,_e),L.copy(ie),N=_e),g=B,b=!1}function at(B,_t){B.side===Ke?At(i.CULL_FACE):st(i.CULL_FACE);let Et=B.side===Ze;_t&&(Et=!Et),j(Et),B.blending===Sn&&B.transparent===!1?ct(G0):ct(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ot=B.stencilWrite;o.setTest(Ot),Ot&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),pt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(B){m!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),m=B)}function et(B){B!==Cl?(st(i.CULL_FACE),B!==D&&(B===go?i.cullFace(i.BACK):B===Il?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=B}function Mt(B){B!==H&&(Q&&i.lineWidth(B),H=B)}function pt(B,_t,Et){B?(st(i.POLYGON_OFFSET_FILL),(W!==_t||q!==Et)&&(i.polygonOffset(_t,Et),W=_t,q=Et)):At(i.POLYGON_OFFSET_FILL)}function St(B){B?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Kt(B){B===void 0&&(B=i.TEXTURE0+Z-1),bt!==B&&(i.activeTexture(B),bt=B)}function Qt(B,_t,Et){Et===void 0&&(bt===null?Et=i.TEXTURE0+Z-1:Et=bt);let Ot=wt[Et];Ot===void 0&&(Ot={type:void 0,texture:void 0},wt[Et]=Ot),(Ot.type!==B||Ot.texture!==_t)&&(bt!==Et&&(i.activeTexture(Et),bt=Et),i.bindTexture(B,_t||nt[B]),Ot.type=B,Ot.texture=_t)}function A(){let B=wt[bt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(B){ce.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ce.copy(B))}function Zt(B){de.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),de.copy(B))}function Wt(B,_t){let Et=c.get(_t);Et===void 0&&(Et=new WeakMap,c.set(_t,Et));let Ot=Et.get(B);Ot===void 0&&(Ot=i.getUniformBlockIndex(_t,B.name),Et.set(B,Ot))}function Rt(B,_t){let Ot=c.get(_t).get(B);l.get(_t)!==Ot&&(i.uniformBlockBinding(_t,Ot,B.__bindingPointIndex),l.set(_t,Ot))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},bt=null,wt={},u={},p=new WeakMap,d=[],_=null,M=!1,g=null,f=null,R=null,w=null,v=null,C=null,I=null,L=new se(0,0,0),N=0,b=!1,m=null,D=null,H=null,W=null,q=null,ce.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:At,bindFramebuffer:Xt,drawBuffers:Ht,useProgram:he,setBlending:ct,setMaterial:at,setFlipSided:j,setCullFace:et,setLineWidth:Mt,setPolygonOffset:pt,setScissorTest:St,activeTexture:Kt,bindTexture:Qt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:zt,texImage3D:mt,updateUBOMapping:Wt,uniformBlockBinding:Rt,texStorage2D:xt,texStorage3D:Bt,texSubImage2D:J,texSubImage3D:lt,compressedTexSubImage2D:K,compressedTexSubImage3D:Vt,scissor:Tt,viewport:Zt,reset:ae}}function Wf(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return d?new OffscreenCanvas(A,x):Wi("canvas")}function M(A,x,k){let J=1,lt=Qt(A);if((lt.width>k||lt.height>k)&&(J=k/Math.max(lt.width,lt.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(J*lt.width),Vt=Math.floor(J*lt.height);u===void 0&&(u=_(K,Vt));let xt=x?_(K,Vt):u;return xt.width=K,xt.height=Vt,xt.getContext("2d").drawImage(A,0,0,K,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+K+"x"+Vt+")."),xt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),A;return A}function g(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,x,k,J,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=x;if(x===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),x===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let Vt=lt?Vi:fe.getTransfer(J);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=Vt===ye?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(A,x){let k;return A?x===null||x===dn||x===mi?k=i.DEPTH24_STENCIL8:x===x0?k=i.DEPTH32F_STENCIL8:x===fi&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===dn||x===mi?k=i.DEPTH_COMPONENT24:x===x0?k=i.DEPTH_COMPONENT32F:x===fi&&(k=i.DEPTH_COMPONENT16),k}function C(A,x){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==p0?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function I(A){let x=A.target;x.removeEventListener("dispose",I),N(x),x.isVideoTexture&&h.delete(x)}function L(A){let x=A.target;x.removeEventListener("dispose",L),m(x)}function N(A){let x=n.get(A);if(x.__webglInit===void 0)return;let k=A.source,J=p.get(k);if(J){let lt=J[x.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(A),Object.keys(J).length===0&&p.delete(k)}n.remove(A)}function b(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let k=A.source,J=p.get(k);delete J[x.__cacheKey],a.memory.textures--}function m(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let lt=0;lt<x.__webglFramebuffer[J].length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[J][lt]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=A.textures;for(let J=0,lt=k.length;J<lt;J++){let K=n.get(k[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(k[J])}n.remove(A)}let D=0;function H(){D=0}function W(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function q(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){let k=n.get(A);if(A.isVideoTexture&&St(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function Q(A,x){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){nt(k,A,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function ut(A,x){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){nt(k,A,x);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function $(A,x){let k=n.get(A);if(A.version>0&&k.__version!==A.version){st(k,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let bt={[ir]:i.REPEAT,[j0]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},wt={[ke]:i.NEAREST,[sc]:i.NEAREST_MIPMAP_NEAREST,[vs]:i.NEAREST_MIPMAP_LINEAR,[p0]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},Lt={[lc]:i.NEVER,[pc]:i.ALWAYS,[cc]:i.LESS,[Co]:i.LEQUAL,[hc]:i.EQUAL,[fc]:i.GEQUAL,[uc]:i.GREATER,[dc]:i.NOTEQUAL};function ne(A,x){if(x.type===x0&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===p0||x.magFilter===Vr||x.magFilter===vs||x.magFilter===un||x.minFilter===p0||x.minFilter===Vr||x.minFilter===vs||x.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,bt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,bt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,bt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,wt[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,wt[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==vs&&x.minFilter!==un||x.type===x0&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ce(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",I));let J=x.source,lt=p.get(J);lt===void 0&&(lt={},p.set(J,lt));let K=q(x);if(K!==A.__cacheKey){lt[K]===void 0&&(lt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),lt[K].usedTimes++;let Vt=lt[A.__cacheKey];Vt!==void 0&&(lt[A.__cacheKey].usedTimes--,Vt.usedTimes===0&&b(x)),A.__cacheKey=K,A.__webglTexture=lt[K].texture}return k}function de(A,x,k){return Math.floor(Math.floor(A/k)/x)}function re(A,x,k,J){let K=A.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,J,x.data);else{K.sort((mt,Tt)=>mt.start-Tt.start);let Vt=0;for(let mt=1;mt<K.length;mt++){let Tt=K[Vt],Zt=K[mt],Wt=Tt.start+Tt.count,Rt=de(Zt.start,x.width,4),ae=de(Tt.start,x.width,4);Zt.start<=Wt+1&&Rt===ae&&de(Zt.start+Zt.count-1,x.width,4)===Rt?Tt.count=Math.max(Tt.count,Zt.start+Zt.count-Tt.start):(++Vt,K[Vt]=Zt)}K.length=Vt+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Bt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let mt=0,Tt=K.length;mt<Tt;mt++){let Zt=K[mt],Wt=Math.floor(Zt.start/4),Rt=Math.ceil(Zt.count/4),ae=Wt%x.width,B=Math.floor(Wt/x.width),_t=Rt,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,ae,B,_t,Et,k,J,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function nt(A,x,k){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);let lt=ce(A,x),K=x.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+k);let Vt=n.get(K);if(K.version!==Vt.__version||lt===!0){e.activeTexture(i.TEXTURE0+k);let xt=fe.getPrimaries(fe.workingColorSpace),Bt=x.colorSpace===X0?null:fe.getPrimaries(x.colorSpace),zt=x.colorSpace===X0||xt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let mt=M(x.image,!1,s.maxTextureSize);mt=Kt(x,mt);let Tt=r.convert(x.format,x.colorSpace),Zt=r.convert(x.type),Wt=w(x.internalFormat,Tt,Zt,x.colorSpace,x.isVideoTexture);ne(J,x);let Rt,ae=x.mipmaps,B=x.isVideoTexture!==!0,_t=Vt.__version===void 0||lt===!0,Et=K.dataReady,Ot=C(x,mt);if(x.isDepthTexture)Wt=v(x.format===gi,x.type),_t&&(B?e.texStorage2D(i.TEXTURE_2D,1,Wt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,mt.width,mt.height,0,Tt,Zt,null));else if(x.isDataTexture)if(ae.length>0){B&&_t&&e.texStorage2D(i.TEXTURE_2D,Ot,Wt,ae[0].width,ae[0].height);for(let gt=0,tt=ae.length;gt<tt;gt++)Rt=ae[gt],B?Et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Rt.width,Rt.height,Tt,Zt,Rt.data):e.texImage2D(i.TEXTURE_2D,gt,Wt,Rt.width,Rt.height,0,Tt,Zt,Rt.data);x.generateMipmaps=!1}else B?(_t&&e.texStorage2D(i.TEXTURE_2D,Ot,Wt,mt.width,mt.height),Et&&re(x,mt,Tt,Zt)):e.texImage2D(i.TEXTURE_2D,0,Wt,mt.width,mt.height,0,Tt,Zt,mt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){B&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Wt,ae[0].width,ae[0].height,mt.depth);for(let gt=0,tt=ae.length;gt<tt;gt++)if(Rt=ae[gt],x.format!==a0)if(Tt!==null)if(B){if(Et)if(x.layerUpdates.size>0){let Nt=Oo(Rt.width,Rt.height,x.format,x.type);for(let ie of x.layerUpdates){let _e=Rt.data.subarray(ie*Nt/Rt.data.BYTES_PER_ELEMENT,(ie+1)*Nt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,ie,Rt.width,Rt.height,1,Tt,_e)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Rt.width,Rt.height,mt.depth,Tt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Wt,Rt.width,Rt.height,mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Rt.width,Rt.height,mt.depth,Tt,Zt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Wt,Rt.width,Rt.height,mt.depth,0,Tt,Zt,Rt.data)}else{B&&_t&&e.texStorage2D(i.TEXTURE_2D,Ot,Wt,ae[0].width,ae[0].height);for(let gt=0,tt=ae.length;gt<tt;gt++)Rt=ae[gt],x.format!==a0?Tt!==null?B?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Rt.width,Rt.height,Tt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Wt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?Et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Rt.width,Rt.height,Tt,Zt,Rt.data):e.texImage2D(i.TEXTURE_2D,gt,Wt,Rt.width,Rt.height,0,Tt,Zt,Rt.data)}else if(x.isDataArrayTexture)if(B){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,Wt,mt.width,mt.height,mt.depth),Et)if(x.layerUpdates.size>0){let gt=Oo(mt.width,mt.height,x.format,x.type);for(let tt of x.layerUpdates){let Nt=mt.data.subarray(tt*gt/mt.data.BYTES_PER_ELEMENT,(tt+1)*gt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,mt.width,mt.height,1,Tt,Zt,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Zt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,mt.width,mt.height,mt.depth,0,Tt,Zt,mt.data);else if(x.isData3DTexture)B?(_t&&e.texStorage3D(i.TEXTURE_3D,Ot,Wt,mt.width,mt.height,mt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Zt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,mt.width,mt.height,mt.depth,0,Tt,Zt,mt.data);else if(x.isFramebufferTexture){if(_t)if(B)e.texStorage2D(i.TEXTURE_2D,Ot,Wt,mt.width,mt.height);else{let gt=mt.width,tt=mt.height;for(let Nt=0;Nt<Ot;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Wt,gt,tt,0,Tt,Zt,null),gt>>=1,tt>>=1}}else if(ae.length>0){if(B&&_t){let gt=Qt(ae[0]);e.texStorage2D(i.TEXTURE_2D,Ot,Wt,gt.width,gt.height)}for(let gt=0,tt=ae.length;gt<tt;gt++)Rt=ae[gt],B?Et&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Tt,Zt,Rt):e.texImage2D(i.TEXTURE_2D,gt,Wt,Tt,Zt,Rt);x.generateMipmaps=!1}else if(B){if(_t){let gt=Qt(mt);e.texStorage2D(i.TEXTURE_2D,Ot,Wt,gt.width,gt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Zt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Tt,Zt,mt);g(x)&&f(J),Vt.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function st(A,x,k){if(x.image.length!==6)return;let J=ce(A,x),lt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let K=n.get(lt);if(lt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let Vt=fe.getPrimaries(fe.workingColorSpace),xt=x.colorSpace===X0?null:fe.getPrimaries(x.colorSpace),Bt=x.colorSpace===X0||Vt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let zt=x.isCompressedTexture||x.image[0].isCompressedTexture,mt=x.image[0]&&x.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!zt&&!mt?Tt[tt]=M(x.image[tt],!0,s.maxCubemapSize):Tt[tt]=mt?x.image[tt].image:x.image[tt],Tt[tt]=Kt(x,Tt[tt]);let Zt=Tt[0],Wt=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),ae=w(x.internalFormat,Wt,Rt,x.colorSpace),B=x.isVideoTexture!==!0,_t=K.__version===void 0||J===!0,Et=lt.dataReady,Ot=C(x,Zt);ne(i.TEXTURE_CUBE_MAP,x);let gt;if(zt){B&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ae,Zt.width,Zt.height);for(let tt=0;tt<6;tt++){gt=Tt[tt].mipmaps;for(let Nt=0;Nt<gt.length;Nt++){let ie=gt[Nt];x.format!==a0?Wt!==null?B?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt,0,0,ie.width,ie.height,Wt,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt,ae,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt,0,0,ie.width,ie.height,Wt,Rt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt,ae,ie.width,ie.height,0,Wt,Rt,ie.data)}}}else{if(gt=x.mipmaps,B&&_t){gt.length>0&&Ot++;let tt=Qt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ae,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(mt){B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,Wt,Rt,Tt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ae,Tt[tt].width,Tt[tt].height,0,Wt,Rt,Tt[tt].data);for(let Nt=0;Nt<gt.length;Nt++){let _e=gt[Nt].image[tt].image;B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt+1,0,0,_e.width,_e.height,Wt,Rt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt+1,ae,_e.width,_e.height,0,Wt,Rt,_e.data)}}else{B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Wt,Rt,Tt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ae,Wt,Rt,Tt[tt]);for(let Nt=0;Nt<gt.length;Nt++){let ie=gt[Nt];B?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt+1,0,0,Wt,Rt,ie.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Nt+1,ae,Wt,Rt,ie.image[tt])}}}g(x)&&f(i.TEXTURE_CUBE_MAP),K.__version=lt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function At(A,x,k,J,lt,K){let Vt=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Bt=w(k.internalFormat,Vt,xt,k.colorSpace),zt=n.get(x),mt=n.get(k);if(mt.__renderTarget=x,!zt.__hasExternalTextures){let Tt=Math.max(1,x.width>>K),Zt=Math.max(1,x.height>>K);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,K,Bt,Tt,Zt,x.depth,0,Vt,xt,null):e.texImage2D(lt,K,Bt,Tt,Zt,0,Vt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,lt,mt.__webglTexture,0,Mt(x)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,lt,mt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(A,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let J=x.depthTexture,lt=J&&J.isDepthTexture?J.type:null,K=v(x.stencilBuffer,lt),Vt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Mt(x);pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,K,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,A)}else{let J=x.textures;for(let lt=0;lt<J.length;lt++){let K=J[lt],Vt=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),Bt=w(K.internalFormat,Vt,xt,K.colorSpace),zt=Mt(x);k&&pt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Bt,x.width,x.height):pt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let lt=J.__webglTexture,K=Mt(x);if(x.depthTexture.format===si)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(x.depthTexture.format===gi)pt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function he(A){let x=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){let lt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",lt)};J.addEventListener("dispose",lt),x.__depthDisposeCallback=lt}x.__boundDepthTexture=J}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let J=A.texture.mipmaps;J&&J.length>0?Ht(x.__webglFramebuffer[0],A):Ht(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),Xt(x.__webglDepthbuffer[J],A,!1);else{let lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,K)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Xt(x.__webglDepthbuffer,A,!1);else{let lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,x,k){let J=n.get(A);x!==void 0&&At(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&he(A)}function P(A){let x=A.texture,k=n.get(A),J=n.get(x);A.addEventListener("dispose",L);let lt=A.textures,K=A.isWebGLCubeRenderTarget===!0,Vt=lt.length>1;if(Vt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,a.memory.textures++),K){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Bt=0;Bt<x.mipmaps.length;Bt++)k.__webglFramebuffer[xt][Bt]=i.createFramebuffer()}else k.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<x.mipmaps.length;xt++)k.__webglFramebuffer[xt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let xt=0,Bt=lt.length;xt<Bt;xt++){let zt=n.get(lt[xt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<lt.length;xt++){let Bt=lt[xt];k.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);let zt=r.convert(Bt.format,Bt.colorSpace),mt=r.convert(Bt.type),Tt=w(Bt.internalFormat,zt,mt,Bt.colorSpace,A.isXRRenderTarget===!0),Zt=Mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,Tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ne(i.TEXTURE_CUBE_MAP,x);for(let xt=0;xt<6;xt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Bt=0;Bt<x.mipmaps.length;Bt++)At(k.__webglFramebuffer[xt][Bt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt);else At(k.__webglFramebuffer[xt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let xt=0,Bt=lt.length;xt<Bt;xt++){let zt=lt[xt],mt=n.get(zt),Tt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Tt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,mt.__webglTexture),ne(Tt,zt),At(k.__webglFramebuffer,A,zt,i.COLOR_ATTACHMENT0+xt,Tt,0),g(zt)&&f(Tt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,J.__webglTexture),ne(xt,x),x.mipmaps&&x.mipmaps.length>0)for(let Bt=0;Bt<x.mipmaps.length;Bt++)At(k.__webglFramebuffer[Bt],A,x,i.COLOR_ATTACHMENT0,xt,Bt);else At(k.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,xt,0);g(x)&&f(xt),e.unbindTexture()}A.depthBuffer&&he(A)}function ct(A){let x=A.textures;for(let k=0,J=x.length;k<J;k++){let lt=x[k];if(g(lt)){let K=R(A),Vt=n.get(lt).__webglTexture;e.bindTexture(K,Vt),f(K),e.unbindTexture()}}}let at=[],j=[];function et(A){if(A.samples>0){if(pt(A)===!1){let x=A.textures,k=A.width,J=A.height,lt=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(A),xt=x.length>1;if(xt)for(let zt=0;zt<x.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);let Bt=A.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let zt=0;zt<x.length;zt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[zt]);let mt=n.get(x[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,k,J,0,0,k,J,lt,i.NEAREST),l===!0&&(at.length=0,j.length=0,at.push(i.COLOR_ATTACHMENT0+zt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(at.push(K),j.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let zt=0;zt<x.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[zt]);let mt=n.get(x[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Mt(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function St(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Kt(A,x){let k=A.colorSpace,J=A.format,lt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==En&&k!==X0&&(fe.getTransfer(k)===ye?(J!==a0||lt!==_0)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function Qt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=ut,this.setTextureCube=$,this.rebindTextures=ge,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=At,this.useMultisampledRTT=pt}function Xf(i,t){function e(n,s=X0){let r,a=fe.getTransfer(s);if(n===_0)return i.UNSIGNED_BYTE;if(n===Wr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mo)return i.BYTE;if(n===So)return i.SHORT;if(n===fi)return i.UNSIGNED_SHORT;if(n===Gr)return i.INT;if(n===dn)return i.UNSIGNED_INT;if(n===x0)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===wo)return i.RGB;if(n===a0)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===qr)return i.RED;if(n===Yr)return i.RED_INTEGER;if(n===Ao)return i.RG;if(n===Zr)return i.RG_INTEGER;if(n===Jr)return i.RGBA_INTEGER;if(n===ys||n===Ms||n===Ss||n===bs)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$r||n===Kr||n===Qr||n===jr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===ea)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===na)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===xa||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===Ma||n===Sa||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yf=`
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

}`,$o=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new es(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new g0({vertexShader:qf,fragmentShader:Yf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new V0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ko=class extends B0{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,_=null,M=typeof XRWebGLBinding<"u",g=new $o,f={},R=e.getContextAttributes(),w=null,v=null,C=[],I=[],L=new vt,N=null,b=new ze;b.viewport=new Ce;let m=new ze;m.viewport=new Ce;let D=[b,m],H=new Dr,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let st=C[nt];return st===void 0&&(st=new li,C[nt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(nt){let st=C[nt];return st===void 0&&(st=new li,C[nt]=st),st.getGripSpace()},this.getHand=function(nt){let st=C[nt];return st===void 0&&(st=new li,C[nt]=st),st.getHandSpace()};function Z(nt){let st=I.indexOf(nt.inputSource);if(st===-1)return;let At=C[st];At!==void 0&&(At.update(nt.inputSource,nt.frame,c||a),At.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ut);for(let nt=0;nt<C.length;nt++){let st=I[nt];st!==null&&(I[nt]=null,C[nt].disconnect(st))}W=null,q=null,g.reset();for(let nt in f)delete f[nt];t.setRenderTarget(w),d=null,p=null,u=null,s=null,v=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ut),R.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(L),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Xt=null,Ht=null;R.depth&&(Ht=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=R.stencil?gi:si,Xt=R.stencil?mi:dn);let he={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(he),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new S0(p.textureWidth,p.textureHeight,{format:a0,type:_0,depthTexture:new ts(p.textureWidth,p.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let At={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new S0(d.framebufferWidth,d.framebufferHeight,{format:a0,type:_0,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(nt){for(let st=0;st<nt.removed.length;st++){let At=nt.removed[st],Xt=I.indexOf(At);Xt>=0&&(I[Xt]=null,C[Xt].disconnect(At))}for(let st=0;st<nt.added.length;st++){let At=nt.added[st],Xt=I.indexOf(At);if(Xt===-1){for(let he=0;he<C.length;he++)if(he>=I.length){I.push(At),Xt=he;break}else if(I[he]===null){I[he]=At,Xt=he;break}if(Xt===-1)break}let Ht=C[Xt];Ht&&Ht.connect(At)}}let $=new F,bt=new F;function wt(nt,st,At){$.setFromMatrixPosition(st.matrixWorld),bt.setFromMatrixPosition(At.matrixWorld);let Xt=$.distanceTo(bt),Ht=st.projectionMatrix.elements,he=At.projectionMatrix.elements,ge=Ht[14]/(Ht[10]-1),P=Ht[14]/(Ht[10]+1),ct=(Ht[9]+1)/Ht[5],at=(Ht[9]-1)/Ht[5],j=(Ht[8]-1)/Ht[0],et=(he[8]+1)/he[0],Mt=ge*j,pt=ge*et,St=Xt/(-j+et),Kt=St*-j;if(st.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Kt),nt.translateZ(St),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ht[10]===-1)nt.projectionMatrix.copy(st.projectionMatrix),nt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Qt=ge+St,A=P+St,x=Mt-Kt,k=pt+(Xt-Kt),J=ct*P/A*Qt,lt=at*P/A*Qt;nt.projectionMatrix.makePerspective(x,k,J,lt,Qt,A),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Lt(nt,st){st===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(st.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let st=nt.near,At=nt.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(At=g.depthFar)),H.near=m.near=b.near=st,H.far=m.far=b.far=At,(W!==H.near||q!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),W=H.near,q=H.far),H.layers.mask=nt.layers.mask|6,b.layers.mask=H.layers.mask&3,m.layers.mask=H.layers.mask&5;let Xt=nt.parent,Ht=H.cameras;Lt(H,Xt);for(let he=0;he<Ht.length;he++)Lt(Ht[he],Xt);Ht.length===2?wt(H,b,m):H.projectionMatrix.copy(b.projectionMatrix),ne(nt,H,Xt)};function ne(nt,st,At){At===null?nt.matrix.copy(st.matrixWorld):(nt.matrix.copy(At.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(st.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(st.projectionMatrix),nt.projectionMatrixInverse.copy(st.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=ri*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(nt){return f[nt]};let ce=null;function de(nt,st){if(h=st.getViewerPose(c||a),_=st,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Xt=!1;At.length!==H.cameras.length&&(H.cameras.length=0,Xt=!0);for(let P=0;P<At.length;P++){let ct=At[P],at=null;if(d!==null)at=d.getViewport(ct);else{let et=u.getViewSubImage(p,ct);at=et.viewport,P===0&&(t.setRenderTargetTextures(v,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(v))}let j=D[P];j===void 0&&(j=new ze,j.layers.enable(P),j.viewport=new Ce,D[P]=j),j.matrix.fromArray(ct.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ct.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(at.x,at.y,at.width,at.height),P===0&&(H.matrix.copy(j.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Xt===!0&&H.cameras.push(j)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let P=u.getDepthInformation(At[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Ht&&Ht.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<At.length;P++){let ct=At[P].camera;if(ct){let at=f[ct];at||(at=new es,f[ct]=at);let j=u.getCameraImage(ct);at.sourceTexture=j}}}}for(let At=0;At<C.length;At++){let Xt=I[At],Ht=C[At];Xt!==null&&Ht!==void 0&&Ht.update(Xt,st,c||a)}ce&&ce(nt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let re=new Zc;re.setAnimationLoop(de),this.setAnimationLoop=function(nt){ce=nt},this.dispose=function(){}}},On=new m0,Zf=new Me;function Jf(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Lo(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,R,w,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),M(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,R,w):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ze&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ze&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let R=t.get(f),w=R.envMap,v=R.envMapRotation;w&&(g.envMap.value=w,On.copy(v),On.x*=-1,On.y*=-1,On.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),g.envMapRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(On)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,R,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*R,g.scale.value=w*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,R){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){let R=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $f(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,w){let v=w.program;n.uniformBlockBinding(R,v)}function c(R,w){let v=s[R.id];v===void 0&&(_(R),v=h(R),s[R.id]=v,R.addEventListener("dispose",g));let C=w.program;n.updateUBOMapping(R,C);let I=t.render.frame;r[R.id]!==I&&(p(R),r[R.id]=I)}function h(R){let w=u();R.__bindingPointIndex=w;let v=i.createBuffer(),C=R.__size,I=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function u(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let w=s[R.id],v=R.uniforms,C=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,L=v.length;I<L;I++){let N=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,m=N.length;b<m;b++){let D=N[b];if(d(D,I,b,C)===!0){let H=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],q=0;for(let Z=0;Z<W.length;Z++){let Q=W[Z],ut=M(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,H+q,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,q),q+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,w,v,C){let I=R.value,L=w+"_"+v;if(C[L]===void 0)return typeof I=="number"||typeof I=="boolean"?C[L]=I:C[L]=I.clone(),!0;{let N=C[L];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return C[L]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function _(R){let w=R.uniforms,v=0,C=16;for(let L=0,N=w.length;L<N;L++){let b=Array.isArray(w[L])?w[L]:[w[L]];for(let m=0,D=b.length;m<D;m++){let H=b[m],W=Array.isArray(H.value)?H.value:[H.value];for(let q=0,Z=W.length;q<Z;q++){let Q=W[q],ut=M(Q),$=v%C,bt=$%ut.boundary,wt=$+bt;v+=bt,wt!==0&&C-wt<ut.storage&&(v+=C-wt),H.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=ut.storage}}}let I=v%C;return I>0&&(v+=C-I),R.__size=v,R.__cache={},this}function M(R){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function g(R){let w=R.target;w.removeEventListener("dispose",g);let v=a.indexOf(w.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Ts=class{constructor(t={}){let{canvas:e=mc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=new Uint32Array(4),M=new Int32Array(4),g=null,f=null,R=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=W0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=Ue;let I=0,L=0,N=null,b=-1,m=null,D=new Ce,H=new Ce,W=null,q=new se(0),Z=0,Q=e.width,ut=e.height,$=1,bt=null,wt=null,Lt=new Ce(0,0,Q,ut),ne=new Ce(0,0,Q,ut),ce=!1,de=new ci,re=!1,nt=!1,st=new Me,At=new F,Xt=new Ce,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return N===null?$:1}let P=n;function ct(y,z){return e.getContext(y,z)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){let z="webgl2";if(P=ct(z,y),P===null)throw ct(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let at,j,et,Mt,pt,St,Kt,Qt,A,x,k,J,lt,K,Vt,xt,Bt,zt,mt,Tt,Zt,Wt,Rt,ae;function B(){at=new fd(P),at.init(),Wt=new Xf(P,at),j=new ad(P,at,t,Wt),et=new Gf(P,at),j.reversedDepthBuffer&&p&&et.buffers.depth.setReversed(!0),Mt=new gd(P),pt=new If,St=new Wf(P,at,et,pt,j,Wt,Mt),Kt=new ld(v),Qt=new dd(v),A=new S1(P),Rt=new sd(P,A),x=new pd(P,A,Mt,Rt),k=new xd(P,x,A,Mt),mt=new _d(P,j,St),xt=new od(pt),J=new Cf(v,Kt,Qt,at,j,Rt,xt),lt=new Jf(v,pt),K=new Df,Vt=new Bf(at),zt=new id(v,Kt,Qt,et,k,d,l),Bt=new Hf(v,k,j),ae=new $f(P,Mt,j,et),Tt=new rd(P,at,Mt),Zt=new md(P,at,Mt),Mt.programs=J.programs,v.capabilities=j,v.extensions=at,v.properties=pt,v.renderLists=K,v.shadowMap=Bt,v.state=et,v.info=Mt}B();let _t=new Ko(v,P);this.xr=_t,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=at.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=at.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(y){y!==void 0&&($=y,this.setSize(Q,ut,!1))},this.getSize=function(y){return y.set(Q,ut)},this.setSize=function(y,z,G=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=y,ut=z,e.width=Math.floor(y*$),e.height=Math.floor(z*$),G===!0&&(e.style.width=y+"px",e.style.height=z+"px"),this.setViewport(0,0,y,z)},this.getDrawingBufferSize=function(y){return y.set(Q*$,ut*$).floor()},this.setDrawingBufferSize=function(y,z,G){Q=y,ut=z,$=G,e.width=Math.floor(y*G),e.height=Math.floor(z*G),this.setViewport(0,0,y,z)},this.getCurrentViewport=function(y){return y.copy(D)},this.getViewport=function(y){return y.copy(Lt)},this.setViewport=function(y,z,G,X){y.isVector4?Lt.set(y.x,y.y,y.z,y.w):Lt.set(y,z,G,X),et.viewport(D.copy(Lt).multiplyScalar($).round())},this.getScissor=function(y){return y.copy(ne)},this.setScissor=function(y,z,G,X){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,z,G,X),et.scissor(H.copy(ne).multiplyScalar($).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(y){et.setScissorTest(ce=y)},this.setOpaqueSort=function(y){bt=y},this.setTransparentSort=function(y){wt=y},this.getClearColor=function(y){return y.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(y=!0,z=!0,G=!0){let X=0;if(y){let O=!1;if(N!==null){let ft=N.texture.format;O=ft===Jr||ft===Zr||ft===Yr}if(O){let ft=N.texture.type,Ct=ft===_0||ft===dn||ft===fi||ft===mi||ft===Wr||ft===Xr,kt=zt.getClearColor(),Ft=zt.getClearAlpha(),Jt=kt.r,$t=kt.g,Yt=kt.b;Ct?(_[0]=Jt,_[1]=$t,_[2]=Yt,_[3]=Ft,P.clearBufferuiv(P.COLOR,0,_)):(M[0]=Jt,M[1]=$t,M[2]=Yt,M[3]=Ft,P.clearBufferiv(P.COLOR,0,M))}else X|=P.COLOR_BUFFER_BIT}z&&(X|=P.DEPTH_BUFFER_BIT),G&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),zt.dispose(),K.dispose(),Vt.dispose(),pt.dispose(),Kt.dispose(),Qt.dispose(),k.dispose(),Rt.dispose(),ae.dispose(),J.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Qe),_t.removeEventListener("sessionend",Si),v0.stop()};function Et(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let y=Mt.autoReset,z=Bt.enabled,G=Bt.autoUpdate,X=Bt.needsUpdate,O=Bt.type;B(),Mt.autoReset=y,Bt.enabled=z,Bt.autoUpdate=G,Bt.needsUpdate=X,Bt.type=O}function gt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function tt(y){let z=y.target;z.removeEventListener("dispose",tt),Nt(z)}function Nt(y){ie(y),pt.remove(y)}function ie(y){let z=pt.get(y).programs;z!==void 0&&(z.forEach(function(G){J.releaseProgram(G)}),y.isShaderMaterial&&J.releaseShaderCache(y))}this.renderBufferDirect=function(y,z,G,X,O,ft){z===null&&(z=Ht);let Ct=O.isMesh&&O.matrixWorld.determinant()<0,kt=As(y,z,G,X,O);et.setMaterial(X,Ct);let Ft=G.index,Jt=1;if(X.wireframe===!0){if(Ft=x.getWireframeAttribute(G),Ft===void 0)return;Jt=2}let $t=G.drawRange,Yt=G.attributes.position,jt=$t.start*Jt,me=($t.start+$t.count)*Jt;ft!==null&&(jt=Math.max(jt,ft.start*Jt),me=Math.min(me,(ft.start+ft.count)*Jt)),Ft!==null?(jt=Math.max(jt,0),me=Math.min(me,Ft.count)):Yt!=null&&(jt=Math.max(jt,0),me=Math.min(me,Yt.count));let Te=me-jt;if(Te<0||Te===1/0)return;Rt.setup(O,X,kt,G,Ft);let Se,E=Tt;if(Ft!==null&&(Se=A.get(Ft),E=Zt,E.setIndex(Se)),O.isMesh)X.wireframe===!0?(et.setLineWidth(X.wireframeLinewidth*ge()),E.setMode(P.LINES)):E.setMode(P.TRIANGLES);else if(O.isLine){let S=X.linewidth;S===void 0&&(S=1),et.setLineWidth(S*ge()),O.isLineSegments?E.setMode(P.LINES):O.isLineLoop?E.setMode(P.LINE_LOOP):E.setMode(P.LINE_STRIP)}else O.isPoints?E.setMode(P.POINTS):O.isSprite&&E.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ai("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),E.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))E.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let S=O._multiDrawStarts,U=O._multiDrawCounts,Y=O._multiDrawCount,V=Ft?A.get(Ft).bytesPerElement:1,ht=pt.get(X).currentProgram.getUniforms();for(let rt=0;rt<Y;rt++)ht.setValue(P,"_gl_DrawID",rt),E.render(S[rt]/V,U[rt])}else if(O.isInstancedMesh)E.renderInstances(jt,Te,O.count);else if(G.isInstancedBufferGeometry){let S=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,U=Math.min(G.instanceCount,S);E.renderInstances(jt,Te,U)}else E.render(jt,Te)};function _e(y,z,G){y.transparent===!0&&y.side===Ke&&y.forceSinglePass===!1?(y.side=Ze,y.needsUpdate=!0,A0(y,z,G),y.side=O0,y.needsUpdate=!0,A0(y,z,G),y.side=Ke):A0(y,z,G)}this.compile=function(y,z,G=null){G===null&&(G=y),f=Vt.get(G),f.init(z),w.push(f),G.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),y!==G&&y.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let X=new Set;return y.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ft=O.material;if(ft)if(Array.isArray(ft))for(let Ct=0;Ct<ft.length;Ct++){let kt=ft[Ct];_e(kt,G,O),X.add(kt)}else _e(ft,G,O),X.add(ft)}),f=w.pop(),X},this.compileAsync=function(y,z,G=null){let X=this.compile(y,z,G);return new Promise(O=>{function ft(){if(X.forEach(function(Ct){pt.get(Ct).currentProgram.isReady()&&X.delete(Ct)}),X.size===0){O(y);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let pe=null;function s0(y){pe&&pe(y)}function Qe(){v0.stop()}function Si(){v0.start()}let v0=new Zc;v0.setAnimationLoop(s0),typeof self<"u"&&v0.setContext(self),this.setAnimationLoop=function(y){pe=y,_t.setAnimationLoop(y),y===null?v0.stop():v0.start()},_t.addEventListener("sessionstart",Qe),_t.addEventListener("sessionend",Si),this.render=function(y,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(z),z=_t.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,z,N),f=Vt.get(y,w.length),f.init(z),w.push(f),st.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),de.setFromProjectionMatrix(st,f0,z.reversedDepth),nt=this.localClippingEnabled,re=xt.init(this.clippingPlanes,nt),g=K.get(y,R.length),g.init(),R.push(g),_t.enabled===!0&&_t.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&fn(ft,z,-1/0,v.sortObjects)}fn(y,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(bt,wt),he=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,he&&zt.addToRenderList(g,y),this.info.render.frame++,re===!0&&xt.beginShadows();let G=f.state.shadowsArray;Bt.render(G,y,z),re===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,O=g.transmissive;if(f.setupLights(),z.isArrayCamera){let ft=z.cameras;if(O.length>0)for(let Ct=0,kt=ft.length;Ct<kt;Ct++){let Ft=ft[Ct];Ei(X,O,y,Ft)}he&&zt.render(y);for(let Ct=0,kt=ft.length;Ct<kt;Ct++){let Ft=ft[Ct];bi(g,y,Ft,Ft.viewport)}}else O.length>0&&Ei(X,O,y,z),he&&zt.render(y),bi(g,y,z);N!==null&&L===0&&(St.updateMultisampleRenderTarget(N),St.updateRenderTargetMipmap(N)),y.isScene===!0&&y.onAfterRender(v,y,z),Rt.resetDefaultState(),b=-1,m=null,w.pop(),w.length>0?(f=w[w.length-1],re===!0&&xt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function fn(y,z,G,X){if(y.visible===!1)return;if(y.layers.test(z.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(z);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||de.intersectsSprite(y)){X&&Xt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(st);let Ct=k.update(y),kt=y.material;kt.visible&&g.push(y,Ct,kt,G,Xt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||de.intersectsObject(y))){let Ct=k.update(y),kt=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Xt.copy(y.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Xt.copy(Ct.boundingSphere.center)),Xt.applyMatrix4(y.matrixWorld).applyMatrix4(st)),Array.isArray(kt)){let Ft=Ct.groups;for(let Jt=0,$t=Ft.length;Jt<$t;Jt++){let Yt=Ft[Jt],jt=kt[Yt.materialIndex];jt&&jt.visible&&g.push(y,Ct,jt,G,Xt.z,Yt)}}else kt.visible&&g.push(y,Ct,kt,G,Xt.z,null)}}let ft=y.children;for(let Ct=0,kt=ft.length;Ct<kt;Ct++)fn(ft[Ct],z,G,X)}function bi(y,z,G,X){let O=y.opaque,ft=y.transmissive,Ct=y.transparent;f.setupLightsView(G),re===!0&&xt.setGlobalState(v.clippingPlanes,G),X&&et.viewport(D.copy(X)),O.length>0&&q0(O,z,G),ft.length>0&&q0(ft,z,G),Ct.length>0&&q0(Ct,z,G),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Ei(y,z,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new S0(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?pi:_0,minFilter:un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let ft=f.state.transmissionRenderTarget[X.id],Ct=X.viewport||D;ft.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);let kt=v.getRenderTarget(),Ft=v.getActiveCubeFace(),Jt=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),he&&zt.render(G);let $t=v.toneMapping;v.toneMapping=W0;let Yt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),re===!0&&xt.setGlobalState(v.clippingPlanes,X),q0(y,G,X),St.updateMultisampleRenderTarget(ft),St.updateRenderTargetMipmap(ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let me=0,Te=z.length;me<Te;me++){let Se=z[me],E=Se.object,S=Se.geometry,U=Se.material,Y=Se.group;if(U.side===Ke&&E.layers.test(X.layers)){let V=U.side;U.side=Ze,U.needsUpdate=!0,je(E,G,X,S,U,Y),U.side=V,U.needsUpdate=!0,jt=!0}}jt===!0&&(St.updateMultisampleRenderTarget(ft),St.updateRenderTargetMipmap(ft))}v.setRenderTarget(kt,Ft,Jt),v.setClearColor(q,Z),Yt!==void 0&&(X.viewport=Yt),v.toneMapping=$t}function q0(y,z,G){let X=z.isScene===!0?z.overrideMaterial:null;for(let O=0,ft=y.length;O<ft;O++){let Ct=y[O],kt=Ct.object,Ft=Ct.geometry,Jt=Ct.group,$t=Ct.material;$t.allowOverride===!0&&X!==null&&($t=X),kt.layers.test(G.layers)&&je(kt,z,G,Ft,$t,Jt)}}function je(y,z,G,X,O,ft){y.onBeforeRender(v,z,G,X,O,ft),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),O.onBeforeRender(v,z,G,X,y,ft),O.transparent===!0&&O.side===Ke&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,v.renderBufferDirect(G,z,X,O,y,ft),O.side=O0,O.needsUpdate=!0,v.renderBufferDirect(G,z,X,O,y,ft),O.side=Ke):v.renderBufferDirect(G,z,X,O,y,ft),y.onAfterRender(v,z,G,X,O,ft)}function A0(y,z,G){z.isScene!==!0&&(z=Ht);let X=pt.get(y),O=f.state.lights,ft=f.state.shadowsArray,Ct=O.state.version,kt=J.getParameters(y,O.state,ft,z,G),Ft=J.getProgramCacheKey(kt),Jt=X.programs;X.environment=y.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(y.isMeshStandardMaterial?Qt:Kt).get(y.envMap||X.environment),X.envMapRotation=X.environment!==null&&y.envMap===null?z.environmentRotation:y.envMapRotation,Jt===void 0&&(y.addEventListener("dispose",tt),Jt=new Map,X.programs=Jt);let $t=Jt.get(Ft);if($t!==void 0){if(X.currentProgram===$t&&X.lightsStateVersion===Ct)return pn(y,kt),$t}else kt.uniforms=J.getUniforms(y),y.onBeforeCompile(kt,v),$t=J.acquireProgram(kt,Ft),Jt.set(Ft,$t),X.uniforms=kt.uniforms;let Yt=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Yt.clippingPlanes=xt.uniform),pn(y,kt),X.needsLights=o0(y),X.lightsStateVersion=Ct,X.needsLights&&(Yt.ambientLightColor.value=O.state.ambient,Yt.lightProbe.value=O.state.probe,Yt.directionalLights.value=O.state.directional,Yt.directionalLightShadows.value=O.state.directionalShadow,Yt.spotLights.value=O.state.spot,Yt.spotLightShadows.value=O.state.spotShadow,Yt.rectAreaLights.value=O.state.rectArea,Yt.ltc_1.value=O.state.rectAreaLTC1,Yt.ltc_2.value=O.state.rectAreaLTC2,Yt.pointLights.value=O.state.point,Yt.pointLightShadows.value=O.state.pointShadow,Yt.hemisphereLights.value=O.state.hemi,Yt.directionalShadowMap.value=O.state.directionalShadowMap,Yt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Yt.spotShadowMap.value=O.state.spotShadowMap,Yt.spotLightMatrix.value=O.state.spotLightMatrix,Yt.spotLightMap.value=O.state.spotLightMap,Yt.pointShadowMap.value=O.state.pointShadowMap,Yt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=$t,X.uniformsList=null,$t}function ws(y){if(y.uniformsList===null){let z=y.currentProgram.getUniforms();y.uniformsList=yi.seqWithValue(z.seq,y.uniforms)}return y.uniformsList}function pn(y,z){let G=pt.get(y);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function As(y,z,G,X,O){z.isScene!==!0&&(z=Ht),St.resetTextureUnits();let ft=z.fog,Ct=X.isMeshStandardMaterial?z.environment:null,kt=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:En,Ft=(X.isMeshStandardMaterial?Qt:Kt).get(X.envMap||Ct),Jt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Yt=!!G.morphAttributes.position,jt=!!G.morphAttributes.normal,me=!!G.morphAttributes.color,Te=W0;X.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Te=v.toneMapping);let Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,E=Se!==void 0?Se.length:0,S=pt.get(X),U=f.state.lights;if(re===!0&&(nt===!0||y!==m)){let dt=y===m&&X.id===b;xt.setState(X,y,dt)}let Y=!1;X.version===S.__version?(S.needsLights&&S.lightsStateVersion!==U.state.version||S.outputColorSpace!==kt||O.isBatchedMesh&&S.batching===!1||!O.isBatchedMesh&&S.batching===!0||O.isBatchedMesh&&S.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&S.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&S.instancing===!1||!O.isInstancedMesh&&S.instancing===!0||O.isSkinnedMesh&&S.skinning===!1||!O.isSkinnedMesh&&S.skinning===!0||O.isInstancedMesh&&S.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&S.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&S.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&S.instancingMorph===!1&&O.morphTexture!==null||S.envMap!==Ft||X.fog===!0&&S.fog!==ft||S.numClippingPlanes!==void 0&&(S.numClippingPlanes!==xt.numPlanes||S.numIntersection!==xt.numIntersection)||S.vertexAlphas!==Jt||S.vertexTangents!==$t||S.morphTargets!==Yt||S.morphNormals!==jt||S.morphColors!==me||S.toneMapping!==Te||S.morphTargetsCount!==E)&&(Y=!0):(Y=!0,S.__version=X.version);let V=S.currentProgram;Y===!0&&(V=A0(X,z,O));let ht=!1,rt=!1,Dt=!1,Pt=V.getUniforms(),ee=S.uniforms;if(et.useProgram(V.program)&&(ht=!0,rt=!0,Dt=!0),X.id!==b&&(b=X.id,rt=!0),ht||m!==y){et.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Pt.setValue(P,"projectionMatrix",y.projectionMatrix),Pt.setValue(P,"viewMatrix",y.matrixWorldInverse);let ot=Pt.map.cameraPosition;ot!==void 0&&ot.setValue(P,At.setFromMatrixPosition(y.matrixWorld)),j.logarithmicDepthBuffer&&Pt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),m!==y&&(m=y,rt=!0,Dt=!0)}if(O.isSkinnedMesh){Pt.setOptional(P,O,"bindMatrix"),Pt.setOptional(P,O,"bindMatrixInverse");let dt=O.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Pt.setValue(P,"boneTexture",dt.boneTexture,St))}O.isBatchedMesh&&(Pt.setOptional(P,O,"batchingTexture"),Pt.setValue(P,"batchingTexture",O._matricesTexture,St),Pt.setOptional(P,O,"batchingIdTexture"),Pt.setValue(P,"batchingIdTexture",O._indirectTexture,St),Pt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Pt.setValue(P,"batchingColorTexture",O._colorsTexture,St));let it=G.morphAttributes;if((it.position!==void 0||it.normal!==void 0||it.color!==void 0)&&mt.update(O,G,V),(rt||S.receiveShadow!==O.receiveShadow)&&(S.receiveShadow=O.receiveShadow,Pt.setValue(P,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ee.envMap.value=Ft,ee.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(ee.envMapIntensity.value=z.environmentIntensity),rt&&(Pt.setValue(P,"toneMappingExposure",v.toneMappingExposure),S.needsLights&&R0(ee,Dt),ft&&X.fog===!0&&lt.refreshFogUniforms(ee,ft),lt.refreshMaterialUniforms(ee,X,$,ut,f.state.transmissionRenderTarget[y.id]),yi.upload(P,ws(S),ee,St)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(yi.upload(P,ws(S),ee,St),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(P,"center",O.center),Pt.setValue(P,"modelViewMatrix",O.modelViewMatrix),Pt.setValue(P,"normalMatrix",O.normalMatrix),Pt.setValue(P,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let dt=X.uniformsGroups;for(let ot=0,Ut=dt.length;ot<Ut;ot++){let qt=dt[ot];ae.update(qt,V),ae.bind(qt,V)}}return V}function R0(y,z){y.ambientLightColor.needsUpdate=z,y.lightProbe.needsUpdate=z,y.directionalLights.needsUpdate=z,y.directionalLightShadows.needsUpdate=z,y.pointLights.needsUpdate=z,y.pointLightShadows.needsUpdate=z,y.spotLights.needsUpdate=z,y.spotLightShadows.needsUpdate=z,y.rectAreaLights.needsUpdate=z,y.hemisphereLights.needsUpdate=z}function o0(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,z,G){let X=pt.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),pt.get(y.texture).__webglTexture=z,pt.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,z){let G=pt.get(y);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let He=P.createFramebuffer();this.setRenderTarget=function(y,z=0,G=0){N=y,I=z,L=G;let X=!0,O=null,ft=!1,Ct=!1;if(y){let Ft=pt.get(y);if(Ft.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Ft.__webglFramebuffer===void 0)St.setupRenderTarget(y);else if(Ft.__hasExternalTextures)St.rebindTextures(y,pt.get(y.texture).__webglTexture,pt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Yt=y.depthTexture;if(Ft.__boundDepthTexture!==Yt){if(Yt!==null&&pt.has(Yt)&&(y.width!==Yt.image.width||y.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(y)}}let Jt=y.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ct=!0);let $t=pt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray($t[z])?O=$t[z][G]:O=$t[z],ft=!0):y.samples>0&&St.useMultisampledRTT(y)===!1?O=pt.get(y).__webglMultisampledFramebuffer:Array.isArray($t)?O=$t[G]:O=$t,D.copy(y.viewport),H.copy(y.scissor),W=y.scissorTest}else D.copy(Lt).multiplyScalar($).floor(),H.copy(ne).multiplyScalar($).floor(),W=ce;if(G!==0&&(O=He),et.bindFramebuffer(P.FRAMEBUFFER,O)&&X&&et.drawBuffers(y,O),et.viewport(D),et.scissor(H),et.setScissorTest(W),ft){let Ft=pt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,G)}else if(Ct){let Ft=z;for(let Jt=0;Jt<y.textures.length;Jt++){let $t=pt.get(y.textures[Jt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Jt,$t.__webglTexture,G,Ft)}}else if(y!==null&&G!==0){let Ft=pt.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(y,z,G,X,O,ft,Ct,kt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){et.bindFramebuffer(P.FRAMEBUFFER,Ft);try{let Jt=y.textures[kt],$t=Jt.format,Yt=Jt.type;if(!j.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=y.width-X&&G>=0&&G<=y.height-O&&(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+kt),P.readPixels(z,G,X,O,Wt.convert($t),Wt.convert(Yt),ft))}finally{let Jt=N!==null?pt.get(N).__webglFramebuffer:null;et.bindFramebuffer(P.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(y,z,G,X,O,ft,Ct,kt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=pt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft)if(z>=0&&z<=y.width-X&&G>=0&&G<=y.height-O){et.bindFramebuffer(P.FRAMEBUFFER,Ft);let Jt=y.textures[kt],$t=Jt.format,Yt=Jt.type;if(!j.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,jt),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+kt),P.readPixels(z,G,X,O,Wt.convert($t),Wt.convert(Yt),0);let me=N!==null?pt.get(N).__webglFramebuffer:null;et.bindFramebuffer(P.FRAMEBUFFER,me);let Te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gc(P,Te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(jt),P.deleteSync(Te),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,z=null,G=0){let X=Math.pow(2,-G),O=Math.floor(y.image.width*X),ft=Math.floor(y.image.height*X),Ct=z!==null?z.x:0,kt=z!==null?z.y:0;St.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,Ct,kt,O,ft),et.unbindTexture()};let Rs=P.createFramebuffer(),Ti=P.createFramebuffer();this.copyTextureToTexture=function(y,z,G=null,X=null,O=0,ft=null){ft===null&&(O!==0?(ai("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=O,O=0):ft=0);let Ct,kt,Ft,Jt,$t,Yt,jt,me,Te,Se=y.isCompressedTexture?y.mipmaps[ft]:y.image;if(G!==null)Ct=G.max.x-G.min.x,kt=G.max.y-G.min.y,Ft=G.isBox3?G.max.z-G.min.z:1,Jt=G.min.x,$t=G.min.y,Yt=G.isBox3?G.min.z:0;else{let it=Math.pow(2,-O);Ct=Math.floor(Se.width*it),kt=Math.floor(Se.height*it),y.isDataArrayTexture?Ft=Se.depth:y.isData3DTexture?Ft=Math.floor(Se.depth*it):Ft=1,Jt=0,$t=0,Yt=0}X!==null?(jt=X.x,me=X.y,Te=X.z):(jt=0,me=0,Te=0);let E=Wt.convert(z.format),S=Wt.convert(z.type),U;z.isData3DTexture?(St.setTexture3D(z,0),U=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(St.setTexture2DArray(z,0),U=P.TEXTURE_2D_ARRAY):(St.setTexture2D(z,0),U=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let Y=P.getParameter(P.UNPACK_ROW_LENGTH),V=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ht=P.getParameter(P.UNPACK_SKIP_PIXELS),rt=P.getParameter(P.UNPACK_SKIP_ROWS),Dt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Jt),P.pixelStorei(P.UNPACK_SKIP_ROWS,$t),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Yt);let Pt=y.isDataArrayTexture||y.isData3DTexture,ee=z.isDataArrayTexture||z.isData3DTexture;if(y.isDepthTexture){let it=pt.get(y),dt=pt.get(z),ot=pt.get(it.__renderTarget),Ut=pt.get(dt.__renderTarget);et.bindFramebuffer(P.READ_FRAMEBUFFER,ot.__webglFramebuffer),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let qt=0;qt<Ft;qt++)Pt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(y).__webglTexture,O,Yt+qt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.get(z).__webglTexture,ft,Te+qt)),P.blitFramebuffer(Jt,$t,Ct,kt,jt,me,Ct,kt,P.DEPTH_BUFFER_BIT,P.NEAREST);et.bindFramebuffer(P.READ_FRAMEBUFFER,null),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||y.isRenderTargetTexture||pt.has(y)){let it=pt.get(y),dt=pt.get(z);et.bindFramebuffer(P.READ_FRAMEBUFFER,Rs),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ti);for(let ot=0;ot<Ft;ot++)Pt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,it.__webglTexture,O,Yt+ot):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,it.__webglTexture,O),ee?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dt.__webglTexture,ft,Te+ot):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,ft),O!==0?P.blitFramebuffer(Jt,$t,Ct,kt,jt,me,Ct,kt,P.COLOR_BUFFER_BIT,P.NEAREST):ee?P.copyTexSubImage3D(U,ft,jt,me,Te+ot,Jt,$t,Ct,kt):P.copyTexSubImage2D(U,ft,jt,me,Jt,$t,Ct,kt);et.bindFramebuffer(P.READ_FRAMEBUFFER,null),et.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ee?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(U,ft,jt,me,Te,Ct,kt,Ft,E,S,Se.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(U,ft,jt,me,Te,Ct,kt,Ft,E,Se.data):P.texSubImage3D(U,ft,jt,me,Te,Ct,kt,Ft,E,S,Se):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,jt,me,Ct,kt,E,S,Se.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,jt,me,Se.width,Se.height,E,Se.data):P.texSubImage2D(P.TEXTURE_2D,ft,jt,me,Ct,kt,E,S,Se);P.pixelStorei(P.UNPACK_ROW_LENGTH,Y),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,V),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Dt),ft===0&&z.generateMipmaps&&P.generateMipmap(U),et.unbindTexture()},this.initRenderTarget=function(y){pt.get(y).__webglFramebuffer===void 0&&St.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?St.setTextureCube(y,0):y.isData3DTexture?St.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?St.setTexture2DArray(y,0):St.setTexture2D(y,0),et.unbindTexture()},this.resetState=function(){I=0,L=0,N=null,et.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return f0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var jc={stockbit:{ratio:.3875,spans:[[.49062,.19062,.01875,.00625,2105376],[.49062,.18438,.01875,.00625,2105376],[.49062,.17813,.01875,.00625,2105376],[.49062,.17188,.01875,.00625,2105376],[.43125,.16562,.025,.00625,2105376],[.42812,.15937,.01875,.00625,2105376],[.33437,.15313,.14375,.00625,2105376],[.43125,.15313,.025,.00625,2105376],[.33437,.14688,.14375,.00625,2105376],[.47187,.14688,.01875,.00625,2105376],[.33437,.14062,.14375,.00625,2105376],[.46875,.14062,.025,.00625,2105376],[.34375,.13437,.1625,.00625,2105376],[.46875,.13437,.025,.00625,2105376],[.34687,.12812,.16875,.00625,2105376],[.46875,.12812,.025,.00625,2105376],[.33437,.12187,.14375,.00625,2105376],[.40937,.12187,.00625,.00625,16448],[.41875,.12187,.0125,.00625,2105376],[.33125,.11563,.1375,.00625,2105376],[.40313,.11563,.00625,.00625,32832],[.40937,.11563,.00625,.00625,41056],[.41563,.11563,.00625,.00625,32832],[.425,.11563,.0125,.00625,2105376],[.32812,.10938,.13125,.00625,2105376],[.39687,.10938,.00625,.00625,32864],[.40937,.10938,.01875,.00625,41056],[.43438,.10938,.03125,.00625,2105376],[.27187,.10312,.01875,.00625,2105376],[.28437,.10312,.00625,.00625,6299680],[.29063,.10312,.00625,.00625,4202528],[.31562,.10312,.04375,.00625,2105376],[.34063,.10312,.00625,.00625,6307872],[.34687,.10312,.00625,.00625,14721024],[.35313,.10312,.00625,.00625,12615680],[.35938,.10312,.00625,.00625,4210720],[.36562,.10312,.00625,.00625,8224],[.375,.10312,.0125,.00625,2105376],[.38438,.10312,.00625,.00625,2113568],[.4,.10312,.025,.00625,41056],[.41563,.10312,.00625,.00625,2113568],[.43438,.10312,.03125,.00625,2105376],[.26875,.09688,.0125,.00625,2105376],[.27813,.09688,.00625,.00625,10493984],[.28437,.09688,.00625,.00625,14696512],[.29063,.09688,.00625,.00625,12599360],[.29688,.09688,.00625,.00625,4202528],[.31562,.09688,.03125,.00625,2105376],[.33437,.09688,.00625,.00625,4210752],[.35,.09688,.025,.00625,14721024],[.36562,.09688,.00625,.00625,8413184],[.37188,.09688,.00625,.00625,2105376],[.37812,.09688,.00625,.00625,16448],[.39062,.09688,.01875,.00625,41056],[.40313,.09688,.00625,.00625,32864],[.42812,.09688,.04375,.00625,2105376],[.26875,.09062,.0125,.00625,2105376],[.27813,.09062,.00625,.00625,12599360],[.2875,.09062,.0125,.00625,14696512],[.29688,.09062,.00625,.00625,12599360],[.30312,.09062,.00625,.00625,4202528],[.31562,.09062,.01875,.00625,2105376],[.32812,.09062,.00625,.00625,6307936],[.33437,.09062,.00625,.00625,8405152],[.34063,.09062,.00625,.00625,8405088],[.34687,.09062,.00625,.00625,14712832],[.35625,.09062,.0125,.00625,14721024],[.36562,.09062,.00625,.00625,14712832],[.37188,.09062,.00625,.00625,2129984],[.38438,.09062,.01875,.00625,41056],[.39687,.09062,.00625,.00625,32832],[.425,.09062,.05,.00625,2105376],[.27187,.08438,.01875,.00625,2105376],[.28437,.08438,.00625,.00625,12599360],[.29375,.08438,.0125,.00625,14696512],[.30312,.08438,.00625,.00625,12599360],[.30938,.08438,.00625,.00625,4202528],[.31562,.08438,.00625,.00625,2105376],[.32188,.08438,.00625,.00625,6307968],[.33437,.08438,.01875,.00625,8405152],[.34687,.08438,.00625,.00625,4202560],[.35313,.08438,.00625,.00625,10510336],[.35938,.08438,.00625,.00625,14721024],[.36562,.08438,.00625,.00625,2129984],[.37812,.08438,.01875,.00625,41056],[.39062,.08438,.00625,.00625,24640],[.42188,.08438,.05625,.00625,2105376],[.275,.07812,.025,.00625,2105376],[.29063,.07812,.00625,.00625,12599360],[.29688,.07812,.00625,.00625,14696512],[.30312,.07812,.00625,.00625,14696480],[.30938,.07812,.00625,.00625,10494016],[.31562,.07812,.00625,.00625,6307968],[.32812,.07812,.01875,.00625,8405152],[.34063,.07812,.00625,.00625,4202560],[.35,.07812,.0125,.00625,2105376],[.35938,.07812,.00625,.00625,2113568],[.37188,.07812,.01875,.00625,41056],[.38438,.07812,.00625,.00625,24640],[.41875,.07812,.0625,.00625,2105376],[.27813,.07187,.03125,.00625,2105376],[.29688,.07187,.00625,.00625,12599360],[.30312,.07187,.00625,.00625,10494048],[.30938,.07187,.00625,.00625,6308e3],[.31875,.07187,.0125,.00625,8405152],[.32812,.07187,.00625,.00625,6307968],[.33437,.07187,.00625,.00625,2105408],[.35313,.07187,.03125,.00625,2105376],[.37188,.07187,.00625,.00625,24640],[.37812,.07187,.00625,.00625,16448],[.41563,.07187,.06875,.00625,2105376],[.28125,.06563,.0375,.00625,2105376],[.30312,.06563,.00625,.00625,6307968],[.3125,.06563,.0125,.00625,8405152],[.32188,.06563,.00625,.00625,6307968],[.3875,.06563,.125,.00625,2105376],[.28437,.05937,.04375,.00625,2105376],[.30938,.05937,.00625,.00625,6307968],[.31562,.05937,.00625,.00625,4210784],[.38438,.05937,.13125,.00625,2105376],[.35625,.05312,.1875,.00625,2105376],[.35625,.04688,.1875,.00625,2105376],[.35625,.04063,.1875,.00625,2105376],[-.42812,.03438,.01875,.00625,2105376],[.05937,.03438,.03125,.00625,2105376],[.35625,.03438,.1875,.00625,2105376],[-.42188,.02813,.08125,.00625,2105376],[.05937,.02813,.03125,.00625,2105376],[.2,.02813,.025,.00625,2105376],[.35625,.02813,.0375,.00625,2105376],[-.425,.02187,.1,.00625,2105376],[.05937,.02187,.03125,.00625,2105376],[.2,.02187,.025,.00625,2105376],[.35625,.02187,.025,.00625,2105376],[-.42812,.01562,.10625,.00625,2105376],[.05937,.01562,.03125,.00625,2105376],[.2,.01562,.025,.00625,2105376],[.35938,.01562,.01875,.00625,2105376],[-.46875,.00937,.0375,.00625,2105376],[-.39062,.00937,.03125,.00625,2105376],[.05937,.00937,.03125,.00625,2105376],[.2,.00937,.025,.00625,2105376],[.35625,.00937,.0125,.00625,2105376],[-.47813,.00313,.03125,.00625,2105376],[-.3875,.00313,.025,.00625,2105376],[.05937,.00313,.03125,.00625,2105376],[.2,.00313,.025,.00625,2105376],[.44688,.00313,.00625,.00625,2105376],[-.47813,-.00313,.03125,.00625,2105376],[-.3875,-.00313,.025,.00625,2105376],[-.30938,-.00313,.00625,.00625,2105376],[.05937,-.00313,.03125,.00625,2105376],[.2,-.00313,.025,.00625,2105376],[.44375,-.00313,.0125,.00625,2105376],[-.48438,-.00937,.03125,.00625,2105376],[-.38438,-.00937,.01875,.00625,2105376],[-.3125,-.00937,.0125,.00625,2105376],[.05937,-.00937,.03125,.00625,2105376],[.2,-.00937,.025,.00625,2105376],[.44062,-.00937,.01875,.00625,2105376],[-.48438,-.01562,.03125,.00625,2105376],[-.38438,-.01562,.01875,.00625,2105376],[-.31562,-.01562,.01875,.00625,2105376],[.05937,-.01562,.03125,.00625,2105376],[.2,-.01562,.025,.00625,2105376],[.4375,-.01562,.025,.00625,2105376],[-.48438,-.02187,.03125,.00625,2105376],[-.37812,-.02187,.00625,.00625,2105376],[-.31875,-.02187,.025,.00625,2105376],[.05937,-.02187,.03125,.00625,2105376],[.2,-.02187,.025,.00625,2105376],[.43438,-.02187,.03125,.00625,2105376],[-.48438,-.02813,.03125,.00625,2105376],[-.32188,-.02813,.03125,.00625,2105376],[.05937,-.02813,.03125,.00625,2105376],[.2,-.02813,.025,.00625,2105376],[.43438,-.02813,.03125,.00625,2105376],[-.48438,-.03438,.03125,.00625,2105376],[-.30312,-.03438,.08125,.00625,2105376],[-.18125,-.03438,.05,.00625,2105376],[-.0125,-.03438,.0625,.00625,2105376],[.05937,-.03438,.03125,.00625,2105376],[.14688,-.03438,.03125,.00625,2105376],[.2,-.03438,.025,.00625,2105376],[.2625,-.03438,.05,.00625,2105376],[.35625,-.03438,.05,.00625,2105376],[.45,-.03438,.075,.00625,2105376],[-.48438,-.04063,.03125,.00625,2105376],[-.30625,-.04063,.0875,.00625,2105376],[-.18438,-.04063,.08125,.00625,2105376],[-.01562,-.04063,.08125,.00625,2105376],[.05937,-.04063,.03125,.00625,2105376],[.14375,-.04063,.0375,.00625,2105376],[.2,-.04063,.025,.00625,2105376],[.2625,-.04063,.075,.00625,2105376],[.35625,-.04063,.05,.00625,2105376],[.45,-.04063,.0875,.00625,2105376],[-.48125,-.04688,.0375,.00625,2105376],[-.30938,-.04688,.09375,.00625,2105376],[-.18125,-.04688,.1,.00625,2105376],[-.02187,-.04688,.09375,.00625,2105376],[.05937,-.04688,.03125,.00625,2105376],[.14062,-.04688,.03125,.00625,2105376],[.2,-.04688,.025,.00625,2105376],[.2625,-.04688,.0875,.00625,2105376],[.35625,-.04688,.05,.00625,2105376],[.44688,-.04688,.09375,.00625,2105376],[-.47813,-.05312,.04375,.00625,2105376],[-.30938,-.05312,.09375,.00625,2105376],[-.18125,-.05312,.1125,.00625,2105376],[-.025,-.05312,.1,.00625,2105376],[.05937,-.05312,.03125,.00625,2105376],[.13437,-.05312,.03125,.00625,2105376],[.25,-.05312,.125,.00625,2105376],[.35625,-.05312,.05,.00625,2105376],[.44062,-.05312,.09375,.00625,2105376],[-.45625,-.05937,.075,.00625,2105376],[-.32188,-.05937,.03125,.00625,2105376],[-.22187,-.05937,.04375,.00625,2105376],[-.14375,-.05937,.0375,.00625,2105376],[-.05937,-.05937,.04375,.00625,2105376],[.01562,-.05937,.00625,.00625,2105376],[.05937,-.05937,.03125,.00625,2105376],[.13125,-.05937,.0375,.00625,2105376],[.2125,-.05937,.05,.00625,2105376],[.29375,-.05937,.0375,.00625,2105376],[.36562,-.05937,.03125,.00625,2105376],[.43438,-.05937,.03125,.00625,2105376],[-.44062,-.06563,.09375,.00625,2105376],[-.32188,-.06563,.03125,.00625,2105376],[-.22812,-.06563,.03125,.00625,2105376],[-.1375,-.06563,.0375,.00625,2105376],[-.0625,-.06563,.0375,.00625,2105376],[.05937,-.06563,.03125,.00625,2105376],[.12812,-.06563,.03125,.00625,2105376],[.20938,-.06563,.04375,.00625,2105376],[.3,-.06563,.0375,.00625,2105376],[.36562,-.06563,.03125,.00625,2105376],[.43438,-.06563,.03125,.00625,2105376],[-.4375,-.07187,.1,.00625,2105376],[-.32188,-.07187,.03125,.00625,2105376],[-.23125,-.07187,.0375,.00625,2105376],[-.13437,-.07187,.03125,.00625,2105376],[-.06875,-.07187,.0375,.00625,2105376],[.05937,-.07187,.03125,.00625,2105376],[.12187,-.07187,.03125,.00625,2105376],[.20625,-.07187,.0375,.00625,2105376],[.30312,-.07187,.03125,.00625,2105376],[.36562,-.07187,.03125,.00625,2105376],[.43438,-.07187,.03125,.00625,2105376],[-.425,-.07812,.1,.00625,2105376],[-.32188,-.07812,.03125,.00625,2105376],[-.23438,-.07812,.03125,.00625,2105376],[-.12812,-.07812,.03125,.00625,2105376],[-.07187,-.07812,.03125,.00625,2105376],[.05937,-.07812,.03125,.00625,2105376],[.11875,-.07812,.0375,.00625,2105376],[.20312,-.07812,.03125,.00625,2105376],[.30625,-.07812,.0375,.00625,2105376],[.36562,-.07812,.03125,.00625,2105376],[.43438,-.07812,.03125,.00625,2105376],[-.41563,-.08438,.09375,.00625,2105376],[-.32188,-.08438,.03125,.00625,2105376],[-.23438,-.08438,.03125,.00625,2105376],[-.12812,-.08438,.03125,.00625,2105376],[-.07187,-.08438,.03125,.00625,2105376],[.05937,-.08438,.03125,.00625,2105376],[.11563,-.08438,.03125,.00625,2105376],[.20312,-.08438,.03125,.00625,2105376],[.30625,-.08438,.0375,.00625,2105376],[.36562,-.08438,.03125,.00625,2105376],[.43438,-.08438,.03125,.00625,2105376],[-.4,-.09062,.0625,.00625,2105376],[-.32188,-.09062,.03125,.00625,2105376],[-.2375,-.09062,.0375,.00625,2105376],[-.12812,-.09062,.03125,.00625,2105376],[-.075,-.09062,.0375,.00625,2105376],[.05937,-.09062,.03125,.00625,2105376],[.10938,-.09062,.03125,.00625,2105376],[.2,-.09062,.025,.00625,2105376],[.30938,-.09062,.03125,.00625,2105376],[.36562,-.09062,.03125,.00625,2105376],[.43438,-.09062,.03125,.00625,2105376],[-.3875,-.09688,.05,.00625,2105376],[-.32188,-.09688,.03125,.00625,2105376],[-.24063,-.09688,.03125,.00625,2105376],[-.12812,-.09688,.03125,.00625,2105376],[-.07812,-.09688,.03125,.00625,2105376],[.05937,-.09688,.03125,.00625,2105376],[.10625,-.09688,.0375,.00625,2105376],[.2,-.09688,.025,.00625,2105376],[.30938,-.09688,.03125,.00625,2105376],[.36562,-.09688,.03125,.00625,2105376],[.43438,-.09688,.03125,.00625,2105376],[-.38125,-.10312,.0375,.00625,2105376],[-.32188,-.10312,.03125,.00625,2105376],[-.24063,-.10312,.03125,.00625,2105376],[-.125,-.10312,.0375,.00625,2105376],[-.07812,-.10312,.03125,.00625,2105376],[.05937,-.10312,.03125,.00625,2105376],[.10312,-.10312,.03125,.00625,2105376],[.2,-.10312,.025,.00625,2105376],[.30938,-.10312,.03125,.00625,2105376],[.36562,-.10312,.03125,.00625,2105376],[.43438,-.10312,.03125,.00625,2105376],[-.37812,-.10938,.03125,.00625,2105376],[-.32188,-.10938,.03125,.00625,2105376],[-.24063,-.10938,.03125,.00625,2105376],[-.12187,-.10938,.03125,.00625,2105376],[-.07812,-.10938,.03125,.00625,2105376],[.05937,-.10938,.03125,.00625,2105376],[.1,-.10938,.0375,.00625,2105376],[.2,-.10938,.025,.00625,2105376],[.30938,-.10938,.03125,.00625,2105376],[.36562,-.10938,.03125,.00625,2105376],[.43438,-.10938,.03125,.00625,2105376],[-.37812,-.11563,.03125,.00625,2105376],[-.32188,-.11563,.03125,.00625,2105376],[-.24063,-.11563,.03125,.00625,2105376],[-.12187,-.11563,.03125,.00625,2105376],[-.07812,-.11563,.03125,.00625,2105376],[.05937,-.11563,.03125,.00625,2105376],[.10312,-.11563,.03125,.00625,2105376],[.2,-.11563,.025,.00625,2105376],[.30938,-.11563,.03125,.00625,2105376],[.36562,-.11563,.03125,.00625,2105376],[.43438,-.11563,.03125,.00625,2105376],[-.37812,-.12187,.03125,.00625,2105376],[-.32188,-.12187,.03125,.00625,2105376],[-.24063,-.12187,.03125,.00625,2105376],[-.125,-.12187,.0375,.00625,2105376],[-.07812,-.12187,.03125,.00625,2105376],[.05937,-.12187,.03125,.00625,2105376],[.10625,-.12187,.0375,.00625,2105376],[.2,-.12187,.025,.00625,2105376],[.30938,-.12187,.03125,.00625,2105376],[.36562,-.12187,.03125,.00625,2105376],[.43438,-.12187,.03125,.00625,2105376],[-.37812,-.12812,.03125,.00625,2105376],[-.32188,-.12812,.03125,.00625,2105376],[-.24063,-.12812,.03125,.00625,2105376],[-.12812,-.12812,.03125,.00625,2105376],[-.07812,-.12812,.03125,.00625,2105376],[.05937,-.12812,.03125,.00625,2105376],[.1125,-.12812,.0375,.00625,2105376],[.2,-.12812,.025,.00625,2105376],[.30938,-.12812,.03125,.00625,2105376],[.36562,-.12812,.03125,.00625,2105376],[.43438,-.12812,.03125,.00625,2105376],[-.4875,-.13437,.025,.00625,2105376],[-.37812,-.13437,.03125,.00625,2105376],[-.32188,-.13437,.03125,.00625,2105376],[-.2375,-.13437,.0375,.00625,2105376],[-.12812,-.13437,.03125,.00625,2105376],[-.075,-.13437,.0375,.00625,2105376],[.05937,-.13437,.03125,.00625,2105376],[.11875,-.13437,.0375,.00625,2105376],[.2,-.13437,.025,.00625,2105376],[.30625,-.13437,.0375,.00625,2105376],[.36562,-.13437,.03125,.00625,2105376],[.43438,-.13437,.03125,.00625,2105376],[-.4875,-.14062,.025,.00625,2105376],[-.37812,-.14062,.03125,.00625,2105376],[-.32188,-.14062,.03125,.00625,2105376],[-.23438,-.14062,.03125,.00625,2105376],[-.12812,-.14062,.03125,.00625,2105376],[-.07187,-.14062,.03125,.00625,2105376],[.05937,-.14062,.03125,.00625,2105376],[.12187,-.14062,.03125,.00625,2105376],[.2,-.14062,.025,.00625,2105376],[.30312,-.14062,.03125,.00625,2105376],[.36562,-.14062,.03125,.00625,2105376],[.43438,-.14062,.03125,.00625,2105376],[-.4875,-.14688,.025,.00625,2105376],[-.37812,-.14688,.03125,.00625,2105376],[-.32188,-.14688,.03125,.00625,2105376],[-.23438,-.14688,.03125,.00625,2105376],[-.12812,-.14688,.03125,.00625,2105376],[-.07187,-.14688,.03125,.00625,2105376],[.05937,-.14688,.03125,.00625,2105376],[.125,-.14688,.0375,.00625,2105376],[.2,-.14688,.025,.00625,2105376],[.3,-.14688,.0375,.00625,2105376],[.36562,-.14688,.03125,.00625,2105376],[.43438,-.14688,.03125,.00625,2105376],[-.4875,-.15313,.025,.00625,2105376],[-.37812,-.15313,.03125,.00625,2105376],[-.32188,-.15313,.03125,.00625,2105376],[-.23125,-.15313,.0375,.00625,2105376],[-.13437,-.15313,.03125,.00625,2105376],[-.06875,-.15313,.0375,.00625,2105376],[.05937,-.15313,.03125,.00625,2105376],[.13125,-.15313,.0375,.00625,2105376],[.2,-.15313,.025,.00625,2105376],[.3,-.15313,.0375,.00625,2105376],[.36562,-.15313,.03125,.00625,2105376],[.43438,-.15313,.03125,.00625,2105376],[-.48438,-.15937,.03125,.00625,2105376],[-.38438,-.15937,.03125,.00625,2105376],[-.31562,-.15937,.03125,.00625,2105376],[-.225,-.15937,.0375,.00625,2105376],[-.1375,-.15937,.0375,.00625,2105376],[-.0625,-.15937,.0375,.00625,2105376],[.05937,-.15937,.03125,.00625,2105376],[.13437,-.15937,.03125,.00625,2105376],[.2,-.15937,.025,.00625,2105376],[.29063,-.15937,.04375,.00625,2105376],[.36562,-.15937,.03125,.00625,2105376],[.4375,-.15937,.0375,.00625,2105376],[-.48125,-.16562,.0375,.00625,2105376],[-.39062,-.16562,.03125,.00625,2105376],[-.3125,-.16562,.0375,.00625,2105376],[-.22187,-.16562,.04375,.00625,2105376],[-.14375,-.16562,.0375,.00625,2105376],[-.05625,-.16562,.05,.00625,2105376],[.01875,-.16562,.0125,.00625,2105376],[.05937,-.16562,.03125,.00625,2105376],[.1375,-.16562,.0375,.00625,2105376],[.20312,-.16562,.03125,.00625,2105376],[.28125,-.16562,.05,.00625,2105376],[.36562,-.16562,.03125,.00625,2105376],[.44375,-.16562,.0375,.00625,2105376],[-.47187,-.17188,.05625,.00625,2105376],[-.40313,-.17188,.05625,.00625,2105376],[-.29688,-.17188,.06875,.00625,2105376],[-.18438,-.17188,.10625,.00625,2105376],[-.025,-.17188,.1,.00625,2105376],[.05937,-.17188,.03125,.00625,2105376],[.14375,-.17188,.0375,.00625,2105376],[.24375,-.17188,.1125,.00625,2105376],[.36562,-.17188,.03125,.00625,2105376],[.45937,-.17188,.06875,.00625,2105376],[-.4375,-.17813,.1,.00625,2105376],[-.29375,-.17813,.0625,.00625,2105376],[-.18438,-.17813,.09375,.00625,2105376],[-.02187,-.17813,.09375,.00625,2105376],[.05937,-.17813,.03125,.00625,2105376],[.14688,-.17813,.03125,.00625,2105376],[.24063,-.17813,.10625,.00625,2105376],[.36562,-.17813,.03125,.00625,2105376],[.4625,-.17813,.0625,.00625,2105376],[-.43438,-.18438,.08125,.00625,2105376],[-.29063,-.18438,.05625,.00625,2105376],[-.18125,-.18438,.075,.00625,2105376],[-.01562,-.18438,.08125,.00625,2105376],[.05937,-.18438,.03125,.00625,2105376],[.15313,-.18438,.03125,.00625,2105376],[.23438,-.18438,.09375,.00625,2105376],[.36562,-.18438,.03125,.00625,2105376],[.46563,-.18438,.05625,.00625,2105376],[-.4375,-.19062,.05,.00625,2105376],[-.28437,-.19062,.04375,.00625,2105376],[-.18125,-.19062,.05,.00625,2105376],[-.01562,-.19062,.05625,.00625,2105376],[.05937,-.19062,.03125,.00625,2105376],[.15625,-.19062,.0375,.00625,2105376],[.2375,-.19062,.0625,.00625,2105376],[.36562,-.19062,.03125,.00625,2105376],[.46875,-.19062,.0375,.00625,2105376]]},"telkom-id":{ratio:.24375,spans:[[.39062,.11875,.00625,.00625,14688288],[.39062,.1125,.01875,.00625,14688288],[.3875,.10625,.025,.00625,14688288],[.33437,.1,.00625,.00625,14688288],[.3875,.1,.025,.00625,14688288],[.45312,.1,.01875,.00625,14688288],[.33125,.09375,.0125,.00625,14688288],[.38438,.09375,.03125,.00625,14688288],[.45,.09375,.025,.00625,14688288],[.33437,.0875,.01875,.00625,14688288],[.38125,.0875,.025,.00625,14688288],[.44375,.0875,.025,.00625,14688288],[.33125,.08125,.025,.00625,14688288],[.37812,.08125,.03125,.00625,14688288],[.44062,.08125,.03125,.00625,14688288],[.33125,.075,.025,.00625,14688288],[.37812,.075,.03125,.00625,14688288],[.43438,.075,.03125,.00625,14688288],[.33125,.06875,.025,.00625,14688288],[.375,.06875,.0375,.00625,14688288],[.43125,.06875,.0375,.00625,14688288],[.33125,.0625,.025,.00625,14688288],[.375,.0625,.0375,.00625,14688288],[.425,.0625,.0375,.00625,14688288],[.37812,.05625,.11875,.00625,14688288],[.32188,.05,.00625,.00625,14688256],[.32812,.05,.00625,.00625,14680064],[.34375,.05,.025,.00625,14688256],[.35938,.05,.00625,.00625,14680064],[.36562,.05,.00625,.00625,14688256],[.40313,.05,.06875,.00625,14688288],[.4875,.05,.025,.00625,14688288],[.32188,.04375,.00625,.00625,14704704],[.32812,.04375,.00625,.00625,14712960],[.33437,.04375,.00625,.00625,14721184],[.34063,.04375,.00625,.00625,14729408],[.34687,.04375,.00625,.00625,14729376],[.35313,.04375,.00625,.00625,14721184],[.35938,.04375,.00625,.00625,14712960],[.36562,.04375,.00625,.00625,14696512],[.375,.04375,.0125,.00625,14688256],[.40625,.04375,.05,.00625,14688288],[.48125,.04375,.0375,.00625,14688288],[.31562,.0375,.00625,.00625,10518688],[.34375,.0375,.05,.00625,14737632],[.37188,.0375,.00625,.00625,14729408],[.37812,.0375,.00625,.00625,14704736],[.3875,.0375,.0125,.00625,14688256],[.4125,.0375,.0375,.00625,14688288],[.47187,.0375,.04375,.00625,14688288],[.30625,.03125,.0125,.00625,6316128],[.31562,.03125,.00625,.00625,8421504],[.35,.03125,.0625,.00625,14737632],[.38438,.03125,.00625,.00625,14729376],[.39062,.03125,.00625,.00625,14688288],[.39687,.03125,.00625,.00625,14688256],[.44375,.03125,.0875,.00625,14688288],[.30625,.025,.025,.00625,6316128],[.325,.025,.0125,.00625,14737632],[.3375,.025,.0125,.00625,14729408],[.36875,.025,.05,.00625,14737632],[.39687,.025,.00625,.00625,14696512],[.40313,.025,.00625,.00625,14688256],[.44375,.025,.075,.00625,14688288],[.30312,.01875,.03125,.00625,6316128],[.32188,.01875,.00625,.00625,12607584],[.32812,.01875,.00625,.00625,14688288],[.3375,.01875,.0125,.00625,14688256],[.34687,.01875,.00625,.00625,14688288],[.35313,.01875,.00625,.00625,14696512],[.35938,.01875,.00625,.00625,14712960],[.38125,.01875,.0375,.00625,14737632],[.40313,.01875,.00625,.00625,14688288],[.40937,.01875,.00625,.00625,14688256],[.44375,.01875,.0625,.00625,14688288],[-.39062,.0125,.00625,.00625,0],[-.36875,.0125,.0125,.00625,0],[-.04063,.0125,.00625,.00625,0],[.29375,.0125,.025,.00625,6316128],[.3375,.0125,.025,.00625,14688288],[.35313,.0125,.00625,.00625,14688256],[.35938,.0125,.00625,.00625,14680064],[.36562,.0125,.00625,.00625,14696512],[.37188,.0125,.00625,.00625,14729408],[.3875,.0125,.025,.00625,14737632],[.40313,.0125,.00625,.00625,14729376],[.40937,.0125,.00625,.00625,14688256],[.4375,.0125,.05,.00625,14688288],[-.47187,.00625,.05625,.00625,0],[-.39062,.00625,.00625,.00625,0],[-.36875,.00625,.0125,.00625,0],[-.1625,.00625,.0125,.00625,0],[-.04375,.00625,.0125,.00625,0],[.2875,.00625,.025,.00625,6316128],[.34375,.00625,.0375,.00625,14688288],[.36562,.00625,.00625,.00625,14688256],[.37188,.00625,.00625,.00625,14688288],[.39062,.00625,.03125,.00625,14737632],[.40937,.00625,.00625,.00625,14704736],[.41563,.00625,.00625,.00625,14688256],[.4375,.00625,.0375,.00625,14688288],[-.46875,0,.0125,.00625,0],[-.39062,0,.00625,.00625,0],[-.36875,0,.0125,.00625,0],[-.1625,0,.0125,.00625,0],[-.04375,0,.0125,.00625,0],[.2875,0,.025,.00625,6316128],[.35,0,.0375,.00625,14688288],[.37188,0,.00625,.00625,14688256],[.37812,0,.00625,.00625,14704704],[.39375,0,.025,.00625,14737632],[.40937,0,.00625,.00625,14729408],[.41563,0,.00625,.00625,14688256],[.43125,0,.025,.00625,14688288],[-.46875,-.00625,.0125,.00625,0],[-.425,-.00625,.025,.00625,0],[-.39062,-.00625,.00625,.00625,0],[-.36875,-.00625,.0125,.00625,0],[-.33437,-.00625,.00625,.00625,0],[-.3,-.00625,.025,.00625,0],[-.2625,-.00625,.0125,.00625,0],[-.24063,-.00625,.01875,.00625,0],[-.20938,-.00625,.01875,.00625,0],[-.1625,-.00625,.0125,.00625,0],[-.11875,-.00625,.0125,.00625,0],[-.06563,-.00625,.01875,.00625,0],[-.04375,-.00625,.0125,.00625,0],[-.00313,-.00625,.01875,.00625,0],[.05625,-.00625,.0125,.00625,0],[.10938,-.00625,.01875,.00625,0],[.15937,-.00625,.01875,.00625,0],[.19062,-.00625,.00625,.00625,0],[.22812,-.00625,.01875,.00625,0],[.28437,-.00625,.01875,.00625,6316128],[.35313,-.00625,.04375,.00625,14688288],[.37812,-.00625,.00625,.00625,14688256],[.38438,-.00625,.00625,.00625,14729408],[.4,-.00625,.025,.00625,14737632],[.41563,-.00625,.00625,.00625,14696480],[.42188,-.00625,.00625,.00625,14688256],[.43125,-.00625,.0125,.00625,14688288],[-.46875,-.0125,.0125,.00625,0],[-.425,-.0125,.0375,.00625,0],[-.39062,-.0125,.00625,.00625,0],[-.36875,-.0125,.0125,.00625,0],[-.34063,-.0125,.01875,.00625,0],[-.30312,-.0125,.04375,.00625,0],[-.23125,-.0125,.075,.00625,0],[-.1625,-.0125,.0125,.00625,0],[-.12187,-.0125,.04375,.00625,0],[-.05937,-.0125,.04375,.00625,0],[-.00313,-.0125,.04375,.00625,0],[.05312,-.0125,.04375,.00625,0],[.10938,-.0125,.03125,.00625,0],[.15937,-.0125,.03125,.00625,0],[.19062,-.0125,.00625,.00625,0],[.225,-.0125,.0375,.00625,0],[.28125,-.0125,.025,.00625,6316128],[.35625,-.0125,.0375,.00625,14688288],[.37812,-.0125,.00625,.00625,14680064],[.38438,-.0125,.00625,.00625,14712960],[.4,-.0125,.025,.00625,14737632],[.41563,-.0125,.00625,.00625,14704736],[.42188,-.0125,.00625,.00625,14688256],[.42812,-.0125,.00625,.00625,14688288],[-.46875,-.01875,.0125,.00625,0],[-.44375,-.01875,.0125,.00625,0],[-.40937,-.01875,.00625,.00625,0],[-.39062,-.01875,.00625,.00625,0],[-.36875,-.01875,.0125,.00625,0],[-.34687,-.01875,.01875,.00625,0],[-.31875,-.01875,.0125,.00625,0],[-.28125,-.01875,.0125,.00625,0],[-.2625,-.01875,.0125,.00625,0],[-.23125,-.01875,.0125,.00625,0],[-.19375,-.01875,.0125,.00625,0],[-.1625,-.01875,.0125,.00625,0],[-.1375,-.01875,.0125,.00625,0],[-.10312,-.01875,.00625,.00625,0],[-.08125,-.01875,.0125,.00625,0],[-.04375,-.01875,.0125,.00625,0],[-.02187,-.01875,.00625,.00625,0],[.01562,-.01875,.00625,.00625,0],[.0375,-.01875,.0125,.00625,0],[.07187,-.01875,.00625,.00625,0],[.09375,-.01875,.0125,.00625,0],[.125,-.01875,.0125,.00625,0],[.14375,-.01875,.0125,.00625,0],[.19062,-.01875,.00625,.00625,0],[.24375,-.01875,.0125,.00625,0],[.28125,-.01875,.025,.00625,6316128],[.35938,-.01875,.03125,.00625,14688288],[.37812,-.01875,.00625,.00625,14688256],[.38438,-.01875,.00625,.00625,14704736],[.4,-.01875,.025,.00625,14737632],[.41563,-.01875,.00625,.00625,14712960],[.42188,-.01875,.00625,.00625,14688256],[.42812,-.01875,.00625,.00625,14688288],[-.46875,-.025,.0125,.00625,0],[-.44375,-.025,.0125,.00625,0],[-.40937,-.025,.01875,.00625,0],[-.39062,-.025,.00625,.00625,0],[-.35938,-.025,.03125,.00625,0],[-.325,-.025,.0125,.00625,0],[-.28125,-.025,.0125,.00625,0],[-.2625,-.025,.0125,.00625,0],[-.22812,-.025,.00625,.00625,0],[-.19375,-.025,.0125,.00625,0],[-.1625,-.025,.0125,.00625,0],[-.1375,-.025,.0125,.00625,0],[-.10312,-.025,.00625,.00625,0],[-.08438,-.025,.00625,.00625,0],[-.04375,-.025,.0125,.00625,0],[-.025,-.025,.0125,.00625,0],[.01875,-.025,.0125,.00625,0],[.0375,-.025,.0125,.00625,0],[.07187,-.025,.00625,.00625,0],[.09062,-.025,.00625,.00625,0],[.12812,-.025,.00625,.00625,0],[.15,-.025,.0125,.00625,0],[.19062,-.025,.00625,.00625,0],[.23438,-.025,.03125,.00625,0],[.28125,-.025,.025,.00625,6316128],[.3625,-.025,.025,.00625,14688288],[.37812,-.025,.00625,.00625,14688256],[.38438,-.025,.00625,.00625,14704736],[.4,-.025,.025,.00625,14737632],[.41563,-.025,.00625,.00625,14712960],[.42188,-.025,.00625,.00625,14688256],[.42812,-.025,.00625,.00625,14688288],[-.46875,-.03125,.0125,.00625,0],[-.42812,-.03125,.04375,.00625,0],[-.39062,-.03125,.00625,.00625,0],[-.35938,-.03125,.03125,.00625,0],[-.325,-.03125,.0125,.00625,0],[-.28125,-.03125,.0125,.00625,0],[-.2625,-.03125,.0125,.00625,0],[-.23125,-.03125,.0125,.00625,0],[-.19375,-.03125,.0125,.00625,0],[-.1625,-.03125,.0125,.00625,0],[-.1375,-.03125,.0125,.00625,0],[-.10312,-.03125,.00625,.00625,0],[-.08438,-.03125,.00625,.00625,0],[-.04375,-.03125,.0125,.00625,0],[-.025,-.03125,.0125,.00625,0],[.01875,-.03125,.0125,.00625,0],[.0375,-.03125,.0125,.00625,0],[.07187,-.03125,.00625,.00625,0],[.10938,-.03125,.04375,.00625,0],[.1625,-.03125,.025,.00625,0],[.19062,-.03125,.00625,.00625,0],[.22812,-.03125,.04375,.00625,0],[.28125,-.03125,.025,.00625,6316128],[.36562,-.03125,.01875,.00625,14688288],[.37812,-.03125,.00625,.00625,14680064],[.38438,-.03125,.00625,.00625,14721152],[.4,-.03125,.025,.00625,14737632],[.41563,-.03125,.00625,.00625,14712928],[.42188,-.03125,.00625,.00625,14680064],[.44688,-.03125,.04375,.00625,14688288],[-.46875,-.0375,.0125,.00625,0],[-.44375,-.0375,.0125,.00625,0],[-.39062,-.0375,.00625,.00625,0],[-.36875,-.0375,.0125,.00625,0],[-.34375,-.0375,.0125,.00625,0],[-.32188,-.0375,.00625,.00625,0],[-.28125,-.0375,.0125,.00625,0],[-.2625,-.0375,.0125,.00625,0],[-.22812,-.0375,.00625,.00625,0],[-.19375,-.0375,.0125,.00625,0],[-.1625,-.0375,.0125,.00625,0],[-.1375,-.0375,.0125,.00625,0],[-.10312,-.0375,.00625,.00625,0],[-.08438,-.0375,.00625,.00625,0],[-.04375,-.0375,.0125,.00625,0],[-.025,-.0375,.0125,.00625,0],[.01875,-.0375,.0125,.00625,0],[.0375,-.0375,.0125,.00625,0],[.07187,-.0375,.00625,.00625,0],[.09062,-.0375,.00625,.00625,0],[.16875,-.0375,.0125,.00625,0],[.19062,-.0375,.00625,.00625,0],[.20938,-.0375,.00625,.00625,0],[.24375,-.0375,.0125,.00625,0],[.28125,-.0375,.025,.00625,6316128],[.37188,-.0375,.01875,.00625,14688288],[.38438,-.0375,.00625,.00625,14737600],[.4,-.0375,.025,.00625,14737632],[.41563,-.0375,.00625,.00625,14704704],[.42188,-.0375,.00625,.00625,14688256],[.45312,-.0375,.05625,.00625,14688288],[-.46875,-.04375,.0125,.00625,0],[-.44375,-.04375,.0125,.00625,0],[-.40937,-.04375,.00625,.00625,0],[-.39062,-.04375,.00625,.00625,0],[-.36875,-.04375,.0125,.00625,0],[-.34375,-.04375,.0125,.00625,0],[-.31875,-.04375,.0125,.00625,0],[-.2875,-.04375,.0125,.00625,0],[-.2625,-.04375,.0125,.00625,0],[-.23125,-.04375,.0125,.00625,0],[-.19375,-.04375,.0125,.00625,0],[-.1625,-.04375,.0125,.00625,0],[-.1375,-.04375,.0125,.00625,0],[-.10312,-.04375,.00625,.00625,0],[-.08125,-.04375,.0125,.00625,0],[-.04688,-.04375,.01875,.00625,0],[-.01875,-.04375,.0125,.00625,0],[.0125,-.04375,.0125,.00625,0],[.0375,-.04375,.0125,.00625,0],[.07187,-.04375,.00625,.00625,0],[.09375,-.04375,.0125,.00625,0],[.12812,-.04375,.00625,.00625,0],[.14062,-.04375,.00625,.00625,0],[.17188,-.04375,.00625,.00625,0],[.19062,-.04375,.00625,.00625,0],[.20938,-.04375,.00625,.00625,0],[.24375,-.04375,.0125,.00625,0],[.2875,-.04375,.025,.00625,6316128],[.37812,-.04375,.00625,.00625,14712960],[.39687,-.04375,.03125,.00625,14737632],[.44688,-.04375,.06875,.00625,14688288],[-.46875,-.05,.0125,.00625,0],[-.425,-.05,.0375,.00625,0],[-.39062,-.05,.00625,.00625,0],[-.36875,-.05,.0125,.00625,0],[-.3375,-.05,.0125,.00625,0],[-.30312,-.05,.03125,.00625,0],[-.2625,-.05,.0125,.00625,0],[-.22812,-.05,.00625,.00625,0],[-.19375,-.05,.0125,.00625,0],[-.1625,-.05,.0125,.00625,0],[-.1375,-.05,.0125,.00625,0],[-.10312,-.05,.00625,.00625,0],[-.05937,-.05,.04375,.00625,0],[-.00313,-.05,.03125,.00625,0],[.0375,-.05,.0125,.00625,0],[.07187,-.05,.00625,.00625,0],[.1125,-.05,.0375,.00625,0],[.15625,-.05,.0375,.00625,0],[.19062,-.05,.00625,.00625,0],[.22812,-.05,.04375,.00625,0],[.29063,-.05,.03125,.00625,6316128],[.37812,-.05,.00625,.00625,6324352],[.38438,-.05,.00625,.00625,10526880],[.39062,-.05,.00625,.00625,12632256],[.4,-.05,.0125,.00625,14737632],[.40937,-.05,.00625,.00625,14721184],[.41563,-.05,.00625,.00625,14688256],[.44375,-.05,.05,.00625,14688288],[-.06563,-.05625,.00625,.00625,0],[-.00313,-.05625,.00625,.00625,0],[.1125,-.05625,.0125,.00625,0],[.15937,-.05625,.00625,.00625,0],[.22187,-.05625,.00625,.00625,0],[.29688,-.05625,.03125,.00625,6316128],[.38438,-.05625,.03125,.00625,6316128],[.40313,-.05625,.00625,.00625,8421504],[.40937,-.05625,.00625,.00625,14696512],[.41563,-.05625,.00625,.00625,14688256],[.43438,-.05625,.03125,.00625,14688288],[.30312,-.0625,.04375,.00625,6316128],[.37812,-.0625,.04375,.00625,6316128],[.34375,-.06875,.1125,.00625,6316128],[.34375,-.075,.1,.00625,6316128],[.34063,-.08125,.08125,.00625,6316128],[.34063,-.0875,.05625,.00625,6316128],[-.49688,-.1,.00625,.00625,0],[-.475,-.1,.0125,.00625,0],[-.45312,-.1,.00625,.00625,0],[-.39062,-.1,.00625,.00625,0],[-.375,-.1,.0125,.00625,0],[-.34063,-.1,.00625,.00625,0],[-.30625,-.1,.0125,.00625,0],[-.2125,-.1,.0125,.00625,0],[-.1875,-.1,.0125,.00625,0],[-.16562,-.1,.00625,.00625,0],[-.14375,-.1,.0125,.00625,0],[-.11563,-.1,.00625,.00625,0],[-.49688,-.10625,.00625,.00625,0],[-.48438,-.10625,.00625,.00625,0],[-.4625,-.10625,.0125,.00625,0],[-.42188,-.10625,.01875,.00625,0],[-.40313,-.10625,.00625,.00625,0],[-.38125,-.10625,.0125,.00625,0],[-.35938,-.10625,.00625,.00625,0],[-.34063,-.10625,.00625,.00625,0],[-.27813,-.10625,.00625,.00625,0],[-.24375,-.10625,.0125,.00625,0],[-.21563,-.10625,.00625,.00625,0],[-.17813,-.10625,.00625,.00625,0],[-.15937,-.10625,.00625,.00625,0],[-.13437,-.10625,.00625,.00625,0],[-.11563,-.10625,.00625,.00625,0],[-.49688,-.1125,.00625,.00625,0],[-.45937,-.1125,.00625,.00625,0],[-.42812,-.1125,.00625,.00625,0],[-.41563,-.1125,.00625,.00625,0],[-.35,-.1125,.0125,.00625,0],[-.27813,-.1125,.00625,.00625,0],[-.25938,-.1125,.00625,.00625,0],[-.22812,-.1125,.00625,.00625,0],[-.17188,-.1125,.00625,.00625,0],[-.12812,-.1125,.00625,.00625,0],[-.11563,-.1125,.00625,.00625,0]]},"telkom-uni":{ratio:1.2222222222222223,spans:[[-.18889,.60556,.04444,.01111,14688288],[.26111,.60556,.05556,.01111,10493984],[-.11667,.59444,.18889,.01111,14688288],[.17778,.59444,.17778,.01111,10493984],[.27222,.59444,.01111,.01111,12591136],[.28333,.59444,.01111,.01111,10493984],[-.1,.58333,.22222,.01111,14688288],[.17778,.58333,.22222,.01111,10493984],[-.09444,.57222,.23333,.01111,14688288],[.05,.57222,.01111,.01111,10493984],[.06111,.57222,.01111,.01111,12591136],[.17778,.57222,.22222,.01111,10493984],[-.08889,.56111,.24444,.01111,14688288],[.16111,.56111,.25556,.01111,10493984],[-.08889,.55,.24444,.01111,14688288],[.16111,.55,.25556,.01111,10493984],[-.08889,.53889,.24444,.01111,14688288],[.16111,.53889,.25556,.01111,10493984],[-.08889,.52778,.24444,.01111,14688288],[.16111,.52778,.25556,.01111,10493984],[-.08889,.51667,.24444,.01111,14688288],[.16111,.51667,.25556,.01111,10493984],[-.08889,.50556,.24444,.01111,14688288],[.16111,.50556,.25556,.01111,10493984],[-.08889,.49444,.24444,.01111,14688288],[.16111,.49444,.25556,.01111,10493984],[-.08889,.48333,.24444,.01111,14688288],[.15,.48333,.23333,.01111,10493984],[.27222,.48333,.01111,.01111,12591136],[.28333,.48333,.01111,.01111,10493984],[-.08889,.47222,.24444,.01111,14688288],[.16111,.47222,.25556,.01111,10493984],[-.02222,.46111,.11111,.01111,14688288],[.08889,.46111,.11111,.01111,10493984],[.00556,.45,.05556,.01111,14688288],[.06111,.45,.05556,.01111,10493984],[.01667,.43889,.03333,.01111,14688288],[.05,.43889,.03333,.01111,10493984],[.02222,.42778,.02222,.01111,14688288],[.04444,.42778,.02222,.01111,10493984],[.02778,.41667,.01111,.01111,14688288],[.03889,.41667,.01111,.01111,12591136],[-.13889,.31667,.14444,.01111,8421504],[.21667,.31667,.14444,.01111,8421504],[-.13889,.30556,.14444,.01111,8421504],[.21111,.30556,.15556,.01111,8421504],[-.13333,.29444,.15556,.01111,8421504],[.20556,.29444,.16667,.01111,8421504],[-.13333,.28333,.15556,.01111,8421504],[.20556,.28333,.16667,.01111,8421504],[-.13333,.27222,.15556,.01111,8421504],[.20556,.27222,.16667,.01111,8421504],[-.13333,.26111,.15556,.01111,8421504],[.20556,.26111,.16667,.01111,8421504],[-.13333,.25,.15556,.01111,8421504],[.20556,.25,.16667,.01111,8421504],[-.13333,.23889,.15556,.01111,8421504],[.20556,.23889,.16667,.01111,8421504],[-.13333,.22778,.15556,.01111,8421504],[.20556,.22778,.16667,.01111,8421504],[-.13333,.21667,.15556,.01111,8421504],[.20556,.21667,.16667,.01111,8421504],[-.13333,.20556,.15556,.01111,8421504],[.20556,.20556,.16667,.01111,8421504],[-.13333,.19444,.15556,.01111,8421504],[.20556,.19444,.16667,.01111,8421504],[-.13333,.18333,.15556,.01111,8421504],[.20556,.18333,.16667,.01111,8421504],[-.13333,.17222,.15556,.01111,8421504],[.20556,.17222,.16667,.01111,8421504],[-.13333,.16111,.15556,.01111,8421504],[.20556,.16111,.16667,.01111,8421504],[-.13333,.15,.15556,.01111,8421504],[.20556,.15,.16667,.01111,8421504],[-.13333,.13889,.15556,.01111,8421504],[.20556,.13889,.16667,.01111,8421504],[-.13333,.12778,.15556,.01111,8421504],[.20556,.12778,.16667,.01111,8421504],[-.13333,.11667,.15556,.01111,8421504],[.20556,.11667,.16667,.01111,8421504],[-.13333,.10556,.15556,.01111,8421504],[-.05,.10556,.01111,.01111,6316128],[.2,.10556,.15556,.01111,8421504],[-.13333,.09444,.15556,.01111,8421504],[-.05,.09444,.01111,.01111,6316128],[.11667,.09444,.01111,.01111,6316128],[.2,.09444,.15556,.01111,8421504],[-.13333,.08333,.15556,.01111,8421504],[-.05,.08333,.01111,.01111,6316128],[-.03889,.08333,.01111,.01111,4210752],[.11667,.08333,.01111,.01111,6316128],[.2,.08333,.15556,.01111,8421504],[-.13333,.07222,.15556,.01111,8421504],[-.04444,.07222,.02222,.01111,6316128],[.11111,.07222,.02222,.01111,6316128],[.2,.07222,.15556,.01111,8421504],[-.12778,.06111,.14444,.01111,8421504],[-.05,.06111,.01111,.01111,6316128],[-.03889,.06111,.01111,.01111,4210784],[-.02222,.06111,.02222,.01111,6316128],[.10556,.06111,.03333,.01111,6316128],[.2,.06111,.15556,.01111,8421504],[-.12778,.05,.14444,.01111,8421504],[-.05,.05,.01111,.01111,6316128],[-.03889,.05,.01111,.01111,4210784],[-.01111,.05,.04444,.01111,6316128],[.08333,.05,.03333,.01111,6316128],[.10556,.05,.01111,.01111,4210784],[.11667,.05,.01111,.01111,6316128],[.19444,.05,.14444,.01111,8421504],[-.12778,.03889,.14444,.01111,8421504],[-.05,.03889,.01111,.01111,6316128],[-.03889,.03889,.01111,.01111,4210784],[0,.03889,.06667,.01111,6316128],[.03889,.03889,.01111,.01111,4210784],[.07222,.03889,.05556,.01111,6316128],[.10556,.03889,.01111,.01111,4210784],[.11667,.03889,.01111,.01111,6316128],[.19444,.03889,.14444,.01111,8421504],[-.12222,.02778,.13333,.01111,8421504],[-.05,.02778,.01111,.01111,6316128],[-.03889,.02778,.01111,.01111,4210784],[-.02222,.02778,.02222,.01111,6316128],[.00556,.02778,.03333,.01111,4210784],[.03889,.02778,.03333,.01111,6316128],[.06667,.02778,.02222,.01111,4210784],[.08889,.02778,.02222,.01111,6316128],[.10556,.02778,.01111,.01111,4210784],[.11667,.02778,.01111,.01111,6316128],[.19444,.02778,.14444,.01111,8421504],[-.12222,.01667,.13333,.01111,8421504],[-.05,.01667,.01111,.01111,6316128],[-.03889,.01667,.01111,.01111,4210784],[.03333,.01667,.13333,.01111,6316128],[.10556,.01667,.01111,.01111,4210784],[.11667,.01667,.01111,.01111,6316128],[.18889,.01667,.13333,.01111,8421504],[-.11667,.00556,.12222,.01111,8421504],[-.05,.00556,.01111,.01111,6316128],[-.03889,.00556,.01111,.01111,4210784],[.03333,.00556,.13333,.01111,6316128],[.10556,.00556,.01111,.01111,4210784],[.11667,.00556,.01111,.01111,6316128],[.18333,.00556,.12222,.01111,8421504],[-.11667,-.00556,.12222,.01111,8421504],[-.05,-.00556,.01111,.01111,6316128],[-.03889,-.00556,.01111,.01111,4210784],[.03333,-.00556,.13333,.01111,6316128],[.10556,-.00556,.01111,.01111,4210784],[.11667,-.00556,.01111,.01111,6316128],[.18333,-.00556,.12222,.01111,8421504],[-.11111,-.01667,.11111,.01111,8421504],[-.05,-.01667,.01111,.01111,6316128],[-.03889,-.01667,.01111,.01111,4210784],[.03333,-.01667,.13333,.01111,6316128],[.10556,-.01667,.01111,.01111,4210784],[.11667,-.01667,.01111,.01111,6316128],[.17778,-.01667,.11111,.01111,8421504],[-.10556,-.02778,.1,.01111,8421504],[-.05,-.02778,.01111,.01111,6316128],[-.03889,-.02778,.01111,.01111,4210784],[.03333,-.02778,.13333,.01111,6316128],[.10556,-.02778,.01111,.01111,4210784],[.11667,-.02778,.01111,.01111,6316128],[.17222,-.02778,.1,.01111,8421504],[-.1,-.03889,.08889,.01111,8421504],[-.05,-.03889,.01111,.01111,6316128],[-.03889,-.03889,.01111,.01111,4210784],[.03333,-.03889,.13333,.01111,6316128],[.10556,-.03889,.01111,.01111,4210784],[.11667,-.03889,.01111,.01111,6316128],[.16667,-.03889,.08889,.01111,8421504],[-.09444,-.05,.07778,.01111,8421504],[-.05,-.05,.01111,.01111,6316128],[-.03889,-.05,.01111,.01111,4210784],[.03333,-.05,.13333,.01111,6316128],[.10556,-.05,.01111,.01111,4210784],[.11667,-.05,.01111,.01111,6316128],[.16111,-.05,.07778,.01111,8421504],[-.08889,-.06111,.06667,.01111,8421504],[-.05,-.06111,.01111,.01111,6316128],[-.03889,-.06111,.01111,.01111,4210784],[.03333,-.06111,.13333,.01111,6316128],[.10556,-.06111,.01111,.01111,4210784],[.11667,-.06111,.01111,.01111,6316128],[.15556,-.06111,.06667,.01111,8421504],[-.08333,-.07222,.05556,.01111,8421504],[-.05,-.07222,.01111,.01111,6316128],[-.03889,-.07222,.01111,.01111,4210784],[.03333,-.07222,.13333,.01111,6316128],[.10556,-.07222,.01111,.01111,4210784],[.11667,-.07222,.01111,.01111,6316128],[.15,-.07222,.05556,.01111,8421504],[-.07222,-.08333,.03333,.01111,8421504],[-.05,-.08333,.01111,.01111,6316128],[-.03889,-.08333,.01111,.01111,4210784],[.03333,-.08333,.13333,.01111,6316128],[.10556,-.08333,.01111,.01111,4210784],[.11667,-.08333,.01111,.01111,6316128],[.13889,-.08333,.03333,.01111,8421504],[-.06111,-.09444,.01111,.01111,8421504],[-.02778,-.09444,.05556,.01111,6316128],[.00556,-.09444,.01111,.01111,4210784],[.03333,-.09444,.04444,.01111,6316128],[.06111,-.09444,.01111,.01111,4210784],[.07222,-.09444,.01111,.01111,6316128],[.08333,-.09444,.01111,.01111,4210784],[.10556,-.09444,.03333,.01111,6316128],[.13333,-.09444,.02222,.01111,8421504],[.03333,-.10556,.15556,.01111,6316128],[.03333,-.11667,.06667,.01111,6316128],[-.41667,-.20556,.16667,.01111,2105376],[-.13333,-.20556,.04444,.01111,2105376],[-.04444,-.20556,.04444,.01111,2105376],[-.41111,-.21667,.17778,.01111,2105376],[-.13333,-.21667,.04444,.01111,2105376],[-.04444,-.21667,.04444,.01111,2105376],[-.41111,-.22778,.17778,.01111,2105376],[-.13333,-.22778,.04444,.01111,2105376],[-.04444,-.22778,.04444,.01111,2105376],[-.41111,-.23889,.04444,.01111,2105376],[-.13333,-.23889,.04444,.01111,2105376],[-.04444,-.23889,.04444,.01111,2105376],[-.41111,-.25,.04444,.01111,2105376],[-.13333,-.25,.04444,.01111,2105376],[-.04444,-.25,.04444,.01111,2105376],[-.41111,-.26111,.04444,.01111,2105376],[-.26667,-.26111,.11111,.01111,2105376],[-.13333,-.26111,.04444,.01111,2105376],[-.04444,-.26111,.04444,.01111,2105376],[.05556,-.26111,.04444,.01111,2105376],[.17222,-.26111,.1,.01111,2105376],[.38333,-.26111,.18889,.01111,2105376],[-.41111,-.27222,.04444,.01111,2105376],[-.26667,-.27222,.13333,.01111,2105376],[-.13333,-.27222,.04444,.01111,2105376],[-.04444,-.27222,.04444,.01111,2105376],[.04444,-.27222,.04444,.01111,2105376],[.17778,-.27222,.13333,.01111,2105376],[.38889,-.27222,.2,.01111,2105376],[-.41111,-.28333,.04444,.01111,2105376],[-.26111,-.28333,.14444,.01111,2105376],[-.13333,-.28333,.04444,.01111,2105376],[-.04444,-.28333,.04444,.01111,2105376],[.03333,-.28333,.04444,.01111,2105376],[.17222,-.28333,.14444,.01111,2105376],[.39444,-.28333,.21111,.01111,2105376],[-.41111,-.29444,.04444,.01111,2105376],[-.31111,-.29444,.04444,.01111,2105376],[-.21111,-.29444,.04444,.01111,2105376],[-.13333,-.29444,.04444,.01111,2105376],[-.04444,-.29444,.04444,.01111,2105376],[.02222,-.29444,.04444,.01111,2105376],[.12778,-.29444,.05556,.01111,2105376],[.22222,-.29444,.04444,.01111,2105376],[.31111,-.29444,.04444,.01111,2105376],[.39444,-.29444,.05556,.01111,2105376],[.47222,-.29444,.05556,.01111,2105376],[-.41111,-.30556,.04444,.01111,2105376],[-.31111,-.30556,.04444,.01111,2105376],[-.21111,-.30556,.04444,.01111,2105376],[-.13333,-.30556,.04444,.01111,2105376],[-.04444,-.30556,.04444,.01111,2105376],[.01667,-.30556,.05556,.01111,2105376],[.12222,-.30556,.04444,.01111,2105376],[.22222,-.30556,.04444,.01111,2105376],[.31111,-.30556,.04444,.01111,2105376],[.38889,-.30556,.04444,.01111,2105376],[.47778,-.30556,.04444,.01111,2105376],[-.41111,-.31667,.04444,.01111,2105376],[-.31111,-.31667,.04444,.01111,2105376],[-.21667,-.31667,.05556,.01111,2105376],[-.13333,-.31667,.04444,.01111,2105376],[-.04444,-.31667,.04444,.01111,2105376],[.01111,-.31667,.04444,.01111,2105376],[.12222,-.31667,.04444,.01111,2105376],[.22222,-.31667,.04444,.01111,2105376],[.31111,-.31667,.04444,.01111,2105376],[.39444,-.31667,.05556,.01111,2105376],[.47778,-.31667,.04444,.01111,2105376],[-.41111,-.32778,.04444,.01111,2105376],[-.26111,-.32778,.14444,.01111,2105376],[-.13333,-.32778,.04444,.01111,2105376],[-.02222,-.32778,.08889,.01111,2105376],[.12222,-.32778,.04444,.01111,2105376],[.22222,-.32778,.04444,.01111,2105376],[.31111,-.32778,.04444,.01111,2105376],[.39444,-.32778,.05556,.01111,2105376],[.47778,-.32778,.04444,.01111,2105376],[-.41111,-.33889,.04444,.01111,2105376],[-.26111,-.33889,.14444,.01111,2105376],[-.13333,-.33889,.04444,.01111,2105376],[-.01667,-.33889,.1,.01111,2105376],[.12222,-.33889,.04444,.01111,2105376],[.22222,-.33889,.04444,.01111,2105376],[.31111,-.33889,.04444,.01111,2105376],[.39444,-.33889,.05556,.01111,2105376],[.47778,-.33889,.04444,.01111,2105376],[-.41111,-.35,.04444,.01111,2105376],[-.26667,-.35,.13333,.01111,2105376],[-.13333,-.35,.04444,.01111,2105376],[-.04444,-.35,.04444,.01111,2105376],[.01111,-.35,.04444,.01111,2105376],[.12222,-.35,.04444,.01111,2105376],[.22222,-.35,.04444,.01111,2105376],[.31111,-.35,.04444,.01111,2105376],[.39444,-.35,.05556,.01111,2105376],[.47778,-.35,.04444,.01111,2105376],[-.41111,-.36111,.04444,.01111,2105376],[-.31111,-.36111,.04444,.01111,2105376],[-.13333,-.36111,.04444,.01111,2105376],[-.04444,-.36111,.04444,.01111,2105376],[.01667,-.36111,.05556,.01111,2105376],[.12222,-.36111,.04444,.01111,2105376],[.22222,-.36111,.04444,.01111,2105376],[.31111,-.36111,.04444,.01111,2105376],[.39444,-.36111,.05556,.01111,2105376],[.47778,-.36111,.04444,.01111,2105376],[-.41111,-.37222,.04444,.01111,2105376],[-.31111,-.37222,.04444,.01111,2105376],[-.13333,-.37222,.04444,.01111,2105376],[-.04444,-.37222,.04444,.01111,2105376],[.02778,-.37222,.05556,.01111,2105376],[.12222,-.37222,.04444,.01111,2105376],[.22222,-.37222,.04444,.01111,2105376],[.31111,-.37222,.04444,.01111,2105376],[.39444,-.37222,.05556,.01111,2105376],[.47778,-.37222,.04444,.01111,2105376],[-.41111,-.38333,.04444,.01111,2105376],[-.30556,-.38333,.05556,.01111,2105376],[-.13333,-.38333,.04444,.01111,2105376],[-.04444,-.38333,.04444,.01111,2105376],[.03333,-.38333,.04444,.01111,2105376],[.12778,-.38333,.05556,.01111,2105376],[.21667,-.38333,.05556,.01111,2105376],[.31111,-.38333,.04444,.01111,2105376],[.39444,-.38333,.05556,.01111,2105376],[.47778,-.38333,.04444,.01111,2105376],[-.41111,-.39444,.04444,.01111,2105376],[-.26111,-.39444,.14444,.01111,2105376],[-.13333,-.39444,.04444,.01111,2105376],[-.04444,-.39444,.04444,.01111,2105376],[.03889,-.39444,.05556,.01111,2105376],[.17222,-.39444,.14444,.01111,2105376],[.31111,-.39444,.04444,.01111,2105376],[.38889,-.39444,.04444,.01111,2105376],[.47778,-.39444,.04444,.01111,2105376],[-.41111,-.40556,.04444,.01111,2105376],[-.25556,-.40556,.13333,.01111,2105376],[-.13333,-.40556,.04444,.01111,2105376],[-.04444,-.40556,.04444,.01111,2105376],[.05,-.40556,.05556,.01111,2105376],[.17222,-.40556,.12222,.01111,2105376],[.31111,-.40556,.04444,.01111,2105376],[.39444,-.40556,.05556,.01111,2105376],[.47778,-.40556,.04444,.01111,2105376],[-.41111,-.41667,.04444,.01111,2105376],[-.25,-.41667,.12222,.01111,2105376],[-.12778,-.41667,.03333,.01111,2105376],[-.05,-.41667,.03333,.01111,2105376],[.05556,-.41667,.04444,.01111,2105376],[.17222,-.41667,.1,.01111,2105376],[.31111,-.41667,.04444,.01111,2105376],[.39444,-.41667,.03333,.01111,2105376],[.47778,-.41667,.04444,.01111,2105376],[-.42222,-.46111,.02222,.01111,2105376],[-.35,-.46111,.01111,.01111,2105376],[-.17778,-.46111,.02222,.01111,2105376],[.27778,-.46111,.02222,.01111,2105376],[.34444,-.46111,.02222,.01111,2105376],[-.42222,-.47222,.02222,.01111,2105376],[-.35,-.47222,.01111,.01111,4202528],[-.33889,-.47222,.01111,.01111,2105376],[-.17778,-.47222,.02222,.01111,2105376],[.27778,-.47222,.02222,.01111,2105376],[.34444,-.47222,.02222,.01111,2105376],[-.42222,-.48333,.02222,.01111,2105376],[-.34444,-.48333,.02222,.01111,2105376],[.34444,-.48333,.02222,.01111,2105376],[-.42222,-.49444,.02222,.01111,2105376],[-.34444,-.49444,.02222,.01111,2105376],[-.26667,-.49444,.06667,.01111,2105376],[-.17778,-.49444,.02222,.01111,2105376],[-.13889,-.49444,.01111,.01111,2105376],[-.12778,-.49444,.01111,.01111,4202528],[-.11667,-.49444,.01111,.01111,2105376],[-.05556,-.49444,.02222,.01111,2105376],[.01111,-.49444,.06667,.01111,2105376],[.11667,-.49444,.05556,.01111,2105376],[.2,-.49444,.06667,.01111,2105376],[.27778,-.49444,.02222,.01111,2105376],[.31667,-.49444,.01111,.01111,2105376],[.32778,-.49444,.01111,.01111,4202528],[.35,-.49444,.03333,.01111,2105376],[.37222,-.49444,.01111,.01111,4202528],[.38333,-.49444,.01111,.01111,2105376],[.43333,-.49444,.02222,.01111,2105376],[.48889,-.49444,.02222,.01111,2105376],[-.42222,-.50556,.02222,.01111,2105376],[-.34444,-.50556,.02222,.01111,2105376],[-.28333,-.50556,.03333,.01111,2105376],[-.23889,-.50556,.03333,.01111,2105376],[-.17778,-.50556,.02222,.01111,2105376],[-.12222,-.50556,.02222,.01111,2105376],[-.06667,-.50556,.02222,.01111,2105376],[-.01111,-.50556,.02222,.01111,2105376],[.03889,-.50556,.03333,.01111,2105376],[.10556,-.50556,.03333,.01111,2105376],[.17778,-.50556,.02222,.01111,2105376],[.27778,-.50556,.02222,.01111,2105376],[.35,-.50556,.03333,.01111,2105376],[.43333,-.50556,.02222,.01111,2105376],[.48889,-.50556,.02222,.01111,2105376],[-.42222,-.51667,.02222,.01111,2105376],[-.34444,-.51667,.02222,.01111,2105376],[-.28889,-.51667,.02222,.01111,2105376],[-.23333,-.51667,.02222,.01111,2105376],[-.17778,-.51667,.02222,.01111,2105376],[-.12222,-.51667,.02222,.01111,2105376],[-.06667,-.51667,.02222,.01111,2105376],[-.01111,-.51667,.02222,.01111,2105376],[.04444,-.51667,.02222,.01111,2105376],[.1,-.51667,.02222,.01111,2105376],[.17222,-.51667,.03333,.01111,2105376],[.27778,-.51667,.02222,.01111,2105376],[.34444,-.51667,.02222,.01111,2105376],[.43333,-.51667,.02222,.01111,2105376],[.48889,-.51667,.02222,.01111,2105376],[-.42222,-.52778,.02222,.01111,2105376],[-.34444,-.52778,.02222,.01111,2105376],[-.28889,-.52778,.02222,.01111,2105376],[-.23333,-.52778,.02222,.01111,2105376],[-.17778,-.52778,.02222,.01111,2105376],[-.11667,-.52778,.03333,.01111,2105376],[-.06667,-.52778,.02222,.01111,2105376],[.01667,-.52778,.07778,.01111,2105376],[.1,-.52778,.02222,.01111,2105376],[.2,-.52778,.06667,.01111,2105376],[.27778,-.52778,.02222,.01111,2105376],[.34444,-.52778,.02222,.01111,2105376],[.43333,-.52778,.02222,.01111,2105376],[.48889,-.52778,.02222,.01111,2105376],[-.42222,-.53889,.02222,.01111,2105376],[-.34444,-.53889,.02222,.01111,2105376],[-.28889,-.53889,.02222,.01111,2105376],[-.23333,-.53889,.02222,.01111,2105376],[-.17778,-.53889,.02222,.01111,2105376],[-.11111,-.53889,.02222,.01111,2105376],[-.07778,-.53889,.02222,.01111,2105376],[.01111,-.53889,.06667,.01111,2105376],[.1,-.53889,.02222,.01111,2105376],[.20556,-.53889,.05556,.01111,2105376],[.27778,-.53889,.02222,.01111,2105376],[.34444,-.53889,.02222,.01111,2105376],[.43333,-.53889,.02222,.01111,2105376],[.48889,-.53889,.02222,.01111,2105376],[-.42222,-.55,.02222,.01111,2105376],[-.35,-.55,.03333,.01111,2105376],[-.28889,-.55,.02222,.01111,2105376],[-.23333,-.55,.02222,.01111,2105376],[-.17778,-.55,.02222,.01111,2105376],[-.09444,-.55,.05556,.01111,2105376],[-.01111,-.55,.02222,.01111,2105376],[.1,-.55,.02222,.01111,2105376],[.22778,-.55,.03333,.01111,2105376],[.27778,-.55,.02222,.01111,2105376],[.34444,-.55,.02222,.01111,2105376],[.43333,-.55,.02222,.01111,2105376],[.48889,-.55,.02222,.01111,2105376],[-.38889,-.56111,.08889,.01111,2105376],[-.28889,-.56111,.02222,.01111,2105376],[-.23333,-.56111,.02222,.01111,2105376],[-.17778,-.56111,.02222,.01111,2105376],[-.08889,-.56111,.04444,.01111,2105376],[.01111,-.56111,.06667,.01111,2105376],[.09444,-.56111,.01111,.01111,4202528],[.10556,-.56111,.01111,.01111,2105376],[.2,-.56111,.06667,.01111,2105376],[.27778,-.56111,.02222,.01111,2105376],[.36111,-.56111,.05556,.01111,2105376],[.46111,-.56111,.07778,.01111,2105376],[-.38333,-.57222,.07778,.01111,2105376],[-.28889,-.57222,.02222,.01111,2105376],[-.23333,-.57222,.02222,.01111,2105376],[-.17778,-.57222,.02222,.01111,2105376],[-.09444,-.57222,.03333,.01111,2105376],[.01667,-.57222,.05556,.01111,2105376],[.09444,-.57222,.01111,.01111,2105376],[.19444,-.57222,.05556,.01111,2105376],[.27778,-.57222,.02222,.01111,2105376],[.36667,-.57222,.04444,.01111,2105376],[.46667,-.57222,.06667,.01111,2105376],[.48889,-.58333,.02222,.01111,2105376],[.46667,-.59444,.06667,.01111,2105376],[.45556,-.60556,.06667,.01111,2105376]]},"kb-bank":{ratio:1,spans:[[0,.49545,1,.00909,14737632],[0,.48636,1,.00909,14737632],[0,.47727,1,.00909,14737632],[0,.46818,1,.00909,14737632],[0,.45909,1,.00909,14737632],[0,.45,1,.00909,14737632],[0,.44091,1,.00909,14737632],[0,.43182,1,.00909,14737632],[0,.42273,1,.00909,14737632],[0,.41364,1,.00909,14737632],[0,.40455,1,.00909,14737632],[0,.39545,1,.00909,14737632],[0,.38636,1,.00909,14737632],[0,.37727,1,.00909,14737632],[0,.36818,1,.00909,14737632],[0,.35909,1,.00909,14737632],[0,.35,1,.00909,14737632],[0,.34091,1,.00909,14737632],[0,.33182,1,.00909,14737632],[0,.32273,1,.00909,14737632],[0,.31364,1,.00909,14737632],[0,.30455,1,.00909,14737632],[0,.29545,1,.00909,14737632],[0,.28636,1,.00909,14737632],[0,.27727,1,.00909,14737632],[0,.26818,1,.00909,14737632],[0,.25909,1,.00909,14737632],[0,.25,1,.00909,14737632],[0,.24091,1,.00909,14737632],[0,.23182,1,.00909,14737632],[0,.22273,1,.00909,14737632],[0,.21364,1,.00909,14737632],[0,.20455,1,.00909,14737632],[0,.19545,1,.00909,14737632],[0,.18636,1,.00909,14737632],[0,.17727,1,.00909,14737632],[0,.16818,1,.00909,14737632],[0,.15909,1,.00909,14737632],[0,.15,1,.00909,14737632],[0,.14091,1,.00909,14737632],[0,.13182,1,.00909,14737632],[0,.12273,1,.00909,14737632],[0,.11364,1,.00909,14737632],[0,.10455,1,.00909,14737632],[0,.09545,1,.00909,14737632],[0,.08636,1,.00909,14737632],[0,.07727,1,.00909,14737632],[-.44091,.06818,.11818,.00909,14737632],[-.37727,.06818,.00909,.00909,14737600],[.06364,.06818,.87273,.00909,14737632],[-.44545,.05909,.10909,.00909,14737632],[-.38636,.05909,.00909,.00909,14721088],[-.37727,.05909,.00909,.00909,14721056],[-.35,.05909,.04545,.00909,14737632],[-.32273,.05909,.00909,.00909,14737568],[-.31364,.05909,.00909,.00909,14729344],[.09545,.05909,.80909,.00909,14737632],[-.44545,.05,.10909,.00909,14737632],[-.38636,.05,.00909,.00909,14721024],[-.37727,.05,.00909,.00909,14729312],[-.35455,.05,.03636,.00909,14737632],[-.33182,.05,.00909,.00909,14729280],[-.32273,.05,.00909,.00909,14721024],[-.31364,.05,.00909,.00909,14729312],[-.26364,.05,.09091,.00909,14737632],[-.21364,.05,.00909,.00909,12632256],[-.18636,.05,.04545,.00909,14737632],[-.15455,.05,.01818,.00909,12632256],[-.13636,.05,.01818,.00909,14737632],[-.1,.05,.05455,.00909,12632256],[-.04091,.05,.06364,.00909,14737632],[-.00455,.05,.00909,.00909,14729408],[.02273,.05,.04545,.00909,12632256],[.1,.05,.10909,.00909,14737632],[.15909,.05,.00909,.00909,12632256],[.26364,.05,.2,.00909,14737632],[.36818,.05,.00909,.00909,12632256],[.43636,.05,.12727,.00909,14737632],[-.47273,.04091,.05455,.00909,14737632],[-.44091,.04091,.00909,.00909,14737600],[-.41818,.04091,.03636,.00909,14737632],[-.39545,.04091,.00909,.00909,14737568],[-.38636,.04091,.00909,.00909,14721024],[-.37727,.04091,.00909,.00909,14729344],[-.36364,.04091,.01818,.00909,14737632],[-.35,.04091,.00909,.00909,14737568],[-.33636,.04091,.01818,.00909,14721024],[-.32273,.04091,.00909,.00909,14737568],[-.27273,.04091,.09091,.00909,14737632],[-.22273,.04091,.00909,.00909,10526880],[-.21364,.04091,.00909,.00909,6316096],[-.19091,.04091,.03636,.00909,14737632],[-.16818,.04091,.00909,.00909,10526848],[-.15909,.04091,.00909,.00909,6307904],[-.15,.04091,.00909,.00909,10526880],[-.13636,.04091,.01818,.00909,14737632],[-.12273,.04091,.00909,.00909,8413280],[-.11364,.04091,.00909,.00909,6316096],[-.09545,.04091,.02727,.00909,8421472],[-.07727,.04091,.00909,.00909,8413280],[-.06818,.04091,.00909,.00909,6316096],[-.05909,.04091,.00909,.00909,10518656],[-.03182,.04091,.04545,.00909,14737632],[-.00455,.04091,.00909,.00909,8421504],[.00455,.04091,.00909,.00909,6307904],[.02727,.04091,.03636,.00909,6316128],[.05,.04091,.00909,.00909,6316096],[.05909,.04091,.00909,.00909,12632224],[.10455,.04091,.08182,.00909,14737632],[.15,.04091,.00909,.00909,12632256],[.15909,.04091,.00909,.00909,6307904],[.16818,.04091,.00909,.00909,14737600],[.26818,.04091,.19091,.00909,14737632],[.36818,.04091,.00909,.00909,6316096],[.37727,.04091,.00909,.00909,10526848],[.44091,.04091,.11818,.00909,14737632],[-.47273,.03182,.05455,.00909,14737632],[-.44091,.03182,.00909,.00909,14721056],[-.43182,.03182,.00909,.00909,14721024],[-.42273,.03182,.00909,.00909,14729344],[-.40909,.03182,.01818,.00909,14737632],[-.39545,.03182,.00909,.00909,14729344],[-.38636,.03182,.00909,.00909,14721024],[-.37727,.03182,.00909,.00909,14737568],[-.36818,.03182,.00909,.00909,14737600],[-.35909,.03182,.00909,.00909,14721056],[-.35,.03182,.00909,.00909,14721024],[-.34091,.03182,.00909,.00909,14729312],[-.28182,.03182,.10909,.00909,14737632],[-.22273,.03182,.00909,.00909,10526880],[-.21364,.03182,.00909,.00909,6316128],[-.19545,.03182,.02727,.00909,14737632],[-.17727,.03182,.00909,.00909,8421504],[-.16818,.03182,.00909,.00909,6316096],[-.15909,.03182,.00909,.00909,12632256],[-.14091,.03182,.02727,.00909,14737632],[-.12273,.03182,.00909,.00909,8413280],[-.11364,.03182,.00909,.00909,10518656],[-.09091,.03182,.03636,.00909,14737632],[-.06818,.03182,.00909,.00909,12632256],[-.05909,.03182,.00909,.00909,6307904],[-.05,.03182,.00909,.00909,12632256],[-.02727,.03182,.03636,.00909,14737632],[-.00455,.03182,.00909,.00909,8421504],[.00455,.03182,.00909,.00909,6316128],[.02727,.03182,.03636,.00909,14737632],[.05,.03182,.00909,.00909,8421504],[.05909,.03182,.00909,.00909,6316128],[.10455,.03182,.08182,.00909,14737632],[.15,.03182,.00909,.00909,12632256],[.15909,.03182,.00909,.00909,6316096],[.33182,.03182,.33636,.00909,14737632],[-.47273,.02273,.05455,.00909,14737632],[-.44091,.02273,.00909,.00909,14737600],[-.43182,.02273,.00909,.00909,14729280],[-.42273,.02273,.00909,.00909,14721024],[-.41364,.02273,.00909,.00909,14721056],[-.40455,.02273,.00909,.00909,14737568],[-.39545,.02273,.00909,.00909,14729312],[-.38636,.02273,.00909,.00909,14721024],[-.37727,.02273,.00909,.00909,14729280],[-.36818,.02273,.00909,.00909,14721024],[-.35909,.02273,.00909,.00909,14729280],[-.35,.02273,.00909,.00909,14737600],[-.33636,.02273,.01818,.00909,14737632],[-.31818,.02273,.01818,.00909,14729344],[-.26818,.02273,.08182,.00909,14737632],[-.22273,.02273,.00909,.00909,10526880],[-.21364,.02273,.00909,.00909,6316096],[-.2,.02273,.01818,.00909,14737632],[-.18636,.02273,.00909,.00909,6316128],[-.17727,.02273,.00909,.00909,8413280],[-.15,.02273,.04545,.00909,14737632],[-.12273,.02273,.00909,.00909,8413280],[-.11364,.02273,.00909,.00909,10518656],[-.08636,.02273,.04545,.00909,14737632],[-.05909,.02273,.00909,.00909,6307904],[-.05,.02273,.00909,.00909,12632224],[-.02727,.02273,.03636,.00909,14737632],[-.00455,.02273,.00909,.00909,8421504],[.00455,.02273,.00909,.00909,6316128],[.02727,.02273,.03636,.00909,14737632],[.05,.02273,.00909,.00909,10526880],[.05909,.02273,.00909,.00909,6316096],[.06818,.02273,.00909,.00909,14737632],[.07727,.02273,.00909,.00909,12632256],[.08636,.02273,.00909,.00909,6316128],[.09545,.02273,.00909,.00909,14737600],[.10909,.02273,.01818,.00909,14737632],[.12273,.02273,.00909,.00909,10526880],[.13182,.02273,.00909,.00909,8413280],[.14091,.02273,.00909,.00909,14737632],[.15,.02273,.00909,.00909,12632256],[.15909,.02273,.00909,.00909,6307904],[.16818,.02273,.00909,.00909,14737600],[.18182,.02273,.01818,.00909,14737632],[.19545,.02273,.00909,.00909,10518656],[.20455,.02273,.00909,.00909,6316128],[.21364,.02273,.00909,.00909,12632256],[.22273,.02273,.00909,.00909,14737632],[.23182,.02273,.00909,.00909,10526880],[.24091,.02273,.00909,.00909,6316128],[.25,.02273,.00909,.00909,6316096],[.25909,.02273,.00909,.00909,6316128],[.26818,.02273,.00909,.00909,12632256],[.28182,.02273,.01818,.00909,14737632],[.30455,.02273,.02727,.00909,8421504],[.32273,.02273,.00909,.00909,6316096],[.33182,.02273,.00909,.00909,6316128],[.34091,.02273,.00909,.00909,10526880],[.35455,.02273,.01818,.00909,14737632],[.36818,.02273,.00909,.00909,8421504],[.37727,.02273,.00909,.00909,12624032],[.38636,.02273,.00909,.00909,14737632],[.4,.02273,.01818,.00909,10518656],[.41364,.02273,.00909,.00909,8421504],[.42273,.02273,.00909,.00909,6316128],[.43182,.02273,.00909,.00909,8413280],[.44091,.02273,.00909,.00909,12632256],[.47273,.02273,.05455,.00909,14737632],[-.46364,.01364,.07273,.00909,14737632],[-.42273,.01364,.00909,.00909,14737568],[-.41364,.01364,.00909,.00909,14721056],[-.39545,.01364,.02727,.00909,14721024],[-.37727,.01364,.00909,.00909,14721056],[-.36818,.01364,.00909,.00909,14737568],[-.34545,.01364,.03636,.00909,14737632],[-.32273,.01364,.00909,.00909,14721056],[-.31364,.01364,.00909,.00909,14729280],[-.26818,.01364,.08182,.00909,14737632],[-.22273,.01364,.00909,.00909,10526880],[-.21364,.01364,.00909,.00909,6316128],[-.20455,.01364,.00909,.00909,12632224],[-.19545,.01364,.00909,.00909,6316128],[-.18636,.01364,.00909,.00909,10518656],[-.15455,.01364,.05455,.00909,14737632],[-.12273,.01364,.00909,.00909,8413280],[-.11364,.01364,.00909,.00909,8421504],[-.10455,.01364,.00909,.00909,14737600],[-.09091,.01364,.01818,.00909,14729408],[-.07727,.01364,.00909,.00909,12632256],[-.06818,.01364,.00909,.00909,10518656],[-.05909,.01364,.00909,.00909,8421472],[-.03182,.01364,.04545,.00909,14737632],[-.00455,.01364,.00909,.00909,8421504],[.00455,.01364,.00909,.00909,6316128],[.01364,.01364,.00909,.00909,14729408],[.02727,.01364,.01818,.00909,14737632],[.04091,.01364,.00909,.00909,12632256],[.05,.01364,.00909,.00909,8413280],[.05909,.01364,.00909,.00909,10526848],[.06818,.01364,.00909,.00909,14737632],[.07727,.01364,.00909,.00909,12632256],[.08636,.01364,.00909,.00909,6307904],[.09545,.01364,.00909,.00909,12632256],[.10909,.01364,.01818,.00909,14737632],[.12273,.01364,.00909,.00909,10526880],[.13182,.01364,.00909,.00909,6316096],[.14091,.01364,.00909,.00909,14737632],[.15,.01364,.00909,.00909,12632256],[.15909,.01364,.00909,.00909,6307904],[.17273,.01364,.01818,.00909,14737632],[.18636,.01364,.00909,.00909,8421472],[.19545,.01364,.00909,.00909,6316096],[.20455,.01364,.00909,.00909,12632256],[.21364,.01364,.00909,.00909,14737632],[.22273,.01364,.00909,.00909,10526880],[.23182,.01364,.00909,.00909,6307904],[.24091,.01364,.00909,.00909,10526880],[.25,.01364,.00909,.00909,12632256],[.25909,.01364,.00909,.00909,8421504],[.26818,.01364,.00909,.00909,6307904],[.27727,.01364,.00909,.00909,12632256],[.28636,.01364,.00909,.00909,14737632],[.29545,.01364,.00909,.00909,8421472],[.30455,.01364,.00909,.00909,6316096],[.31364,.01364,.00909,.00909,10526880],[.32273,.01364,.00909,.00909,12632256],[.33182,.01364,.00909,.00909,10526848],[.34091,.01364,.00909,.00909,6307904],[.35,.01364,.00909,.00909,12632256],[.35909,.01364,.00909,.00909,14737632],[.36818,.01364,.00909,.00909,6316096],[.37727,.01364,.00909,.00909,10526848],[.38636,.01364,.00909,.00909,14737632],[.39545,.01364,.00909,.00909,8421472],[.40455,.01364,.00909,.00909,6307904],[.41364,.01364,.00909,.00909,10526848],[.42273,.01364,.00909,.00909,12632256],[.43182,.01364,.00909,.00909,8421472],[.44091,.01364,.00909,.00909,6316096],[.47273,.01364,.05455,.00909,14737632],[-.45455,.00455,.09091,.00909,14737632],[-.40455,.00455,.00909,.00909,14721056],[-.39091,.00455,.01818,.00909,14721024],[-.37727,.00455,.00909,.00909,14729312],[-.35,.00455,.04545,.00909,14737632],[-.32273,.00455,.00909,.00909,14721056],[-.31364,.00455,.00909,.00909,14729312],[-.30455,.00455,.00909,.00909,14729344],[-.29091,.00455,.01818,.00909,14721056],[-.27727,.00455,.00909,.00909,14729312],[-.25,.00455,.04545,.00909,14737632],[-.22273,.00455,.00909,.00909,10526880],[-.21364,.00455,.00909,.00909,6316128],[-.20455,.00455,.00909,.00909,8421504],[-.19545,.00455,.00909,.00909,6307904],[-.18636,.00455,.00909,.00909,12632256],[-.15455,.00455,.05455,.00909,14737632],[-.12273,.00455,.00909,.00909,8421472],[-.11364,.00455,.00909,.00909,6316128],[-.09545,.00455,.02727,.00909,8413280],[-.07727,.00455,.00909,.00909,6316128],[-.06818,.00455,.00909,.00909,6316096],[-.05909,.00455,.00909,.00909,12632256],[-.03182,.00455,.04545,.00909,14737632],[-.00455,.00455,.00909,.00909,8421504],[.00455,.00455,.00909,.00909,6316096],[.01364,.00455,.00909,.00909,6316128],[.02273,.00455,.00909,.00909,6316096],[.03182,.00455,.00909,.00909,6316128],[.04545,.00455,.01818,.00909,6316096],[.05909,.00455,.00909,.00909,12632256],[.06818,.00455,.00909,.00909,14737632],[.07727,.00455,.00909,.00909,12632256],[.08636,.00455,.00909,.00909,6316096],[.09545,.00455,.00909,.00909,14729408],[.10909,.00455,.01818,.00909,14737632],[.12273,.00455,.00909,.00909,10526880],[.13182,.00455,.00909,.00909,6316096],[.14091,.00455,.00909,.00909,14737632],[.15,.00455,.00909,.00909,12632256],[.15909,.00455,.00909,.00909,6316096],[.16818,.00455,.00909,.00909,12632256],[.17727,.00455,.00909,.00909,8421504],[.18636,.00455,.00909,.00909,6316128],[.19545,.00455,.00909,.00909,14737600],[.20909,.00455,.01818,.00909,14737632],[.22273,.00455,.00909,.00909,6316128],[.23182,.00455,.00909,.00909,10518656],[.25,.00455,.02727,.00909,14737632],[.26818,.00455,.00909,.00909,8413280],[.27727,.00455,.00909,.00909,8421504],[.28636,.00455,.00909,.00909,14737632],[.29545,.00455,.00909,.00909,8413280],[.30455,.00455,.00909,.00909,8421504],[.32273,.00455,.02727,.00909,14737632],[.34091,.00455,.00909,.00909,6316128],[.35,.00455,.00909,.00909,10526848],[.35909,.00455,.00909,.00909,14737632],[.36818,.00455,.00909,.00909,6316128],[.37727,.00455,.00909,.00909,10526880],[.38636,.00455,.00909,.00909,14737632],[.4,.00455,.01818,.00909,8421472],[.42273,.00455,.02727,.00909,14737632],[.44091,.00455,.00909,.00909,6316096],[.45,.00455,.00909,.00909,12624032],[.47727,.00455,.04545,.00909,14737632],[-.46364,-.00455,.07273,.00909,14737632],[-.42273,-.00455,.00909,.00909,14737568],[-.41364,-.00455,.00909,.00909,14721056],[-.40455,-.00455,.00909,.00909,14729280],[-.39545,-.00455,.00909,.00909,14721088],[-.38182,-.00455,.01818,.00909,14721024],[-.36818,-.00455,.00909,.00909,14721056],[-.35909,-.00455,.00909,.00909,14737600],[-.34091,-.00455,.02727,.00909,14737632],[-.32273,-.00455,.00909,.00909,14721056],[-.31364,-.00455,.00909,.00909,14721024],[-.30455,-.00455,.00909,.00909,14721056],[-.29091,-.00455,.01818,.00909,14737568],[-.27727,-.00455,.00909,.00909,14721024],[-.26818,-.00455,.00909,.00909,14729280],[-.24545,-.00455,.03636,.00909,14737632],[-.22273,-.00455,.00909,.00909,10526880],[-.21364,-.00455,.00909,.00909,6316096],[-.20455,-.00455,.00909,.00909,14737632],[-.19545,-.00455,.00909,.00909,10526880],[-.18636,-.00455,.00909,.00909,6307904],[-.17727,-.00455,.00909,.00909,10526880],[-.15,-.00455,.04545,.00909,14737632],[-.12273,-.00455,.00909,.00909,8413280],[-.11364,-.00455,.00909,.00909,8421504],[-.09091,-.00455,.03636,.00909,14737632],[-.06818,-.00455,.00909,.00909,12632224],[-.05909,-.00455,.00909,.00909,6316096],[-.05,-.00455,.00909,.00909,12624032],[-.02727,-.00455,.03636,.00909,14737632],[-.00455,-.00455,.00909,.00909,8421504],[.00455,-.00455,.00909,.00909,6316128],[.01364,-.00455,.00909,.00909,14737600],[.02727,-.00455,.01818,.00909,14737632],[.04091,-.00455,.00909,.00909,12632256],[.05,-.00455,.00909,.00909,8421504],[.05909,-.00455,.00909,.00909,6316096],[.06818,-.00455,.00909,.00909,14737632],[.07727,-.00455,.00909,.00909,12632256],[.08636,-.00455,.00909,.00909,6307904],[.09545,-.00455,.00909,.00909,14729408],[.10909,-.00455,.01818,.00909,14737632],[.12273,-.00455,.00909,.00909,10526880],[.13182,-.00455,.00909,.00909,6316096],[.14091,-.00455,.00909,.00909,14737632],[.15,-.00455,.00909,.00909,12632256],[.15909,-.00455,.00909,.00909,6316096],[.16818,-.00455,.00909,.00909,8421472],[.17727,-.00455,.00909,.00909,6307904],[.18636,-.00455,.00909,.00909,12632256],[.20455,-.00455,.02727,.00909,14737632],[.22273,-.00455,.00909,.00909,6316096],[.23182,-.00455,.00909,.00909,12624032],[.25,-.00455,.02727,.00909,14737632],[.26818,-.00455,.00909,.00909,10518656],[.27727,-.00455,.00909,.00909,8413280],[.28636,-.00455,.00909,.00909,14737632],[.29545,-.00455,.00909,.00909,8413280],[.30455,-.00455,.00909,.00909,8421504],[.32273,-.00455,.02727,.00909,14737632],[.34091,-.00455,.00909,.00909,8421472],[.35,-.00455,.00909,.00909,8421504],[.35909,-.00455,.00909,.00909,14737632],[.36818,-.00455,.00909,.00909,6316128],[.37727,-.00455,.00909,.00909,10526880],[.38636,-.00455,.00909,.00909,14737632],[.39545,-.00455,.00909,.00909,8413280],[.40455,-.00455,.00909,.00909,8421504],[.42273,-.00455,.02727,.00909,14737632],[.44091,-.00455,.00909,.00909,6316096],[.45,-.00455,.00909,.00909,10526880],[.47727,-.00455,.04545,.00909,14737632],[-.46818,-.01364,.06364,.00909,14737632],[-.43182,-.01364,.00909,.00909,14729280],[-.42273,-.01364,.00909,.00909,14721056],[-.41364,-.01364,.00909,.00909,14729376],[-.40455,-.01364,.00909,.00909,14737632],[-.39545,-.01364,.00909,.00909,14729312],[-.38636,-.01364,.00909,.00909,14721024],[-.37727,-.01364,.00909,.00909,14737568],[-.36818,-.01364,.00909,.00909,14721056],[-.35909,-.01364,.00909,.00909,14721024],[-.35,-.01364,.00909,.00909,14729344],[-.33636,-.01364,.01818,.00909,14737632],[-.31818,-.01364,.01818,.00909,14721024],[-.29545,-.01364,.02727,.00909,14737632],[-.27273,-.01364,.01818,.00909,14721056],[-.24545,-.01364,.03636,.00909,14737632],[-.22273,-.01364,.00909,.00909,10526880],[-.21364,-.01364,.00909,.00909,6316096],[-.2,-.01364,.01818,.00909,14737632],[-.18636,-.01364,.00909,.00909,10526880],[-.17727,-.01364,.00909,.00909,6307904],[-.16818,-.01364,.00909,.00909,10526880],[-.14545,-.01364,.03636,.00909,14737632],[-.12273,-.01364,.00909,.00909,8413280],[-.11364,-.01364,.00909,.00909,10518656],[-.08636,-.01364,.04545,.00909,14737632],[-.05455,-.01364,.01818,.00909,8421472],[-.02727,-.01364,.03636,.00909,14737632],[-.00455,-.01364,.00909,.00909,8421504],[.00455,-.01364,.00909,.00909,6316128],[.03182,-.01364,.04545,.00909,14737632],[.05909,-.01364,.00909,.00909,6307904],[.07273,-.01364,.01818,.00909,12632256],[.08636,-.01364,.00909,.00909,6307904],[.09545,-.01364,.00909,.00909,14729408],[.10909,-.01364,.01818,.00909,14737632],[.12273,-.01364,.00909,.00909,10526880],[.13182,-.01364,.00909,.00909,6316096],[.14091,-.01364,.00909,.00909,14737632],[.15,-.01364,.00909,.00909,12632256],[.15909,-.01364,.00909,.00909,6316096],[.16818,-.01364,.00909,.00909,12632256],[.17727,-.01364,.00909,.00909,8421504],[.18636,-.01364,.00909,.00909,6316128],[.20455,-.01364,.02727,.00909,14737632],[.22273,-.01364,.00909,.00909,6316096],[.23182,-.01364,.00909,.00909,10526880],[.25,-.01364,.02727,.00909,14737632],[.26818,-.01364,.00909,.00909,8421504],[.27727,-.01364,.00909,.00909,8413280],[.28636,-.01364,.00909,.00909,14737632],[.29545,-.01364,.00909,.00909,8413280],[.30455,-.01364,.00909,.00909,10518656],[.32273,-.01364,.02727,.00909,14737632],[.34091,-.01364,.00909,.00909,8421472],[.35,-.01364,.00909,.00909,8421504],[.35909,-.01364,.00909,.00909,14737632],[.36818,-.01364,.00909,.00909,6316128],[.37727,-.01364,.00909,.00909,10526880],[.38636,-.01364,.00909,.00909,14737632],[.39545,-.01364,.00909,.00909,8413280],[.40455,-.01364,.00909,.00909,8421504],[.42273,-.01364,.02727,.00909,14737632],[.44091,-.01364,.00909,.00909,6316096],[.45,-.01364,.00909,.00909,10526880],[.47727,-.01364,.04545,.00909,14737632],[-.47727,-.02273,.04545,.00909,14737632],[-.45,-.02273,.00909,.00909,14737600],[-.44091,-.02273,.00909,.00909,14721056],[-.43182,-.02273,.00909,.00909,14729312],[-.41364,-.02273,.02727,.00909,14737632],[-.39545,-.02273,.00909,.00909,14729312],[-.38636,-.02273,.00909,.00909,14721024],[-.37273,-.02273,.01818,.00909,14737632],[-.35909,-.02273,.00909,.00909,14729312],[-.35,-.02273,.00909,.00909,14721024],[-.34091,-.02273,.00909,.00909,14721056],[-.33182,-.02273,.00909,.00909,14737568],[-.32273,-.02273,.00909,.00909,14729280],[-.31364,-.02273,.00909,.00909,14729344],[-.3,-.02273,.01818,.00909,14737632],[-.28636,-.02273,.00909,.00909,14729344],[-.27727,-.02273,.00909,.00909,14721024],[-.26818,-.02273,.00909,.00909,14737568],[-.24545,-.02273,.03636,.00909,14737632],[-.22273,-.02273,.00909,.00909,10526880],[-.21364,-.02273,.00909,.00909,6316128],[-.19545,-.02273,.02727,.00909,14737632],[-.17727,-.02273,.00909,.00909,12624032],[-.16818,-.02273,.00909,.00909,6307904],[-.15909,-.02273,.00909,.00909,10518656],[-.14091,-.02273,.02727,.00909,14737632],[-.12273,-.02273,.00909,.00909,8413280],[-.11364,-.02273,.00909,.00909,10518656],[-.08636,-.02273,.04545,.00909,14737632],[-.05909,-.02273,.00909,.00909,6316128],[-.05,-.02273,.00909,.00909,8421504],[-.02727,-.02273,.03636,.00909,14737632],[-.00455,-.02273,.00909,.00909,8421504],[.00455,-.02273,.00909,.00909,6316128],[.02727,-.02273,.03636,.00909,14737632],[.05,-.02273,.00909,.00909,10526880],[.05909,-.02273,.00909,.00909,6307904],[.06818,-.02273,.00909,.00909,12632256],[.07727,-.02273,.00909,.00909,14737632],[.08636,-.02273,.00909,.00909,6307904],[.09545,-.02273,.00909,.00909,10526880],[.10909,-.02273,.01818,.00909,14737632],[.12273,-.02273,.00909,.00909,8421472],[.13182,-.02273,.00909,.00909,6316128],[.14091,-.02273,.00909,.00909,14737632],[.15,-.02273,.00909,.00909,12632256],[.15909,-.02273,.00909,.00909,6316096],[.17273,-.02273,.01818,.00909,14737632],[.18636,-.02273,.00909,.00909,8413280],[.19545,-.02273,.00909,.00909,6316128],[.20909,-.02273,.01818,.00909,14737632],[.22273,-.02273,.00909,.00909,8421504],[.23182,-.02273,.00909,.00909,6316128],[.24545,-.02273,.01818,.00909,14737632],[.25909,-.02273,.00909,.00909,12632256],[.26818,-.02273,.00909,.00909,6307904],[.27727,-.02273,.00909,.00909,10526880],[.28636,-.02273,.00909,.00909,14737632],[.29545,-.02273,.00909,.00909,8421472],[.30455,-.02273,.00909,.00909,8413280],[.32273,-.02273,.02727,.00909,14737632],[.34091,-.02273,.00909,.00909,6307904],[.35,-.02273,.00909,.00909,10526880],[.35909,-.02273,.00909,.00909,14737632],[.36818,-.02273,.00909,.00909,6316128],[.37727,-.02273,.00909,.00909,10526880],[.38636,-.02273,.00909,.00909,14737632],[.39545,-.02273,.00909,.00909,8421472],[.40455,-.02273,.00909,.00909,8421504],[.42273,-.02273,.02727,.00909,14737632],[.44091,-.02273,.00909,.00909,6316096],[.45,-.02273,.00909,.00909,10526880],[.47727,-.02273,.04545,.00909,14737632],[-.45,-.03182,.1,.00909,14737632],[-.39545,-.03182,.00909,.00909,14729312],[-.38636,-.03182,.00909,.00909,14721024],[-.37727,-.03182,.00909,.00909,14737600],[-.36364,-.03182,.01818,.00909,14737632],[-.35,-.03182,.00909,.00909,14737600],[-.34091,-.03182,.00909,.00909,14729280],[-.33182,-.03182,.00909,.00909,14721024],[-.32273,-.03182,.00909,.00909,14729312],[-.31364,-.03182,.00909,.00909,14737568],[-.30455,-.03182,.00909,.00909,14729312],[-.29091,-.03182,.01818,.00909,14721056],[-.27727,-.03182,.00909,.00909,14737568],[-.25,-.03182,.04545,.00909,14737632],[-.22273,-.03182,.00909,.00909,10526880],[-.21364,-.03182,.00909,.00909,6307904],[-.19091,-.03182,.03636,.00909,14737632],[-.16818,-.03182,.00909,.00909,12632256],[-.15909,-.03182,.00909,.00909,6307904],[-.15,-.03182,.00909,.00909,8421472],[-.13636,-.03182,.01818,.00909,14737632],[-.11818,-.03182,.01818,.00909,6316128],[-.10455,-.03182,.00909,.00909,10526848],[-.09091,-.03182,.01818,.00909,10518656],[-.07727,-.03182,.00909,.00909,8421504],[-.06364,-.03182,.01818,.00909,6316128],[-.05,-.03182,.00909,.00909,14729408],[-.02727,-.03182,.03636,.00909,14737632],[-.00455,-.03182,.00909,.00909,8421504],[.00455,-.03182,.00909,.00909,6307904],[.02273,-.03182,.02727,.00909,8421504],[.04091,-.03182,.00909,.00909,8413280],[.05,-.03182,.00909,.00909,6307904],[.05909,-.03182,.00909,.00909,8421504],[.07273,-.03182,.01818,.00909,14737632],[.08636,-.03182,.00909,.00909,8421504],[.09545,-.03182,.00909,.00909,6307904],[.10455,-.03182,.00909,.00909,8421472],[.11364,-.03182,.00909,.00909,8413280],[.12727,-.03182,.01818,.00909,6316096],[.14091,-.03182,.00909,.00909,14737632],[.15,-.03182,.00909,.00909,12632256],[.15909,-.03182,.00909,.00909,6307904],[.16818,-.03182,.00909,.00909,14729408],[.18182,-.03182,.01818,.00909,14737632],[.19545,-.03182,.00909,.00909,6316128],[.20455,-.03182,.00909,.00909,6316096],[.21364,-.03182,.00909,.00909,14729408],[.22273,-.03182,.00909,.00909,14737632],[.23182,-.03182,.00909,.00909,6316128],[.24091,-.03182,.00909,.00909,6316096],[.25,-.03182,.00909,.00909,8421472],[.25909,-.03182,.00909,.00909,6316096],[.26818,-.03182,.00909,.00909,8421472],[.28182,-.03182,.01818,.00909,14737632],[.29545,-.03182,.00909,.00909,8421472],[.30455,-.03182,.00909,.00909,6316096],[.31364,-.03182,.00909,.00909,6316128],[.32273,-.03182,.00909,.00909,8421472],[.33182,-.03182,.00909,.00909,6316096],[.34091,-.03182,.00909,.00909,8413280],[.35455,-.03182,.01818,.00909,14737632],[.36818,-.03182,.00909,.00909,6316096],[.37727,-.03182,.00909,.00909,10526848],[.38636,-.03182,.00909,.00909,14737632],[.39545,-.03182,.00909,.00909,8413280],[.40455,-.03182,.00909,.00909,8421504],[.42273,-.03182,.02727,.00909,14737632],[.44091,-.03182,.00909,.00909,6307904],[.45,-.03182,.00909,.00909,10526880],[.47727,-.03182,.04545,.00909,14737632],[-.45,-.04091,.1,.00909,14737632],[-.39545,-.04091,.00909,.00909,14729344],[-.38636,-.04091,.00909,.00909,14721024],[-.37727,-.04091,.00909,.00909,14737600],[-.35455,-.04091,.03636,.00909,14737632],[-.33182,-.04091,.00909,.00909,14737568],[-.32273,-.04091,.00909,.00909,14721056],[-.31364,-.04091,.00909,.00909,14721024],[-.30455,-.04091,.00909,.00909,14729312],[-.29545,-.04091,.00909,.00909,14737568],[-.25909,-.04091,.06364,.00909,14737632],[-.22273,-.04091,.00909,.00909,12632256],[-.21364,-.04091,.00909,.00909,10526880],[-.18636,-.04091,.04545,.00909,14737632],[-.15909,-.04091,.00909,.00909,12632256],[-.15,-.04091,.00909,.00909,10526848],[-.14091,-.04091,.00909,.00909,12632256],[-.13182,-.04091,.00909,.00909,14737632],[-.12273,-.04091,.00909,.00909,12624032],[-.09545,-.04091,.04545,.00909,10526880],[-.06818,-.04091,.00909,.00909,12632224],[-.03636,-.04091,.05455,.00909,14737632],[-.00455,-.04091,.00909,.00909,12632256],[.02273,-.04091,.04545,.00909,10526880],[.05,-.04091,.00909,.00909,12632256],[.07273,-.04091,.03636,.00909,14737632],[.09545,-.04091,.00909,.00909,12632224],[.10455,-.04091,.00909,.00909,10526848],[.11818,-.04091,.01818,.00909,12632256],[.13182,-.04091,.00909,.00909,12632224],[.14545,-.04091,.01818,.00909,14737632],[.15909,-.04091,.00909,.00909,10526880],[.18182,-.04091,.03636,.00909,14737632],[.20455,-.04091,.00909,.00909,10526880],[.21364,-.04091,.00909,.00909,12624032],[.22727,-.04091,.01818,.00909,14737632],[.24091,-.04091,.00909,.00909,10526880],[.25,-.04091,.00909,.00909,10526848],[.25909,-.04091,.00909,.00909,12632224],[.27727,-.04091,.02727,.00909,14737632],[.29545,-.04091,.00909,.00909,8413280],[.30455,-.04091,.00909,.00909,10518656],[.31364,-.04091,.00909,.00909,12632256],[.32273,-.04091,.00909,.00909,10526848],[.33182,-.04091,.00909,.00909,10526880],[.35,-.04091,.02727,.00909,14737632],[.36818,-.04091,.00909,.00909,10526880],[.37727,-.04091,.00909,.00909,12632256],[.38636,-.04091,.00909,.00909,14737632],[.39545,-.04091,.00909,.00909,12624032],[.40455,-.04091,.00909,.00909,12632256],[.42273,-.04091,.02727,.00909,14737632],[.44091,-.04091,.00909,.00909,10526880],[.45,-.04091,.00909,.00909,12632256],[.47727,-.04091,.04545,.00909,14737632],[-.45,-.05,.1,.00909,14737632],[-.39545,-.05,.00909,.00909,14737600],[-.38636,-.05,.00909,.00909,14721024],[-.37727,-.05,.00909,.00909,14737568],[-.04091,-.05,.66364,.00909,14737632],[.29545,-.05,.00909,.00909,8413280],[.30455,-.05,.00909,.00909,8421504],[.40455,-.05,.19091,.00909,14737632],[-.44545,-.05909,.10909,.00909,14737632],[-.38636,-.05909,.00909,.00909,14721056],[-.37727,-.05909,.00909,.00909,14737568],[-.04091,-.05909,.66364,.00909,14737632],[.29545,-.05909,.00909,.00909,10518656],[.30455,-.05909,.00909,.00909,12632256],[.40455,-.05909,.19091,.00909,14737632],[0,-.06818,1,.00909,14737632],[0,-.07727,1,.00909,14737632],[0,-.08636,1,.00909,14737632],[0,-.09545,1,.00909,14737632],[0,-.10455,1,.00909,14737632],[0,-.11364,1,.00909,14737632],[0,-.12273,1,.00909,14737632],[0,-.13182,1,.00909,14737632],[0,-.14091,1,.00909,14737632],[0,-.15,1,.00909,14737632],[0,-.15909,1,.00909,14737632],[0,-.16818,1,.00909,14737632],[0,-.17727,1,.00909,14737632],[0,-.18636,1,.00909,14737632],[0,-.19545,1,.00909,14737632],[0,-.20455,1,.00909,14737632],[0,-.21364,1,.00909,14737632],[0,-.22273,1,.00909,14737632],[0,-.23182,1,.00909,14737632],[0,-.24091,1,.00909,14737632],[0,-.25,1,.00909,14737632],[0,-.25909,1,.00909,14737632],[0,-.26818,1,.00909,14737632],[0,-.27727,1,.00909,14737632],[0,-.28636,1,.00909,14737632],[0,-.29545,1,.00909,14737632],[0,-.30455,1,.00909,14737632],[0,-.31364,1,.00909,14737632],[0,-.32273,1,.00909,14737632],[0,-.33182,1,.00909,14737632],[0,-.34091,1,.00909,14737632],[0,-.35,1,.00909,14737632],[0,-.35909,1,.00909,14737632],[0,-.36818,1,.00909,14737632],[0,-.37727,1,.00909,14737632],[0,-.38636,1,.00909,14737632],[0,-.39545,1,.00909,14737632],[0,-.40455,1,.00909,14737632],[0,-.41364,1,.00909,14737632],[0,-.42273,1,.00909,14737632],[0,-.43182,1,.00909,14737632],[0,-.44091,1,.00909,14737632],[0,-.45,1,.00909,14737632],[0,-.45909,1,.00909,14737632],[0,-.46818,1,.00909,14737632],[0,-.47727,1,.00909,14737632],[0,-.48636,1,.00909,14737632],[0,-.49545,1,.00909,14737632]]},mediarumu:{ratio:.6125,spans:[[-.22187,.30312,.00625,.00625,6332512],[-.25312,.29688,.00625,.00625,8437856],[-.24375,.29688,.0125,.00625,12640384],[-.225,.29688,.025,.00625,12640352],[-.20938,.29688,.00625,.00625,14737536],[-.20312,.29688,.00625,.00625,12640384],[-.19687,.29688,.00625,.00625,12640352],[-.19062,.29688,.00625,.00625,10535008],[-.27187,.29063,.00625,.00625,12640384],[-.26562,.29063,.00625,.00625,10535008],[-.25938,.29063,.00625,.00625,14737536],[-.25312,.29063,.00625,.00625,12640384],[-.22187,.29063,.05625,.00625,12640352],[-.1875,.29063,.0125,.00625,12640384],[-.17813,.29063,.00625,.00625,10535008],[-.275,.28437,.0125,.00625,12640384],[-.225,.28437,.0875,.00625,12640352],[-.17188,.28437,.01875,.00625,12640384],[-.29063,.27813,.00625,.00625,8429664],[-.28437,.27813,.00625,.00625,12640384],[-.27813,.27813,.00625,.00625,14737504],[-.23125,.27813,.0875,.00625,12640352],[-.18438,.27813,.00625,.00625,14737504],[-.175,.27813,.0125,.00625,12640352],[-.1625,.27813,.0125,.00625,12640384],[-.29688,.27187,.00625,.00625,8437856],[-.29063,.27187,.00625,.00625,12640384],[-.2375,.27187,.1,.00625,12640352],[-.18125,.27187,.0125,.00625,14737504],[-.16562,.27187,.01875,.00625,12640352],[-.15313,.27187,.00625,.00625,12640384],[-.30312,.26562,.00625,.00625,8437856],[-.29688,.26562,.00625,.00625,12640384],[-.29063,.26562,.00625,.00625,14737504],[-.21875,.26562,.1375,.00625,12640352],[-.14688,.26562,.00625,.00625,12640384],[-.30312,.25938,.00625,.00625,12640384],[-.29688,.25938,.00625,.00625,12640352],[-.29063,.25938,.00625,.00625,14737504],[-.21875,.25938,.1375,.00625,12640352],[-.14688,.25938,.00625,.00625,14737536],[-.14062,.25938,.00625,.00625,10543232],[-.30625,.25312,.0125,.00625,12640384],[-.22187,.25312,.15625,.00625,12640352],[-.14062,.25312,.00625,.00625,12640384],[-.13437,.25312,.00625,.00625,10543232],[-.31562,.24688,.00625,.00625,8437856],[-.30938,.24688,.00625,.00625,12640384],[-.2375,.24688,.1375,.00625,12640352],[-.16562,.24688,.00625,.00625,12640320],[-.15,.24688,.025,.00625,12640352],[-.13437,.24688,.00625,.00625,12640384],[-.31562,.24063,.00625,.00625,12640384],[-.24063,.24063,.14375,.00625,12640352],[-.16562,.24063,.00625,.00625,12640320],[-.15,.24063,.025,.00625,12640352],[-.13437,.24063,.00625,.00625,12640384],[-.12812,.24063,.00625,.00625,10535008],[-.32188,.23438,.00625,.00625,8437856],[-.3,.23438,.0375,.00625,12640352],[-.27813,.23438,.00625,.00625,14737504],[-.20312,.23438,.14375,.00625,12640352],[-.12812,.23438,.00625,.00625,12640384],[-.32812,.22812,.00625,.00625,6324288],[-.32188,.22812,.00625,.00625,12640384],[-.23125,.22812,.175,.00625,12640352],[-.14062,.22812,.00625,.00625,14737504],[-.13437,.22812,.00625,.00625,12640352],[-.12812,.22812,.00625,.00625,12640384],[-.12187,.22812,.00625,.00625,8437856],[-.32812,.22187,.00625,.00625,10535008],[-.23125,.22187,.1875,.00625,12640352],[-.13437,.22187,.00625,.00625,14737504],[-.12812,.22187,.00625,.00625,12640352],[-.12187,.22187,.00625,.00625,10543200],[-.33437,.21563,.00625,.00625,6324288],[-.32812,.21563,.00625,.00625,12640352],[-.32188,.21563,.00625,.00625,14737504],[-.22812,.21563,.18125,.00625,12640352],[-.13437,.21563,.00625,.00625,14737504],[-.12812,.21563,.00625,.00625,12640352],[-.12187,.21563,.00625,.00625,12640384],[.12187,.21563,.00625,.00625,6332480],[.12812,.21563,.00625,.00625,10535008],[.1375,.21563,.0125,.00625,12640384],[.15313,.21563,.01875,.00625,12640352],[.16562,.21563,.00625,.00625,12640384],[.17188,.21563,.00625,.00625,12640352],[.17813,.21563,.00625,.00625,10535008],[.18438,.21563,.00625,.00625,6332480],[-.33437,.20938,.00625,.00625,10543200],[-.23438,.20938,.19375,.00625,12640352],[-.13437,.20938,.00625,.00625,14737504],[-.12812,.20938,.00625,.00625,12640352],[-.12187,.20938,.00625,.00625,12640384],[.10938,.20938,.00625,.00625,8437856],[.11875,.20938,.0125,.00625,12640384],[.15313,.20938,.05625,.00625,12640352],[.1875,.20938,.0125,.00625,12640384],[.19687,.20938,.00625,.00625,10543200],[-.33437,.20312,.00625,.00625,12640384],[-.32812,.20312,.00625,.00625,14737504],[-.22187,.20312,.20625,.00625,12640352],[-.11563,.20312,.00625,.00625,8429664],[.09688,.20312,.00625,.00625,10543232],[.10312,.20312,.00625,.00625,12640384],[.11563,.20312,.01875,.00625,12640352],[.13437,.20312,.01875,.00625,14737504],[.15,.20312,.0125,.00625,12640352],[.1625,.20312,.0125,.00625,14737504],[.18125,.20312,.025,.00625,12640352],[.19687,.20312,.00625,.00625,14737536],[.20625,.20312,.0125,.00625,12640384],[-.34063,.19687,.00625,.00625,10535008],[-.33437,.19687,.00625,.00625,14737536],[-.32812,.19687,.00625,.00625,12640352],[-.32188,.19687,.00625,.00625,14737504],[-.22187,.19687,.19375,.00625,12640352],[-.12187,.19687,.00625,.00625,12640384],[-.11563,.19687,.00625,.00625,10535040],[.08438,.19687,.00625,.00625,6332480],[.09375,.19687,.0125,.00625,12640384],[.15313,.19687,.10625,.00625,12640352],[.20938,.19687,.00625,.00625,14737536],[.21563,.19687,.00625,.00625,10543200],[-.34063,.19062,.00625,.00625,12640384],[-.33437,.19062,.00625,.00625,12640352],[-.32812,.19062,.00625,.00625,14737504],[-.225,.19062,.2,.00625,12640352],[-.11875,.19062,.0125,.00625,12640384],[.07812,.19062,.00625,.00625,6332480],[.08438,.19062,.00625,.00625,12640384],[.09062,.19062,.00625,.00625,14737536],[.09688,.19062,.00625,.00625,12640352],[.10312,.19062,.00625,.00625,14737504],[.1625,.19062,.1125,.00625,12640352],[.22187,.19062,.00625,.00625,12640384],[-.34687,.18438,.00625,.00625,8429664],[-.34063,.18438,.00625,.00625,12640384],[-.225,.18438,.225,.00625,12640352],[.07187,.18438,.00625,.00625,6332480],[.07812,.18438,.00625,.00625,12640384],[.15313,.18438,.14375,.00625,12640352],[.22812,.18438,.00625,.00625,12640384],[-.34687,.17813,.00625,.00625,12640384],[-.22812,.17813,.23125,.00625,12640352],[-.10938,.17813,.00625,.00625,6324288],[.07187,.17813,.00625,.00625,10543232],[.07812,.17813,.00625,.00625,12640384],[.08438,.17813,.00625,.00625,12640352],[.09062,.17813,.00625,.00625,14737504],[.15937,.17813,.13125,.00625,12640352],[.23125,.17813,.0125,.00625,12640384],[-.35313,.17188,.00625,.00625,8429664],[-.34687,.17188,.00625,.00625,12640384],[-.22812,.17188,.23125,.00625,12640352],[-.10938,.17188,.00625,.00625,10535008],[.06563,.17188,.00625,.00625,10543232],[.07187,.17188,.00625,.00625,12640384],[.15313,.17188,.15625,.00625,12640352],[.23438,.17188,.00625,.00625,12640384],[.24063,.17188,.00625,.00625,10535008],[-.35938,.16562,.00625,.00625,4227136],[-.35313,.16562,.00625,.00625,12640384],[-.23438,.16562,.23125,.00625,12640352],[-.11563,.16562,.00625,.00625,14737536],[-.10938,.16562,.00625,.00625,12640384],[.05937,.16562,.00625,.00625,8429632],[.06563,.16562,.00625,.00625,12640384],[.15313,.16562,.16875,.00625,12640352],[.24063,.16562,.00625,.00625,12640384],[-.35938,.15937,.00625,.00625,10535008],[-.35313,.15937,.00625,.00625,12640384],[-.23438,.15937,.23125,.00625,12640352],[-.11563,.15937,.00625,.00625,14737504],[-.10938,.15937,.00625,.00625,12640384],[.05937,.15937,.00625,.00625,12640384],[.075,.15937,.025,.00625,12640352],[.09062,.15937,.00625,.00625,14737504],[.15937,.15937,.13125,.00625,12640352],[.22812,.15937,.00625,.00625,14737504],[.2375,.15937,.0125,.00625,12640352],[.24688,.15937,.00625,.00625,10543200],[-.36562,.15313,.00625,.00625,6324288],[-.35938,.15313,.00625,.00625,12640384],[-.2375,.15313,.2375,.00625,12640352],[-.11563,.15313,.00625,.00625,14737504],[-.10938,.15313,.00625,.00625,12640384],[-.10312,.15313,.00625,.00625,6324288],[.05312,.15313,.00625,.00625,10535008],[.05937,.15313,.00625,.00625,14737536],[.15625,.15313,.1875,.00625,12640352],[-.36562,.14688,.00625,.00625,12640384],[-.35938,.14688,.00625,.00625,14737536],[-.23438,.14688,.24375,.00625,12640352],[-.10938,.14688,.00625,.00625,12640384],[.04688,.14688,.00625,.00625,8429664],[.05312,.14688,.00625,.00625,12640384],[.14375,.14688,.175,.00625,12640352],[.23438,.14688,.00625,.00625,14737504],[.24063,.14688,.00625,.00625,12640352],[.24688,.14688,.00625,.00625,14737504],[.25312,.14688,.00625,.00625,10535008],[-.36562,.14062,.00625,.00625,12640384],[-.35938,.14062,.00625,.00625,14737504],[-.23438,.14062,.24375,.00625,12640352],[-.10938,.14062,.00625,.00625,14737536],[.04688,.14062,.00625,.00625,12640384],[.15,.14062,.2,.00625,12640352],[.25312,.14062,.00625,.00625,12640384],[-.36562,.13437,.00625,.00625,14737536],[-.2375,.13437,.25,.00625,12640352],[-.10938,.13437,.00625,.00625,14737536],[-.10312,.13437,.00625,.00625,12640384],[.04063,.13437,.00625,.00625,10535008],[.04688,.13437,.00625,.00625,12640384],[.15,.13437,.2,.00625,12640352],[.25312,.13437,.00625,.00625,14737536],[-.24375,.12812,.2625,.00625,12640352],[-.10938,.12812,.00625,.00625,14737504],[-.10312,.12812,.00625,.00625,10535008],[.04063,.12812,.00625,.00625,12640384],[.15,.12812,.2125,.00625,12640352],[.25938,.12812,.00625,.00625,8429664],[-.37188,.12187,.00625,.00625,14737536],[-.23438,.12187,.26875,.00625,12640352],[.03438,.12187,.00625,.00625,12640384],[.14688,.12187,.21875,.00625,12640352],[.25938,.12187,.00625,.00625,12640384],[-.37812,.11563,.00625,.00625,12640384],[-.24063,.11563,.26875,.00625,12640352],[-.10312,.11563,.00625,.00625,14737536],[.02813,.11563,.00625,.00625,8437856],[.03438,.11563,.00625,.00625,12640384],[.14375,.11563,.2125,.00625,12640352],[.25312,.11563,.00625,.00625,14737504],[.25938,.11563,.00625,.00625,12640384],[.26562,.11563,.00625,.00625,6332480],[-.38438,.10938,.00625,.00625,10535008],[-.37812,.10938,.00625,.00625,12640384],[-.24063,.10938,.26875,.00625,12640352],[-.10312,.10938,.00625,.00625,14737536],[.02187,.10938,.00625,.00625,8437856],[.02813,.10938,.00625,.00625,12640384],[.14688,.10938,.23125,.00625,12640352],[.26562,.10938,.00625,.00625,8437856],[-.24688,.10312,.28125,.00625,12640352],[-.10312,.10312,.00625,.00625,14737536],[-.09688,.10312,.00625,.00625,8429664],[.02187,.10312,.00625,.00625,12640352],[.02813,.10312,.00625,.00625,14737504],[.14688,.10312,.23125,.00625,12640352],[.26562,.10312,.00625,.00625,12640384],[-.39062,.09688,.00625,.00625,8437856],[-.38438,.09688,.00625,.00625,12640352],[-.375,.09688,.0125,.00625,14737504],[-.2375,.09688,.2625,.00625,12640352],[-.10312,.09688,.00625,.00625,14737536],[-.09688,.09688,.00625,.00625,10535008],[.01562,.09688,.00625,.00625,10543232],[.02187,.09688,.00625,.00625,14737536],[.14688,.09688,.24375,.00625,12640352],[.27187,.09688,.00625,.00625,6324288],[.46563,.09688,.00625,.00625,6332480],[.47187,.09688,.00625,.00625,8429664],[.48125,.09688,.0125,.00625,8437856],[.49062,.09688,.00625,.00625,10543232],[.49688,.09688,.00625,.00625,8437888],[-.39062,.09062,.00625,.00625,12640384],[-.24375,.09062,.2875,.00625,12640352],[-.09688,.09062,.00625,.00625,12640384],[.00937,.09062,.00625,.00625,8429664],[.01562,.09062,.00625,.00625,12640384],[.025,.09062,.0125,.00625,12640352],[.03438,.09062,.00625,.00625,14737504],[.15,.09062,.225,.00625,12640352],[.26562,.09062,.00625,.00625,12640384],[.27187,.09062,.00625,.00625,10535040],[.42812,.09062,.00625,.00625,8429664],[.43438,.09062,.00625,.00625,10535008],[.44062,.09062,.00625,.00625,10543200],[.44688,.09062,.00625,.00625,12640384],[.45937,.09062,.01875,.00625,14737536],[.475,.09062,.0125,.00625,12640352],[.48438,.09062,.00625,.00625,12640384],[.49062,.09062,.00625,.00625,10543232],[-.39687,.08438,.00625,.00625,10535008],[-.39062,.08438,.00625,.00625,12640384],[-.24375,.08438,.2875,.00625,12640352],[-.09688,.08438,.00625,.00625,12640384],[.13437,.08438,.25625,.00625,12640352],[.26562,.08438,.00625,.00625,14737504],[.27187,.08438,.00625,.00625,10543200],[.39687,.08438,.00625,.00625,8429632],[.4125,.08438,.025,.00625,12640384],[.42812,.08438,.00625,.00625,14737536],[.44375,.08438,.025,.00625,12640352],[.45937,.08438,.00625,.00625,14737504],[.47187,.08438,.01875,.00625,12640352],[.48438,.08438,.00625,.00625,12640384],[-.39687,.07812,.00625,.00625,12640384],[-.39062,.07812,.00625,.00625,14737504],[-.24375,.07812,.2875,.00625,12640352],[-.09688,.07812,.00625,.00625,12640384],[-.09062,.07812,.00625,.00625,6332480],[.00313,.07812,.00625,.00625,10535008],[.00937,.07812,.00625,.00625,14737504],[.025,.07812,.025,.00625,12640352],[.04063,.07812,.00625,.00625,14737504],[.15937,.07812,.23125,.00625,12640352],[.27813,.07812,.00625,.00625,6332480],[.38438,.07812,.00625,.00625,10535008],[.39375,.07812,.0125,.00625,12640384],[.40625,.07812,.0125,.00625,14737536],[.41563,.07812,.00625,.00625,14737504],[.44375,.07812,.05,.00625,12640352],[.47187,.07812,.00625,.00625,14737536],[.47813,.07812,.00625,.00625,12640384],[-.39687,.07187,.00625,.00625,14737536],[-.24375,.07187,.3,.00625,12640352],[-.09062,.07187,.00625,.00625,8429632],[-.00313,.07187,.00625,.00625,6332480],[.00313,.07187,.00625,.00625,12640384],[.1375,.07187,.2625,.00625,12640352],[.27187,.07187,.00625,.00625,12640384],[.37188,.07187,.00625,.00625,10535008],[.37812,.07187,.00625,.00625,12640384],[.38438,.07187,.00625,.00625,12640352],[.39062,.07187,.00625,.00625,12640384],[.40625,.07187,.025,.00625,12640352],[.42188,.07187,.00625,.00625,14737504],[.44688,.07187,.04375,.00625,12640352],[.47187,.07187,.00625,.00625,10543232],[-.40313,.06563,.00625,.00625,10543200],[-.24688,.06563,.30625,.00625,12640352],[-.09062,.06563,.00625,.00625,10535008],[-.00313,.06563,.00625,.00625,12640384],[.13437,.06563,.26875,.00625,12640352],[.27187,.06563,.00625,.00625,14737504],[.27813,.06563,.00625,.00625,12640352],[.35938,.06563,.00625,.00625,10535008],[.36562,.06563,.00625,.00625,12640384],[.41875,.06563,.1,.00625,12640352],[.47187,.06563,.00625,.00625,4227136],[-.40937,.05937,.00625,.00625,8437856],[-.40313,.05937,.00625,.00625,14737536],[-.24688,.05937,.30625,.00625,12640352],[-.09062,.05937,.00625,.00625,12640384],[-.00937,.05937,.00625,.00625,10535008],[-.00313,.05937,.00625,.00625,12640384],[.1375,.05937,.275,.00625,12640352],[.27813,.05937,.00625,.00625,12640384],[.34687,.05937,.00625,.00625,8437856],[.35313,.05937,.00625,.00625,12640384],[.39375,.05937,.075,.00625,12640352],[.43438,.05937,.00625,.00625,14737504],[.44375,.05937,.0125,.00625,12640352],[.45625,.05937,.0125,.00625,12640384],[.46563,.05937,.00625,.00625,6332480],[-.40937,.05312,.00625,.00625,10543232],[-.25,.05312,.3125,.00625,12640352],[-.09062,.05312,.00625,.00625,12640384],[-.08438,.05312,.00625,.00625,4227136],[-.00937,.05312,.00625,.00625,12640384],[.13437,.05312,.28125,.00625,12640352],[.27813,.05312,.00625,.00625,14737536],[.33437,.05312,.00625,.00625,10535008],[.34063,.05312,.00625,.00625,12640384],[.3875,.05312,.0875,.00625,12640352],[.43438,.05312,.00625,.00625,14737504],[.44375,.05312,.0125,.00625,12640352],[.45312,.05312,.00625,.00625,12640384],[.45937,.05312,.00625,.00625,10535008],[-.41563,.04688,.00625,.00625,8429664],[-.40937,.04688,.00625,.00625,12640384],[-.32812,.04688,.15625,.00625,12640352],[-.24688,.04688,.00625,.00625,10535008],[-.24063,.04688,.00625,.00625,12632160],[-.1625,.04688,.15,.00625,12640352],[-.08438,.04688,.00625,.00625,6332480],[-.01562,.04688,.00625,.00625,12640384],[-.00937,.04688,.00625,.00625,14737536],[.1375,.04688,.2875,.00625,12640352],[.28437,.04688,.00625,.00625,10535008],[.32188,.04688,.00625,.00625,6332480],[.32812,.04688,.00625,.00625,12640384],[.33437,.04688,.00625,.00625,12640352],[.34063,.04688,.00625,.00625,14737504],[.35,.04688,.0125,.00625,12640352],[.35938,.04688,.00625,.00625,14737504],[.40313,.04688,.08125,.00625,12640352],[.44688,.04688,.00625,.00625,14737536],[.45312,.04688,.00625,.00625,10543232],[-.41563,.04063,.00625,.00625,12640384],[-.33437,.04063,.15625,.00625,12640352],[-.25312,.04063,.00625,.00625,14737536],[-.24063,.04063,.00625,.00625,10535008],[-.1625,.04063,.15,.00625,12640352],[-.08438,.04063,.00625,.00625,10535008],[-.02187,.04063,.00625,.00625,8429664],[-.01562,.04063,.00625,.00625,12640384],[.13437,.04063,.29375,.00625,12640352],[.28437,.04063,.00625,.00625,12640384],[.31562,.04063,.00625,.00625,10535008],[.32188,.04063,.00625,.00625,12640384],[.33437,.04063,.01875,.00625,12640352],[.35313,.04063,.01875,.00625,14737504],[.4,.04063,.075,.00625,12640352],[.44062,.04063,.00625,.00625,14737536],[.44688,.04063,.00625,.00625,10535008],[-.42188,.03438,.00625,.00625,8429664],[-.41563,.03438,.00625,.00625,12640384],[-.33437,.03438,.15625,.00625,12640352],[-.25312,.03438,.00625,.00625,12640384],[-.24063,.03438,.00625,.00625,6332480],[-.23438,.03438,.00625,.00625,12640384],[-.22187,.03438,.01875,.00625,12640352],[-.20625,.03438,.0125,.00625,12640320],[-.14688,.03438,.10625,.00625,12640352],[-.09062,.03438,.00625,.00625,14737504],[-.08438,.03438,.00625,.00625,12640384],[-.02187,.03438,.00625,.00625,12640384],[.12812,.03438,.29375,.00625,12640352],[.27813,.03438,.00625,.00625,14737504],[.28437,.03438,.00625,.00625,14737536],[.30312,.03438,.00625,.00625,6332480],[.30938,.03438,.00625,.00625,10543200],[.31562,.03438,.00625,.00625,12640384],[.37812,.03438,.11875,.00625,12640352],[.44062,.03438,.00625,.00625,12640384],[.44688,.03438,.00625,.00625,6324288],[-.42188,.02813,.00625,.00625,12640384],[-.41563,.02813,.00625,.00625,12640352],[-.40937,.02813,.00625,.00625,12640320],[-.33437,.02813,.14375,.00625,12640352],[-.25938,.02813,.00625,.00625,14737536],[-.25312,.02813,.00625,.00625,10535008],[-.23438,.02813,.00625,.00625,12640384],[-.22187,.02813,.01875,.00625,12640352],[-.20625,.02813,.0125,.00625,12640320],[-.14688,.02813,.10625,.00625,12640352],[-.09062,.02813,.00625,.00625,14737504],[-.08438,.02813,.00625,.00625,12640384],[-.02813,.02813,.00625,.00625,10535040],[-.02187,.02813,.00625,.00625,14737504],[.125,.02813,.2875,.00625,12640352],[.27187,.02813,.00625,.00625,14737504],[.28125,.02813,.0125,.00625,12640352],[.29063,.02813,.00625,.00625,10535008],[.29688,.02813,.00625,.00625,8437856],[.30312,.02813,.00625,.00625,12640384],[.30938,.02813,.00625,.00625,14737504],[.37188,.02813,.11875,.00625,12640352],[.43438,.02813,.00625,.00625,12640384],[-.42188,.02187,.00625,.00625,12640384],[-.34063,.02187,.15625,.00625,12640352],[-.25938,.02187,.00625,.00625,12640384],[-.23438,.02187,.00625,.00625,12640384],[-.16875,.02187,.125,.00625,12640352],[-.10312,.02187,.00625,.00625,14737504],[-.09062,.02187,.01875,.00625,12640352],[-.03438,.02187,.00625,.00625,12640384],[-.02813,.02187,.00625,.00625,14737536],[.13437,.02187,.31875,.00625,12640352],[.29688,.02187,.00625,.00625,12640384],[.3625,.02187,.125,.00625,12640352],[.42812,.02187,.00625,.00625,12640384],[-.42812,.01562,.00625,.00625,10543232],[-.42188,.01562,.00625,.00625,12640384],[-.34063,.01562,.15625,.00625,12640352],[-.25938,.01562,.00625,.00625,10535008],[-.23438,.01562,.00625,.00625,10535040],[-.16875,.01562,.125,.00625,12640352],[-.10312,.01562,.00625,.00625,14737504],[-.09062,.01562,.01875,.00625,12640352],[-.07812,.01562,.00625,.00625,8429632],[-.04063,.01562,.00625,.00625,8429664],[-.03438,.01562,.00625,.00625,12640384],[.04688,.01562,.15625,.00625,12640352],[.12812,.01562,.00625,.00625,14737504],[.275,.01562,.2875,.00625,12640352],[.42188,.01562,.00625,.00625,12640384],[.42812,.01562,.00625,.00625,10535008],[-.42812,.00937,.00625,.00625,12640384],[-.34687,.00937,.15625,.00625,12640352],[-.26562,.00937,.00625,.00625,12640384],[-.25938,.00937,.00625,.00625,4227136],[-.23438,.00937,.00625,.00625,8429664],[-.15625,.00937,.15,.00625,12640352],[-.07812,.00937,.00625,.00625,12640384],[-.04063,.00937,.00625,.00625,10543200],[-.03438,.00937,.00625,.00625,14737536],[.05,.00937,.1625,.00625,12640352],[.13437,.00937,.00625,.00625,14737504],[.27813,.00937,.28125,.00625,12640352],[.42188,.00937,.00625,.00625,12640384],[-.43438,.00313,.00625,.00625,10535008],[-.35313,.00313,.15625,.00625,12640352],[-.27187,.00313,.00625,.00625,12640384],[-.26562,.00313,.00625,.00625,8429664],[-.23438,.00313,.00625,.00625,6332480],[-.15937,.00313,.14375,.00625,12640352],[-.08438,.00313,.00625,.00625,14737504],[-.07812,.00313,.00625,.00625,12640384],[-.04688,.00313,.00625,.00625,10543200],[-.04063,.00313,.00625,.00625,14737536],[.04375,.00313,.1625,.00625,12640352],[.12812,.00313,.00625,.00625,12640384],[.13437,.00313,.00625,.00625,10535008],[.26562,.00313,.25625,.00625,12640352],[.39687,.00313,.00625,.00625,14737504],[.40625,.00313,.0125,.00625,12640352],[.41563,.00313,.00625,.00625,12640384],[.42188,.00313,.00625,.00625,8429664],[-.44062,-.00313,.00625,.00625,8429664],[-.43438,-.00313,.00625,.00625,12640384],[-.35313,-.00313,.15625,.00625,12640352],[-.27187,-.00313,.00625,.00625,12640384],[-.22812,-.00313,.00625,.00625,12640384],[-.15937,-.00313,.13125,.00625,12640352],[-.0875,-.00313,.0125,.00625,14737504],[-.07812,-.00313,.00625,.00625,10543232],[-.05312,-.00313,.00625,.00625,6332480],[-.04688,-.00313,.00625,.00625,12640384],[-.04063,-.00313,.00625,.00625,12640320],[.025,-.00313,.125,.00625,12640352],[.09062,-.00313,.00625,.00625,14737504],[.10938,-.00313,.03125,.00625,12640352],[.12812,-.00313,.00625,.00625,12640384],[.13437,-.00313,.00625,.00625,6332480],[.14062,-.00313,.00625,.00625,8437824],[.14688,-.00313,.00625,.00625,12640384],[.28125,-.00313,.2625,.00625,12640352],[.41563,-.00313,.00625,.00625,10535008],[-.44062,-.00937,.00625,.00625,10535008],[-.35625,-.00937,.1625,.00625,12640352],[-.27187,-.00937,.00625,.00625,8429664],[-.1625,-.00937,.1375,.00625,12640352],[-.0875,-.00937,.0125,.00625,14737504],[-.07812,-.00937,.00625,.00625,12640384],[-.05312,-.00937,.00625,.00625,10543232],[.02187,-.00937,.14375,.00625,12640352],[.09688,-.00937,.00625,.00625,14737504],[.1125,-.00937,.025,.00625,12640352],[.12812,-.00937,.00625,.00625,10535008],[.14062,-.00937,.00625,.00625,6324288],[.14688,-.00937,.00625,.00625,12640384],[.27813,-.00937,.25625,.00625,12640352],[.40937,-.00937,.00625,.00625,12640384],[-.44688,-.01562,.00625,.00625,8429632],[-.44062,-.01562,.00625,.00625,12640384],[-.35938,-.01562,.15625,.00625,12640352],[-.27813,-.01562,.00625,.00625,12640384],[-.22812,-.01562,.00625,.00625,10535008],[-.15937,-.01562,.13125,.00625,12640352],[-.0875,-.01562,.0125,.00625,14737504],[-.07812,-.01562,.00625,.00625,14737536],[-.05937,-.01562,.00625,.00625,8437856],[-.05312,-.01562,.00625,.00625,12640384],[-.04688,-.01562,.00625,.00625,12640352],[-.04063,-.01562,.00625,.00625,14737504],[.04063,-.01562,.15625,.00625,12640352],[.12187,-.01562,.00625,.00625,10543200],[.14688,-.01562,.00625,.00625,12640384],[.26875,-.01562,.2375,.00625,12640352],[.39062,-.01562,.00625,.00625,14737504],[.4,-.01562,.0125,.00625,12640352],[.40937,-.01562,.00625,.00625,6332480],[-.44688,-.02187,.00625,.00625,12640384],[-.36562,-.02187,.15625,.00625,12640352],[-.28437,-.02187,.00625,.00625,12640384],[-.27813,-.02187,.00625,.00625,10535008],[-.22812,-.02187,.00625,.00625,8429632],[-.15313,-.02187,.14375,.00625,12640352],[-.07812,-.02187,.00625,.00625,14737536],[-.07187,-.02187,.00625,.00625,10535040],[-.06563,-.02187,.00625,.00625,6324256],[-.05937,-.02187,.00625,.00625,12640384],[.02813,-.02187,.16875,.00625,12640352],[.11563,-.02187,.00625,.00625,12640384],[.12187,-.02187,.00625,.00625,6332480],[.14688,-.02187,.00625,.00625,8429664],[.27187,-.02187,.24375,.00625,12640352],[.39687,-.02187,.00625,.00625,12640384],[.40313,-.02187,.00625,.00625,10535008],[-.45312,-.02813,.00625,.00625,8429664],[-.44688,-.02813,.00625,.00625,12640384],[-.36562,-.02813,.15625,.00625,12640352],[-.28437,-.02813,.00625,.00625,12640384],[-.22187,-.02813,.00625,.00625,14737536],[-.14688,-.02813,.14375,.00625,12640352],[-.07187,-.02813,.00625,.00625,10535008],[-.06563,-.02813,.00625,.00625,10543200],[.02187,-.02813,.16875,.00625,12640352],[.10938,-.02813,.00625,.00625,12640384],[.11563,-.02813,.00625,.00625,10543200],[.14688,-.02813,.00625,.00625,6324288],[.15313,-.02813,.00625,.00625,12640384],[.275,-.02813,.2375,.00625,12640352],[.39687,-.02813,.00625,.00625,12640384],[-.45312,-.03438,.00625,.00625,10543232],[-.44688,-.03438,.00625,.00625,14737536],[-.36562,-.03438,.15625,.00625,12640352],[-.28437,-.03438,.00625,.00625,10543232],[-.22187,-.03438,.00625,.00625,12640384],[-.12812,-.03438,.18125,.00625,12640352],[-.03438,-.03438,.00625,.00625,14737504],[.01875,-.03438,.1,.00625,12640352],[.07187,-.03438,.00625,.00625,14737504],[.09062,-.03438,.03125,.00625,12640352],[.10938,-.03438,.00625,.00625,10543232],[.15313,-.03438,.00625,.00625,10543232],[.27187,-.03438,.23125,.00625,12640352],[.39062,-.03438,.00625,.00625,12640384],[.39687,-.03438,.00625,.00625,8437856],[-.45312,-.04063,.00625,.00625,12640384],[-.37188,-.04063,.15625,.00625,12640352],[-.29063,-.04063,.00625,.00625,12640384],[-.28437,-.04063,.00625,.00625,4227136],[-.22187,-.04063,.00625,.00625,12640384],[-.05937,-.04063,.31875,.00625,12640352],[.10312,-.04063,.00625,.00625,12640384],[.15313,-.04063,.00625,.00625,8429664],[.15937,-.04063,.00625,.00625,12640384],[.27187,-.04063,.21875,.00625,12640352],[.3875,-.04063,.0125,.00625,12640384],[-.45937,-.04688,.00625,.00625,10535008],[-.45312,-.04688,.00625,.00625,14737504],[-.37188,-.04688,.15625,.00625,12640352],[-.29063,-.04688,.00625,.00625,10535008],[-.22187,-.04688,.00625,.00625,10535008],[-.21563,-.04688,.00625,.00625,14737504],[-.05937,-.04688,.30625,.00625,12640352],[.09688,-.04688,.00625,.00625,12640384],[.10312,-.04688,.00625,.00625,10543232],[.15937,-.04688,.00625,.00625,14737536],[.26875,-.04688,.2125,.00625,12640352],[.37812,-.04688,.00625,.00625,14737504],[.38438,-.04688,.00625,.00625,12640384],[.39062,-.04688,.00625,.00625,6332480],[-.45937,-.05312,.00625,.00625,12640384],[-.375,-.05312,.1625,.00625,12640352],[-.29063,-.05312,.00625,.00625,6324288],[-.21563,-.05312,.00625,.00625,14737536],[-.13437,-.05312,.15625,.00625,12640352],[-.05312,-.05312,.00625,.00625,14737504],[.02187,-.05312,.14375,.00625,12640352],[.09688,-.05312,.00625,.00625,10543232],[.26562,-.05312,.21875,.00625,12640352],[.37812,-.05312,.00625,.00625,14737504],[.38438,-.05312,.00625,.00625,8437824],[-.46563,-.05937,.00625,.00625,10535008],[-.45312,-.05937,.01875,.00625,12640352],[-.44062,-.05937,.00625,.00625,14737504],[-.36875,-.05937,.1375,.00625,12640352],[-.29688,-.05937,.00625,.00625,10535008],[-.21563,-.05937,.00625,.00625,14737536],[-.05937,-.05937,.30625,.00625,12640352],[.15937,-.05937,.00625,.00625,10535008],[.16562,-.05937,.00625,.00625,14737536],[.27187,-.05937,.20625,.00625,12640352],[.37812,-.05937,.00625,.00625,12640384],[-.47187,-.06563,.00625,.00625,6324288],[-.3875,-.06563,.1625,.00625,12640352],[-.30312,-.06563,.00625,.00625,12640384],[-.06563,-.06563,.30625,.00625,12640352],[.09062,-.06563,.00625,.00625,8437856],[.16562,-.06563,.00625,.00625,14737536],[.26875,-.06563,.2,.00625,12640352],[.37188,-.06563,.00625,.00625,12640384],[-.47187,-.07187,.00625,.00625,10535008],[-.39062,-.07187,.15625,.00625,12640352],[-.30938,-.07187,.00625,.00625,14737536],[-.30312,-.07187,.00625,.00625,10535008],[-.21563,-.07187,.00625,.00625,10543200],[-.20938,-.07187,.00625,.00625,14737504],[-.0625,-.07187,.2875,.00625,12640352],[.08438,-.07187,.00625,.00625,10543200],[.16562,-.07187,.00625,.00625,12640352],[.17188,-.07187,.00625,.00625,14737536],[.26875,-.07187,.1875,.00625,12640352],[.36562,-.07187,.00625,.00625,14737504],[.37188,-.07187,.00625,.00625,12640384],[-.47813,-.07812,.00625,.00625,6324288],[-.47187,-.07812,.00625,.00625,12640384],[-.39062,-.07812,.15625,.00625,12640352],[-.30938,-.07812,.00625,.00625,12640384],[-.21563,-.07812,.00625,.00625,12640384],[-.20938,-.07812,.00625,.00625,14737536],[-.06563,-.07812,.28125,.00625,12640352],[.07812,-.07812,.00625,.00625,12640384],[.08438,-.07812,.00625,.00625,6324288],[.16562,-.07812,.00625,.00625,12640384],[.17188,-.07812,.00625,.00625,14737536],[.26875,-.07812,.1875,.00625,12640352],[.36562,-.07812,.00625,.00625,12640384],[-.47813,-.08438,.00625,.00625,10535008],[-.39687,-.08438,.15625,.00625,12640352],[-.31562,-.08438,.00625,.00625,14737536],[-.30938,-.08438,.00625,.00625,10535008],[-.21563,-.08438,.00625,.00625,12640384],[-.20938,-.08438,.00625,.00625,14737536],[-.06563,-.08438,.28125,.00625,12640352],[.07812,-.08438,.00625,.00625,10543200],[.16562,-.08438,.00625,.00625,8437856],[.17188,-.08438,.00625,.00625,12640384],[.17813,-.08438,.00625,.00625,14737504],[.26875,-.08438,.175,.00625,12640352],[.35938,-.08438,.00625,.00625,14737504],[.36562,-.08438,.00625,.00625,10543232],[-.48438,-.09062,.00625,.00625,8429664],[-.47813,-.09062,.00625,.00625,12640384],[-.39687,-.09062,.15625,.00625,12640352],[-.31562,-.09062,.00625,.00625,12640384],[-.30938,-.09062,.00625,.00625,8429664],[-.21563,-.09062,.00625,.00625,10535008],[-.20938,-.09062,.00625,.00625,12640384],[-.06875,-.09062,.275,.00625,12640352],[.07187,-.09062,.00625,.00625,10543232],[.17188,-.09062,.00625,.00625,12640384],[.17813,-.09062,.00625,.00625,14737504],[.19687,-.09062,.03125,.00625,12640352],[.21563,-.09062,.00625,.00625,14737504],[.29063,-.09062,.14375,.00625,12640352],[.36562,-.09062,.00625,.00625,8429664],[-.48438,-.09688,.00625,.00625,10535008],[-.47813,-.09688,.00625,.00625,14737536],[-.4,-.09688,.15,.00625,12640352],[-.32188,-.09688,.00625,.00625,14737504],[-.31562,-.09688,.00625,.00625,12640352],[-.21563,-.09688,.00625,.00625,6332512],[-.075,-.09688,.275,.00625,12640352],[.06563,-.09688,.00625,.00625,12640384],[.07187,-.09688,.00625,.00625,8429664],[.17188,-.09688,.00625,.00625,12640384],[.17813,-.09688,.00625,.00625,14737504],[.19687,-.09688,.03125,.00625,12640352],[.21563,-.09688,.00625,.00625,14737504],[.2875,-.09688,.1375,.00625,12640352],[.35938,-.09688,.00625,.00625,10543232],[-.48438,-.10312,.00625,.00625,12640384],[-.47813,-.10312,.00625,.00625,12640352],[-.47187,-.10312,.00625,.00625,14737504],[-.39687,-.10312,.14375,.00625,12640352],[-.32188,-.10312,.00625,.00625,12640384],[-.31562,-.10312,.00625,.00625,6332480],[-.07812,-.10312,.26875,.00625,12640352],[.05937,-.10312,.00625,.00625,12640384],[.06563,-.10312,.00625,.00625,10535008],[.17188,-.10312,.00625,.00625,8429632],[.19375,-.10312,.0375,.00625,12640352],[.21563,-.10312,.00625,.00625,14737504],[.28437,-.10312,.13125,.00625,12640352],[.35313,-.10312,.00625,.00625,12640384],[.35938,-.10312,.00625,.00625,6332480],[-.49062,-.10938,.00625,.00625,10543232],[-.48438,-.10938,.00625,.00625,14737536],[-.40313,-.10938,.15625,.00625,12640352],[-.32188,-.10938,.00625,.00625,10535008],[-.20938,-.10938,.00625,.00625,12640384],[-.0875,-.10938,.2375,.00625,12640352],[.03438,-.10938,.00625,.00625,14737504],[.04688,-.10938,.01875,.00625,12640352],[.05937,-.10938,.00625,.00625,12640384],[.06563,-.10938,.00625,.00625,4218912],[.17188,-.10938,.00625,.00625,4227104],[.17813,-.10938,.00625,.00625,12640384],[.25312,-.10938,.14375,.00625,12640352],[.32812,-.10938,.00625,.00625,12640320],[.34063,-.10938,.01875,.00625,12640352],[.35313,-.10938,.00625,.00625,10535008],[-.49062,-.11563,.00625,.00625,12640384],[-.40937,-.11563,.15625,.00625,12640352],[-.32812,-.11563,.00625,.00625,12640384],[-.20938,-.11563,.00625,.00625,10535008],[-.09375,-.11563,.225,.00625,12640352],[.02187,-.11563,.00625,.00625,14737504],[.0375,-.11563,.025,.00625,12640352],[.05312,-.11563,.00625,.00625,12640384],[.05937,-.11563,.00625,.00625,8429664],[.17813,-.11563,.00625,.00625,10535040],[.25312,-.11563,.14375,.00625,12640352],[.32812,-.11563,.00625,.00625,12640320],[.3375,-.11563,.0125,.00625,12640352],[.34687,-.11563,.00625,.00625,12640384],[.35313,-.11563,.00625,.00625,6332480],[-.49688,-.12187,.00625,.00625,8429664],[-.49062,-.12187,.00625,.00625,12640384],[-.4125,-.12187,.15,.00625,12640352],[-.33437,-.12187,.00625,.00625,12640384],[-.32812,-.12187,.00625,.00625,10535008],[-.20938,-.12187,.00625,.00625,8429632],[-.09375,-.12187,.225,.00625,12640352],[.02187,-.12187,.00625,.00625,14737504],[.03438,-.12187,.01875,.00625,12640352],[.04688,-.12187,.00625,.00625,12640384],[.05312,-.12187,.00625,.00625,8437856],[.17813,-.12187,.00625,.00625,8429632],[.18438,-.12187,.00625,.00625,12640384],[.2625,-.12187,.15,.00625,12640352],[.34063,-.12187,.00625,.00625,12640384],[.34687,-.12187,.00625,.00625,10535008],[-.49688,-.12812,.00625,.00625,12640384],[-.41563,-.12812,.15625,.00625,12640352],[-.33437,-.12812,.00625,.00625,12640384],[-.20938,-.12812,.00625,.00625,6324256],[-.20312,-.12812,.00625,.00625,12640384],[-.08125,-.12812,.2375,.00625,12640352],[.04063,-.12812,.00625,.00625,12640384],[.04688,-.12812,.00625,.00625,10543232],[.18438,-.12812,.00625,.00625,12640384],[.2625,-.12812,.15,.00625,12640352],[.34063,-.12812,.00625,.00625,12640384],[-.49688,-.13437,.00625,.00625,12640384],[-.41875,-.13437,.15,.00625,12640352],[-.34063,-.13437,.00625,.00625,14737504],[-.33437,-.13437,.00625,.00625,10535040],[-.20312,-.13437,.00625,.00625,12640384],[-.08125,-.13437,.2375,.00625,12640352],[.04063,-.13437,.00625,.00625,12640384],[.18438,-.13437,.00625,.00625,10535008],[.25938,-.13437,.14375,.00625,12640352],[.33437,-.13437,.00625,.00625,14737536],[.34063,-.13437,.00625,.00625,10535008],[-.49688,-.14062,.00625,.00625,12640384],[-.41875,-.14062,.15,.00625,12640352],[-.34063,-.14062,.00625,.00625,14737536],[-.20312,-.14062,.00625,.00625,10543232],[-.08438,-.14062,.23125,.00625,12640352],[.03438,-.14062,.00625,.00625,12640384],[.04063,-.14062,.00625,.00625,10535008],[.18438,-.14062,.00625,.00625,8429632],[.19062,-.14062,.00625,.00625,14737536],[.25938,-.14062,.13125,.00625,12640352],[.32812,-.14062,.00625,.00625,14737504],[.33437,-.14062,.00625,.00625,12640384],[-.49688,-.14688,.00625,.00625,10535008],[-.42188,-.14688,.14375,.00625,12640352],[-.34687,-.14688,.00625,.00625,14737536],[-.34063,-.14688,.00625,.00625,12640384],[-.20312,-.14688,.00625,.00625,8437856],[-.08438,-.14688,.23125,.00625,12640352],[.03438,-.14688,.00625,.00625,12640384],[.19062,-.14688,.00625,.00625,14737536],[.25,-.14688,.1125,.00625,12640352],[.30938,-.14688,.00625,.00625,14737504],[.31875,-.14688,.0125,.00625,12640352],[.32812,-.14688,.00625,.00625,12640384],[.33437,-.14688,.00625,.00625,10535008],[-.49062,-.15313,.00625,.00625,12640384],[-.41875,-.15313,.1375,.00625,12640352],[-.34687,-.15313,.00625,.00625,12640384],[-.34063,-.15313,.00625,.00625,8429664],[-.20312,-.15313,.00625,.00625,6332480],[-.0875,-.15313,.225,.00625,12640352],[.02813,-.15313,.00625,.00625,12640384],[.03438,-.15313,.00625,.00625,6332480],[.19062,-.15313,.00625,.00625,12640384],[.19687,-.15313,.00625,.00625,14737536],[.2625,-.15313,.125,.00625,12640352],[.32812,-.15313,.00625,.00625,12640384],[-.49062,-.15937,.00625,.00625,12640384],[-.41875,-.15937,.1375,.00625,12640352],[-.34687,-.15937,.00625,.00625,10543232],[-.19687,-.15937,.00625,.00625,14737536],[-.0875,-.15937,.2125,.00625,12640352],[.02187,-.15937,.00625,.00625,12640384],[.02813,-.15937,.00625,.00625,10535008],[.19687,-.15937,.00625,.00625,12640384],[.25938,-.15937,.11875,.00625,12640352],[.32188,-.15937,.00625,.00625,12640384],[.32812,-.15937,.00625,.00625,8429664],[-.49062,-.16562,.00625,.00625,10535008],[-.48438,-.16562,.00625,.00625,14737504],[-.41875,-.16562,.125,.00625,12640352],[-.35313,-.16562,.00625,.00625,12640384],[-.34687,-.16562,.00625,.00625,8429632],[-.19687,-.16562,.00625,.00625,12640384],[-.08438,-.16562,.21875,.00625,12640352],[.19687,-.16562,.00625,.00625,10543232],[.20312,-.16562,.00625,.00625,14737536],[.2125,-.16562,.0125,.00625,12640352],[.22187,-.16562,.00625,.00625,14737504],[.26875,-.16562,.0875,.00625,12640352],[.31562,-.16562,.00625,.00625,12640384],[.32188,-.16562,.00625,.00625,10535040],[-.48438,-.17188,.00625,.00625,14737536],[-.41875,-.17188,.125,.00625,12640352],[-.35313,-.17188,.00625,.00625,10535008],[-.19687,-.17188,.00625,.00625,10535008],[-.09062,-.17188,.20625,.00625,12640352],[.01562,-.17188,.00625,.00625,12640384],[.02187,-.17188,.00625,.00625,8429632],[.20312,-.17188,.00625,.00625,10535008],[.20938,-.17188,.00625,.00625,14737536],[.25938,-.17188,.09375,.00625,12640352],[.3125,-.17188,.0125,.00625,12640384],[-.48438,-.17813,.00625,.00625,12640384],[-.47813,-.17813,.00625,.00625,14737504],[-.41875,-.17813,.1125,.00625,12640352],[-.35938,-.17813,.00625,.00625,12640384],[-.19687,-.17813,.00625,.00625,8437856],[-.19062,-.17813,.00625,.00625,12640384],[-.09062,-.17813,.19375,.00625,12640352],[.00937,-.17813,.00625,.00625,14737504],[.01562,-.17813,.00625,.00625,12640384],[.20938,-.17813,.00625,.00625,8437856],[.21563,-.17813,.00625,.00625,12640384],[.25938,-.17813,.08125,.00625,12640352],[.30312,-.17813,.00625,.00625,12640384],[.30938,-.17813,.00625,.00625,10543232],[-.48438,-.18438,.00625,.00625,12640384],[-.47813,-.18438,.00625,.00625,14737536],[-.47187,-.18438,.00625,.00625,12640320],[-.41563,-.18438,.10625,.00625,12640352],[-.35938,-.18438,.00625,.00625,10535008],[-.19062,-.18438,.00625,.00625,14737536],[-.0875,-.18438,.2,.00625,12640352],[.22187,-.18438,.00625,.00625,12640384],[.25625,-.18438,.0625,.00625,12640352],[.29063,-.18438,.00625,.00625,12640384],[.29688,-.18438,.00625,.00625,12640352],[.30312,-.18438,.00625,.00625,8437856],[-.47813,-.19062,.00625,.00625,12640352],[-.47187,-.19062,.00625,.00625,14737504],[-.41875,-.19062,.1,.00625,12640352],[-.36562,-.19062,.00625,.00625,14737536],[-.19062,-.19062,.00625,.00625,12640384],[-.17813,-.19062,.01875,.00625,12640352],[-.16562,-.19062,.00625,.00625,14737504],[-.08125,-.19062,.1625,.00625,12640352],[.00313,-.19062,.00625,.00625,12640384],[.00937,-.19062,.00625,.00625,8437856],[.22187,-.19062,.00625,.00625,6324288],[.22812,-.19062,.00625,.00625,8437856],[.24063,-.19062,.01875,.00625,12640384],[.25312,-.19062,.00625,.00625,14737536],[.25938,-.19062,.00625,.00625,12640352],[.26562,-.19062,.00625,.00625,14737536],[.27813,-.19062,.01875,.00625,12640384],[.29063,-.19062,.00625,.00625,10535008],[-.47813,-.19687,.00625,.00625,12640384],[-.47187,-.19687,.00625,.00625,14737504],[-.42188,-.19687,.09375,.00625,12640352],[-.36875,-.19687,.0125,.00625,12640384],[-.19062,-.19687,.00625,.00625,10535008],[-.18438,-.19687,.00625,.00625,14737536],[-.17188,-.19687,.01875,.00625,12640352],[-.15937,-.19687,.00625,.00625,14737504],[-.08125,-.19687,.15,.00625,12640352],[-.00313,-.19687,.00625,.00625,12640384],[.00313,-.19687,.00625,.00625,10535008],[.24063,-.19687,.00625,.00625,6332512],[.24688,-.19687,.00625,.00625,10535040],[.25312,-.19687,.00625,.00625,10543232],[.2625,-.19687,.0125,.00625,12640384],[.27187,-.19687,.00625,.00625,10535008],[.27813,-.19687,.00625,.00625,8429664],[-.47813,-.20312,.00625,.00625,8429664],[-.47187,-.20312,.00625,.00625,12640384],[-.42188,-.20312,.09375,.00625,12640352],[-.37188,-.20312,.00625,.00625,12640384],[-.18438,-.20312,.00625,.00625,12640384],[-.09688,-.20312,.16875,.00625,12640352],[-.00625,-.20312,.0125,.00625,12640384],[-.47187,-.20938,.00625,.00625,12640384],[-.425,-.20938,.0875,.00625,12640352],[-.375,-.20938,.0125,.00625,12640384],[-.18438,-.20938,.00625,.00625,8437856],[-.175,-.20938,.0125,.00625,12640384],[-.1625,-.20938,.0125,.00625,12640352],[-.15313,-.20938,.00625,.00625,14737504],[-.08125,-.20938,.1375,.00625,12640352],[-.00937,-.20938,.00625,.00625,12640384],[-.47187,-.21563,.00625,.00625,8429664],[-.46563,-.21563,.00625,.00625,14737536],[-.45937,-.21563,.00625,.00625,14737504],[-.425,-.21563,.0625,.00625,12640352],[-.39062,-.21563,.00625,.00625,14737504],[-.38438,-.21563,.00625,.00625,12640352],[-.37812,-.21563,.00625,.00625,12640384],[-.37188,-.21563,.00625,.00625,8437856],[-.17813,-.21563,.00625,.00625,10543232],[-.17188,-.21563,.00625,.00625,12640384],[-.09375,-.21563,.15,.00625,12640352],[-.01562,-.21563,.00625,.00625,12640384],[-.00937,-.21563,.00625,.00625,8437856],[-.46563,-.22187,.00625,.00625,12640384],[-.425,-.22187,.075,.00625,12640352],[-.38438,-.22187,.00625,.00625,14737504],[-.37812,-.22187,.00625,.00625,10543200],[-.16875,-.22187,.0125,.00625,12640384],[-.09375,-.22187,.1375,.00625,12640352],[-.02187,-.22187,.00625,.00625,12640384],[-.01562,-.22187,.00625,.00625,10543200],[-.46563,-.22812,.00625,.00625,8437856],[-.45937,-.22812,.00625,.00625,12640384],[-.425,-.22812,.0625,.00625,12640352],[-.39062,-.22812,.00625,.00625,14737504],[-.38438,-.22812,.00625,.00625,12640384],[-.37812,-.22812,.00625,.00625,8437856],[-.1625,-.22812,.0125,.00625,12640384],[-.09375,-.22812,.125,.00625,12640352],[-.02813,-.22812,.00625,.00625,12640384],[-.02187,-.22812,.00625,.00625,10543232],[-.45937,-.23438,.00625,.00625,12640384],[-.45,-.23438,.0125,.00625,12640352],[-.44062,-.23438,.00625,.00625,14737504],[-.4125,-.23438,.05,.00625,12640352],[-.38438,-.23438,.00625,.00625,10543232],[-.15625,-.23438,.0125,.00625,12640384],[-.09375,-.23438,.1125,.00625,12640352],[-.03438,-.23438,.00625,.00625,12640384],[-.02813,-.23438,.00625,.00625,10535008],[-.45937,-.24063,.00625,.00625,10535008],[-.45312,-.24063,.00625,.00625,12640384],[-.42188,-.24063,.05625,.00625,12640352],[-.39062,-.24063,.00625,.00625,14737504],[-.15313,-.24063,.00625,.00625,10535008],[-.14688,-.24063,.00625,.00625,12640384],[-.09375,-.24063,.1,.00625,12640352],[-.04063,-.24063,.00625,.00625,12640384],[-.03438,-.24063,.00625,.00625,8429664],[-.45312,-.24688,.00625,.00625,10543232],[-.42188,-.24688,.05625,.00625,12640352],[-.39062,-.24688,.00625,.00625,10543200],[-.14688,-.24688,.00625,.00625,6324288],[-.14062,-.24688,.00625,.00625,10543232],[-.13437,-.24688,.00625,.00625,12640384],[-.09062,-.24688,.08125,.00625,12640352],[-.04688,-.24688,.00625,.00625,10543232],[-.45312,-.25312,.00625,.00625,8429664],[-.44688,-.25312,.00625,.00625,12640384],[-.42188,-.25312,.04375,.00625,12640352],[-.39687,-.25312,.00625,.00625,14737536],[-.12812,-.25312,.00625,.00625,12640384],[-.12187,-.25312,.00625,.00625,10535008],[-.1125,-.25312,.0125,.00625,12640384],[-.1,-.25312,.0125,.00625,14737536],[-.09062,-.25312,.00625,.00625,12640384],[-.08438,-.25312,.00625,.00625,14737536],[-.07187,-.25312,.01875,.00625,12640384],[-.05937,-.25312,.00625,.00625,10543200],[-.05312,-.25312,.00625,.00625,6332480],[-.44688,-.25938,.00625,.00625,10535008],[-.425,-.25938,.0375,.00625,12640352],[-.40313,-.25938,.00625,.00625,14737536],[-.39687,-.25938,.00625,.00625,12640384],[-.11563,-.25938,.00625,.00625,8429664],[-.10938,-.25938,.00625,.00625,10535008],[-.10312,-.25938,.00625,.00625,10543232],[-.09375,-.25938,.0125,.00625,12640384],[-.08438,-.25938,.00625,.00625,10543232],[-.07812,-.25938,.00625,.00625,10535008],[-.07187,-.25938,.00625,.00625,6332512],[-.44062,-.26562,.00625,.00625,12640384],[-.42188,-.26562,.03125,.00625,12640352],[-.40313,-.26562,.00625,.00625,14737536],[-.44062,-.27187,.00625,.00625,8429664],[-.43438,-.27187,.00625,.00625,12640384],[-.42188,-.27187,.01875,.00625,12640352],[-.40937,-.27187,.00625,.00625,14737504],[-.40313,-.27187,.00625,.00625,10543200],[-.39687,-.27187,.00625,.00625,4227136],[-.43438,-.27813,.00625,.00625,10543232],[-.425,-.27813,.0125,.00625,12640352],[-.41563,-.27813,.00625,.00625,12640320],[-.40937,-.27813,.00625,.00625,12640384],[-.40313,-.27813,.00625,.00625,10535008],[-.42812,-.28437,.00625,.00625,12640384],[-.41875,-.28437,.0125,.00625,12640352],[-.40937,-.28437,.00625,.00625,12640384],[-.42812,-.29063,.00625,.00625,10535008],[-.41875,-.29063,.0125,.00625,12640384],[-.40937,-.29063,.00625,.00625,8429632],[-.42188,-.29688,.00625,.00625,12640384],[-.41563,-.29688,.00625,.00625,12640416],[-.42188,-.30312,.00625,.00625,6332512]]},cxo:{ratio:.5938,spans:[[-.21563,.29375,.21875,.00625,15784080],[-.10313,.29375,.00625,.00625,7901304],[-.09687,.29375,.00625,.00625,3164256],[.10625,.29375,.025,.00625,15765624],[.24687,.29375,.00625,.00625,7901352],[.28438,.29375,.06875,.00625,4749456],[.32188,.29375,.00625,.00625,7901352],[-.24687,.2875,.20625,.00625,15777936],[-.125,.2875,.0375,.00625,16767072],[-.10313,.2875,.00625,.00625,6316128],[-.09375,.2875,.01249,.00625,3164280],[.10625,.2875,.0375,.00625,15765624],[.26563,.2875,.09374,.00625,6322320],[.32813,.2875,.03123,.00625,3170424],[.34688,.2875,.00625,.00625,6328464],[-.24687,.28125,.24375,.00625,15777936],[-.11563,.28125,.01874,.00625,16767072],[-.09688,.28125,.01876,.00625,4737120],[-.08437,.28125,.00625,.00625,6322320],[.10625,.28125,.05,.00625,15765624],[.25313,.28125,.10626,.00625,6322320],[.33438,.28125,.05625,.00625,3170424],[-.37187,.275,.01875,.00625,15777936],[-.23438,.275,.25625,.00625,16754784],[-.09376,.275,.025,.00625,3164256],[-.07812,.275,.00625,.00625,4749456],[.10625,.275,.06251,.00625,15765624],[.28438,.275,.19375,.00625,4749456],[-.38437,.26875,.01875,.00625,15777936],[-.24063,.26875,.26875,.00625,16754784],[-.09063,.26875,.03125,.00625,3164280],[-.07188,.26875,.00625,.00625,6322320],[.10625,.26875,.07499,.00625,14192736],[.28437,.26875,.21876,.00625,4743312],[-.25625,.2625,.2875,.00625,15777912],[-.10938,.2625,.00625,.00625,9474144],[-.0875,.2625,.0375,.00625,3164280],[-.06562,.2625,.00625,.00625,4749456],[.09688,.2625,.06876,.00625,14192736],[.1375,.2625,.01249,.00625,16736328],[.14687,.2625,.00625,.00625,15759480],[.28437,.2625,.23124,.00625,4743312],[-.40625,.25625,.01249,.00625,15777936],[-.25625,.25625,.2875,.00625,16754784],[-.0875,.25625,.05002,.00625,4743264],[-.05938,.25625,.00625,.00625,6322320],[.0625,.25625,.01251,.00625,14192760],[.1125,.25625,.0875,.00625,16742496],[.16251,.25625,.0125,.00625,6322296],[.29063,.25625,.24375,.00625,3170448],[-.26875,.25,.3,.00625,15777912],[-.11562,.25,.00625,.00625,11047008],[-.08438,.25,.05626,.00625,3164256],[-.05312,.25,.00625,.00625,6322320],[.09062,.25,.08127,.00625,14192736],[.14375,.25,.02499,.00625,16736328],[.15938,.25,.00625,.00625,12607584],[.29063,.25,.25624,.00625,4743288],[-.27187,.24375,.30623,.00625,15777912],[-.08438,.24375,.06874,.00625,4743264],[-.04688,.24375,.00625,.00625,6322320],[.0875,.24375,.0875,.00625,14192736],[.14688,.24375,.03126,.00625,16736328],[.16563,.24375,.00625,.00625,12607584],[.29688,.24375,.25624,.00625,4743288],[-.27812,.2375,.30624,.00625,15771744],[-.12188,.2375,.00625,.00625,9468024],[-.07813,.2375,.08124,.00625,3164256],[.08438,.2375,.09375,.00625,14192736],[.15313,.2375,.04375,.00625,16736352],[.30312,.2375,.25626,.00625,4743288],[-.28438,.23125,.30624,.00625,15771744],[-.12812,.23125,.00625,.00625,11047008],[-.08125,.23125,.08751,.00625,3164256],[-.03437,.23125,.00625,.00625,4743312],[.08126,.23125,.1,.00625,14192736],[.15625,.23125,.04999,.00625,16736352],[.30937,.23125,.25626,.00625,4743288],[.44063,.23125,.00625,.00625,9480384],[-.2875,.225,.31249,.00625,15771744],[-.07813,.225,.10625,.00625,3164256],[.07812,.225,.10626,.00625,14192736],[.15937,.225,.05624,.00625,16736352],[.31563,.225,.25625,.00625,4743288],[-.29688,.21875,.30625,.00625,15771768],[-.14062,.21875,.00625,.00625,12619872],[-.08125,.21875,.1125,.00625,3164256],[-.02187,.21875,.00625,.00625,4743312],[.04375,.21875,.05001,.00625,14192760],[.12813,.21875,.11875,.00625,16742496],[.19063,.21875,.00625,.00625,12607584],[.32188,.21875,.25625,.00625,4743288],[-.30312,.2125,.30624,.00625,15771768],[-.14687,.2125,.00625,.00625,11047032],[-.08125,.2125,.12501,.00625,3164256],[-.01562,.2125,.00625,.00625,4749456],[.07187,.2125,.11876,.00625,14192736],[.16563,.2125,.06875,.00625,16736352],[.32812,.2125,.25625,.00625,4743288],[-.30937,.20625,.30625,.00625,15771768],[-.14688,.20625,.01875,.00625,6322296],[-.07188,.20625,.13125,.00625,3164280],[.06875,.20625,.125,.00625,14192736],[.16875,.20625,.07499,.00625,16736352],[.33437,.20625,.25625,.00625,4743288],[-.31563,.2,.29374,.00625,15765600],[-.16563,.2,.00625,.00625,7895160],[-.08125,.2,.16251,.00625,3170424],[.03438,.2,.06875,.00625,12619872],[.13438,.2,.13125,.00625,16742496],[.20625,.2,.0125,.00625,15747144],[.3375,.2,.25001,.00625,4743288],[-.3375,.19375,.26251,.00625,15771768],[-.19687,.19375,.01875,.00625,12619872],[-.18125,.19375,.01251,.00625,7895160],[-.08437,.19375,.18125,.00625,3170424],[.06875,.19375,.125,.00625,14192736],[.17187,.19375,.08124,.00625,16736352],[.21562,.19375,.00625,.00625,11034720],[.34375,.19375,.24998,.00625,3170424],[-.46875,.1875,.01249,.00625,15771792],[-.39375,.1875,.1375,.00625,16748640],[-.31563,.1875,.01875,.00625,15777912],[-.10312,.1875,.23124,.00625,3170424],[.07187,.1875,.11877,.00625,14192736],[.17188,.1875,.08125,.00625,16736352],[.21562,.1875,.00625,.00625,12601440],[.2375,.1875,.03751,.00625,3170424],[.25938,.1875,.00625,.00625,7895184],[.3125,.1875,.01251,.00625,6322320],[.39688,.1875,.15626,.00625,3170424],[-.40312,.18125,.14375,.00625,15771768],[-.16563,.18125,.10625,.00625,4749456],[-.05,.18125,.125,.00625,3164280],[.01562,.18125,.00625,.00625,6322296],[.04376,.18125,.05,.00625,14186568],[.12813,.18125,.11875,.00625,16748640],[.2,.18125,.02499,.00625,16730184],[.21562,.18125,.00625,.00625,12601440],[.22813,.18125,.01875,.00625,3170424],[.24062,.18125,.00625,.00625,9480384],[.32812,.18125,.00625,.00625,7901352],[.40312,.18125,.14375,.00625,3170424],[-.40938,.175,.14374,.00625,15771768],[-.09375,.175,.23749,.00625,4743312],[.08124,.175,.11252,.00625,14186592],[.175,.175,.07499,.00625,16736328],[.21875,.175,.01251,.00625,7889016],[.22813,.175,.00625,.00625,9480360],[.34687,.175,.01876,.00625,6322320],[.41875,.175,.125,.00625,3170424],[-.41563,.16875,.13125,.00625,15771768],[-.15312,.16875,.10624,.00625,4749456],[-.0375,.16875,.12499,.00625,3164280],[.02812,.16875,.00625,.00625,6322296],[.08125,.16875,.10001,.00625,14186568],[.16875,.16875,.07499,.00625,16736352],[.20937,.16875,.00625,.00625,7882848],[.21562,.16875,.00625,.00625,4743288],[.41563,.16875,.13125,.00625,4743288],[-.42188,.1625,.11877,.00625,15765600],[-.35938,.1625,.00625,.00625,15784080],[-.08125,.1625,.23752,.00625,4743312],[.0875,.1625,.1,.00625,14186592],[.16875,.1625,.06251,.00625,16736328],[.20312,.1625,.00625,.00625,7882848],[.20937,.1625,.00625,.00625,6322320],[.37188,.1625,.03125,.00625,6322320],[.4375,.1625,.10001,.00625,3170424],[-.43125,.15625,.11251,.00625,15765624],[-.36875,.15625,.01251,.00625,16760928],[-.07499,.15625,.23749,.00625,4743312],[.09063,.15625,.09375,.00625,14186592],[.16562,.15625,.05626,.00625,16736328],[.19688,.15625,.00625,.00625,7882848],[.20312,.15625,.00625,.00625,4743288],[.38125,.15625,.03751,.00625,6322320],[.44375,.15625,.08751,.00625,3170424],[-.42813,.15,.11875,.00625,15765600],[-.06875,.15,.23752,.00625,4743312],[.09375,.15,.08751,.00625,14186592],[.16249,.15,.05,.00625,16736328],[.19376,.15,.0125,.00625,7888992],[.39063,.15,.04375,.00625,4749456],[.45,.15,.075,.00625,3164280],[-.4875,.14375,.01249,.00625,15771768],[-.44063,.14375,.08125,.00625,16742496],[-.38749,.14375,.02499,.00625,15777888],[-.0625,.14375,.23749,.00625,4743288],[.09687,.14375,.08127,.00625,14186592],[.15937,.14375,.04375,.00625,16736328],[.18437,.14375,.00625,.00625,7888992],[.19063,.14375,.00625,.00625,3170424],[.39688,.14375,.04375,.00625,4749456],[.45625,.14375,.075,.00625,3164280],[-.44687,.1375,.09373,.00625,15765624],[-.39063,.1375,.01874,.00625,16760928],[-.37812,.1375,.00625,.00625,15784080],[-.05626,.1375,.2375,.00625,4743312],[.10313,.1375,.08125,.00625,14186592],[.15938,.1375,.03126,.00625,16736328],[.17812,.1375,.00625,.00625,7888992],[.18437,.1375,.00625,.00625,3170424],[.37813,.1375,.00625,.00625,7901352],[.43749,.1375,.11251,.00625,3170448],[-.43749,.13125,.11247,.00625,15765600],[-.05,.13125,.23751,.00625,4743312],[.10625,.13125,.075,.00625,14186592],[.15625,.13125,.025,.00625,16736328],[.17188,.13125,.00625,.00625,7888992],[.18124,.13125,.0125,.00625,3170424],[.40626,.13125,.05,.00625,4749456],[.46249,.13125,.0625,.00625,3164280],[-.45313,.125,.08124,.00625,15759456],[-.4,.125,.02501,.00625,16760928],[-.38438,.125,.00625,.00625,15784104],[-.04375,.125,.23751,.00625,4743288],[.10312,.125,.05627,.00625,12613728],[.14688,.125,.03126,.00625,16736352],[.16563,.125,.00625,.00625,7888992],[.175,.125,.0125,.00625,3170424],[.44375,.125,.1125,.00625,3170448],[-.49688,.11875,.00625,.00625,15771792],[-.45625,.11875,.07499,.00625,16742496],[-.40312,.11875,.03125,.00625,15777888],[-.0375,.11875,.23748,.00625,3170424],[.10625,.11875,.05,.00625,12613728],[.14375,.11875,.02499,.00625,16736352],[.15938,.11875,.00625,.00625,7888992],[.17187,.11875,.01874,.00625,3170424],[.41563,.11875,.05626,.00625,4749456],[.47187,.11875,.05624,.00625,3164280],[-.44375,.1125,.11251,.00625,15765600],[-.03437,.1125,.23125,.00625,3170424],[.08437,.1125,.00625,.00625,6322320],[.10938,.1125,.04375,.00625,14186592],[.14062,.1125,.01874,.00625,16736328],[.15312,.1125,.00625,.00625,7888992],[.16563,.1125,.01875,.00625,3170424],[.41875,.1125,.0625,.00625,4749456],[.475,.1125,.05,.00625,3164280],[-.4625,.10625,.07501,.00625,15759456],[-.40937,.10625,.03125,.00625,16760928],[-.39062,.10625,.00625,.00625,15784104],[-.02812,.10625,.23125,.00625,3170424],[.09062,.10625,.00625,.00625,6322320],[.1125,.10625,.0375,.00625,14186592],[.1375,.10625,.01249,.00625,16736328],[.15625,.10625,.02501,.00625,7889016],[.17188,.10625,.00625,.00625,3164280],[.44687,.10625,.10624,.00625,3170448],[-.4625,.1,.07501,.00625,15765624],[-.40937,.1,.03125,.00625,16760928],[-.02186,.1,.23123,.00625,3170424],[.09688,.1,.00625,.00625,6322320],[.11875,.1,.0375,.00625,14186592],[.14062,.1,.00625,.00625,7888992],[.15625,.1,.025,.00625,3170424],[.17188,.1,.00625,.00625,6322320],[.44687,.1,.10625,.00625,3170424],[-.4625,.09375,.07501,.00625,15765624],[-.40937,.09375,.03125,.00625,16760928],[-.0125,.09375,.23751,.00625,4743288],[.11876,.09375,.02499,.00625,15759456],[.13438,.09375,.00625,.00625,7888992],[.15625,.09375,.03751,.00625,3170424],[.425,.09375,.0625,.00625,6322320],[.475,.09375,.03751,.00625,3170424],[.49687,.09375,.00625,.00625,1585248],[-.46563,.0875,.06876,.00625,15759480],[-.4125,.0875,.03751,.00625,16760928],[-.00938,.0875,.23125,.00625,4743288],[.10938,.0875,.00625,.00625,9468024],[.11875,.0875,.0125,.00625,15759456],[.12813,.0875,.00625,.00625,7888992],[.15313,.0875,.04375,.00625,3170424],[.39687,.0875,.00625,.00625,6322344],[.44688,.0875,.09374,.00625,3170448],[.49687,.0875,.00625,.00625,1585248],[-.46563,.08125,.06876,.00625,15759456],[-.4125,.08125,.03751,.00625,16760928],[-.00625,.08125,.22499,.00625,3170424],[.10938,.08125,.00625,.00625,7895184],[.11562,.08125,.00625,.00625,15759456],[.12187,.08125,.00625,.00625,7888992],[.15,.08125,.05,.00625,3170424],[.44375,.08125,.10001,.00625,3170424],[.49687,.08125,.00625,.00625,1585248],[-.46563,.075,.06876,.00625,15759456],[-.4125,.075,.03751,.00625,16760928],[-.11875,.075,.01251,.00625,6328464],[-.03437,.075,.15625,.00625,3164280],[.07813,.075,.06876,.00625,4749456],[.11562,.075,.00625,.00625,15759456],[.12187,.075,.00625,.00625,11034720],[.15,.075,.05,.00625,3164280],[.44375,.075,.10002,.00625,3170424],[.49687,.075,.00625,.00625,1585248],[-.49063,.06875,.01875,.00625,15759480],[-.45938,.06875,.04375,.00625,16736328],[-.41562,.06875,.04375,.00625,15771744],[-.11875,.06875,.02499,.00625,6322320],[-.03124,.06875,.15,.00625,3164280],[.075,.06875,.0625,.00625,4749456],[.11876,.06875,.02499,.00625,12613728],[.15313,.06875,.04375,.00625,3164256],[.39687,.06875,.00625,.00625,6328488],[.44688,.06875,.09376,.00625,3170424],[.49687,.06875,.00625,.00625,1585248],[-.49688,.0625,.00625,.00625,15765624],[-.4625,.0625,.06249,.00625,16736352],[-.4125,.0625,.03751,.00625,16760928],[-.12188,.0625,.03125,.00625,6322320],[-.00313,.0625,.20626,.00625,3170424],[.10313,.0625,.00625,.00625,9468024],[.11875,.0625,.02499,.00625,15759456],[.13438,.0625,.00625,.00625,11034720],[.15625,.0625,.03751,.00625,1585224],[.43437,.0625,.08126,.00625,4749456],[.4875,.0625,.02499,.00625,3164256],[-.46875,.05625,.06251,.00625,15753312],[-.41563,.05625,.04375,.00625,16754784],[-.12188,.05625,.04374,.00625,6322320],[-.00313,.05625,.19375,.00625,3170424],[.09688,.05625,.00625,.00625,9468024],[.11875,.05625,.0375,.00625,15759456],[.14062,.05625,.00625,.00625,11034720],[.15937,.05625,.03126,.00625,1585224],[.44687,.05625,.10624,.00625,3170424],[-.46875,.05,.06251,.00625,15753312],[-.4125,.05,.05001,.00625,16754784],[-.12187,.05,.05625,.00625,6322320],[-.025,.05,.13751,.00625,3164280],[.06563,.05,.04375,.00625,4749456],[.09062,.05,.00625,.00625,9468024],[.11875,.05,.04999,.00625,15759432],[.14687,.05,.00625,.00625,11034720],[.1625,.05,.02501,.00625,3158088],[.44686,.05,.10626,.00625,3170424],[-.49688,.04375,.00625,.00625,15765648],[-.44375,.04375,.09998,.00625,16736352],[-.39062,.04375,.00625,.00625,15777912],[-.12813,.04375,.05625,.00625,6328488],[-.00938,.04375,.18125,.00625,3170448],[.08437,.04375,.00625,.00625,9468024],[.09688,.04375,.01876,.00625,14180424],[.12812,.04375,.04374,.00625,16742496],[.15312,.04375,.00625,.00625,11028576],[.16563,.04375,.01875,.00625,1585224],[.17812,.04375,.00625,.00625,4737120],[.44062,.04375,.10624,.00625,3170424],[.49687,.04375,.00625,.00625,1585224],[-.46562,.0375,.05625,.00625,16736328],[-.4125,.0375,.05001,.00625,16754784],[-.15937,.0375,.00625,.00625,6328488],[-.04063,.0375,.23125,.00625,4743312],[.07812,.0375,.00625,.00625,9468024],[.10625,.0375,.05,.00625,14186568],[.14375,.0375,.02499,.00625,16736352],[.15938,.0375,.00625,.00625,11028576],[.17187,.0375,.01874,.00625,3158088],[.4375,.0375,.10001,.00625,4743288],[.49062,.0375,.00625,.00625,1591392],[.49687,.0375,.00625,.00625,6322320],[-.46562,.03125,.05625,.00625,15753312],[-.4125,.03125,.05,.00625,16754784],[-.38438,.03125,.00625,.00625,15777936],[-.125,.03125,.08751,.00625,4749456],[-.01875,.03125,.12501,.00625,3164280],[.05625,.03125,.025,.00625,4749456],[.07188,.03125,.00625,.00625,9468024],[.10312,.03125,.05625,.00625,14186568],[.14688,.03125,.03126,.00625,16736352],[.16563,.03125,.00625,.00625,11028576],[.175,.03125,.01249,.00625,3158088],[.38438,.03125,.00625,.00625,6322320],[.44062,.03125,.10625,.00625,3170424],[-.4375,.025,.11249,.00625,15759456],[-.12501,.025,.10002,.00625,4749456],[-.01562,.025,.11875,.00625,3164280],[.05312,.025,.01875,.00625,4749456],[.06563,.025,.00625,.00625,9468e3],[.1,.025,.06251,.00625,14186568],[.15,.025,.0375,.00625,16736352],[.17188,.025,.00625,.00625,11028576],[.18124,.025,.0125,.00625,3158088],[.43438,.025,.10625,.00625,4743312],[.49062,.025,.00625,.00625,1585224],[-.4875,.01875,.01249,.00625,15759480],[-.45937,.01875,.04375,.00625,16736328],[-.40625,.01875,.0625,.00625,16754784],[-.12812,.01875,.10625,.00625,4749456],[-.01563,.01875,.11874,.00625,3164256],[.05,.01875,.0125,.00625,4749456],[.05937,.01875,.00625,.00625,9468e3],[.09688,.01875,.06875,.00625,14186568],[.15313,.01875,.04375,.00625,16736352],[.17812,.01875,.00625,.00625,11028576],[.18437,.01875,.00625,.00625,3158088],[.19063,.01875,.00625,.00625,4737144],[.37813,.01875,.00625,.00625,6322320],[.4375,.01875,.11249,.00625,3170424],[-.4625,.0125,.05001,.00625,15753288],[-.40313,.0125,.06875,.00625,16754784],[-.13125,.0125,.1125,.00625,4749456],[-.0125,.0125,.125,.00625,3164280],[.05312,.0125,.00625,.00625,9468e3],[.09375,.0125,.075,.00625,14186568],[.15625,.0125,.04999,.00625,16736352],[.18437,.0125,.00625,.00625,11028576],[.19063,.0125,.00625,.00625,4737120],[.43125,.0125,.1125,.00625,3170424],[.49062,.0125,.00625,.00625,6322320],[-.4625,.00625,.05001,.00625,15753312],[-.40313,.00625,.06875,.00625,16754784],[-.36562,.00625,.00625,.00625,15777960],[-.13125,.00625,.12501,.00625,4749456],[-.01563,.00625,.10626,.00625,3164256],[.04063,.00625,.00625,.00625,4743312],[.04688,.00625,.00625,.00625,9468e3],[.09062,.00625,.08125,.00625,14186568],[.15938,.00625,.05625,.00625,16736352],[.19063,.00625,.00625,.00625,11028576],[.19688,.00625,.00625,.00625,3164256],[.42812,.00625,.11877,.00625,4749456],[-.425,0,.12501,.00625,15759456],[-.35938,0,.00625,.00625,15777936],[-.08125,0,.23752,.00625,4743288],[.04063,0,.00625,.00625,9468e3],[.0875,0,.08751,.00625,14186568],[.1625,0,.0625,.00625,16736352],[.19688,0,.00625,.00625,11028576],[.20312,0,.00625,.00625,4737120],[.425,0,.12501,.00625,3170424],[-.45625,-.00625,.05,.00625,15753312],[-.39375,-.00625,.07499,.00625,16754784],[-.35313,-.00625,.00625,.00625,15777936],[-.13749,-.00625,.1375,.00625,4749456],[-.02188,-.00625,.09376,.00625,3164256],[.02812,-.00625,.00625,.00625,4743312],[.03438,-.00625,.00625,.00625,9468e3],[.08438,-.00625,.09376,.00625,14186568],[.16563,-.00625,.06875,.00625,16736352],[.20312,-.00625,.00625,.00625,11028576],[.20937,-.00625,.00625,.00625,4737120],[.41874,-.00625,.125,.00625,3170424],[-.47813,-.0125,.00625,.00625,15759480],[-.45313,-.0125,.04374,.00625,16736328],[-.3875,-.0125,.0875,.00625,16754784],[-.09375,-.0125,.23749,.00625,4743288],[.02812,-.0125,.00625,.00625,9468e3],[.08125,-.0125,.10001,.00625,14186568],[.16875,-.0125,.07499,.00625,16736352],[.20937,-.0125,.00625,.00625,11028576],[.21562,-.0125,.00625,.00625,3158112],[.22188,-.0125,.00625,.00625,6316152],[.41251,-.0125,.13749,.00625,4743288],[-.45313,-.01875,.04374,.00625,15753312],[-.38125,-.01875,.10001,.00625,16754784],[-.09687,-.01875,.23124,.00625,3164280],[.02187,-.01875,.00625,.00625,9468e3],[.07813,-.01875,.10625,.00625,14186568],[.17187,-.01875,.08124,.00625,16736352],[.21562,-.01875,.00625,.00625,9455712],[.22188,-.01875,.00625,.00625,1591392],[.22813,-.01875,.00625,.00625,4743288],[.40624,-.01875,.1375,.00625,4743288],[-.47187,-.025,.00625,.00625,15759480],[-.45,-.025,.0375,.00625,15747144],[-.375,-.025,.1125,.00625,16754784],[-.10312,-.025,.23124,.00625,3170424],[.01562,-.025,.00625,.00625,9468e3],[.04688,-.025,.05626,.00625,14192712],[.14375,-.025,.13751,.00625,16742496],[.21562,-.025,.00625,.00625,12601416],[.23125,-.025,.02499,.00625,3164256],[.40001,-.025,.14999,.00625,3170424],[-.44687,-.03125,.04375,.00625,15753312],[-.32188,-.03125,.20626,.00625,16754784],[-.20938,-.03125,.01875,.00625,11040864],[-.16563,-.03125,.06875,.00625,7889016],[-.09376,-.03125,.075,.00625,3170448],[-.03438,-.03125,.04376,.00625,1591392],[-.00312,-.03125,.01876,.00625,3170448],[.00938,-.03125,.00625,.00625,9468e3],[.04062,-.03125,.05626,.00625,14192712],[.14063,-.03125,.14375,.00625,16742496],[.21562,-.03125,.00625,.00625,12601440],[.24375,-.03125,.05,.00625,3164256],[.27187,-.03125,.00625,.00625,6322320],[.29688,-.03125,.00625,.00625,6322320],[.38437,-.03125,.16876,.00625,3170424],[-.46563,-.0375,.00625,.00625,15759480],[-.44687,-.0375,.03125,.00625,15747144],[-.30624,-.0375,.24998,.00625,15765600],[-.17812,-.0375,.00625,.00625,12607584],[-.15,-.0375,.05,.00625,7889016],[-.09375,-.0375,.06251,.00625,3170448],[-.03125,-.0375,.0625,.00625,1591392],[.00313,-.0375,.00625,.00625,9468024],[.0375,-.0375,.0625,.00625,14192712],[.14062,-.0375,.14374,.00625,16742496],[.2375,-.0375,.05,.00625,7882848],[.36562,-.0375,.20624,.00625,3164280],[-.3125,-.04375,.3,.00625,15753312],[-.15625,-.04375,.01249,.00625,9461880],[-.07499,-.04375,.15,.00625,3170424],[.06875,-.04375,.125,.00625,14192736],[.16875,-.04375,.07499,.00625,16736352],[.20937,-.04375,.00625,.00625,9455712],[.3375,-.04375,.24998,.00625,3164256],[-.44062,-.05,.03125,.00625,15747168],[-.29062,-.05,.26876,.00625,16748640],[-.15313,-.05,.00625,.00625,12613728],[-.10937,-.05,.08124,.00625,6316152],[-.04063,-.05,.05624,.00625,3164256],[-.00938,-.05,.00625,.00625,6322320],[.07187,-.05,.11876,.00625,14192736],[.16563,-.05,.06875,.00625,16736352],[.20312,-.05,.00625,.00625,9455712],[.33124,-.05,.25001,.00625,3164256],[-.29687,-.05625,.30625,.00625,15753312],[-.14062,-.05625,.00625,.00625,7888992],[-.07812,-.05625,.11876,.00625,3170424],[-.01562,-.05625,.00625,.00625,6322320],[.075,-.05625,.11251,.00625,14192736],[.1625,-.05625,.0625,.00625,16736352],[.19688,-.05625,.00625,.00625,9455712],[.325,-.05625,.25,.00625,3164256],[.45312,-.05625,.00625,.00625,6328488],[-.44688,-.0625,.00625,.00625,15759480],[-.43125,-.0625,.02498,.00625,15747144],[-.27812,-.0625,.28125,.00625,16748640],[-.13438,-.0625,.00625,.00625,9461856],[-.09687,-.0625,.06876,.00625,3170424],[-.05625,-.0625,.01251,.00625,1585248],[-.03437,-.0625,.03126,.00625,3170424],[.07812,-.0625,.10625,.00625,14192736],[.15937,-.0625,.05624,.00625,16736352],[.19063,-.0625,.00625,.00625,9455712],[.32188,-.0625,.25624,.00625,3164256],[-.43125,-.06875,.02498,.00625,15753336],[-.27501,-.06875,.28751,.00625,16748640],[-.12812,-.06875,.00625,.00625,7888992],[-.07813,-.06875,.09376,.00625,3170424],[-.02813,-.06875,.00625,.00625,6322320],[.08125,-.06875,.1,.00625,14192736],[.15625,-.06875,.04999,.00625,16736352],[.18437,-.06875,.00625,.00625,9455712],[.3125,-.06875,.25,.00625,3158112],[.44063,-.06875,.00625,.00625,4749456],[-.42813,-.075,.01875,.00625,15753336],[-.27187,-.075,.29375,.00625,16748640],[-.09688,-.075,.05626,.00625,6316152],[-.0625,-.075,.01249,.00625,1585248],[-.04688,-.075,.01875,.00625,3170424],[-.03437,-.075,.00625,.00625,6322320],[.08438,-.075,.09375,.00625,14192736],[.15313,-.075,.04374,.00625,16736352],[.17812,-.075,.00625,.00625,9455712],[.30624,-.075,.25001,.00625,3158112],[.43437,-.075,.00625,.00625,4743312],[-.42812,-.08125,.00625,.00625,15759480],[-.41875,-.08125,.0125,.00625,15747144],[-.26874,-.08125,.2875,.00625,16748640],[-.12188,-.08125,.00625,.00625,12607584],[-.09375,-.08125,.04999,.00625,4743288],[-.05625,-.08125,.025,.00625,1591392],[-.04063,-.08125,.00625,.00625,6322320],[.0875,-.08125,.08751,.00625,14192736],[.15,-.08125,.0375,.00625,16736352],[.17188,-.08125,.00625,.00625,9455712],[.2375,-.08125,.12499,.00625,1585248],[.36562,-.08125,.13125,.00625,3170424],[-.26875,-.0875,.29999,.00625,15753312],[-.11562,-.0875,.00625,.00625,9461856],[-.08125,-.0875,.06249,.00625,3170424],[-.04688,-.0875,.00625,.00625,6322320],[.10625,-.0875,.1125,.00625,14186592],[.16563,-.0875,.00625,.00625,9455712],[.29375,-.0875,.24999,.00625,3158112],[.42188,-.0875,.00625,.00625,6322320],[-.39062,-.09375,.04374,.00625,15771768],[-.24063,-.09375,.25627,.00625,16742496],[-.09375,-.09375,.03752,.00625,4743288],[-.06563,-.09375,.01876,.00625,1591392],[-.05312,-.09375,.00625,.00625,6322320],[.09687,-.09375,.08126,.00625,14186592],[.14687,-.09375,.01875,.00625,16736328],[.15938,-.09375,.00625,.00625,9455712],[.225,-.09375,.125,.00625,1585248],[.35313,-.09375,.13126,.00625,3170424],[-.4,-.1,.01251,.00625,15771792],[-.25313,-.1,.28126,.00625,16748640],[-.10938,-.1,.00625,.00625,7888992],[-.08438,-.1,.04375,.00625,3170424],[.09687,-.1,.06876,.00625,14186592],[.14062,-.1,.01874,.00625,16736328],[.15312,-.1,.00625,.00625,15765624],[.28437,-.1,.24375,.00625,3164256],[-.31562,-.10625,.15624,.00625,15765624],[-.175,-.10625,.125,.00625,16742472],[-.10938,-.10625,.00625,.00625,11034720],[-.0875,-.10625,.03749,.00625,3170424],[.10938,-.10625,.08124,.00625,14186592],[.225,-.10625,.11249,.00625,4743288],[.3375,-.10625,.11251,.00625,1591392],[.39687,-.10625,.00625,.00625,6322296],[-.31562,-.1125,.13124,.00625,15765624],[-.18125,-.1125,.13751,.00625,16742472],[-.10938,-.1125,.00625,.00625,14180448],[-.09062,-.1125,.03126,.00625,3164280],[.10936,-.1125,.06876,.00625,15765600],[.22187,-.1125,.08125,.00625,4743288],[.32188,-.1125,.11876,.00625,1591392],[.38438,-.1125,.00625,.00625,4743288],[-.32812,-.11875,.08124,.00625,15765624],[-.19688,-.11875,.18124,.00625,16742472],[-.09375,-.11875,.02501,.00625,4737120],[.10938,-.11875,.05626,.00625,15765600],[.21875,-.11875,.04999,.00625,4743288],[.30624,-.11875,.125,.00625,1591392],[.37187,-.11875,.00625,.00625,4743288],[-.3125,-.125,.0875,.00625,15765624],[-.18751,-.125,.16251,.00625,16736328],[-.09688,-.125,.01876,.00625,6309984],[.10938,-.125,.04375,.00625,15765600],[.20937,-.125,.00625,.00625,6322320],[.28437,-.125,.14376,.00625,3164256],[-.32812,-.13125,.01874,.00625,15771792],[-.21875,-.13125,.20001,.00625,15759456],[-.1125,-.13125,.01249,.00625,16730184],[-.1,-.13125,.01251,.00625,6309984],[.10938,-.13125,.03124,.00625,15765600],[.23438,-.13125,.00625,.00625,1585224],[.24062,-.13125,.00625,.00625,4743288],[.28437,-.13125,.08125,.00625,1585224],[.33125,-.13125,.0125,.00625,4743288],[-.20625,-.1375,.1875,.00625,15771816],[-.10938,-.1375,.00625,.00625,14186616],[-.10313,-.1375,.00625,.00625,7889016],[.10625,-.1375,.0125,.00625,15765624],[.26875,-.1375,.0125,.00625,6316152],[.28751,-.1375,.025,.00625,3164256],[.30312,-.1375,.00625,.00625,6322320],[-.35938,-.2,.25626,.00625,3164256],[-.1125,-.2,.23751,.00625,4749456],[.05313,-.2,.03125,.00625,3164256],[.12812,-.2,.03125,.00625,4743288],[.2,-.2,.06251,.00625,3164256],[.27188,-.2,.04374,.00625,4737144],[.3,-.2,.0125,.00625,6322320],[.36563,-.2,.03126,.00625,3164256],[.44062,-.2,.03125,.00625,4743264],[-.37812,-.20625,.21874,.00625,1585248],[-.13125,-.20625,.27499,.00625,3170424],[.05625,-.20625,.0375,.00625,4743288],[.10938,-.20625,.00625,.00625,6322320],[.12812,-.20625,.03124,.00625,3164256],[.2,-.20625,.0625,.00625,3164256],[.28438,-.20625,.06876,.00625,3164256],[.36563,-.20625,.03125,.00625,1585224],[.44063,-.20625,.03125,.00625,3164256],[-.37813,-.2125,.21876,.00625,1585248],[-.13749,-.2125,.26249,.00625,3170424],[0,-.2125,.0125,.00625,4749480],[.05625,-.2125,.03749,.00625,4743288],[.125,-.2125,.03749,.00625,4743288],[.2,-.2125,.0625,.00625,3164256],[.28751,-.2125,.075,.00625,3164256],[.36563,-.2125,.03125,.00625,1585224],[.44063,-.2125,.04373,.00625,4743288],[-.38125,-.21875,.21249,.00625,1585248],[-.14062,-.21875,.26876,.00625,3170424],[0,-.21875,.0125,.00625,4749480],[.05625,-.21875,.03749,.00625,1591392],[.125,-.21875,.03749,.00625,1591392],[.2,-.21875,.0625,.00625,3164256],[.29062,-.21875,.08125,.00625,3164256],[.36563,-.21875,.03125,.00625,1585248],[.44063,-.21875,.04374,.00625,4743288],[-.38126,-.225,.2125,.00625,1585248],[-.14062,-.225,.26876,.00625,3170424],[-.00312,-.225,.00625,.00625,4749480],[.00313,-.225,.00625,.00625,7907520],[.05937,-.225,.04374,.00625,3164256],[.12188,-.225,.04374,.00625,4743288],[.18125,-.225,.025,.00625,3164256],[.2625,-.225,.02499,.00625,3164256],[.31563,-.225,.03125,.00625,3164256],[.33437,-.225,.00625,.00625,6322320],[.36563,-.225,.03125,.00625,1585248],[.44376,-.225,.05,.00625,1591392],[-.38126,-.23125,.2125,.00625,1585248],[-.14062,-.23125,.26876,.00625,3170424],[-.00312,-.23125,.00625,.00625,4749480],[.05937,-.23125,.04375,.00625,3164256],[.12187,-.23125,.04375,.00625,3164256],[.18125,-.23125,.025,.00625,3164256],[.2625,-.23125,.02499,.00625,3164256],[.32187,-.23125,.03125,.00625,3164256],[.36563,-.23125,.03125,.00625,1585224],[.425,-.23125,.025,.00625,3164256],[.44063,-.23125,.00625,.00625,6322320],[.45625,-.23125,.025,.00625,3164256],[-.38126,-.2375,.2125,.00625,1585248],[-.1375,-.2375,.275,.00625,3170424],[.05938,-.2375,.05624,.00625,4743288],[.12187,-.2375,.05624,.00625,4743288],[.18438,-.2375,.03126,.00625,3164256],[.21563,-.2375,.03126,.00625,6322320],[.2625,-.2375,.02499,.00625,3164256],[.325,-.2375,.025,.00625,3164256],[.36563,-.2375,.03125,.00625,1585224],[.425,-.2375,.025,.00625,3164256],[.45625,-.2375,.02499,.00625,4743288],[-.38126,-.24375,.2125,.00625,1585248],[-.1375,-.24375,.275,.00625,3170424],[.04376,-.24375,.025,.00625,1585224],[.06875,-.24375,.025,.00625,4743288],[.08437,-.24375,.00625,.00625,1591392],[.12188,-.24375,.05623,.00625,3164256],[.2,-.24375,.0625,.00625,3164256],[.2625,-.24375,.02499,.00625,3164256],[.325,-.24375,.025,.00625,3164256],[.36563,-.24375,.03125,.00625,1585248],[.40938,-.24375,.00625,.00625,6322320],[.425,-.24375,.02499,.00625,3164256],[.44688,-.24375,.00625,.00625,6322320],[.4625,-.24375,.025,.00625,3164256],[-.38126,-.25,.2125,.00625,1585248],[-.14062,-.25,.26876,.00625,3170424],[-.00312,-.25,.00625,.00625,4749480],[.03438,-.25,.00625,.00625,4743312],[.04688,-.25,.01875,.00625,3164256],[.05937,-.25,.00625,.00625,7901352],[.07188,-.25,.01875,.00625,4743288],[.08437,-.25,.00625,.00625,1591392],[.10312,-.25,.03125,.00625,4743288],[.12187,-.25,.00625,.00625,7901352],[.1375,-.25,.02499,.00625,3164256],[.2,-.25,.0625,.00625,3164256],[.2625,-.25,.02499,.00625,3164256],[.325,-.25,.025,.00625,3164256],[.36563,-.25,.03125,.00625,1585248],[.41875,-.25,.025,.00625,4743288],[.46249,-.25,.025,.00625,1591392],[-.38126,-.25625,.2125,.00625,1585248],[-.1375,-.25625,.275,.00625,3170424],[.04376,-.25625,.025,.00625,3164280],[.09062,-.25625,.04375,.00625,3164256],[.1375,-.25625,.02499,.00625,3164256],[.19687,-.25625,.05625,.00625,3164256],[.22813,-.25625,.00625,.00625,7895184],[.2625,-.25625,.02499,.00625,3164256],[.31875,-.25625,.02501,.00625,4743288],[.33437,-.25625,.00625,.00625,1591392],[.36563,-.25625,.03125,.00625,1585248],[.41875,-.25625,.025,.00625,3164256],[.46563,-.25625,.03125,.00625,3164256],[-.38126,-.2625,.2125,.00625,1585248],[-.1375,-.2625,.275,.00625,3170424],[.04376,-.2625,.025,.00625,1585248],[.09063,-.2625,.04376,.00625,3164256],[.1375,-.2625,.02499,.00625,3164256],[.18125,-.2625,.025,.00625,3164256],[.2625,-.2625,.02499,.00625,3164256],[.32187,-.2625,.03125,.00625,3164256],[.36563,-.2625,.03125,.00625,1585224],[.44063,-.2625,.08125,.00625,3164256],[-.38126,-.26875,.2125,.00625,1585248],[-.14062,-.26875,.26876,.00625,3170424],[-.00312,-.26875,.00625,.00625,6328488],[.04375,-.26875,.025,.00625,3164256],[.09062,-.26875,.03125,.00625,3164256],[.1375,-.26875,.025,.00625,3164256],[.18125,-.26875,.025,.00625,3164256],[.2625,-.26875,.02499,.00625,3164256],[.29688,-.26875,.00625,.00625,6322296],[.31562,-.26875,.03125,.00625,3164280],[.36563,-.26875,.03125,.00625,1585224],[.44062,-.26875,.08125,.00625,3164280],[-.38126,-.275,.2125,.00625,1585248],[-.14062,-.275,.26876,.00625,3170424],[-.00312,-.275,.00625,.00625,7907520],[.02812,-.275,.00625,.00625,6322296],[.04375,-.275,.02499,.00625,3164256],[.09062,-.275,.03127,.00625,3164280],[.14062,-.275,.03124,.00625,4743288],[.2,-.275,.0625,.00625,3164256],[.29062,-.275,.08125,.00625,3164256],[.36563,-.275,.03125,.00625,1585224],[.39687,-.275,.00625,.00625,7901352],[.44376,-.275,.0875,.00625,3164256],[-.38125,-.28125,.21251,.00625,1585248],[-.14375,-.28125,.26251,.00625,3170424],[-.00625,-.28125,.01251,.00625,4749480],[.04063,-.28125,.03125,.00625,3164256],[.09062,-.28125,.01876,.00625,1591392],[.14062,-.28125,.03124,.00625,4743288],[.2,-.28125,.0625,.00625,3164256],[.2875,-.28125,.075,.00625,3164256],[.36563,-.28125,.03125,.00625,1585248],[.40937,-.28125,.03126,.00625,4743288],[.47187,-.28125,.03125,.00625,4743288],[-.37813,-.2875,.21875,.00625,1585248],[-.13437,-.2875,.26875,.00625,3170424],[.0375,-.2875,.02501,.00625,1585248],[.05312,-.2875,.00625,.00625,6322320],[.09062,-.2875,.01875,.00625,3164256],[.14062,-.2875,.03124,.00625,1585248],[.2,-.2875,.0625,.00625,3164256],[.28438,-.2875,.06876,.00625,3164256],[.36563,-.2875,.03125,.00625,1585224],[.40625,-.2875,.025,.00625,3164256],[.47812,-.2875,.03126,.00625,1591392],[-.39687,-.29375,.18124,.00625,1585224],[-.20312,-.29375,.20625,.00625,3164280],[-.05312,-.29375,.09375,.00625,4749456],[-.00312,-.29375,.00625,.00625,7901352],[.02812,-.29375,.00625,.00625,6316152],[.04063,-.29375,.01875,.00625,3164256],[.05312,-.29375,.00625,.00625,6322320],[.09062,-.29375,.00625,.00625,3164256],[.12813,-.29375,.00625,.00625,6322320],[.14062,-.29375,.01875,.00625,3164256],[.15312,-.29375,.00625,.00625,6322320],[.2,-.29375,.0625,.00625,3164256],[.275,-.29375,.05001,.00625,3164256],[.30312,-.29375,.00625,.00625,6322320],[.36563,-.29375,.03125,.00625,1585224],[.40312,-.29375,.03125,.00625,4737120],[.47812,-.29375,.03126,.00625,4743288]]}};var be=window.matchMedia("(prefers-reduced-motion: reduce)").matches,jo=new Map;function Qf(i){return jo.has(i)||jo.set(i,new on({color:i,roughness:.9,flatShading:!0})),jo.get(i)}function jf(i){let{BUILDINGS:t,SIGNPOST:e,particles:n,SYSTEMS:s=[],SITES:r=[],HEAL:a={},DEPLOY:o=null,healTime:l}=i,c=new Ts({antialias:!0,alpha:!1,powerPreference:"high-performance"}),h={max:1,min:1,ratio:1,frames:0,sum:0,good:0,slow:0};function u(){let E=window.devicePixelRatio||1;h.max=Math.min(E,2),h.min=Math.min(h.max,E>=2?1.5:1),h.ratio=Math.max(h.min,Math.min(h.ratio,h.max))}h.ratio=9,u(),c.setPixelRatio(h.ratio),c.shadowMap.enabled=!0,c.shadowMap.type=gs,c.outputColorSpace=Ue,c.toneMapping=_s,c.toneMappingExposure=1.22,c.domElement.id="world-canvas";let p=Math.min(8,c.capabilities?.getMaxAnisotropy?.()||1);c.domElement.setAttribute("aria-hidden","true");let d=new Tn;d.background=new se("#253f4c"),d.fog=new Ki("#253f4c",85,145);let _=new Pn(-20,20,14,-14,.1,180),M=new F(28,0,18),g=new F(0,31,28),f=innerWidth/innerHeight,R=performance.now(),w=38,v=new In("#e6f6ff","#476b3c",2.4);d.add(v);let C=new hn("#fff1cb",3.4);C.position.set(-16,42,4),C.target.position.set(26,0,19),C.castShadow=!0;let I=innerWidth<700?2048:4096;C.shadow.mapSize.set(I,I),Object.assign(C.shadow.camera,{left:-39,right:39,top:35,bottom:-35,near:1,far:110}),C.shadow.normalBias=.045,C.shadow.bias=-25e-5,C.shadow.radius=2,d.add(C,C.target);function L(E,S,U=0,Y=0,V=0,ht=d){let rt=new Ie(E,Qf(S));return rt.position.set(U,Y,V),rt.castShadow=!0,rt.receiveShadow=!0,ht.add(rt),rt}let N=new nn(1,1,1),b=new fs(1,1);function m(E,S,U,Y,V,ht,rt,Dt){let Pt=L(N,rt,E,S,U,Dt);return Pt.scale.set(Y,V,ht),Pt}function D(E,S,U,Y,V="#859788",ht){let rt=L(b,V,E,S,U,ht);return rt.scale.set(Y,Y*.75,Y*.85),rt.rotation.set(.2,E*3.71,.1),rt}function H(E,S,U=!1){let Y=document.createElement("canvas");Y.width=1536,Y.height=384;let V=Y.getContext("2d");V.scale(2,2),V.fillStyle=U?"#4a1620":"#173c39",V.beginPath(),V.roundRect(8,8,752,176,30),V.fill(),V.strokeStyle=U?"#ff6a5a":"#ffffff33",V.lineWidth=3,V.stroke(),V.textAlign="center",V.fillStyle="#ffffff",V.font=U?'600 44px "JetBrains Mono", monospace':"600 49px Inter, sans-serif",V.fillText(E,384,83),V.fillStyle=U?"#ff9b8f":"#c5eb9c",V.font=U?'500 26px "JetBrains Mono", monospace':"500 28px Inter, sans-serif",V.fillText(S,384,135);let ht=new rn(Y);return ht.colorSpace=Ue,ht.anisotropy=p,ht}function W(E,S,U,Y,V,ht=4.8){let rt=H(E,S),Dt=new sn(new H0({map:rt,depthTest:!0,transparent:!0}));return Dt.position.set(U,Y,V),Dt.scale.set(ht,ht/4,1),d.add(Dt),Dt}let q=window.QuestCity,Z=new ui;Z.moveTo(1,3),Z.lineTo(3,1),Z.lineTo(53,1),Z.lineTo(55,3),Z.lineTo(55,33),Z.lineTo(53,35),Z.lineTo(3,35),Z.lineTo(1,33),Z.closePath();let Q=new ds(Z,{depth:1.1,bevelEnabled:!0,bevelThickness:.3,bevelSize:.3,bevelSegments:1,steps:1});Q.rotateX(Math.PI/2),L(Q,"#c2c9c5",0,-.3,0),m(28,-1.4,18,51,.6,31,"#61777b");let ut="#485b65",$="#e1e4da";for(let E of[13,28]){m(28,.01,E,51,.06,3,ut);for(let S of[-1,1])m(28,.055,E+S*1.6,51,.15,.2,$);for(let S=7;S<50;S+=3)m(S,.052,E,1.3,.014,.065,"#e9d99b");for(let S of[8,20,33,46]){for(let U=0;U<6;U++)m(S,.06,E-1.2+U*.48,1.35,.015,.22,"#f4f0df");for(let U of[-1,1])m(S,.14,E+U*1.85,1.4,.03,.3,"#e4c578")}}for(let E of[4,52]){m(E,.025,20.5,3,.06,17.9,ut);for(let S=16;S<27;S+=2.8)m(E,.065,S,.065,.012,1.2,"#e9d99b");for(let S of[-1,1])m(E+S*1.6,.05,20.5,.2,.15,11.4,$)}for(let E=7;E<51;E+=4)m(E,.015,20.4,.022,.012,10.8,"#acb9b5");for(let E of[17,21,24])m(28,.017,E,43,.012,.022,"#acb9b5");function bt(E,S){m(E,.13,S,.9,.26,.9,"#72887b"),m(E,.29,S,.78,.07,.78,"#557344"),m(E,1.1,S,.15,1.8,.15,"#80654d"),D(E,2.1,S,.9,"#52885e"),D(E-.25,2.6,S,.6,"#6b9c6d")}for(let E=1;E<MAP.length-1;E++)for(let S=1;S<MAP[E].length-1;S++)MAP[E][S]===T.TREE&&bt(S+.5,E+.5),MAP[E][S]===T.GRASS&&m(S+.5,.04,E+.5,1,.08,1,"#83a374"),MAP[E][S]===T.LANTERN&&(m(S+.5,1.55,E+.5,.09,3.1,.09,"#526a70"),m(S+.75,3.1,E+.5,.7,.12,.18,"#354f5d"),m(S+.85,3.04,E+.5,.38,.035,.14,"#fff0bd"));for(let[E,S]of[[12,20],[38,20],[23,19],[33,19]]){m(E,.42,S,1.45,.13,.5,"#a7835c"),m(E,.73,S-.23,1.45,.5,.09,"#b4936c");for(let U of[-.55,.55])m(E+U,.2,S,.08,.4,.4,"#53635e")}for(let E=0;E<5;E++)m(35+E*1.8,.025,3,.055,.025,2,"#eff0df"),m(35.9+E*1.8,.025,2,1.8,.025,.05,"#eff0df");let wt=[],Lt=null,ne=[];for(let E of t){let S=new we;S.position.set(E.x+E.w/2,0,E.y+E.h/2),d.add(S);let U={stockbit:7.7,"telkom-uni":5.4,"telkom-id":9.2,extra:6.4,"kb-bank":6,mediarumu:4.7,cxo:6.6}[E.id],Y=E.id==="extra",V=null;if(m(0,.12,0,4.15,.24,3.2,Y?"#a9a494":"#e2e3d9",S),Y){for(let ot of[.4,2.4,4.4,6.4])if(m(0,ot,0,3.7,.18,2.7,"#aab3b0",S),ot<6)for(let Ut of[-1.6,0,1.6])for(let qt of[-1.1,1.1])m(Ut,ot+1,qt,.17,2,.17,"#d3d4c8",S);m(-.9,1.3,-1.22,1.8,1.6,.2,"#b69b7d",S);for(let ot of[-2,2]){m(ot,3.1,1.6,.07,6.2,.07,"#d4a453",S);for(let Ut of[1,3,5])m(ot,Ut,0,.07,.07,3.3,"#d4a453",S)}for(let ot=0;ot<7;ot++)m(-1.8+ot*.6,.6,1.9,.55,1.1,.07,ot%2?"#e8c779":"#465c61",S);let rt=new we;rt.position.set(1.45,0,-.65),S.add(rt);for(let ot of[-.22,.22])for(let Ut of[-.22,.22])m(ot,4.8,Ut,.1,9.6,.1,"#e6b34f",rt);for(let ot=.6;ot<9.6;ot+=.7){m(0,ot,0,.55,.055,.55,"#e6b34f",rt);let Ut=m(0,ot,.22,.06,.8,.05,"#c89538",rt);Ut.rotation.z=.65}m(0,9.5,0,7.5,.3,.4,"#edbd5d",rt),m(-2.9,9.25,0,1,.6,.7,"#677878",rt),m(.65,9,0,.65,.65,.6,"#81b1b9",rt);let Dt=m(2.7,7.2,0,.025,4.4,.025,"#56696b",rt),Pt=m(2.7,4.9,0,.65,.35,.7,"#ba9a72",rt);Dt.userData.dynamic=!0,Pt.userData.dynamic=!0,ne.push({cable:Dt,load:Pt}),V=W("PRODUCTION","AWAITING v5.0.0",E.x+2,7.5,E.y+1.5,4.6),S.traverse(ot=>{ot.isMesh&&(ot.userData.dynamic=!0)});let ee=new we;ee.position.copy(S.position),d.add(ee),m(0,4,0,3.6,8,2.65,"#d8dfd7",ee);for(let ot=1.1;ot<7.6;ot+=1.25){for(let Ut of[-1.22,-.4,.4,1.22])m(Ut,ot+.36,1.355,.68,.88,.045,"#6fbf9c",ee);for(let Ut of[-.85,0,.85])m(1.815,ot+.36,Ut,.035,.88,.7,"#6fbf9c",ee);m(0,ot-.19,1.4,3.8,.13,.14,"#edf0e4",ee)}m(-1.66,4,1.44,.23,8,.18,"#2fa877",ee),m(1.66,4,1.44,.23,8,.18,"#2fa877",ee),m(0,8.1,0,3.85,.24,2.85,"#e4e7da",ee);let it=m(0,8.6,0,.5,.5,.5,"#4fd1a5",ee);it.material=new Be({color:"#7ff0c0",toneMapped:!1}),ee.traverse(ot=>{ot.isMesh&&(ot.userData.dynamic=!0)}),ee.visible=!1;let dt=W("PRODUCTION","v5.0.0 LIVE",E.x+2,9.4,E.y+1.5,4.6);dt.visible=!1,Lt={scaffold:S,tower:ee,beacon:it,liveLabel:dt}}else{let rt=E.id==="stockbit"?"#65a69d":E.id==="telkom-id"?"#7aaaba":E.id==="kb-bank"?"#b5b598":"#91b6be";m(0,U/2,0,3.6,U,2.65,"#d8dfd7",S),m(0,.7,1.37,3.55,1.2,.06,"#3c6671",S);for(let Dt=1.6;Dt<U-.4;Dt+=1.25){for(let Pt of[-1.22,-.4,.4,1.22])m(Pt,Dt+.36,1.355,.68,.88,.045,rt,S);for(let Pt of[-.85,0,.85])m(1.815,Dt+.36,Pt,.035,.88,.7,rt,S);m(0,Dt-.19,1.4,3.8,.13,.14,"#edf0e4",S)}m(-1.66,U/2,1.44,.23,U,.18,E.color,S),m(1.66,U/2,1.44,.23,U,.18,E.color,S),m(0,U+.1,0,3.85,.24,2.85,"#e4e7da",S),m(.65,U+.38,-.3,1,.45,.8,"#82948d",S);for(let Dt=0;Dt<4;Dt++)m(.3+Dt*.2,U+.62,-.3,.055,.02,.66,"#596f70",S);m(0,.74,1.41,.9,1.45,.07,"#85b7be",S),m(0,.74,1.46,.055,1.45,.035,"#e7e5d7",S),m(0,1.65,1.72,1.8,.13,.75,E.color,S),m(0,.06,1.75,1.7,.16,.6,"#e8e5d9",S),E.id==="telkom-id"&&(m(-.7,U+1,-.5,.06,1.8,.06,"#788888",S),m(-.7,U+1.5,-.5,.8,.05,.05,"#bdcec7",S)),E.id==="mediarumu"&&m(0,U-.45,1.48,2.8,.56,.1,"#ac84b5",S),V=W(E.name,E.tag,E.x+2,U+1.05,E.y+1.5,4.4)}let ht=new Map;S.traverse(rt=>{if(!(!rt.isMesh||rt.userData.dynamic)){if(!ht.has(rt.material.uuid)){let Dt=rt.material.clone();Dt.transparent=!0,Dt.userData.window=["65a69d","7aaaba","b5b598","91b6be","3c6671","85b7be"].includes(Dt.color.getHexString()),ht.set(rt.material.uuid,Dt)}rt.material=ht.get(rt.material.uuid)}}),V&&(V.userData.cleanMap=V.material.map,V.userData.glitchMap=H("{{company.name}}","undefined",!0)),wt.push({bounds:E,height:U,materials:[...ht.values()],group:S,nameLabel:V}),Y&&Lt&&(Lt.name=V)}d.updateMatrixWorld(!0);let ce=new Map;d.traverse(E=>{if(!E.isMesh||E.userData.dynamic)return;let S=`${E.geometry.uuid}:${E.material.uuid}:${E.castShadow}`;ce.has(S)||ce.set(S,[]),ce.get(S).push(E)});for(let E of ce.values()){if(E.length<3)continue;let S=E[0],U=new E0(S.geometry,S.material,E.length);U.castShadow=S.castShadow,U.receiveShadow=!0,E.forEach((Y,V)=>{U.setMatrixAt(V,Y.matrixWorld),Y.removeFromParent()}),U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),d.add(U)}function de(E,S=!1,U=!1){let Y=new we;d.add(Y);let V=new we;Y.add(V);let ht=m(-.12,.2,0,.18,.4,.22,"#294951",V),rt=m(.12,.2,0,.18,.4,.22,"#294951",V);m(0,.64,0,.52,.54,.32,E,V),D(0,1.1,0,.3,"#efbc8d",V),U||D(0,1.29,-.025,.3,S?"#df714e":"#554738",V),S&&m(0,1.22,.23,.37,.06,.26,"#df714e",V);let Dt=[];for(let Pt of[-1,1])Dt.push(m(Pt*.33,.61,0,.15,.45,.2,E,V)),U||D(Pt*.33,.36,.015,.095,"#efbc8d",V),U||m(Pt*.11,1.1,.26,.045,.05,.025,"#23333b",V);return S&&m(0,.7,-.23,.39,.4,.2,"#c89954",V),Y.userData={body:V,leftLeg:ht,rightLeg:rt,arms:Dt},Y}let re=de("#ffce63",!0),nt=L(new an(.45,.5,40),"#e6f9ac",0,.09,0);nt.rotation.x=-Math.PI/2,nt.castShadow=!1;let st=e.x+.38,At=e.y+.44;m(st,.09,At,3.2,.18,2.35,"#dce4e3"),m(st-.9,1.35,At-.6,.22,2.7,.5,"#26434d"),m(st,2.75,At,3.25,.16,2.35,"#edf4f0"),m(st+.55,2.86,At-.25,2.4,.08,1.85,"#344f58");let Xt=m(st+.48,1.35,At-.74,1.9,2.5,.055,"#9bc9d1");Xt.material=new on({color:"#a6d3dd",transparent:!0,opacity:.3,roughness:.18,metalness:.2,depthWrite:!1}),m(st+.5,.6,At+.15,1.5,1.05,.55,"#e8eeeb"),m(st+.5,1.16,At+.15,1.6,.09,.64,"#32555e"),m(st-1,1.25,At+.5,.52,2.35,.24,"#203a47");let Ht=m(st-1,1.47,At+.64,.43,1.3,.025,"#91e9d9");Ht.material=new Be({color:"#91e9d9"}),W("i","ABOUT",st-1,1.65,At+.68,1.25),W("ABOUT AFFAN","PROFILE & CV",st,3.45,At,4.3);let he=[];for(let E of wt){let S=E.bounds,U=jc[S.id];if(!U)continue;let Y=U.ratio>1?1.1:2.65,V=Y*U.ratio;m(S.x+2,E.height-.45,S.y+3.02,Y+.3,V+.25,.16,"#f6f3e8");let ht=new E0(N,new on({roughness:.65}),U.spans.length),rt=new De,Dt=new se;U.spans.forEach(([dt,ot,Ut,qt,yt],Gt)=>{rt.position.set(S.x+2+dt*Y,E.height-.45+ot*Y,S.y+3.15),rt.scale.set(Ut*Y,qt*Y,.13),rt.updateMatrix(),ht.setMatrixAt(Gt,rt.matrix),ht.setColorAt(Gt,Dt.setHex(yt))}),ht.castShadow=!0,d.add(ht);let Pt=new we;Pt.position.set(S.x+2,.08,S.y+1.5),d.add(Pt);for(let dt=0;dt<E.height-.8;dt+=1.25){m(0,dt,0,3.45,.065,2.5,"#cbd8d6",Pt);for(let ot of[-1.1,0,1.1])for(let Ut of[-.65,.2]){m(ot,dt+.32,Ut,.75,.05,.38,"#bda181",Pt),m(ot,dt+.47,Ut+.12,.3,.22,.035,"#335665",Pt),m(ot,dt+.47,Ut+.145,.25,.16,.015,"#b4e1d2",Pt);let qt=de(S.id==="telkom-uni"?"#bf685e":"#7392aa",!1,!0);qt.removeFromParent(),Pt.add(qt),qt.position.set(ot,dt,Ut-.28),qt.scale.setScalar(.42),qt.userData.arms.forEach(yt=>yt.rotation.x=-1),qt.userData.leftLeg.rotation.x=-1.2,qt.userData.rightLeg.rotation.x=-1.2}}Pt.updateWorldMatrix(!0,!0);let ee=Pt.matrixWorld.clone().invert(),it=new Map;Pt.traverse(dt=>{if(!dt.isMesh)return;let ot=dt.geometry.uuid+dt.material.uuid;it.has(ot)||it.set(ot,[]),it.get(ot).push(dt)});for(let dt of it.values()){let ot=dt[0],Ut=new E0(ot.geometry,ot.material,dt.length);dt.forEach((qt,yt)=>{Ut.setMatrixAt(yt,new Me().multiplyMatrices(ee,qt.matrixWorld)),qt.removeFromParent()}),Pt.add(Ut)}for(let dt=0;dt<E.height-.8;dt+=1.25){let ot=de(S.id==="telkom-uni"?"#d59b64":"#9daec9",!1,!0);ot.removeFromParent(),Pt.add(ot),ot.scale.setScalar(.43),ot.position.set(0,dt,.95),ot.userData.floor=dt,he.push(ot)}Pt.visible=!1,E.interior=Pt}m(45.42,.6,7.85,.9,1.2,.3,"#b89b7c"),W("RELEASE GATE","ALL TESTS MUST PASS",49,3.25,9,4.8);let ge=[],P=(()=>{let E=document.createElement("canvas");E.width=E.height=128;let S=E.getContext("2d"),U=S.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"rgba(255,214,150,1)"),U.addColorStop(.45,"rgba(255,200,130,.45)"),U.addColorStop(1,"rgba(255,190,120,0)"),S.fillStyle=U,S.fillRect(0,0,128,128);let Y=new rn(E);return Y.colorSpace=Ue,Y})(),ct=new Be({map:P,transparent:!0,opacity:0,depthWrite:!1,blending:Dn,toneMapped:!1}),at=new V0(7,7);for(let[E,S]of[[6.5,10.5],[23,10.5],[36,10.5],[49,10.5],[6.5,30],[23,26],[38,26],[49,30]]){m(E,1.5,S,.09,3,.09,"#526269");let U=m(E,3,S,.4,.18,.4,"#fff1b4");U.material=new on({color:"#fff2bd",emissive:"#ffd08a",emissiveIntensity:1});let Y=new Ie(at,ct);Y.rotation.x=-Math.PI/2,Y.position.set(E,.06,S),Y.renderOrder=1,Y.userData.dynamic=!0,d.add(Y),ge.push({bulb:U,x:E,z:S})}let j=new E0(new Rn(1),new Be({transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,blending:Dn,toneMapped:!1}),2400);j.name="district-fireworks",j.renderOrder=5,j.count=0,j.frustumCulled=!1,d.add(j);let et=new De,Mt=new se,pt=-1,St=1;function Kt(E,S,U,Y=!1){let V=Y?1:2,ht=document.createElement("canvas");ht.width=E*V,ht.height=S*V;let rt=ht.getContext("2d");rt.scale(V,V),U(rt,E,S);let Dt=new rn(ht);return Dt.colorSpace=Ue,Dt.anisotropy=p,Y&&(Dt.magFilter=ke,Dt.minFilter=ke,Dt.generateMipmaps=!1),Dt}function Qt(E,S,U,Y,V,ht){let rt=new Ie(new V0(S,U),new Be({map:E,toneMapped:!1}));return rt.position.set(Y,V,ht),d.add(rt),rt}let A=Kt(128,128,E=>{E.fillStyle="#bce898",E.beginPath(),E.arc(64,64,54,0,Math.PI*2),E.fill(),E.strokeStyle="#1e4538",E.lineWidth=14,E.lineCap="round",E.lineJoin="round",E.beginPath(),E.moveTo(38,66),E.lineTo(56,84),E.lineTo(91,45),E.stroke()});function x(E,S,U,Y,V,ht,rt,Dt){let Pt=document.createElement("canvas");Pt.width=ht*2,Pt.height=rt*2;let ee=new rn(Pt);ee.colorSpace=Ue,ee.anisotropy=p;let it=(...ot)=>{let Ut=Pt.getContext("2d");Ut.setTransform(2,0,0,2,0,0),Ut.clearRect(0,0,ht,rt),Dt(Ut,ht,rt,...ot),ee.needsUpdate=!0};it();let dt=Qt(ee,E,S,U,Y,V);return dt.userData.redraw=it,dt}let k=16,J=4;function lt(E,S,U,Y){let V=l?l(E):null;if(V==null)return 0;if(be)return 1;let ht=a[E]||{x:S,y:U},Dt=((Y-V)/1e3*k-Math.hypot(S-ht.x,U-ht.y))/J;return Dt<=0?0:Dt>=1?1:Dt*Dt*(3-2*Dt)}function K(E,S=0){return new Be({color:E,transparent:!0,opacity:S,depthWrite:!1,blending:Dn,toneMapped:!1,side:Ke})}let Vt=(E,S)=>(U,Y,V)=>{U.fillStyle=E?"#0f5f4a":"#5a1620",U.fillRect(0,0,Y,V),U.fillStyle="#ffffff",U.textAlign="center",U.textBaseline="middle",U.font='800 40px "JetBrains Mono", monospace',U.fillText(E?"ONLINE \u2713":"OFFLINE",Y/2,V/2-18),U.font="600 20px Inter, sans-serif",U.fillStyle=E?"#bdf2cf":"#ffb3a8",U.fillText(S,Y/2,V/2+26)},xt=[];for(let E of s){let{x:S,y:U}=E;m(S,.08,U,1.7,.16,1.3,"#5f7479"),m(S,.75,U-.2,1.2,1.2,.45,"#26434d"),m(S,1.38,U-.2,1.28,.08,.52,E.color);let Y=x(1.02,.62,S,.92,U+.03,256,156,Vt(!1,E.short)),V=x(1.02,.62,S,.92,U+.031,256,156,Vt(!0,E.short));V.visible=!1;let ht=m(S,1.62,U-.2,.22,.22,.22,"#ff5a4a");ht.material=new Be({color:"#ff5a4a",toneMapped:!1}),W(E.title,E.sub,S,2.2,U-.2,3.1);let rt=new Ie(new an(.92,1,64),K(E.color));rt.rotation.x=-Math.PI/2,rt.position.set(S,.2,U),rt.renderOrder=3,d.add(rt);let Dt=new Ie(new wn(.5,.5,14,20,1,!0),K(E.color));Dt.position.set(S,7,U),d.add(Dt),xt.push({id:E.id,x:S,z:U,off:Y,on:V,lamp:ht,ring:rt,beam:Dt})}let Bt=["404","NaN","500","undefined","null","TIMEOUT","ERR_CONN","0 rows","[object Object]","503"],zt=[];for(let E=0;E<16;E++){let S=Bt[E%Bt.length],U=Kt(320,110,(V,ht,rt)=>{V.fillStyle="#d23b3b",V.beginPath(),V.roundRect(4,4,ht-8,rt-8,20),V.fill(),V.strokeStyle="#ffd0c8",V.lineWidth=4,V.stroke(),V.fillStyle="#ffffff",V.textAlign="center",V.textBaseline="middle",V.font="800 "+(S.length>9?34:46)+'px "JetBrains Mono", monospace',V.fillText("\u26A0 "+S,ht/2,rt/2+2)}),Y=new sn(new H0({map:U,transparent:!0,depthTest:!1,toneMapped:!1}));Y.renderOrder=4,d.add(Y),zt.push({sprite:Y,x:6+E*7.3%44,z:5+E*5.9%27,y:3+E%4*1.1,seed:E*1.7})}let mt=t.find(E=>E.id==="kb-bank"),Tt=new E0(new V0(.34,.17),new Be({color:"#8fd27a",side:Ke,toneMapped:!1}),48);Tt.frustumCulled=!1,Tt.count=0,d.add(Tt);let Zt=new De,Wt=new se("#638b99"),Rt=new se("#5c1a22"),ae=s.find(E=>E.id==="ai")||{x:28,y:21},B=Object.fromEntries(wt.map(E=>[E.bounds.id,E]));function _t(){let E=new we;d.add(E),m(0,0,0,.46,.13,.46,"#2b3f47",E),m(0,.1,0,.22,.08,.22,"#3d5964",E);let S=m(0,-.02,.24,.12,.06,.02,"#ff5a4a",E);S.material=new Be({color:"#ff5a4a",toneMapped:!1});let U=[];for(let[Y,V]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]]){m(Y,.05,V,.06,.1,.06,"#526269",E);let ht=m(Y,.12,V,.34,.015,.05,"#d8e3e0",E);U.push(ht)}return E.userData={eye:S,rotors:U},E.visible=!1,E}let Et=E=>Kt(300,100,(S,U,Y)=>{S.fillStyle="#d23b3b",S.beginPath(),S.roundRect(4,4,U-8,Y-8,22),S.fill(),S.strokeStyle="#fff0ec",S.lineWidth=4,S.stroke(),S.fillStyle="#fff",S.textAlign="center",S.textBaseline="middle",S.font='800 42px "JetBrains Mono", monospace',S.fillText("\u{1F41E} BUG-0"+E,U/2,Y/2+2)}),Ot=r.map((E,S)=>{let{x:U,y:Y}=E,V=new Ie(new an(.66,.88,48),new Be({color:"#ff5a4a",transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1,side:Ke}));V.rotation.x=-Math.PI/2,V.position.set(U,.12,Y),V.renderOrder=3,V.visible=!1,d.add(V);let ht=new sn(new H0({map:Et(S+1),transparent:!0,depthTest:!1,toneMapped:!1}));ht.renderOrder=5,ht.visible=!1,ht.scale.set(1.9,.63,1),d.add(ht);let rt=new Ie(new wn(.08,.7,3,16,1,!0),K("#7ff0a6"));return rt.visible=!1,d.add(rt),{site:E,i:S,ring:V,tag:ht,beam:rt,drone:_t()}}),gt=wt.map(E=>{let S=new sn(new H0({map:A,transparent:!0,depthTest:!1}));return S.renderOrder=6,S.visible=!1,S.position.set(E.bounds.x+4.2,E.height+1.1,E.bounds.y+1.5),d.add(S),{s:S,b:E}}),tt=de("#7cc59a");m(0,.68,.165,.15,.19,.02,"#f6f3e8",tt.userData.body),m(0,.8,.165,.03,.1,.02,"#2f6f52",tt.userData.body);let Nt=L(new an(.42,.5,40),"#7cc59a",0,.09,0);Nt.rotation.x=-Math.PI/2,Nt.castShadow=!1,Nt.material=K("#7cc59a",.7),tt.visible=!1,Nt.visible=!1;function ie(E,S){if(tt.visible=Nt.visible=!!E?.visible,!tt.visible)return;tt.position.set(E.x,.03,E.y),Nt.position.set(E.x,.09,E.y);let U=tt.userData.body;U.rotation.y=E.angle;let Y=E.moving&&!be?Math.sin(S*13):0;tt.userData.leftLeg.rotation.x=Y*.6,tt.userData.rightLeg.rotation.x=-Y*.6,U.position.y=Math.abs(Y)*.05,tt.userData.arms[0].rotation.x=-Y*.4,tt.userData.arms[1].rotation.set(E.wave&&!E.moving?0:Y*.4,0,E.wave&&!E.moving?2.6+(be?0:Math.sin(S*7)*.35):0)}let _e=(()=>{let E=document.getElementById("sd-figure");if(!E)return null;let S;try{S=new Ts({antialias:!0,alpha:!0})}catch{return null}S.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),S.outputColorSpace=Ue,S.toneMapping=_s,S.toneMappingExposure=1.15,S.domElement.setAttribute("aria-hidden","true"),E.appendChild(S.domElement);let U=new Tn;U.add(new In("#f4fbff","#35524a",2.2));let Y=new hn("#fff0d6",3.2);Y.position.set(-2,3,4),U.add(Y);let V=new hn("#7ff0c0",3.5);V.position.set(3,2,-3),U.add(V);let ht=de("#7cc59a");ht.removeFromParent(),U.add(ht);let rt=ht.userData.body;m(0,.68,.165,.15,.19,.02,"#f6f3e8",rt),m(0,.8,.165,.03,.1,.02,"#2f6f52",rt);let Dt=m(0,.99,.235,.1,.028,.03,"#7a3428",rt),Pt=new ze(24,1,.1,20);Pt.position.set(.18,1.02,3.15),Pt.lookAt(.02,.86,0),ht.rotation.y=.38;let ee=0,it=0;return function(dt){let ot=E.getBoundingClientRect();if(!ot.width||!ot.height)return;(ot.width!==ee||ot.height!==it)&&(ee=ot.width,it=ot.height,S.setSize(ee,it,!1),Pt.aspect=ee/it,Pt.updateProjectionMatrix());let Ut=document.getElementById("story-dialog")?.classList.contains("talking"),qt=be?0:dt;rt.position.y=Math.sin(qt*2.2)*.012,rt.rotation.z=Math.sin(qt*1.1)*.015,rt.rotation.y=Math.sin(qt*.7)*.05,ht.userData.arms[1].rotation.set(Ut?-.7+Math.sin(qt*5)*.25:-.05,0,Ut?.35:.05),ht.userData.arms[0].rotation.set(Math.sin(qt*2.2)*.03,0,-.05),Dt.scale.y=Ut&&!be&&Math.sin(qt*22)>0?.028*3.2:.028,S.render(U,Pt)}})();function pe(E,S,U){let Y=E.chaosStart||0,V=Y?Math.min(1,(S-Y)/900):0,ht=V*V*(3-2*V);for(let it of xt){let dt=l?l(it.id):null,ot=dt!=null;it.off.visible=!ot,it.on.visible=ot,it.lamp.material.color.set(ot?"#7ff0a6":Math.sin(U*6)>0?"#ff5a4a":"#5a1a1a");let Ut=ot?(S-dt)/1e3:99,qt=Ut*k;it.ring.visible=ot&&!be&&qt<70,it.ring.visible&&(it.ring.scale.setScalar(Math.max(.01,qt)),it.ring.material.opacity=Math.max(0,1-qt/70)*.9),it.beam.visible=ot&&!be&&Ut<2.5,it.beam.visible&&(it.beam.material.opacity=(1-Ut/2.5)*.55,it.beam.scale.set(1+Ut*.4,1,1+Ut*.4))}wt.forEach((it,dt)=>{let ot=it.bounds.x+it.bounds.w/2,Ut=it.bounds.y+it.bounds.h/2,qt=r.some(Gt=>Gt.building===it.bounds.id)?"site:"+it.bounds.id:"auto",yt=ht*(1-lt(qt,ot,Ut,S));if(it.group.rotation.z=yt*(Math.sin(U*2.3+dt)*.07+.05*Math.sin(dt*3)),it.group.rotation.x=yt*Math.sin(U*1.7+dt*2)*.04,it.group.position.y=yt*Math.abs(Math.sin(U*9+dt))*.12,it.nameLabel){let te=yt>.5&&Math.sin(U*13+dt*5)>-.7?it.nameLabel.userData.glitchMap:it.nameLabel.userData.cleanMap;it.nameLabel.material.map!==te&&(it.nameLabel.material.map=te,it.nameLabel.material.needsUpdate=!0),it.nameLabel.position.x=it.bounds.x+2+(yt>.5&&!be?Math.sin(U*31+dt)*.08:0)}});for(let it of q.traffic){let dt=fn.get(it.id),ot=ht*(1-lt("auto",it.x,it.z,S));ot>.001?(dt.position.y+=ot*Math.max(0,Math.sin(U*5+it.x))*.5,dt.rotation.y+=ot*Math.sin(U*7+it.z)*.9,dt.rotation.z=ot*Math.sin(U*11+it.x)*.25):dt.rotation.z=0}if(zt.forEach(it=>{let dt=ht*(1-lt("ai",it.x,it.z,S));if(it.sprite.visible=dt>.02,!it.sprite.visible)return;let ot=be||Math.sin(U*3+it.seed)>-.85;it.sprite.material.opacity=ot?dt:dt*.2,it.sprite.position.set(it.x+Math.sin(U*.6+it.seed)*.6,it.y+Math.sin(U*1.4+it.seed)*.35,it.z),it.sprite.scale.set(2.4*dt,.82*dt,1)}),Tt.count=0,mt&&!be){let it=mt.x+2,dt=mt.y+1.5,ot=ht*(1-lt("site:kb-bank",it,dt,S));if(ot>.02)for(let Ut=0;Ut<48;Ut++){let qt=(U*.55+Ut/48)%1,yt=Ut*2.39996;Zt.position.set(it+Math.cos(yt)*qt*4.2,6.6+qt*5-qt*qt*9.5,dt+1+Math.sin(yt)*qt*4.2),Zt.rotation.set(U*3+Ut,U*2+Ut*.7,0),Zt.scale.setScalar(ot),Zt.updateMatrix(),Tt.setMatrixAt(Tt.count++,Zt.matrix)}Tt.instanceMatrix.needsUpdate=!0}let rt=l?l("auto"):null,Dt=rt==null?0:be?1:Math.min(1,(S-rt)/2500),Pt=ht*(1-Dt)*(.55+(be?0:Math.sin(U*2.2)*.08));d.background.copy(Wt).lerp(Rt,Pt),d.fog.color.copy(d.background);let ee=l?l("ai"):null;for(let it of Ot){let{site:dt}=it,ot=l?l("site:"+dt.id):null,Ut=ot!=null,qt=ee==null?null:ee+it.i*140,yt=qt==null?-1:Math.min(1,(S-qt)/1500),Gt=yt>=1||be&&qt!=null,te=it.drone;if(te.visible=qt!=null&&S>=qt&&(!Ut||S-ot<1400),te.visible){let Pe=dt.x,l0=dt.y,C0=3.1+(be?0:Math.sin(U*2.5+it.i)*.12);if(Gt)if(Ut){let Je=(S-ot)/1400;te.position.set(Pe,C0+Je*5,l0),te.scale.setScalar(Math.max(.01,1-Je))}else te.position.set(Pe,C0,l0),te.scale.setScalar(1);else{let Je=yt*yt*(3-2*yt);te.position.set(_i.lerp(ae.x,Pe,Je),_i.lerp(1.8,C0,Je)+Math.sin(Je*Math.PI)*3,_i.lerp(ae.y,l0,Je))}te.userData.rotors.forEach((Je,Ca)=>{Je.rotation.y=U*40+Ca}),te.userData.eye.material.color.set(Ut?"#7ff0a6":"#ff5a4a")}let xe=E.fixing?.id===dt.id;if(it.tag.visible=Gt&&!Ut&&E.state!=="title",it.tag.visible&&it.tag.position.set(dt.x,2.15+(be?0:Math.sin(U*3+it.i)*.1),dt.y),it.ring.visible=Gt&&(!Ut||S-ot<1800),it.ring.visible){it.ring.material.color.set(Ut||xe?"#7ff0a6":"#ff5a4a");let Pe=Ut?1+(S-ot)/400:1+(be?0:Math.sin(U*5)*.12);it.ring.scale.setScalar(Pe),it.ring.material.opacity=Ut?Math.max(0,1-(S-ot)/1800):.85}it.beam.visible=xe&&!be,it.beam.visible&&(it.beam.position.set(dt.x,1.55,dt.y),it.beam.material.opacity=.35+Math.sin(U*20)*.12)}for(let it of gt){let dt=it.b.bounds.id,ot=r.some(qt=>qt.building===dt)?"site:"+dt:"auto",Ut=lt(ot,it.b.bounds.x+2,it.b.bounds.y+1.5,S);if(it.s.visible=Ut>0,Ut>0){let qt=Ut<1?Ut*(1+Math.sin(Ut*Math.PI)*.4):1;it.s.scale.set(1.1*qt,1.1*qt,1)}}if(Lt){let it=l?l("deploy"):null,dt=it==null?0:Math.min(1,(S-it)/1800),{scaffold:ot,tower:Ut,beacon:qt,liveLabel:yt}=Lt;if(ot.visible=dt<.35,Lt.name&&(Lt.name.visible=dt<.35),Ut.visible=dt>0,dt>0){let Gt=dt<1?1-Math.pow(1-dt,3)*(1-Math.sin(dt*Math.PI)*.15):1;Ut.scale.set(1,Math.max(.01,Gt),1),qt.visible=dt>=1,qt.scale.setScalar(.5+Math.abs(Math.sin(U*3))*.25)}yt.visible=dt>=1}ie(E.guide,U)}let s0=new Map,Qe=[];function Si(E){let S=m(.34,.96,.14,.13,.4,.13,"#e8b951",E.userData.body);S.visible=!1,E.userData.launcher=S,Qe.push(E)}for(let E of[...q.stories,...q.crowd,...q.workers]){let S=de(E.color,!1,!0);if(Si(S),E.id.startsWith("worker")&&(D(0,1.34,0,.32,"#ffd066",S.userData.body),m(0,.68,.18,.5,.12,.04,"#edf2bb",S.userData.body),E.id==="worker-carry"&&m(0,.55,.46,.55,.42,.42,"#b8a07d",S.userData.body),E.id==="worker-hammer")){let U=new we;U.position.set(.4,.8,.15),S.userData.body.add(U),m(0,.15,0,.05,.4,.05,"#927954",U),m(0,.34,0,.27,.13,.13,"#71838a",U),S.userData.hammer=U}s0.set(E.id,S)}function v0(E,S,U,Y,V){let ht=L(new wn(Y,Y,.16,10),"#31464e",E,S,U,V);return ht.rotation.z=Math.PI/2,ht}let fn=new Map,bi=new Map;for(let E of q.traffic){let S=new we;d.add(S);let U=new we;if(S.add(U),S.userData.rider=U,E.kind==="car"){m(0,.44,0,1.05,.46,1.95,E.color,S),m(0,.85,-.13,.87,.45,1.08,"#bbd8d8",S),m(0,1.1,-.18,.92,.08,1.08,E.color,S),m(0,.84,.43,.76,.32,.035,"#456c7d",S);for(let ht of[-.54,.54])for(let rt of[-.63,.63])v0(ht,.25,rt,.24,S);for(let ht of[-.32,.32])m(ht,.48,.99,.24,.12,.035,"#fff0bd",S),m(ht,.48,-.99,.2,.1,.035,"#d66e61",S);let V=new we;V.position.set(.55,.55,.42),S.add(V),m(0,0,-.42,.065,.45,.85,E.color,V),S.userData.door=V,D(0,.99,-.07,.18,"#edbc91",U)}else{for(let V of[-.54,.54])v0(0,.29,V,.28,S);m(0,.5,0,.26,.25,.85,E.color,S),m(0,.7,-.2,.35,.13,.46,"#354d53",S),m(0,.85,.39,.68,.06,.08,"#526970",S),m(0,1.01,-.08,.42,.5,.29,E.color,U),D(0,1.45,-.02,.25,"#f0dabb",U),D(0,1.59,-.04,.27,"#3d6473",U),m(0,.64,.55,.22,.19,.11,"#f9e6b3",S)}fn.set(E.id,S);let Y=de(E.color,!1,!0);Y.name="celebrating-driver-"+E.id,Y.visible=!1,Si(Y),bi.set(E.id,Y)}let Ei=[];for(let[E,S,U]of[[7,-3,1],[24,-5,1.3],[51,2,1],[58,22,.8]]){let Y=new we;Y.position.set(E,9.5,S),d.add(Y);for(let V=0;V<4;V++){let ht=D((V-1.5)*.95,Math.sin(V*2)*.2,0,.95,"#e8f0df",Y);ht.castShadow=!1}Y.scale.setScalar(U),Ei.push({object:Y,x:E})}let q0=L(new Rn(.16),"#fff5bc",0,2,0),je=new E0(new Rn(1),new Be({color:"#ffffff"}),128);je.count=0,je.frustumCulled=!1,d.add(je);let A0=new De,ws=new se,pn=new Tn;pn.add(new In("#f4fbff","#5b6f4e",2.5));let As=new hn("#fff1cb",2.4);As.position.set(-3,6,6),pn.add(As);let R0=new ze(30,1,.1,200),o0=new we;pn.add(o0);let He=new we;o0.add(He);let Rs=[-1,1].map(E=>{let S=new we;return S.position.set(E*.12,.42,0),He.add(S),m(0,-.2,0,.18,.4,.22,"#294951",S),m(0,-.39,.05,.2,.07,.3,"#1d2b30",S),S});m(0,.66,0,.54,.56,.32,"#7cc59a",He),m(0,.68,.165,.15,.19,.02,"#f6f3e8",He),m(0,.8,.165,.03,.1,.02,"#2f6f52",He),D(0,1.12,0,.3,"#efbc8d",He),D(0,1.3,-.025,.31,"#3b2f26",He);for(let E of[-1,1])m(E*.11,1.12,.26,.045,.06,.025,"#23333b",He);m(0,1.01,.26,.12,.025,.02,"#a8574a",He);let Ti=[-1,1].map(E=>{let S=new we;return S.position.set(E*.34,.86,0),He.add(S),m(0,-.22,0,.15,.45,.2,"#7cc59a",S),D(0,-.48,.015,.095,"#efbc8d",S),S}),y=new Ie(new ns(.45,28),new Be({color:"#08161b",transparent:!0,opacity:.3,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=.004,o0.add(y),o0.traverse(E=>{E.castShadow=!1,E.receiveShadow=!1});let z=3600,G=-44,X=Math.tan(_i.degToRad(15)),O={start:0,arrived:!1,done:!1,anchor:null,frame:null},ft=new F,Ct=1.62;function kt(){let E=f<.9,S=E?-.7:-.86,U=E?.02:-.06,Y=E?0:.5,V=1.48;if(E&&O.frame){V=Ct;let rt=Dt=>1-2*Dt/innerHeight;U=rt(O.frame.headY),S=Math.max(-1.08,Math.min(rt(O.frame.feetY),U-.34))}let ht=V/(U-S);return{k:ht,dist:ht/X,height:-S*ht,x:Y*ht*f}}function Ft(E,S){if(O.done)return;O.start||(O.start=E);let U=kt();R0.aspect=f,R0.position.set(0,U.height,U.dist),R0.lookAt(0,U.height,0),R0.updateProjectionMatrix();let Y=be?1:Math.min((E-O.start)/z,1),V=1-Math.pow(1-Y,2.2),ht=.08*(U.dist-G)*X*f;o0.position.set(ht+(U.x-ht)*V,0,G*(1-V));let rt=Y<1,Dt=rt?Math.sin(S*9):0;if(Rs[0].rotation.x=Dt*.55,Rs[1].rotation.x=-Dt*.55,Ti[0].rotation.x=-Dt*.45,He.position.y=rt?Math.abs(Dt)*.05:0,rt)Ti[1].rotation.set(Dt*.45,0,0),He.rotation.y=0;else{let it=(E-O.start-z)/1e3;He.rotation.y=f<.9?0:-.22,Ti[1].rotation.set(0,0,2.5+(be?0:Math.sin(it*7)*.35)),He.position.y=be?0:Math.max(0,Math.sin(it*2.2))*.02}c.autoClear=!1,c.clearDepth(),c.render(pn,R0),c.autoClear=!0,ft.set(o0.position.x,Ct,o0.position.z).project(R0);let Pt=(ft.x*.5+.5)*innerWidth,ee=(-ft.y*.5+.5)*innerHeight;ft.set(o0.position.x+.4,1.12,o0.position.z).project(R0),O.anchor={x:Pt,y:ee,r:Math.abs((ft.x*.5+.5)*innerWidth-Pt)},!rt&&!O.arrived&&(O.arrived=!0,window.dispatchEvent(new CustomEvent("greeter:arrived")))}let Jt=new F,$t=new F;function Yt(E,S,U=1.9){return Jt.set(E/32,U,S/32).project(_),{x:(Jt.x*.5+.5)*innerWidth,y:(-Jt.y*.5+.5)*innerHeight,visible:Jt.z<1}}let jt=document.createElement("div");jt.id="world-direction",jt.setAttribute("aria-hidden","true"),jt.innerHTML="<span>\u27A4</span>",document.getElementById("game-root").appendChild(jt);function me(){f=innerWidth/innerHeight,u(),c.setPixelRatio(h.ratio),c.setSize(innerWidth,innerHeight)}function Te(E){if(E>100||(h.frames++,h.sum+=E,h.frames<90))return;let S=h.sum/h.frames;h.frames=0,h.sum=0;let U=h.ratio;S>30&&h.ratio>h.min?++h.slow>=3&&(U=Math.max(h.min,h.ratio-.25),h.slow=0,h.good=0):(h.slow=0,S<18&&h.ratio<h.max&&++h.good>=2&&(U=Math.min(h.max,h.ratio+.25),h.good=0)),U!==h.ratio&&(h.ratio=U,c.setPixelRatio(U),c.setSize(innerWidth,innerHeight))}window.addEventListener("resize",me),me();function Se(E,S){let U=performance.now();Te(U-R);let Y=Math.min((U-R)/1e3,.05);R=U;let V=be?0:U/1e3,ht=E.state==="celebration",rt=q.celebrationMix,Dt=E.state==="title"||E.state==="celebration"||E.state==="intro",Pt=new Date,ee=Pt.getHours()*60+Pt.getMinutes();if(ee!==pt){pt=ee;let{daylight:yt,phase:Gt}=q.getTimeOfDay(Pt);St=yt,v.intensity=.85+yt*1.55,C.intensity=.45+yt*2.95,C.color.set(yt<.9?"#b8ccff":"#fff1cb"),Wt.set("#101e38").lerp(new se("#638b99"),yt),d.background.copy(Wt),d.fog.color.copy(d.background),ge.forEach(({bulb:xe})=>{xe.material.emissiveIntensity=1-yt}),ct.opacity=(1-yt)*.55,wt.forEach(xe=>xe.materials.forEach(Pe=>{Pe.userData.window&&(Pe.emissive.set("#efc986"),Pe.emissiveIntensity=(1-yt)*.55)}));let te=document.getElementById("time-badge");te&&(te.textContent={night:"\u263E NIGHT",dawn:"\u2600 DAWN",day:"\u2600 DAY",dusk:"\u25D0 DUSK"}[Gt]+" \xB7 "+Pt.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))}let it=Dt?f<1?49:42:f<1?24:21,dt=be?1:1-Math.exp(-Y*4);w+=(it-w)*dt,$t.set(Dt?28:E.player.x/32+.32,ht?3:0,Dt?17:E.player.y/32+.4),M.lerp($t,dt),_.position.copy(M).add(g),_.lookAt(M),_.left=-w*f/2,_.right=w*f/2,_.top=w/2,_.bottom=-w/2,_.updateProjectionMatrix(),_.updateMatrixWorld(),re.position.set(E.player.x/32+.32,.03,E.player.y/32+.4);let ot=re.userData.body;ot.rotation.y={down:0,up:Math.PI,left:-Math.PI/2,right:Math.PI/2}[E.player.dir];let Ut=E.player.moving&&E.state==="playing"?Math.sin(V*14):0;re.userData.leftLeg.rotation.x=Ut*.6,re.userData.rightLeg.rotation.x=-Ut*.6,ot.position.y=Math.abs(Ut)*.055,nt.position.set(re.position.x,.09,re.position.z);for(let yt of[...q.stories,...q.crowd,...q.workers]){let Gt=s0.get(yt.id);Gt.position.set(yt.x,.06,yt.z),Gt.userData.body.rotation.y=yt.angle,Gt.userData.launcher.visible=ht,Gt.userData.arms[1].rotation.x=ht?-2.6:0;let te=yt.moving?Math.sin(V*9+yt.x)*.5:0;if(Gt.userData.leftLeg.rotation.x=te,Gt.userData.rightLeg.rotation.x=-te,Gt.userData.hammer){Gt.userData.hammer.visible=!ht;let xe=-.8+Math.sin(V*5)*1.1;Gt.userData.hammer.rotation.x=xe,ht||(Gt.userData.arms[1].rotation.x=xe)}}for(let yt of q.traffic){let Gt=fn.get(yt.id);Gt.position.set(yt.x,.08,yt.z),Gt.rotation.y=yt.angle;let te=bi.get(yt.id),xe=rt>.02;te.visible=xe,Gt.userData.rider.visible=!xe;let Pe=rt*rt*(3-2*rt);te.position.set(yt.x+Math.cos(yt.angle)*1.55*Pe,.08+(1-Pe)*.25,yt.z-Math.sin(yt.angle)*1.55*Pe),te.userData.body.rotation.y=yt.angle,te.userData.launcher.visible=ht&&rt>.8,te.userData.arms[1].rotation.x=ht&&rt>.8?-2.6:0;let l0=!be&&rt>0&&rt<1?Math.sin(V*12)*.5:0;te.userData.leftLeg.rotation.x=l0,te.userData.rightLeg.rotation.x=-l0,Gt.userData.door&&(Gt.userData.door.rotation.y=-Math.sin(rt*Math.PI)*1.35)}pe(E,U,V),_e&&document.body.classList.contains("dialog-open")&&_e(V);for(let{cable:yt,load:Gt}of ne){let te=Math.sin(V*.45)*.65;Gt.position.y=4.9+te,yt.scale.y=4.4-te,yt.position.y=7.2+te/2}for(let yt of wt){let Gt=yt.bounds,te=!Dt&&re.position.x>Gt.x-.65&&re.position.x<Gt.x+Gt.w+.65&&re.position.z<Gt.y+Gt.h&&re.position.z>Gt.y-yt.height*1.05;yt.interior&&(yt.interior.visible=te);for(let xe of yt.materials)xe.opacity+=((te?.2:1)-xe.opacity)*dt,xe.depthWrite=xe.opacity>.95}he.forEach((yt,Gt)=>{let te=V*.7+Gt,xe=!be;yt.position.x=Math.sin(te)*1.3,yt.userData.body.rotation.y=Math.cos(te)>0?Math.PI/2:-Math.PI/2,yt.userData.leftLeg.rotation.x=xe?Math.sin(V*8+Gt)*.45:0,yt.userData.rightLeg.rotation.x=-yt.userData.leftLeg.rotation.x});let qt=(U-E.celebrationTime)/1e3;j.count=0,ht&&!be&&Qe.forEach((yt,Gt)=>{if(!yt.visible||!yt.userData.launcher.visible)return;let te=qt-1-Gt*.07;if(te<0)return;let xe=te%4.6,Pe=1.25,l0=xe-Pe;yt.updateWorldMatrix(!0,!0);let C0=yt.userData.launcher.getWorldPosition(new F),Je=new F(C0.x+(28-C0.x)*.24,10+Gt%4*1.3,C0.z+(16-C0.z)*.24),Ca=(Gt*.137+Math.floor(te/4.6)*.17)%1,t2=xe<Pe?8:48;for(let mn=0;mn<t2;mn++){let Ia;if(xe<Pe){let wi=Math.max(0,(xe-mn*.023)/Pe);et.position.copy(C0).lerp(Je,wi),Ia=(1-mn/9)*.13}else{let wi=l0*3.1,Pa=Math.acos(1-2*(mn+.5)/48),tl=mn*2.39996;et.position.set(Je.x+Math.sin(Pa)*Math.cos(tl)*wi,Je.y+Math.cos(Pa)*wi-l0*l0*.65,Je.z+Math.sin(Pa)*Math.sin(tl)*wi),Ia=Math.max(0,1-l0/3.35)*(.12+mn%3*.028)}et.scale.setScalar(Ia),et.updateMatrix(),j.setMatrixAt(j.count,et.matrix),j.setColorAt(j.count,Mt.setHSL(Ca,.85,xe<Pe?.78:.65)),j.count++}}),j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),Ei.forEach((yt,Gt)=>{yt.object.position.x=yt.x+Math.sin(V*.13+Gt)*1.2}),je.count=be?0:Math.min(n.length,128);for(let yt=0;yt<je.count;yt++){let Gt=n[yt],te=Math.max(0,Gt.life/Gt.maxLife);A0.position.set(Gt.x/32,.3+te*.7,Gt.y/32),A0.scale.setScalar(Gt.size/32*te),A0.updateMatrix(),je.setMatrixAt(yt,A0.matrix),je.setColorAt(yt,ws.set(Gt.color))}if(je.instanceMatrix.needsUpdate=!0,je.instanceColor&&(je.instanceColor.needsUpdate=!0),q0.visible=!!S&&!Dt,S&&(q0.position.set(S.x/32,2.5+Math.sin(V*3)*.16,S.y/32),q0.rotation.y=V),jt.style.display="none",S&&E.state==="playing"){let yt=Yt(S.x,S.y),Gt=48;if(yt.x<Gt||yt.x>innerWidth-Gt||yt.y<Gt||yt.y>innerHeight-Gt){let te=yt.x-innerWidth/2,xe=yt.y-innerHeight/2,Pe=Math.min((innerWidth/2-Gt)/Math.max(Math.abs(te),.001),(innerHeight/2-Gt)/Math.max(Math.abs(xe),.001));jt.style.display="grid",jt.style.left=innerWidth/2+te*Pe+"px",jt.style.top=innerHeight/2+xe*Pe+"px",jt.firstElementChild.style.transform=`rotate(${Math.atan2(xe,te)}rad)`}}c.render(d,_),E.state!=="title"&&O.start&&(O.done=!0),E.state==="title"&&typeof c.clearDepth=="function"&&Ft(U,V)}return document.getElementById("game-root").prepend(c.domElement),c.domElement.addEventListener("webglcontextlost",E=>{E.preventDefault(),delete window.QuestWorld3D,document.body.classList.remove("world-3d"),jt.style.display="none"}),document.body.classList.add("world-3d"),{render:Se,project:Yt,greeterAnchor:()=>O.arrived&&!O.done?O.anchor:null,setGreeterFrame:E=>{O.frame=E},skipGreeter:()=>{!O.arrived&&O.start&&(O.start=performance.now()-z)},resetGreeter:()=>{O.done=!1,O.arrived=!1,O.start=performance.now()-z}}}async function t5(){try{document.fonts?.ready&&await document.fonts.ready,window.QuestWorld3D=jf(window.QuestWorldData())}catch(i){console.warn("3D rendering unavailable.",i)}}window.QuestWorldReady=t5();})();
