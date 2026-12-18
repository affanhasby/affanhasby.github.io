(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fc=0,Yo=1,pc=2;var Os=1,mc=2,q0=3,nn=0,p0=1,l0=2,fn=0,Xn=1,pn=2,Zo=3,Jo=4,gc=5,wn=100,_c=101,xc=102,vc=103,yc=104,Mc=200,Sc=201,bc=202,Ec=203,wr=204,Ar=205,Tc=206,wc=207,Ac=208,Rc=209,Cc=210,Ic=211,Pc=212,Dc=213,Lc=214,oa=0,la=1,ca=2,qn=3,ha=4,ua=5,da=6,fa=7,$o=0,Uc=1,Nc=2,mn=0,Fc=1,Oc=2,Bc=3,Bs=4,zc=5,Hc=6,kc=7;var Ko=300,Kn=301,Qn=302,pa=303,ma=304,zs=306,Rr=1e3,Tn=1001,Cr=1002,n0=1003,Vc=1004;var Hs=1005;var U0=1006,ga=1007;var Ln=1008;var S0=1009,Qo=1010,jo=1011,Ui=1012,_a=1013,Un=1014,F0=1015,gn=1016,xa=1017,va=1018,Ni=1020,el=35902,tl=35899,nl=1021,il=1022,T0=1023,Ti=1026,Fi=1027,ya=1028,Ma=1029,sl=1030,Sa=1031;var ba=1033,ks=33776,Vs=33777,Gs=33778,Ws=33779,Ea=35840,Ta=35841,wa=35842,Aa=35843,Ra=36196,Ca=37492,Ia=37496,Pa=37808,Da=37809,La=37810,Ua=37811,Na=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,Ha=37817,ka=37818,Va=37819,Ga=37820,Wa=37821,Xa=36492,qa=36494,Ya=36495,Za=36283,Ja=36284,$a=36285,Ka=36286;var as=2300,Ir=2301,Tr=2302,Fo=2400,Oo=2401,Bo=2402;var Gc=3200,Wc=3201;var rl=0,Xc=1,_n="",Vt="srgb",sn="srgb-linear",os="linear",Et="srgb";var Gn=7680;var zo=519,qc=512,Yc=513,Zc=514,al=515,Jc=516,$c=517,Kc=518,Qc=519,Pr=35044;var ol="300 es",L0=2e3,ls=2001;var rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},a0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nl=1234567,ns=Math.PI/180,wi=180/Math.PI;function k0(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(a0[i&255]+a0[i>>8&255]+a0[i>>16&255]+a0[i>>24&255]+"-"+a0[e&255]+a0[e>>8&255]+"-"+a0[e>>16&15|64]+a0[e>>24&255]+"-"+a0[t&63|128]+a0[t>>8&255]+"-"+a0[t>>16&255]+a0[t>>24&255]+a0[n&255]+a0[n>>8&255]+a0[n>>16&255]+a0[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function q2(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Y2(i,e,t){return i!==e?(t-i)/(e-i):0}function is(i,e,t){return(1-t)*i+t*e}function Z2(i,e,t,n){return is(i,e,1-Math.exp(-t*n))}function J2(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function $2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function K2(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Q2(i,e){return i+Math.floor(Math.random()*(e-i+1))}function j2(i,e){return i+Math.random()*(e-i)}function e1(i){return i*(.5-Math.random())}function t1(i){i!==void 0&&(Nl=i);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n1(i){return i*ns}function i1(i){return i*wi}function s1(i){return(i&i-1)===0&&i!==0}function r1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function a1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function o1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function D0(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oi={DEG2RAD:ns,RAD2DEG:wi,generateUUID:k0,clamp:dt,euclideanModulo:ll,mapLinear:q2,inverseLerp:Y2,lerp:is,damp:Z2,pingpong:J2,smoothstep:$2,smootherstep:K2,randInt:Q2,randFloat:j2,randFloatSpread:e1,seededRandom:t1,degToRad:n1,radToDeg:i1,isPowerOfTwo:s1,ceilPowerOfTwo:r1,floorPowerOfTwo:a1,setQuaternionFromProperEuler:o1,normalize:bt,denormalize:D0},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],_=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=_,e[t+3]=v;return}if(u!==v||c!==p||l!==d||h!==_){let g=1-o,f=c*p+l*d+h*_+u*v,R=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let C=Math.sqrt(w),I=Math.atan2(C,f*R);g=Math.sin(g*I)/C,o=Math.sin(o*I)/C}let y=o*R;if(c=c*g+p*y,l=l*g+d*y,h=h*g+_*y,u=u*g+v*y,g===1-o){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],p=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*d-l*p,e[t+1]=c*_+h*p+l*u-o*d,e[t+2]=l*_+h*d+o*p-c*u,e[t+3]=h*_-o*u-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),p=c(n/2),d=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*d*_,this._y=l*d*u-p*h*_,this._z=l*h*_+p*d*u,this._w=l*h*u-p*d*_;break;case"YXZ":this._x=p*h*u+l*d*_,this._y=l*d*u-p*h*_,this._z=l*h*_-p*d*u,this._w=l*h*u+p*d*_;break;case"ZXY":this._x=p*h*u-l*d*_,this._y=l*d*u+p*h*_,this._z=l*h*_+p*d*u,this._w=l*h*u-p*d*_;break;case"ZYX":this._x=p*h*u-l*d*_,this._y=l*d*u+p*h*_,this._z=l*h*_-p*d*u,this._w=l*h*u+p*d*_;break;case"YZX":this._x=p*h*u+l*d*_,this._y=l*d*u+p*h*_,this._z=l*h*_-p*d*u,this._w=l*h*u-p*d*_;break;case"XZY":this._x=p*h*u-l*d*_,this._y=l*d*u-p*h*_,this._z=l*h*_+p*d*u,this._w=l*h*u+p*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lo=new N,Fl=new an,ot=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],d=n[5],_=n[8],v=s[0],g=s[3],f=s[6],R=s[1],w=s[4],y=s[7],C=s[2],I=s[5],L=s[8];return r[0]=a*v+o*R+c*C,r[3]=a*g+o*w+c*I,r[6]=a*f+o*y+c*L,r[1]=l*v+h*R+u*C,r[4]=l*g+h*w+u*I,r[7]=l*f+h*y+u*L,r[2]=p*v+d*R+_*C,r[5]=p*g+d*w+_*I,r[8]=p*f+d*y+_*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,p=o*c-h*r,d=l*r-a*c,_=t*u+n*p+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=p*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(co.makeScale(e,t)),this}rotate(e){return this.premultiply(co.makeRotation(-e)),this}translate(e,t){return this.premultiply(co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},co=new ot;function cl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jc(){let i=cs("canvas");return i.style.display="block",i}var Ol={};function Ai(i){i in Ol||(Ol[i]=!0,console.warn(i))}function e2(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bl=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l1(){let i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=tn(s.r),s.g=tn(s.g),s.b=tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_n?os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ai("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ai("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:os,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var xt=l1();function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var oi,Dr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{oi===void 0&&(oi=cs("canvas")),oi.width=e.width,oi.height=e.height;let s=oi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=tn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tn(t[n]/255)*255):t[n]=tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c1=0,Ri=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=k0(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h1=0,uo=new N,d0=class i extends rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=U0,a=Ln,o=T0,c=S0,l=i.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=k0(),this.name="",this.source=new Ri(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ko)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};d0.DEFAULT_IMAGE=null;d0.DEFAULT_MAPPING=Ko;d0.DEFAULT_ANISOTROPY=1;var zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],d=c[5],_=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(_+g)<.1&&Math.abs(l+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,C=(f+1)/2,I=(h+p)/4,L=(u+v)/4,F=(_+g)/4;return w>y&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=I/n,r=L/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=I/s,r=F/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=L/r,s=F/r),this.set(n,s,r,t),this}let R=Math.sqrt((g-_)*(g-_)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(u-v)/R,this.z=(p-h)/R,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:U0,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new d0(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:U0,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ri(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},f0=class extends Lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hs=class extends d0{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=n0,this.minFilter=n0,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ur=class extends d0{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=n0,this.minFilter=n0,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var V0=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(C0.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(C0.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=C0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,C0):C0.fromBufferAttribute(r,a),C0.applyMatrix4(e.matrixWorld),this.expandByPoint(C0);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,C0),C0.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xi),js.subVectors(this.max,Xi),li.subVectors(e.a,Xi),ci.subVectors(e.b,Xi),hi.subVectors(e.c,Xi),vn.subVectors(ci,li),yn.subVectors(hi,ci),zn.subVectors(li,hi);let t=[0,-vn.z,vn.y,0,-yn.z,yn.y,0,-zn.z,zn.y,vn.z,0,-vn.x,yn.z,0,-yn.x,zn.z,0,-zn.x,-vn.y,vn.x,0,-yn.y,yn.x,0,-zn.y,zn.x,0];return!fo(t,li,ci,hi,js)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,li,ci,hi,js))?!1:(er.crossVectors(vn,yn),t=[er.x,er.y,er.z],fo(t,li,ci,hi,js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,C0).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(C0).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(J0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),J0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),J0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),J0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),J0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),J0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),J0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),J0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(J0),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},J0=[new N,new N,new N,new N,new N,new N,new N,new N],C0=new N,Qs=new V0,li=new N,ci=new N,hi=new N,vn=new N,yn=new N,zn=new N,Xi=new N,js=new N,er=new N,Hn=new N;function fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hn.fromArray(i,r);let o=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),c=e.dot(Hn),l=t.dot(Hn),h=n.dot(Hn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var u1=new V0,qi=new N,po=new N,on=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):u1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qi.subVectors(e,this.center);let t=qi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qi.copy(e.center).add(po)),this.expandByPoint(qi.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$0=new N,mo=new N,tr=new N,Mn=new N,go=new N,nr=new N,_o=new N,us=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$0)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$0.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($0.copy(this.origin).addScaledVector(this.direction,t),$0.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mo.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub(mo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tr),o=Mn.dot(this.direction),c=-Mn.dot(tr),l=Mn.lengthSq(),h=Math.abs(1-a*a),u,p,d,_;if(h>0)if(u=a*c-o,p=a*o-c,_=r*h,u>=0)if(p>=-_)if(p<=_){let v=1/h;u*=v,p*=v,d=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;else p<=-_?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l):p<=_?(u=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mo).addScaledVector(tr,p),d}intersectSphere(e,t){$0.subVectors(e.center,this.origin);let n=$0.dot(this.direction),s=$0.dot($0)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$0)!==null}intersectTriangle(e,t,n,s,r){go.subVectors(t,e),nr.subVectors(n,e),_o.crossVectors(go,nr);let a=this.direction.dot(_o),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,e);let c=o*this.direction.dot(nr.crossVectors(Mn,nr));if(c<0)return null;let l=o*this.direction.dot(go.cross(Mn));if(l<0||c+l>a)return null;let h=-o*Mn.dot(_o);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,p,d,_,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,p,d,_,v,g)}set(e,t,n,s,r,a,o,c,l,h,u,p,d,_,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=_,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ui.setFromMatrixColumn(e,0).length(),r=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*u,_=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+_*l,t[5]=p-v*l,t[9]=-o*c,t[2]=v-p*l,t[6]=_+d*l,t[10]=a*c}else if(e.order==="YXZ"){let p=c*h,d=c*u,_=l*h,v=l*u;t[0]=p+v*o,t[4]=_*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=v+p*o,t[10]=a*c}else if(e.order==="ZXY"){let p=c*h,d=c*u,_=l*h,v=l*u;t[0]=p-v*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=v-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let p=a*h,d=a*u,_=o*h,v=o*u;t[0]=c*h,t[4]=_*l-d,t[8]=p*l+v,t[1]=c*u,t[5]=v*l+p,t[9]=d*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let p=a*c,d=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=v-p*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+_,t[10]=p-v*u}else if(e.order==="XZY"){let p=a*c,d=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+v,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d1,e,f1)}lookAt(e,t,n){let s=this.elements;return _0.subVectors(e,t),_0.lengthSq()===0&&(_0.z=1),_0.normalize(),Sn.crossVectors(n,_0),Sn.lengthSq()===0&&(Math.abs(n.z)===1?_0.x+=1e-4:_0.z+=1e-4,_0.normalize(),Sn.crossVectors(n,_0)),Sn.normalize(),ir.crossVectors(_0,Sn),s[0]=Sn.x,s[4]=ir.x,s[8]=_0.x,s[1]=Sn.y,s[5]=ir.y,s[9]=_0.y,s[2]=Sn.z,s[6]=ir.z,s[10]=_0.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],d=n[13],_=n[2],v=n[6],g=n[10],f=n[14],R=n[3],w=n[7],y=n[11],C=n[15],I=s[0],L=s[4],F=s[8],E=s[12],m=s[1],D=s[5],V=s[9],W=s[13],Z=s[2],J=s[6],K=s[10],pe=s[14],$=s[3],Ee=s[7],Ie=s[11],ze=s[15];return r[0]=a*I+o*m+c*Z+l*$,r[4]=a*L+o*D+c*J+l*Ee,r[8]=a*F+o*V+c*K+l*Ie,r[12]=a*E+o*W+c*pe+l*ze,r[1]=h*I+u*m+p*Z+d*$,r[5]=h*L+u*D+p*J+d*Ee,r[9]=h*F+u*V+p*K+d*Ie,r[13]=h*E+u*W+p*pe+d*ze,r[2]=_*I+v*m+g*Z+f*$,r[6]=_*L+v*D+g*J+f*Ee,r[10]=_*F+v*V+g*K+f*Ie,r[14]=_*E+v*W+g*pe+f*ze,r[3]=R*I+w*m+y*Z+C*$,r[7]=R*L+w*D+y*J+C*Ee,r[11]=R*F+w*V+y*K+C*Ie,r[15]=R*E+w*W+y*pe+C*ze,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],d=e[14],_=e[3],v=e[7],g=e[11],f=e[15];return _*(+r*c*u-s*l*u-r*o*p+n*l*p+s*o*d-n*c*d)+v*(+t*c*d-t*l*p+r*a*p-s*a*d+s*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*p+s*a*u-n*a*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],d=e[11],_=e[12],v=e[13],g=e[14],f=e[15],R=u*g*l-v*p*l+v*c*d-o*g*d-u*c*f+o*p*f,w=_*p*l-h*g*l-_*c*d+a*g*d+h*c*f-a*p*f,y=h*v*l-_*u*l+_*o*d-a*v*d-h*o*f+a*u*f,C=_*u*c-h*v*c-_*o*p+a*v*p+h*o*g-a*u*g,I=t*R+n*w+s*y+r*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=R*L,e[1]=(v*p*r-u*g*r-v*s*d+n*g*d+u*s*f-n*p*f)*L,e[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*f+n*c*f)*L,e[3]=(u*c*r-o*p*r-u*s*l+n*p*l+o*s*d-n*c*d)*L,e[4]=w*L,e[5]=(h*g*r-_*p*r+_*s*d-t*g*d-h*s*f+t*p*f)*L,e[6]=(_*c*r-a*g*r-_*s*l+t*g*l+a*s*f-t*c*f)*L,e[7]=(a*p*r-h*c*r+h*s*l-t*p*l-a*s*d+t*c*d)*L,e[8]=y*L,e[9]=(_*u*r-h*v*r-_*n*d+t*v*d+h*n*f-t*u*f)*L,e[10]=(a*v*r-_*o*r+_*n*l-t*v*l-a*n*f+t*o*f)*L,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*L,e[12]=C*L,e[13]=(h*v*s-_*u*s+_*n*p-t*v*p-h*n*g+t*u*g)*L,e[14]=(_*o*s-a*v*s-_*n*c+t*v*c+a*n*g-t*o*g)*L,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*p+t*o*p)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,p=r*l,d=r*h,_=r*u,v=a*h,g=a*u,f=o*u,R=c*l,w=c*h,y=c*u,C=n.x,I=n.y,L=n.z;return s[0]=(1-(v+f))*C,s[1]=(d+y)*C,s[2]=(_-w)*C,s[3]=0,s[4]=(d-y)*I,s[5]=(1-(p+f))*I,s[6]=(g+R)*I,s[7]=0,s[8]=(_+w)*L,s[9]=(g-R)*L,s[10]=(1-(p+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ui.set(s[0],s[1],s[2]).length(),a=ui.set(s[4],s[5],s[6]).length(),o=ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],I0.copy(this);let l=1/r,h=1/a,u=1/o;return I0.elements[0]*=l,I0.elements[1]*=l,I0.elements[2]*=l,I0.elements[4]*=h,I0.elements[5]*=h,I0.elements[6]*=h,I0.elements[8]*=u,I0.elements[9]*=u,I0.elements[10]*=u,t.setFromRotationMatrix(I0),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=L0,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),p=(t+e)/(t-e),d=(n+s)/(n-s),_,v;if(c)_=r/(a-r),v=a*r/(a-r);else if(o===L0)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ls)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=L0,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),p=-(t+e)/(t-e),d=-(n+s)/(n-s),_,v;if(c)_=1/(a-r),v=a/(a-r);else if(o===L0)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===ls)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ui=new N,I0=new Tt,d1=new N(0,0,0),f1=new N(1,1,1),Sn=new N,ir=new N,_0=new N,Hl=new Tt,kl=new an,N0=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kl.setFromEuler(this),this.setFromQuaternion(kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};N0.DEFAULT_ORDER="XYZ";var ds=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p1=0,Vl=new N,di=new an,K0=new Tt,sr=new N,Yi=new N,m1=new N,g1=new an,Gl=new N(1,0,0),Wl=new N(0,1,0),Xl=new N(0,0,1),ql={type:"added"},_1={type:"removed"},fi={type:"childadded",child:null},xo={type:"childremoved",child:null},Ht=class i extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=k0(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new N0,n=new an,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ot}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Vl.copy(e).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(K0.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?K0.lookAt(Yi,sr,this.up):K0.lookAt(sr,Yi,this.up),this.quaternion.setFromRotationMatrix(K0),s&&(K0.extractRotation(s.matrixWorld),di.setFromRotationMatrix(K0),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ql),fi.child=e,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_1),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),K0.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),K0.multiply(e.parent.matrixWorld)),e.applyMatrix4(K0),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ql),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,m1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,g1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var P0=new N,Q0=new N,vo=new N,j0=new N,pi=new N,mi=new N,Yl=new N,yo=new N,Mo=new N,So=new N,bo=new zt,Eo=new zt,To=new zt,en=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),P0.subVectors(e,t),s.cross(P0);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){P0.subVectors(s,t),Q0.subVectors(n,t),vo.subVectors(e,t);let a=P0.dot(P0),o=P0.dot(Q0),c=P0.dot(vo),l=Q0.dot(Q0),h=Q0.dot(vo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(l*c-o*h)*p,_=(a*h-o*c)*p;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,j0)===null?!1:j0.x>=0&&j0.y>=0&&j0.x+j0.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,j0)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,j0.x),c.addScaledVector(a,j0.y),c.addScaledVector(o,j0.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return bo.setScalar(0),Eo.setScalar(0),To.setScalar(0),bo.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,n),To.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(To,r.z),a}static isFrontFacing(e,t,n,s){return P0.subVectors(n,t),Q0.subVectors(e,t),P0.cross(Q0).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return P0.subVectors(this.c,this.b),Q0.subVectors(this.a,this.b),P0.cross(Q0).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),yo.subVectors(e,n);let c=pi.dot(yo),l=mi.dot(yo);if(c<=0&&l<=0)return t.copy(n);Mo.subVectors(e,s);let h=pi.dot(Mo),u=mi.dot(Mo);if(h>=0&&u<=h)return t.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(pi,a);So.subVectors(e,r);let d=pi.dot(So),_=mi.dot(So);if(_>=0&&d<=_)return t.copy(r);let v=d*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(mi,o);let g=h*_-d*u;if(g<=0&&u-h>=0&&d-_>=0)return Yl.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(Yl,o);let f=1/(g+v+p);return a=v*f,o=p*f,t.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},t2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=ll(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wo(a,r,e+1/3),this.g=wo(a,r,e),this.b=wo(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=t2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return xt.workingToColorSpace(o0.copy(this),e),Math.round(dt(o0.r*255,0,255))*65536+Math.round(dt(o0.g*255,0,255))*256+Math.round(dt(o0.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(o0.copy(this),t);let n=o0.r,s=o0.g,r=o0.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(o0.copy(this),t),e.r=o0.r,e.g=o0.g,e.b=o0.b,e}getStyle(e=Vt){xt.workingToColorSpace(o0.copy(this),e);let t=o0.r,n=o0.g,s=o0.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(rr);let n=is(bn.h,rr.h,t),s=is(bn.s,rr.s,t),r=is(bn.l,rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},o0=new je;je.NAMES=t2;var x1=0,G0=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=k0(),this.name="",this.type="Material",this.blending=Xn,this.side=nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wr,this.blendDst=Ar,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gn,this.stencilZFail=Gn,this.stencilZPass=Gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ar&&(n.blendDst=this.blendDst),this.blendEquation!==wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends G0{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new N0,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new N,ar=new Me,v1=0,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pr,this.updateRanges=[],this.gpuType=F0,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXY(t,ar.x,ar.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=D0(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=D0(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=D0(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=D0(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=D0(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pr&&(e.usage=this.usage),e}};var fs=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ps=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},y1=0,E0=new Tt,Ao=new Ht,gi=new N,x0=new V0,Zi=new V0,$t=new N,i0=class i extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=k0(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cl(e)?ps:fs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return E0.makeRotationFromQuaternion(e),this.applyMatrix4(E0),this}rotateX(e){return E0.makeRotationX(e),this.applyMatrix4(E0),this}rotateY(e){return E0.makeRotationY(e),this.applyMatrix4(E0),this}rotateZ(e){return E0.makeRotationZ(e),this.applyMatrix4(E0),this}translate(e,t,n){return E0.makeTranslation(e,t,n),this.applyMatrix4(E0),this}scale(e,t,n){return E0.makeScale(e,t,n),this.applyMatrix4(E0),this}lookAt(e){return Ao.lookAt(e),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new V0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];x0.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,x0.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,x0.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(x0.min),this.boundingBox.expandByPoint(x0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(x0.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(x0.min,Zi.min),x0.expandByPoint($t),$t.addVectors(x0.max,Zi.max),x0.expandByPoint($t)):(x0.expandByPoint(Zi.min),x0.expandByPoint(Zi.max))}x0.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$t.fromBufferAttribute(o,l),c&&(gi.fromBufferAttribute(e,l),$t.add(gi)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new N,c[F]=new N;let l=new N,h=new N,u=new N,p=new Me,d=new Me,_=new Me,v=new N,g=new N;function f(F,E,m){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,m),p.fromBufferAttribute(r,F),d.fromBufferAttribute(r,E),_.fromBufferAttribute(r,m),h.sub(l),u.sub(l),d.sub(p),_.sub(p);let D=1/(d.x*_.y-_.x*d.y);isFinite(D)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(D),o[F].add(v),o[E].add(v),o[m].add(v),c[F].add(g),c[E].add(g),c[m].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,E=R.length;F<E;++F){let m=R[F],D=m.start,V=m.count;for(let W=D,Z=D+V;W<Z;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let w=new N,y=new N,C=new N,I=new N;function L(F){C.fromBufferAttribute(s,F),I.copy(C);let E=o[F];w.copy(E),w.sub(C.multiplyScalar(C.dot(E))).normalize(),y.crossVectors(I,E);let D=y.dot(c[F])<0?-1:1;a.setXYZW(F,w.x,w.y,w.z,D)}for(let F=0,E=R.length;F<E;++F){let m=R[F],D=m.start,V=m.count;for(let W=D,Z=D+V;W<Z;W+=3)L(e.getX(W+0)),L(e.getX(W+1)),L(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let p=0,d=e.count;p<d;p+=3){let _=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),d=0,_=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let f=0;f<h;f++)p[_++]=l[d++]}return new Kt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],d=e(p,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zl=new Tt,kn=new us,or=new on,Jl=new N,lr=new N,cr=new N,hr=new N,Ro=new N,ur=new N,$l=new N,dr=new N,Rt=class extends Ht{constructor(e=new i0,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ro.fromBufferAttribute(u,e),a?ur.addScaledVector(Ro,h):ur.addScaledVector(Ro.sub(t),h))}t.add(ur)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),kn.copy(e.ray).recast(e.near),!(or.containsPoint(kn.origin)===!1&&(kn.intersectSphere(or,Jl)===null||kn.origin.distanceToSquared(Jl)>(e.far-e.near)**2))&&(Zl.copy(r).invert(),kn.copy(e.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&kn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){let g=p[_],f=a[g.materialIndex],R=Math.max(g.start,d.start),w=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=R,C=w;y<C;y+=3){let I=o.getX(y),L=o.getX(y+1),F=o.getX(y+2);s=fr(this,f,e,n,l,h,u,I,L,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=_,f=v;g<f;g+=3){let R=o.getX(g),w=o.getX(g+1),y=o.getX(g+2);s=fr(this,a,e,n,l,h,u,R,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){let g=p[_],f=a[g.materialIndex],R=Math.max(g.start,d.start),w=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=R,C=w;y<C;y+=3){let I=y,L=y+1,F=y+2;s=fr(this,f,e,n,l,h,u,I,L,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=_,f=v;g<f;g+=3){let R=g,w=g+1,y=g+2;s=fr(this,a,e,n,l,h,u,R,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function M1(i,e,t,n,s,r,a,o){let c;if(e.side===p0?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===nn,o),c===null)return null;dr.copy(o),dr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(dr);return l<t.near||l>t.far?null:{distance:l,point:dr.clone(),object:i}}function fr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,lr),i.getVertexPosition(c,cr),i.getVertexPosition(l,hr);let h=M1(i,e,t,n,lr,cr,hr,$l);if(h){let u=new N;en.getBarycoord($l,lr,cr,hr,u),s&&(h.uv=en.getInterpolatedAttribute(s,o,c,l,u,new Me)),r&&(h.uv1=en.getInterpolatedAttribute(r,o,c,l,u,new Me)),a&&(h.normal=en.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new N,materialIndex:0};en.getNormal(lr,cr,hr,p.normal),h.face=p,h.barycoord=u}return h}var An=class i extends i0{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(u,2));function _(v,g,f,R,w,y,C,I,L,F,E){let m=y/L,D=C/F,V=y/2,W=C/2,Z=I/2,J=L+1,K=F+1,pe=0,$=0,Ee=new N;for(let Ie=0;Ie<K;Ie++){let ze=Ie*D-W;for(let Ke=0;Ke<J;Ke++){let at=Ke*m-V;Ee[v]=at*R,Ee[g]=ze*w,Ee[f]=Z,l.push(Ee.x,Ee.y,Ee.z),Ee[v]=0,Ee[g]=0,Ee[f]=I>0?1:-1,h.push(Ee.x,Ee.y,Ee.z),u.push(Ke/L),u.push(1-Ie/F),pe+=1}}for(let Ie=0;Ie<F;Ie++)for(let ze=0;ze<L;ze++){let Ke=p+ze+J*Ie,at=p+ze+J*(Ie+1),vt=p+(ze+1)+J*(Ie+1),ct=p+(ze+1)+J*Ie;c.push(Ke,at,ct),c.push(at,vt,ct),$+=6}o.addGroup(d,$,E),d+=$,p+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function jn(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function c0(i){let e={};for(let t=0;t<i.length;t++){let n=jn(i[t]);for(let s in n)e[s]=n[s]}return e}function S1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var n2={clone:jn,merge:c0},b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends G0{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jn(e.uniforms),this.uniformsGroups=S1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ms=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=L0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},En=new N,Kl=new Me,Ql=new Me,t0=class extends ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wi*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(En.x,En.y).multiplyScalar(-e/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-e/En.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Ql),t.subVectors(Ql,Kl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ns*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_i=-90,xi=1,Nr=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new t0(_i,xi,e,t);s.layers=this.layers,this.add(s);let r=new t0(_i,xi,e,t);r.layers=this.layers,this.add(r);let a=new t0(_i,xi,e,t);a.layers=this.layers,this.add(a);let o=new t0(_i,xi,e,t);o.layers=this.layers,this.add(o);let c=new t0(_i,xi,e,t);c.layers=this.layers,this.add(c);let l=new t0(_i,xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===L0)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},gs=class extends d0{constructor(e=[],t=Kn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fr=class extends f0{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:jn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:p0,blending:fn});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=U0),new Nr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ot=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},T1={type:"move"},Ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&p>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var _s=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ln=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new N0,this.environmentIntensity=1,this.environmentRotation=new N0,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pr,this.updateRanges=[],this.version=0,this.uuid=k0()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=k0()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=k0()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},u0=new N,xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)u0.fromBufferAttribute(this,t),u0.applyMatrix4(e),this.setXYZ(t,u0.x,u0.y,u0.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)u0.fromBufferAttribute(this,t),u0.applyNormalMatrix(e),this.setXYZ(t,u0.x,u0.y,u0.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)u0.fromBufferAttribute(this,t),u0.transformDirection(e),this.setXYZ(t,u0.x,u0.y,u0.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=D0(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=D0(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=D0(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=D0(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=D0(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},W0=class extends G0{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vi,Ji=new N,yi=new N,Mi=new N,Si=new Me,$i=new Me,i2=new Tt,pr=new N,Ki=new N,mr=new N,jl=new Me,Co=new Me,ec=new Me,cn=class extends Ht{constructor(e=new W0){if(super(),this.isSprite=!0,this.type="Sprite",vi===void 0){vi=new i0;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(t,5);vi.setIndex([0,1,2,0,2,3]),vi.setAttribute("position",new xs(n,3,0,!1)),vi.setAttribute("uv",new xs(n,2,3,!1))}this.geometry=vi,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yi.setFromMatrixScale(this.matrixWorld),i2.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yi.multiplyScalar(-Mi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;gr(pr.set(-.5,-.5,0),Mi,a,yi,s,r),gr(Ki.set(.5,-.5,0),Mi,a,yi,s,r),gr(mr.set(.5,.5,0),Mi,a,yi,s,r),jl.set(0,0),Co.set(1,0),ec.set(1,1);let o=e.ray.intersectTriangle(pr,Ki,mr,!1,Ji);if(o===null&&(gr(Ki.set(-.5,.5,0),Mi,a,yi,s,r),Co.set(0,1),o=e.ray.intersectTriangle(pr,mr,Ki,!1,Ji),o===null))return;let c=e.ray.origin.distanceTo(Ji);c<e.near||c>e.far||t.push({distance:c,point:Ji.clone(),uv:en.getInterpolation(Ji,pr,Ki,mr,jl,Co,ec,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function gr(i,e,t,n,s,r){Si.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($i.x=r*Si.x-s*Si.y,$i.y=s*Si.x+r*Si.y):$i.copy(Si),i.copy(e),i.x+=$i.x,i.y+=$i.y,i.applyMatrix4(i2)}var Br=class extends d0{constructor(e=null,t=1,n=1,s,r,a,o,c,l=n0,h=n0,u,p){super(null,a,o,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bi=new Tt,tc=new Tt,_r=[],nc=new V0,w1=new Tt,Qi=new Rt,ji=new on,X0=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new V0),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),nc.copy(e.boundingBox).applyMatrix4(bi),this.boundingBox.union(nc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new on),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),ji.copy(e.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(ji)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qi.geometry=this.geometry,Qi.material=this.material,Qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),e.ray.intersectsSphere(ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bi),tc.multiplyMatrices(n,bi),Qi.matrixWorld=tc,Qi.raycast(e,_r);for(let a=0,o=_r.length;a<o;a++){let c=_r[a];c.instanceId=r,c.object=this,t.push(c)}_r.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Br(new Float32Array(s*this.count),s,this.count,ya,F0));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Io=new N,A1=new N,R1=new ot,H0=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Io.subVectors(n,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Io),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||R1.getNormalMatrix(e),s=this.coplanarPoint(Io).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vn=new on,C1=new Me(.5,.5),xr=new N,Ii=class{constructor(e=new H0,t=new H0,n=new H0,s=new H0,r=new H0,a=new H0){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=L0,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],d=r[7],_=r[8],v=r[9],g=r[10],f=r[11],R=r[12],w=r[13],y=r[14],C=r[15];if(s[0].setComponents(l-a,d-h,f-_,C-R).normalize(),s[1].setComponents(l+a,d+h,f+_,C+R).normalize(),s[2].setComponents(l+o,d+u,f+v,C+w).normalize(),s[3].setComponents(l-o,d-u,f-v,C-w).normalize(),n)s[4].setComponents(c,p,g,y).normalize(),s[5].setComponents(l-c,d-p,f-g,C-y).normalize();else if(s[4].setComponents(l-c,d-p,f-g,C-y).normalize(),t===L0)s[5].setComponents(l+c,d+p,f+g,C+y).normalize();else if(t===ls)s[5].setComponents(c,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){Vn.center.set(0,0,0);let t=C1.distanceTo(e.center);return Vn.radius=.7071067811865476+t,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xr.x=s.normal.x>0?e.max.x:e.min.x,xr.y=s.normal.y>0?e.max.y:e.min.y,xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends G0{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hr=new N,kr=new N,ic=new Tt,es=new us,vr=new on,Po=new N,sc=new N,Vr=class extends Ht{constructor(e=new i0,t=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hr.fromBufferAttribute(t,s-1),kr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hr.distanceTo(kr);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,e.ray.intersectsSphere(vr)===!1)return;ic.copy(s).invert(),es.copy(e.ray).applyMatrix4(ic);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=d,g=_-1;v<g;v+=l){let f=h.getX(v),R=h.getX(v+1),w=yr(this,e,es,c,f,R,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(_-1),g=h.getX(d),f=yr(this,e,es,c,v,g,_-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=d,g=_-1;v<g;v+=l){let f=yr(this,e,es,c,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=yr(this,e,es,c,_-1,d,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yr(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Hr.fromBufferAttribute(o,s),kr.fromBufferAttribute(o,r),t.distanceSqToSegment(Hr,kr,Po,sc)>n)return;Po.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Po);if(!(l<e.near||l>e.far))return{distance:l,point:sc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var rc=new N,ac=new N,ys=class extends Vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rc.fromBufferAttribute(t,s),ac.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rc.distanceTo(ac);e.setAttribute("lineDistance",new Pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hn=class extends d0{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ms=class extends d0{constructor(e,t,n=Un,s,r,a,o=n0,c=n0,l,h=Ti,u=1){if(h!==Ti&&h!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ss=class extends d0{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var bs=class i extends i0{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rn=class i extends i0{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],_=0,v=[],g=n/2,f=0;R(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Pt(u,3)),this.setAttribute("normal",new Pt(p,3)),this.setAttribute("uv",new Pt(d,2));function R(){let y=new N,C=new N,I=0,L=(t-e)/n;for(let F=0;F<=r;F++){let E=[],m=F/r,D=m*(t-e)+e;for(let V=0;V<=s;V++){let W=V/s,Z=W*c+o,J=Math.sin(Z),K=Math.cos(Z);C.x=D*J,C.y=-m*n+g,C.z=D*K,u.push(C.x,C.y,C.z),y.set(J,L,K).normalize(),p.push(y.x,y.y,y.z),d.push(W,1-m),E.push(_++)}v.push(E)}for(let F=0;F<s;F++)for(let E=0;E<r;E++){let m=v[E][F],D=v[E+1][F],V=v[E+1][F+1],W=v[E][F+1];(e>0||E!==0)&&(h.push(m,D,W),I+=3),(t>0||E!==r-1)&&(h.push(D,V,W),I+=3)}l.addGroup(f,I,0),f+=I}function w(y){let C=_,I=new Me,L=new N,F=0,E=y===!0?e:t,m=y===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*m,0),p.push(0,m,0),d.push(.5,.5),_++;let D=_;for(let V=0;V<=s;V++){let Z=V/s*c+o,J=Math.cos(Z),K=Math.sin(Z);L.x=E*K,L.y=g*m,L.z=E*J,u.push(L.x,L.y,L.z),p.push(0,m,0),I.x=J*.5+.5,I.y=K*.5*m+.5,d.push(I.x,I.y),_++}for(let V=0;V<s;V++){let W=C+V,Z=D+V;y===!0?h.push(Z,Z+1,W):h.push(Z+1,Z,W),F+=3}l.addGroup(f,F,y===!0?1:2),f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Es=class i extends i0{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(r.slice(),3)),this.setAttribute("uv",new Pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){let w=new N,y=new N,C=new N;for(let I=0;I<t.length;I+=3)d(t[I+0],w),d(t[I+1],y),d(t[I+2],C),c(w,y,C,R)}function c(R,w,y,C){let I=C+1,L=[];for(let F=0;F<=I;F++){L[F]=[];let E=R.clone().lerp(y,F/I),m=w.clone().lerp(y,F/I),D=I-F;for(let V=0;V<=D;V++)V===0&&F===I?L[F][V]=E:L[F][V]=E.clone().lerp(m,V/D)}for(let F=0;F<I;F++)for(let E=0;E<2*(I-F)-1;E++){let m=Math.floor(E/2);E%2===0?(p(L[F][m+1]),p(L[F+1][m]),p(L[F][m])):(p(L[F][m+1]),p(L[F+1][m+1]),p(L[F+1][m]))}}function l(R){let w=new N;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(R),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let R=new N;for(let w=0;w<r.length;w+=3){R.x=r[w+0],R.y=r[w+1],R.z=r[w+2];let y=g(R)/2/Math.PI+.5,C=f(R)/Math.PI+.5;a.push(y,1-C)}_(),u()}function u(){for(let R=0;R<a.length;R+=6){let w=a[R+0],y=a[R+2],C=a[R+4],I=Math.max(w,y,C),L=Math.min(w,y,C);I>.9&&L<.1&&(w<.2&&(a[R+0]+=1),y<.2&&(a[R+2]+=1),C<.2&&(a[R+4]+=1))}}function p(R){r.push(R.x,R.y,R.z)}function d(R,w){let y=R*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function _(){let R=new N,w=new N,y=new N,C=new N,I=new Me,L=new Me,F=new Me;for(let E=0,m=0;E<r.length;E+=9,m+=6){R.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),I.set(a[m+0],a[m+1]),L.set(a[m+2],a[m+3]),F.set(a[m+4],a[m+5]),C.copy(R).add(w).add(y).divideScalar(3);let D=g(C);v(I,m+0,R,D),v(L,m+2,w,D),v(F,m+4,y,D)}}function v(R,w,y,C){C<0&&R.x===1&&(a[w]=R.x-1),y.x===0&&y.z===0&&(a[w]=C/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function f(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var v0=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new Tt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Pi=class extends v0{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*h-d*u+this.aX,l=p*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Gr=class extends Pi{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ul(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Mr=new N,Do=new ul,Lo=new ul,Uo=new ul,Wr=class extends v0{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Mr.subVectors(s[0],s[1]).add(s[0]),l=Mr);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),Do.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,_,v,g),Lo.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,_,v,g),Uo.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,_,v,g)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Lo.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Uo.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(Do.calc(c),Lo.calc(c),Uo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function I1(i,e){let t=1-i;return t*t*e}function P1(i,e){return 2*(1-i)*i*e}function D1(i,e){return i*i*e}function ss(i,e,t,n){return I1(i,e)+P1(i,t)+D1(i,n)}function L1(i,e){let t=1-i;return t*t*t*e}function U1(i,e){let t=1-i;return 3*t*t*i*e}function N1(i,e){return 3*(1-i)*i*i*e}function F1(i,e){return i*i*i*e}function rs(i,e,t,n,s){return L1(i,e)+U1(i,t)+N1(i,n)+F1(i,s)}var Ts=class extends v0{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rs(e,s.x,r.x,a.x,o.x),rs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends v0{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rs(e,s.x,r.x,a.x,o.x),rs(e,s.y,r.y,a.y,o.y),rs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ws=class extends v0{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends v0{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends v0{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ss(e,s.x,r.x,a.x),ss(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends v0{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ss(e,s.x,r.x,a.x),ss(e,s.y,r.y,a.y),ss(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends v0{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(oc(o,c.x,l.x,h.x,u.x),oc(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:Gr,CatmullRomCurve3:Wr,CubicBezierCurve:Ts,CubicBezierCurve3:Xr,EllipseCurve:Pi,LineCurve:ws,LineCurve3:qr,QuadraticBezierCurve:As,QuadraticBezierCurve3:Yr,SplineCurve:Rs}),Zr=class extends v0{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ho[s.type]().fromJSON(s))}return this}},Cs=class extends Zr{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ws(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new As(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ts(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Pi(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Di=class extends Cs{constructor(e){super(e),this.uuid=k0(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Cs().fromJSON(s))}return this}};function O1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=s2(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=V1(i,e,r,t)),i.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let p=t;p<s;p+=t){let d=i[p],_=i[p+1];d<o&&(o=d),_<c&&(c=_),d>h&&(h=d),_>u&&(u=_)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Is(r,a,t,o,c,l,0),a}function s2(i,e,t,n,s){let r;if(s===j1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lc(a/n|0,i[a],i[a+1],r);return r&&Li(r,r.next)&&(Ds(r),r=r.next),r}function Yn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Li(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Ds(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Is(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Y1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?z1(i,n,s,r):B1(i)){e.push(c.i,i.i,l.i),Ds(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=H1(Yn(i),e),Is(i,e,t,n,s,r,2)):a===2&&k1(i,e,t,n,s,r):Is(Yn(i),e,t,n,s,r,1);break}}}function B1(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),p=Math.max(s,r,a),d=Math.max(o,c,l),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=p&&_.y>=u&&_.y<=d&&ts(s,o,r,c,a,l,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function z1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,p=a.y,d=Math.min(o,c,l),_=Math.min(h,u,p),v=Math.max(o,c,l),g=Math.max(h,u,p),f=ko(d,_,e,t,n),R=ko(v,g,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=f&&y&&y.z<=R;){if(w.x>=d&&w.x<=v&&w.y>=_&&w.y<=g&&w!==s&&w!==a&&ts(o,h,c,u,l,p,w.x,w.y)&&Bt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=v&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&ts(o,h,c,u,l,p,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=f;){if(w.x>=d&&w.x<=v&&w.y>=_&&w.y<=g&&w!==s&&w!==a&&ts(o,h,c,u,l,p,w.x,w.y)&&Bt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=R;){if(y.x>=d&&y.x<=v&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&ts(o,h,c,u,l,p,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function H1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Li(n,s)&&a2(n,t,t.next,s)&&Ps(n,s)&&Ps(s,n)&&(e.push(n.i,t.i,s.i),Ds(t),Ds(t.next),t=i=s),t=t.next}while(t!==i);return Yn(t)}function k1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$1(a,o)){let c=o2(a,o);a=Yn(a,a.next),c=Yn(c,c.next),Is(a,e,t,n,s,r,0),Is(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function V1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=s2(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(J1(l))}s.sort(G1);for(let r=0;r<s.length;r++)t=W1(s[r],t);return t}function G1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function W1(i,e){let t=X1(i,e);if(!t)return e;let n=o2(t,i);return Yn(n,n.next),Yn(t,t.next)}function X1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Li(i,t))return t;do{if(Li(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&r2(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ps(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&q1(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function q1(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function Y1(i,e,t,n){let s=i;do s.z===0&&(s.z=ko(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Z1(s)}function Z1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ko(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function J1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function r2(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ts(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&r2(i,e,t,n,s,r,a,o)}function $1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!K1(i,e)&&(Ps(i,e)&&Ps(e,i)&&Q1(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Li(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Li(i,e){return i.x===e.x&&i.y===e.y}function a2(i,e,t,n){let s=br(Bt(i,e,t)),r=br(Bt(i,e,n)),a=br(Bt(t,n,i)),o=br(Bt(t,n,e));return!!(s!==r&&a!==o||s===0&&Sr(i,t,e)||r===0&&Sr(i,n,e)||a===0&&Sr(t,i,n)||o===0&&Sr(t,e,n))}function Sr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function br(i){return i>0?1:i<0?-1:0}function K1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&a2(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ps(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Q1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function o2(i,e){let t=Vo(i.i,i.x,i.y),n=Vo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lc(i,e,t,n){let s=Vo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Go=class{static triangulate(e,t,n=2){return O1(e,t,n)}},Wn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cc(e),hc(n,e);let a=e.length;t.forEach(cc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,hc(n,t[c]);let o=Go.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function cc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ls=class i extends i0{constructor(e=new Di([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,R=t.UVGenerator!==void 0?t.UVGenerator:eh,w,y=!1,C,I,L,F;f&&(w=f.getSpacedPoints(h),y=!0,p=!1,C=f.computeFrenetFrames(h,!1),I=new N,L=new N,F=new N),p||(g=0,d=0,_=0,v=0);let E=o.extractPoints(l),m=E.shape,D=E.holes;if(!Wn.isClockWise(m)){m=m.reverse();for(let de=0,le=D.length;de<le;de++){let ie=D[de];Wn.isClockWise(ie)&&(D[de]=ie.reverse())}}function W(de){let ie=10000000000000001e-36,se=de[0];for(let me=1;me<=de.length;me++){let fe=me%de.length,be=de[fe],it=be.x-se.x,nt=be.y-se.y,A=it*it+nt*nt,x=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(se.x),Math.abs(se.y)),k=ie*x*x;if(A<=k){de.splice(fe,1),me--;continue}se=be}}W(m),D.forEach(W);let Z=D.length,J=m;for(let de=0;de<Z;de++){let le=D[de];m=m.concat(le)}function K(de,le,ie){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(le,ie)}let pe=m.length;function $(de,le,ie){let se,me,fe,be=de.x-le.x,it=de.y-le.y,nt=ie.x-de.x,A=ie.y-de.y,x=be*be+it*it,k=be*A-it*nt;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(x),ue=Math.sqrt(nt*nt+A*A),Q=le.x-it/Y,Be=le.y+be/Y,ve=ie.x-A/ue,Ge=ie.y+nt/ue,We=((ve-Q)*A-(Ge-Be)*nt)/(be*A-it*nt);se=Q+be*We-de.x,me=Be+it*We-de.y;let ge=se*se+me*me;if(ge<=2)return new Me(se,me);fe=Math.sqrt(ge/2)}else{let Y=!1;be>Number.EPSILON?nt>Number.EPSILON&&(Y=!0):be<-Number.EPSILON?nt<-Number.EPSILON&&(Y=!0):Math.sign(it)===Math.sign(A)&&(Y=!0),Y?(se=-it,me=be,fe=Math.sqrt(x)):(se=be,me=it,fe=Math.sqrt(x/2))}return new Me(se/fe,me/fe)}let Ee=[];for(let de=0,le=J.length,ie=le-1,se=de+1;de<le;de++,ie++,se++)ie===le&&(ie=0),se===le&&(se=0),Ee[de]=$(J[de],J[ie],J[se]);let Ie=[],ze,Ke=Ee.concat();for(let de=0,le=Z;de<le;de++){let ie=D[de];ze=[];for(let se=0,me=ie.length,fe=me-1,be=se+1;se<me;se++,fe++,be++)fe===me&&(fe=0),be===me&&(be=0),ze[se]=$(ie[se],ie[fe],ie[be]);Ie.push(ze),Ke=Ke.concat(ze)}let at;if(g===0)at=Wn.triangulateShape(J,D);else{let de=[],le=[];for(let ie=0;ie<g;ie++){let se=ie/g,me=d*Math.cos(se*Math.PI/2),fe=_*Math.sin(se*Math.PI/2)+v;for(let be=0,it=J.length;be<it;be++){let nt=K(J[be],Ee[be],fe);Fe(nt.x,nt.y,-me),se===0&&de.push(nt)}for(let be=0,it=Z;be<it;be++){let nt=D[be];ze=Ie[be];let A=[];for(let x=0,k=nt.length;x<k;x++){let Y=K(nt[x],ze[x],fe);Fe(Y.x,Y.y,-me),se===0&&A.push(Y)}se===0&&le.push(A)}}at=Wn.triangulateShape(de,le)}let vt=at.length,ct=_+v;for(let de=0;de<pe;de++){let le=p?K(m[de],Ke[de],ct):m[de];y?(L.copy(C.normals[0]).multiplyScalar(le.x),I.copy(C.binormals[0]).multiplyScalar(le.y),F.copy(w[0]).add(L).add(I),Fe(F.x,F.y,F.z)):Fe(le.x,le.y,0)}for(let de=1;de<=h;de++)for(let le=0;le<pe;le++){let ie=p?K(m[le],Ke[le],ct):m[le];y?(L.copy(C.normals[de]).multiplyScalar(ie.x),I.copy(C.binormals[de]).multiplyScalar(ie.y),F.copy(w[de]).add(L).add(I),Fe(F.x,F.y,F.z)):Fe(ie.x,ie.y,u/h*de)}for(let de=g-1;de>=0;de--){let le=de/g,ie=d*Math.cos(le*Math.PI/2),se=_*Math.sin(le*Math.PI/2)+v;for(let me=0,fe=J.length;me<fe;me++){let be=K(J[me],Ee[me],se);Fe(be.x,be.y,u+ie)}for(let me=0,fe=D.length;me<fe;me++){let be=D[me];ze=Ie[me];for(let it=0,nt=be.length;it<nt;it++){let A=K(be[it],ze[it],se);y?Fe(A.x,A.y+w[h-1].y,w[h-1].x+ie):Fe(A.x,A.y,u+ie)}}}ee(),oe();function ee(){let de=s.length/3;if(p){let le=0,ie=pe*le;for(let se=0;se<vt;se++){let me=at[se];De(me[2]+ie,me[1]+ie,me[0]+ie)}le=h+g*2,ie=pe*le;for(let se=0;se<vt;se++){let me=at[se];De(me[0]+ie,me[1]+ie,me[2]+ie)}}else{for(let le=0;le<vt;le++){let ie=at[le];De(ie[2],ie[1],ie[0])}for(let le=0;le<vt;le++){let ie=at[le];De(ie[0]+pe*h,ie[1]+pe*h,ie[2]+pe*h)}}n.addGroup(de,s.length/3-de,0)}function oe(){let de=s.length/3,le=0;Ne(J,le),le+=J.length;for(let ie=0,se=D.length;ie<se;ie++){let me=D[ie];Ne(me,le),le+=me.length}n.addGroup(de,s.length/3-de,1)}function Ne(de,le){let ie=de.length;for(;--ie>=0;){let se=ie,me=ie-1;me<0&&(me=de.length-1);for(let fe=0,be=h+g*2;fe<be;fe++){let it=pe*fe,nt=pe*(fe+1),A=le+se+it,x=le+me+it,k=le+me+nt,Y=le+se+nt;ht(A,x,k,Y)}}}function Fe(de,le,ie){c.push(de),c.push(le),c.push(ie)}function De(de,le,ie){wt(de),wt(le),wt(ie);let se=s.length/3,me=R.generateTopUV(n,s,se-3,se-2,se-1);P(me[0]),P(me[1]),P(me[2])}function ht(de,le,ie,se){wt(de),wt(le),wt(se),wt(le),wt(ie),wt(se);let me=s.length/3,fe=R.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);P(fe[0]),P(fe[1]),P(fe[3]),P(fe[1]),P(fe[2]),P(fe[3])}function wt(de){s.push(c[de*3+0]),s.push(c[de*3+1]),s.push(c[de*3+2])}function P(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return th(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ho[s.type]().fromJSON(s)),new i(n,e.options)}},eh={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],p=e[s*3],d=e[s*3+1],_=e[s*3+2],v=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-u),new Me(p,1-_),new Me(v,1-f)]:[new Me(o,1-c),new Me(h,1-u),new Me(d,1-_),new Me(g,1-f)]}};function th(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Us=class i extends Es{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Zn=class i extends Es{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},y0=class i extends i0{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,p=t/c,d=[],_=[],v=[],g=[];for(let f=0;f<h;f++){let R=f*p-a;for(let w=0;w<l;w++){let y=w*u-r;_.push(y,-R,0),v.push(0,0,1),g.push(w/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let R=0;R<o;R++){let w=R+l*f,y=R+l*(f+1),C=R+1+l*(f+1),I=R+1+l*f;d.push(w,y,I),d.push(y,C,I)}this.setIndex(d),this.setAttribute("position",new Pt(_,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},un=class i extends i0{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,p=(t-e)/s,d=new N,_=new Me;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let f=r+g/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),c.push(d.x,d.y,d.z),l.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,h.push(_.x,_.y)}u+=p}for(let v=0;v<s;v++){let g=v*(n+1);for(let f=0;f<n;f++){let R=f+g,w=R,y=R+n+1,C=R+n+2,I=R+1;o.push(w,y,I),o.push(y,C,I)}}this.setIndex(o),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Cn=class extends G0{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new N0,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jr=class extends G0{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$r=class extends G0{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function nh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Jn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kr=class extends Jn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fo,endingEnd:Fo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oo:r=e,o=2*t-n;break;case Bo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oo:a=e,c=2*n-t;break;case Bo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),v=_*_,g=v*_,f=-p*g+2*p*v-p*_,R=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*_+1,w=(-1-d)*g+(1.5+d)*v+.5*_,y=d*g-d*v;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+R*a[l+C]+w*a[c+C]+y*a[u+C];return r}},Qr=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},jr=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},M0=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case Tr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return Tr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&nh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,p=u-n,d=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[p+_]||v!==t[d+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};M0.prototype.ValueTypeName="";M0.prototype.TimeBufferType=Float32Array;M0.prototype.ValueBufferType=Float32Array;M0.prototype.DefaultInterpolation=Ir;var In=class extends M0{constructor(e,t,n){super(e,t,n)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=as;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends M0{constructor(e,t,n,s){super(e,t,n,s)}};ea.prototype.ValueTypeName="color";var ta=class extends M0{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="number";var na=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ns=class extends M0{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends M0{constructor(e,t,n){super(e,t,n)}};Pn.prototype.ValueTypeName="string";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=as;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends M0{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="vector";var sa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},l2=new sa,ra=class{constructor(e){this.manager=e!==void 0?e:l2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$n=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},No=new Tt,uc=new N,dc=new N,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=S0,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;uc.setFromMatrixPosition(e.matrixWorld),t.position.copy(uc),dc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dc),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var dn=class extends ms{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xo=class extends Wo{constructor(){super(new dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dn=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Xo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var aa=class extends t0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dl="\\[\\]\\.:\\/",ih=new RegExp("["+dl+"]","g"),fl="[^"+dl+"]",sh="[^"+dl.replace("\\.","")+"]",rh=/((?:WC+[\/:])*)/.source.replace("WC",fl),ah=/(WCOD+)?/.source.replace("WCOD",sh),oh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),lh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),ch=new RegExp("^"+rh+ah+oh+lh+"$"),hh=["material","materials","bones","map"],qo=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ih,"")}static parseTrackName(e){let t=ch.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=qo;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $5=new Float32Array(1);function pl(i,e,t,n){let s=uh(n);switch(t){case nl:return i*e;case ya:return i*e/s.components*s.byteLength;case Ma:return i*e/s.components*s.byteLength;case sl:return i*e*2/s.components*s.byteLength;case Sa:return i*e*2/s.components*s.byteLength;case il:return i*e*3/s.components*s.byteLength;case T0:return i*e*4/s.components*s.byteLength;case ba:return i*e*4/s.components*s.byteLength;case ks:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case Ea:case wa:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xa:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uh(i){switch(i){case S0:case Qo:return{byteLength:1,components:1};case Ui:case jo:case gn:return{byteLength:2,components:1};case xa:case va:return{byteLength:2,components:4};case Un:case _a:case F0:return{byteLength:4,components:1};case el:case tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function D2(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fh(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let p=0;for(let d=1;d<u.length;d++){let _=u[p],v=u[d];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ph=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mh=`#ifdef USE_ALPHAHASH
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
#endif`,gh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_h=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yh=`#ifdef USE_AOMAP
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
#endif`,Mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sh=`#ifdef USE_BATCHING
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
#endif`,bh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ah=`#ifdef USE_IRIDESCENCE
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
#endif`,Rh=`#ifdef USE_BUMPMAP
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
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Oh=`#define PI 3.141592653589793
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
} // validated`,Bh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zh=`vec3 transformedNormal = objectNormal;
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
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$h=`#ifdef USE_ENVMAP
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
#endif`,Kh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tu=`#ifdef USE_GRADIENTMAP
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
}`,nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ru=`uniform bool receiveShadow;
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
#endif`,au=`#ifdef USE_ENVMAP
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
#endif`,ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uu=`PhysicalMaterial material;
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
#endif`,du=`struct PhysicalMaterial {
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
}`,fu=`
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
#endif`,pu=`#if defined( RE_IndirectDiffuse )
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
#endif`,mu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Su=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bu=`#if defined( USE_POINTS_UV )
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
#endif`,Eu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Au=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ru=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cu=`#ifdef USE_MORPHTARGETS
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
#endif`,Iu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Du=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fu=`#ifdef USE_NORMALMAP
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
#endif`,Ou=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ju=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$u=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ku=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qu=`float getShadowMask() {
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
}`,ju=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ed=`#ifdef USE_SKINNING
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
#endif`,td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nd=`#ifdef USE_SKINNING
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
#endif`,id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ad=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
#endif`,ld=`#ifdef USE_TRANSMISSION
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pd=`uniform sampler2D t2D;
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
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vd=`#include <common>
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
}`,yd=`#if DEPTH_PACKING == 3200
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
}`,Md=`#define DISTANCE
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
}`,Sd=`#define DISTANCE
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
}`,bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ed=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Td=`uniform float scale;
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
}`,wd=`uniform vec3 diffuse;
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
}`,Ad=`#include <common>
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Cd=`#define LAMBERT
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
}`,Id=`#define LAMBERT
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
}`,Pd=`#define MATCAP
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
}`,Dd=`#define MATCAP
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
}`,Ld=`#define NORMAL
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
}`,Ud=`#define NORMAL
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
}`,Nd=`#define PHONG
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
}`,Fd=`#define PHONG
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
}`,Od=`#define STANDARD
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
}`,Bd=`#define STANDARD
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
}`,zd=`#define TOON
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
}`,Hd=`#define TOON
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
}`,kd=`uniform float size;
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Wd=`uniform vec3 color;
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
}`,Xd=`uniform float rotation;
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
}`,qd=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:ph,alphahash_pars_fragment:mh,alphamap_fragment:gh,alphamap_pars_fragment:_h,alphatest_fragment:xh,alphatest_pars_fragment:vh,aomap_fragment:yh,aomap_pars_fragment:Mh,batching_pars_vertex:Sh,batching_vertex:bh,begin_vertex:Eh,beginnormal_vertex:Th,bsdfs:wh,iridescence_fragment:Ah,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Ch,clipping_planes_pars_fragment:Ih,clipping_planes_pars_vertex:Ph,clipping_planes_vertex:Dh,color_fragment:Lh,color_pars_fragment:Uh,color_pars_vertex:Nh,color_vertex:Fh,common:Oh,cube_uv_reflection_fragment:Bh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Hh,displacementmap_vertex:kh,emissivemap_fragment:Vh,emissivemap_pars_fragment:Gh,colorspace_fragment:Wh,colorspace_pars_fragment:Xh,envmap_fragment:qh,envmap_common_pars_fragment:Yh,envmap_pars_fragment:Zh,envmap_pars_vertex:Jh,envmap_physical_pars_fragment:au,envmap_vertex:$h,fog_vertex:Kh,fog_pars_vertex:Qh,fog_fragment:jh,fog_pars_fragment:eu,gradientmap_pars_fragment:tu,lightmap_pars_fragment:nu,lights_lambert_fragment:iu,lights_lambert_pars_fragment:su,lights_pars_begin:ru,lights_toon_fragment:ou,lights_toon_pars_fragment:lu,lights_phong_fragment:cu,lights_phong_pars_fragment:hu,lights_physical_fragment:uu,lights_physical_pars_fragment:du,lights_fragment_begin:fu,lights_fragment_maps:pu,lights_fragment_end:mu,logdepthbuf_fragment:gu,logdepthbuf_pars_fragment:_u,logdepthbuf_pars_vertex:xu,logdepthbuf_vertex:vu,map_fragment:yu,map_pars_fragment:Mu,map_particle_fragment:Su,map_particle_pars_fragment:bu,metalnessmap_fragment:Eu,metalnessmap_pars_fragment:Tu,morphinstance_vertex:wu,morphcolor_vertex:Au,morphnormal_vertex:Ru,morphtarget_pars_vertex:Cu,morphtarget_vertex:Iu,normal_fragment_begin:Pu,normal_fragment_maps:Du,normal_pars_fragment:Lu,normal_pars_vertex:Uu,normal_vertex:Nu,normalmap_pars_fragment:Fu,clearcoat_normal_fragment_begin:Ou,clearcoat_normal_fragment_maps:Bu,clearcoat_pars_fragment:zu,iridescence_pars_fragment:Hu,opaque_fragment:ku,packing:Vu,premultiplied_alpha_fragment:Gu,project_vertex:Wu,dithering_fragment:Xu,dithering_pars_fragment:qu,roughnessmap_fragment:Yu,roughnessmap_pars_fragment:Zu,shadowmap_pars_fragment:Ju,shadowmap_pars_vertex:$u,shadowmap_vertex:Ku,shadowmask_pars_fragment:Qu,skinbase_vertex:ju,skinning_pars_vertex:ed,skinning_vertex:td,skinnormal_vertex:nd,specularmap_fragment:id,specularmap_pars_fragment:sd,tonemapping_fragment:rd,tonemapping_pars_fragment:ad,transmission_fragment:od,transmission_pars_fragment:ld,uv_pars_fragment:cd,uv_pars_vertex:hd,uv_vertex:ud,worldpos_vertex:dd,background_vert:fd,background_frag:pd,backgroundCube_vert:md,backgroundCube_frag:gd,cube_vert:_d,cube_frag:xd,depth_vert:vd,depth_frag:yd,distanceRGBA_vert:Md,distanceRGBA_frag:Sd,equirect_vert:bd,equirect_frag:Ed,linedashed_vert:Td,linedashed_frag:wd,meshbasic_vert:Ad,meshbasic_frag:Rd,meshlambert_vert:Cd,meshlambert_frag:Id,meshmatcap_vert:Pd,meshmatcap_frag:Dd,meshnormal_vert:Ld,meshnormal_frag:Ud,meshphong_vert:Nd,meshphong_frag:Fd,meshphysical_vert:Od,meshphysical_frag:Bd,meshtoon_vert:zd,meshtoon_frag:Hd,points_vert:kd,points_frag:Vd,shadow_vert:Gd,shadow_frag:Wd,sprite_vert:Xd,sprite_frag:qd},Ce={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Y0={basic:{uniforms:c0([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:c0([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:c0([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:c0([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:c0([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:c0([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:c0([Ce.points,Ce.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:c0([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:c0([Ce.common,Ce.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:c0([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:c0([Ce.sprite,Ce.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:c0([Ce.common,Ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:c0([Ce.lights,Ce.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Y0.physical={uniforms:c0([Y0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Qa={r:0,b:0,g:0},ei=new N0,Yd=new Tt;function Zd(i,e,t,n,s,r,a){let o=new je(0),c=r===!0?0:1,l,h,u=null,p=0,d=null;function _(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function v(w){let y=!1,C=_(w);C===null?f(o,c):C&&C.isColor&&(f(C,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,y){let C=_(y);C&&(C.isCubeTexture||C.mapping===zs)?(h===void 0&&(h=new Rt(new An(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:jn(Y0.backgroundCube.uniforms),vertexShader:Y0.backgroundCube.vertexShader,fragmentShader:Y0.backgroundCube.fragmentShader,side:p0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ei.copy(y.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yd.makeRotationFromEuler(ei)),h.material.toneMapped=xt.getTransfer(C.colorSpace)!==Et,(u!==C||p!==C.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,p=C.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Rt(new y0(2,2),new jt({name:"BackgroundMaterial",uniforms:jn(Y0.background.uniforms),vertexShader:Y0.background.vertexShader,fragmentShader:Y0.background.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(C.colorSpace)!==Et,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||p!==C.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,p=C.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,y){w.getRGB(Qa,hl(i)),n.buffers.color.setClear(Qa.r,Qa.g,Qa.b,y,a)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:v,addToRenderList:g,dispose:R}}function Jd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(m,D,V,W,Z){let J=!1,K=u(W,V,D);r!==K&&(r=K,l(r.object)),J=d(m,W,V,Z),J&&_(m,W,V,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(m,D,V,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return i.createVertexArray()}function l(m){return i.bindVertexArray(m)}function h(m){return i.deleteVertexArray(m)}function u(m,D,V){let W=V.wireframe===!0,Z=n[m.id];Z===void 0&&(Z={},n[m.id]=Z);let J=Z[D.id];J===void 0&&(J={},Z[D.id]=J);let K=J[W];return K===void 0&&(K=p(c()),J[W]=K),K}function p(m){let D=[],V=[],W=[];for(let Z=0;Z<t;Z++)D[Z]=0,V[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:V,attributeDivisors:W,object:m,attributes:{},index:null}}function d(m,D,V,W){let Z=r.attributes,J=D.attributes,K=0,pe=V.getAttributes();for(let $ in pe)if(pe[$].location>=0){let Ie=Z[$],ze=J[$];if(ze===void 0&&($==="instanceMatrix"&&m.instanceMatrix&&(ze=m.instanceMatrix),$==="instanceColor"&&m.instanceColor&&(ze=m.instanceColor)),Ie===void 0||Ie.attribute!==ze||ze&&Ie.data!==ze.data)return!0;K++}return r.attributesNum!==K||r.index!==W}function _(m,D,V,W){let Z={},J=D.attributes,K=0,pe=V.getAttributes();for(let $ in pe)if(pe[$].location>=0){let Ie=J[$];Ie===void 0&&($==="instanceMatrix"&&m.instanceMatrix&&(Ie=m.instanceMatrix),$==="instanceColor"&&m.instanceColor&&(Ie=m.instanceColor));let ze={};ze.attribute=Ie,Ie&&Ie.data&&(ze.data=Ie.data),Z[$]=ze,K++}r.attributes=Z,r.attributesNum=K,r.index=W}function v(){let m=r.newAttributes;for(let D=0,V=m.length;D<V;D++)m[D]=0}function g(m){f(m,0)}function f(m,D){let V=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;V[m]=1,W[m]===0&&(i.enableVertexAttribArray(m),W[m]=1),Z[m]!==D&&(i.vertexAttribDivisor(m,D),Z[m]=D)}function R(){let m=r.newAttributes,D=r.enabledAttributes;for(let V=0,W=D.length;V<W;V++)D[V]!==m[V]&&(i.disableVertexAttribArray(V),D[V]=0)}function w(m,D,V,W,Z,J,K){K===!0?i.vertexAttribIPointer(m,D,V,Z,J):i.vertexAttribPointer(m,D,V,W,Z,J)}function y(m,D,V,W){v();let Z=W.attributes,J=V.getAttributes(),K=D.defaultAttributeValues;for(let pe in J){let $=J[pe];if($.location>=0){let Ee=Z[pe];if(Ee===void 0&&(pe==="instanceMatrix"&&m.instanceMatrix&&(Ee=m.instanceMatrix),pe==="instanceColor"&&m.instanceColor&&(Ee=m.instanceColor)),Ee!==void 0){let Ie=Ee.normalized,ze=Ee.itemSize,Ke=e.get(Ee);if(Ke===void 0)continue;let at=Ke.buffer,vt=Ke.type,ct=Ke.bytesPerElement,ee=vt===i.INT||vt===i.UNSIGNED_INT||Ee.gpuType===_a;if(Ee.isInterleavedBufferAttribute){let oe=Ee.data,Ne=oe.stride,Fe=Ee.offset;if(oe.isInstancedInterleavedBuffer){for(let De=0;De<$.locationSize;De++)f($.location+De,oe.meshPerAttribute);m.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<$.locationSize;De++)g($.location+De);i.bindBuffer(i.ARRAY_BUFFER,at);for(let De=0;De<$.locationSize;De++)w($.location+De,ze/$.locationSize,vt,Ie,Ne*ct,(Fe+ze/$.locationSize*De)*ct,ee)}else{if(Ee.isInstancedBufferAttribute){for(let oe=0;oe<$.locationSize;oe++)f($.location+oe,Ee.meshPerAttribute);m.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let oe=0;oe<$.locationSize;oe++)g($.location+oe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let oe=0;oe<$.locationSize;oe++)w($.location+oe,ze/$.locationSize,vt,Ie,ze*ct,ze/$.locationSize*oe*ct,ee)}}else if(K!==void 0){let Ie=K[pe];if(Ie!==void 0)switch(Ie.length){case 2:i.vertexAttrib2fv($.location,Ie);break;case 3:i.vertexAttrib3fv($.location,Ie);break;case 4:i.vertexAttrib4fv($.location,Ie);break;default:i.vertexAttrib1fv($.location,Ie)}}}}R()}function C(){F();for(let m in n){let D=n[m];for(let V in D){let W=D[V];for(let Z in W)h(W[Z].object),delete W[Z];delete D[V]}delete n[m]}}function I(m){if(n[m.id]===void 0)return;let D=n[m.id];for(let V in D){let W=D[V];for(let Z in W)h(W[Z].object),delete W[Z];delete D[V]}delete n[m.id]}function L(m){for(let D in n){let V=n[D];if(V[m.id]===void 0)continue;let W=V[m.id];for(let Z in W)h(W[Z].object),delete W[Z];delete V[m.id]}}function F(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:R}}function $d(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];t.update(d,n,1)}function c(l,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)a(l[_],h[_],p[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*p[v];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Kd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==T0&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let F=L===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==S0&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==F0&&!F)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:C,maxSamples:I}}function Qd(i){let e=this,t=null,n=0,s=!1,r=!1,a=new H0,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let _=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let R=r?0:n,w=R*4,y=f.clippingState||null;c.value=y,y=h(_,p,w,d);for(let C=0;C!==w;++C)y[C]=t[C];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,_){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,_!==!0||g===null){let f=d+v*4,R=p.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,y=d;w!==v;++w,y+=4)a.copy(u[w]).applyMatrix4(R,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function jd(i){let e=new WeakMap;function t(a,o){return o===pa?a.mapping=Kn:o===ma&&(a.mapping=Qn),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pa||o===ma)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Fr(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zi=4,c2=[.125,.215,.35,.446,.526,.582],ii=20,ml=new dn,h2=new je,gl=null,_l=0,xl=0,vl=!1,ni=(1+Math.sqrt(5))/2,Bi=1/ni,u2=[new N(-ni,Bi,0),new N(ni,Bi,0),new N(-Bi,0,ni),new N(Bi,0,ni),new N(0,ni,-Bi),new N(0,ni,Bi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ef=new N,to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ef}=r;gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,_l,xl),this._renderer.xr.enabled=vl,e.scissorTest=!1,ja(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kn||e.mapping===Qn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:U0,minFilter:U0,generateMipmaps:!1,type:gn,format:T0,colorSpace:sn,depthBuffer:!1},s=d2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=d2(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tf(r)),this._blurMaterial=nf(r,e,t)}return s}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,n,s,r){let c=new t0(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(h2),u.toneMapping=mn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new Qt({name:"PMREM.Background",side:p0,depthWrite:!1,depthTest:!1}),g=new Rt(new An,v),f=!1,R=e.background;R?R.isColor&&(v.color.copy(R),e.background=null,f=!0):(v.color.copy(h2),f=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let C=this._cubeSize;ja(s,y*C,w>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=R}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Kn||e.mapping===Qn;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=p2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=f2());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;ja(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=u2[(s-r-1)%u2.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rt(this._lodPlanes[s],l),p=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ii-1),v=r/_,g=isFinite(r)?1+Math.floor(h*v):ii;g>ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ii}`);let f=[],R=0;for(let L=0;L<ii;++L){let F=L/v,E=Math.exp(-F*F/2);f.push(E),L===0?R+=E:L<g&&(R+=2*E)}for(let L=0;L<f.length;L++)f[L]=f[L]/R;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:w}=this;p.dTheta.value=_,p.mipInt.value=w-n;let y=this._sizeLods[s],C=3*y*(s>w-zi?s-w+zi:0),I=4*(this._cubeSize-y);ja(t,C,I,3*y,2*y),c.setRenderTarget(t),c.render(u,ml)}};function tf(i){let e=[],t=[],n=[],s=i,r=i-zi+1+c2.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-zi?c=c2[a-i+zi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,v=3,g=2,f=1,R=new Float32Array(v*_*d),w=new Float32Array(g*_*d),y=new Float32Array(f*_*d);for(let I=0;I<d;I++){let L=I%3*2/3-1,F=I>2?0:-1,E=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];R.set(E,v*_*I),w.set(p,g*_*I);let m=[I,I,I,I,I,I];y.set(m,f*_*I)}let C=new i0;C.setAttribute("position",new Kt(R,v)),C.setAttribute("uv",new Kt(w,g)),C.setAttribute("faceIndex",new Kt(y,f)),e.push(C),s>zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function d2(i,e,t){let n=new f0(i,e,t);return n.texture.mapping=zs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ja(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function nf(i,e,t){let n=new Float32Array(ii),s=new N(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function f2(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:fn,depthTest:!1,depthWrite:!1})}function p2(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function sf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===pa||c===ma,h=c===Kn||c===Qn;if(l||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new to(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new to(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ai("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function af(i,e,t,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function l(u){let p=[],d=u.index,_=u.attributes.position,v=0;if(d!==null){let R=d.array;v=d.version;for(let w=0,y=R.length;w<y;w+=3){let C=R[w+0],I=R[w+1],L=R[w+2];p.push(C,I,I,L,L,C)}}else if(_!==void 0){let R=_.array;v=_.version;for(let w=0,y=R.length/3-1;w<y;w+=3){let C=w+0,I=w+1,L=w+2;p.push(C,I,I,L,L,C)}}else return;let g=new(cl(p)?ps:fs)(p,1);g.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function of(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function l(p,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,p*a,_),t.update(d,n,_))}function h(p,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,_);let g=0;for(let f=0;f<_;f++)g+=d[f];t.update(g,n,1)}function u(p,d,_,v){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)l(p[f]/a,d[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,_);let f=0;for(let R=0;R<_;R++)f+=d[R]*v[R];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cf(i,e,t){let n=new WeakMap,s=new zt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let E=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let y=o.attributes.position.count*w,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*C*4*u),L=new hs(I,y,C,u);L.type=F0,L.needsUpdate=!0;let F=w*4;for(let m=0;m<u;m++){let D=g[m],V=f[m],W=R[m],Z=y*C*4*m;for(let J=0;J<D.count;J++){let K=J*F;d===!0&&(s.fromBufferAttribute(D,J),I[Z+K+0]=s.x,I[Z+K+1]=s.y,I[Z+K+2]=s.z,I[Z+K+3]=0),_===!0&&(s.fromBufferAttribute(V,J),I[Z+K+4]=s.x,I[Z+K+5]=s.y,I[Z+K+6]=s.z,I[Z+K+7]=0),v===!0&&(s.fromBufferAttribute(W,J),I[Z+K+8]=s.x,I[Z+K+9]=s.y,I[Z+K+10]=s.z,I[Z+K+11]=W.itemSize===4?s.w:1)}}p={count:u,texture:L,size:new Me(y,C)},n.set(o,p),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let _=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function hf(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var L2=new d0,m2=new Ms(1,1),U2=new hs,N2=new Ur,F2=new gs,g2=[],_2=[],x2=new Float32Array(16),v2=new Float32Array(9),y2=new Float32Array(4);function ki(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=g2[s];if(r===void 0&&(r=new Float32Array(s),g2[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function no(i,e){let t=_2[e];t===void 0&&(t=new Int32Array(e),_2[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function df(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function ff(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function pf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function mf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;y2.set(n),i.uniformMatrix2fv(this.addr,!1,y2),Zt(t,n)}}function gf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;v2.set(n),i.uniformMatrix3fv(this.addr,!1,v2),Zt(t,n)}}function _f(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;x2.set(n),i.uniformMatrix4fv(this.addr,!1,x2),Zt(t,n)}}function xf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function yf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Mf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Sf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Ef(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function Tf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function wf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(m2.compareFunction=al,r=m2):r=L2,t.setTexture2D(e||r,s)}function Af(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||N2,s)}function Rf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||F2,s)}function Cf(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||U2,s)}function If(i){switch(i){case 5126:return uf;case 35664:return df;case 35665:return ff;case 35666:return pf;case 35674:return mf;case 35675:return gf;case 35676:return _f;case 5124:case 35670:return xf;case 35667:case 35671:return vf;case 35668:case 35672:return yf;case 35669:case 35673:return Mf;case 5125:return Sf;case 36294:return bf;case 36295:return Ef;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return Rf;case 36289:case 36303:case 36311:case 36292:return Cf}}function Pf(i,e){i.uniform1fv(this.addr,e)}function Df(i,e){let t=ki(e,this.size,2);i.uniform2fv(this.addr,t)}function Lf(i,e){let t=ki(e,this.size,3);i.uniform3fv(this.addr,t)}function Uf(i,e){let t=ki(e,this.size,4);i.uniform4fv(this.addr,t)}function Nf(i,e){let t=ki(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ff(i,e){let t=ki(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Of(i,e){let t=ki(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bf(i,e){i.uniform1iv(this.addr,e)}function zf(i,e){i.uniform2iv(this.addr,e)}function Hf(i,e){i.uniform3iv(this.addr,e)}function kf(i,e){i.uniform4iv(this.addr,e)}function Vf(i,e){i.uniform1uiv(this.addr,e)}function Gf(i,e){i.uniform2uiv(this.addr,e)}function Wf(i,e){i.uniform3uiv(this.addr,e)}function Xf(i,e){i.uniform4uiv(this.addr,e)}function qf(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||L2,r[a])}function Yf(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||N2,r[a])}function Zf(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||F2,r[a])}function Jf(i,e,t){let n=this.cache,s=e.length,r=no(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||U2,r[a])}function $f(i){switch(i){case 5126:return Pf;case 35664:return Df;case 35665:return Lf;case 35666:return Uf;case 35674:return Nf;case 35675:return Ff;case 35676:return Of;case 5124:case 35670:return Bf;case 35667:case 35671:return zf;case 35668:case 35672:return Hf;case 35669:case 35673:return kf;case 5125:return Vf;case 36294:return Gf;case 36295:return Wf;case 36296:return Xf;case 35678:case 36198:case 36298:case 36306:case 35682:return qf;case 35679:case 36299:case 36307:return Yf;case 35680:case 36300:case 36308:case 36293:return Zf;case 36289:case 36303:case 36311:case 36292:return Jf}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=If(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$f(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function M2(i,e){i.seq.push(e),i.map[e.id]=e}function Kf(i,e,t){let n=i.name,s=n.length;for(yl.lastIndex=0;;){let r=yl.exec(n),a=yl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){M2(t,l===void 0?new Ml(o,i,e):new Sl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bl(o),M2(t,u)),t=u}}}var Hi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Kf(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function S2(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qf=37297,jf=0;function e5(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var b2=new ot;function t5(i){xt._getMatrix(b2,xt.workingColorSpace,i);let e=`mat3( ${b2.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case os:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function E2(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+e5(i.getShaderSource(e),o)}else return r}function n5(i,e){let t=t5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i5(i,e){let t;switch(e){case Fc:t="Linear";break;case Oc:t="Reinhard";break;case Bc:t="Cineon";break;case Bs:t="ACESFilmic";break;case Hc:t="AgX";break;case kc:t="Neutral";break;case zc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var eo=new N;function s5(){xt.getLuminanceCoefficients(eo);let i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function a5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xs(i){return i!==""}function T2(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w2(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l5=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(l5,h5)}var c5=new Map;function h5(i,e){let t=lt[e];if(t===void 0){let n=c5.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return El(t)}var u5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A2(i){return i.replace(u5,d5)}function d5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R2(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function f5(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Os?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===q0&&(e="SHADOWMAP_TYPE_VSM"),e}function p5(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Kn:case Qn:e="ENVMAP_TYPE_CUBE";break;case zs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m5(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qn:e="ENVMAP_MODE_REFRACTION";break}return e}function g5(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $o:e="ENVMAP_BLENDING_MULTIPLY";break;case Uc:e="ENVMAP_BLENDING_MIX";break;case Nc:e="ENVMAP_BLENDING_ADD";break}return e}function _5(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x5(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=f5(t),l=p5(t),h=m5(t),u=g5(t),p=_5(t),d=r5(t),_=a5(r),v=s.createProgram(),g,f,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xs).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Xs).join(`
`),f.length>0&&(f+=`
`)):(g=[R2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),f=[R2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?lt.tonemapping_pars_fragment:"",t.toneMapping!==mn?i5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,n5("linearToOutputTexel",t.outputColorSpace),s5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),a=El(a),a=T2(a,t),a=w2(a,t),o=El(o),o=T2(o,t),o=w2(o,t),a=A2(a),o=A2(o),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=R+g+a,y=R+f+o,C=S2(s,s.VERTEX_SHADER,w),I=S2(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,I),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(D){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(C)||"",Z=s.getShaderInfoLog(I)||"",J=V.trim(),K=W.trim(),pe=Z.trim(),$=!0,Ee=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,I);else{let Ie=E2(s,C,"vertex"),ze=E2(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+J+`
`+Ie+`
`+ze)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(K===""||pe==="")&&(Ee=!1);Ee&&(D.diagnostics={runnable:$,programLog:J,vertexShader:{log:K,prefix:g},fragmentShader:{log:pe,prefix:f}})}s.deleteShader(C),s.deleteShader(I),F=new Hi(s,v),E=o5(s,v)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let m=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return m===!1&&(m=s.getProgramParameter(v,Qf)),m},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=I,this}var v5=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wl(e),t.set(e,n)),n}},wl=class{constructor(e){this.id=v5++,this.code=e,this.usedTimes=0}};function y5(i,e,t,n,s,r,a){let o=new ds,c=new Tl,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,m,D,V,W){let Z=V.fog,J=W.geometry,K=E.isMeshStandardMaterial?V.environment:null,pe=(E.isMeshStandardMaterial?t:e).get(E.envMap||K),$=pe&&pe.mapping===zs?pe.image.height:null,Ee=_[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Ie=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ze=Ie!==void 0?Ie.length:0,Ke=0;J.morphAttributes.position!==void 0&&(Ke=1),J.morphAttributes.normal!==void 0&&(Ke=2),J.morphAttributes.color!==void 0&&(Ke=3);let at,vt,ct,ee;if(Ee){let _t=Y0[Ee];at=_t.vertexShader,vt=_t.fragmentShader}else at=E.vertexShader,vt=E.fragmentShader,c.update(E),ct=c.getVertexShaderID(E),ee=c.getFragmentShaderID(E);let oe=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),Fe=W.isInstancedMesh===!0,De=W.isBatchedMesh===!0,ht=!!E.map,wt=!!E.matcap,P=!!pe,de=!!E.aoMap,le=!!E.lightMap,ie=!!E.bumpMap,se=!!E.normalMap,me=!!E.displacementMap,fe=!!E.emissiveMap,be=!!E.metalnessMap,it=!!E.roughnessMap,nt=E.anisotropy>0,A=E.clearcoat>0,x=E.dispersion>0,k=E.iridescence>0,Y=E.sheen>0,ue=E.transmission>0,Q=nt&&!!E.anisotropyMap,Be=A&&!!E.clearcoatMap,ve=A&&!!E.clearcoatNormalMap,Ge=A&&!!E.clearcoatRoughnessMap,We=k&&!!E.iridescenceMap,ge=k&&!!E.iridescenceThicknessMap,Re=Y&&!!E.sheenColorMap,Ye=Y&&!!E.sheenRoughnessMap,Xe=!!E.specularMap,Ae=!!E.specularColorMap,rt=!!E.specularIntensityMap,O=ue&&!!E.transmissionMap,ye=ue&&!!E.thicknessMap,Te=!!E.gradientMap,He=!!E.alphaMap,_e=E.alphaTest>0,ce=!!E.alphaHash,Le=!!E.extensions,et=mn;E.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(et=i.toneMapping);let At={shaderID:Ee,shaderType:E.type,shaderName:E.name,vertexShader:at,fragmentShader:vt,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:De,batchingColor:De&&W._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&W.instanceColor!==null,instancingMorph:Fe&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:sn,alphaToCoverage:!!E.alphaToCoverage,map:ht,matcap:wt,envMap:P,envMapMode:P&&pe.mapping,envMapCubeUVHeight:$,aoMap:de,lightMap:le,bumpMap:ie,normalMap:se,displacementMap:p&&me,emissiveMap:fe,normalMapObjectSpace:se&&E.normalMapType===Xc,normalMapTangentSpace:se&&E.normalMapType===rl,metalnessMap:be,roughnessMap:it,anisotropy:nt,anisotropyMap:Q,clearcoat:A,clearcoatMap:Be,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ge,dispersion:x,iridescence:k,iridescenceMap:We,iridescenceThicknessMap:ge,sheen:Y,sheenColorMap:Re,sheenRoughnessMap:Ye,specularMap:Xe,specularColorMap:Ae,specularIntensityMap:rt,transmission:ue,transmissionMap:O,thicknessMap:ye,gradientMap:Te,opaque:E.transparent===!1&&E.blending===Xn&&E.alphaToCoverage===!1,alphaMap:He,alphaTest:_e,alphaHash:ce,combine:E.combine,mapUv:ht&&v(E.map.channel),aoMapUv:de&&v(E.aoMap.channel),lightMapUv:le&&v(E.lightMap.channel),bumpMapUv:ie&&v(E.bumpMap.channel),normalMapUv:se&&v(E.normalMap.channel),displacementMapUv:me&&v(E.displacementMap.channel),emissiveMapUv:fe&&v(E.emissiveMap.channel),metalnessMapUv:be&&v(E.metalnessMap.channel),roughnessMapUv:it&&v(E.roughnessMap.channel),anisotropyMapUv:Q&&v(E.anisotropyMap.channel),clearcoatMapUv:Be&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ve&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&v(E.sheenRoughnessMap.channel),specularMapUv:Xe&&v(E.specularMap.channel),specularColorMapUv:Ae&&v(E.specularColorMap.channel),specularIntensityMapUv:rt&&v(E.specularIntensityMap.channel),transmissionMapUv:O&&v(E.transmissionMap.channel),thicknessMapUv:ye&&v(E.thicknessMap.channel),alphaMapUv:He&&v(E.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(se||nt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!J.attributes.uv&&(ht||He),fog:!!Z,useFog:E.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ne,skinning:W.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ze,morphTextureStride:Ke,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:ht&&E.map.isVideoTexture===!0&&xt.getTransfer(E.map.colorSpace)===Et,decodeVideoTextureEmissive:fe&&E.emissiveMap.isVideoTexture===!0&&xt.getTransfer(E.emissiveMap.colorSpace)===Et,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===l0,flipSided:E.side===p0,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function f(E){let m=[];if(E.shaderID?m.push(E.shaderID):(m.push(E.customVertexShaderID),m.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)m.push(D),m.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(R(m,E),w(m,E),m.push(i.outputColorSpace)),m.push(E.customProgramCacheKey),m.join()}function R(E,m){E.push(m.precision),E.push(m.outputColorSpace),E.push(m.envMapMode),E.push(m.envMapCubeUVHeight),E.push(m.mapUv),E.push(m.alphaMapUv),E.push(m.lightMapUv),E.push(m.aoMapUv),E.push(m.bumpMapUv),E.push(m.normalMapUv),E.push(m.displacementMapUv),E.push(m.emissiveMapUv),E.push(m.metalnessMapUv),E.push(m.roughnessMapUv),E.push(m.anisotropyMapUv),E.push(m.clearcoatMapUv),E.push(m.clearcoatNormalMapUv),E.push(m.clearcoatRoughnessMapUv),E.push(m.iridescenceMapUv),E.push(m.iridescenceThicknessMapUv),E.push(m.sheenColorMapUv),E.push(m.sheenRoughnessMapUv),E.push(m.specularMapUv),E.push(m.specularColorMapUv),E.push(m.specularIntensityMapUv),E.push(m.transmissionMapUv),E.push(m.thicknessMapUv),E.push(m.combine),E.push(m.fogExp2),E.push(m.sizeAttenuation),E.push(m.morphTargetsCount),E.push(m.morphAttributeCount),E.push(m.numDirLights),E.push(m.numPointLights),E.push(m.numSpotLights),E.push(m.numSpotLightMaps),E.push(m.numHemiLights),E.push(m.numRectAreaLights),E.push(m.numDirLightShadows),E.push(m.numPointLightShadows),E.push(m.numSpotLightShadows),E.push(m.numSpotLightShadowsWithMaps),E.push(m.numLightProbes),E.push(m.shadowMapType),E.push(m.toneMapping),E.push(m.numClippingPlanes),E.push(m.numClipIntersection),E.push(m.depthPacking)}function w(E,m){o.disableAll(),m.supportsVertexTextures&&o.enable(0),m.instancing&&o.enable(1),m.instancingColor&&o.enable(2),m.instancingMorph&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),m.dispersion&&o.enable(20),m.batchingColor&&o.enable(21),m.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reversedDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){let m=_[E.type],D;if(m){let V=Y0[m];D=n2.clone(V.uniforms)}else D=E.uniforms;return D}function C(E,m){let D;for(let V=0,W=h.length;V<W;V++){let Z=h[V];if(Z.cacheKey===m){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new x5(i,m,E,r),h.push(D)),D}function I(E){if(--E.usedTimes===0){let m=h.indexOf(E);h[m]=h[h.length-1],h.pop(),E.destroy()}}function L(E){c.remove(E)}function F(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:C,releaseProgram:I,releaseShaderCache:L,programs:h,dispose:F}}function M5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function C2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function I2(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,d,_,v,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:_,renderOrder:u.renderOrder,z:v,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=v,f.group=g),e++,f}function o(u,p,d,_,v,g){let f=a(u,p,d,_,v,g);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function c(u,p,d,_,v,g){let f=a(u,p,d,_,v,g);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,p){t.length>1&&t.sort(u||S5),n.length>1&&n.sort(p||C2),s.length>1&&s.sort(p||C2)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function b5(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new I2,i.set(n,[a])):s>=r.length?(a=new I2,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function T5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var w5=0;function A5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R5(i){let e=new E5,t=T5(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Tt,a=new Tt;function o(l){let h=0,u=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,_=0,v=0,g=0,f=0,R=0,w=0,y=0,C=0,I=0,L=0;l.sort(A5);for(let E=0,m=l.length;E<m;E++){let D=l[E],V=D.color,W=D.intensity,Z=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=V.r*W,u+=V.g*W,p+=V.b*W;else if(D.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(D.sh.coefficients[K],W);L++}else if(D.isDirectionalLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let pe=D.shadow,$=t.get(D);$.shadowIntensity=pe.intensity,$.shadowBias=pe.bias,$.shadowNormalBias=pe.normalBias,$.shadowRadius=pe.radius,$.shadowMapSize=pe.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=D.shadow.matrix,R++}n.directional[d]=K,d++}else if(D.isSpotLight){let K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(V).multiplyScalar(W),K.distance=Z,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,n.spot[v]=K;let pe=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,pe.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=pe.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=pe.intensity,$.shadowBias=pe.bias,$.shadowNormalBias=pe.normalBias,$.shadowRadius=pe.radius,$.shadowMapSize=pe.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=J,y++}v++}else if(D.isRectAreaLight){let K=e.get(D);K.color.copy(V).multiplyScalar(W),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=K,g++}else if(D.isPointLight){let K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){let pe=D.shadow,$=t.get(D);$.shadowIntensity=pe.intensity,$.shadowBias=pe.bias,$.shadowNormalBias=pe.normalBias,$.shadowRadius=pe.radius,$.shadowMapSize=pe.mapSize,$.shadowCameraNear=pe.camera.near,$.shadowCameraFar=pe.camera.far,n.pointShadow[_]=$,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=D.shadow.matrix,w++}n.point[_]=K,_++}else if(D.isHemisphereLight){let K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(W),K.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[f]=K,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==d||F.pointLength!==_||F.spotLength!==v||F.rectAreaLength!==g||F.hemiLength!==f||F.numDirectionalShadows!==R||F.numPointShadows!==w||F.numSpotShadows!==y||F.numSpotMaps!==C||F.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=L,F.directionalLength=d,F.pointLength=_,F.spotLength=v,F.rectAreaLength=g,F.hemiLength=f,F.numDirectionalShadows=R,F.numPointShadows=w,F.numSpotShadows=y,F.numSpotMaps=C,F.numLightProbes=L,n.version=w5++)}function c(l,h){let u=0,p=0,d=0,_=0,v=0,g=h.matrixWorldInverse;for(let f=0,R=l.length;f<R;f++){let w=l[f];if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(w.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function P2(i){let e=new R5(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function C5(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new P2(i),e.set(s,[o])):r>=a.length?(o=new P2(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var I5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P5=`uniform sampler2D shadow_pass;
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
}`;function D5(i,e,t){let n=new Ii,s=new Me,r=new Me,a=new zt,o=new Jr({depthPacking:Wc}),c=new $r,l={},h=t.maxTextureSize,u={[nn]:p0,[p0]:nn,[l0]:l0},p=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:I5,fragmentShader:P5}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let _=new i0;_.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let f=this.type;this.render=function(I,L,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let E=i.getRenderTarget(),m=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(fn),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let W=f!==q0&&this.type===q0,Z=f===q0&&this.type!==q0;for(let J=0,K=I.length;J<K;J++){let pe=I[J],$=pe.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let Ee=$.getFrameExtents();if(s.multiply(Ee),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ee.x),s.x=r.x*Ee.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ee.y),s.y=r.y*Ee.y,$.mapSize.y=r.y)),$.map===null||W===!0||Z===!0){let ze=this.type!==q0?{minFilter:n0,magFilter:n0}:{};$.map!==null&&$.map.dispose(),$.map=new f0(s.x,s.y,ze),$.map.texture.name=pe.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let Ie=$.getViewportCount();for(let ze=0;ze<Ie;ze++){let Ke=$.getViewport(ze);a.set(r.x*Ke.x,r.y*Ke.y,r.x*Ke.z,r.y*Ke.w),V.viewport(a),$.updateMatrices(pe,ze),n=$.getFrustum(),y(L,F,$.camera,pe,this.type)}$.isPointLightShadow!==!0&&this.type===q0&&R($,F),$.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(E,m,D)};function R(I,L){let F=e.update(v);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new f0(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(L,null,F,p,v,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(L,null,F,d,v,null)}function w(I,L,F,E){let m=null,D=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)m=D;else if(m=F.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let V=m.uuid,W=L.uuid,Z=l[V];Z===void 0&&(Z={},l[V]=Z);let J=Z[W];J===void 0&&(J=m.clone(),Z[W]=J,L.addEventListener("dispose",C)),m=J}if(m.visible=L.visible,m.wireframe=L.wireframe,E===q0?m.side=L.shadowSide!==null?L.shadowSide:L.side:m.side=L.shadowSide!==null?L.shadowSide:u[L.side],m.alphaMap=L.alphaMap,m.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,m.map=L.map,m.clipShadows=L.clipShadows,m.clippingPlanes=L.clippingPlanes,m.clipIntersection=L.clipIntersection,m.displacementMap=L.displacementMap,m.displacementScale=L.displacementScale,m.displacementBias=L.displacementBias,m.wireframeLinewidth=L.wireframeLinewidth,m.linewidth=L.linewidth,F.isPointLight===!0&&m.isMeshDistanceMaterial===!0){let V=i.properties.get(m);V.light=F}return m}function y(I,L,F,E,m){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&m===q0)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);let W=e.update(I),Z=I.material;if(Array.isArray(Z)){let J=W.groups;for(let K=0,pe=J.length;K<pe;K++){let $=J[K],Ee=Z[$.materialIndex];if(Ee&&Ee.visible){let Ie=w(I,Ee,E,m);I.onBeforeShadow(i,I,L,F,W,Ie,$),i.renderBufferDirect(F,null,W,Ie,I,$),I.onAfterShadow(i,I,L,F,W,Ie,$)}}}else if(Z.visible){let J=w(I,Z,E,m);I.onBeforeShadow(i,I,L,F,W,J,null),i.renderBufferDirect(F,null,W,J,I,null),I.onAfterShadow(i,I,L,F,W,J,null)}}let V=I.children;for(let W=0,Z=V.length;W<Z;W++)y(V[W],L,F,E,m)}function C(I){I.target.removeEventListener("dispose",C);for(let F in l){let E=l[F],m=I.target.uuid;m in E&&(E[m].dispose(),delete E[m])}}}var L5={[oa]:la,[ca]:da,[ha]:fa,[qn]:ua,[la]:oa,[da]:ca,[fa]:ha,[ua]:qn};function U5(i,e){function t(){let O=!1,ye=new zt,Te=null,He=new zt(0,0,0,0);return{setMask:function(_e){Te!==_e&&!O&&(i.colorMask(_e,_e,_e,_e),Te=_e)},setLocked:function(_e){O=_e},setClear:function(_e,ce,Le,et,At){At===!0&&(_e*=et,ce*=et,Le*=et),ye.set(_e,ce,Le,et),He.equals(ye)===!1&&(i.clearColor(_e,ce,Le,et),He.copy(ye))},reset:function(){O=!1,Te=null,He.set(-1,0,0,0)}}}function n(){let O=!1,ye=!1,Te=null,He=null,_e=null;return{setReversed:function(ce){if(ye!==ce){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ye=ce;let et=_e;_e=null,this.setClear(et)}},getReversed:function(){return ye},setTest:function(ce){ce?oe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ce){Te!==ce&&!O&&(i.depthMask(ce),Te=ce)},setFunc:function(ce){if(ye&&(ce=L5[ce]),He!==ce){switch(ce){case oa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case qn:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}He=ce}},setLocked:function(ce){O=ce},setClear:function(ce){_e!==ce&&(ye&&(ce=1-ce),i.clearDepth(ce),_e=ce)},reset:function(){O=!1,Te=null,He=null,_e=null,ye=!1}}}function s(){let O=!1,ye=null,Te=null,He=null,_e=null,ce=null,Le=null,et=null,At=null;return{setTest:function(_t){O||(_t?oe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(_t){ye!==_t&&!O&&(i.stencilMask(_t),ye=_t)},setFunc:function(_t,w0,g0){(Te!==_t||He!==w0||_e!==g0)&&(i.stencilFunc(_t,w0,g0),Te=_t,He=w0,_e=g0)},setOp:function(_t,w0,g0){(ce!==_t||Le!==w0||et!==g0)&&(i.stencilOp(_t,w0,g0),ce=_t,Le=w0,et=g0)},setLocked:function(_t){O=_t},setClear:function(_t){At!==_t&&(i.clearStencil(_t),At=_t)},reset:function(){O=!1,ye=null,Te=null,He=null,_e=null,ce=null,Le=null,et=null,At=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,d=[],_=null,v=!1,g=null,f=null,R=null,w=null,y=null,C=null,I=null,L=new je(0,0,0),F=0,E=!1,m=null,D=null,V=null,W=null,Z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,pe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec($)[1]),K=pe>=1):$.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=pe>=2);let Ee=null,Ie={},ze=i.getParameter(i.SCISSOR_BOX),Ke=i.getParameter(i.VIEWPORT),at=new zt().fromArray(ze),vt=new zt().fromArray(Ke);function ct(O,ye,Te,He){let _e=new Uint8Array(4),ce=i.createTexture();i.bindTexture(O,ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Te;Le++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,He,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ye+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ce}let ee={};ee[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(qn),ie(!1),se(Yo),oe(i.CULL_FACE),de(fn);function oe(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ne(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Fe(O,ye){return u[O]!==ye?(i.bindFramebuffer(O,ye),u[O]=ye,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function De(O,ye){let Te=d,He=!1;if(O){Te=p.get(ye),Te===void 0&&(Te=[],p.set(ye,Te));let _e=O.textures;if(Te.length!==_e.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Le=_e.length;ce<Le;ce++)Te[ce]=i.COLOR_ATTACHMENT0+ce;Te.length=_e.length,He=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,He=!0);He&&i.drawBuffers(Te)}function ht(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let wt={[wn]:i.FUNC_ADD,[_c]:i.FUNC_SUBTRACT,[xc]:i.FUNC_REVERSE_SUBTRACT};wt[vc]=i.MIN,wt[yc]=i.MAX;let P={[Mc]:i.ZERO,[Sc]:i.ONE,[bc]:i.SRC_COLOR,[wr]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ac]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[Ec]:i.ONE_MINUS_SRC_COLOR,[Ar]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[Pc]:i.ONE_MINUS_CONSTANT_COLOR,[Dc]:i.CONSTANT_ALPHA,[Lc]:i.ONE_MINUS_CONSTANT_ALPHA};function de(O,ye,Te,He,_e,ce,Le,et,At,_t){if(O===fn){v===!0&&(Ne(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),O!==gc){if(O!==g||_t!==E){if((f!==wn||y!==wn)&&(i.blendEquation(i.FUNC_ADD),f=wn,y=wn),_t)switch(O){case Xn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFunc(i.ONE,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}R=null,w=null,C=null,I=null,L.set(0,0,0),F=0,g=O,E=_t}return}_e=_e||ye,ce=ce||Te,Le=Le||He,(ye!==f||_e!==y)&&(i.blendEquationSeparate(wt[ye],wt[_e]),f=ye,y=_e),(Te!==R||He!==w||ce!==C||Le!==I)&&(i.blendFuncSeparate(P[Te],P[He],P[ce],P[Le]),R=Te,w=He,C=ce,I=Le),(et.equals(L)===!1||At!==F)&&(i.blendColor(et.r,et.g,et.b,At),L.copy(et),F=At),g=O,E=!1}function le(O,ye){O.side===l0?Ne(i.CULL_FACE):oe(i.CULL_FACE);let Te=O.side===p0;ye&&(Te=!Te),ie(Te),O.blending===Xn&&O.transparent===!1?de(fn):de(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let He=O.stencilWrite;o.setTest(He),He&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){m!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),m=O)}function se(O){O!==fc?(oe(i.CULL_FACE),O!==D&&(O===Yo?i.cullFace(i.BACK):O===pc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),D=O}function me(O){O!==V&&(K&&i.lineWidth(O),V=O)}function fe(O,ye,Te){O?(oe(i.POLYGON_OFFSET_FILL),(W!==ye||Z!==Te)&&(i.polygonOffset(ye,Te),W=ye,Z=Te)):Ne(i.POLYGON_OFFSET_FILL)}function be(O){O?oe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function it(O){O===void 0&&(O=i.TEXTURE0+J-1),Ee!==O&&(i.activeTexture(O),Ee=O)}function nt(O,ye,Te){Te===void 0&&(Ee===null?Te=i.TEXTURE0+J-1:Te=Ee);let He=Ie[Te];He===void 0&&(He={type:void 0,texture:void 0},Ie[Te]=He),(He.type!==O||He.texture!==ye)&&(Ee!==Te&&(i.activeTexture(Te),Ee=Te),i.bindTexture(O,ye||ee[O]),He.type=O,He.texture=ye)}function A(){let O=Ie[Ee];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(O){at.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),at.copy(O))}function Ye(O){vt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),vt.copy(O))}function Xe(O,ye){let Te=l.get(ye);Te===void 0&&(Te=new WeakMap,l.set(ye,Te));let He=Te.get(O);He===void 0&&(He=i.getUniformBlockIndex(ye,O.name),Te.set(O,He))}function Ae(O,ye){let He=l.get(ye).get(O);c.get(ye)!==He&&(i.uniformBlockBinding(ye,He,O.__bindingPointIndex),c.set(ye,He))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Ee=null,Ie={},u={},p=new WeakMap,d=[],_=null,v=!1,g=null,f=null,R=null,w=null,y=null,C=null,I=null,L=new je(0,0,0),F=0,E=!1,m=null,D=null,V=null,W=null,Z=null,at.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ne,bindFramebuffer:Fe,drawBuffers:De,useProgram:ht,setBlending:de,setMaterial:le,setFlipSided:ie,setCullFace:se,setLineWidth:me,setPolygonOffset:fe,setScissorTest:be,activeTexture:it,bindTexture:nt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:We,texImage3D:ge,updateUBOMapping:Xe,uniformBlockBinding:Ae,texStorage2D:ve,texStorage3D:Ge,texSubImage2D:Y,texSubImage3D:ue,compressedTexSubImage2D:Q,compressedTexSubImage3D:Be,scissor:Re,viewport:Ye,reset:rt}}function N5(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return d?new OffscreenCanvas(A,x):cs("canvas")}function v(A,x,k){let Y=1,ue=nt(A);if((ue.width>k||ue.height>k)&&(Y=k/Math.max(ue.width,ue.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(Y*ue.width),Be=Math.floor(Y*ue.height);u===void 0&&(u=_(Q,Be));let ve=x?_(Q,Be):u;return ve.width=Q,ve.height=Be,ve.getContext("2d").drawImage(A,0,0,Q,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Q+"x"+Be+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),A;return A}function g(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,x,k,Y,ue=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=x;if(x===i.RED&&(k===i.FLOAT&&(Q=i.R32F),k===i.HALF_FLOAT&&(Q=i.R16F),k===i.UNSIGNED_BYTE&&(Q=i.R8)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.R8UI),k===i.UNSIGNED_SHORT&&(Q=i.R16UI),k===i.UNSIGNED_INT&&(Q=i.R32UI),k===i.BYTE&&(Q=i.R8I),k===i.SHORT&&(Q=i.R16I),k===i.INT&&(Q=i.R32I)),x===i.RG&&(k===i.FLOAT&&(Q=i.RG32F),k===i.HALF_FLOAT&&(Q=i.RG16F),k===i.UNSIGNED_BYTE&&(Q=i.RG8)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RG8UI),k===i.UNSIGNED_SHORT&&(Q=i.RG16UI),k===i.UNSIGNED_INT&&(Q=i.RG32UI),k===i.BYTE&&(Q=i.RG8I),k===i.SHORT&&(Q=i.RG16I),k===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),k===i.UNSIGNED_INT&&(Q=i.RGB32UI),k===i.BYTE&&(Q=i.RGB8I),k===i.SHORT&&(Q=i.RGB16I),k===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),k===i.UNSIGNED_INT&&(Q=i.RGBA32UI),k===i.BYTE&&(Q=i.RGBA8I),k===i.SHORT&&(Q=i.RGBA16I),k===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){let Be=ue?os:xt.getTransfer(Y);k===i.FLOAT&&(Q=i.RGBA32F),k===i.HALF_FLOAT&&(Q=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Q=Be===Et?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(A,x){let k;return A?x===null||x===Un||x===Ni?k=i.DEPTH24_STENCIL8:x===F0?k=i.DEPTH32F_STENCIL8:x===Ui&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Un||x===Ni?k=i.DEPTH_COMPONENT24:x===F0?k=i.DEPTH_COMPONENT32F:x===Ui&&(k=i.DEPTH_COMPONENT16),k}function C(A,x){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==n0&&A.minFilter!==U0?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function I(A){let x=A.target;x.removeEventListener("dispose",I),F(x),x.isVideoTexture&&h.delete(x)}function L(A){let x=A.target;x.removeEventListener("dispose",L),m(x)}function F(A){let x=n.get(A);if(x.__webglInit===void 0)return;let k=A.source,Y=p.get(k);if(Y){let ue=Y[x.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&E(A),Object.keys(Y).length===0&&p.delete(k)}n.remove(A)}function E(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let k=A.source,Y=p.get(k);delete Y[x.__cacheKey],a.memory.textures--}function m(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let ue=0;ue<x.__webglFramebuffer[Y].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[Y][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=A.textures;for(let Y=0,ue=k.length;Y<ue;Y++){let Q=n.get(k[Y]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(k[Y])}n.remove(A)}let D=0;function V(){D=0}function W(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function Z(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function J(A,x){let k=n.get(A);if(A.isVideoTexture&&be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(k,A,x);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function K(A,x){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ee(k,A,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function pe(A,x){let k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){ee(k,A,x);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function $(A,x){let k=n.get(A);if(A.version>0&&k.__version!==A.version){oe(k,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let Ee={[Rr]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},Ie={[n0]:i.NEAREST,[Vc]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[U0]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},ze={[qc]:i.NEVER,[Qc]:i.ALWAYS,[Yc]:i.LESS,[al]:i.LEQUAL,[Zc]:i.EQUAL,[Kc]:i.GEQUAL,[Jc]:i.GREATER,[$c]:i.NOTEQUAL};function Ke(A,x){if(x.type===F0&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===U0||x.magFilter===ga||x.magFilter===Hs||x.magFilter===Ln||x.minFilter===U0||x.minFilter===ga||x.minFilter===Hs||x.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ee[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ee[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ee[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ie[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ie[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ze[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===n0||x.minFilter!==Hs&&x.minFilter!==Ln||x.type===F0&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function at(A,x){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",I));let Y=x.source,ue=p.get(Y);ue===void 0&&(ue={},p.set(Y,ue));let Q=Z(x);if(Q!==A.__cacheKey){ue[Q]===void 0&&(ue[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ue[Q].usedTimes++;let Be=ue[A.__cacheKey];Be!==void 0&&(ue[A.__cacheKey].usedTimes--,Be.usedTimes===0&&E(x)),A.__cacheKey=Q,A.__webglTexture=ue[Q].texture}return k}function vt(A,x,k){return Math.floor(Math.floor(A/k)/x)}function ct(A,x,k,Y){let Q=A.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,Y,x.data);else{Q.sort((ge,Re)=>ge.start-Re.start);let Be=0;for(let ge=1;ge<Q.length;ge++){let Re=Q[Be],Ye=Q[ge],Xe=Re.start+Re.count,Ae=vt(Ye.start,x.width,4),rt=vt(Re.start,x.width,4);Ye.start<=Xe+1&&Ae===rt&&vt(Ye.start+Ye.count-1,x.width,4)===Ae?Re.count=Math.max(Re.count,Ye.start+Ye.count-Re.start):(++Be,Q[Be]=Ye)}Q.length=Be+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),We=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ge=0,Re=Q.length;ge<Re;ge++){let Ye=Q[ge],Xe=Math.floor(Ye.start/4),Ae=Math.ceil(Ye.count/4),rt=Xe%x.width,O=Math.floor(Xe/x.width),ye=Ae,Te=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,rt,O,ye,Te,k,Y,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,We)}}function ee(A,x,k){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let ue=at(A,x),Q=x.source;t.bindTexture(Y,A.__webglTexture,i.TEXTURE0+k);let Be=n.get(Q);if(Q.version!==Be.__version||ue===!0){t.activeTexture(i.TEXTURE0+k);let ve=xt.getPrimaries(xt.workingColorSpace),Ge=x.colorSpace===_n?null:xt.getPrimaries(x.colorSpace),We=x.colorSpace===_n||ve===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ge=v(x.image,!1,s.maxTextureSize);ge=it(x,ge);let Re=r.convert(x.format,x.colorSpace),Ye=r.convert(x.type),Xe=w(x.internalFormat,Re,Ye,x.colorSpace,x.isVideoTexture);Ke(Y,x);let Ae,rt=x.mipmaps,O=x.isVideoTexture!==!0,ye=Be.__version===void 0||ue===!0,Te=Q.dataReady,He=C(x,ge);if(x.isDepthTexture)Xe=y(x.format===Fi,x.type),ye&&(O?t.texStorage2D(i.TEXTURE_2D,1,Xe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Xe,ge.width,ge.height,0,Re,Ye,null));else if(x.isDataTexture)if(rt.length>0){O&&ye&&t.texStorage2D(i.TEXTURE_2D,He,Xe,rt[0].width,rt[0].height);for(let _e=0,ce=rt.length;_e<ce;_e++)Ae=rt[_e],O?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Re,Ye,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,Xe,Ae.width,Ae.height,0,Re,Ye,Ae.data);x.generateMipmaps=!1}else O?(ye&&t.texStorage2D(i.TEXTURE_2D,He,Xe,ge.width,ge.height),Te&&ct(x,ge,Re,Ye)):t.texImage2D(i.TEXTURE_2D,0,Xe,ge.width,ge.height,0,Re,Ye,ge.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){O&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Xe,rt[0].width,rt[0].height,ge.depth);for(let _e=0,ce=rt.length;_e<ce;_e++)if(Ae=rt[_e],x.format!==T0)if(Re!==null)if(O){if(Te)if(x.layerUpdates.size>0){let Le=pl(Ae.width,Ae.height,x.format,x.type);for(let et of x.layerUpdates){let At=Ae.data.subarray(et*Le/Ae.data.BYTES_PER_ELEMENT,(et+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,et,Ae.width,Ae.height,1,Re,At)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ge.depth,Re,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Xe,Ae.width,Ae.height,ge.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Ae.width,Ae.height,ge.depth,Re,Ye,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Xe,Ae.width,Ae.height,ge.depth,0,Re,Ye,Ae.data)}else{O&&ye&&t.texStorage2D(i.TEXTURE_2D,He,Xe,rt[0].width,rt[0].height);for(let _e=0,ce=rt.length;_e<ce;_e++)Ae=rt[_e],x.format!==T0?Re!==null?O?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Re,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Xe,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ae.width,Ae.height,Re,Ye,Ae.data):t.texImage2D(i.TEXTURE_2D,_e,Xe,Ae.width,Ae.height,0,Re,Ye,Ae.data)}else if(x.isDataArrayTexture)if(O){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,Xe,ge.width,ge.height,ge.depth),Te)if(x.layerUpdates.size>0){let _e=pl(ge.width,ge.height,x.format,x.type);for(let ce of x.layerUpdates){let Le=ge.data.subarray(ce*_e/ge.data.BYTES_PER_ELEMENT,(ce+1)*_e/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,ge.width,ge.height,1,Re,Ye,Le)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,Ye,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,ge.width,ge.height,ge.depth,0,Re,Ye,ge.data);else if(x.isData3DTexture)O?(ye&&t.texStorage3D(i.TEXTURE_3D,He,Xe,ge.width,ge.height,ge.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,Ye,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,ge.width,ge.height,ge.depth,0,Re,Ye,ge.data);else if(x.isFramebufferTexture){if(ye)if(O)t.texStorage2D(i.TEXTURE_2D,He,Xe,ge.width,ge.height);else{let _e=ge.width,ce=ge.height;for(let Le=0;Le<He;Le++)t.texImage2D(i.TEXTURE_2D,Le,Xe,_e,ce,0,Re,Ye,null),_e>>=1,ce>>=1}}else if(rt.length>0){if(O&&ye){let _e=nt(rt[0]);t.texStorage2D(i.TEXTURE_2D,He,Xe,_e.width,_e.height)}for(let _e=0,ce=rt.length;_e<ce;_e++)Ae=rt[_e],O?Te&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re,Ye,Ae):t.texImage2D(i.TEXTURE_2D,_e,Xe,Re,Ye,Ae);x.generateMipmaps=!1}else if(O){if(ye){let _e=nt(ge);t.texStorage2D(i.TEXTURE_2D,He,Xe,_e.width,_e.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ye,ge)}else t.texImage2D(i.TEXTURE_2D,0,Xe,Re,Ye,ge);g(x)&&f(Y),Be.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function oe(A,x,k){if(x.image.length!==6)return;let Y=at(A,x),ue=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let Q=n.get(ue);if(ue.version!==Q.__version||Y===!0){t.activeTexture(i.TEXTURE0+k);let Be=xt.getPrimaries(xt.workingColorSpace),ve=x.colorSpace===_n?null:xt.getPrimaries(x.colorSpace),Ge=x.colorSpace===_n||Be===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let We=x.isCompressedTexture||x.image[0].isCompressedTexture,ge=x.image[0]&&x.image[0].isDataTexture,Re=[];for(let ce=0;ce<6;ce++)!We&&!ge?Re[ce]=v(x.image[ce],!0,s.maxCubemapSize):Re[ce]=ge?x.image[ce].image:x.image[ce],Re[ce]=it(x,Re[ce]);let Ye=Re[0],Xe=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),rt=w(x.internalFormat,Xe,Ae,x.colorSpace),O=x.isVideoTexture!==!0,ye=Q.__version===void 0||Y===!0,Te=ue.dataReady,He=C(x,Ye);Ke(i.TEXTURE_CUBE_MAP,x);let _e;if(We){O&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,rt,Ye.width,Ye.height);for(let ce=0;ce<6;ce++){_e=Re[ce].mipmaps;for(let Le=0;Le<_e.length;Le++){let et=_e[Le];x.format!==T0?Xe!==null?O?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,et.width,et.height,Xe,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,rt,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,0,0,et.width,et.height,Xe,Ae,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le,rt,et.width,et.height,0,Xe,Ae,et.data)}}}else{if(_e=x.mipmaps,O&&ye){_e.length>0&&He++;let ce=nt(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,rt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(ge){O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Re[ce].width,Re[ce].height,Xe,Ae,Re[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,rt,Re[ce].width,Re[ce].height,0,Xe,Ae,Re[ce].data);for(let Le=0;Le<_e.length;Le++){let At=_e[Le].image[ce].image;O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,At.width,At.height,Xe,Ae,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,rt,At.width,At.height,0,Xe,Ae,At.data)}}else{O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Xe,Ae,Re[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,rt,Xe,Ae,Re[ce]);for(let Le=0;Le<_e.length;Le++){let et=_e[Le];O?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,0,0,Xe,Ae,et.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Le+1,rt,Xe,Ae,et.image[ce])}}}g(x)&&f(i.TEXTURE_CUBE_MAP),Q.__version=ue.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ne(A,x,k,Y,ue,Q){let Be=r.convert(k.format,k.colorSpace),ve=r.convert(k.type),Ge=w(k.internalFormat,Be,ve,k.colorSpace),We=n.get(x),ge=n.get(k);if(ge.__renderTarget=x,!We.__hasExternalTextures){let Re=Math.max(1,x.width>>Q),Ye=Math.max(1,x.height>>Q);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Q,Ge,Re,Ye,x.depth,0,Be,ve,null):t.texImage2D(ue,Q,Ge,Re,Ye,0,Be,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ue,ge.__webglTexture,0,me(x)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ue,ge.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(A,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let Y=x.depthTexture,ue=Y&&Y.isDepthTexture?Y.type:null,Q=y(x.stencilBuffer,ue),Be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=me(x);fe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Q,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,A)}else{let Y=x.textures;for(let ue=0;ue<Y.length;ue++){let Q=Y[ue],Be=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),Ge=w(Q.internalFormat,Be,ve,Q.colorSpace),We=me(x);k&&fe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,Ge,x.width,x.height):fe(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,Ge,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let ue=Y.__webglTexture,Q=me(x);if(x.depthTexture.format===Ti)fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(x.depthTexture.format===Fi)fe(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ht(A){let x=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let ue=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",ue)};Y.addEventListener("dispose",ue),x.__depthDisposeCallback=ue}x.__boundDepthTexture=Y}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?De(x.__webglFramebuffer[0],A):De(x.__webglFramebuffer,A)}else if(k){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Fe(x.__webglDepthbuffer[Y],A,!1);else{let ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Q)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Fe(x.__webglDepthbuffer,A,!1);else{let ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(A,x,k){let Y=n.get(A);x!==void 0&&Ne(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ht(A)}function P(A){let x=A.texture,k=n.get(A),Y=n.get(x);A.addEventListener("dispose",L);let ue=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Be=ue.length>1;if(Be||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),Q){k.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[ve]=[];for(let Ge=0;Ge<x.mipmaps.length;Ge++)k.__webglFramebuffer[ve][Ge]=i.createFramebuffer()}else k.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let ve=0;ve<x.mipmaps.length;ve++)k.__webglFramebuffer[ve]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ve=0,Ge=ue.length;ve<Ge;ve++){let We=n.get(ue[ve]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&fe(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let Ge=ue[ve];k.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ve]);let We=r.convert(Ge.format,Ge.colorSpace),ge=r.convert(Ge.type),Re=w(Ge.internalFormat,We,ge,Ge.colorSpace,A.isXRRenderTarget===!0),Ye=me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,k.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,x);for(let ve=0;ve<6;ve++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ge=0;Ge<x.mipmaps.length;Ge++)Ne(k.__webglFramebuffer[ve][Ge],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ge);else Ne(k.__webglFramebuffer[ve],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ve=0,Ge=ue.length;ve<Ge;ve++){let We=ue[ve],ge=n.get(We),Re=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ge.__webglTexture),Ke(Re,We),Ne(k.__webglFramebuffer,A,We,i.COLOR_ATTACHMENT0+ve,Re,0),g(We)&&f(Re)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Y.__webglTexture),Ke(ve,x),x.mipmaps&&x.mipmaps.length>0)for(let Ge=0;Ge<x.mipmaps.length;Ge++)Ne(k.__webglFramebuffer[Ge],A,x,i.COLOR_ATTACHMENT0,ve,Ge);else Ne(k.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,ve,0);g(x)&&f(ve),t.unbindTexture()}A.depthBuffer&&ht(A)}function de(A){let x=A.textures;for(let k=0,Y=x.length;k<Y;k++){let ue=x[k];if(g(ue)){let Q=R(A),Be=n.get(ue).__webglTexture;t.bindTexture(Q,Be),f(Q),t.unbindTexture()}}}let le=[],ie=[];function se(A){if(A.samples>0){if(fe(A)===!1){let x=A.textures,k=A.width,Y=A.height,ue=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(A),ve=x.length>1;if(ve)for(let We=0;We<x.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let Ge=A.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let We=0;We<x.length;We++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[We]);let ge=n.get(x[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,ue,i.NEAREST),c===!0&&(le.length=0,ie.length=0,le.push(i.COLOR_ATTACHMENT0+We),A.depthBuffer&&A.resolveDepthBuffer===!1&&(le.push(Q),ie.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let We=0;We<x.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,Be.__webglColorRenderbuffer[We]);let ge=n.get(x[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function me(A){return Math.min(s.maxSamples,A.samples)}function fe(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function be(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function it(A,x){let k=A.colorSpace,Y=A.format,ue=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==sn&&k!==_n&&(xt.getTransfer(k)===Et?(Y!==T0||ue!==S0)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=V,this.setTexture2D=J,this.setTexture2DArray=K,this.setTexture3D=pe,this.setTextureCube=$,this.rebindTextures=wt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=fe}function F5(i,e){function t(n,s=_n){let r,a=xt.getTransfer(s);if(n===S0)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===el)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qo)return i.BYTE;if(n===jo)return i.SHORT;if(n===Ui)return i.UNSIGNED_SHORT;if(n===_a)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===F0)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===nl)return i.ALPHA;if(n===il)return i.RGB;if(n===T0)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===ya)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===sl)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===ks||n===Vs||n===Gs||n===Ws)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ta||n===wa||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Ia)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ca)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ia)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Da||n===La||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===za||n===Ha||n===ka||n===Va||n===Ga||n===Wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===qa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===Ja||n===$a||n===Ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var O5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B5=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ss(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:O5,fragmentShader:B5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new y0(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends rn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,d=null,_=null,v=typeof XRWebGLBinding<"u",g=new Al,f={},R=t.getContextAttributes(),w=null,y=null,C=[],I=[],L=new Me,F=null,E=new t0;E.viewport=new zt;let m=new t0;m.viewport=new zt;let D=[E,m],V=new aa,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let oe=C[ee];return oe===void 0&&(oe=new Ci,C[ee]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ee){let oe=C[ee];return oe===void 0&&(oe=new Ci,C[ee]=oe),oe.getGripSpace()},this.getHand=function(ee){let oe=C[ee];return oe===void 0&&(oe=new Ci,C[ee]=oe),oe.getHandSpace()};function J(ee){let oe=I.indexOf(ee.inputSource);if(oe===-1)return;let Ne=C[oe];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,l||a),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",pe);for(let ee=0;ee<C.length;ee++){let oe=I[ee];oe!==null&&(I[ee]=null,C[ee].disconnect(oe))}W=null,Z=null,g.reset();for(let ee in f)delete f[ee];e.setRenderTarget(w),d=null,p=null,u=null,s=null,y=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",pe),R.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Fe=null,De=null;R.depth&&(De=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=R.stencil?Fi:Ti,Fe=R.stencil?Ni:Un);let ht={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(ht),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new f0(p.textureWidth,p.textureHeight,{format:T0,type:S0,depthTexture:new Ms(p.textureWidth,p.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Ne={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new f0(d.framebufferWidth,d.framebufferHeight,{format:T0,type:S0,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pe(ee){for(let oe=0;oe<ee.removed.length;oe++){let Ne=ee.removed[oe],Fe=I.indexOf(Ne);Fe>=0&&(I[Fe]=null,C[Fe].disconnect(Ne))}for(let oe=0;oe<ee.added.length;oe++){let Ne=ee.added[oe],Fe=I.indexOf(Ne);if(Fe===-1){for(let ht=0;ht<C.length;ht++)if(ht>=I.length){I.push(Ne),Fe=ht;break}else if(I[ht]===null){I[ht]=Ne,Fe=ht;break}if(Fe===-1)break}let De=C[Fe];De&&De.connect(Ne)}}let $=new N,Ee=new N;function Ie(ee,oe,Ne){$.setFromMatrixPosition(oe.matrixWorld),Ee.setFromMatrixPosition(Ne.matrixWorld);let Fe=$.distanceTo(Ee),De=oe.projectionMatrix.elements,ht=Ne.projectionMatrix.elements,wt=De[14]/(De[10]-1),P=De[14]/(De[10]+1),de=(De[9]+1)/De[5],le=(De[9]-1)/De[5],ie=(De[8]-1)/De[0],se=(ht[8]+1)/ht[0],me=wt*ie,fe=wt*se,be=Fe/(-ie+se),it=be*-ie;if(oe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(it),ee.translateZ(be),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),De[10]===-1)ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let nt=wt+be,A=P+be,x=me-it,k=fe+(Fe-it),Y=de*P/A*nt,ue=le*P/A*nt;ee.projectionMatrix.makePerspective(x,k,Y,ue,nt,A),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ze(ee,oe){oe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(oe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let oe=ee.near,Ne=ee.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),V.near=m.near=E.near=oe,V.far=m.far=E.far=Ne,(W!==V.near||Z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,Z=V.far),V.layers.mask=ee.layers.mask|6,E.layers.mask=V.layers.mask&3,m.layers.mask=V.layers.mask&5;let Fe=ee.parent,De=V.cameras;ze(V,Fe);for(let ht=0;ht<De.length;ht++)ze(De[ht],Fe);De.length===2?Ie(V,E,m):V.projectionMatrix.copy(E.projectionMatrix),Ke(ee,V,Fe)};function Ke(ee,oe,Ne){Ne===null?ee.matrix.copy(oe.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(oe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(oe.projectionMatrix),ee.projectionMatrixInverse.copy(oe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=wi*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(ee){c=ee,p!==null&&(p.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(ee){return f[ee]};let at=null;function vt(ee,oe){if(h=oe.getViewerPose(l||a),_=oe,h!==null){let Ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Fe=!1;Ne.length!==V.cameras.length&&(V.cameras.length=0,Fe=!0);for(let P=0;P<Ne.length;P++){let de=Ne[P],le=null;if(d!==null)le=d.getViewport(de);else{let se=u.getViewSubImage(p,de);le=se.viewport,P===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let ie=D[P];ie===void 0&&(ie=new t0,ie.layers.enable(P),ie.viewport=new zt,D[P]=ie),ie.matrix.fromArray(de.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(de.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(le.x,le.y,le.width,le.height),P===0&&(V.matrix.copy(ie.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Fe===!0&&V.cameras.push(ie)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let P=u.getDepthInformation(Ne[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(De&&De.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<Ne.length;P++){let de=Ne[P].camera;if(de){let le=f[de];le||(le=new Ss,f[de]=le);let ie=u.getCameraImage(de);le.sourceTexture=ie}}}}for(let Ne=0;Ne<C.length;Ne++){let Fe=I[Ne],De=C[Ne];Fe!==null&&De!==void 0&&De.update(Fe,oe,l||a)}at&&at(ee,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),_=null}let ct=new D2;ct.setAnimationLoop(vt),this.setAnimationLoop=function(ee){at=ee},this.dispose=function(){}}},ti=new N0,z5=new Tt;function H5(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,hl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,R,w,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,R,w):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===p0&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===p0&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let R=e.get(f),w=R.envMap,y=R.envMapRotation;w&&(g.envMap.value=w,ti.copy(y),ti.x*=-1,ti.y*=-1,ti.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),g.envMapRotation.value.setFromMatrix4(z5.makeRotationFromEuler(ti)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,R,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*R,g.scale.value=w*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,R){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===p0&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let R=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k5(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,w){let y=w.program;n.uniformBlockBinding(R,y)}function l(R,w){let y=s[R.id];y===void 0&&(_(R),y=h(R),s[R.id]=y,R.addEventListener("dispose",g));let C=w.program;n.updateUBOMapping(R,C);let I=e.render.frame;r[R.id]!==I&&(p(R),r[R.id]=I)}function h(R){let w=u();R.__bindingPointIndex=w;let y=i.createBuffer(),C=R.__size,I=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(R){let w=s[R.id],y=R.uniforms,C=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,L=y.length;I<L;I++){let F=Array.isArray(y[I])?y[I]:[y[I]];for(let E=0,m=F.length;E<m;E++){let D=F[E];if(d(D,I,E,C)===!0){let V=D.__offset,W=Array.isArray(D.value)?D.value:[D.value],Z=0;for(let J=0;J<W.length;J++){let K=W[J],pe=v(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,V+Z,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,Z),Z+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,w,y,C){let I=R.value,L=w+"_"+y;if(C[L]===void 0)return typeof I=="number"||typeof I=="boolean"?C[L]=I:C[L]=I.clone(),!0;{let F=C[L];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return C[L]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function _(R){let w=R.uniforms,y=0,C=16;for(let L=0,F=w.length;L<F;L++){let E=Array.isArray(w[L])?w[L]:[w[L]];for(let m=0,D=E.length;m<D;m++){let V=E[m],W=Array.isArray(V.value)?V.value:[V.value];for(let Z=0,J=W.length;Z<J;Z++){let K=W[Z],pe=v(K),$=y%C,Ee=$%pe.boundary,Ie=$+Ee;y+=Ee,Ie!==0&&C-Ie<pe.storage&&(y+=C-Ie),V.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=pe.storage}}}let I=y%C;return I>0&&(y+=C-I),R.__size=y,R.__cache={},this}function v(R){let w={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(w.boundary=4,w.storage=4):R.isVector2?(w.boundary=8,w.storage=8):R.isVector3||R.isColor?(w.boundary=16,w.storage=12):R.isVector4?(w.boundary=16,w.storage=16):R.isMatrix3?(w.boundary=48,w.storage=48):R.isMatrix4?(w.boundary=64,w.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),w}function g(R){let w=R.target;w.removeEventListener("dispose",g);let y=a.indexOf(w.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function f(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var qs=class{constructor(e={}){let{canvas:t=jc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,R=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Vt;let I=0,L=0,F=null,E=-1,m=null,D=new zt,V=new zt,W=null,Z=new je(0),J=0,K=t.width,pe=t.height,$=1,Ee=null,Ie=null,ze=new zt(0,0,K,pe),Ke=new zt(0,0,K,pe),at=!1,vt=new Ii,ct=!1,ee=!1,oe=new Tt,Ne=new N,Fe=new zt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function wt(){return F===null?$:1}let P=n;function de(M,B){return t.getContext(M,B)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",_e,!1),P===null){let B="webgl2";if(P=de(B,M),P===null)throw de(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let le,ie,se,me,fe,be,it,nt,A,x,k,Y,ue,Q,Be,ve,Ge,We,ge,Re,Ye,Xe,Ae,rt;function O(){le=new rf(P),le.init(),Xe=new F5(P,le),ie=new Kd(P,le,e,Xe),se=new U5(P,le),ie.reversedDepthBuffer&&p&&se.buffers.depth.setReversed(!0),me=new lf(P),fe=new M5,be=new N5(P,le,se,fe,ie,Xe,me),it=new jd(y),nt=new sf(y),A=new fh(P),Ae=new Jd(P,A),x=new af(P,A,me,Ae),k=new hf(P,x,A,me),ge=new cf(P,ie,be),ve=new Qd(fe),Y=new y5(y,it,nt,le,ie,Ae,ve),ue=new H5(y,fe),Q=new b5,Be=new C5(le),We=new Zd(y,it,nt,se,k,d,c),Ge=new D5(y,k,ie),rt=new k5(P,me,ie,se),Re=new $d(P,le,me),Ye=new of(P,le,me),me.programs=Y.programs,y.capabilities=ie,y.extensions=le,y.properties=fe,y.renderLists=Q,y.shadowMap=Ge,y.state=se,y.info=me}O();let ye=new Rl(y,P);this.xr=ye,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(M){M!==void 0&&($=M,this.setSize(K,pe,!1))},this.getSize=function(M){return M.set(K,pe)},this.setSize=function(M,B,G=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=M,pe=B,t.width=Math.floor(M*$),t.height=Math.floor(B*$),G===!0&&(t.style.width=M+"px",t.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(K*$,pe*$).floor()},this.setDrawingBufferSize=function(M,B,G){K=M,pe=B,$=G,t.width=Math.floor(M*G),t.height=Math.floor(B*G),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(ze)},this.setViewport=function(M,B,G,X){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,B,G,X),se.viewport(D.copy(ze).multiplyScalar($).round())},this.getScissor=function(M){return M.copy(Ke)},this.setScissor=function(M,B,G,X){M.isVector4?Ke.set(M.x,M.y,M.z,M.w):Ke.set(M,B,G,X),se.scissor(V.copy(Ke).multiplyScalar($).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){se.setScissorTest(at=M)},this.setOpaqueSort=function(M){Ee=M},this.setTransparentSort=function(M){Ie=M},this.getClearColor=function(M){return M.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,G=!0){let X=0;if(M){let z=!1;if(F!==null){let re=F.texture.format;z=re===ba||re===Sa||re===Ma}if(z){let re=F.texture.type,we=re===S0||re===Un||re===Ui||re===Ni||re===xa||re===va,Ve=We.getClearColor(),Oe=We.getClearAlpha(),Qe=Ve.r,Ue=Ve.g,Je=Ve.b;we?(_[0]=Qe,_[1]=Ue,_[2]=Je,_[3]=Oe,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=Qe,v[1]=Ue,v[2]=Je,v[3]=Oe,P.clearBufferiv(P.COLOR,0,v))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT),G&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),We.dispose(),Q.dispose(),Be.dispose(),fe.dispose(),it.dispose(),nt.dispose(),k.dispose(),Ae.dispose(),rt.dispose(),Y.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",g0),ye.removeEventListener("sessionend",Vi),O0.stop()};function Te(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=me.autoReset,B=Ge.enabled,G=Ge.autoUpdate,X=Ge.needsUpdate,z=Ge.type;O(),me.autoReset=M,Ge.enabled=B,Ge.autoUpdate=G,Ge.needsUpdate=X,Ge.type=z}function _e(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let B=M.target;B.removeEventListener("dispose",ce),Le(B)}function Le(M){et(M),fe.remove(M)}function et(M){let B=fe.get(M).programs;B!==void 0&&(B.forEach(function(G){Y.releaseProgram(G)}),M.isShaderMaterial&&Y.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,G,X,z,re){B===null&&(B=De);let we=z.isMesh&&z.matrixWorld.determinant()<0,Ve=xn(M,B,G,X,z);se.setMaterial(X,we);let Oe=G.index,Qe=1;if(X.wireframe===!0){if(Oe=x.getWireframeAttribute(G),Oe===void 0)return;Qe=2}let Ue=G.drawRange,Je=G.attributes.position,ut=Ue.start*Qe,yt=(Ue.start+Ue.count)*Qe;re!==null&&(ut=Math.max(ut,re.start*Qe),yt=Math.min(yt,(re.start+re.count)*Qe)),Oe!==null?(ut=Math.max(ut,0),yt=Math.min(yt,Oe.count)):Je!=null&&(ut=Math.max(ut,0),yt=Math.min(yt,Je.count));let It=yt-ut;if(It<0||It===1/0)return;Ae.setup(z,X,Ve,G,Oe);let Ct,Mt=Re;if(Oe!==null&&(Ct=A.get(Oe),Mt=Ye,Mt.setIndex(Ct)),z.isMesh)X.wireframe===!0?(se.setLineWidth(X.wireframeLinewidth*wt()),Mt.setMode(P.LINES)):Mt.setMode(P.TRIANGLES);else if(z.isLine){let $e=X.linewidth;$e===void 0&&($e=1),se.setLineWidth($e*wt()),z.isLineSegments?Mt.setMode(P.LINES):z.isLineLoop?Mt.setMode(P.LINE_LOOP):Mt.setMode(P.LINE_STRIP)}else z.isPoints?Mt.setMode(P.POINTS):z.isSprite&&Mt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ai("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let $e=z._multiDrawStarts,Dt=z._multiDrawCounts,gt=z._multiDrawCount,Lt=Oe?A.get(Oe).bytesPerElement:1,b0=fe.get(X).currentProgram.getUniforms();for(let kt=0;kt<gt;kt++)b0.setValue(P,"_gl_DrawID",kt),Mt.render($e[kt]/Lt,Dt[kt])}else if(z.isInstancedMesh)Mt.renderInstances(ut,It,z.count);else if(G.isInstancedBufferGeometry){let $e=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Dt=Math.min(G.instanceCount,$e);Mt.renderInstances(ut,It,Dt)}else Mt.render(ut,It)};function At(M,B,G){M.transparent===!0&&M.side===l0&&M.forceSinglePass===!1?(M.side=p0,M.needsUpdate=!0,h0(M,B,G),M.side=nn,M.needsUpdate=!0,h0(M,B,G),M.side=l0):h0(M,B,G)}this.compile=function(M,B,G=null){G===null&&(G=M),f=Be.get(G),f.init(B),w.push(f),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),M!==G&&M.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let X=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let re=z.material;if(re)if(Array.isArray(re))for(let we=0;we<re.length;we++){let Ve=re[we];At(Ve,G,z),X.add(Ve)}else At(re,G,z),X.add(re)}),f=w.pop(),X},this.compileAsync=function(M,B,G=null){let X=this.compile(M,B,G);return new Promise(z=>{function re(){if(X.forEach(function(we){fe.get(we).currentProgram.isReady()&&X.delete(we)}),X.size===0){z(M);return}setTimeout(re,10)}le.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let _t=null;function w0(M){_t&&_t(M)}function g0(){O0.stop()}function Vi(){O0.start()}let O0=new D2;O0.setAnimationLoop(w0),typeof self<"u"&&O0.setContext(self),this.setAnimationLoop=function(M){_t=M,ye.setAnimationLoop(M),M===null?O0.stop():O0.start()},ye.addEventListener("sessionstart",g0),ye.addEventListener("sessionend",Vi),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(B),B=ye.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,B,F),f=Be.get(M,w.length),f.init(B),w.push(f),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),vt.setFromProjectionMatrix(oe,L0,B.reversedDepth),ee=this.localClippingEnabled,ct=ve.init(this.clippingPlanes,ee),g=Q.get(M,R.length),g.init(),R.push(g),ye.enabled===!0&&ye.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&si(re,B,-1/0,y.sortObjects)}si(M,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Ee,Ie),ht=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ht&&We.addToRenderList(g,M),this.info.render.frame++,ct===!0&&ve.beginShadows();let G=f.state.shadowsArray;Ge.render(G,M,B),ct===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,z=g.transmissive;if(f.setupLights(),B.isArrayCamera){let re=B.cameras;if(z.length>0)for(let we=0,Ve=re.length;we<Ve;we++){let Oe=re[we];Gi(X,z,M,Oe)}ht&&We.render(M);for(let we=0,Ve=re.length;we<Ve;we++){let Oe=re[we];ri(g,M,Oe,Oe.viewport)}}else z.length>0&&Gi(X,z,M,B),ht&&We.render(M),ri(g,M,B);F!==null&&L===0&&(be.updateMultisampleRenderTarget(F),be.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(y,M,B),Ae.resetDefaultState(),E=-1,m=null,w.pop(),w.length>0?(f=w[w.length-1],ct===!0&&ve.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function si(M,B,G,X){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||vt.intersectsSprite(M)){X&&Fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(oe);let we=k.update(M),Ve=M.material;Ve.visible&&g.push(M,we,Ve,G,Fe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||vt.intersectsObject(M))){let we=k.update(M),Ve=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fe.copy(M.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Fe.copy(we.boundingSphere.center)),Fe.applyMatrix4(M.matrixWorld).applyMatrix4(oe)),Array.isArray(Ve)){let Oe=we.groups;for(let Qe=0,Ue=Oe.length;Qe<Ue;Qe++){let Je=Oe[Qe],ut=Ve[Je.materialIndex];ut&&ut.visible&&g.push(M,we,ut,G,Fe.z,Je)}}else Ve.visible&&g.push(M,we,Ve,G,Fe.z,null)}}let re=M.children;for(let we=0,Ve=re.length;we<Ve;we++)si(re[we],B,G,X)}function ri(M,B,G,X){let z=M.opaque,re=M.transmissive,we=M.transparent;f.setupLightsView(G),ct===!0&&ve.setGlobalState(y.clippingPlanes,G),X&&se.viewport(D.copy(X)),z.length>0&&Nn(z,B,G),re.length>0&&Nn(re,B,G),we.length>0&&Nn(we,B,G),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Gi(M,B,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new f0(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?gn:S0,minFilter:Ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let re=f.state.transmissionRenderTarget[X.id],we=X.viewport||D;re.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Ve=y.getRenderTarget(),Oe=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(Z),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),ht&&We.render(G);let Ue=y.toneMapping;y.toneMapping=mn;let Je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),ct===!0&&ve.setGlobalState(y.clippingPlanes,X),Nn(M,G,X),be.updateMultisampleRenderTarget(re),be.updateRenderTargetMipmap(re),le.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let yt=0,It=B.length;yt<It;yt++){let Ct=B[yt],Mt=Ct.object,$e=Ct.geometry,Dt=Ct.material,gt=Ct.group;if(Dt.side===l0&&Mt.layers.test(X.layers)){let Lt=Dt.side;Dt.side=p0,Dt.needsUpdate=!0,ai(Mt,G,X,$e,Dt,gt),Dt.side=Lt,Dt.needsUpdate=!0,ut=!0}}ut===!0&&(be.updateMultisampleRenderTarget(re),be.updateRenderTargetMipmap(re))}y.setRenderTarget(Ve,Oe,Qe),y.setClearColor(Z,J),Je!==void 0&&(X.viewport=Je),y.toneMapping=Ue}function Nn(M,B,G){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,re=M.length;z<re;z++){let we=M[z],Ve=we.object,Oe=we.geometry,Qe=we.group,Ue=we.material;Ue.allowOverride===!0&&X!==null&&(Ue=X),Ve.layers.test(G.layers)&&ai(Ve,B,G,Oe,Ue,Qe)}}function ai(M,B,G,X,z,re){M.onBeforeRender(y,B,G,X,z,re),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(y,B,G,X,M,re),z.transparent===!0&&z.side===l0&&z.forceSinglePass===!1?(z.side=p0,z.needsUpdate=!0,y.renderBufferDirect(G,B,X,z,M,re),z.side=nn,z.needsUpdate=!0,y.renderBufferDirect(G,B,X,z,M,re),z.side=l0):y.renderBufferDirect(G,B,X,z,M,re),M.onAfterRender(y,B,G,X,z,re)}function h0(M,B,G){B.isScene!==!0&&(B=De);let X=fe.get(M),z=f.state.lights,re=f.state.shadowsArray,we=z.state.version,Ve=Y.getParameters(M,z.state,re,B,G),Oe=Y.getProgramCacheKey(Ve),Qe=X.programs;X.environment=M.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(M.isMeshStandardMaterial?nt:it).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,Qe===void 0&&(M.addEventListener("dispose",ce),Qe=new Map,X.programs=Qe);let Ue=Qe.get(Oe);if(Ue!==void 0){if(X.currentProgram===Ue&&X.lightsStateVersion===we)return Ys(M,Ve),Ue}else Ve.uniforms=Y.getUniforms(M),M.onBeforeCompile(Ve,y),Ue=Y.acquireProgram(Ve,Oe),Qe.set(Oe,Ue),X.uniforms=Ve.uniforms;let Je=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Je.clippingPlanes=ve.uniform),Ys(M,Ve),X.needsLights=B0(M),X.lightsStateVersion=we,X.needsLights&&(Je.ambientLightColor.value=z.state.ambient,Je.lightProbe.value=z.state.probe,Je.directionalLights.value=z.state.directional,Je.directionalLightShadows.value=z.state.directionalShadow,Je.spotLights.value=z.state.spot,Je.spotLightShadows.value=z.state.spotShadow,Je.rectAreaLights.value=z.state.rectArea,Je.ltc_1.value=z.state.rectAreaLTC1,Je.ltc_2.value=z.state.rectAreaLTC2,Je.pointLights.value=z.state.point,Je.pointLightShadows.value=z.state.pointShadow,Je.hemisphereLights.value=z.state.hemi,Je.directionalShadowMap.value=z.state.directionalShadowMap,Je.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Je.spotShadowMap.value=z.state.spotShadowMap,Je.spotLightMatrix.value=z.state.spotLightMatrix,Je.spotLightMap.value=z.state.spotLightMap,Je.pointShadowMap.value=z.state.pointShadowMap,Je.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Ue,X.uniformsList=null,Ue}function Fn(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=Hi.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Ys(M,B){let G=fe.get(M);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function xn(M,B,G,X,z){B.isScene!==!0&&(B=De),be.resetTextureUnits();let re=B.fog,we=X.isMeshStandardMaterial?B.environment:null,Ve=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:sn,Oe=(X.isMeshStandardMaterial?nt:it).get(X.envMap||we),Qe=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Je=!!G.morphAttributes.position,ut=!!G.morphAttributes.normal,yt=!!G.morphAttributes.color,It=mn;X.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(It=y.toneMapping);let Ct=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=Ct!==void 0?Ct.length:0,$e=fe.get(X),Dt=f.state.lights;if(ct===!0&&(ee===!0||M!==m)){let Gt=M===m&&X.id===E;ve.setState(X,M,Gt)}let gt=!1;X.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Dt.state.version||$e.outputColorSpace!==Ve||z.isBatchedMesh&&$e.batching===!1||!z.isBatchedMesh&&$e.batching===!0||z.isBatchedMesh&&$e.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&$e.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&$e.instancing===!1||!z.isInstancedMesh&&$e.instancing===!0||z.isSkinnedMesh&&$e.skinning===!1||!z.isSkinnedMesh&&$e.skinning===!0||z.isInstancedMesh&&$e.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&$e.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&$e.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&$e.instancingMorph===!1&&z.morphTexture!==null||$e.envMap!==Oe||X.fog===!0&&$e.fog!==re||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ve.numPlanes||$e.numIntersection!==ve.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==Ue||$e.morphTargets!==Je||$e.morphNormals!==ut||$e.morphColors!==yt||$e.toneMapping!==It||$e.morphTargetsCount!==Mt)&&(gt=!0):(gt=!0,$e.__version=X.version);let Lt=$e.currentProgram;gt===!0&&(Lt=h0(X,B,z));let b0=!1,kt=!1,r0=!1,Ut=Lt.getUniforms(),Nt=$e.uniforms;if(se.useProgram(Lt.program)&&(b0=!0,kt=!0,r0=!0),X.id!==E&&(E=X.id,kt=!0),b0||m!==M){se.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ut.setValue(P,"projectionMatrix",M.projectionMatrix),Ut.setValue(P,"viewMatrix",M.matrixWorldInverse);let Xt=Ut.map.cameraPosition;Xt!==void 0&&Xt.setValue(P,Ne.setFromMatrixPosition(M.matrixWorld)),ie.logarithmicDepthBuffer&&Ut.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ut.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),m!==M&&(m=M,kt=!0,r0=!0)}if(z.isSkinnedMesh){Ut.setOptional(P,z,"bindMatrix"),Ut.setOptional(P,z,"bindMatrixInverse");let Gt=z.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Ut.setValue(P,"boneTexture",Gt.boneTexture,be))}z.isBatchedMesh&&(Ut.setOptional(P,z,"batchingTexture"),Ut.setValue(P,"batchingTexture",z._matricesTexture,be),Ut.setOptional(P,z,"batchingIdTexture"),Ut.setValue(P,"batchingIdTexture",z._indirectTexture,be),Ut.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Ut.setValue(P,"batchingColorTexture",z._colorsTexture,be));let Jt=G.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&ge.update(z,G,Lt),(kt||$e.receiveShadow!==z.receiveShadow)&&($e.receiveShadow=z.receiveShadow,Ut.setValue(P,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Nt.envMap.value=Oe,Nt.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Nt.envMapIntensity.value=B.environmentIntensity),kt&&(Ut.setValue(P,"toneMappingExposure",y.toneMappingExposure),$e.needsLights&&Zs(Nt,r0),re&&X.fog===!0&&ue.refreshFogUniforms(Nt,re),ue.refreshMaterialUniforms(Nt,X,$,pe,f.state.transmissionRenderTarget[M.id]),Hi.upload(P,Fn($e),Nt,be)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Hi.upload(P,Fn($e),Nt,be),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ut.setValue(P,"center",z.center),Ut.setValue(P,"modelViewMatrix",z.modelViewMatrix),Ut.setValue(P,"normalMatrix",z.normalMatrix),Ut.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Gt=X.uniformsGroups;for(let Xt=0,m0=Gt.length;Xt<m0;Xt++){let Z0=Gt[Xt];rt.update(Z0,Lt),rt.bind(Z0,Lt)}}return Lt}function Zs(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function B0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,B,G){let X=fe.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),fe.get(M.texture).__webglTexture=B,fe.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let G=fe.get(M);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let A0=P.createFramebuffer();this.setRenderTarget=function(M,B=0,G=0){F=M,I=B,L=G;let X=!0,z=null,re=!1,we=!1;if(M){let Oe=fe.get(M);if(Oe.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Oe.__webglFramebuffer===void 0)be.setupRenderTarget(M);else if(Oe.__hasExternalTextures)be.rebindTextures(M,fe.get(M.texture).__webglTexture,fe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Je=M.depthTexture;if(Oe.__boundDepthTexture!==Je){if(Je!==null&&fe.has(Je)&&(M.width!==Je.image.width||M.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(M)}}let Qe=M.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(we=!0);let Ue=fe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[B])?z=Ue[B][G]:z=Ue[B],re=!0):M.samples>0&&be.useMultisampledRTT(M)===!1?z=fe.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[G]:z=Ue,D.copy(M.viewport),V.copy(M.scissor),W=M.scissorTest}else D.copy(ze).multiplyScalar($).floor(),V.copy(Ke).multiplyScalar($).floor(),W=at;if(G!==0&&(z=A0),se.bindFramebuffer(P.FRAMEBUFFER,z)&&X&&se.drawBuffers(M,z),se.viewport(D),se.scissor(V),se.setScissorTest(W),re){let Oe=fe.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Oe.__webglTexture,G)}else if(we){let Oe=B;for(let Qe=0;Qe<M.textures.length;Qe++){let Ue=fe.get(M.textures[Qe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Qe,Ue.__webglTexture,G,Oe)}}else if(M!==null&&G!==0){let Oe=fe.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,G)}E=-1},this.readRenderTargetPixels=function(M,B,G,X,z,re,we,Ve=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Oe=Oe[we]),Oe){se.bindFramebuffer(P.FRAMEBUFFER,Oe);try{let Qe=M.textures[Ve],Ue=Qe.format,Je=Qe.type;if(!ie.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-X&&G>=0&&G<=M.height-z&&(M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ve),P.readPixels(B,G,X,z,Xe.convert(Ue),Xe.convert(Je),re))}finally{let Qe=F!==null?fe.get(F).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(M,B,G,X,z,re,we,Ve=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Oe=Oe[we]),Oe)if(B>=0&&B<=M.width-X&&G>=0&&G<=M.height-z){se.bindFramebuffer(P.FRAMEBUFFER,Oe);let Qe=M.textures[Ve],Ue=Qe.format,Je=Qe.type;if(!ie.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.bufferData(P.PIXEL_PACK_BUFFER,re.byteLength,P.STREAM_READ),M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ve),P.readPixels(B,G,X,z,Xe.convert(Ue),Xe.convert(Je),0);let yt=F!==null?fe.get(F).__webglFramebuffer:null;se.bindFramebuffer(P.FRAMEBUFFER,yt);let It=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await e2(P,It,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,re),P.deleteBuffer(ut),P.deleteSync(It),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,G=0){let X=Math.pow(2,-G),z=Math.floor(M.image.width*X),re=Math.floor(M.image.height*X),we=B!==null?B.x:0,Ve=B!==null?B.y:0;be.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,we,Ve,z,re),se.unbindTexture()};let s0=P.createFramebuffer(),Js=P.createFramebuffer();this.copyTextureToTexture=function(M,B,G=null,X=null,z=0,re=null){re===null&&(z!==0?(Ai("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let we,Ve,Oe,Qe,Ue,Je,ut,yt,It,Ct=M.isCompressedTexture?M.mipmaps[re]:M.image;if(G!==null)we=G.max.x-G.min.x,Ve=G.max.y-G.min.y,Oe=G.isBox3?G.max.z-G.min.z:1,Qe=G.min.x,Ue=G.min.y,Je=G.isBox3?G.min.z:0;else{let Jt=Math.pow(2,-z);we=Math.floor(Ct.width*Jt),Ve=Math.floor(Ct.height*Jt),M.isDataArrayTexture?Oe=Ct.depth:M.isData3DTexture?Oe=Math.floor(Ct.depth*Jt):Oe=1,Qe=0,Ue=0,Je=0}X!==null?(ut=X.x,yt=X.y,It=X.z):(ut=0,yt=0,It=0);let Mt=Xe.convert(B.format),$e=Xe.convert(B.type),Dt;B.isData3DTexture?(be.setTexture3D(B,0),Dt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(be.setTexture2DArray(B,0),Dt=P.TEXTURE_2D_ARRAY):(be.setTexture2D(B,0),Dt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let gt=P.getParameter(P.UNPACK_ROW_LENGTH),Lt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),b0=P.getParameter(P.UNPACK_SKIP_PIXELS),kt=P.getParameter(P.UNPACK_SKIP_ROWS),r0=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Qe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ue),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Je);let Ut=M.isDataArrayTexture||M.isData3DTexture,Nt=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let Jt=fe.get(M),Gt=fe.get(B),Xt=fe.get(Jt.__renderTarget),m0=fe.get(Gt.__renderTarget);se.bindFramebuffer(P.READ_FRAMEBUFFER,Xt.__webglFramebuffer),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,m0.__webglFramebuffer);for(let Z0=0;Z0<Oe;Z0++)Ut&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(M).__webglTexture,z,Je+Z0),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fe.get(B).__webglTexture,re,It+Z0)),P.blitFramebuffer(Qe,Ue,we,Ve,ut,yt,we,Ve,P.DEPTH_BUFFER_BIT,P.NEAREST);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||fe.has(M)){let Jt=fe.get(M),Gt=fe.get(B);se.bindFramebuffer(P.READ_FRAMEBUFFER,s0),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Js);for(let Xt=0;Xt<Oe;Xt++)Ut?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jt.__webglTexture,z,Je+Xt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jt.__webglTexture,z),Nt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,re,It+Xt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gt.__webglTexture,re),z!==0?P.blitFramebuffer(Qe,Ue,we,Ve,ut,yt,we,Ve,P.COLOR_BUFFER_BIT,P.NEAREST):Nt?P.copyTexSubImage3D(Dt,re,ut,yt,It+Xt,Qe,Ue,we,Ve):P.copyTexSubImage2D(Dt,re,ut,yt,Qe,Ue,we,Ve);se.bindFramebuffer(P.READ_FRAMEBUFFER,null),se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Nt?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Dt,re,ut,yt,It,we,Ve,Oe,Mt,$e,Ct.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Dt,re,ut,yt,It,we,Ve,Oe,Mt,Ct.data):P.texSubImage3D(Dt,re,ut,yt,It,we,Ve,Oe,Mt,$e,Ct):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,re,ut,yt,we,Ve,Mt,$e,Ct.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,re,ut,yt,Ct.width,Ct.height,Mt,Ct.data):P.texSubImage2D(P.TEXTURE_2D,re,ut,yt,we,Ve,Mt,$e,Ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Lt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,b0),P.pixelStorei(P.UNPACK_SKIP_ROWS,kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,r0),re===0&&B.generateMipmaps&&P.generateMipmap(Dt),se.unbindTexture()},this.initRenderTarget=function(M){fe.get(M).__webglFramebuffer===void 0&&be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?be.setTextureCube(M,0):M.isData3DTexture?be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?be.setTexture2DArray(M,0):be.setTexture2D(M,0),se.unbindTexture()},this.resetState=function(){I=0,L=0,F=null,se.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return L0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var O2={stockbit:{ratio:.3875,spans:[[.49062,.19062,.01875,.00625,2105376],[.49062,.18438,.01875,.00625,2105376],[.49062,.17813,.01875,.00625,2105376],[.49062,.17188,.01875,.00625,2105376],[.43125,.16562,.025,.00625,2105376],[.42812,.15937,.01875,.00625,2105376],[.33437,.15313,.14375,.00625,2105376],[.43125,.15313,.025,.00625,2105376],[.33437,.14688,.14375,.00625,2105376],[.47187,.14688,.01875,.00625,2105376],[.33437,.14062,.14375,.00625,2105376],[.46875,.14062,.025,.00625,2105376],[.34375,.13437,.1625,.00625,2105376],[.46875,.13437,.025,.00625,2105376],[.34687,.12812,.16875,.00625,2105376],[.46875,.12812,.025,.00625,2105376],[.33437,.12187,.14375,.00625,2105376],[.40937,.12187,.00625,.00625,16448],[.41875,.12187,.0125,.00625,2105376],[.33125,.11563,.1375,.00625,2105376],[.40313,.11563,.00625,.00625,32832],[.40937,.11563,.00625,.00625,41056],[.41563,.11563,.00625,.00625,32832],[.425,.11563,.0125,.00625,2105376],[.32812,.10938,.13125,.00625,2105376],[.39687,.10938,.00625,.00625,32864],[.40937,.10938,.01875,.00625,41056],[.43438,.10938,.03125,.00625,2105376],[.27187,.10312,.01875,.00625,2105376],[.28437,.10312,.00625,.00625,6299680],[.29063,.10312,.00625,.00625,4202528],[.31562,.10312,.04375,.00625,2105376],[.34063,.10312,.00625,.00625,6307872],[.34687,.10312,.00625,.00625,14721024],[.35313,.10312,.00625,.00625,12615680],[.35938,.10312,.00625,.00625,4210720],[.36562,.10312,.00625,.00625,8224],[.375,.10312,.0125,.00625,2105376],[.38438,.10312,.00625,.00625,2113568],[.4,.10312,.025,.00625,41056],[.41563,.10312,.00625,.00625,2113568],[.43438,.10312,.03125,.00625,2105376],[.26875,.09688,.0125,.00625,2105376],[.27813,.09688,.00625,.00625,10493984],[.28437,.09688,.00625,.00625,14696512],[.29063,.09688,.00625,.00625,12599360],[.29688,.09688,.00625,.00625,4202528],[.31562,.09688,.03125,.00625,2105376],[.33437,.09688,.00625,.00625,4210752],[.35,.09688,.025,.00625,14721024],[.36562,.09688,.00625,.00625,8413184],[.37188,.09688,.00625,.00625,2105376],[.37812,.09688,.00625,.00625,16448],[.39062,.09688,.01875,.00625,41056],[.40313,.09688,.00625,.00625,32864],[.42812,.09688,.04375,.00625,2105376],[.26875,.09062,.0125,.00625,2105376],[.27813,.09062,.00625,.00625,12599360],[.2875,.09062,.0125,.00625,14696512],[.29688,.09062,.00625,.00625,12599360],[.30312,.09062,.00625,.00625,4202528],[.31562,.09062,.01875,.00625,2105376],[.32812,.09062,.00625,.00625,6307936],[.33437,.09062,.00625,.00625,8405152],[.34063,.09062,.00625,.00625,8405088],[.34687,.09062,.00625,.00625,14712832],[.35625,.09062,.0125,.00625,14721024],[.36562,.09062,.00625,.00625,14712832],[.37188,.09062,.00625,.00625,2129984],[.38438,.09062,.01875,.00625,41056],[.39687,.09062,.00625,.00625,32832],[.425,.09062,.05,.00625,2105376],[.27187,.08438,.01875,.00625,2105376],[.28437,.08438,.00625,.00625,12599360],[.29375,.08438,.0125,.00625,14696512],[.30312,.08438,.00625,.00625,12599360],[.30938,.08438,.00625,.00625,4202528],[.31562,.08438,.00625,.00625,2105376],[.32188,.08438,.00625,.00625,6307968],[.33437,.08438,.01875,.00625,8405152],[.34687,.08438,.00625,.00625,4202560],[.35313,.08438,.00625,.00625,10510336],[.35938,.08438,.00625,.00625,14721024],[.36562,.08438,.00625,.00625,2129984],[.37812,.08438,.01875,.00625,41056],[.39062,.08438,.00625,.00625,24640],[.42188,.08438,.05625,.00625,2105376],[.275,.07812,.025,.00625,2105376],[.29063,.07812,.00625,.00625,12599360],[.29688,.07812,.00625,.00625,14696512],[.30312,.07812,.00625,.00625,14696480],[.30938,.07812,.00625,.00625,10494016],[.31562,.07812,.00625,.00625,6307968],[.32812,.07812,.01875,.00625,8405152],[.34063,.07812,.00625,.00625,4202560],[.35,.07812,.0125,.00625,2105376],[.35938,.07812,.00625,.00625,2113568],[.37188,.07812,.01875,.00625,41056],[.38438,.07812,.00625,.00625,24640],[.41875,.07812,.0625,.00625,2105376],[.27813,.07187,.03125,.00625,2105376],[.29688,.07187,.00625,.00625,12599360],[.30312,.07187,.00625,.00625,10494048],[.30938,.07187,.00625,.00625,6308e3],[.31875,.07187,.0125,.00625,8405152],[.32812,.07187,.00625,.00625,6307968],[.33437,.07187,.00625,.00625,2105408],[.35313,.07187,.03125,.00625,2105376],[.37188,.07187,.00625,.00625,24640],[.37812,.07187,.00625,.00625,16448],[.41563,.07187,.06875,.00625,2105376],[.28125,.06563,.0375,.00625,2105376],[.30312,.06563,.00625,.00625,6307968],[.3125,.06563,.0125,.00625,8405152],[.32188,.06563,.00625,.00625,6307968],[.3875,.06563,.125,.00625,2105376],[.28437,.05937,.04375,.00625,2105376],[.30938,.05937,.00625,.00625,6307968],[.31562,.05937,.00625,.00625,4210784],[.38438,.05937,.13125,.00625,2105376],[.35625,.05312,.1875,.00625,2105376],[.35625,.04688,.1875,.00625,2105376],[.35625,.04063,.1875,.00625,2105376],[-.42812,.03438,.01875,.00625,2105376],[.05937,.03438,.03125,.00625,2105376],[.35625,.03438,.1875,.00625,2105376],[-.42188,.02813,.08125,.00625,2105376],[.05937,.02813,.03125,.00625,2105376],[.2,.02813,.025,.00625,2105376],[.35625,.02813,.0375,.00625,2105376],[-.425,.02187,.1,.00625,2105376],[.05937,.02187,.03125,.00625,2105376],[.2,.02187,.025,.00625,2105376],[.35625,.02187,.025,.00625,2105376],[-.42812,.01562,.10625,.00625,2105376],[.05937,.01562,.03125,.00625,2105376],[.2,.01562,.025,.00625,2105376],[.35938,.01562,.01875,.00625,2105376],[-.46875,.00937,.0375,.00625,2105376],[-.39062,.00937,.03125,.00625,2105376],[.05937,.00937,.03125,.00625,2105376],[.2,.00937,.025,.00625,2105376],[.35625,.00937,.0125,.00625,2105376],[-.47813,.00313,.03125,.00625,2105376],[-.3875,.00313,.025,.00625,2105376],[.05937,.00313,.03125,.00625,2105376],[.2,.00313,.025,.00625,2105376],[.44688,.00313,.00625,.00625,2105376],[-.47813,-.00313,.03125,.00625,2105376],[-.3875,-.00313,.025,.00625,2105376],[-.30938,-.00313,.00625,.00625,2105376],[.05937,-.00313,.03125,.00625,2105376],[.2,-.00313,.025,.00625,2105376],[.44375,-.00313,.0125,.00625,2105376],[-.48438,-.00937,.03125,.00625,2105376],[-.38438,-.00937,.01875,.00625,2105376],[-.3125,-.00937,.0125,.00625,2105376],[.05937,-.00937,.03125,.00625,2105376],[.2,-.00937,.025,.00625,2105376],[.44062,-.00937,.01875,.00625,2105376],[-.48438,-.01562,.03125,.00625,2105376],[-.38438,-.01562,.01875,.00625,2105376],[-.31562,-.01562,.01875,.00625,2105376],[.05937,-.01562,.03125,.00625,2105376],[.2,-.01562,.025,.00625,2105376],[.4375,-.01562,.025,.00625,2105376],[-.48438,-.02187,.03125,.00625,2105376],[-.37812,-.02187,.00625,.00625,2105376],[-.31875,-.02187,.025,.00625,2105376],[.05937,-.02187,.03125,.00625,2105376],[.2,-.02187,.025,.00625,2105376],[.43438,-.02187,.03125,.00625,2105376],[-.48438,-.02813,.03125,.00625,2105376],[-.32188,-.02813,.03125,.00625,2105376],[.05937,-.02813,.03125,.00625,2105376],[.2,-.02813,.025,.00625,2105376],[.43438,-.02813,.03125,.00625,2105376],[-.48438,-.03438,.03125,.00625,2105376],[-.30312,-.03438,.08125,.00625,2105376],[-.18125,-.03438,.05,.00625,2105376],[-.0125,-.03438,.0625,.00625,2105376],[.05937,-.03438,.03125,.00625,2105376],[.14688,-.03438,.03125,.00625,2105376],[.2,-.03438,.025,.00625,2105376],[.2625,-.03438,.05,.00625,2105376],[.35625,-.03438,.05,.00625,2105376],[.45,-.03438,.075,.00625,2105376],[-.48438,-.04063,.03125,.00625,2105376],[-.30625,-.04063,.0875,.00625,2105376],[-.18438,-.04063,.08125,.00625,2105376],[-.01562,-.04063,.08125,.00625,2105376],[.05937,-.04063,.03125,.00625,2105376],[.14375,-.04063,.0375,.00625,2105376],[.2,-.04063,.025,.00625,2105376],[.2625,-.04063,.075,.00625,2105376],[.35625,-.04063,.05,.00625,2105376],[.45,-.04063,.0875,.00625,2105376],[-.48125,-.04688,.0375,.00625,2105376],[-.30938,-.04688,.09375,.00625,2105376],[-.18125,-.04688,.1,.00625,2105376],[-.02187,-.04688,.09375,.00625,2105376],[.05937,-.04688,.03125,.00625,2105376],[.14062,-.04688,.03125,.00625,2105376],[.2,-.04688,.025,.00625,2105376],[.2625,-.04688,.0875,.00625,2105376],[.35625,-.04688,.05,.00625,2105376],[.44688,-.04688,.09375,.00625,2105376],[-.47813,-.05312,.04375,.00625,2105376],[-.30938,-.05312,.09375,.00625,2105376],[-.18125,-.05312,.1125,.00625,2105376],[-.025,-.05312,.1,.00625,2105376],[.05937,-.05312,.03125,.00625,2105376],[.13437,-.05312,.03125,.00625,2105376],[.25,-.05312,.125,.00625,2105376],[.35625,-.05312,.05,.00625,2105376],[.44062,-.05312,.09375,.00625,2105376],[-.45625,-.05937,.075,.00625,2105376],[-.32188,-.05937,.03125,.00625,2105376],[-.22187,-.05937,.04375,.00625,2105376],[-.14375,-.05937,.0375,.00625,2105376],[-.05937,-.05937,.04375,.00625,2105376],[.01562,-.05937,.00625,.00625,2105376],[.05937,-.05937,.03125,.00625,2105376],[.13125,-.05937,.0375,.00625,2105376],[.2125,-.05937,.05,.00625,2105376],[.29375,-.05937,.0375,.00625,2105376],[.36562,-.05937,.03125,.00625,2105376],[.43438,-.05937,.03125,.00625,2105376],[-.44062,-.06563,.09375,.00625,2105376],[-.32188,-.06563,.03125,.00625,2105376],[-.22812,-.06563,.03125,.00625,2105376],[-.1375,-.06563,.0375,.00625,2105376],[-.0625,-.06563,.0375,.00625,2105376],[.05937,-.06563,.03125,.00625,2105376],[.12812,-.06563,.03125,.00625,2105376],[.20938,-.06563,.04375,.00625,2105376],[.3,-.06563,.0375,.00625,2105376],[.36562,-.06563,.03125,.00625,2105376],[.43438,-.06563,.03125,.00625,2105376],[-.4375,-.07187,.1,.00625,2105376],[-.32188,-.07187,.03125,.00625,2105376],[-.23125,-.07187,.0375,.00625,2105376],[-.13437,-.07187,.03125,.00625,2105376],[-.06875,-.07187,.0375,.00625,2105376],[.05937,-.07187,.03125,.00625,2105376],[.12187,-.07187,.03125,.00625,2105376],[.20625,-.07187,.0375,.00625,2105376],[.30312,-.07187,.03125,.00625,2105376],[.36562,-.07187,.03125,.00625,2105376],[.43438,-.07187,.03125,.00625,2105376],[-.425,-.07812,.1,.00625,2105376],[-.32188,-.07812,.03125,.00625,2105376],[-.23438,-.07812,.03125,.00625,2105376],[-.12812,-.07812,.03125,.00625,2105376],[-.07187,-.07812,.03125,.00625,2105376],[.05937,-.07812,.03125,.00625,2105376],[.11875,-.07812,.0375,.00625,2105376],[.20312,-.07812,.03125,.00625,2105376],[.30625,-.07812,.0375,.00625,2105376],[.36562,-.07812,.03125,.00625,2105376],[.43438,-.07812,.03125,.00625,2105376],[-.41563,-.08438,.09375,.00625,2105376],[-.32188,-.08438,.03125,.00625,2105376],[-.23438,-.08438,.03125,.00625,2105376],[-.12812,-.08438,.03125,.00625,2105376],[-.07187,-.08438,.03125,.00625,2105376],[.05937,-.08438,.03125,.00625,2105376],[.11563,-.08438,.03125,.00625,2105376],[.20312,-.08438,.03125,.00625,2105376],[.30625,-.08438,.0375,.00625,2105376],[.36562,-.08438,.03125,.00625,2105376],[.43438,-.08438,.03125,.00625,2105376],[-.4,-.09062,.0625,.00625,2105376],[-.32188,-.09062,.03125,.00625,2105376],[-.2375,-.09062,.0375,.00625,2105376],[-.12812,-.09062,.03125,.00625,2105376],[-.075,-.09062,.0375,.00625,2105376],[.05937,-.09062,.03125,.00625,2105376],[.10938,-.09062,.03125,.00625,2105376],[.2,-.09062,.025,.00625,2105376],[.30938,-.09062,.03125,.00625,2105376],[.36562,-.09062,.03125,.00625,2105376],[.43438,-.09062,.03125,.00625,2105376],[-.3875,-.09688,.05,.00625,2105376],[-.32188,-.09688,.03125,.00625,2105376],[-.24063,-.09688,.03125,.00625,2105376],[-.12812,-.09688,.03125,.00625,2105376],[-.07812,-.09688,.03125,.00625,2105376],[.05937,-.09688,.03125,.00625,2105376],[.10625,-.09688,.0375,.00625,2105376],[.2,-.09688,.025,.00625,2105376],[.30938,-.09688,.03125,.00625,2105376],[.36562,-.09688,.03125,.00625,2105376],[.43438,-.09688,.03125,.00625,2105376],[-.38125,-.10312,.0375,.00625,2105376],[-.32188,-.10312,.03125,.00625,2105376],[-.24063,-.10312,.03125,.00625,2105376],[-.125,-.10312,.0375,.00625,2105376],[-.07812,-.10312,.03125,.00625,2105376],[.05937,-.10312,.03125,.00625,2105376],[.10312,-.10312,.03125,.00625,2105376],[.2,-.10312,.025,.00625,2105376],[.30938,-.10312,.03125,.00625,2105376],[.36562,-.10312,.03125,.00625,2105376],[.43438,-.10312,.03125,.00625,2105376],[-.37812,-.10938,.03125,.00625,2105376],[-.32188,-.10938,.03125,.00625,2105376],[-.24063,-.10938,.03125,.00625,2105376],[-.12187,-.10938,.03125,.00625,2105376],[-.07812,-.10938,.03125,.00625,2105376],[.05937,-.10938,.03125,.00625,2105376],[.1,-.10938,.0375,.00625,2105376],[.2,-.10938,.025,.00625,2105376],[.30938,-.10938,.03125,.00625,2105376],[.36562,-.10938,.03125,.00625,2105376],[.43438,-.10938,.03125,.00625,2105376],[-.37812,-.11563,.03125,.00625,2105376],[-.32188,-.11563,.03125,.00625,2105376],[-.24063,-.11563,.03125,.00625,2105376],[-.12187,-.11563,.03125,.00625,2105376],[-.07812,-.11563,.03125,.00625,2105376],[.05937,-.11563,.03125,.00625,2105376],[.10312,-.11563,.03125,.00625,2105376],[.2,-.11563,.025,.00625,2105376],[.30938,-.11563,.03125,.00625,2105376],[.36562,-.11563,.03125,.00625,2105376],[.43438,-.11563,.03125,.00625,2105376],[-.37812,-.12187,.03125,.00625,2105376],[-.32188,-.12187,.03125,.00625,2105376],[-.24063,-.12187,.03125,.00625,2105376],[-.125,-.12187,.0375,.00625,2105376],[-.07812,-.12187,.03125,.00625,2105376],[.05937,-.12187,.03125,.00625,2105376],[.10625,-.12187,.0375,.00625,2105376],[.2,-.12187,.025,.00625,2105376],[.30938,-.12187,.03125,.00625,2105376],[.36562,-.12187,.03125,.00625,2105376],[.43438,-.12187,.03125,.00625,2105376],[-.37812,-.12812,.03125,.00625,2105376],[-.32188,-.12812,.03125,.00625,2105376],[-.24063,-.12812,.03125,.00625,2105376],[-.12812,-.12812,.03125,.00625,2105376],[-.07812,-.12812,.03125,.00625,2105376],[.05937,-.12812,.03125,.00625,2105376],[.1125,-.12812,.0375,.00625,2105376],[.2,-.12812,.025,.00625,2105376],[.30938,-.12812,.03125,.00625,2105376],[.36562,-.12812,.03125,.00625,2105376],[.43438,-.12812,.03125,.00625,2105376],[-.4875,-.13437,.025,.00625,2105376],[-.37812,-.13437,.03125,.00625,2105376],[-.32188,-.13437,.03125,.00625,2105376],[-.2375,-.13437,.0375,.00625,2105376],[-.12812,-.13437,.03125,.00625,2105376],[-.075,-.13437,.0375,.00625,2105376],[.05937,-.13437,.03125,.00625,2105376],[.11875,-.13437,.0375,.00625,2105376],[.2,-.13437,.025,.00625,2105376],[.30625,-.13437,.0375,.00625,2105376],[.36562,-.13437,.03125,.00625,2105376],[.43438,-.13437,.03125,.00625,2105376],[-.4875,-.14062,.025,.00625,2105376],[-.37812,-.14062,.03125,.00625,2105376],[-.32188,-.14062,.03125,.00625,2105376],[-.23438,-.14062,.03125,.00625,2105376],[-.12812,-.14062,.03125,.00625,2105376],[-.07187,-.14062,.03125,.00625,2105376],[.05937,-.14062,.03125,.00625,2105376],[.12187,-.14062,.03125,.00625,2105376],[.2,-.14062,.025,.00625,2105376],[.30312,-.14062,.03125,.00625,2105376],[.36562,-.14062,.03125,.00625,2105376],[.43438,-.14062,.03125,.00625,2105376],[-.4875,-.14688,.025,.00625,2105376],[-.37812,-.14688,.03125,.00625,2105376],[-.32188,-.14688,.03125,.00625,2105376],[-.23438,-.14688,.03125,.00625,2105376],[-.12812,-.14688,.03125,.00625,2105376],[-.07187,-.14688,.03125,.00625,2105376],[.05937,-.14688,.03125,.00625,2105376],[.125,-.14688,.0375,.00625,2105376],[.2,-.14688,.025,.00625,2105376],[.3,-.14688,.0375,.00625,2105376],[.36562,-.14688,.03125,.00625,2105376],[.43438,-.14688,.03125,.00625,2105376],[-.4875,-.15313,.025,.00625,2105376],[-.37812,-.15313,.03125,.00625,2105376],[-.32188,-.15313,.03125,.00625,2105376],[-.23125,-.15313,.0375,.00625,2105376],[-.13437,-.15313,.03125,.00625,2105376],[-.06875,-.15313,.0375,.00625,2105376],[.05937,-.15313,.03125,.00625,2105376],[.13125,-.15313,.0375,.00625,2105376],[.2,-.15313,.025,.00625,2105376],[.3,-.15313,.0375,.00625,2105376],[.36562,-.15313,.03125,.00625,2105376],[.43438,-.15313,.03125,.00625,2105376],[-.48438,-.15937,.03125,.00625,2105376],[-.38438,-.15937,.03125,.00625,2105376],[-.31562,-.15937,.03125,.00625,2105376],[-.225,-.15937,.0375,.00625,2105376],[-.1375,-.15937,.0375,.00625,2105376],[-.0625,-.15937,.0375,.00625,2105376],[.05937,-.15937,.03125,.00625,2105376],[.13437,-.15937,.03125,.00625,2105376],[.2,-.15937,.025,.00625,2105376],[.29063,-.15937,.04375,.00625,2105376],[.36562,-.15937,.03125,.00625,2105376],[.4375,-.15937,.0375,.00625,2105376],[-.48125,-.16562,.0375,.00625,2105376],[-.39062,-.16562,.03125,.00625,2105376],[-.3125,-.16562,.0375,.00625,2105376],[-.22187,-.16562,.04375,.00625,2105376],[-.14375,-.16562,.0375,.00625,2105376],[-.05625,-.16562,.05,.00625,2105376],[.01875,-.16562,.0125,.00625,2105376],[.05937,-.16562,.03125,.00625,2105376],[.1375,-.16562,.0375,.00625,2105376],[.20312,-.16562,.03125,.00625,2105376],[.28125,-.16562,.05,.00625,2105376],[.36562,-.16562,.03125,.00625,2105376],[.44375,-.16562,.0375,.00625,2105376],[-.47187,-.17188,.05625,.00625,2105376],[-.40313,-.17188,.05625,.00625,2105376],[-.29688,-.17188,.06875,.00625,2105376],[-.18438,-.17188,.10625,.00625,2105376],[-.025,-.17188,.1,.00625,2105376],[.05937,-.17188,.03125,.00625,2105376],[.14375,-.17188,.0375,.00625,2105376],[.24375,-.17188,.1125,.00625,2105376],[.36562,-.17188,.03125,.00625,2105376],[.45937,-.17188,.06875,.00625,2105376],[-.4375,-.17813,.1,.00625,2105376],[-.29375,-.17813,.0625,.00625,2105376],[-.18438,-.17813,.09375,.00625,2105376],[-.02187,-.17813,.09375,.00625,2105376],[.05937,-.17813,.03125,.00625,2105376],[.14688,-.17813,.03125,.00625,2105376],[.24063,-.17813,.10625,.00625,2105376],[.36562,-.17813,.03125,.00625,2105376],[.4625,-.17813,.0625,.00625,2105376],[-.43438,-.18438,.08125,.00625,2105376],[-.29063,-.18438,.05625,.00625,2105376],[-.18125,-.18438,.075,.00625,2105376],[-.01562,-.18438,.08125,.00625,2105376],[.05937,-.18438,.03125,.00625,2105376],[.15313,-.18438,.03125,.00625,2105376],[.23438,-.18438,.09375,.00625,2105376],[.36562,-.18438,.03125,.00625,2105376],[.46563,-.18438,.05625,.00625,2105376],[-.4375,-.19062,.05,.00625,2105376],[-.28437,-.19062,.04375,.00625,2105376],[-.18125,-.19062,.05,.00625,2105376],[-.01562,-.19062,.05625,.00625,2105376],[.05937,-.19062,.03125,.00625,2105376],[.15625,-.19062,.0375,.00625,2105376],[.2375,-.19062,.0625,.00625,2105376],[.36562,-.19062,.03125,.00625,2105376],[.46875,-.19062,.0375,.00625,2105376]]},"telkom-id":{ratio:.24375,spans:[[.39062,.11875,.00625,.00625,14688288],[.39062,.1125,.01875,.00625,14688288],[.3875,.10625,.025,.00625,14688288],[.33437,.1,.00625,.00625,14688288],[.3875,.1,.025,.00625,14688288],[.45312,.1,.01875,.00625,14688288],[.33125,.09375,.0125,.00625,14688288],[.38438,.09375,.03125,.00625,14688288],[.45,.09375,.025,.00625,14688288],[.33437,.0875,.01875,.00625,14688288],[.38125,.0875,.025,.00625,14688288],[.44375,.0875,.025,.00625,14688288],[.33125,.08125,.025,.00625,14688288],[.37812,.08125,.03125,.00625,14688288],[.44062,.08125,.03125,.00625,14688288],[.33125,.075,.025,.00625,14688288],[.37812,.075,.03125,.00625,14688288],[.43438,.075,.03125,.00625,14688288],[.33125,.06875,.025,.00625,14688288],[.375,.06875,.0375,.00625,14688288],[.43125,.06875,.0375,.00625,14688288],[.33125,.0625,.025,.00625,14688288],[.375,.0625,.0375,.00625,14688288],[.425,.0625,.0375,.00625,14688288],[.37812,.05625,.11875,.00625,14688288],[.32188,.05,.00625,.00625,14688256],[.32812,.05,.00625,.00625,14680064],[.34375,.05,.025,.00625,14688256],[.35938,.05,.00625,.00625,14680064],[.36562,.05,.00625,.00625,14688256],[.40313,.05,.06875,.00625,14688288],[.4875,.05,.025,.00625,14688288],[.32188,.04375,.00625,.00625,14704704],[.32812,.04375,.00625,.00625,14712960],[.33437,.04375,.00625,.00625,14721184],[.34063,.04375,.00625,.00625,14729408],[.34687,.04375,.00625,.00625,14729376],[.35313,.04375,.00625,.00625,14721184],[.35938,.04375,.00625,.00625,14712960],[.36562,.04375,.00625,.00625,14696512],[.375,.04375,.0125,.00625,14688256],[.40625,.04375,.05,.00625,14688288],[.48125,.04375,.0375,.00625,14688288],[.31562,.0375,.00625,.00625,10518688],[.34375,.0375,.05,.00625,14737632],[.37188,.0375,.00625,.00625,14729408],[.37812,.0375,.00625,.00625,14704736],[.3875,.0375,.0125,.00625,14688256],[.4125,.0375,.0375,.00625,14688288],[.47187,.0375,.04375,.00625,14688288],[.30625,.03125,.0125,.00625,6316128],[.31562,.03125,.00625,.00625,8421504],[.35,.03125,.0625,.00625,14737632],[.38438,.03125,.00625,.00625,14729376],[.39062,.03125,.00625,.00625,14688288],[.39687,.03125,.00625,.00625,14688256],[.44375,.03125,.0875,.00625,14688288],[.30625,.025,.025,.00625,6316128],[.325,.025,.0125,.00625,14737632],[.3375,.025,.0125,.00625,14729408],[.36875,.025,.05,.00625,14737632],[.39687,.025,.00625,.00625,14696512],[.40313,.025,.00625,.00625,14688256],[.44375,.025,.075,.00625,14688288],[.30312,.01875,.03125,.00625,6316128],[.32188,.01875,.00625,.00625,12607584],[.32812,.01875,.00625,.00625,14688288],[.3375,.01875,.0125,.00625,14688256],[.34687,.01875,.00625,.00625,14688288],[.35313,.01875,.00625,.00625,14696512],[.35938,.01875,.00625,.00625,14712960],[.38125,.01875,.0375,.00625,14737632],[.40313,.01875,.00625,.00625,14688288],[.40937,.01875,.00625,.00625,14688256],[.44375,.01875,.0625,.00625,14688288],[-.39062,.0125,.00625,.00625,0],[-.36875,.0125,.0125,.00625,0],[-.04063,.0125,.00625,.00625,0],[.29375,.0125,.025,.00625,6316128],[.3375,.0125,.025,.00625,14688288],[.35313,.0125,.00625,.00625,14688256],[.35938,.0125,.00625,.00625,14680064],[.36562,.0125,.00625,.00625,14696512],[.37188,.0125,.00625,.00625,14729408],[.3875,.0125,.025,.00625,14737632],[.40313,.0125,.00625,.00625,14729376],[.40937,.0125,.00625,.00625,14688256],[.4375,.0125,.05,.00625,14688288],[-.47187,.00625,.05625,.00625,0],[-.39062,.00625,.00625,.00625,0],[-.36875,.00625,.0125,.00625,0],[-.1625,.00625,.0125,.00625,0],[-.04375,.00625,.0125,.00625,0],[.2875,.00625,.025,.00625,6316128],[.34375,.00625,.0375,.00625,14688288],[.36562,.00625,.00625,.00625,14688256],[.37188,.00625,.00625,.00625,14688288],[.39062,.00625,.03125,.00625,14737632],[.40937,.00625,.00625,.00625,14704736],[.41563,.00625,.00625,.00625,14688256],[.4375,.00625,.0375,.00625,14688288],[-.46875,0,.0125,.00625,0],[-.39062,0,.00625,.00625,0],[-.36875,0,.0125,.00625,0],[-.1625,0,.0125,.00625,0],[-.04375,0,.0125,.00625,0],[.2875,0,.025,.00625,6316128],[.35,0,.0375,.00625,14688288],[.37188,0,.00625,.00625,14688256],[.37812,0,.00625,.00625,14704704],[.39375,0,.025,.00625,14737632],[.40937,0,.00625,.00625,14729408],[.41563,0,.00625,.00625,14688256],[.43125,0,.025,.00625,14688288],[-.46875,-.00625,.0125,.00625,0],[-.425,-.00625,.025,.00625,0],[-.39062,-.00625,.00625,.00625,0],[-.36875,-.00625,.0125,.00625,0],[-.33437,-.00625,.00625,.00625,0],[-.3,-.00625,.025,.00625,0],[-.2625,-.00625,.0125,.00625,0],[-.24063,-.00625,.01875,.00625,0],[-.20938,-.00625,.01875,.00625,0],[-.1625,-.00625,.0125,.00625,0],[-.11875,-.00625,.0125,.00625,0],[-.06563,-.00625,.01875,.00625,0],[-.04375,-.00625,.0125,.00625,0],[-.00313,-.00625,.01875,.00625,0],[.05625,-.00625,.0125,.00625,0],[.10938,-.00625,.01875,.00625,0],[.15937,-.00625,.01875,.00625,0],[.19062,-.00625,.00625,.00625,0],[.22812,-.00625,.01875,.00625,0],[.28437,-.00625,.01875,.00625,6316128],[.35313,-.00625,.04375,.00625,14688288],[.37812,-.00625,.00625,.00625,14688256],[.38438,-.00625,.00625,.00625,14729408],[.4,-.00625,.025,.00625,14737632],[.41563,-.00625,.00625,.00625,14696480],[.42188,-.00625,.00625,.00625,14688256],[.43125,-.00625,.0125,.00625,14688288],[-.46875,-.0125,.0125,.00625,0],[-.425,-.0125,.0375,.00625,0],[-.39062,-.0125,.00625,.00625,0],[-.36875,-.0125,.0125,.00625,0],[-.34063,-.0125,.01875,.00625,0],[-.30312,-.0125,.04375,.00625,0],[-.23125,-.0125,.075,.00625,0],[-.1625,-.0125,.0125,.00625,0],[-.12187,-.0125,.04375,.00625,0],[-.05937,-.0125,.04375,.00625,0],[-.00313,-.0125,.04375,.00625,0],[.05312,-.0125,.04375,.00625,0],[.10938,-.0125,.03125,.00625,0],[.15937,-.0125,.03125,.00625,0],[.19062,-.0125,.00625,.00625,0],[.225,-.0125,.0375,.00625,0],[.28125,-.0125,.025,.00625,6316128],[.35625,-.0125,.0375,.00625,14688288],[.37812,-.0125,.00625,.00625,14680064],[.38438,-.0125,.00625,.00625,14712960],[.4,-.0125,.025,.00625,14737632],[.41563,-.0125,.00625,.00625,14704736],[.42188,-.0125,.00625,.00625,14688256],[.42812,-.0125,.00625,.00625,14688288],[-.46875,-.01875,.0125,.00625,0],[-.44375,-.01875,.0125,.00625,0],[-.40937,-.01875,.00625,.00625,0],[-.39062,-.01875,.00625,.00625,0],[-.36875,-.01875,.0125,.00625,0],[-.34687,-.01875,.01875,.00625,0],[-.31875,-.01875,.0125,.00625,0],[-.28125,-.01875,.0125,.00625,0],[-.2625,-.01875,.0125,.00625,0],[-.23125,-.01875,.0125,.00625,0],[-.19375,-.01875,.0125,.00625,0],[-.1625,-.01875,.0125,.00625,0],[-.1375,-.01875,.0125,.00625,0],[-.10312,-.01875,.00625,.00625,0],[-.08125,-.01875,.0125,.00625,0],[-.04375,-.01875,.0125,.00625,0],[-.02187,-.01875,.00625,.00625,0],[.01562,-.01875,.00625,.00625,0],[.0375,-.01875,.0125,.00625,0],[.07187,-.01875,.00625,.00625,0],[.09375,-.01875,.0125,.00625,0],[.125,-.01875,.0125,.00625,0],[.14375,-.01875,.0125,.00625,0],[.19062,-.01875,.00625,.00625,0],[.24375,-.01875,.0125,.00625,0],[.28125,-.01875,.025,.00625,6316128],[.35938,-.01875,.03125,.00625,14688288],[.37812,-.01875,.00625,.00625,14688256],[.38438,-.01875,.00625,.00625,14704736],[.4,-.01875,.025,.00625,14737632],[.41563,-.01875,.00625,.00625,14712960],[.42188,-.01875,.00625,.00625,14688256],[.42812,-.01875,.00625,.00625,14688288],[-.46875,-.025,.0125,.00625,0],[-.44375,-.025,.0125,.00625,0],[-.40937,-.025,.01875,.00625,0],[-.39062,-.025,.00625,.00625,0],[-.35938,-.025,.03125,.00625,0],[-.325,-.025,.0125,.00625,0],[-.28125,-.025,.0125,.00625,0],[-.2625,-.025,.0125,.00625,0],[-.22812,-.025,.00625,.00625,0],[-.19375,-.025,.0125,.00625,0],[-.1625,-.025,.0125,.00625,0],[-.1375,-.025,.0125,.00625,0],[-.10312,-.025,.00625,.00625,0],[-.08438,-.025,.00625,.00625,0],[-.04375,-.025,.0125,.00625,0],[-.025,-.025,.0125,.00625,0],[.01875,-.025,.0125,.00625,0],[.0375,-.025,.0125,.00625,0],[.07187,-.025,.00625,.00625,0],[.09062,-.025,.00625,.00625,0],[.12812,-.025,.00625,.00625,0],[.15,-.025,.0125,.00625,0],[.19062,-.025,.00625,.00625,0],[.23438,-.025,.03125,.00625,0],[.28125,-.025,.025,.00625,6316128],[.3625,-.025,.025,.00625,14688288],[.37812,-.025,.00625,.00625,14688256],[.38438,-.025,.00625,.00625,14704736],[.4,-.025,.025,.00625,14737632],[.41563,-.025,.00625,.00625,14712960],[.42188,-.025,.00625,.00625,14688256],[.42812,-.025,.00625,.00625,14688288],[-.46875,-.03125,.0125,.00625,0],[-.42812,-.03125,.04375,.00625,0],[-.39062,-.03125,.00625,.00625,0],[-.35938,-.03125,.03125,.00625,0],[-.325,-.03125,.0125,.00625,0],[-.28125,-.03125,.0125,.00625,0],[-.2625,-.03125,.0125,.00625,0],[-.23125,-.03125,.0125,.00625,0],[-.19375,-.03125,.0125,.00625,0],[-.1625,-.03125,.0125,.00625,0],[-.1375,-.03125,.0125,.00625,0],[-.10312,-.03125,.00625,.00625,0],[-.08438,-.03125,.00625,.00625,0],[-.04375,-.03125,.0125,.00625,0],[-.025,-.03125,.0125,.00625,0],[.01875,-.03125,.0125,.00625,0],[.0375,-.03125,.0125,.00625,0],[.07187,-.03125,.00625,.00625,0],[.10938,-.03125,.04375,.00625,0],[.1625,-.03125,.025,.00625,0],[.19062,-.03125,.00625,.00625,0],[.22812,-.03125,.04375,.00625,0],[.28125,-.03125,.025,.00625,6316128],[.36562,-.03125,.01875,.00625,14688288],[.37812,-.03125,.00625,.00625,14680064],[.38438,-.03125,.00625,.00625,14721152],[.4,-.03125,.025,.00625,14737632],[.41563,-.03125,.00625,.00625,14712928],[.42188,-.03125,.00625,.00625,14680064],[.44688,-.03125,.04375,.00625,14688288],[-.46875,-.0375,.0125,.00625,0],[-.44375,-.0375,.0125,.00625,0],[-.39062,-.0375,.00625,.00625,0],[-.36875,-.0375,.0125,.00625,0],[-.34375,-.0375,.0125,.00625,0],[-.32188,-.0375,.00625,.00625,0],[-.28125,-.0375,.0125,.00625,0],[-.2625,-.0375,.0125,.00625,0],[-.22812,-.0375,.00625,.00625,0],[-.19375,-.0375,.0125,.00625,0],[-.1625,-.0375,.0125,.00625,0],[-.1375,-.0375,.0125,.00625,0],[-.10312,-.0375,.00625,.00625,0],[-.08438,-.0375,.00625,.00625,0],[-.04375,-.0375,.0125,.00625,0],[-.025,-.0375,.0125,.00625,0],[.01875,-.0375,.0125,.00625,0],[.0375,-.0375,.0125,.00625,0],[.07187,-.0375,.00625,.00625,0],[.09062,-.0375,.00625,.00625,0],[.16875,-.0375,.0125,.00625,0],[.19062,-.0375,.00625,.00625,0],[.20938,-.0375,.00625,.00625,0],[.24375,-.0375,.0125,.00625,0],[.28125,-.0375,.025,.00625,6316128],[.37188,-.0375,.01875,.00625,14688288],[.38438,-.0375,.00625,.00625,14737600],[.4,-.0375,.025,.00625,14737632],[.41563,-.0375,.00625,.00625,14704704],[.42188,-.0375,.00625,.00625,14688256],[.45312,-.0375,.05625,.00625,14688288],[-.46875,-.04375,.0125,.00625,0],[-.44375,-.04375,.0125,.00625,0],[-.40937,-.04375,.00625,.00625,0],[-.39062,-.04375,.00625,.00625,0],[-.36875,-.04375,.0125,.00625,0],[-.34375,-.04375,.0125,.00625,0],[-.31875,-.04375,.0125,.00625,0],[-.2875,-.04375,.0125,.00625,0],[-.2625,-.04375,.0125,.00625,0],[-.23125,-.04375,.0125,.00625,0],[-.19375,-.04375,.0125,.00625,0],[-.1625,-.04375,.0125,.00625,0],[-.1375,-.04375,.0125,.00625,0],[-.10312,-.04375,.00625,.00625,0],[-.08125,-.04375,.0125,.00625,0],[-.04688,-.04375,.01875,.00625,0],[-.01875,-.04375,.0125,.00625,0],[.0125,-.04375,.0125,.00625,0],[.0375,-.04375,.0125,.00625,0],[.07187,-.04375,.00625,.00625,0],[.09375,-.04375,.0125,.00625,0],[.12812,-.04375,.00625,.00625,0],[.14062,-.04375,.00625,.00625,0],[.17188,-.04375,.00625,.00625,0],[.19062,-.04375,.00625,.00625,0],[.20938,-.04375,.00625,.00625,0],[.24375,-.04375,.0125,.00625,0],[.2875,-.04375,.025,.00625,6316128],[.37812,-.04375,.00625,.00625,14712960],[.39687,-.04375,.03125,.00625,14737632],[.44688,-.04375,.06875,.00625,14688288],[-.46875,-.05,.0125,.00625,0],[-.425,-.05,.0375,.00625,0],[-.39062,-.05,.00625,.00625,0],[-.36875,-.05,.0125,.00625,0],[-.3375,-.05,.0125,.00625,0],[-.30312,-.05,.03125,.00625,0],[-.2625,-.05,.0125,.00625,0],[-.22812,-.05,.00625,.00625,0],[-.19375,-.05,.0125,.00625,0],[-.1625,-.05,.0125,.00625,0],[-.1375,-.05,.0125,.00625,0],[-.10312,-.05,.00625,.00625,0],[-.05937,-.05,.04375,.00625,0],[-.00313,-.05,.03125,.00625,0],[.0375,-.05,.0125,.00625,0],[.07187,-.05,.00625,.00625,0],[.1125,-.05,.0375,.00625,0],[.15625,-.05,.0375,.00625,0],[.19062,-.05,.00625,.00625,0],[.22812,-.05,.04375,.00625,0],[.29063,-.05,.03125,.00625,6316128],[.37812,-.05,.00625,.00625,6324352],[.38438,-.05,.00625,.00625,10526880],[.39062,-.05,.00625,.00625,12632256],[.4,-.05,.0125,.00625,14737632],[.40937,-.05,.00625,.00625,14721184],[.41563,-.05,.00625,.00625,14688256],[.44375,-.05,.05,.00625,14688288],[-.06563,-.05625,.00625,.00625,0],[-.00313,-.05625,.00625,.00625,0],[.1125,-.05625,.0125,.00625,0],[.15937,-.05625,.00625,.00625,0],[.22187,-.05625,.00625,.00625,0],[.29688,-.05625,.03125,.00625,6316128],[.38438,-.05625,.03125,.00625,6316128],[.40313,-.05625,.00625,.00625,8421504],[.40937,-.05625,.00625,.00625,14696512],[.41563,-.05625,.00625,.00625,14688256],[.43438,-.05625,.03125,.00625,14688288],[.30312,-.0625,.04375,.00625,6316128],[.37812,-.0625,.04375,.00625,6316128],[.34375,-.06875,.1125,.00625,6316128],[.34375,-.075,.1,.00625,6316128],[.34063,-.08125,.08125,.00625,6316128],[.34063,-.0875,.05625,.00625,6316128],[-.49688,-.1,.00625,.00625,0],[-.475,-.1,.0125,.00625,0],[-.45312,-.1,.00625,.00625,0],[-.39062,-.1,.00625,.00625,0],[-.375,-.1,.0125,.00625,0],[-.34063,-.1,.00625,.00625,0],[-.30625,-.1,.0125,.00625,0],[-.2125,-.1,.0125,.00625,0],[-.1875,-.1,.0125,.00625,0],[-.16562,-.1,.00625,.00625,0],[-.14375,-.1,.0125,.00625,0],[-.11563,-.1,.00625,.00625,0],[-.49688,-.10625,.00625,.00625,0],[-.48438,-.10625,.00625,.00625,0],[-.4625,-.10625,.0125,.00625,0],[-.42188,-.10625,.01875,.00625,0],[-.40313,-.10625,.00625,.00625,0],[-.38125,-.10625,.0125,.00625,0],[-.35938,-.10625,.00625,.00625,0],[-.34063,-.10625,.00625,.00625,0],[-.27813,-.10625,.00625,.00625,0],[-.24375,-.10625,.0125,.00625,0],[-.21563,-.10625,.00625,.00625,0],[-.17813,-.10625,.00625,.00625,0],[-.15937,-.10625,.00625,.00625,0],[-.13437,-.10625,.00625,.00625,0],[-.11563,-.10625,.00625,.00625,0],[-.49688,-.1125,.00625,.00625,0],[-.45937,-.1125,.00625,.00625,0],[-.42812,-.1125,.00625,.00625,0],[-.41563,-.1125,.00625,.00625,0],[-.35,-.1125,.0125,.00625,0],[-.27813,-.1125,.00625,.00625,0],[-.25938,-.1125,.00625,.00625,0],[-.22812,-.1125,.00625,.00625,0],[-.17188,-.1125,.00625,.00625,0],[-.12812,-.1125,.00625,.00625,0],[-.11563,-.1125,.00625,.00625,0]]},"telkom-uni":{ratio:1.2222222222222223,spans:[[-.18889,.60556,.04444,.01111,14688288],[.26111,.60556,.05556,.01111,10493984],[-.11667,.59444,.18889,.01111,14688288],[.17778,.59444,.17778,.01111,10493984],[.27222,.59444,.01111,.01111,12591136],[.28333,.59444,.01111,.01111,10493984],[-.1,.58333,.22222,.01111,14688288],[.17778,.58333,.22222,.01111,10493984],[-.09444,.57222,.23333,.01111,14688288],[.05,.57222,.01111,.01111,10493984],[.06111,.57222,.01111,.01111,12591136],[.17778,.57222,.22222,.01111,10493984],[-.08889,.56111,.24444,.01111,14688288],[.16111,.56111,.25556,.01111,10493984],[-.08889,.55,.24444,.01111,14688288],[.16111,.55,.25556,.01111,10493984],[-.08889,.53889,.24444,.01111,14688288],[.16111,.53889,.25556,.01111,10493984],[-.08889,.52778,.24444,.01111,14688288],[.16111,.52778,.25556,.01111,10493984],[-.08889,.51667,.24444,.01111,14688288],[.16111,.51667,.25556,.01111,10493984],[-.08889,.50556,.24444,.01111,14688288],[.16111,.50556,.25556,.01111,10493984],[-.08889,.49444,.24444,.01111,14688288],[.16111,.49444,.25556,.01111,10493984],[-.08889,.48333,.24444,.01111,14688288],[.15,.48333,.23333,.01111,10493984],[.27222,.48333,.01111,.01111,12591136],[.28333,.48333,.01111,.01111,10493984],[-.08889,.47222,.24444,.01111,14688288],[.16111,.47222,.25556,.01111,10493984],[-.02222,.46111,.11111,.01111,14688288],[.08889,.46111,.11111,.01111,10493984],[.00556,.45,.05556,.01111,14688288],[.06111,.45,.05556,.01111,10493984],[.01667,.43889,.03333,.01111,14688288],[.05,.43889,.03333,.01111,10493984],[.02222,.42778,.02222,.01111,14688288],[.04444,.42778,.02222,.01111,10493984],[.02778,.41667,.01111,.01111,14688288],[.03889,.41667,.01111,.01111,12591136],[-.13889,.31667,.14444,.01111,8421504],[.21667,.31667,.14444,.01111,8421504],[-.13889,.30556,.14444,.01111,8421504],[.21111,.30556,.15556,.01111,8421504],[-.13333,.29444,.15556,.01111,8421504],[.20556,.29444,.16667,.01111,8421504],[-.13333,.28333,.15556,.01111,8421504],[.20556,.28333,.16667,.01111,8421504],[-.13333,.27222,.15556,.01111,8421504],[.20556,.27222,.16667,.01111,8421504],[-.13333,.26111,.15556,.01111,8421504],[.20556,.26111,.16667,.01111,8421504],[-.13333,.25,.15556,.01111,8421504],[.20556,.25,.16667,.01111,8421504],[-.13333,.23889,.15556,.01111,8421504],[.20556,.23889,.16667,.01111,8421504],[-.13333,.22778,.15556,.01111,8421504],[.20556,.22778,.16667,.01111,8421504],[-.13333,.21667,.15556,.01111,8421504],[.20556,.21667,.16667,.01111,8421504],[-.13333,.20556,.15556,.01111,8421504],[.20556,.20556,.16667,.01111,8421504],[-.13333,.19444,.15556,.01111,8421504],[.20556,.19444,.16667,.01111,8421504],[-.13333,.18333,.15556,.01111,8421504],[.20556,.18333,.16667,.01111,8421504],[-.13333,.17222,.15556,.01111,8421504],[.20556,.17222,.16667,.01111,8421504],[-.13333,.16111,.15556,.01111,8421504],[.20556,.16111,.16667,.01111,8421504],[-.13333,.15,.15556,.01111,8421504],[.20556,.15,.16667,.01111,8421504],[-.13333,.13889,.15556,.01111,8421504],[.20556,.13889,.16667,.01111,8421504],[-.13333,.12778,.15556,.01111,8421504],[.20556,.12778,.16667,.01111,8421504],[-.13333,.11667,.15556,.01111,8421504],[.20556,.11667,.16667,.01111,8421504],[-.13333,.10556,.15556,.01111,8421504],[-.05,.10556,.01111,.01111,6316128],[.2,.10556,.15556,.01111,8421504],[-.13333,.09444,.15556,.01111,8421504],[-.05,.09444,.01111,.01111,6316128],[.11667,.09444,.01111,.01111,6316128],[.2,.09444,.15556,.01111,8421504],[-.13333,.08333,.15556,.01111,8421504],[-.05,.08333,.01111,.01111,6316128],[-.03889,.08333,.01111,.01111,4210752],[.11667,.08333,.01111,.01111,6316128],[.2,.08333,.15556,.01111,8421504],[-.13333,.07222,.15556,.01111,8421504],[-.04444,.07222,.02222,.01111,6316128],[.11111,.07222,.02222,.01111,6316128],[.2,.07222,.15556,.01111,8421504],[-.12778,.06111,.14444,.01111,8421504],[-.05,.06111,.01111,.01111,6316128],[-.03889,.06111,.01111,.01111,4210784],[-.02222,.06111,.02222,.01111,6316128],[.10556,.06111,.03333,.01111,6316128],[.2,.06111,.15556,.01111,8421504],[-.12778,.05,.14444,.01111,8421504],[-.05,.05,.01111,.01111,6316128],[-.03889,.05,.01111,.01111,4210784],[-.01111,.05,.04444,.01111,6316128],[.08333,.05,.03333,.01111,6316128],[.10556,.05,.01111,.01111,4210784],[.11667,.05,.01111,.01111,6316128],[.19444,.05,.14444,.01111,8421504],[-.12778,.03889,.14444,.01111,8421504],[-.05,.03889,.01111,.01111,6316128],[-.03889,.03889,.01111,.01111,4210784],[0,.03889,.06667,.01111,6316128],[.03889,.03889,.01111,.01111,4210784],[.07222,.03889,.05556,.01111,6316128],[.10556,.03889,.01111,.01111,4210784],[.11667,.03889,.01111,.01111,6316128],[.19444,.03889,.14444,.01111,8421504],[-.12222,.02778,.13333,.01111,8421504],[-.05,.02778,.01111,.01111,6316128],[-.03889,.02778,.01111,.01111,4210784],[-.02222,.02778,.02222,.01111,6316128],[.00556,.02778,.03333,.01111,4210784],[.03889,.02778,.03333,.01111,6316128],[.06667,.02778,.02222,.01111,4210784],[.08889,.02778,.02222,.01111,6316128],[.10556,.02778,.01111,.01111,4210784],[.11667,.02778,.01111,.01111,6316128],[.19444,.02778,.14444,.01111,8421504],[-.12222,.01667,.13333,.01111,8421504],[-.05,.01667,.01111,.01111,6316128],[-.03889,.01667,.01111,.01111,4210784],[.03333,.01667,.13333,.01111,6316128],[.10556,.01667,.01111,.01111,4210784],[.11667,.01667,.01111,.01111,6316128],[.18889,.01667,.13333,.01111,8421504],[-.11667,.00556,.12222,.01111,8421504],[-.05,.00556,.01111,.01111,6316128],[-.03889,.00556,.01111,.01111,4210784],[.03333,.00556,.13333,.01111,6316128],[.10556,.00556,.01111,.01111,4210784],[.11667,.00556,.01111,.01111,6316128],[.18333,.00556,.12222,.01111,8421504],[-.11667,-.00556,.12222,.01111,8421504],[-.05,-.00556,.01111,.01111,6316128],[-.03889,-.00556,.01111,.01111,4210784],[.03333,-.00556,.13333,.01111,6316128],[.10556,-.00556,.01111,.01111,4210784],[.11667,-.00556,.01111,.01111,6316128],[.18333,-.00556,.12222,.01111,8421504],[-.11111,-.01667,.11111,.01111,8421504],[-.05,-.01667,.01111,.01111,6316128],[-.03889,-.01667,.01111,.01111,4210784],[.03333,-.01667,.13333,.01111,6316128],[.10556,-.01667,.01111,.01111,4210784],[.11667,-.01667,.01111,.01111,6316128],[.17778,-.01667,.11111,.01111,8421504],[-.10556,-.02778,.1,.01111,8421504],[-.05,-.02778,.01111,.01111,6316128],[-.03889,-.02778,.01111,.01111,4210784],[.03333,-.02778,.13333,.01111,6316128],[.10556,-.02778,.01111,.01111,4210784],[.11667,-.02778,.01111,.01111,6316128],[.17222,-.02778,.1,.01111,8421504],[-.1,-.03889,.08889,.01111,8421504],[-.05,-.03889,.01111,.01111,6316128],[-.03889,-.03889,.01111,.01111,4210784],[.03333,-.03889,.13333,.01111,6316128],[.10556,-.03889,.01111,.01111,4210784],[.11667,-.03889,.01111,.01111,6316128],[.16667,-.03889,.08889,.01111,8421504],[-.09444,-.05,.07778,.01111,8421504],[-.05,-.05,.01111,.01111,6316128],[-.03889,-.05,.01111,.01111,4210784],[.03333,-.05,.13333,.01111,6316128],[.10556,-.05,.01111,.01111,4210784],[.11667,-.05,.01111,.01111,6316128],[.16111,-.05,.07778,.01111,8421504],[-.08889,-.06111,.06667,.01111,8421504],[-.05,-.06111,.01111,.01111,6316128],[-.03889,-.06111,.01111,.01111,4210784],[.03333,-.06111,.13333,.01111,6316128],[.10556,-.06111,.01111,.01111,4210784],[.11667,-.06111,.01111,.01111,6316128],[.15556,-.06111,.06667,.01111,8421504],[-.08333,-.07222,.05556,.01111,8421504],[-.05,-.07222,.01111,.01111,6316128],[-.03889,-.07222,.01111,.01111,4210784],[.03333,-.07222,.13333,.01111,6316128],[.10556,-.07222,.01111,.01111,4210784],[.11667,-.07222,.01111,.01111,6316128],[.15,-.07222,.05556,.01111,8421504],[-.07222,-.08333,.03333,.01111,8421504],[-.05,-.08333,.01111,.01111,6316128],[-.03889,-.08333,.01111,.01111,4210784],[.03333,-.08333,.13333,.01111,6316128],[.10556,-.08333,.01111,.01111,4210784],[.11667,-.08333,.01111,.01111,6316128],[.13889,-.08333,.03333,.01111,8421504],[-.06111,-.09444,.01111,.01111,8421504],[-.02778,-.09444,.05556,.01111,6316128],[.00556,-.09444,.01111,.01111,4210784],[.03333,-.09444,.04444,.01111,6316128],[.06111,-.09444,.01111,.01111,4210784],[.07222,-.09444,.01111,.01111,6316128],[.08333,-.09444,.01111,.01111,4210784],[.10556,-.09444,.03333,.01111,6316128],[.13333,-.09444,.02222,.01111,8421504],[.03333,-.10556,.15556,.01111,6316128],[.03333,-.11667,.06667,.01111,6316128],[-.41667,-.20556,.16667,.01111,2105376],[-.13333,-.20556,.04444,.01111,2105376],[-.04444,-.20556,.04444,.01111,2105376],[-.41111,-.21667,.17778,.01111,2105376],[-.13333,-.21667,.04444,.01111,2105376],[-.04444,-.21667,.04444,.01111,2105376],[-.41111,-.22778,.17778,.01111,2105376],[-.13333,-.22778,.04444,.01111,2105376],[-.04444,-.22778,.04444,.01111,2105376],[-.41111,-.23889,.04444,.01111,2105376],[-.13333,-.23889,.04444,.01111,2105376],[-.04444,-.23889,.04444,.01111,2105376],[-.41111,-.25,.04444,.01111,2105376],[-.13333,-.25,.04444,.01111,2105376],[-.04444,-.25,.04444,.01111,2105376],[-.41111,-.26111,.04444,.01111,2105376],[-.26667,-.26111,.11111,.01111,2105376],[-.13333,-.26111,.04444,.01111,2105376],[-.04444,-.26111,.04444,.01111,2105376],[.05556,-.26111,.04444,.01111,2105376],[.17222,-.26111,.1,.01111,2105376],[.38333,-.26111,.18889,.01111,2105376],[-.41111,-.27222,.04444,.01111,2105376],[-.26667,-.27222,.13333,.01111,2105376],[-.13333,-.27222,.04444,.01111,2105376],[-.04444,-.27222,.04444,.01111,2105376],[.04444,-.27222,.04444,.01111,2105376],[.17778,-.27222,.13333,.01111,2105376],[.38889,-.27222,.2,.01111,2105376],[-.41111,-.28333,.04444,.01111,2105376],[-.26111,-.28333,.14444,.01111,2105376],[-.13333,-.28333,.04444,.01111,2105376],[-.04444,-.28333,.04444,.01111,2105376],[.03333,-.28333,.04444,.01111,2105376],[.17222,-.28333,.14444,.01111,2105376],[.39444,-.28333,.21111,.01111,2105376],[-.41111,-.29444,.04444,.01111,2105376],[-.31111,-.29444,.04444,.01111,2105376],[-.21111,-.29444,.04444,.01111,2105376],[-.13333,-.29444,.04444,.01111,2105376],[-.04444,-.29444,.04444,.01111,2105376],[.02222,-.29444,.04444,.01111,2105376],[.12778,-.29444,.05556,.01111,2105376],[.22222,-.29444,.04444,.01111,2105376],[.31111,-.29444,.04444,.01111,2105376],[.39444,-.29444,.05556,.01111,2105376],[.47222,-.29444,.05556,.01111,2105376],[-.41111,-.30556,.04444,.01111,2105376],[-.31111,-.30556,.04444,.01111,2105376],[-.21111,-.30556,.04444,.01111,2105376],[-.13333,-.30556,.04444,.01111,2105376],[-.04444,-.30556,.04444,.01111,2105376],[.01667,-.30556,.05556,.01111,2105376],[.12222,-.30556,.04444,.01111,2105376],[.22222,-.30556,.04444,.01111,2105376],[.31111,-.30556,.04444,.01111,2105376],[.38889,-.30556,.04444,.01111,2105376],[.47778,-.30556,.04444,.01111,2105376],[-.41111,-.31667,.04444,.01111,2105376],[-.31111,-.31667,.04444,.01111,2105376],[-.21667,-.31667,.05556,.01111,2105376],[-.13333,-.31667,.04444,.01111,2105376],[-.04444,-.31667,.04444,.01111,2105376],[.01111,-.31667,.04444,.01111,2105376],[.12222,-.31667,.04444,.01111,2105376],[.22222,-.31667,.04444,.01111,2105376],[.31111,-.31667,.04444,.01111,2105376],[.39444,-.31667,.05556,.01111,2105376],[.47778,-.31667,.04444,.01111,2105376],[-.41111,-.32778,.04444,.01111,2105376],[-.26111,-.32778,.14444,.01111,2105376],[-.13333,-.32778,.04444,.01111,2105376],[-.02222,-.32778,.08889,.01111,2105376],[.12222,-.32778,.04444,.01111,2105376],[.22222,-.32778,.04444,.01111,2105376],[.31111,-.32778,.04444,.01111,2105376],[.39444,-.32778,.05556,.01111,2105376],[.47778,-.32778,.04444,.01111,2105376],[-.41111,-.33889,.04444,.01111,2105376],[-.26111,-.33889,.14444,.01111,2105376],[-.13333,-.33889,.04444,.01111,2105376],[-.01667,-.33889,.1,.01111,2105376],[.12222,-.33889,.04444,.01111,2105376],[.22222,-.33889,.04444,.01111,2105376],[.31111,-.33889,.04444,.01111,2105376],[.39444,-.33889,.05556,.01111,2105376],[.47778,-.33889,.04444,.01111,2105376],[-.41111,-.35,.04444,.01111,2105376],[-.26667,-.35,.13333,.01111,2105376],[-.13333,-.35,.04444,.01111,2105376],[-.04444,-.35,.04444,.01111,2105376],[.01111,-.35,.04444,.01111,2105376],[.12222,-.35,.04444,.01111,2105376],[.22222,-.35,.04444,.01111,2105376],[.31111,-.35,.04444,.01111,2105376],[.39444,-.35,.05556,.01111,2105376],[.47778,-.35,.04444,.01111,2105376],[-.41111,-.36111,.04444,.01111,2105376],[-.31111,-.36111,.04444,.01111,2105376],[-.13333,-.36111,.04444,.01111,2105376],[-.04444,-.36111,.04444,.01111,2105376],[.01667,-.36111,.05556,.01111,2105376],[.12222,-.36111,.04444,.01111,2105376],[.22222,-.36111,.04444,.01111,2105376],[.31111,-.36111,.04444,.01111,2105376],[.39444,-.36111,.05556,.01111,2105376],[.47778,-.36111,.04444,.01111,2105376],[-.41111,-.37222,.04444,.01111,2105376],[-.31111,-.37222,.04444,.01111,2105376],[-.13333,-.37222,.04444,.01111,2105376],[-.04444,-.37222,.04444,.01111,2105376],[.02778,-.37222,.05556,.01111,2105376],[.12222,-.37222,.04444,.01111,2105376],[.22222,-.37222,.04444,.01111,2105376],[.31111,-.37222,.04444,.01111,2105376],[.39444,-.37222,.05556,.01111,2105376],[.47778,-.37222,.04444,.01111,2105376],[-.41111,-.38333,.04444,.01111,2105376],[-.30556,-.38333,.05556,.01111,2105376],[-.13333,-.38333,.04444,.01111,2105376],[-.04444,-.38333,.04444,.01111,2105376],[.03333,-.38333,.04444,.01111,2105376],[.12778,-.38333,.05556,.01111,2105376],[.21667,-.38333,.05556,.01111,2105376],[.31111,-.38333,.04444,.01111,2105376],[.39444,-.38333,.05556,.01111,2105376],[.47778,-.38333,.04444,.01111,2105376],[-.41111,-.39444,.04444,.01111,2105376],[-.26111,-.39444,.14444,.01111,2105376],[-.13333,-.39444,.04444,.01111,2105376],[-.04444,-.39444,.04444,.01111,2105376],[.03889,-.39444,.05556,.01111,2105376],[.17222,-.39444,.14444,.01111,2105376],[.31111,-.39444,.04444,.01111,2105376],[.38889,-.39444,.04444,.01111,2105376],[.47778,-.39444,.04444,.01111,2105376],[-.41111,-.40556,.04444,.01111,2105376],[-.25556,-.40556,.13333,.01111,2105376],[-.13333,-.40556,.04444,.01111,2105376],[-.04444,-.40556,.04444,.01111,2105376],[.05,-.40556,.05556,.01111,2105376],[.17222,-.40556,.12222,.01111,2105376],[.31111,-.40556,.04444,.01111,2105376],[.39444,-.40556,.05556,.01111,2105376],[.47778,-.40556,.04444,.01111,2105376],[-.41111,-.41667,.04444,.01111,2105376],[-.25,-.41667,.12222,.01111,2105376],[-.12778,-.41667,.03333,.01111,2105376],[-.05,-.41667,.03333,.01111,2105376],[.05556,-.41667,.04444,.01111,2105376],[.17222,-.41667,.1,.01111,2105376],[.31111,-.41667,.04444,.01111,2105376],[.39444,-.41667,.03333,.01111,2105376],[.47778,-.41667,.04444,.01111,2105376],[-.42222,-.46111,.02222,.01111,2105376],[-.35,-.46111,.01111,.01111,2105376],[-.17778,-.46111,.02222,.01111,2105376],[.27778,-.46111,.02222,.01111,2105376],[.34444,-.46111,.02222,.01111,2105376],[-.42222,-.47222,.02222,.01111,2105376],[-.35,-.47222,.01111,.01111,4202528],[-.33889,-.47222,.01111,.01111,2105376],[-.17778,-.47222,.02222,.01111,2105376],[.27778,-.47222,.02222,.01111,2105376],[.34444,-.47222,.02222,.01111,2105376],[-.42222,-.48333,.02222,.01111,2105376],[-.34444,-.48333,.02222,.01111,2105376],[.34444,-.48333,.02222,.01111,2105376],[-.42222,-.49444,.02222,.01111,2105376],[-.34444,-.49444,.02222,.01111,2105376],[-.26667,-.49444,.06667,.01111,2105376],[-.17778,-.49444,.02222,.01111,2105376],[-.13889,-.49444,.01111,.01111,2105376],[-.12778,-.49444,.01111,.01111,4202528],[-.11667,-.49444,.01111,.01111,2105376],[-.05556,-.49444,.02222,.01111,2105376],[.01111,-.49444,.06667,.01111,2105376],[.11667,-.49444,.05556,.01111,2105376],[.2,-.49444,.06667,.01111,2105376],[.27778,-.49444,.02222,.01111,2105376],[.31667,-.49444,.01111,.01111,2105376],[.32778,-.49444,.01111,.01111,4202528],[.35,-.49444,.03333,.01111,2105376],[.37222,-.49444,.01111,.01111,4202528],[.38333,-.49444,.01111,.01111,2105376],[.43333,-.49444,.02222,.01111,2105376],[.48889,-.49444,.02222,.01111,2105376],[-.42222,-.50556,.02222,.01111,2105376],[-.34444,-.50556,.02222,.01111,2105376],[-.28333,-.50556,.03333,.01111,2105376],[-.23889,-.50556,.03333,.01111,2105376],[-.17778,-.50556,.02222,.01111,2105376],[-.12222,-.50556,.02222,.01111,2105376],[-.06667,-.50556,.02222,.01111,2105376],[-.01111,-.50556,.02222,.01111,2105376],[.03889,-.50556,.03333,.01111,2105376],[.10556,-.50556,.03333,.01111,2105376],[.17778,-.50556,.02222,.01111,2105376],[.27778,-.50556,.02222,.01111,2105376],[.35,-.50556,.03333,.01111,2105376],[.43333,-.50556,.02222,.01111,2105376],[.48889,-.50556,.02222,.01111,2105376],[-.42222,-.51667,.02222,.01111,2105376],[-.34444,-.51667,.02222,.01111,2105376],[-.28889,-.51667,.02222,.01111,2105376],[-.23333,-.51667,.02222,.01111,2105376],[-.17778,-.51667,.02222,.01111,2105376],[-.12222,-.51667,.02222,.01111,2105376],[-.06667,-.51667,.02222,.01111,2105376],[-.01111,-.51667,.02222,.01111,2105376],[.04444,-.51667,.02222,.01111,2105376],[.1,-.51667,.02222,.01111,2105376],[.17222,-.51667,.03333,.01111,2105376],[.27778,-.51667,.02222,.01111,2105376],[.34444,-.51667,.02222,.01111,2105376],[.43333,-.51667,.02222,.01111,2105376],[.48889,-.51667,.02222,.01111,2105376],[-.42222,-.52778,.02222,.01111,2105376],[-.34444,-.52778,.02222,.01111,2105376],[-.28889,-.52778,.02222,.01111,2105376],[-.23333,-.52778,.02222,.01111,2105376],[-.17778,-.52778,.02222,.01111,2105376],[-.11667,-.52778,.03333,.01111,2105376],[-.06667,-.52778,.02222,.01111,2105376],[.01667,-.52778,.07778,.01111,2105376],[.1,-.52778,.02222,.01111,2105376],[.2,-.52778,.06667,.01111,2105376],[.27778,-.52778,.02222,.01111,2105376],[.34444,-.52778,.02222,.01111,2105376],[.43333,-.52778,.02222,.01111,2105376],[.48889,-.52778,.02222,.01111,2105376],[-.42222,-.53889,.02222,.01111,2105376],[-.34444,-.53889,.02222,.01111,2105376],[-.28889,-.53889,.02222,.01111,2105376],[-.23333,-.53889,.02222,.01111,2105376],[-.17778,-.53889,.02222,.01111,2105376],[-.11111,-.53889,.02222,.01111,2105376],[-.07778,-.53889,.02222,.01111,2105376],[.01111,-.53889,.06667,.01111,2105376],[.1,-.53889,.02222,.01111,2105376],[.20556,-.53889,.05556,.01111,2105376],[.27778,-.53889,.02222,.01111,2105376],[.34444,-.53889,.02222,.01111,2105376],[.43333,-.53889,.02222,.01111,2105376],[.48889,-.53889,.02222,.01111,2105376],[-.42222,-.55,.02222,.01111,2105376],[-.35,-.55,.03333,.01111,2105376],[-.28889,-.55,.02222,.01111,2105376],[-.23333,-.55,.02222,.01111,2105376],[-.17778,-.55,.02222,.01111,2105376],[-.09444,-.55,.05556,.01111,2105376],[-.01111,-.55,.02222,.01111,2105376],[.1,-.55,.02222,.01111,2105376],[.22778,-.55,.03333,.01111,2105376],[.27778,-.55,.02222,.01111,2105376],[.34444,-.55,.02222,.01111,2105376],[.43333,-.55,.02222,.01111,2105376],[.48889,-.55,.02222,.01111,2105376],[-.38889,-.56111,.08889,.01111,2105376],[-.28889,-.56111,.02222,.01111,2105376],[-.23333,-.56111,.02222,.01111,2105376],[-.17778,-.56111,.02222,.01111,2105376],[-.08889,-.56111,.04444,.01111,2105376],[.01111,-.56111,.06667,.01111,2105376],[.09444,-.56111,.01111,.01111,4202528],[.10556,-.56111,.01111,.01111,2105376],[.2,-.56111,.06667,.01111,2105376],[.27778,-.56111,.02222,.01111,2105376],[.36111,-.56111,.05556,.01111,2105376],[.46111,-.56111,.07778,.01111,2105376],[-.38333,-.57222,.07778,.01111,2105376],[-.28889,-.57222,.02222,.01111,2105376],[-.23333,-.57222,.02222,.01111,2105376],[-.17778,-.57222,.02222,.01111,2105376],[-.09444,-.57222,.03333,.01111,2105376],[.01667,-.57222,.05556,.01111,2105376],[.09444,-.57222,.01111,.01111,2105376],[.19444,-.57222,.05556,.01111,2105376],[.27778,-.57222,.02222,.01111,2105376],[.36667,-.57222,.04444,.01111,2105376],[.46667,-.57222,.06667,.01111,2105376],[.48889,-.58333,.02222,.01111,2105376],[.46667,-.59444,.06667,.01111,2105376],[.45556,-.60556,.06667,.01111,2105376]]},"kb-bank":{ratio:1,spans:[[0,.49545,1,.00909,14737632],[0,.48636,1,.00909,14737632],[0,.47727,1,.00909,14737632],[0,.46818,1,.00909,14737632],[0,.45909,1,.00909,14737632],[0,.45,1,.00909,14737632],[0,.44091,1,.00909,14737632],[0,.43182,1,.00909,14737632],[0,.42273,1,.00909,14737632],[0,.41364,1,.00909,14737632],[0,.40455,1,.00909,14737632],[0,.39545,1,.00909,14737632],[0,.38636,1,.00909,14737632],[0,.37727,1,.00909,14737632],[0,.36818,1,.00909,14737632],[0,.35909,1,.00909,14737632],[0,.35,1,.00909,14737632],[0,.34091,1,.00909,14737632],[0,.33182,1,.00909,14737632],[0,.32273,1,.00909,14737632],[0,.31364,1,.00909,14737632],[0,.30455,1,.00909,14737632],[0,.29545,1,.00909,14737632],[0,.28636,1,.00909,14737632],[0,.27727,1,.00909,14737632],[0,.26818,1,.00909,14737632],[0,.25909,1,.00909,14737632],[0,.25,1,.00909,14737632],[0,.24091,1,.00909,14737632],[0,.23182,1,.00909,14737632],[0,.22273,1,.00909,14737632],[0,.21364,1,.00909,14737632],[0,.20455,1,.00909,14737632],[0,.19545,1,.00909,14737632],[0,.18636,1,.00909,14737632],[0,.17727,1,.00909,14737632],[0,.16818,1,.00909,14737632],[0,.15909,1,.00909,14737632],[0,.15,1,.00909,14737632],[0,.14091,1,.00909,14737632],[0,.13182,1,.00909,14737632],[0,.12273,1,.00909,14737632],[0,.11364,1,.00909,14737632],[0,.10455,1,.00909,14737632],[0,.09545,1,.00909,14737632],[0,.08636,1,.00909,14737632],[0,.07727,1,.00909,14737632],[-.44091,.06818,.11818,.00909,14737632],[-.37727,.06818,.00909,.00909,14737600],[.06364,.06818,.87273,.00909,14737632],[-.44545,.05909,.10909,.00909,14737632],[-.38636,.05909,.00909,.00909,14721088],[-.37727,.05909,.00909,.00909,14721056],[-.35,.05909,.04545,.00909,14737632],[-.32273,.05909,.00909,.00909,14737568],[-.31364,.05909,.00909,.00909,14729344],[.09545,.05909,.80909,.00909,14737632],[-.44545,.05,.10909,.00909,14737632],[-.38636,.05,.00909,.00909,14721024],[-.37727,.05,.00909,.00909,14729312],[-.35455,.05,.03636,.00909,14737632],[-.33182,.05,.00909,.00909,14729280],[-.32273,.05,.00909,.00909,14721024],[-.31364,.05,.00909,.00909,14729312],[-.26364,.05,.09091,.00909,14737632],[-.21364,.05,.00909,.00909,12632256],[-.18636,.05,.04545,.00909,14737632],[-.15455,.05,.01818,.00909,12632256],[-.13636,.05,.01818,.00909,14737632],[-.1,.05,.05455,.00909,12632256],[-.04091,.05,.06364,.00909,14737632],[-.00455,.05,.00909,.00909,14729408],[.02273,.05,.04545,.00909,12632256],[.1,.05,.10909,.00909,14737632],[.15909,.05,.00909,.00909,12632256],[.26364,.05,.2,.00909,14737632],[.36818,.05,.00909,.00909,12632256],[.43636,.05,.12727,.00909,14737632],[-.47273,.04091,.05455,.00909,14737632],[-.44091,.04091,.00909,.00909,14737600],[-.41818,.04091,.03636,.00909,14737632],[-.39545,.04091,.00909,.00909,14737568],[-.38636,.04091,.00909,.00909,14721024],[-.37727,.04091,.00909,.00909,14729344],[-.36364,.04091,.01818,.00909,14737632],[-.35,.04091,.00909,.00909,14737568],[-.33636,.04091,.01818,.00909,14721024],[-.32273,.04091,.00909,.00909,14737568],[-.27273,.04091,.09091,.00909,14737632],[-.22273,.04091,.00909,.00909,10526880],[-.21364,.04091,.00909,.00909,6316096],[-.19091,.04091,.03636,.00909,14737632],[-.16818,.04091,.00909,.00909,10526848],[-.15909,.04091,.00909,.00909,6307904],[-.15,.04091,.00909,.00909,10526880],[-.13636,.04091,.01818,.00909,14737632],[-.12273,.04091,.00909,.00909,8413280],[-.11364,.04091,.00909,.00909,6316096],[-.09545,.04091,.02727,.00909,8421472],[-.07727,.04091,.00909,.00909,8413280],[-.06818,.04091,.00909,.00909,6316096],[-.05909,.04091,.00909,.00909,10518656],[-.03182,.04091,.04545,.00909,14737632],[-.00455,.04091,.00909,.00909,8421504],[.00455,.04091,.00909,.00909,6307904],[.02727,.04091,.03636,.00909,6316128],[.05,.04091,.00909,.00909,6316096],[.05909,.04091,.00909,.00909,12632224],[.10455,.04091,.08182,.00909,14737632],[.15,.04091,.00909,.00909,12632256],[.15909,.04091,.00909,.00909,6307904],[.16818,.04091,.00909,.00909,14737600],[.26818,.04091,.19091,.00909,14737632],[.36818,.04091,.00909,.00909,6316096],[.37727,.04091,.00909,.00909,10526848],[.44091,.04091,.11818,.00909,14737632],[-.47273,.03182,.05455,.00909,14737632],[-.44091,.03182,.00909,.00909,14721056],[-.43182,.03182,.00909,.00909,14721024],[-.42273,.03182,.00909,.00909,14729344],[-.40909,.03182,.01818,.00909,14737632],[-.39545,.03182,.00909,.00909,14729344],[-.38636,.03182,.00909,.00909,14721024],[-.37727,.03182,.00909,.00909,14737568],[-.36818,.03182,.00909,.00909,14737600],[-.35909,.03182,.00909,.00909,14721056],[-.35,.03182,.00909,.00909,14721024],[-.34091,.03182,.00909,.00909,14729312],[-.28182,.03182,.10909,.00909,14737632],[-.22273,.03182,.00909,.00909,10526880],[-.21364,.03182,.00909,.00909,6316128],[-.19545,.03182,.02727,.00909,14737632],[-.17727,.03182,.00909,.00909,8421504],[-.16818,.03182,.00909,.00909,6316096],[-.15909,.03182,.00909,.00909,12632256],[-.14091,.03182,.02727,.00909,14737632],[-.12273,.03182,.00909,.00909,8413280],[-.11364,.03182,.00909,.00909,10518656],[-.09091,.03182,.03636,.00909,14737632],[-.06818,.03182,.00909,.00909,12632256],[-.05909,.03182,.00909,.00909,6307904],[-.05,.03182,.00909,.00909,12632256],[-.02727,.03182,.03636,.00909,14737632],[-.00455,.03182,.00909,.00909,8421504],[.00455,.03182,.00909,.00909,6316128],[.02727,.03182,.03636,.00909,14737632],[.05,.03182,.00909,.00909,8421504],[.05909,.03182,.00909,.00909,6316128],[.10455,.03182,.08182,.00909,14737632],[.15,.03182,.00909,.00909,12632256],[.15909,.03182,.00909,.00909,6316096],[.33182,.03182,.33636,.00909,14737632],[-.47273,.02273,.05455,.00909,14737632],[-.44091,.02273,.00909,.00909,14737600],[-.43182,.02273,.00909,.00909,14729280],[-.42273,.02273,.00909,.00909,14721024],[-.41364,.02273,.00909,.00909,14721056],[-.40455,.02273,.00909,.00909,14737568],[-.39545,.02273,.00909,.00909,14729312],[-.38636,.02273,.00909,.00909,14721024],[-.37727,.02273,.00909,.00909,14729280],[-.36818,.02273,.00909,.00909,14721024],[-.35909,.02273,.00909,.00909,14729280],[-.35,.02273,.00909,.00909,14737600],[-.33636,.02273,.01818,.00909,14737632],[-.31818,.02273,.01818,.00909,14729344],[-.26818,.02273,.08182,.00909,14737632],[-.22273,.02273,.00909,.00909,10526880],[-.21364,.02273,.00909,.00909,6316096],[-.2,.02273,.01818,.00909,14737632],[-.18636,.02273,.00909,.00909,6316128],[-.17727,.02273,.00909,.00909,8413280],[-.15,.02273,.04545,.00909,14737632],[-.12273,.02273,.00909,.00909,8413280],[-.11364,.02273,.00909,.00909,10518656],[-.08636,.02273,.04545,.00909,14737632],[-.05909,.02273,.00909,.00909,6307904],[-.05,.02273,.00909,.00909,12632224],[-.02727,.02273,.03636,.00909,14737632],[-.00455,.02273,.00909,.00909,8421504],[.00455,.02273,.00909,.00909,6316128],[.02727,.02273,.03636,.00909,14737632],[.05,.02273,.00909,.00909,10526880],[.05909,.02273,.00909,.00909,6316096],[.06818,.02273,.00909,.00909,14737632],[.07727,.02273,.00909,.00909,12632256],[.08636,.02273,.00909,.00909,6316128],[.09545,.02273,.00909,.00909,14737600],[.10909,.02273,.01818,.00909,14737632],[.12273,.02273,.00909,.00909,10526880],[.13182,.02273,.00909,.00909,8413280],[.14091,.02273,.00909,.00909,14737632],[.15,.02273,.00909,.00909,12632256],[.15909,.02273,.00909,.00909,6307904],[.16818,.02273,.00909,.00909,14737600],[.18182,.02273,.01818,.00909,14737632],[.19545,.02273,.00909,.00909,10518656],[.20455,.02273,.00909,.00909,6316128],[.21364,.02273,.00909,.00909,12632256],[.22273,.02273,.00909,.00909,14737632],[.23182,.02273,.00909,.00909,10526880],[.24091,.02273,.00909,.00909,6316128],[.25,.02273,.00909,.00909,6316096],[.25909,.02273,.00909,.00909,6316128],[.26818,.02273,.00909,.00909,12632256],[.28182,.02273,.01818,.00909,14737632],[.30455,.02273,.02727,.00909,8421504],[.32273,.02273,.00909,.00909,6316096],[.33182,.02273,.00909,.00909,6316128],[.34091,.02273,.00909,.00909,10526880],[.35455,.02273,.01818,.00909,14737632],[.36818,.02273,.00909,.00909,8421504],[.37727,.02273,.00909,.00909,12624032],[.38636,.02273,.00909,.00909,14737632],[.4,.02273,.01818,.00909,10518656],[.41364,.02273,.00909,.00909,8421504],[.42273,.02273,.00909,.00909,6316128],[.43182,.02273,.00909,.00909,8413280],[.44091,.02273,.00909,.00909,12632256],[.47273,.02273,.05455,.00909,14737632],[-.46364,.01364,.07273,.00909,14737632],[-.42273,.01364,.00909,.00909,14737568],[-.41364,.01364,.00909,.00909,14721056],[-.39545,.01364,.02727,.00909,14721024],[-.37727,.01364,.00909,.00909,14721056],[-.36818,.01364,.00909,.00909,14737568],[-.34545,.01364,.03636,.00909,14737632],[-.32273,.01364,.00909,.00909,14721056],[-.31364,.01364,.00909,.00909,14729280],[-.26818,.01364,.08182,.00909,14737632],[-.22273,.01364,.00909,.00909,10526880],[-.21364,.01364,.00909,.00909,6316128],[-.20455,.01364,.00909,.00909,12632224],[-.19545,.01364,.00909,.00909,6316128],[-.18636,.01364,.00909,.00909,10518656],[-.15455,.01364,.05455,.00909,14737632],[-.12273,.01364,.00909,.00909,8413280],[-.11364,.01364,.00909,.00909,8421504],[-.10455,.01364,.00909,.00909,14737600],[-.09091,.01364,.01818,.00909,14729408],[-.07727,.01364,.00909,.00909,12632256],[-.06818,.01364,.00909,.00909,10518656],[-.05909,.01364,.00909,.00909,8421472],[-.03182,.01364,.04545,.00909,14737632],[-.00455,.01364,.00909,.00909,8421504],[.00455,.01364,.00909,.00909,6316128],[.01364,.01364,.00909,.00909,14729408],[.02727,.01364,.01818,.00909,14737632],[.04091,.01364,.00909,.00909,12632256],[.05,.01364,.00909,.00909,8413280],[.05909,.01364,.00909,.00909,10526848],[.06818,.01364,.00909,.00909,14737632],[.07727,.01364,.00909,.00909,12632256],[.08636,.01364,.00909,.00909,6307904],[.09545,.01364,.00909,.00909,12632256],[.10909,.01364,.01818,.00909,14737632],[.12273,.01364,.00909,.00909,10526880],[.13182,.01364,.00909,.00909,6316096],[.14091,.01364,.00909,.00909,14737632],[.15,.01364,.00909,.00909,12632256],[.15909,.01364,.00909,.00909,6307904],[.17273,.01364,.01818,.00909,14737632],[.18636,.01364,.00909,.00909,8421472],[.19545,.01364,.00909,.00909,6316096],[.20455,.01364,.00909,.00909,12632256],[.21364,.01364,.00909,.00909,14737632],[.22273,.01364,.00909,.00909,10526880],[.23182,.01364,.00909,.00909,6307904],[.24091,.01364,.00909,.00909,10526880],[.25,.01364,.00909,.00909,12632256],[.25909,.01364,.00909,.00909,8421504],[.26818,.01364,.00909,.00909,6307904],[.27727,.01364,.00909,.00909,12632256],[.28636,.01364,.00909,.00909,14737632],[.29545,.01364,.00909,.00909,8421472],[.30455,.01364,.00909,.00909,6316096],[.31364,.01364,.00909,.00909,10526880],[.32273,.01364,.00909,.00909,12632256],[.33182,.01364,.00909,.00909,10526848],[.34091,.01364,.00909,.00909,6307904],[.35,.01364,.00909,.00909,12632256],[.35909,.01364,.00909,.00909,14737632],[.36818,.01364,.00909,.00909,6316096],[.37727,.01364,.00909,.00909,10526848],[.38636,.01364,.00909,.00909,14737632],[.39545,.01364,.00909,.00909,8421472],[.40455,.01364,.00909,.00909,6307904],[.41364,.01364,.00909,.00909,10526848],[.42273,.01364,.00909,.00909,12632256],[.43182,.01364,.00909,.00909,8421472],[.44091,.01364,.00909,.00909,6316096],[.47273,.01364,.05455,.00909,14737632],[-.45455,.00455,.09091,.00909,14737632],[-.40455,.00455,.00909,.00909,14721056],[-.39091,.00455,.01818,.00909,14721024],[-.37727,.00455,.00909,.00909,14729312],[-.35,.00455,.04545,.00909,14737632],[-.32273,.00455,.00909,.00909,14721056],[-.31364,.00455,.00909,.00909,14729312],[-.30455,.00455,.00909,.00909,14729344],[-.29091,.00455,.01818,.00909,14721056],[-.27727,.00455,.00909,.00909,14729312],[-.25,.00455,.04545,.00909,14737632],[-.22273,.00455,.00909,.00909,10526880],[-.21364,.00455,.00909,.00909,6316128],[-.20455,.00455,.00909,.00909,8421504],[-.19545,.00455,.00909,.00909,6307904],[-.18636,.00455,.00909,.00909,12632256],[-.15455,.00455,.05455,.00909,14737632],[-.12273,.00455,.00909,.00909,8421472],[-.11364,.00455,.00909,.00909,6316128],[-.09545,.00455,.02727,.00909,8413280],[-.07727,.00455,.00909,.00909,6316128],[-.06818,.00455,.00909,.00909,6316096],[-.05909,.00455,.00909,.00909,12632256],[-.03182,.00455,.04545,.00909,14737632],[-.00455,.00455,.00909,.00909,8421504],[.00455,.00455,.00909,.00909,6316096],[.01364,.00455,.00909,.00909,6316128],[.02273,.00455,.00909,.00909,6316096],[.03182,.00455,.00909,.00909,6316128],[.04545,.00455,.01818,.00909,6316096],[.05909,.00455,.00909,.00909,12632256],[.06818,.00455,.00909,.00909,14737632],[.07727,.00455,.00909,.00909,12632256],[.08636,.00455,.00909,.00909,6316096],[.09545,.00455,.00909,.00909,14729408],[.10909,.00455,.01818,.00909,14737632],[.12273,.00455,.00909,.00909,10526880],[.13182,.00455,.00909,.00909,6316096],[.14091,.00455,.00909,.00909,14737632],[.15,.00455,.00909,.00909,12632256],[.15909,.00455,.00909,.00909,6316096],[.16818,.00455,.00909,.00909,12632256],[.17727,.00455,.00909,.00909,8421504],[.18636,.00455,.00909,.00909,6316128],[.19545,.00455,.00909,.00909,14737600],[.20909,.00455,.01818,.00909,14737632],[.22273,.00455,.00909,.00909,6316128],[.23182,.00455,.00909,.00909,10518656],[.25,.00455,.02727,.00909,14737632],[.26818,.00455,.00909,.00909,8413280],[.27727,.00455,.00909,.00909,8421504],[.28636,.00455,.00909,.00909,14737632],[.29545,.00455,.00909,.00909,8413280],[.30455,.00455,.00909,.00909,8421504],[.32273,.00455,.02727,.00909,14737632],[.34091,.00455,.00909,.00909,6316128],[.35,.00455,.00909,.00909,10526848],[.35909,.00455,.00909,.00909,14737632],[.36818,.00455,.00909,.00909,6316128],[.37727,.00455,.00909,.00909,10526880],[.38636,.00455,.00909,.00909,14737632],[.4,.00455,.01818,.00909,8421472],[.42273,.00455,.02727,.00909,14737632],[.44091,.00455,.00909,.00909,6316096],[.45,.00455,.00909,.00909,12624032],[.47727,.00455,.04545,.00909,14737632],[-.46364,-.00455,.07273,.00909,14737632],[-.42273,-.00455,.00909,.00909,14737568],[-.41364,-.00455,.00909,.00909,14721056],[-.40455,-.00455,.00909,.00909,14729280],[-.39545,-.00455,.00909,.00909,14721088],[-.38182,-.00455,.01818,.00909,14721024],[-.36818,-.00455,.00909,.00909,14721056],[-.35909,-.00455,.00909,.00909,14737600],[-.34091,-.00455,.02727,.00909,14737632],[-.32273,-.00455,.00909,.00909,14721056],[-.31364,-.00455,.00909,.00909,14721024],[-.30455,-.00455,.00909,.00909,14721056],[-.29091,-.00455,.01818,.00909,14737568],[-.27727,-.00455,.00909,.00909,14721024],[-.26818,-.00455,.00909,.00909,14729280],[-.24545,-.00455,.03636,.00909,14737632],[-.22273,-.00455,.00909,.00909,10526880],[-.21364,-.00455,.00909,.00909,6316096],[-.20455,-.00455,.00909,.00909,14737632],[-.19545,-.00455,.00909,.00909,10526880],[-.18636,-.00455,.00909,.00909,6307904],[-.17727,-.00455,.00909,.00909,10526880],[-.15,-.00455,.04545,.00909,14737632],[-.12273,-.00455,.00909,.00909,8413280],[-.11364,-.00455,.00909,.00909,8421504],[-.09091,-.00455,.03636,.00909,14737632],[-.06818,-.00455,.00909,.00909,12632224],[-.05909,-.00455,.00909,.00909,6316096],[-.05,-.00455,.00909,.00909,12624032],[-.02727,-.00455,.03636,.00909,14737632],[-.00455,-.00455,.00909,.00909,8421504],[.00455,-.00455,.00909,.00909,6316128],[.01364,-.00455,.00909,.00909,14737600],[.02727,-.00455,.01818,.00909,14737632],[.04091,-.00455,.00909,.00909,12632256],[.05,-.00455,.00909,.00909,8421504],[.05909,-.00455,.00909,.00909,6316096],[.06818,-.00455,.00909,.00909,14737632],[.07727,-.00455,.00909,.00909,12632256],[.08636,-.00455,.00909,.00909,6307904],[.09545,-.00455,.00909,.00909,14729408],[.10909,-.00455,.01818,.00909,14737632],[.12273,-.00455,.00909,.00909,10526880],[.13182,-.00455,.00909,.00909,6316096],[.14091,-.00455,.00909,.00909,14737632],[.15,-.00455,.00909,.00909,12632256],[.15909,-.00455,.00909,.00909,6316096],[.16818,-.00455,.00909,.00909,8421472],[.17727,-.00455,.00909,.00909,6307904],[.18636,-.00455,.00909,.00909,12632256],[.20455,-.00455,.02727,.00909,14737632],[.22273,-.00455,.00909,.00909,6316096],[.23182,-.00455,.00909,.00909,12624032],[.25,-.00455,.02727,.00909,14737632],[.26818,-.00455,.00909,.00909,10518656],[.27727,-.00455,.00909,.00909,8413280],[.28636,-.00455,.00909,.00909,14737632],[.29545,-.00455,.00909,.00909,8413280],[.30455,-.00455,.00909,.00909,8421504],[.32273,-.00455,.02727,.00909,14737632],[.34091,-.00455,.00909,.00909,8421472],[.35,-.00455,.00909,.00909,8421504],[.35909,-.00455,.00909,.00909,14737632],[.36818,-.00455,.00909,.00909,6316128],[.37727,-.00455,.00909,.00909,10526880],[.38636,-.00455,.00909,.00909,14737632],[.39545,-.00455,.00909,.00909,8413280],[.40455,-.00455,.00909,.00909,8421504],[.42273,-.00455,.02727,.00909,14737632],[.44091,-.00455,.00909,.00909,6316096],[.45,-.00455,.00909,.00909,10526880],[.47727,-.00455,.04545,.00909,14737632],[-.46818,-.01364,.06364,.00909,14737632],[-.43182,-.01364,.00909,.00909,14729280],[-.42273,-.01364,.00909,.00909,14721056],[-.41364,-.01364,.00909,.00909,14729376],[-.40455,-.01364,.00909,.00909,14737632],[-.39545,-.01364,.00909,.00909,14729312],[-.38636,-.01364,.00909,.00909,14721024],[-.37727,-.01364,.00909,.00909,14737568],[-.36818,-.01364,.00909,.00909,14721056],[-.35909,-.01364,.00909,.00909,14721024],[-.35,-.01364,.00909,.00909,14729344],[-.33636,-.01364,.01818,.00909,14737632],[-.31818,-.01364,.01818,.00909,14721024],[-.29545,-.01364,.02727,.00909,14737632],[-.27273,-.01364,.01818,.00909,14721056],[-.24545,-.01364,.03636,.00909,14737632],[-.22273,-.01364,.00909,.00909,10526880],[-.21364,-.01364,.00909,.00909,6316096],[-.2,-.01364,.01818,.00909,14737632],[-.18636,-.01364,.00909,.00909,10526880],[-.17727,-.01364,.00909,.00909,6307904],[-.16818,-.01364,.00909,.00909,10526880],[-.14545,-.01364,.03636,.00909,14737632],[-.12273,-.01364,.00909,.00909,8413280],[-.11364,-.01364,.00909,.00909,10518656],[-.08636,-.01364,.04545,.00909,14737632],[-.05455,-.01364,.01818,.00909,8421472],[-.02727,-.01364,.03636,.00909,14737632],[-.00455,-.01364,.00909,.00909,8421504],[.00455,-.01364,.00909,.00909,6316128],[.03182,-.01364,.04545,.00909,14737632],[.05909,-.01364,.00909,.00909,6307904],[.07273,-.01364,.01818,.00909,12632256],[.08636,-.01364,.00909,.00909,6307904],[.09545,-.01364,.00909,.00909,14729408],[.10909,-.01364,.01818,.00909,14737632],[.12273,-.01364,.00909,.00909,10526880],[.13182,-.01364,.00909,.00909,6316096],[.14091,-.01364,.00909,.00909,14737632],[.15,-.01364,.00909,.00909,12632256],[.15909,-.01364,.00909,.00909,6316096],[.16818,-.01364,.00909,.00909,12632256],[.17727,-.01364,.00909,.00909,8421504],[.18636,-.01364,.00909,.00909,6316128],[.20455,-.01364,.02727,.00909,14737632],[.22273,-.01364,.00909,.00909,6316096],[.23182,-.01364,.00909,.00909,10526880],[.25,-.01364,.02727,.00909,14737632],[.26818,-.01364,.00909,.00909,8421504],[.27727,-.01364,.00909,.00909,8413280],[.28636,-.01364,.00909,.00909,14737632],[.29545,-.01364,.00909,.00909,8413280],[.30455,-.01364,.00909,.00909,10518656],[.32273,-.01364,.02727,.00909,14737632],[.34091,-.01364,.00909,.00909,8421472],[.35,-.01364,.00909,.00909,8421504],[.35909,-.01364,.00909,.00909,14737632],[.36818,-.01364,.00909,.00909,6316128],[.37727,-.01364,.00909,.00909,10526880],[.38636,-.01364,.00909,.00909,14737632],[.39545,-.01364,.00909,.00909,8413280],[.40455,-.01364,.00909,.00909,8421504],[.42273,-.01364,.02727,.00909,14737632],[.44091,-.01364,.00909,.00909,6316096],[.45,-.01364,.00909,.00909,10526880],[.47727,-.01364,.04545,.00909,14737632],[-.47727,-.02273,.04545,.00909,14737632],[-.45,-.02273,.00909,.00909,14737600],[-.44091,-.02273,.00909,.00909,14721056],[-.43182,-.02273,.00909,.00909,14729312],[-.41364,-.02273,.02727,.00909,14737632],[-.39545,-.02273,.00909,.00909,14729312],[-.38636,-.02273,.00909,.00909,14721024],[-.37273,-.02273,.01818,.00909,14737632],[-.35909,-.02273,.00909,.00909,14729312],[-.35,-.02273,.00909,.00909,14721024],[-.34091,-.02273,.00909,.00909,14721056],[-.33182,-.02273,.00909,.00909,14737568],[-.32273,-.02273,.00909,.00909,14729280],[-.31364,-.02273,.00909,.00909,14729344],[-.3,-.02273,.01818,.00909,14737632],[-.28636,-.02273,.00909,.00909,14729344],[-.27727,-.02273,.00909,.00909,14721024],[-.26818,-.02273,.00909,.00909,14737568],[-.24545,-.02273,.03636,.00909,14737632],[-.22273,-.02273,.00909,.00909,10526880],[-.21364,-.02273,.00909,.00909,6316128],[-.19545,-.02273,.02727,.00909,14737632],[-.17727,-.02273,.00909,.00909,12624032],[-.16818,-.02273,.00909,.00909,6307904],[-.15909,-.02273,.00909,.00909,10518656],[-.14091,-.02273,.02727,.00909,14737632],[-.12273,-.02273,.00909,.00909,8413280],[-.11364,-.02273,.00909,.00909,10518656],[-.08636,-.02273,.04545,.00909,14737632],[-.05909,-.02273,.00909,.00909,6316128],[-.05,-.02273,.00909,.00909,8421504],[-.02727,-.02273,.03636,.00909,14737632],[-.00455,-.02273,.00909,.00909,8421504],[.00455,-.02273,.00909,.00909,6316128],[.02727,-.02273,.03636,.00909,14737632],[.05,-.02273,.00909,.00909,10526880],[.05909,-.02273,.00909,.00909,6307904],[.06818,-.02273,.00909,.00909,12632256],[.07727,-.02273,.00909,.00909,14737632],[.08636,-.02273,.00909,.00909,6307904],[.09545,-.02273,.00909,.00909,10526880],[.10909,-.02273,.01818,.00909,14737632],[.12273,-.02273,.00909,.00909,8421472],[.13182,-.02273,.00909,.00909,6316128],[.14091,-.02273,.00909,.00909,14737632],[.15,-.02273,.00909,.00909,12632256],[.15909,-.02273,.00909,.00909,6316096],[.17273,-.02273,.01818,.00909,14737632],[.18636,-.02273,.00909,.00909,8413280],[.19545,-.02273,.00909,.00909,6316128],[.20909,-.02273,.01818,.00909,14737632],[.22273,-.02273,.00909,.00909,8421504],[.23182,-.02273,.00909,.00909,6316128],[.24545,-.02273,.01818,.00909,14737632],[.25909,-.02273,.00909,.00909,12632256],[.26818,-.02273,.00909,.00909,6307904],[.27727,-.02273,.00909,.00909,10526880],[.28636,-.02273,.00909,.00909,14737632],[.29545,-.02273,.00909,.00909,8421472],[.30455,-.02273,.00909,.00909,8413280],[.32273,-.02273,.02727,.00909,14737632],[.34091,-.02273,.00909,.00909,6307904],[.35,-.02273,.00909,.00909,10526880],[.35909,-.02273,.00909,.00909,14737632],[.36818,-.02273,.00909,.00909,6316128],[.37727,-.02273,.00909,.00909,10526880],[.38636,-.02273,.00909,.00909,14737632],[.39545,-.02273,.00909,.00909,8421472],[.40455,-.02273,.00909,.00909,8421504],[.42273,-.02273,.02727,.00909,14737632],[.44091,-.02273,.00909,.00909,6316096],[.45,-.02273,.00909,.00909,10526880],[.47727,-.02273,.04545,.00909,14737632],[-.45,-.03182,.1,.00909,14737632],[-.39545,-.03182,.00909,.00909,14729312],[-.38636,-.03182,.00909,.00909,14721024],[-.37727,-.03182,.00909,.00909,14737600],[-.36364,-.03182,.01818,.00909,14737632],[-.35,-.03182,.00909,.00909,14737600],[-.34091,-.03182,.00909,.00909,14729280],[-.33182,-.03182,.00909,.00909,14721024],[-.32273,-.03182,.00909,.00909,14729312],[-.31364,-.03182,.00909,.00909,14737568],[-.30455,-.03182,.00909,.00909,14729312],[-.29091,-.03182,.01818,.00909,14721056],[-.27727,-.03182,.00909,.00909,14737568],[-.25,-.03182,.04545,.00909,14737632],[-.22273,-.03182,.00909,.00909,10526880],[-.21364,-.03182,.00909,.00909,6307904],[-.19091,-.03182,.03636,.00909,14737632],[-.16818,-.03182,.00909,.00909,12632256],[-.15909,-.03182,.00909,.00909,6307904],[-.15,-.03182,.00909,.00909,8421472],[-.13636,-.03182,.01818,.00909,14737632],[-.11818,-.03182,.01818,.00909,6316128],[-.10455,-.03182,.00909,.00909,10526848],[-.09091,-.03182,.01818,.00909,10518656],[-.07727,-.03182,.00909,.00909,8421504],[-.06364,-.03182,.01818,.00909,6316128],[-.05,-.03182,.00909,.00909,14729408],[-.02727,-.03182,.03636,.00909,14737632],[-.00455,-.03182,.00909,.00909,8421504],[.00455,-.03182,.00909,.00909,6307904],[.02273,-.03182,.02727,.00909,8421504],[.04091,-.03182,.00909,.00909,8413280],[.05,-.03182,.00909,.00909,6307904],[.05909,-.03182,.00909,.00909,8421504],[.07273,-.03182,.01818,.00909,14737632],[.08636,-.03182,.00909,.00909,8421504],[.09545,-.03182,.00909,.00909,6307904],[.10455,-.03182,.00909,.00909,8421472],[.11364,-.03182,.00909,.00909,8413280],[.12727,-.03182,.01818,.00909,6316096],[.14091,-.03182,.00909,.00909,14737632],[.15,-.03182,.00909,.00909,12632256],[.15909,-.03182,.00909,.00909,6307904],[.16818,-.03182,.00909,.00909,14729408],[.18182,-.03182,.01818,.00909,14737632],[.19545,-.03182,.00909,.00909,6316128],[.20455,-.03182,.00909,.00909,6316096],[.21364,-.03182,.00909,.00909,14729408],[.22273,-.03182,.00909,.00909,14737632],[.23182,-.03182,.00909,.00909,6316128],[.24091,-.03182,.00909,.00909,6316096],[.25,-.03182,.00909,.00909,8421472],[.25909,-.03182,.00909,.00909,6316096],[.26818,-.03182,.00909,.00909,8421472],[.28182,-.03182,.01818,.00909,14737632],[.29545,-.03182,.00909,.00909,8421472],[.30455,-.03182,.00909,.00909,6316096],[.31364,-.03182,.00909,.00909,6316128],[.32273,-.03182,.00909,.00909,8421472],[.33182,-.03182,.00909,.00909,6316096],[.34091,-.03182,.00909,.00909,8413280],[.35455,-.03182,.01818,.00909,14737632],[.36818,-.03182,.00909,.00909,6316096],[.37727,-.03182,.00909,.00909,10526848],[.38636,-.03182,.00909,.00909,14737632],[.39545,-.03182,.00909,.00909,8413280],[.40455,-.03182,.00909,.00909,8421504],[.42273,-.03182,.02727,.00909,14737632],[.44091,-.03182,.00909,.00909,6307904],[.45,-.03182,.00909,.00909,10526880],[.47727,-.03182,.04545,.00909,14737632],[-.45,-.04091,.1,.00909,14737632],[-.39545,-.04091,.00909,.00909,14729344],[-.38636,-.04091,.00909,.00909,14721024],[-.37727,-.04091,.00909,.00909,14737600],[-.35455,-.04091,.03636,.00909,14737632],[-.33182,-.04091,.00909,.00909,14737568],[-.32273,-.04091,.00909,.00909,14721056],[-.31364,-.04091,.00909,.00909,14721024],[-.30455,-.04091,.00909,.00909,14729312],[-.29545,-.04091,.00909,.00909,14737568],[-.25909,-.04091,.06364,.00909,14737632],[-.22273,-.04091,.00909,.00909,12632256],[-.21364,-.04091,.00909,.00909,10526880],[-.18636,-.04091,.04545,.00909,14737632],[-.15909,-.04091,.00909,.00909,12632256],[-.15,-.04091,.00909,.00909,10526848],[-.14091,-.04091,.00909,.00909,12632256],[-.13182,-.04091,.00909,.00909,14737632],[-.12273,-.04091,.00909,.00909,12624032],[-.09545,-.04091,.04545,.00909,10526880],[-.06818,-.04091,.00909,.00909,12632224],[-.03636,-.04091,.05455,.00909,14737632],[-.00455,-.04091,.00909,.00909,12632256],[.02273,-.04091,.04545,.00909,10526880],[.05,-.04091,.00909,.00909,12632256],[.07273,-.04091,.03636,.00909,14737632],[.09545,-.04091,.00909,.00909,12632224],[.10455,-.04091,.00909,.00909,10526848],[.11818,-.04091,.01818,.00909,12632256],[.13182,-.04091,.00909,.00909,12632224],[.14545,-.04091,.01818,.00909,14737632],[.15909,-.04091,.00909,.00909,10526880],[.18182,-.04091,.03636,.00909,14737632],[.20455,-.04091,.00909,.00909,10526880],[.21364,-.04091,.00909,.00909,12624032],[.22727,-.04091,.01818,.00909,14737632],[.24091,-.04091,.00909,.00909,10526880],[.25,-.04091,.00909,.00909,10526848],[.25909,-.04091,.00909,.00909,12632224],[.27727,-.04091,.02727,.00909,14737632],[.29545,-.04091,.00909,.00909,8413280],[.30455,-.04091,.00909,.00909,10518656],[.31364,-.04091,.00909,.00909,12632256],[.32273,-.04091,.00909,.00909,10526848],[.33182,-.04091,.00909,.00909,10526880],[.35,-.04091,.02727,.00909,14737632],[.36818,-.04091,.00909,.00909,10526880],[.37727,-.04091,.00909,.00909,12632256],[.38636,-.04091,.00909,.00909,14737632],[.39545,-.04091,.00909,.00909,12624032],[.40455,-.04091,.00909,.00909,12632256],[.42273,-.04091,.02727,.00909,14737632],[.44091,-.04091,.00909,.00909,10526880],[.45,-.04091,.00909,.00909,12632256],[.47727,-.04091,.04545,.00909,14737632],[-.45,-.05,.1,.00909,14737632],[-.39545,-.05,.00909,.00909,14737600],[-.38636,-.05,.00909,.00909,14721024],[-.37727,-.05,.00909,.00909,14737568],[-.04091,-.05,.66364,.00909,14737632],[.29545,-.05,.00909,.00909,8413280],[.30455,-.05,.00909,.00909,8421504],[.40455,-.05,.19091,.00909,14737632],[-.44545,-.05909,.10909,.00909,14737632],[-.38636,-.05909,.00909,.00909,14721056],[-.37727,-.05909,.00909,.00909,14737568],[-.04091,-.05909,.66364,.00909,14737632],[.29545,-.05909,.00909,.00909,10518656],[.30455,-.05909,.00909,.00909,12632256],[.40455,-.05909,.19091,.00909,14737632],[0,-.06818,1,.00909,14737632],[0,-.07727,1,.00909,14737632],[0,-.08636,1,.00909,14737632],[0,-.09545,1,.00909,14737632],[0,-.10455,1,.00909,14737632],[0,-.11364,1,.00909,14737632],[0,-.12273,1,.00909,14737632],[0,-.13182,1,.00909,14737632],[0,-.14091,1,.00909,14737632],[0,-.15,1,.00909,14737632],[0,-.15909,1,.00909,14737632],[0,-.16818,1,.00909,14737632],[0,-.17727,1,.00909,14737632],[0,-.18636,1,.00909,14737632],[0,-.19545,1,.00909,14737632],[0,-.20455,1,.00909,14737632],[0,-.21364,1,.00909,14737632],[0,-.22273,1,.00909,14737632],[0,-.23182,1,.00909,14737632],[0,-.24091,1,.00909,14737632],[0,-.25,1,.00909,14737632],[0,-.25909,1,.00909,14737632],[0,-.26818,1,.00909,14737632],[0,-.27727,1,.00909,14737632],[0,-.28636,1,.00909,14737632],[0,-.29545,1,.00909,14737632],[0,-.30455,1,.00909,14737632],[0,-.31364,1,.00909,14737632],[0,-.32273,1,.00909,14737632],[0,-.33182,1,.00909,14737632],[0,-.34091,1,.00909,14737632],[0,-.35,1,.00909,14737632],[0,-.35909,1,.00909,14737632],[0,-.36818,1,.00909,14737632],[0,-.37727,1,.00909,14737632],[0,-.38636,1,.00909,14737632],[0,-.39545,1,.00909,14737632],[0,-.40455,1,.00909,14737632],[0,-.41364,1,.00909,14737632],[0,-.42273,1,.00909,14737632],[0,-.43182,1,.00909,14737632],[0,-.44091,1,.00909,14737632],[0,-.45,1,.00909,14737632],[0,-.45909,1,.00909,14737632],[0,-.46818,1,.00909,14737632],[0,-.47727,1,.00909,14737632],[0,-.48636,1,.00909,14737632],[0,-.49545,1,.00909,14737632]]},mediarumu:{ratio:.6125,spans:[[-.22187,.30312,.00625,.00625,6332512],[-.25312,.29688,.00625,.00625,8437856],[-.24375,.29688,.0125,.00625,12640384],[-.225,.29688,.025,.00625,12640352],[-.20938,.29688,.00625,.00625,14737536],[-.20312,.29688,.00625,.00625,12640384],[-.19687,.29688,.00625,.00625,12640352],[-.19062,.29688,.00625,.00625,10535008],[-.27187,.29063,.00625,.00625,12640384],[-.26562,.29063,.00625,.00625,10535008],[-.25938,.29063,.00625,.00625,14737536],[-.25312,.29063,.00625,.00625,12640384],[-.22187,.29063,.05625,.00625,12640352],[-.1875,.29063,.0125,.00625,12640384],[-.17813,.29063,.00625,.00625,10535008],[-.275,.28437,.0125,.00625,12640384],[-.225,.28437,.0875,.00625,12640352],[-.17188,.28437,.01875,.00625,12640384],[-.29063,.27813,.00625,.00625,8429664],[-.28437,.27813,.00625,.00625,12640384],[-.27813,.27813,.00625,.00625,14737504],[-.23125,.27813,.0875,.00625,12640352],[-.18438,.27813,.00625,.00625,14737504],[-.175,.27813,.0125,.00625,12640352],[-.1625,.27813,.0125,.00625,12640384],[-.29688,.27187,.00625,.00625,8437856],[-.29063,.27187,.00625,.00625,12640384],[-.2375,.27187,.1,.00625,12640352],[-.18125,.27187,.0125,.00625,14737504],[-.16562,.27187,.01875,.00625,12640352],[-.15313,.27187,.00625,.00625,12640384],[-.30312,.26562,.00625,.00625,8437856],[-.29688,.26562,.00625,.00625,12640384],[-.29063,.26562,.00625,.00625,14737504],[-.21875,.26562,.1375,.00625,12640352],[-.14688,.26562,.00625,.00625,12640384],[-.30312,.25938,.00625,.00625,12640384],[-.29688,.25938,.00625,.00625,12640352],[-.29063,.25938,.00625,.00625,14737504],[-.21875,.25938,.1375,.00625,12640352],[-.14688,.25938,.00625,.00625,14737536],[-.14062,.25938,.00625,.00625,10543232],[-.30625,.25312,.0125,.00625,12640384],[-.22187,.25312,.15625,.00625,12640352],[-.14062,.25312,.00625,.00625,12640384],[-.13437,.25312,.00625,.00625,10543232],[-.31562,.24688,.00625,.00625,8437856],[-.30938,.24688,.00625,.00625,12640384],[-.2375,.24688,.1375,.00625,12640352],[-.16562,.24688,.00625,.00625,12640320],[-.15,.24688,.025,.00625,12640352],[-.13437,.24688,.00625,.00625,12640384],[-.31562,.24063,.00625,.00625,12640384],[-.24063,.24063,.14375,.00625,12640352],[-.16562,.24063,.00625,.00625,12640320],[-.15,.24063,.025,.00625,12640352],[-.13437,.24063,.00625,.00625,12640384],[-.12812,.24063,.00625,.00625,10535008],[-.32188,.23438,.00625,.00625,8437856],[-.3,.23438,.0375,.00625,12640352],[-.27813,.23438,.00625,.00625,14737504],[-.20312,.23438,.14375,.00625,12640352],[-.12812,.23438,.00625,.00625,12640384],[-.32812,.22812,.00625,.00625,6324288],[-.32188,.22812,.00625,.00625,12640384],[-.23125,.22812,.175,.00625,12640352],[-.14062,.22812,.00625,.00625,14737504],[-.13437,.22812,.00625,.00625,12640352],[-.12812,.22812,.00625,.00625,12640384],[-.12187,.22812,.00625,.00625,8437856],[-.32812,.22187,.00625,.00625,10535008],[-.23125,.22187,.1875,.00625,12640352],[-.13437,.22187,.00625,.00625,14737504],[-.12812,.22187,.00625,.00625,12640352],[-.12187,.22187,.00625,.00625,10543200],[-.33437,.21563,.00625,.00625,6324288],[-.32812,.21563,.00625,.00625,12640352],[-.32188,.21563,.00625,.00625,14737504],[-.22812,.21563,.18125,.00625,12640352],[-.13437,.21563,.00625,.00625,14737504],[-.12812,.21563,.00625,.00625,12640352],[-.12187,.21563,.00625,.00625,12640384],[.12187,.21563,.00625,.00625,6332480],[.12812,.21563,.00625,.00625,10535008],[.1375,.21563,.0125,.00625,12640384],[.15313,.21563,.01875,.00625,12640352],[.16562,.21563,.00625,.00625,12640384],[.17188,.21563,.00625,.00625,12640352],[.17813,.21563,.00625,.00625,10535008],[.18438,.21563,.00625,.00625,6332480],[-.33437,.20938,.00625,.00625,10543200],[-.23438,.20938,.19375,.00625,12640352],[-.13437,.20938,.00625,.00625,14737504],[-.12812,.20938,.00625,.00625,12640352],[-.12187,.20938,.00625,.00625,12640384],[.10938,.20938,.00625,.00625,8437856],[.11875,.20938,.0125,.00625,12640384],[.15313,.20938,.05625,.00625,12640352],[.1875,.20938,.0125,.00625,12640384],[.19687,.20938,.00625,.00625,10543200],[-.33437,.20312,.00625,.00625,12640384],[-.32812,.20312,.00625,.00625,14737504],[-.22187,.20312,.20625,.00625,12640352],[-.11563,.20312,.00625,.00625,8429664],[.09688,.20312,.00625,.00625,10543232],[.10312,.20312,.00625,.00625,12640384],[.11563,.20312,.01875,.00625,12640352],[.13437,.20312,.01875,.00625,14737504],[.15,.20312,.0125,.00625,12640352],[.1625,.20312,.0125,.00625,14737504],[.18125,.20312,.025,.00625,12640352],[.19687,.20312,.00625,.00625,14737536],[.20625,.20312,.0125,.00625,12640384],[-.34063,.19687,.00625,.00625,10535008],[-.33437,.19687,.00625,.00625,14737536],[-.32812,.19687,.00625,.00625,12640352],[-.32188,.19687,.00625,.00625,14737504],[-.22187,.19687,.19375,.00625,12640352],[-.12187,.19687,.00625,.00625,12640384],[-.11563,.19687,.00625,.00625,10535040],[.08438,.19687,.00625,.00625,6332480],[.09375,.19687,.0125,.00625,12640384],[.15313,.19687,.10625,.00625,12640352],[.20938,.19687,.00625,.00625,14737536],[.21563,.19687,.00625,.00625,10543200],[-.34063,.19062,.00625,.00625,12640384],[-.33437,.19062,.00625,.00625,12640352],[-.32812,.19062,.00625,.00625,14737504],[-.225,.19062,.2,.00625,12640352],[-.11875,.19062,.0125,.00625,12640384],[.07812,.19062,.00625,.00625,6332480],[.08438,.19062,.00625,.00625,12640384],[.09062,.19062,.00625,.00625,14737536],[.09688,.19062,.00625,.00625,12640352],[.10312,.19062,.00625,.00625,14737504],[.1625,.19062,.1125,.00625,12640352],[.22187,.19062,.00625,.00625,12640384],[-.34687,.18438,.00625,.00625,8429664],[-.34063,.18438,.00625,.00625,12640384],[-.225,.18438,.225,.00625,12640352],[.07187,.18438,.00625,.00625,6332480],[.07812,.18438,.00625,.00625,12640384],[.15313,.18438,.14375,.00625,12640352],[.22812,.18438,.00625,.00625,12640384],[-.34687,.17813,.00625,.00625,12640384],[-.22812,.17813,.23125,.00625,12640352],[-.10938,.17813,.00625,.00625,6324288],[.07187,.17813,.00625,.00625,10543232],[.07812,.17813,.00625,.00625,12640384],[.08438,.17813,.00625,.00625,12640352],[.09062,.17813,.00625,.00625,14737504],[.15937,.17813,.13125,.00625,12640352],[.23125,.17813,.0125,.00625,12640384],[-.35313,.17188,.00625,.00625,8429664],[-.34687,.17188,.00625,.00625,12640384],[-.22812,.17188,.23125,.00625,12640352],[-.10938,.17188,.00625,.00625,10535008],[.06563,.17188,.00625,.00625,10543232],[.07187,.17188,.00625,.00625,12640384],[.15313,.17188,.15625,.00625,12640352],[.23438,.17188,.00625,.00625,12640384],[.24063,.17188,.00625,.00625,10535008],[-.35938,.16562,.00625,.00625,4227136],[-.35313,.16562,.00625,.00625,12640384],[-.23438,.16562,.23125,.00625,12640352],[-.11563,.16562,.00625,.00625,14737536],[-.10938,.16562,.00625,.00625,12640384],[.05937,.16562,.00625,.00625,8429632],[.06563,.16562,.00625,.00625,12640384],[.15313,.16562,.16875,.00625,12640352],[.24063,.16562,.00625,.00625,12640384],[-.35938,.15937,.00625,.00625,10535008],[-.35313,.15937,.00625,.00625,12640384],[-.23438,.15937,.23125,.00625,12640352],[-.11563,.15937,.00625,.00625,14737504],[-.10938,.15937,.00625,.00625,12640384],[.05937,.15937,.00625,.00625,12640384],[.075,.15937,.025,.00625,12640352],[.09062,.15937,.00625,.00625,14737504],[.15937,.15937,.13125,.00625,12640352],[.22812,.15937,.00625,.00625,14737504],[.2375,.15937,.0125,.00625,12640352],[.24688,.15937,.00625,.00625,10543200],[-.36562,.15313,.00625,.00625,6324288],[-.35938,.15313,.00625,.00625,12640384],[-.2375,.15313,.2375,.00625,12640352],[-.11563,.15313,.00625,.00625,14737504],[-.10938,.15313,.00625,.00625,12640384],[-.10312,.15313,.00625,.00625,6324288],[.05312,.15313,.00625,.00625,10535008],[.05937,.15313,.00625,.00625,14737536],[.15625,.15313,.1875,.00625,12640352],[-.36562,.14688,.00625,.00625,12640384],[-.35938,.14688,.00625,.00625,14737536],[-.23438,.14688,.24375,.00625,12640352],[-.10938,.14688,.00625,.00625,12640384],[.04688,.14688,.00625,.00625,8429664],[.05312,.14688,.00625,.00625,12640384],[.14375,.14688,.175,.00625,12640352],[.23438,.14688,.00625,.00625,14737504],[.24063,.14688,.00625,.00625,12640352],[.24688,.14688,.00625,.00625,14737504],[.25312,.14688,.00625,.00625,10535008],[-.36562,.14062,.00625,.00625,12640384],[-.35938,.14062,.00625,.00625,14737504],[-.23438,.14062,.24375,.00625,12640352],[-.10938,.14062,.00625,.00625,14737536],[.04688,.14062,.00625,.00625,12640384],[.15,.14062,.2,.00625,12640352],[.25312,.14062,.00625,.00625,12640384],[-.36562,.13437,.00625,.00625,14737536],[-.2375,.13437,.25,.00625,12640352],[-.10938,.13437,.00625,.00625,14737536],[-.10312,.13437,.00625,.00625,12640384],[.04063,.13437,.00625,.00625,10535008],[.04688,.13437,.00625,.00625,12640384],[.15,.13437,.2,.00625,12640352],[.25312,.13437,.00625,.00625,14737536],[-.24375,.12812,.2625,.00625,12640352],[-.10938,.12812,.00625,.00625,14737504],[-.10312,.12812,.00625,.00625,10535008],[.04063,.12812,.00625,.00625,12640384],[.15,.12812,.2125,.00625,12640352],[.25938,.12812,.00625,.00625,8429664],[-.37188,.12187,.00625,.00625,14737536],[-.23438,.12187,.26875,.00625,12640352],[.03438,.12187,.00625,.00625,12640384],[.14688,.12187,.21875,.00625,12640352],[.25938,.12187,.00625,.00625,12640384],[-.37812,.11563,.00625,.00625,12640384],[-.24063,.11563,.26875,.00625,12640352],[-.10312,.11563,.00625,.00625,14737536],[.02813,.11563,.00625,.00625,8437856],[.03438,.11563,.00625,.00625,12640384],[.14375,.11563,.2125,.00625,12640352],[.25312,.11563,.00625,.00625,14737504],[.25938,.11563,.00625,.00625,12640384],[.26562,.11563,.00625,.00625,6332480],[-.38438,.10938,.00625,.00625,10535008],[-.37812,.10938,.00625,.00625,12640384],[-.24063,.10938,.26875,.00625,12640352],[-.10312,.10938,.00625,.00625,14737536],[.02187,.10938,.00625,.00625,8437856],[.02813,.10938,.00625,.00625,12640384],[.14688,.10938,.23125,.00625,12640352],[.26562,.10938,.00625,.00625,8437856],[-.24688,.10312,.28125,.00625,12640352],[-.10312,.10312,.00625,.00625,14737536],[-.09688,.10312,.00625,.00625,8429664],[.02187,.10312,.00625,.00625,12640352],[.02813,.10312,.00625,.00625,14737504],[.14688,.10312,.23125,.00625,12640352],[.26562,.10312,.00625,.00625,12640384],[-.39062,.09688,.00625,.00625,8437856],[-.38438,.09688,.00625,.00625,12640352],[-.375,.09688,.0125,.00625,14737504],[-.2375,.09688,.2625,.00625,12640352],[-.10312,.09688,.00625,.00625,14737536],[-.09688,.09688,.00625,.00625,10535008],[.01562,.09688,.00625,.00625,10543232],[.02187,.09688,.00625,.00625,14737536],[.14688,.09688,.24375,.00625,12640352],[.27187,.09688,.00625,.00625,6324288],[.46563,.09688,.00625,.00625,6332480],[.47187,.09688,.00625,.00625,8429664],[.48125,.09688,.0125,.00625,8437856],[.49062,.09688,.00625,.00625,10543232],[.49688,.09688,.00625,.00625,8437888],[-.39062,.09062,.00625,.00625,12640384],[-.24375,.09062,.2875,.00625,12640352],[-.09688,.09062,.00625,.00625,12640384],[.00937,.09062,.00625,.00625,8429664],[.01562,.09062,.00625,.00625,12640384],[.025,.09062,.0125,.00625,12640352],[.03438,.09062,.00625,.00625,14737504],[.15,.09062,.225,.00625,12640352],[.26562,.09062,.00625,.00625,12640384],[.27187,.09062,.00625,.00625,10535040],[.42812,.09062,.00625,.00625,8429664],[.43438,.09062,.00625,.00625,10535008],[.44062,.09062,.00625,.00625,10543200],[.44688,.09062,.00625,.00625,12640384],[.45937,.09062,.01875,.00625,14737536],[.475,.09062,.0125,.00625,12640352],[.48438,.09062,.00625,.00625,12640384],[.49062,.09062,.00625,.00625,10543232],[-.39687,.08438,.00625,.00625,10535008],[-.39062,.08438,.00625,.00625,12640384],[-.24375,.08438,.2875,.00625,12640352],[-.09688,.08438,.00625,.00625,12640384],[.13437,.08438,.25625,.00625,12640352],[.26562,.08438,.00625,.00625,14737504],[.27187,.08438,.00625,.00625,10543200],[.39687,.08438,.00625,.00625,8429632],[.4125,.08438,.025,.00625,12640384],[.42812,.08438,.00625,.00625,14737536],[.44375,.08438,.025,.00625,12640352],[.45937,.08438,.00625,.00625,14737504],[.47187,.08438,.01875,.00625,12640352],[.48438,.08438,.00625,.00625,12640384],[-.39687,.07812,.00625,.00625,12640384],[-.39062,.07812,.00625,.00625,14737504],[-.24375,.07812,.2875,.00625,12640352],[-.09688,.07812,.00625,.00625,12640384],[-.09062,.07812,.00625,.00625,6332480],[.00313,.07812,.00625,.00625,10535008],[.00937,.07812,.00625,.00625,14737504],[.025,.07812,.025,.00625,12640352],[.04063,.07812,.00625,.00625,14737504],[.15937,.07812,.23125,.00625,12640352],[.27813,.07812,.00625,.00625,6332480],[.38438,.07812,.00625,.00625,10535008],[.39375,.07812,.0125,.00625,12640384],[.40625,.07812,.0125,.00625,14737536],[.41563,.07812,.00625,.00625,14737504],[.44375,.07812,.05,.00625,12640352],[.47187,.07812,.00625,.00625,14737536],[.47813,.07812,.00625,.00625,12640384],[-.39687,.07187,.00625,.00625,14737536],[-.24375,.07187,.3,.00625,12640352],[-.09062,.07187,.00625,.00625,8429632],[-.00313,.07187,.00625,.00625,6332480],[.00313,.07187,.00625,.00625,12640384],[.1375,.07187,.2625,.00625,12640352],[.27187,.07187,.00625,.00625,12640384],[.37188,.07187,.00625,.00625,10535008],[.37812,.07187,.00625,.00625,12640384],[.38438,.07187,.00625,.00625,12640352],[.39062,.07187,.00625,.00625,12640384],[.40625,.07187,.025,.00625,12640352],[.42188,.07187,.00625,.00625,14737504],[.44688,.07187,.04375,.00625,12640352],[.47187,.07187,.00625,.00625,10543232],[-.40313,.06563,.00625,.00625,10543200],[-.24688,.06563,.30625,.00625,12640352],[-.09062,.06563,.00625,.00625,10535008],[-.00313,.06563,.00625,.00625,12640384],[.13437,.06563,.26875,.00625,12640352],[.27187,.06563,.00625,.00625,14737504],[.27813,.06563,.00625,.00625,12640352],[.35938,.06563,.00625,.00625,10535008],[.36562,.06563,.00625,.00625,12640384],[.41875,.06563,.1,.00625,12640352],[.47187,.06563,.00625,.00625,4227136],[-.40937,.05937,.00625,.00625,8437856],[-.40313,.05937,.00625,.00625,14737536],[-.24688,.05937,.30625,.00625,12640352],[-.09062,.05937,.00625,.00625,12640384],[-.00937,.05937,.00625,.00625,10535008],[-.00313,.05937,.00625,.00625,12640384],[.1375,.05937,.275,.00625,12640352],[.27813,.05937,.00625,.00625,12640384],[.34687,.05937,.00625,.00625,8437856],[.35313,.05937,.00625,.00625,12640384],[.39375,.05937,.075,.00625,12640352],[.43438,.05937,.00625,.00625,14737504],[.44375,.05937,.0125,.00625,12640352],[.45625,.05937,.0125,.00625,12640384],[.46563,.05937,.00625,.00625,6332480],[-.40937,.05312,.00625,.00625,10543232],[-.25,.05312,.3125,.00625,12640352],[-.09062,.05312,.00625,.00625,12640384],[-.08438,.05312,.00625,.00625,4227136],[-.00937,.05312,.00625,.00625,12640384],[.13437,.05312,.28125,.00625,12640352],[.27813,.05312,.00625,.00625,14737536],[.33437,.05312,.00625,.00625,10535008],[.34063,.05312,.00625,.00625,12640384],[.3875,.05312,.0875,.00625,12640352],[.43438,.05312,.00625,.00625,14737504],[.44375,.05312,.0125,.00625,12640352],[.45312,.05312,.00625,.00625,12640384],[.45937,.05312,.00625,.00625,10535008],[-.41563,.04688,.00625,.00625,8429664],[-.40937,.04688,.00625,.00625,12640384],[-.32812,.04688,.15625,.00625,12640352],[-.24688,.04688,.00625,.00625,10535008],[-.24063,.04688,.00625,.00625,12632160],[-.1625,.04688,.15,.00625,12640352],[-.08438,.04688,.00625,.00625,6332480],[-.01562,.04688,.00625,.00625,12640384],[-.00937,.04688,.00625,.00625,14737536],[.1375,.04688,.2875,.00625,12640352],[.28437,.04688,.00625,.00625,10535008],[.32188,.04688,.00625,.00625,6332480],[.32812,.04688,.00625,.00625,12640384],[.33437,.04688,.00625,.00625,12640352],[.34063,.04688,.00625,.00625,14737504],[.35,.04688,.0125,.00625,12640352],[.35938,.04688,.00625,.00625,14737504],[.40313,.04688,.08125,.00625,12640352],[.44688,.04688,.00625,.00625,14737536],[.45312,.04688,.00625,.00625,10543232],[-.41563,.04063,.00625,.00625,12640384],[-.33437,.04063,.15625,.00625,12640352],[-.25312,.04063,.00625,.00625,14737536],[-.24063,.04063,.00625,.00625,10535008],[-.1625,.04063,.15,.00625,12640352],[-.08438,.04063,.00625,.00625,10535008],[-.02187,.04063,.00625,.00625,8429664],[-.01562,.04063,.00625,.00625,12640384],[.13437,.04063,.29375,.00625,12640352],[.28437,.04063,.00625,.00625,12640384],[.31562,.04063,.00625,.00625,10535008],[.32188,.04063,.00625,.00625,12640384],[.33437,.04063,.01875,.00625,12640352],[.35313,.04063,.01875,.00625,14737504],[.4,.04063,.075,.00625,12640352],[.44062,.04063,.00625,.00625,14737536],[.44688,.04063,.00625,.00625,10535008],[-.42188,.03438,.00625,.00625,8429664],[-.41563,.03438,.00625,.00625,12640384],[-.33437,.03438,.15625,.00625,12640352],[-.25312,.03438,.00625,.00625,12640384],[-.24063,.03438,.00625,.00625,6332480],[-.23438,.03438,.00625,.00625,12640384],[-.22187,.03438,.01875,.00625,12640352],[-.20625,.03438,.0125,.00625,12640320],[-.14688,.03438,.10625,.00625,12640352],[-.09062,.03438,.00625,.00625,14737504],[-.08438,.03438,.00625,.00625,12640384],[-.02187,.03438,.00625,.00625,12640384],[.12812,.03438,.29375,.00625,12640352],[.27813,.03438,.00625,.00625,14737504],[.28437,.03438,.00625,.00625,14737536],[.30312,.03438,.00625,.00625,6332480],[.30938,.03438,.00625,.00625,10543200],[.31562,.03438,.00625,.00625,12640384],[.37812,.03438,.11875,.00625,12640352],[.44062,.03438,.00625,.00625,12640384],[.44688,.03438,.00625,.00625,6324288],[-.42188,.02813,.00625,.00625,12640384],[-.41563,.02813,.00625,.00625,12640352],[-.40937,.02813,.00625,.00625,12640320],[-.33437,.02813,.14375,.00625,12640352],[-.25938,.02813,.00625,.00625,14737536],[-.25312,.02813,.00625,.00625,10535008],[-.23438,.02813,.00625,.00625,12640384],[-.22187,.02813,.01875,.00625,12640352],[-.20625,.02813,.0125,.00625,12640320],[-.14688,.02813,.10625,.00625,12640352],[-.09062,.02813,.00625,.00625,14737504],[-.08438,.02813,.00625,.00625,12640384],[-.02813,.02813,.00625,.00625,10535040],[-.02187,.02813,.00625,.00625,14737504],[.125,.02813,.2875,.00625,12640352],[.27187,.02813,.00625,.00625,14737504],[.28125,.02813,.0125,.00625,12640352],[.29063,.02813,.00625,.00625,10535008],[.29688,.02813,.00625,.00625,8437856],[.30312,.02813,.00625,.00625,12640384],[.30938,.02813,.00625,.00625,14737504],[.37188,.02813,.11875,.00625,12640352],[.43438,.02813,.00625,.00625,12640384],[-.42188,.02187,.00625,.00625,12640384],[-.34063,.02187,.15625,.00625,12640352],[-.25938,.02187,.00625,.00625,12640384],[-.23438,.02187,.00625,.00625,12640384],[-.16875,.02187,.125,.00625,12640352],[-.10312,.02187,.00625,.00625,14737504],[-.09062,.02187,.01875,.00625,12640352],[-.03438,.02187,.00625,.00625,12640384],[-.02813,.02187,.00625,.00625,14737536],[.13437,.02187,.31875,.00625,12640352],[.29688,.02187,.00625,.00625,12640384],[.3625,.02187,.125,.00625,12640352],[.42812,.02187,.00625,.00625,12640384],[-.42812,.01562,.00625,.00625,10543232],[-.42188,.01562,.00625,.00625,12640384],[-.34063,.01562,.15625,.00625,12640352],[-.25938,.01562,.00625,.00625,10535008],[-.23438,.01562,.00625,.00625,10535040],[-.16875,.01562,.125,.00625,12640352],[-.10312,.01562,.00625,.00625,14737504],[-.09062,.01562,.01875,.00625,12640352],[-.07812,.01562,.00625,.00625,8429632],[-.04063,.01562,.00625,.00625,8429664],[-.03438,.01562,.00625,.00625,12640384],[.04688,.01562,.15625,.00625,12640352],[.12812,.01562,.00625,.00625,14737504],[.275,.01562,.2875,.00625,12640352],[.42188,.01562,.00625,.00625,12640384],[.42812,.01562,.00625,.00625,10535008],[-.42812,.00937,.00625,.00625,12640384],[-.34687,.00937,.15625,.00625,12640352],[-.26562,.00937,.00625,.00625,12640384],[-.25938,.00937,.00625,.00625,4227136],[-.23438,.00937,.00625,.00625,8429664],[-.15625,.00937,.15,.00625,12640352],[-.07812,.00937,.00625,.00625,12640384],[-.04063,.00937,.00625,.00625,10543200],[-.03438,.00937,.00625,.00625,14737536],[.05,.00937,.1625,.00625,12640352],[.13437,.00937,.00625,.00625,14737504],[.27813,.00937,.28125,.00625,12640352],[.42188,.00937,.00625,.00625,12640384],[-.43438,.00313,.00625,.00625,10535008],[-.35313,.00313,.15625,.00625,12640352],[-.27187,.00313,.00625,.00625,12640384],[-.26562,.00313,.00625,.00625,8429664],[-.23438,.00313,.00625,.00625,6332480],[-.15937,.00313,.14375,.00625,12640352],[-.08438,.00313,.00625,.00625,14737504],[-.07812,.00313,.00625,.00625,12640384],[-.04688,.00313,.00625,.00625,10543200],[-.04063,.00313,.00625,.00625,14737536],[.04375,.00313,.1625,.00625,12640352],[.12812,.00313,.00625,.00625,12640384],[.13437,.00313,.00625,.00625,10535008],[.26562,.00313,.25625,.00625,12640352],[.39687,.00313,.00625,.00625,14737504],[.40625,.00313,.0125,.00625,12640352],[.41563,.00313,.00625,.00625,12640384],[.42188,.00313,.00625,.00625,8429664],[-.44062,-.00313,.00625,.00625,8429664],[-.43438,-.00313,.00625,.00625,12640384],[-.35313,-.00313,.15625,.00625,12640352],[-.27187,-.00313,.00625,.00625,12640384],[-.22812,-.00313,.00625,.00625,12640384],[-.15937,-.00313,.13125,.00625,12640352],[-.0875,-.00313,.0125,.00625,14737504],[-.07812,-.00313,.00625,.00625,10543232],[-.05312,-.00313,.00625,.00625,6332480],[-.04688,-.00313,.00625,.00625,12640384],[-.04063,-.00313,.00625,.00625,12640320],[.025,-.00313,.125,.00625,12640352],[.09062,-.00313,.00625,.00625,14737504],[.10938,-.00313,.03125,.00625,12640352],[.12812,-.00313,.00625,.00625,12640384],[.13437,-.00313,.00625,.00625,6332480],[.14062,-.00313,.00625,.00625,8437824],[.14688,-.00313,.00625,.00625,12640384],[.28125,-.00313,.2625,.00625,12640352],[.41563,-.00313,.00625,.00625,10535008],[-.44062,-.00937,.00625,.00625,10535008],[-.35625,-.00937,.1625,.00625,12640352],[-.27187,-.00937,.00625,.00625,8429664],[-.1625,-.00937,.1375,.00625,12640352],[-.0875,-.00937,.0125,.00625,14737504],[-.07812,-.00937,.00625,.00625,12640384],[-.05312,-.00937,.00625,.00625,10543232],[.02187,-.00937,.14375,.00625,12640352],[.09688,-.00937,.00625,.00625,14737504],[.1125,-.00937,.025,.00625,12640352],[.12812,-.00937,.00625,.00625,10535008],[.14062,-.00937,.00625,.00625,6324288],[.14688,-.00937,.00625,.00625,12640384],[.27813,-.00937,.25625,.00625,12640352],[.40937,-.00937,.00625,.00625,12640384],[-.44688,-.01562,.00625,.00625,8429632],[-.44062,-.01562,.00625,.00625,12640384],[-.35938,-.01562,.15625,.00625,12640352],[-.27813,-.01562,.00625,.00625,12640384],[-.22812,-.01562,.00625,.00625,10535008],[-.15937,-.01562,.13125,.00625,12640352],[-.0875,-.01562,.0125,.00625,14737504],[-.07812,-.01562,.00625,.00625,14737536],[-.05937,-.01562,.00625,.00625,8437856],[-.05312,-.01562,.00625,.00625,12640384],[-.04688,-.01562,.00625,.00625,12640352],[-.04063,-.01562,.00625,.00625,14737504],[.04063,-.01562,.15625,.00625,12640352],[.12187,-.01562,.00625,.00625,10543200],[.14688,-.01562,.00625,.00625,12640384],[.26875,-.01562,.2375,.00625,12640352],[.39062,-.01562,.00625,.00625,14737504],[.4,-.01562,.0125,.00625,12640352],[.40937,-.01562,.00625,.00625,6332480],[-.44688,-.02187,.00625,.00625,12640384],[-.36562,-.02187,.15625,.00625,12640352],[-.28437,-.02187,.00625,.00625,12640384],[-.27813,-.02187,.00625,.00625,10535008],[-.22812,-.02187,.00625,.00625,8429632],[-.15313,-.02187,.14375,.00625,12640352],[-.07812,-.02187,.00625,.00625,14737536],[-.07187,-.02187,.00625,.00625,10535040],[-.06563,-.02187,.00625,.00625,6324256],[-.05937,-.02187,.00625,.00625,12640384],[.02813,-.02187,.16875,.00625,12640352],[.11563,-.02187,.00625,.00625,12640384],[.12187,-.02187,.00625,.00625,6332480],[.14688,-.02187,.00625,.00625,8429664],[.27187,-.02187,.24375,.00625,12640352],[.39687,-.02187,.00625,.00625,12640384],[.40313,-.02187,.00625,.00625,10535008],[-.45312,-.02813,.00625,.00625,8429664],[-.44688,-.02813,.00625,.00625,12640384],[-.36562,-.02813,.15625,.00625,12640352],[-.28437,-.02813,.00625,.00625,12640384],[-.22187,-.02813,.00625,.00625,14737536],[-.14688,-.02813,.14375,.00625,12640352],[-.07187,-.02813,.00625,.00625,10535008],[-.06563,-.02813,.00625,.00625,10543200],[.02187,-.02813,.16875,.00625,12640352],[.10938,-.02813,.00625,.00625,12640384],[.11563,-.02813,.00625,.00625,10543200],[.14688,-.02813,.00625,.00625,6324288],[.15313,-.02813,.00625,.00625,12640384],[.275,-.02813,.2375,.00625,12640352],[.39687,-.02813,.00625,.00625,12640384],[-.45312,-.03438,.00625,.00625,10543232],[-.44688,-.03438,.00625,.00625,14737536],[-.36562,-.03438,.15625,.00625,12640352],[-.28437,-.03438,.00625,.00625,10543232],[-.22187,-.03438,.00625,.00625,12640384],[-.12812,-.03438,.18125,.00625,12640352],[-.03438,-.03438,.00625,.00625,14737504],[.01875,-.03438,.1,.00625,12640352],[.07187,-.03438,.00625,.00625,14737504],[.09062,-.03438,.03125,.00625,12640352],[.10938,-.03438,.00625,.00625,10543232],[.15313,-.03438,.00625,.00625,10543232],[.27187,-.03438,.23125,.00625,12640352],[.39062,-.03438,.00625,.00625,12640384],[.39687,-.03438,.00625,.00625,8437856],[-.45312,-.04063,.00625,.00625,12640384],[-.37188,-.04063,.15625,.00625,12640352],[-.29063,-.04063,.00625,.00625,12640384],[-.28437,-.04063,.00625,.00625,4227136],[-.22187,-.04063,.00625,.00625,12640384],[-.05937,-.04063,.31875,.00625,12640352],[.10312,-.04063,.00625,.00625,12640384],[.15313,-.04063,.00625,.00625,8429664],[.15937,-.04063,.00625,.00625,12640384],[.27187,-.04063,.21875,.00625,12640352],[.3875,-.04063,.0125,.00625,12640384],[-.45937,-.04688,.00625,.00625,10535008],[-.45312,-.04688,.00625,.00625,14737504],[-.37188,-.04688,.15625,.00625,12640352],[-.29063,-.04688,.00625,.00625,10535008],[-.22187,-.04688,.00625,.00625,10535008],[-.21563,-.04688,.00625,.00625,14737504],[-.05937,-.04688,.30625,.00625,12640352],[.09688,-.04688,.00625,.00625,12640384],[.10312,-.04688,.00625,.00625,10543232],[.15937,-.04688,.00625,.00625,14737536],[.26875,-.04688,.2125,.00625,12640352],[.37812,-.04688,.00625,.00625,14737504],[.38438,-.04688,.00625,.00625,12640384],[.39062,-.04688,.00625,.00625,6332480],[-.45937,-.05312,.00625,.00625,12640384],[-.375,-.05312,.1625,.00625,12640352],[-.29063,-.05312,.00625,.00625,6324288],[-.21563,-.05312,.00625,.00625,14737536],[-.13437,-.05312,.15625,.00625,12640352],[-.05312,-.05312,.00625,.00625,14737504],[.02187,-.05312,.14375,.00625,12640352],[.09688,-.05312,.00625,.00625,10543232],[.26562,-.05312,.21875,.00625,12640352],[.37812,-.05312,.00625,.00625,14737504],[.38438,-.05312,.00625,.00625,8437824],[-.46563,-.05937,.00625,.00625,10535008],[-.45312,-.05937,.01875,.00625,12640352],[-.44062,-.05937,.00625,.00625,14737504],[-.36875,-.05937,.1375,.00625,12640352],[-.29688,-.05937,.00625,.00625,10535008],[-.21563,-.05937,.00625,.00625,14737536],[-.05937,-.05937,.30625,.00625,12640352],[.15937,-.05937,.00625,.00625,10535008],[.16562,-.05937,.00625,.00625,14737536],[.27187,-.05937,.20625,.00625,12640352],[.37812,-.05937,.00625,.00625,12640384],[-.47187,-.06563,.00625,.00625,6324288],[-.3875,-.06563,.1625,.00625,12640352],[-.30312,-.06563,.00625,.00625,12640384],[-.06563,-.06563,.30625,.00625,12640352],[.09062,-.06563,.00625,.00625,8437856],[.16562,-.06563,.00625,.00625,14737536],[.26875,-.06563,.2,.00625,12640352],[.37188,-.06563,.00625,.00625,12640384],[-.47187,-.07187,.00625,.00625,10535008],[-.39062,-.07187,.15625,.00625,12640352],[-.30938,-.07187,.00625,.00625,14737536],[-.30312,-.07187,.00625,.00625,10535008],[-.21563,-.07187,.00625,.00625,10543200],[-.20938,-.07187,.00625,.00625,14737504],[-.0625,-.07187,.2875,.00625,12640352],[.08438,-.07187,.00625,.00625,10543200],[.16562,-.07187,.00625,.00625,12640352],[.17188,-.07187,.00625,.00625,14737536],[.26875,-.07187,.1875,.00625,12640352],[.36562,-.07187,.00625,.00625,14737504],[.37188,-.07187,.00625,.00625,12640384],[-.47813,-.07812,.00625,.00625,6324288],[-.47187,-.07812,.00625,.00625,12640384],[-.39062,-.07812,.15625,.00625,12640352],[-.30938,-.07812,.00625,.00625,12640384],[-.21563,-.07812,.00625,.00625,12640384],[-.20938,-.07812,.00625,.00625,14737536],[-.06563,-.07812,.28125,.00625,12640352],[.07812,-.07812,.00625,.00625,12640384],[.08438,-.07812,.00625,.00625,6324288],[.16562,-.07812,.00625,.00625,12640384],[.17188,-.07812,.00625,.00625,14737536],[.26875,-.07812,.1875,.00625,12640352],[.36562,-.07812,.00625,.00625,12640384],[-.47813,-.08438,.00625,.00625,10535008],[-.39687,-.08438,.15625,.00625,12640352],[-.31562,-.08438,.00625,.00625,14737536],[-.30938,-.08438,.00625,.00625,10535008],[-.21563,-.08438,.00625,.00625,12640384],[-.20938,-.08438,.00625,.00625,14737536],[-.06563,-.08438,.28125,.00625,12640352],[.07812,-.08438,.00625,.00625,10543200],[.16562,-.08438,.00625,.00625,8437856],[.17188,-.08438,.00625,.00625,12640384],[.17813,-.08438,.00625,.00625,14737504],[.26875,-.08438,.175,.00625,12640352],[.35938,-.08438,.00625,.00625,14737504],[.36562,-.08438,.00625,.00625,10543232],[-.48438,-.09062,.00625,.00625,8429664],[-.47813,-.09062,.00625,.00625,12640384],[-.39687,-.09062,.15625,.00625,12640352],[-.31562,-.09062,.00625,.00625,12640384],[-.30938,-.09062,.00625,.00625,8429664],[-.21563,-.09062,.00625,.00625,10535008],[-.20938,-.09062,.00625,.00625,12640384],[-.06875,-.09062,.275,.00625,12640352],[.07187,-.09062,.00625,.00625,10543232],[.17188,-.09062,.00625,.00625,12640384],[.17813,-.09062,.00625,.00625,14737504],[.19687,-.09062,.03125,.00625,12640352],[.21563,-.09062,.00625,.00625,14737504],[.29063,-.09062,.14375,.00625,12640352],[.36562,-.09062,.00625,.00625,8429664],[-.48438,-.09688,.00625,.00625,10535008],[-.47813,-.09688,.00625,.00625,14737536],[-.4,-.09688,.15,.00625,12640352],[-.32188,-.09688,.00625,.00625,14737504],[-.31562,-.09688,.00625,.00625,12640352],[-.21563,-.09688,.00625,.00625,6332512],[-.075,-.09688,.275,.00625,12640352],[.06563,-.09688,.00625,.00625,12640384],[.07187,-.09688,.00625,.00625,8429664],[.17188,-.09688,.00625,.00625,12640384],[.17813,-.09688,.00625,.00625,14737504],[.19687,-.09688,.03125,.00625,12640352],[.21563,-.09688,.00625,.00625,14737504],[.2875,-.09688,.1375,.00625,12640352],[.35938,-.09688,.00625,.00625,10543232],[-.48438,-.10312,.00625,.00625,12640384],[-.47813,-.10312,.00625,.00625,12640352],[-.47187,-.10312,.00625,.00625,14737504],[-.39687,-.10312,.14375,.00625,12640352],[-.32188,-.10312,.00625,.00625,12640384],[-.31562,-.10312,.00625,.00625,6332480],[-.07812,-.10312,.26875,.00625,12640352],[.05937,-.10312,.00625,.00625,12640384],[.06563,-.10312,.00625,.00625,10535008],[.17188,-.10312,.00625,.00625,8429632],[.19375,-.10312,.0375,.00625,12640352],[.21563,-.10312,.00625,.00625,14737504],[.28437,-.10312,.13125,.00625,12640352],[.35313,-.10312,.00625,.00625,12640384],[.35938,-.10312,.00625,.00625,6332480],[-.49062,-.10938,.00625,.00625,10543232],[-.48438,-.10938,.00625,.00625,14737536],[-.40313,-.10938,.15625,.00625,12640352],[-.32188,-.10938,.00625,.00625,10535008],[-.20938,-.10938,.00625,.00625,12640384],[-.0875,-.10938,.2375,.00625,12640352],[.03438,-.10938,.00625,.00625,14737504],[.04688,-.10938,.01875,.00625,12640352],[.05937,-.10938,.00625,.00625,12640384],[.06563,-.10938,.00625,.00625,4218912],[.17188,-.10938,.00625,.00625,4227104],[.17813,-.10938,.00625,.00625,12640384],[.25312,-.10938,.14375,.00625,12640352],[.32812,-.10938,.00625,.00625,12640320],[.34063,-.10938,.01875,.00625,12640352],[.35313,-.10938,.00625,.00625,10535008],[-.49062,-.11563,.00625,.00625,12640384],[-.40937,-.11563,.15625,.00625,12640352],[-.32812,-.11563,.00625,.00625,12640384],[-.20938,-.11563,.00625,.00625,10535008],[-.09375,-.11563,.225,.00625,12640352],[.02187,-.11563,.00625,.00625,14737504],[.0375,-.11563,.025,.00625,12640352],[.05312,-.11563,.00625,.00625,12640384],[.05937,-.11563,.00625,.00625,8429664],[.17813,-.11563,.00625,.00625,10535040],[.25312,-.11563,.14375,.00625,12640352],[.32812,-.11563,.00625,.00625,12640320],[.3375,-.11563,.0125,.00625,12640352],[.34687,-.11563,.00625,.00625,12640384],[.35313,-.11563,.00625,.00625,6332480],[-.49688,-.12187,.00625,.00625,8429664],[-.49062,-.12187,.00625,.00625,12640384],[-.4125,-.12187,.15,.00625,12640352],[-.33437,-.12187,.00625,.00625,12640384],[-.32812,-.12187,.00625,.00625,10535008],[-.20938,-.12187,.00625,.00625,8429632],[-.09375,-.12187,.225,.00625,12640352],[.02187,-.12187,.00625,.00625,14737504],[.03438,-.12187,.01875,.00625,12640352],[.04688,-.12187,.00625,.00625,12640384],[.05312,-.12187,.00625,.00625,8437856],[.17813,-.12187,.00625,.00625,8429632],[.18438,-.12187,.00625,.00625,12640384],[.2625,-.12187,.15,.00625,12640352],[.34063,-.12187,.00625,.00625,12640384],[.34687,-.12187,.00625,.00625,10535008],[-.49688,-.12812,.00625,.00625,12640384],[-.41563,-.12812,.15625,.00625,12640352],[-.33437,-.12812,.00625,.00625,12640384],[-.20938,-.12812,.00625,.00625,6324256],[-.20312,-.12812,.00625,.00625,12640384],[-.08125,-.12812,.2375,.00625,12640352],[.04063,-.12812,.00625,.00625,12640384],[.04688,-.12812,.00625,.00625,10543232],[.18438,-.12812,.00625,.00625,12640384],[.2625,-.12812,.15,.00625,12640352],[.34063,-.12812,.00625,.00625,12640384],[-.49688,-.13437,.00625,.00625,12640384],[-.41875,-.13437,.15,.00625,12640352],[-.34063,-.13437,.00625,.00625,14737504],[-.33437,-.13437,.00625,.00625,10535040],[-.20312,-.13437,.00625,.00625,12640384],[-.08125,-.13437,.2375,.00625,12640352],[.04063,-.13437,.00625,.00625,12640384],[.18438,-.13437,.00625,.00625,10535008],[.25938,-.13437,.14375,.00625,12640352],[.33437,-.13437,.00625,.00625,14737536],[.34063,-.13437,.00625,.00625,10535008],[-.49688,-.14062,.00625,.00625,12640384],[-.41875,-.14062,.15,.00625,12640352],[-.34063,-.14062,.00625,.00625,14737536],[-.20312,-.14062,.00625,.00625,10543232],[-.08438,-.14062,.23125,.00625,12640352],[.03438,-.14062,.00625,.00625,12640384],[.04063,-.14062,.00625,.00625,10535008],[.18438,-.14062,.00625,.00625,8429632],[.19062,-.14062,.00625,.00625,14737536],[.25938,-.14062,.13125,.00625,12640352],[.32812,-.14062,.00625,.00625,14737504],[.33437,-.14062,.00625,.00625,12640384],[-.49688,-.14688,.00625,.00625,10535008],[-.42188,-.14688,.14375,.00625,12640352],[-.34687,-.14688,.00625,.00625,14737536],[-.34063,-.14688,.00625,.00625,12640384],[-.20312,-.14688,.00625,.00625,8437856],[-.08438,-.14688,.23125,.00625,12640352],[.03438,-.14688,.00625,.00625,12640384],[.19062,-.14688,.00625,.00625,14737536],[.25,-.14688,.1125,.00625,12640352],[.30938,-.14688,.00625,.00625,14737504],[.31875,-.14688,.0125,.00625,12640352],[.32812,-.14688,.00625,.00625,12640384],[.33437,-.14688,.00625,.00625,10535008],[-.49062,-.15313,.00625,.00625,12640384],[-.41875,-.15313,.1375,.00625,12640352],[-.34687,-.15313,.00625,.00625,12640384],[-.34063,-.15313,.00625,.00625,8429664],[-.20312,-.15313,.00625,.00625,6332480],[-.0875,-.15313,.225,.00625,12640352],[.02813,-.15313,.00625,.00625,12640384],[.03438,-.15313,.00625,.00625,6332480],[.19062,-.15313,.00625,.00625,12640384],[.19687,-.15313,.00625,.00625,14737536],[.2625,-.15313,.125,.00625,12640352],[.32812,-.15313,.00625,.00625,12640384],[-.49062,-.15937,.00625,.00625,12640384],[-.41875,-.15937,.1375,.00625,12640352],[-.34687,-.15937,.00625,.00625,10543232],[-.19687,-.15937,.00625,.00625,14737536],[-.0875,-.15937,.2125,.00625,12640352],[.02187,-.15937,.00625,.00625,12640384],[.02813,-.15937,.00625,.00625,10535008],[.19687,-.15937,.00625,.00625,12640384],[.25938,-.15937,.11875,.00625,12640352],[.32188,-.15937,.00625,.00625,12640384],[.32812,-.15937,.00625,.00625,8429664],[-.49062,-.16562,.00625,.00625,10535008],[-.48438,-.16562,.00625,.00625,14737504],[-.41875,-.16562,.125,.00625,12640352],[-.35313,-.16562,.00625,.00625,12640384],[-.34687,-.16562,.00625,.00625,8429632],[-.19687,-.16562,.00625,.00625,12640384],[-.08438,-.16562,.21875,.00625,12640352],[.19687,-.16562,.00625,.00625,10543232],[.20312,-.16562,.00625,.00625,14737536],[.2125,-.16562,.0125,.00625,12640352],[.22187,-.16562,.00625,.00625,14737504],[.26875,-.16562,.0875,.00625,12640352],[.31562,-.16562,.00625,.00625,12640384],[.32188,-.16562,.00625,.00625,10535040],[-.48438,-.17188,.00625,.00625,14737536],[-.41875,-.17188,.125,.00625,12640352],[-.35313,-.17188,.00625,.00625,10535008],[-.19687,-.17188,.00625,.00625,10535008],[-.09062,-.17188,.20625,.00625,12640352],[.01562,-.17188,.00625,.00625,12640384],[.02187,-.17188,.00625,.00625,8429632],[.20312,-.17188,.00625,.00625,10535008],[.20938,-.17188,.00625,.00625,14737536],[.25938,-.17188,.09375,.00625,12640352],[.3125,-.17188,.0125,.00625,12640384],[-.48438,-.17813,.00625,.00625,12640384],[-.47813,-.17813,.00625,.00625,14737504],[-.41875,-.17813,.1125,.00625,12640352],[-.35938,-.17813,.00625,.00625,12640384],[-.19687,-.17813,.00625,.00625,8437856],[-.19062,-.17813,.00625,.00625,12640384],[-.09062,-.17813,.19375,.00625,12640352],[.00937,-.17813,.00625,.00625,14737504],[.01562,-.17813,.00625,.00625,12640384],[.20938,-.17813,.00625,.00625,8437856],[.21563,-.17813,.00625,.00625,12640384],[.25938,-.17813,.08125,.00625,12640352],[.30312,-.17813,.00625,.00625,12640384],[.30938,-.17813,.00625,.00625,10543232],[-.48438,-.18438,.00625,.00625,12640384],[-.47813,-.18438,.00625,.00625,14737536],[-.47187,-.18438,.00625,.00625,12640320],[-.41563,-.18438,.10625,.00625,12640352],[-.35938,-.18438,.00625,.00625,10535008],[-.19062,-.18438,.00625,.00625,14737536],[-.0875,-.18438,.2,.00625,12640352],[.22187,-.18438,.00625,.00625,12640384],[.25625,-.18438,.0625,.00625,12640352],[.29063,-.18438,.00625,.00625,12640384],[.29688,-.18438,.00625,.00625,12640352],[.30312,-.18438,.00625,.00625,8437856],[-.47813,-.19062,.00625,.00625,12640352],[-.47187,-.19062,.00625,.00625,14737504],[-.41875,-.19062,.1,.00625,12640352],[-.36562,-.19062,.00625,.00625,14737536],[-.19062,-.19062,.00625,.00625,12640384],[-.17813,-.19062,.01875,.00625,12640352],[-.16562,-.19062,.00625,.00625,14737504],[-.08125,-.19062,.1625,.00625,12640352],[.00313,-.19062,.00625,.00625,12640384],[.00937,-.19062,.00625,.00625,8437856],[.22187,-.19062,.00625,.00625,6324288],[.22812,-.19062,.00625,.00625,8437856],[.24063,-.19062,.01875,.00625,12640384],[.25312,-.19062,.00625,.00625,14737536],[.25938,-.19062,.00625,.00625,12640352],[.26562,-.19062,.00625,.00625,14737536],[.27813,-.19062,.01875,.00625,12640384],[.29063,-.19062,.00625,.00625,10535008],[-.47813,-.19687,.00625,.00625,12640384],[-.47187,-.19687,.00625,.00625,14737504],[-.42188,-.19687,.09375,.00625,12640352],[-.36875,-.19687,.0125,.00625,12640384],[-.19062,-.19687,.00625,.00625,10535008],[-.18438,-.19687,.00625,.00625,14737536],[-.17188,-.19687,.01875,.00625,12640352],[-.15937,-.19687,.00625,.00625,14737504],[-.08125,-.19687,.15,.00625,12640352],[-.00313,-.19687,.00625,.00625,12640384],[.00313,-.19687,.00625,.00625,10535008],[.24063,-.19687,.00625,.00625,6332512],[.24688,-.19687,.00625,.00625,10535040],[.25312,-.19687,.00625,.00625,10543232],[.2625,-.19687,.0125,.00625,12640384],[.27187,-.19687,.00625,.00625,10535008],[.27813,-.19687,.00625,.00625,8429664],[-.47813,-.20312,.00625,.00625,8429664],[-.47187,-.20312,.00625,.00625,12640384],[-.42188,-.20312,.09375,.00625,12640352],[-.37188,-.20312,.00625,.00625,12640384],[-.18438,-.20312,.00625,.00625,12640384],[-.09688,-.20312,.16875,.00625,12640352],[-.00625,-.20312,.0125,.00625,12640384],[-.47187,-.20938,.00625,.00625,12640384],[-.425,-.20938,.0875,.00625,12640352],[-.375,-.20938,.0125,.00625,12640384],[-.18438,-.20938,.00625,.00625,8437856],[-.175,-.20938,.0125,.00625,12640384],[-.1625,-.20938,.0125,.00625,12640352],[-.15313,-.20938,.00625,.00625,14737504],[-.08125,-.20938,.1375,.00625,12640352],[-.00937,-.20938,.00625,.00625,12640384],[-.47187,-.21563,.00625,.00625,8429664],[-.46563,-.21563,.00625,.00625,14737536],[-.45937,-.21563,.00625,.00625,14737504],[-.425,-.21563,.0625,.00625,12640352],[-.39062,-.21563,.00625,.00625,14737504],[-.38438,-.21563,.00625,.00625,12640352],[-.37812,-.21563,.00625,.00625,12640384],[-.37188,-.21563,.00625,.00625,8437856],[-.17813,-.21563,.00625,.00625,10543232],[-.17188,-.21563,.00625,.00625,12640384],[-.09375,-.21563,.15,.00625,12640352],[-.01562,-.21563,.00625,.00625,12640384],[-.00937,-.21563,.00625,.00625,8437856],[-.46563,-.22187,.00625,.00625,12640384],[-.425,-.22187,.075,.00625,12640352],[-.38438,-.22187,.00625,.00625,14737504],[-.37812,-.22187,.00625,.00625,10543200],[-.16875,-.22187,.0125,.00625,12640384],[-.09375,-.22187,.1375,.00625,12640352],[-.02187,-.22187,.00625,.00625,12640384],[-.01562,-.22187,.00625,.00625,10543200],[-.46563,-.22812,.00625,.00625,8437856],[-.45937,-.22812,.00625,.00625,12640384],[-.425,-.22812,.0625,.00625,12640352],[-.39062,-.22812,.00625,.00625,14737504],[-.38438,-.22812,.00625,.00625,12640384],[-.37812,-.22812,.00625,.00625,8437856],[-.1625,-.22812,.0125,.00625,12640384],[-.09375,-.22812,.125,.00625,12640352],[-.02813,-.22812,.00625,.00625,12640384],[-.02187,-.22812,.00625,.00625,10543232],[-.45937,-.23438,.00625,.00625,12640384],[-.45,-.23438,.0125,.00625,12640352],[-.44062,-.23438,.00625,.00625,14737504],[-.4125,-.23438,.05,.00625,12640352],[-.38438,-.23438,.00625,.00625,10543232],[-.15625,-.23438,.0125,.00625,12640384],[-.09375,-.23438,.1125,.00625,12640352],[-.03438,-.23438,.00625,.00625,12640384],[-.02813,-.23438,.00625,.00625,10535008],[-.45937,-.24063,.00625,.00625,10535008],[-.45312,-.24063,.00625,.00625,12640384],[-.42188,-.24063,.05625,.00625,12640352],[-.39062,-.24063,.00625,.00625,14737504],[-.15313,-.24063,.00625,.00625,10535008],[-.14688,-.24063,.00625,.00625,12640384],[-.09375,-.24063,.1,.00625,12640352],[-.04063,-.24063,.00625,.00625,12640384],[-.03438,-.24063,.00625,.00625,8429664],[-.45312,-.24688,.00625,.00625,10543232],[-.42188,-.24688,.05625,.00625,12640352],[-.39062,-.24688,.00625,.00625,10543200],[-.14688,-.24688,.00625,.00625,6324288],[-.14062,-.24688,.00625,.00625,10543232],[-.13437,-.24688,.00625,.00625,12640384],[-.09062,-.24688,.08125,.00625,12640352],[-.04688,-.24688,.00625,.00625,10543232],[-.45312,-.25312,.00625,.00625,8429664],[-.44688,-.25312,.00625,.00625,12640384],[-.42188,-.25312,.04375,.00625,12640352],[-.39687,-.25312,.00625,.00625,14737536],[-.12812,-.25312,.00625,.00625,12640384],[-.12187,-.25312,.00625,.00625,10535008],[-.1125,-.25312,.0125,.00625,12640384],[-.1,-.25312,.0125,.00625,14737536],[-.09062,-.25312,.00625,.00625,12640384],[-.08438,-.25312,.00625,.00625,14737536],[-.07187,-.25312,.01875,.00625,12640384],[-.05937,-.25312,.00625,.00625,10543200],[-.05312,-.25312,.00625,.00625,6332480],[-.44688,-.25938,.00625,.00625,10535008],[-.425,-.25938,.0375,.00625,12640352],[-.40313,-.25938,.00625,.00625,14737536],[-.39687,-.25938,.00625,.00625,12640384],[-.11563,-.25938,.00625,.00625,8429664],[-.10938,-.25938,.00625,.00625,10535008],[-.10312,-.25938,.00625,.00625,10543232],[-.09375,-.25938,.0125,.00625,12640384],[-.08438,-.25938,.00625,.00625,10543232],[-.07812,-.25938,.00625,.00625,10535008],[-.07187,-.25938,.00625,.00625,6332512],[-.44062,-.26562,.00625,.00625,12640384],[-.42188,-.26562,.03125,.00625,12640352],[-.40313,-.26562,.00625,.00625,14737536],[-.44062,-.27187,.00625,.00625,8429664],[-.43438,-.27187,.00625,.00625,12640384],[-.42188,-.27187,.01875,.00625,12640352],[-.40937,-.27187,.00625,.00625,14737504],[-.40313,-.27187,.00625,.00625,10543200],[-.39687,-.27187,.00625,.00625,4227136],[-.43438,-.27813,.00625,.00625,10543232],[-.425,-.27813,.0125,.00625,12640352],[-.41563,-.27813,.00625,.00625,12640320],[-.40937,-.27813,.00625,.00625,12640384],[-.40313,-.27813,.00625,.00625,10535008],[-.42812,-.28437,.00625,.00625,12640384],[-.41875,-.28437,.0125,.00625,12640352],[-.40937,-.28437,.00625,.00625,12640384],[-.42812,-.29063,.00625,.00625,10535008],[-.41875,-.29063,.0125,.00625,12640384],[-.40937,-.29063,.00625,.00625,8429632],[-.42188,-.29688,.00625,.00625,12640384],[-.41563,-.29688,.00625,.00625,12640416],[-.42188,-.30312,.00625,.00625,6332512]]},cxo:{ratio:.5938,spans:[[-.21563,.29375,.21875,.00625,15784080],[-.10313,.29375,.00625,.00625,7901304],[-.09687,.29375,.00625,.00625,3164256],[.10625,.29375,.025,.00625,15765624],[.24687,.29375,.00625,.00625,7901352],[.28438,.29375,.06875,.00625,4749456],[.32188,.29375,.00625,.00625,7901352],[-.24687,.2875,.20625,.00625,15777936],[-.125,.2875,.0375,.00625,16767072],[-.10313,.2875,.00625,.00625,6316128],[-.09375,.2875,.01249,.00625,3164280],[.10625,.2875,.0375,.00625,15765624],[.26563,.2875,.09374,.00625,6322320],[.32813,.2875,.03123,.00625,3170424],[.34688,.2875,.00625,.00625,6328464],[-.24687,.28125,.24375,.00625,15777936],[-.11563,.28125,.01874,.00625,16767072],[-.09688,.28125,.01876,.00625,4737120],[-.08437,.28125,.00625,.00625,6322320],[.10625,.28125,.05,.00625,15765624],[.25313,.28125,.10626,.00625,6322320],[.33438,.28125,.05625,.00625,3170424],[-.37187,.275,.01875,.00625,15777936],[-.23438,.275,.25625,.00625,16754784],[-.09376,.275,.025,.00625,3164256],[-.07812,.275,.00625,.00625,4749456],[.10625,.275,.06251,.00625,15765624],[.28438,.275,.19375,.00625,4749456],[-.38437,.26875,.01875,.00625,15777936],[-.24063,.26875,.26875,.00625,16754784],[-.09063,.26875,.03125,.00625,3164280],[-.07188,.26875,.00625,.00625,6322320],[.10625,.26875,.07499,.00625,14192736],[.28437,.26875,.21876,.00625,4743312],[-.25625,.2625,.2875,.00625,15777912],[-.10938,.2625,.00625,.00625,9474144],[-.0875,.2625,.0375,.00625,3164280],[-.06562,.2625,.00625,.00625,4749456],[.09688,.2625,.06876,.00625,14192736],[.1375,.2625,.01249,.00625,16736328],[.14687,.2625,.00625,.00625,15759480],[.28437,.2625,.23124,.00625,4743312],[-.40625,.25625,.01249,.00625,15777936],[-.25625,.25625,.2875,.00625,16754784],[-.0875,.25625,.05002,.00625,4743264],[-.05938,.25625,.00625,.00625,6322320],[.0625,.25625,.01251,.00625,14192760],[.1125,.25625,.0875,.00625,16742496],[.16251,.25625,.0125,.00625,6322296],[.29063,.25625,.24375,.00625,3170448],[-.26875,.25,.3,.00625,15777912],[-.11562,.25,.00625,.00625,11047008],[-.08438,.25,.05626,.00625,3164256],[-.05312,.25,.00625,.00625,6322320],[.09062,.25,.08127,.00625,14192736],[.14375,.25,.02499,.00625,16736328],[.15938,.25,.00625,.00625,12607584],[.29063,.25,.25624,.00625,4743288],[-.27187,.24375,.30623,.00625,15777912],[-.08438,.24375,.06874,.00625,4743264],[-.04688,.24375,.00625,.00625,6322320],[.0875,.24375,.0875,.00625,14192736],[.14688,.24375,.03126,.00625,16736328],[.16563,.24375,.00625,.00625,12607584],[.29688,.24375,.25624,.00625,4743288],[-.27812,.2375,.30624,.00625,15771744],[-.12188,.2375,.00625,.00625,9468024],[-.07813,.2375,.08124,.00625,3164256],[.08438,.2375,.09375,.00625,14192736],[.15313,.2375,.04375,.00625,16736352],[.30312,.2375,.25626,.00625,4743288],[-.28438,.23125,.30624,.00625,15771744],[-.12812,.23125,.00625,.00625,11047008],[-.08125,.23125,.08751,.00625,3164256],[-.03437,.23125,.00625,.00625,4743312],[.08126,.23125,.1,.00625,14192736],[.15625,.23125,.04999,.00625,16736352],[.30937,.23125,.25626,.00625,4743288],[.44063,.23125,.00625,.00625,9480384],[-.2875,.225,.31249,.00625,15771744],[-.07813,.225,.10625,.00625,3164256],[.07812,.225,.10626,.00625,14192736],[.15937,.225,.05624,.00625,16736352],[.31563,.225,.25625,.00625,4743288],[-.29688,.21875,.30625,.00625,15771768],[-.14062,.21875,.00625,.00625,12619872],[-.08125,.21875,.1125,.00625,3164256],[-.02187,.21875,.00625,.00625,4743312],[.04375,.21875,.05001,.00625,14192760],[.12813,.21875,.11875,.00625,16742496],[.19063,.21875,.00625,.00625,12607584],[.32188,.21875,.25625,.00625,4743288],[-.30312,.2125,.30624,.00625,15771768],[-.14687,.2125,.00625,.00625,11047032],[-.08125,.2125,.12501,.00625,3164256],[-.01562,.2125,.00625,.00625,4749456],[.07187,.2125,.11876,.00625,14192736],[.16563,.2125,.06875,.00625,16736352],[.32812,.2125,.25625,.00625,4743288],[-.30937,.20625,.30625,.00625,15771768],[-.14688,.20625,.01875,.00625,6322296],[-.07188,.20625,.13125,.00625,3164280],[.06875,.20625,.125,.00625,14192736],[.16875,.20625,.07499,.00625,16736352],[.33437,.20625,.25625,.00625,4743288],[-.31563,.2,.29374,.00625,15765600],[-.16563,.2,.00625,.00625,7895160],[-.08125,.2,.16251,.00625,3170424],[.03438,.2,.06875,.00625,12619872],[.13438,.2,.13125,.00625,16742496],[.20625,.2,.0125,.00625,15747144],[.3375,.2,.25001,.00625,4743288],[-.3375,.19375,.26251,.00625,15771768],[-.19687,.19375,.01875,.00625,12619872],[-.18125,.19375,.01251,.00625,7895160],[-.08437,.19375,.18125,.00625,3170424],[.06875,.19375,.125,.00625,14192736],[.17187,.19375,.08124,.00625,16736352],[.21562,.19375,.00625,.00625,11034720],[.34375,.19375,.24998,.00625,3170424],[-.46875,.1875,.01249,.00625,15771792],[-.39375,.1875,.1375,.00625,16748640],[-.31563,.1875,.01875,.00625,15777912],[-.10312,.1875,.23124,.00625,3170424],[.07187,.1875,.11877,.00625,14192736],[.17188,.1875,.08125,.00625,16736352],[.21562,.1875,.00625,.00625,12601440],[.2375,.1875,.03751,.00625,3170424],[.25938,.1875,.00625,.00625,7895184],[.3125,.1875,.01251,.00625,6322320],[.39688,.1875,.15626,.00625,3170424],[-.40312,.18125,.14375,.00625,15771768],[-.16563,.18125,.10625,.00625,4749456],[-.05,.18125,.125,.00625,3164280],[.01562,.18125,.00625,.00625,6322296],[.04376,.18125,.05,.00625,14186568],[.12813,.18125,.11875,.00625,16748640],[.2,.18125,.02499,.00625,16730184],[.21562,.18125,.00625,.00625,12601440],[.22813,.18125,.01875,.00625,3170424],[.24062,.18125,.00625,.00625,9480384],[.32812,.18125,.00625,.00625,7901352],[.40312,.18125,.14375,.00625,3170424],[-.40938,.175,.14374,.00625,15771768],[-.09375,.175,.23749,.00625,4743312],[.08124,.175,.11252,.00625,14186592],[.175,.175,.07499,.00625,16736328],[.21875,.175,.01251,.00625,7889016],[.22813,.175,.00625,.00625,9480360],[.34687,.175,.01876,.00625,6322320],[.41875,.175,.125,.00625,3170424],[-.41563,.16875,.13125,.00625,15771768],[-.15312,.16875,.10624,.00625,4749456],[-.0375,.16875,.12499,.00625,3164280],[.02812,.16875,.00625,.00625,6322296],[.08125,.16875,.10001,.00625,14186568],[.16875,.16875,.07499,.00625,16736352],[.20937,.16875,.00625,.00625,7882848],[.21562,.16875,.00625,.00625,4743288],[.41563,.16875,.13125,.00625,4743288],[-.42188,.1625,.11877,.00625,15765600],[-.35938,.1625,.00625,.00625,15784080],[-.08125,.1625,.23752,.00625,4743312],[.0875,.1625,.1,.00625,14186592],[.16875,.1625,.06251,.00625,16736328],[.20312,.1625,.00625,.00625,7882848],[.20937,.1625,.00625,.00625,6322320],[.37188,.1625,.03125,.00625,6322320],[.4375,.1625,.10001,.00625,3170424],[-.43125,.15625,.11251,.00625,15765624],[-.36875,.15625,.01251,.00625,16760928],[-.07499,.15625,.23749,.00625,4743312],[.09063,.15625,.09375,.00625,14186592],[.16562,.15625,.05626,.00625,16736328],[.19688,.15625,.00625,.00625,7882848],[.20312,.15625,.00625,.00625,4743288],[.38125,.15625,.03751,.00625,6322320],[.44375,.15625,.08751,.00625,3170424],[-.42813,.15,.11875,.00625,15765600],[-.06875,.15,.23752,.00625,4743312],[.09375,.15,.08751,.00625,14186592],[.16249,.15,.05,.00625,16736328],[.19376,.15,.0125,.00625,7888992],[.39063,.15,.04375,.00625,4749456],[.45,.15,.075,.00625,3164280],[-.4875,.14375,.01249,.00625,15771768],[-.44063,.14375,.08125,.00625,16742496],[-.38749,.14375,.02499,.00625,15777888],[-.0625,.14375,.23749,.00625,4743288],[.09687,.14375,.08127,.00625,14186592],[.15937,.14375,.04375,.00625,16736328],[.18437,.14375,.00625,.00625,7888992],[.19063,.14375,.00625,.00625,3170424],[.39688,.14375,.04375,.00625,4749456],[.45625,.14375,.075,.00625,3164280],[-.44687,.1375,.09373,.00625,15765624],[-.39063,.1375,.01874,.00625,16760928],[-.37812,.1375,.00625,.00625,15784080],[-.05626,.1375,.2375,.00625,4743312],[.10313,.1375,.08125,.00625,14186592],[.15938,.1375,.03126,.00625,16736328],[.17812,.1375,.00625,.00625,7888992],[.18437,.1375,.00625,.00625,3170424],[.37813,.1375,.00625,.00625,7901352],[.43749,.1375,.11251,.00625,3170448],[-.43749,.13125,.11247,.00625,15765600],[-.05,.13125,.23751,.00625,4743312],[.10625,.13125,.075,.00625,14186592],[.15625,.13125,.025,.00625,16736328],[.17188,.13125,.00625,.00625,7888992],[.18124,.13125,.0125,.00625,3170424],[.40626,.13125,.05,.00625,4749456],[.46249,.13125,.0625,.00625,3164280],[-.45313,.125,.08124,.00625,15759456],[-.4,.125,.02501,.00625,16760928],[-.38438,.125,.00625,.00625,15784104],[-.04375,.125,.23751,.00625,4743288],[.10312,.125,.05627,.00625,12613728],[.14688,.125,.03126,.00625,16736352],[.16563,.125,.00625,.00625,7888992],[.175,.125,.0125,.00625,3170424],[.44375,.125,.1125,.00625,3170448],[-.49688,.11875,.00625,.00625,15771792],[-.45625,.11875,.07499,.00625,16742496],[-.40312,.11875,.03125,.00625,15777888],[-.0375,.11875,.23748,.00625,3170424],[.10625,.11875,.05,.00625,12613728],[.14375,.11875,.02499,.00625,16736352],[.15938,.11875,.00625,.00625,7888992],[.17187,.11875,.01874,.00625,3170424],[.41563,.11875,.05626,.00625,4749456],[.47187,.11875,.05624,.00625,3164280],[-.44375,.1125,.11251,.00625,15765600],[-.03437,.1125,.23125,.00625,3170424],[.08437,.1125,.00625,.00625,6322320],[.10938,.1125,.04375,.00625,14186592],[.14062,.1125,.01874,.00625,16736328],[.15312,.1125,.00625,.00625,7888992],[.16563,.1125,.01875,.00625,3170424],[.41875,.1125,.0625,.00625,4749456],[.475,.1125,.05,.00625,3164280],[-.4625,.10625,.07501,.00625,15759456],[-.40937,.10625,.03125,.00625,16760928],[-.39062,.10625,.00625,.00625,15784104],[-.02812,.10625,.23125,.00625,3170424],[.09062,.10625,.00625,.00625,6322320],[.1125,.10625,.0375,.00625,14186592],[.1375,.10625,.01249,.00625,16736328],[.15625,.10625,.02501,.00625,7889016],[.17188,.10625,.00625,.00625,3164280],[.44687,.10625,.10624,.00625,3170448],[-.4625,.1,.07501,.00625,15765624],[-.40937,.1,.03125,.00625,16760928],[-.02186,.1,.23123,.00625,3170424],[.09688,.1,.00625,.00625,6322320],[.11875,.1,.0375,.00625,14186592],[.14062,.1,.00625,.00625,7888992],[.15625,.1,.025,.00625,3170424],[.17188,.1,.00625,.00625,6322320],[.44687,.1,.10625,.00625,3170424],[-.4625,.09375,.07501,.00625,15765624],[-.40937,.09375,.03125,.00625,16760928],[-.0125,.09375,.23751,.00625,4743288],[.11876,.09375,.02499,.00625,15759456],[.13438,.09375,.00625,.00625,7888992],[.15625,.09375,.03751,.00625,3170424],[.425,.09375,.0625,.00625,6322320],[.475,.09375,.03751,.00625,3170424],[.49687,.09375,.00625,.00625,1585248],[-.46563,.0875,.06876,.00625,15759480],[-.4125,.0875,.03751,.00625,16760928],[-.00938,.0875,.23125,.00625,4743288],[.10938,.0875,.00625,.00625,9468024],[.11875,.0875,.0125,.00625,15759456],[.12813,.0875,.00625,.00625,7888992],[.15313,.0875,.04375,.00625,3170424],[.39687,.0875,.00625,.00625,6322344],[.44688,.0875,.09374,.00625,3170448],[.49687,.0875,.00625,.00625,1585248],[-.46563,.08125,.06876,.00625,15759456],[-.4125,.08125,.03751,.00625,16760928],[-.00625,.08125,.22499,.00625,3170424],[.10938,.08125,.00625,.00625,7895184],[.11562,.08125,.00625,.00625,15759456],[.12187,.08125,.00625,.00625,7888992],[.15,.08125,.05,.00625,3170424],[.44375,.08125,.10001,.00625,3170424],[.49687,.08125,.00625,.00625,1585248],[-.46563,.075,.06876,.00625,15759456],[-.4125,.075,.03751,.00625,16760928],[-.11875,.075,.01251,.00625,6328464],[-.03437,.075,.15625,.00625,3164280],[.07813,.075,.06876,.00625,4749456],[.11562,.075,.00625,.00625,15759456],[.12187,.075,.00625,.00625,11034720],[.15,.075,.05,.00625,3164280],[.44375,.075,.10002,.00625,3170424],[.49687,.075,.00625,.00625,1585248],[-.49063,.06875,.01875,.00625,15759480],[-.45938,.06875,.04375,.00625,16736328],[-.41562,.06875,.04375,.00625,15771744],[-.11875,.06875,.02499,.00625,6322320],[-.03124,.06875,.15,.00625,3164280],[.075,.06875,.0625,.00625,4749456],[.11876,.06875,.02499,.00625,12613728],[.15313,.06875,.04375,.00625,3164256],[.39687,.06875,.00625,.00625,6328488],[.44688,.06875,.09376,.00625,3170424],[.49687,.06875,.00625,.00625,1585248],[-.49688,.0625,.00625,.00625,15765624],[-.4625,.0625,.06249,.00625,16736352],[-.4125,.0625,.03751,.00625,16760928],[-.12188,.0625,.03125,.00625,6322320],[-.00313,.0625,.20626,.00625,3170424],[.10313,.0625,.00625,.00625,9468024],[.11875,.0625,.02499,.00625,15759456],[.13438,.0625,.00625,.00625,11034720],[.15625,.0625,.03751,.00625,1585224],[.43437,.0625,.08126,.00625,4749456],[.4875,.0625,.02499,.00625,3164256],[-.46875,.05625,.06251,.00625,15753312],[-.41563,.05625,.04375,.00625,16754784],[-.12188,.05625,.04374,.00625,6322320],[-.00313,.05625,.19375,.00625,3170424],[.09688,.05625,.00625,.00625,9468024],[.11875,.05625,.0375,.00625,15759456],[.14062,.05625,.00625,.00625,11034720],[.15937,.05625,.03126,.00625,1585224],[.44687,.05625,.10624,.00625,3170424],[-.46875,.05,.06251,.00625,15753312],[-.4125,.05,.05001,.00625,16754784],[-.12187,.05,.05625,.00625,6322320],[-.025,.05,.13751,.00625,3164280],[.06563,.05,.04375,.00625,4749456],[.09062,.05,.00625,.00625,9468024],[.11875,.05,.04999,.00625,15759432],[.14687,.05,.00625,.00625,11034720],[.1625,.05,.02501,.00625,3158088],[.44686,.05,.10626,.00625,3170424],[-.49688,.04375,.00625,.00625,15765648],[-.44375,.04375,.09998,.00625,16736352],[-.39062,.04375,.00625,.00625,15777912],[-.12813,.04375,.05625,.00625,6328488],[-.00938,.04375,.18125,.00625,3170448],[.08437,.04375,.00625,.00625,9468024],[.09688,.04375,.01876,.00625,14180424],[.12812,.04375,.04374,.00625,16742496],[.15312,.04375,.00625,.00625,11028576],[.16563,.04375,.01875,.00625,1585224],[.17812,.04375,.00625,.00625,4737120],[.44062,.04375,.10624,.00625,3170424],[.49687,.04375,.00625,.00625,1585224],[-.46562,.0375,.05625,.00625,16736328],[-.4125,.0375,.05001,.00625,16754784],[-.15937,.0375,.00625,.00625,6328488],[-.04063,.0375,.23125,.00625,4743312],[.07812,.0375,.00625,.00625,9468024],[.10625,.0375,.05,.00625,14186568],[.14375,.0375,.02499,.00625,16736352],[.15938,.0375,.00625,.00625,11028576],[.17187,.0375,.01874,.00625,3158088],[.4375,.0375,.10001,.00625,4743288],[.49062,.0375,.00625,.00625,1591392],[.49687,.0375,.00625,.00625,6322320],[-.46562,.03125,.05625,.00625,15753312],[-.4125,.03125,.05,.00625,16754784],[-.38438,.03125,.00625,.00625,15777936],[-.125,.03125,.08751,.00625,4749456],[-.01875,.03125,.12501,.00625,3164280],[.05625,.03125,.025,.00625,4749456],[.07188,.03125,.00625,.00625,9468024],[.10312,.03125,.05625,.00625,14186568],[.14688,.03125,.03126,.00625,16736352],[.16563,.03125,.00625,.00625,11028576],[.175,.03125,.01249,.00625,3158088],[.38438,.03125,.00625,.00625,6322320],[.44062,.03125,.10625,.00625,3170424],[-.4375,.025,.11249,.00625,15759456],[-.12501,.025,.10002,.00625,4749456],[-.01562,.025,.11875,.00625,3164280],[.05312,.025,.01875,.00625,4749456],[.06563,.025,.00625,.00625,9468e3],[.1,.025,.06251,.00625,14186568],[.15,.025,.0375,.00625,16736352],[.17188,.025,.00625,.00625,11028576],[.18124,.025,.0125,.00625,3158088],[.43438,.025,.10625,.00625,4743312],[.49062,.025,.00625,.00625,1585224],[-.4875,.01875,.01249,.00625,15759480],[-.45937,.01875,.04375,.00625,16736328],[-.40625,.01875,.0625,.00625,16754784],[-.12812,.01875,.10625,.00625,4749456],[-.01563,.01875,.11874,.00625,3164256],[.05,.01875,.0125,.00625,4749456],[.05937,.01875,.00625,.00625,9468e3],[.09688,.01875,.06875,.00625,14186568],[.15313,.01875,.04375,.00625,16736352],[.17812,.01875,.00625,.00625,11028576],[.18437,.01875,.00625,.00625,3158088],[.19063,.01875,.00625,.00625,4737144],[.37813,.01875,.00625,.00625,6322320],[.4375,.01875,.11249,.00625,3170424],[-.4625,.0125,.05001,.00625,15753288],[-.40313,.0125,.06875,.00625,16754784],[-.13125,.0125,.1125,.00625,4749456],[-.0125,.0125,.125,.00625,3164280],[.05312,.0125,.00625,.00625,9468e3],[.09375,.0125,.075,.00625,14186568],[.15625,.0125,.04999,.00625,16736352],[.18437,.0125,.00625,.00625,11028576],[.19063,.0125,.00625,.00625,4737120],[.43125,.0125,.1125,.00625,3170424],[.49062,.0125,.00625,.00625,6322320],[-.4625,.00625,.05001,.00625,15753312],[-.40313,.00625,.06875,.00625,16754784],[-.36562,.00625,.00625,.00625,15777960],[-.13125,.00625,.12501,.00625,4749456],[-.01563,.00625,.10626,.00625,3164256],[.04063,.00625,.00625,.00625,4743312],[.04688,.00625,.00625,.00625,9468e3],[.09062,.00625,.08125,.00625,14186568],[.15938,.00625,.05625,.00625,16736352],[.19063,.00625,.00625,.00625,11028576],[.19688,.00625,.00625,.00625,3164256],[.42812,.00625,.11877,.00625,4749456],[-.425,0,.12501,.00625,15759456],[-.35938,0,.00625,.00625,15777936],[-.08125,0,.23752,.00625,4743288],[.04063,0,.00625,.00625,9468e3],[.0875,0,.08751,.00625,14186568],[.1625,0,.0625,.00625,16736352],[.19688,0,.00625,.00625,11028576],[.20312,0,.00625,.00625,4737120],[.425,0,.12501,.00625,3170424],[-.45625,-.00625,.05,.00625,15753312],[-.39375,-.00625,.07499,.00625,16754784],[-.35313,-.00625,.00625,.00625,15777936],[-.13749,-.00625,.1375,.00625,4749456],[-.02188,-.00625,.09376,.00625,3164256],[.02812,-.00625,.00625,.00625,4743312],[.03438,-.00625,.00625,.00625,9468e3],[.08438,-.00625,.09376,.00625,14186568],[.16563,-.00625,.06875,.00625,16736352],[.20312,-.00625,.00625,.00625,11028576],[.20937,-.00625,.00625,.00625,4737120],[.41874,-.00625,.125,.00625,3170424],[-.47813,-.0125,.00625,.00625,15759480],[-.45313,-.0125,.04374,.00625,16736328],[-.3875,-.0125,.0875,.00625,16754784],[-.09375,-.0125,.23749,.00625,4743288],[.02812,-.0125,.00625,.00625,9468e3],[.08125,-.0125,.10001,.00625,14186568],[.16875,-.0125,.07499,.00625,16736352],[.20937,-.0125,.00625,.00625,11028576],[.21562,-.0125,.00625,.00625,3158112],[.22188,-.0125,.00625,.00625,6316152],[.41251,-.0125,.13749,.00625,4743288],[-.45313,-.01875,.04374,.00625,15753312],[-.38125,-.01875,.10001,.00625,16754784],[-.09687,-.01875,.23124,.00625,3164280],[.02187,-.01875,.00625,.00625,9468e3],[.07813,-.01875,.10625,.00625,14186568],[.17187,-.01875,.08124,.00625,16736352],[.21562,-.01875,.00625,.00625,9455712],[.22188,-.01875,.00625,.00625,1591392],[.22813,-.01875,.00625,.00625,4743288],[.40624,-.01875,.1375,.00625,4743288],[-.47187,-.025,.00625,.00625,15759480],[-.45,-.025,.0375,.00625,15747144],[-.375,-.025,.1125,.00625,16754784],[-.10312,-.025,.23124,.00625,3170424],[.01562,-.025,.00625,.00625,9468e3],[.04688,-.025,.05626,.00625,14192712],[.14375,-.025,.13751,.00625,16742496],[.21562,-.025,.00625,.00625,12601416],[.23125,-.025,.02499,.00625,3164256],[.40001,-.025,.14999,.00625,3170424],[-.44687,-.03125,.04375,.00625,15753312],[-.32188,-.03125,.20626,.00625,16754784],[-.20938,-.03125,.01875,.00625,11040864],[-.16563,-.03125,.06875,.00625,7889016],[-.09376,-.03125,.075,.00625,3170448],[-.03438,-.03125,.04376,.00625,1591392],[-.00312,-.03125,.01876,.00625,3170448],[.00938,-.03125,.00625,.00625,9468e3],[.04062,-.03125,.05626,.00625,14192712],[.14063,-.03125,.14375,.00625,16742496],[.21562,-.03125,.00625,.00625,12601440],[.24375,-.03125,.05,.00625,3164256],[.27187,-.03125,.00625,.00625,6322320],[.29688,-.03125,.00625,.00625,6322320],[.38437,-.03125,.16876,.00625,3170424],[-.46563,-.0375,.00625,.00625,15759480],[-.44687,-.0375,.03125,.00625,15747144],[-.30624,-.0375,.24998,.00625,15765600],[-.17812,-.0375,.00625,.00625,12607584],[-.15,-.0375,.05,.00625,7889016],[-.09375,-.0375,.06251,.00625,3170448],[-.03125,-.0375,.0625,.00625,1591392],[.00313,-.0375,.00625,.00625,9468024],[.0375,-.0375,.0625,.00625,14192712],[.14062,-.0375,.14374,.00625,16742496],[.2375,-.0375,.05,.00625,7882848],[.36562,-.0375,.20624,.00625,3164280],[-.3125,-.04375,.3,.00625,15753312],[-.15625,-.04375,.01249,.00625,9461880],[-.07499,-.04375,.15,.00625,3170424],[.06875,-.04375,.125,.00625,14192736],[.16875,-.04375,.07499,.00625,16736352],[.20937,-.04375,.00625,.00625,9455712],[.3375,-.04375,.24998,.00625,3164256],[-.44062,-.05,.03125,.00625,15747168],[-.29062,-.05,.26876,.00625,16748640],[-.15313,-.05,.00625,.00625,12613728],[-.10937,-.05,.08124,.00625,6316152],[-.04063,-.05,.05624,.00625,3164256],[-.00938,-.05,.00625,.00625,6322320],[.07187,-.05,.11876,.00625,14192736],[.16563,-.05,.06875,.00625,16736352],[.20312,-.05,.00625,.00625,9455712],[.33124,-.05,.25001,.00625,3164256],[-.29687,-.05625,.30625,.00625,15753312],[-.14062,-.05625,.00625,.00625,7888992],[-.07812,-.05625,.11876,.00625,3170424],[-.01562,-.05625,.00625,.00625,6322320],[.075,-.05625,.11251,.00625,14192736],[.1625,-.05625,.0625,.00625,16736352],[.19688,-.05625,.00625,.00625,9455712],[.325,-.05625,.25,.00625,3164256],[.45312,-.05625,.00625,.00625,6328488],[-.44688,-.0625,.00625,.00625,15759480],[-.43125,-.0625,.02498,.00625,15747144],[-.27812,-.0625,.28125,.00625,16748640],[-.13438,-.0625,.00625,.00625,9461856],[-.09687,-.0625,.06876,.00625,3170424],[-.05625,-.0625,.01251,.00625,1585248],[-.03437,-.0625,.03126,.00625,3170424],[.07812,-.0625,.10625,.00625,14192736],[.15937,-.0625,.05624,.00625,16736352],[.19063,-.0625,.00625,.00625,9455712],[.32188,-.0625,.25624,.00625,3164256],[-.43125,-.06875,.02498,.00625,15753336],[-.27501,-.06875,.28751,.00625,16748640],[-.12812,-.06875,.00625,.00625,7888992],[-.07813,-.06875,.09376,.00625,3170424],[-.02813,-.06875,.00625,.00625,6322320],[.08125,-.06875,.1,.00625,14192736],[.15625,-.06875,.04999,.00625,16736352],[.18437,-.06875,.00625,.00625,9455712],[.3125,-.06875,.25,.00625,3158112],[.44063,-.06875,.00625,.00625,4749456],[-.42813,-.075,.01875,.00625,15753336],[-.27187,-.075,.29375,.00625,16748640],[-.09688,-.075,.05626,.00625,6316152],[-.0625,-.075,.01249,.00625,1585248],[-.04688,-.075,.01875,.00625,3170424],[-.03437,-.075,.00625,.00625,6322320],[.08438,-.075,.09375,.00625,14192736],[.15313,-.075,.04374,.00625,16736352],[.17812,-.075,.00625,.00625,9455712],[.30624,-.075,.25001,.00625,3158112],[.43437,-.075,.00625,.00625,4743312],[-.42812,-.08125,.00625,.00625,15759480],[-.41875,-.08125,.0125,.00625,15747144],[-.26874,-.08125,.2875,.00625,16748640],[-.12188,-.08125,.00625,.00625,12607584],[-.09375,-.08125,.04999,.00625,4743288],[-.05625,-.08125,.025,.00625,1591392],[-.04063,-.08125,.00625,.00625,6322320],[.0875,-.08125,.08751,.00625,14192736],[.15,-.08125,.0375,.00625,16736352],[.17188,-.08125,.00625,.00625,9455712],[.2375,-.08125,.12499,.00625,1585248],[.36562,-.08125,.13125,.00625,3170424],[-.26875,-.0875,.29999,.00625,15753312],[-.11562,-.0875,.00625,.00625,9461856],[-.08125,-.0875,.06249,.00625,3170424],[-.04688,-.0875,.00625,.00625,6322320],[.10625,-.0875,.1125,.00625,14186592],[.16563,-.0875,.00625,.00625,9455712],[.29375,-.0875,.24999,.00625,3158112],[.42188,-.0875,.00625,.00625,6322320],[-.39062,-.09375,.04374,.00625,15771768],[-.24063,-.09375,.25627,.00625,16742496],[-.09375,-.09375,.03752,.00625,4743288],[-.06563,-.09375,.01876,.00625,1591392],[-.05312,-.09375,.00625,.00625,6322320],[.09687,-.09375,.08126,.00625,14186592],[.14687,-.09375,.01875,.00625,16736328],[.15938,-.09375,.00625,.00625,9455712],[.225,-.09375,.125,.00625,1585248],[.35313,-.09375,.13126,.00625,3170424],[-.4,-.1,.01251,.00625,15771792],[-.25313,-.1,.28126,.00625,16748640],[-.10938,-.1,.00625,.00625,7888992],[-.08438,-.1,.04375,.00625,3170424],[.09687,-.1,.06876,.00625,14186592],[.14062,-.1,.01874,.00625,16736328],[.15312,-.1,.00625,.00625,15765624],[.28437,-.1,.24375,.00625,3164256],[-.31562,-.10625,.15624,.00625,15765624],[-.175,-.10625,.125,.00625,16742472],[-.10938,-.10625,.00625,.00625,11034720],[-.0875,-.10625,.03749,.00625,3170424],[.10938,-.10625,.08124,.00625,14186592],[.225,-.10625,.11249,.00625,4743288],[.3375,-.10625,.11251,.00625,1591392],[.39687,-.10625,.00625,.00625,6322296],[-.31562,-.1125,.13124,.00625,15765624],[-.18125,-.1125,.13751,.00625,16742472],[-.10938,-.1125,.00625,.00625,14180448],[-.09062,-.1125,.03126,.00625,3164280],[.10936,-.1125,.06876,.00625,15765600],[.22187,-.1125,.08125,.00625,4743288],[.32188,-.1125,.11876,.00625,1591392],[.38438,-.1125,.00625,.00625,4743288],[-.32812,-.11875,.08124,.00625,15765624],[-.19688,-.11875,.18124,.00625,16742472],[-.09375,-.11875,.02501,.00625,4737120],[.10938,-.11875,.05626,.00625,15765600],[.21875,-.11875,.04999,.00625,4743288],[.30624,-.11875,.125,.00625,1591392],[.37187,-.11875,.00625,.00625,4743288],[-.3125,-.125,.0875,.00625,15765624],[-.18751,-.125,.16251,.00625,16736328],[-.09688,-.125,.01876,.00625,6309984],[.10938,-.125,.04375,.00625,15765600],[.20937,-.125,.00625,.00625,6322320],[.28437,-.125,.14376,.00625,3164256],[-.32812,-.13125,.01874,.00625,15771792],[-.21875,-.13125,.20001,.00625,15759456],[-.1125,-.13125,.01249,.00625,16730184],[-.1,-.13125,.01251,.00625,6309984],[.10938,-.13125,.03124,.00625,15765600],[.23438,-.13125,.00625,.00625,1585224],[.24062,-.13125,.00625,.00625,4743288],[.28437,-.13125,.08125,.00625,1585224],[.33125,-.13125,.0125,.00625,4743288],[-.20625,-.1375,.1875,.00625,15771816],[-.10938,-.1375,.00625,.00625,14186616],[-.10313,-.1375,.00625,.00625,7889016],[.10625,-.1375,.0125,.00625,15765624],[.26875,-.1375,.0125,.00625,6316152],[.28751,-.1375,.025,.00625,3164256],[.30312,-.1375,.00625,.00625,6322320],[-.35938,-.2,.25626,.00625,3164256],[-.1125,-.2,.23751,.00625,4749456],[.05313,-.2,.03125,.00625,3164256],[.12812,-.2,.03125,.00625,4743288],[.2,-.2,.06251,.00625,3164256],[.27188,-.2,.04374,.00625,4737144],[.3,-.2,.0125,.00625,6322320],[.36563,-.2,.03126,.00625,3164256],[.44062,-.2,.03125,.00625,4743264],[-.37812,-.20625,.21874,.00625,1585248],[-.13125,-.20625,.27499,.00625,3170424],[.05625,-.20625,.0375,.00625,4743288],[.10938,-.20625,.00625,.00625,6322320],[.12812,-.20625,.03124,.00625,3164256],[.2,-.20625,.0625,.00625,3164256],[.28438,-.20625,.06876,.00625,3164256],[.36563,-.20625,.03125,.00625,1585224],[.44063,-.20625,.03125,.00625,3164256],[-.37813,-.2125,.21876,.00625,1585248],[-.13749,-.2125,.26249,.00625,3170424],[0,-.2125,.0125,.00625,4749480],[.05625,-.2125,.03749,.00625,4743288],[.125,-.2125,.03749,.00625,4743288],[.2,-.2125,.0625,.00625,3164256],[.28751,-.2125,.075,.00625,3164256],[.36563,-.2125,.03125,.00625,1585224],[.44063,-.2125,.04373,.00625,4743288],[-.38125,-.21875,.21249,.00625,1585248],[-.14062,-.21875,.26876,.00625,3170424],[0,-.21875,.0125,.00625,4749480],[.05625,-.21875,.03749,.00625,1591392],[.125,-.21875,.03749,.00625,1591392],[.2,-.21875,.0625,.00625,3164256],[.29062,-.21875,.08125,.00625,3164256],[.36563,-.21875,.03125,.00625,1585248],[.44063,-.21875,.04374,.00625,4743288],[-.38126,-.225,.2125,.00625,1585248],[-.14062,-.225,.26876,.00625,3170424],[-.00312,-.225,.00625,.00625,4749480],[.00313,-.225,.00625,.00625,7907520],[.05937,-.225,.04374,.00625,3164256],[.12188,-.225,.04374,.00625,4743288],[.18125,-.225,.025,.00625,3164256],[.2625,-.225,.02499,.00625,3164256],[.31563,-.225,.03125,.00625,3164256],[.33437,-.225,.00625,.00625,6322320],[.36563,-.225,.03125,.00625,1585248],[.44376,-.225,.05,.00625,1591392],[-.38126,-.23125,.2125,.00625,1585248],[-.14062,-.23125,.26876,.00625,3170424],[-.00312,-.23125,.00625,.00625,4749480],[.05937,-.23125,.04375,.00625,3164256],[.12187,-.23125,.04375,.00625,3164256],[.18125,-.23125,.025,.00625,3164256],[.2625,-.23125,.02499,.00625,3164256],[.32187,-.23125,.03125,.00625,3164256],[.36563,-.23125,.03125,.00625,1585224],[.425,-.23125,.025,.00625,3164256],[.44063,-.23125,.00625,.00625,6322320],[.45625,-.23125,.025,.00625,3164256],[-.38126,-.2375,.2125,.00625,1585248],[-.1375,-.2375,.275,.00625,3170424],[.05938,-.2375,.05624,.00625,4743288],[.12187,-.2375,.05624,.00625,4743288],[.18438,-.2375,.03126,.00625,3164256],[.21563,-.2375,.03126,.00625,6322320],[.2625,-.2375,.02499,.00625,3164256],[.325,-.2375,.025,.00625,3164256],[.36563,-.2375,.03125,.00625,1585224],[.425,-.2375,.025,.00625,3164256],[.45625,-.2375,.02499,.00625,4743288],[-.38126,-.24375,.2125,.00625,1585248],[-.1375,-.24375,.275,.00625,3170424],[.04376,-.24375,.025,.00625,1585224],[.06875,-.24375,.025,.00625,4743288],[.08437,-.24375,.00625,.00625,1591392],[.12188,-.24375,.05623,.00625,3164256],[.2,-.24375,.0625,.00625,3164256],[.2625,-.24375,.02499,.00625,3164256],[.325,-.24375,.025,.00625,3164256],[.36563,-.24375,.03125,.00625,1585248],[.40938,-.24375,.00625,.00625,6322320],[.425,-.24375,.02499,.00625,3164256],[.44688,-.24375,.00625,.00625,6322320],[.4625,-.24375,.025,.00625,3164256],[-.38126,-.25,.2125,.00625,1585248],[-.14062,-.25,.26876,.00625,3170424],[-.00312,-.25,.00625,.00625,4749480],[.03438,-.25,.00625,.00625,4743312],[.04688,-.25,.01875,.00625,3164256],[.05937,-.25,.00625,.00625,7901352],[.07188,-.25,.01875,.00625,4743288],[.08437,-.25,.00625,.00625,1591392],[.10312,-.25,.03125,.00625,4743288],[.12187,-.25,.00625,.00625,7901352],[.1375,-.25,.02499,.00625,3164256],[.2,-.25,.0625,.00625,3164256],[.2625,-.25,.02499,.00625,3164256],[.325,-.25,.025,.00625,3164256],[.36563,-.25,.03125,.00625,1585248],[.41875,-.25,.025,.00625,4743288],[.46249,-.25,.025,.00625,1591392],[-.38126,-.25625,.2125,.00625,1585248],[-.1375,-.25625,.275,.00625,3170424],[.04376,-.25625,.025,.00625,3164280],[.09062,-.25625,.04375,.00625,3164256],[.1375,-.25625,.02499,.00625,3164256],[.19687,-.25625,.05625,.00625,3164256],[.22813,-.25625,.00625,.00625,7895184],[.2625,-.25625,.02499,.00625,3164256],[.31875,-.25625,.02501,.00625,4743288],[.33437,-.25625,.00625,.00625,1591392],[.36563,-.25625,.03125,.00625,1585248],[.41875,-.25625,.025,.00625,3164256],[.46563,-.25625,.03125,.00625,3164256],[-.38126,-.2625,.2125,.00625,1585248],[-.1375,-.2625,.275,.00625,3170424],[.04376,-.2625,.025,.00625,1585248],[.09063,-.2625,.04376,.00625,3164256],[.1375,-.2625,.02499,.00625,3164256],[.18125,-.2625,.025,.00625,3164256],[.2625,-.2625,.02499,.00625,3164256],[.32187,-.2625,.03125,.00625,3164256],[.36563,-.2625,.03125,.00625,1585224],[.44063,-.2625,.08125,.00625,3164256],[-.38126,-.26875,.2125,.00625,1585248],[-.14062,-.26875,.26876,.00625,3170424],[-.00312,-.26875,.00625,.00625,6328488],[.04375,-.26875,.025,.00625,3164256],[.09062,-.26875,.03125,.00625,3164256],[.1375,-.26875,.025,.00625,3164256],[.18125,-.26875,.025,.00625,3164256],[.2625,-.26875,.02499,.00625,3164256],[.29688,-.26875,.00625,.00625,6322296],[.31562,-.26875,.03125,.00625,3164280],[.36563,-.26875,.03125,.00625,1585224],[.44062,-.26875,.08125,.00625,3164280],[-.38126,-.275,.2125,.00625,1585248],[-.14062,-.275,.26876,.00625,3170424],[-.00312,-.275,.00625,.00625,7907520],[.02812,-.275,.00625,.00625,6322296],[.04375,-.275,.02499,.00625,3164256],[.09062,-.275,.03127,.00625,3164280],[.14062,-.275,.03124,.00625,4743288],[.2,-.275,.0625,.00625,3164256],[.29062,-.275,.08125,.00625,3164256],[.36563,-.275,.03125,.00625,1585224],[.39687,-.275,.00625,.00625,7901352],[.44376,-.275,.0875,.00625,3164256],[-.38125,-.28125,.21251,.00625,1585248],[-.14375,-.28125,.26251,.00625,3170424],[-.00625,-.28125,.01251,.00625,4749480],[.04063,-.28125,.03125,.00625,3164256],[.09062,-.28125,.01876,.00625,1591392],[.14062,-.28125,.03124,.00625,4743288],[.2,-.28125,.0625,.00625,3164256],[.2875,-.28125,.075,.00625,3164256],[.36563,-.28125,.03125,.00625,1585248],[.40937,-.28125,.03126,.00625,4743288],[.47187,-.28125,.03125,.00625,4743288],[-.37813,-.2875,.21875,.00625,1585248],[-.13437,-.2875,.26875,.00625,3170424],[.0375,-.2875,.02501,.00625,1585248],[.05312,-.2875,.00625,.00625,6322320],[.09062,-.2875,.01875,.00625,3164256],[.14062,-.2875,.03124,.00625,1585248],[.2,-.2875,.0625,.00625,3164256],[.28438,-.2875,.06876,.00625,3164256],[.36563,-.2875,.03125,.00625,1585224],[.40625,-.2875,.025,.00625,3164256],[.47812,-.2875,.03126,.00625,1591392],[-.39687,-.29375,.18124,.00625,1585224],[-.20312,-.29375,.20625,.00625,3164280],[-.05312,-.29375,.09375,.00625,4749456],[-.00312,-.29375,.00625,.00625,7901352],[.02812,-.29375,.00625,.00625,6316152],[.04063,-.29375,.01875,.00625,3164256],[.05312,-.29375,.00625,.00625,6322320],[.09062,-.29375,.00625,.00625,3164256],[.12813,-.29375,.00625,.00625,6322320],[.14062,-.29375,.01875,.00625,3164256],[.15312,-.29375,.00625,.00625,6322320],[.2,-.29375,.0625,.00625,3164256],[.275,-.29375,.05001,.00625,3164256],[.30312,-.29375,.00625,.00625,6322320],[.36563,-.29375,.03125,.00625,1585224],[.40312,-.29375,.03125,.00625,4737120],[.47812,-.29375,.03126,.00625,4743288]]}};var mt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,G5=new je("#7ff0a6"),W5=new je("#ff5a4a"),X5=new je("#5a1a1a"),q5={down:0,up:Math.PI,left:-Math.PI/2,right:Math.PI/2},Il=new Map;function Y5(i){return Il.has(i)||Il.set(i,new Cn({color:i,roughness:.9,flatShading:!0})),Il.get(i)}function Z5(i){let{BUILDINGS:e,SIGNPOST:t,particles:n,SYSTEMS:s=[],SITES:r=[],HEAL:a={},DEPLOY:o=null,healTime:c}=i,l=new qs({antialias:!0,alpha:!1,powerPreference:"high-performance"}),h={max:1,min:1,ratio:1,frames:0,sum:0,good:0,slow:0,upAt:0,locked:!1};function u(){let b=window.devicePixelRatio||1;h.max=Math.min(b,2),h.min=Math.min(h.max,b>=2?1.5:1),h.ratio=Math.max(h.min,Math.min(h.ratio,h.max))}h.ratio=9,u(),l.setPixelRatio(h.ratio),l.shadowMap.enabled=!0,l.shadowMap.type=Os,l.outputColorSpace=Vt,l.toneMapping=Bs,l.toneMappingExposure=1.22,l.domElement.id="world-canvas";let p=Math.min(8,l.capabilities?.getMaxAnisotropy?.()||1);l.domElement.setAttribute("aria-hidden","true");let d=new ln;d.background=new je("#253f4c"),d.fog=new _s("#253f4c",85,145);let _=new dn(-20,20,14,-14,.1,180),v=new N(28,0,18),g=new N(0,31,28),f=innerWidth/innerHeight,R=performance.now(),w=38,y=new $n("#e6f6ff","#476b3c",2.4);d.add(y);let C=new Dn("#fff1cb",3.4);C.position.set(-16,42,4),C.target.position.set(26,0,19),C.castShadow=!0;let I=innerWidth<700?2048:4096;C.shadow.mapSize.set(I,I),Object.assign(C.shadow.camera,{left:-39,right:39,top:35,bottom:-35,near:1,far:110}),C.shadow.normalBias=.045,C.shadow.bias=-25e-5,C.shadow.radius=2,d.add(C,C.target);function L(b,S,U=0,q=0,H=0,ne=d){let j=new Rt(b,Y5(S));return j.position.set(U,q,H),j.castShadow=!0,j.receiveShadow=!0,ne.add(j),j}let F=new An(1,1,1),E=new Us(1,1);function m(b,S,U,q,H,ne,j,Se){let ke=L(F,j,b,S,U,Se);return ke.scale.set(q,H,ne),ke}function D(b,S,U,q,H="#859788",ne){let j=L(E,H,b,S,U,ne);return j.scale.set(q,q*.75,q*.85),j.rotation.set(.2,b*3.71,.1),j}function V(b,S,U=!1){let q=document.createElement("canvas");q.width=1536,q.height=384;let H=q.getContext("2d");H.scale(2,2),H.fillStyle=U?"#4a1620":"#173c39",H.beginPath(),H.roundRect(8,8,752,176,30),H.fill(),H.strokeStyle=U?"#ff6a5a":"#ffffff33",H.lineWidth=3,H.stroke(),H.textAlign="center",H.fillStyle="#ffffff",H.font=U?'600 44px "JetBrains Mono", monospace':"600 49px Inter, sans-serif",H.fillText(b,384,83),H.fillStyle=U?"#ff9b8f":"#c5eb9c",H.font=U?'500 26px "JetBrains Mono", monospace':"500 28px Inter, sans-serif",H.fillText(S,384,135);let ne=new hn(q);return ne.colorSpace=Vt,ne.anisotropy=p,ne}function W(b,S,U,q,H,ne=4.8){let j=V(b,S),Se=new cn(new W0({map:j,depthTest:!0,transparent:!0}));return Se.position.set(U,q,H),Se.scale.set(ne,ne/4,1),d.add(Se),Se}let Z=window.QuestCity,J=new Di;J.moveTo(1,3),J.lineTo(3,1),J.lineTo(53,1),J.lineTo(55,3),J.lineTo(55,33),J.lineTo(53,35),J.lineTo(3,35),J.lineTo(1,33),J.closePath();let K=new Ls(J,{depth:1.1,bevelEnabled:!0,bevelThickness:.3,bevelSize:.3,bevelSegments:1,steps:1});K.rotateX(Math.PI/2),L(K,"#c2c9c5",0,-.3,0),m(28,-1.4,18,51,.6,31,"#61777b");let pe="#485b65",$="#e1e4da";for(let b of[13,28]){m(28,.01,b,51,.06,3,pe);for(let S of[-1,1])m(28,.055,b+S*1.6,51,.15,.2,$);for(let S=7;S<50;S+=3)m(S,.052,b,1.3,.014,.065,"#e9d99b");for(let S of[8,20,33,46]){for(let U=0;U<6;U++)m(S,.06,b-1.2+U*.48,1.35,.015,.22,"#f4f0df");for(let U of[-1,1])m(S,.14,b+U*1.85,1.4,.03,.3,"#e4c578")}}for(let b of[4,52]){m(b,.025,20.5,3,.06,17.9,pe);for(let S=16;S<27;S+=2.8)m(b,.065,S,.065,.012,1.2,"#e9d99b");for(let S of[-1,1])m(b+S*1.6,.05,20.5,.2,.15,11.4,$)}let Ee=new y0(1,1).rotateX(-Math.PI/2);function Ie(b,S,U,q){let H=L(Ee,"#acb9b5",b,.022,S);H.scale.set(U,1,q),H.castShadow=!1}for(let b=7;b<51;b+=4)Ie(b,20.4,.04,10.8);for(let b of[17,21,24])Ie(28,b,43,.04);function ze(b,S){m(b,.13,S,.9,.26,.9,"#72887b"),m(b,.29,S,.78,.07,.78,"#557344"),m(b,1.1,S,.15,1.8,.15,"#80654d"),D(b,2.1,S,.9,"#52885e"),D(b-.25,2.6,S,.6,"#6b9c6d")}for(let b=1;b<MAP.length-1;b++)for(let S=1;S<MAP[b].length-1;S++)MAP[b][S]===T.TREE&&ze(S+.5,b+.5),MAP[b][S]===T.GRASS&&m(S+.5,.04,b+.5,1,.08,1,"#83a374"),MAP[b][S]===T.LANTERN&&(m(S+.5,1.55,b+.5,.09,3.1,.09,"#526a70"),m(S+.75,3.1,b+.5,.7,.12,.18,"#354f5d"),m(S+.85,3.04,b+.5,.38,.035,.14,"#fff0bd"));for(let[b,S]of[[12,20],[38,20],[23,19],[33,19]]){m(b,.42,S,1.45,.13,.5,"#a7835c"),m(b,.73,S-.23,1.45,.5,.09,"#b4936c");for(let U of[-.55,.55])m(b+U,.2,S,.08,.4,.4,"#53635e")}for(let b=0;b<5;b++)m(35+b*1.8,.025,3,.055,.025,2,"#eff0df"),m(35.9+b*1.8,.025,2,1.8,.025,.05,"#eff0df");let Ke=[],at=null,vt=[];for(let b of e){let S=new Ot;S.position.set(b.x+b.w/2,0,b.y+b.h/2),d.add(S);let U={stockbit:7.7,"telkom-uni":5.4,"telkom-id":9.2,extra:6.4,"kb-bank":6,mediarumu:4.7,cxo:6.6}[b.id],q=b.id==="extra",H=null;if(m(0,.12,0,4.15,.24,3.2,q?"#a9a494":"#e2e3d9",S),q){for(let ae of[.4,2.4,4.4,6.4])if(m(0,ae,0,3.7,.18,2.7,"#aab3b0",S),ae<6)for(let Pe of[-1.6,0,1.6])for(let Ze of[-1.1,1.1])m(Pe,ae+1,Ze,.17,2,.17,"#d3d4c8",S);m(-.9,1.3,-1.22,1.8,1.6,.2,"#b69b7d",S);for(let ae of[-2,2]){m(ae,3.1,1.6,.07,6.2,.07,"#d4a453",S);for(let Pe of[1,3,5])m(ae,Pe,0,.07,.07,3.3,"#d4a453",S)}for(let ae=0;ae<7;ae++)m(-1.8+ae*.6,.6,1.9,.55,1.1,.07,ae%2?"#e8c779":"#465c61",S);let j=new Ot;j.position.set(1.45,0,-.65),S.add(j);for(let ae of[-.22,.22])for(let Pe of[-.22,.22])m(ae,4.8,Pe,.1,9.6,.1,"#e6b34f",j);for(let ae=.6;ae<9.6;ae+=.7){m(0,ae,0,.55,.055,.55,"#e6b34f",j);let Pe=m(0,ae,.22,.06,.8,.05,"#c89538",j);Pe.rotation.z=.65}m(0,9.5,0,7.5,.3,.4,"#edbd5d",j),m(-2.9,9.25,0,1,.6,.7,"#677878",j),m(.65,9,0,.65,.65,.6,"#81b1b9",j);let Se=m(2.7,7.2,0,.025,4.4,.025,"#56696b",j),ke=m(2.7,4.9,0,.65,.35,.7,"#ba9a72",j);Se.userData.dynamic=!0,ke.userData.dynamic=!0,vt.push({cable:Se,load:ke}),H=W("PRODUCTION","AWAITING v5.0.0",b.x+2,7.5,b.y+1.5,4.6),S.traverse(ae=>{ae.isMesh&&(ae.userData.dynamic=!0)});let st=new Ot;st.position.copy(S.position),d.add(st),m(0,4,0,3.6,8,2.65,"#d8dfd7",st);for(let ae=1.1;ae<7.6;ae+=1.25){for(let Pe of[-1.22,-.4,.4,1.22])m(Pe,ae+.36,1.355,.68,.88,.045,"#6fbf9c",st);for(let Pe of[-.85,0,.85])m(1.815,ae+.36,Pe,.035,.88,.7,"#6fbf9c",st);m(0,ae-.19,1.4,3.8,.13,.14,"#edf0e4",st)}m(-1.66,4,1.44,.23,8,.18,"#2fa877",st),m(1.66,4,1.44,.23,8,.18,"#2fa877",st),m(0,8.1,0,3.85,.24,2.85,"#e4e7da",st);let te=m(0,8.6,0,.5,.5,.5,"#4fd1a5",st);te.material=new Qt({color:"#7ff0c0",toneMapped:!1}),st.traverse(ae=>{ae.isMesh&&(ae.userData.dynamic=!0)}),st.visible=!1;let xe=W("PRODUCTION","v5.0.0 LIVE",b.x+2,9.4,b.y+1.5,4.6);xe.visible=!1,at={scaffold:S,tower:st,beacon:te,liveLabel:xe}}else{let j=b.id==="stockbit"?"#65a69d":b.id==="telkom-id"?"#7aaaba":b.id==="kb-bank"?"#b5b598":"#91b6be";m(0,U/2,0,3.6,U,2.65,"#d8dfd7",S),m(0,.7,1.37,3.55,1.2,.06,"#3c6671",S);for(let Se=1.6;Se<U-.4;Se+=1.25){for(let ke of[-1.22,-.4,.4,1.22])m(ke,Se+.36,1.355,.68,.88,.045,j,S);for(let ke of[-.85,0,.85])m(1.815,Se+.36,ke,.035,.88,.7,j,S);m(0,Se-.19,1.4,3.8,.13,.14,"#edf0e4",S)}m(-1.66,U/2,1.44,.23,U,.18,b.color,S),m(1.66,U/2,1.44,.23,U,.18,b.color,S),m(0,U+.1,0,3.85,.24,2.85,"#e4e7da",S),m(.65,U+.38,-.3,1,.45,.8,"#82948d",S);for(let Se=0;Se<4;Se++)m(.3+Se*.2,U+.62,-.3,.055,.02,.66,"#596f70",S);m(0,.74,1.41,.9,1.45,.07,"#85b7be",S),m(0,.74,1.46,.055,1.45,.035,"#e7e5d7",S),m(0,1.65,1.72,1.8,.13,.75,b.color,S),m(0,.06,1.75,1.7,.16,.6,"#e8e5d9",S),b.id==="telkom-id"&&(m(-.7,U+1,-.5,.06,1.8,.06,"#788888",S),m(-.7,U+1.5,-.5,.8,.05,.05,"#bdcec7",S)),b.id==="mediarumu"&&m(0,U-.45,1.48,2.8,.56,.1,"#ac84b5",S),H=W(b.name,b.tag,b.x+2,U+1.05,b.y+1.5,4.4)}let ne=new Map;S.traverse(j=>{if(!(!j.isMesh||j.userData.dynamic)){if(!ne.has(j.material.uuid)){let Se=j.material.clone();Se.transparent=!0,Se.userData.window=["65a69d","7aaaba","b5b598","91b6be","3c6671","85b7be"].includes(Se.color.getHexString()),ne.set(j.material.uuid,Se)}j.material=ne.get(j.material.uuid)}}),H&&(H.userData.cleanMap=H.material.map,H.userData.glitchMap=V("{{company.name}}","undefined",!0)),Ke.push({bounds:b,height:U,materials:[...ne.values()],group:S,nameLabel:H}),q&&at&&(at.name=H)}d.updateMatrixWorld(!0);let ct=new Map;d.traverse(b=>{if(!b.isMesh||b.userData.dynamic)return;let S=`${b.geometry.uuid}:${b.material.uuid}:${b.castShadow}`;ct.has(S)||ct.set(S,[]),ct.get(S).push(b)});for(let b of ct.values()){if(b.length<3)continue;let S=b[0],U=new X0(S.geometry,S.material,b.length);U.castShadow=S.castShadow,U.receiveShadow=!0,b.forEach((q,H)=>{U.setMatrixAt(H,q.matrixWorld),q.removeFromParent()}),U.instanceMatrix.needsUpdate=!0,U.computeBoundingSphere(),d.add(U)}function ee(b,S=!1,U=!1){let q=new Ot;d.add(q);let H=new Ot;q.add(H);let ne=m(-.12,.2,0,.18,.4,.22,"#294951",H),j=m(.12,.2,0,.18,.4,.22,"#294951",H);m(0,.64,0,.52,.54,.32,b,H),D(0,1.1,0,.3,"#efbc8d",H),U||D(0,1.29,-.025,.3,S?"#df714e":"#554738",H),S&&m(0,1.22,.23,.37,.06,.26,"#df714e",H);let Se=[];for(let ke of[-1,1])Se.push(m(ke*.33,.61,0,.15,.45,.2,b,H)),U||D(ke*.33,.36,.015,.095,"#efbc8d",H),U||m(ke*.11,1.1,.26,.045,.05,.025,"#23333b",H);return S&&m(0,.7,-.23,.39,.4,.2,"#c89954",H),q.userData={body:H,leftLeg:ne,rightLeg:j,arms:Se},q}let oe=ee("#ffce63",!0),Ne=L(new un(.45,.5,40),"#e6f9ac",0,.09,0);Ne.rotation.x=-Math.PI/2,Ne.castShadow=!1;let Fe=t.x+.38,De=t.y+.44;m(Fe,.09,De,3.2,.18,2.35,"#dce4e3"),m(Fe-.9,1.35,De-.6,.22,2.7,.5,"#26434d"),m(Fe,2.75,De,3.25,.16,2.35,"#edf4f0"),m(Fe+.55,2.86,De-.25,2.4,.08,1.85,"#344f58");let ht=m(Fe+.48,1.35,De-.74,1.9,2.5,.055,"#9bc9d1");ht.material=new Cn({color:"#a6d3dd",transparent:!0,opacity:.3,roughness:.18,metalness:.2,depthWrite:!1}),m(Fe+.5,.6,De+.15,1.5,1.05,.55,"#e8eeeb"),m(Fe+.5,1.16,De+.15,1.6,.09,.64,"#32555e"),m(Fe-1,1.25,De+.5,.52,2.35,.24,"#203a47");let wt=m(Fe-1,1.47,De+.64,.43,1.3,.025,"#91e9d9");wt.material=new Qt({color:"#91e9d9"}),W("i","ABOUT",Fe-1,1.65,De+.68,1.25),W("ABOUT AFFAN","PROFILE & CV",Fe,3.45,De,4.3);let P=[];for(let b of Ke){let S=b.bounds,U=O2[S.id];if(!U)continue;let q=U.ratio>1?1.1:2.65,H=q*U.ratio;m(S.x+2,b.height-.45,S.y+3.02,q+.3,H+.25,.16,"#f6f3e8");let ne=new X0(F,new Cn({roughness:.65}),U.spans.length),j=new Ht,Se=new je;U.spans.forEach(([xe,ae,Pe,Ze,pt],St)=>{j.position.set(S.x+2+xe*q,b.height-.45+ae*q,S.y+3.15),j.scale.set(Pe*q,Ze*q,.13),j.updateMatrix(),ne.setMatrixAt(St,j.matrix),ne.setColorAt(St,Se.setHex(pt))}),ne.castShadow=!0,d.add(ne);let ke=new Ot;ke.position.set(S.x+2,.08,S.y+1.5),d.add(ke);for(let xe=0;xe<b.height-.8;xe+=1.25){m(0,xe,0,3.45,.065,2.5,"#cbd8d6",ke);for(let ae of[-1.1,0,1.1])for(let Pe of[-.65,.2]){m(ae,xe+.32,Pe,.75,.05,.38,"#bda181",ke),m(ae,xe+.47,Pe+.12,.3,.22,.035,"#335665",ke),m(ae,xe+.47,Pe+.145,.25,.16,.015,"#b4e1d2",ke);let Ze=ee(S.id==="telkom-uni"?"#bf685e":"#7392aa",!1,!0);Ze.removeFromParent(),ke.add(Ze),Ze.position.set(ae,xe,Pe-.28),Ze.scale.setScalar(.42),Ze.userData.arms.forEach(pt=>pt.rotation.x=-1),Ze.userData.leftLeg.rotation.x=-1.2,Ze.userData.rightLeg.rotation.x=-1.2}}ke.updateWorldMatrix(!0,!0);let st=ke.matrixWorld.clone().invert(),te=new Map;ke.traverse(xe=>{if(!xe.isMesh)return;let ae=xe.geometry.uuid+xe.material.uuid;te.has(ae)||te.set(ae,[]),te.get(ae).push(xe)});for(let xe of te.values()){let ae=xe[0],Pe=new X0(ae.geometry,ae.material,xe.length);xe.forEach((Ze,pt)=>{Pe.setMatrixAt(pt,new Tt().multiplyMatrices(st,Ze.matrixWorld)),Ze.removeFromParent()}),ke.add(Pe)}for(let xe=0;xe<b.height-.8;xe+=1.25){let ae=ee(S.id==="telkom-uni"?"#d59b64":"#9daec9",!1,!0);ae.removeFromParent(),ke.add(ae),ae.scale.setScalar(.43),ae.position.set(0,xe,.95),ae.userData.floor=xe,P.push(ae)}ke.visible=!1,b.interior=ke}m(45.42,.6,7.85,.9,1.2,.3,"#b89b7c"),W("RELEASE GATE","ALL TESTS MUST PASS",49,3.25,9,4.8);let de=[],le=(()=>{let b=document.createElement("canvas");b.width=b.height=128;let S=b.getContext("2d"),U=S.createRadialGradient(64,64,0,64,64,64);U.addColorStop(0,"rgba(255,214,150,1)"),U.addColorStop(.45,"rgba(255,200,130,.45)"),U.addColorStop(1,"rgba(255,190,120,0)"),S.fillStyle=U,S.fillRect(0,0,128,128);let q=new hn(b);return q.colorSpace=Vt,q})(),ie=new Qt({map:le,transparent:!0,opacity:0,depthWrite:!1,blending:pn,toneMapped:!1}),se=new y0(7,7);for(let[b,S]of[[6.5,10.5],[23,10.5],[36,10.5],[49,10.5],[6.5,30],[23,26],[38,26],[49,30]]){m(b,1.5,S,.09,3,.09,"#526269");let U=m(b,3,S,.4,.18,.4,"#fff1b4");U.material=new Cn({color:"#fff2bd",emissive:"#ffd08a",emissiveIntensity:1});let q=new Rt(se,ie);q.rotation.x=-Math.PI/2,q.position.set(b,.06,S),q.renderOrder=1,q.userData.dynamic=!0,d.add(q),de.push({bulb:U,x:b,z:S})}let me=new X0(new Zn(1),new Qt({transparent:!0,opacity:.95,depthWrite:!1,depthTest:!1,blending:pn,toneMapped:!1}),2400);me.name="district-fireworks",me.renderOrder=5,me.count=0,me.frustumCulled=!1,d.add(me);let fe=new Ht,be=new je,it=-1,nt=1;function A(b,S,U,q=!1){let H=q?1:2,ne=document.createElement("canvas");ne.width=b*H,ne.height=S*H;let j=ne.getContext("2d");j.scale(H,H),U(j,b,S);let Se=new hn(ne);return Se.colorSpace=Vt,Se.anisotropy=p,q&&(Se.magFilter=n0,Se.minFilter=n0,Se.generateMipmaps=!1),Se}function x(b,S,U,q,H,ne){let j=new Rt(new y0(S,U),new Qt({map:b,toneMapped:!1}));return j.position.set(q,H,ne),d.add(j),j}let k=A(128,128,b=>{b.fillStyle="#bce898",b.beginPath(),b.arc(64,64,54,0,Math.PI*2),b.fill(),b.strokeStyle="#1e4538",b.lineWidth=14,b.lineCap="round",b.lineJoin="round",b.beginPath(),b.moveTo(38,66),b.lineTo(56,84),b.lineTo(91,45),b.stroke()});function Y(b,S,U,q,H,ne,j,Se){let ke=document.createElement("canvas");ke.width=ne*2,ke.height=j*2;let st=new hn(ke);st.colorSpace=Vt,st.anisotropy=p;let te=(...ae)=>{let Pe=ke.getContext("2d");Pe.setTransform(2,0,0,2,0,0),Pe.clearRect(0,0,ne,j),Se(Pe,ne,j,...ae),st.needsUpdate=!0};te();let xe=x(st,b,S,U,q,H);return xe.userData.redraw=te,xe}let ue=16,Q=4;function Be(b,S,U,q){let H=c?c(b):null;if(H==null)return 0;if(mt)return 1;let ne=a[b]||{x:S,y:U},Se=((q-H)/1e3*ue-Math.hypot(S-ne.x,U-ne.y))/Q;return Se<=0?0:Se>=1?1:Se*Se*(3-2*Se)}function ve(b,S=0){return new Qt({color:b,transparent:!0,opacity:S,depthWrite:!1,blending:pn,toneMapped:!1,side:l0})}let Ge=(b,S)=>(U,q,H)=>{U.fillStyle=b?"#0f5f4a":"#5a1620",U.fillRect(0,0,q,H),U.fillStyle="#ffffff",U.textAlign="center",U.textBaseline="middle",U.font='800 40px "JetBrains Mono", monospace',U.fillText(b?"ONLINE \u2713":"OFFLINE",q/2,H/2-18),U.font="600 20px Inter, sans-serif",U.fillStyle=b?"#bdf2cf":"#ffb3a8",U.fillText(S,q/2,H/2+26)},We=[];for(let b of s){let{x:S,y:U}=b;m(S,.08,U,1.7,.16,1.3,"#5f7479"),m(S,.75,U-.2,1.2,1.2,.45,"#26434d"),m(S,1.38,U-.2,1.28,.08,.52,b.color);let q=Y(1.02,.62,S,.92,U+.03,256,156,Ge(!1,b.short)),H=Y(1.02,.62,S,.92,U+.031,256,156,Ge(!0,b.short));H.visible=!1;let ne=m(S,1.62,U-.2,.22,.22,.22,"#ff5a4a");ne.material=new Qt({color:"#ff5a4a",toneMapped:!1}),W(b.title,b.sub,S,2.2,U-.2,3.1);let j=new Rt(new un(.92,1,64),ve(b.color));j.rotation.x=-Math.PI/2,j.position.set(S,.2,U),j.renderOrder=3,d.add(j);let Se=new Rt(new Rn(.5,.5,14,20,1,!0),ve(b.color));Se.position.set(S,7,U),d.add(Se),We.push({id:b.id,x:S,z:U,off:q,on:H,lamp:ne,ring:j,beam:Se})}let ge=[];for(let b=0;b<7;b++){let S=["500","undefined","NaN","TIMEOUT","null","503","404"][b],U=A(320,110,(H,ne,j)=>{H.fillStyle="#d23b3b",H.beginPath(),H.roundRect(4,4,ne-8,j-8,20),H.fill(),H.strokeStyle="#ffd0c8",H.lineWidth=4,H.stroke(),H.fillStyle="#ffffff",H.textAlign="center",H.textBaseline="middle",H.font="800 "+(S.length>9?34:46)+'px "JetBrains Mono", monospace',H.fillText("\u26A0 "+S,ne/2,j/2+2)}),q=new cn(new W0({map:U,transparent:!0,depthTest:!1,toneMapped:!1}));q.renderOrder=4,d.add(q),ge.push({sprite:q,x:[9,24,40,15,33,47,27][b],z:[7,12,9,21,19,22,29][b],y:3.4+b%3*.9,seed:b*1.7})}let Re=e.find(b=>b.id==="kb-bank"),Ye=new X0(new y0(.34,.17),new Qt({color:"#8fd27a",side:l0,toneMapped:!1}),48);Ye.frustumCulled=!1,Ye.count=0,d.add(Ye);let Xe=new Ht,Ae=new je("#638b99"),rt=new je("#5c1a22"),O=s.find(b=>b.id==="ai")||{x:28,y:21},ye=Object.fromEntries(Ke.map(b=>[b.bounds.id,b]));function Te(){let b=new Ot;d.add(b),m(0,0,0,.46,.13,.46,"#2b3f47",b),m(0,.1,0,.22,.08,.22,"#3d5964",b);let S=m(0,-.02,.24,.12,.06,.02,"#ff5a4a",b);S.material=new Qt({color:"#ff5a4a",toneMapped:!1});let U=[];for(let[q,H]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]]){m(q,.05,H,.06,.1,.06,"#526269",b);let ne=m(q,.12,H,.34,.015,.05,"#d8e3e0",b);U.push(ne)}return b.userData={eye:S,rotors:U},b.visible=!1,b}let He=b=>A(300,100,(S,U,q)=>{S.fillStyle="#d23b3b",S.beginPath(),S.roundRect(4,4,U-8,q-8,22),S.fill(),S.strokeStyle="#fff0ec",S.lineWidth=4,S.stroke(),S.fillStyle="#fff",S.textAlign="center",S.textBaseline="middle",S.font='800 42px "JetBrains Mono", monospace',S.fillText("\u{1F41E} BUG-0"+b,U/2,q/2+2)}),_e=r.map((b,S)=>{let{x:U,y:q}=b,H=new Rt(new un(.66,.88,48),new Qt({color:"#ff5a4a",transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1,side:l0}));H.rotation.x=-Math.PI/2,H.position.set(U,.12,q),H.renderOrder=3,H.visible=!1,d.add(H);let ne=new cn(new W0({map:He(S+1),transparent:!0,depthTest:!1,toneMapped:!1}));ne.renderOrder=5,ne.visible=!1,ne.scale.set(1.9,.63,1),d.add(ne);let j=new Rt(new Rn(.08,.7,3,16,1,!0),ve("#7ff0a6"));return j.visible=!1,d.add(j),{site:b,i:S,ring:H,tag:ne,beam:j,drone:Te()}}),ce=Ke.map(b=>{let S=new cn(new W0({map:k,transparent:!0,depthTest:!1}));return S.renderOrder=6,S.visible=!1,S.position.set(b.bounds.x+4.2,b.height+1.1,b.bounds.y+1.5),d.add(S),{s:S,b}}),Le=ee("#7cc59a");m(0,.68,.165,.15,.19,.02,"#f6f3e8",Le.userData.body),m(0,.8,.165,.03,.1,.02,"#2f6f52",Le.userData.body);let et=L(new un(.42,.5,40),"#7cc59a",0,.09,0);et.rotation.x=-Math.PI/2,et.castShadow=!1,et.material=ve("#7cc59a",.7),Le.visible=!1,et.visible=!1;function At(b,S){if(Le.visible=et.visible=!!b?.visible,!Le.visible)return;Le.position.set(b.x,.03,b.y),et.position.set(b.x,.09,b.y);let U=Le.userData.body;U.rotation.y=b.angle;let q=b.moving&&!mt?Math.sin(S*13):0;Le.userData.leftLeg.rotation.x=q*.6,Le.userData.rightLeg.rotation.x=-q*.6,U.position.y=Math.abs(q)*.05,Le.userData.arms[0].rotation.x=-q*.4,Le.userData.arms[1].rotation.set(b.wave&&!b.moving?0:q*.4,0,b.wave&&!b.moving?2.6+(mt?0:Math.sin(S*7)*.35):0)}let _t=(()=>{let b=document.getElementById("sd-figure");if(!b)return null;let S;try{S=new qs({antialias:!0,alpha:!0})}catch{return null}S.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),S.outputColorSpace=Vt,S.toneMapping=Bs,S.toneMappingExposure=1.15,S.domElement.setAttribute("aria-hidden","true"),b.appendChild(S.domElement);let U=new ln;U.add(new $n("#f4fbff","#35524a",2.2));let q=new Dn("#fff0d6",3.2);q.position.set(-2,3,4),U.add(q);let H=new Dn("#7ff0c0",3.5);H.position.set(3,2,-3),U.add(H);let ne=ee("#7cc59a");ne.removeFromParent(),U.add(ne);let j=ne.userData.body;m(0,.68,.165,.15,.19,.02,"#f6f3e8",j),m(0,.8,.165,.03,.1,.02,"#2f6f52",j);let Se=m(0,.99,.235,.1,.028,.03,"#7a3428",j),ke=new t0(24,1,.1,20);ke.position.set(.18,1.02,3.15),ke.lookAt(.02,.86,0),ne.rotation.y=.38;let st=0,te=0;return function(xe){let ae=b.getBoundingClientRect();if(!ae.width||!ae.height)return;(ae.width!==st||ae.height!==te)&&(st=ae.width,te=ae.height,S.setSize(st,te,!1),ke.aspect=st/te,ke.updateProjectionMatrix());let Pe=document.getElementById("story-dialog")?.classList.contains("talking"),Ze=mt?0:xe;j.position.y=Math.sin(Ze*2.2)*.012,j.rotation.z=Math.sin(Ze*1.1)*.015,j.rotation.y=Math.sin(Ze*.7)*.05,ne.userData.arms[1].rotation.set(Pe?-.7+Math.sin(Ze*5)*.25:-.05,0,Pe?.35:.05),ne.userData.arms[0].rotation.set(Math.sin(Ze*2.2)*.03,0,-.05),Se.scale.y=Pe&&!mt&&Math.sin(Ze*22)>0?.028*3.2:.028,S.render(U,ke)}})();function w0(b,S,U){let q=b.chaosStart||0,H=q?Math.min(1,(S-q)/900):0,ne=H*H*(3-2*H);for(let te of We){let xe=c?c(te.id):null,ae=xe!=null;te.off.visible=!ae,te.on.visible=ae,te.lamp.material.color.copy(ae?G5:Math.sin(U*6)>0?W5:X5);let Pe=ae?(S-xe)/1e3:99,Ze=Pe*ue;te.ring.visible=ae&&!mt&&Ze<70,te.ring.visible&&(te.ring.scale.setScalar(Math.max(.01,Ze)),te.ring.material.opacity=Math.max(0,1-Ze/70)*.9),te.beam.visible=ae&&!mt&&Pe<2.5,te.beam.visible&&(te.beam.material.opacity=(1-Pe/2.5)*.55,te.beam.scale.set(1+Pe*.4,1,1+Pe*.4))}Ke.forEach((te,xe)=>{let ae=te.bounds.x+te.bounds.w/2,Pe=te.bounds.y+te.bounds.h/2,Ze=te.healKey||(te.healKey=r.some(St=>St.building===te.bounds.id)?"site:"+te.bounds.id:"auto"),pt=ne*(1-Be(Ze,ae,Pe,S));if(te.group.rotation.z=pt*(Math.sin(U*2.3+xe)*.07+.05*Math.sin(xe*3)),te.group.rotation.x=pt*Math.sin(U*1.7+xe*2)*.04,te.group.position.y=pt*Math.abs(Math.sin(U*9+xe))*.12,te.nameLabel){let he=pt>.5&&Math.sin(U*13+xe*5)>-.7?te.nameLabel.userData.glitchMap:te.nameLabel.userData.cleanMap;te.nameLabel.material.map!==he&&(te.nameLabel.material.map=he,te.nameLabel.material.needsUpdate=!0),te.nameLabel.position.x=te.bounds.x+2+(pt>.5&&!mt?Math.sin(U*31+xe)*.08:0)}});for(let te of Z.traffic){let xe=ri.get(te.id),ae=ne*(1-Be("auto",te.x,te.z,S));ae>.001?(xe.position.y+=ae*Math.max(0,Math.sin(U*5+te.x))*.5,xe.rotation.y+=ae*Math.sin(U*7+te.z)*.9,xe.rotation.z=ae*Math.sin(U*11+te.x)*.25):xe.rotation.z=0}if(ge.forEach(te=>{let xe=ne*(1-Be("ai",te.x,te.z,S));if(te.sprite.visible=xe>.02,!te.sprite.visible)return;let ae=mt||Math.sin(U*3+te.seed)>-.85;te.sprite.material.opacity=ae?xe:xe*.2,te.sprite.position.set(te.x+Math.sin(U*.6+te.seed)*.6,te.y+Math.sin(U*1.4+te.seed)*.35,te.z),te.sprite.scale.set(2.4*xe,.82*xe,1)}),Ye.count=0,Re&&!mt){let te=Re.x+2,xe=Re.y+1.5,ae=ne*(1-Be("site:kb-bank",te,xe,S));if(ae>.02)for(let Pe=0;Pe<48;Pe++){let Ze=(U*.55+Pe/48)%1,pt=Pe*2.39996;Xe.position.set(te+Math.cos(pt)*Ze*4.2,6.6+Ze*5-Ze*Ze*9.5,xe+1+Math.sin(pt)*Ze*4.2),Xe.rotation.set(U*3+Pe,U*2+Pe*.7,0),Xe.scale.setScalar(ae),Xe.updateMatrix(),Ye.setMatrixAt(Ye.count++,Xe.matrix)}Ye.instanceMatrix.needsUpdate=!0}let j=c?c("auto"):null,Se=j==null?0:mt?1:Math.min(1,(S-j)/2500),ke=ne*(1-Se)*(.55+(mt?0:Math.sin(U*2.2)*.08));d.background.copy(Ae).lerp(rt,ke),d.fog.color.copy(d.background);let st=c?c("ai"):null;for(let te of _e){let{site:xe}=te,ae=c?c("site:"+xe.id):null,Pe=ae!=null,Ze=st==null?null:st+te.i*140,pt=Ze==null?-1:Math.min(1,(S-Ze)/1500),St=pt>=1||mt&&Ze!=null,he=te.drone;if(he.visible=Ze!=null&&S>=Ze&&(!Pe||S-ae<1400),he.visible){let tt=xe.x,ft=xe.y,qt=3.1+(mt?0:Math.sin(U*2.5+te.i)*.12);if(St)if(Pe){let e0=(S-ae)/1400;he.position.set(tt,qt+e0*5,ft),he.scale.setScalar(Math.max(.01,1-e0))}else he.position.set(tt,qt,ft),he.scale.setScalar(1);else{let e0=pt*pt*(3-2*pt);he.position.set(Oi.lerp(O.x,tt,e0),Oi.lerp(1.8,qt,e0)+Math.sin(e0*Math.PI)*3,Oi.lerp(O.y,ft,e0))}he.userData.rotors.forEach((e0,On)=>{e0.rotation.y=U*40+On}),he.userData.eye.material.color.set(Pe?"#7ff0a6":"#ff5a4a")}let qe=b.fixing?.id===xe.id;if(te.tag.visible=St&&!Pe&&b.state!=="title",te.tag.visible&&te.tag.position.set(xe.x,2.15+(mt?0:Math.sin(U*3+te.i)*.1),xe.y),te.ring.visible=St&&(!Pe||S-ae<1800),te.ring.visible){te.ring.material.color.set(Pe||qe?"#7ff0a6":"#ff5a4a");let tt=Pe?1+(S-ae)/400:1+(mt?0:Math.sin(U*5)*.12);te.ring.scale.setScalar(tt),te.ring.material.opacity=Pe?Math.max(0,1-(S-ae)/1800):.85}te.beam.visible=qe&&!mt,te.beam.visible&&(te.beam.position.set(xe.x,1.55,xe.y),te.beam.material.opacity=.35+Math.sin(U*20)*.12)}for(let te of ce){let xe=te.b.bounds.id,ae=r.some(Ze=>Ze.building===xe)?"site:"+xe:"auto",Pe=Be(ae,te.b.bounds.x+2,te.b.bounds.y+1.5,S);if(te.s.visible=Pe>0,Pe>0){let Ze=Pe<1?Pe*(1+Math.sin(Pe*Math.PI)*.4):1;te.s.scale.set(1.1*Ze,1.1*Ze,1)}}if(at){let te=c?c("deploy"):null,xe=te==null?0:Math.min(1,(S-te)/1800),{scaffold:ae,tower:Pe,beacon:Ze,liveLabel:pt}=at;if(ae.visible=xe<.35,at.name&&(at.name.visible=xe<.35),Pe.visible=xe>0,xe>0){let St=xe<1?1-Math.pow(1-xe,3)*(1-Math.sin(xe*Math.PI)*.15):1;Pe.scale.set(1,Math.max(.01,St),1),Ze.visible=xe>=1,Ze.scale.setScalar(.5+Math.abs(Math.sin(U*3))*.25)}pt.visible=xe>=1}At(b.guide,U)}let g0=new Map,Vi=[];function O0(b){let S=m(.34,.96,.14,.13,.4,.13,"#e8b951",b.userData.body);S.visible=!1,b.userData.launcher=S,Vi.push(b)}for(let b of Z.people){let S=ee(b.color,!1,!0);if(O0(S),b.id.startsWith("worker")&&(D(0,1.34,0,.32,"#ffd066",S.userData.body),m(0,.68,.18,.5,.12,.04,"#edf2bb",S.userData.body),b.id==="worker-carry"&&m(0,.55,.46,.55,.42,.42,"#b8a07d",S.userData.body),b.id==="worker-hammer")){let U=new Ot;U.position.set(.4,.8,.15),S.userData.body.add(U),m(0,.15,0,.05,.4,.05,"#927954",U),m(0,.34,0,.27,.13,.13,"#71838a",U),S.userData.hammer=U}g0.set(b.id,S)}function si(b,S,U,q,H){let ne=L(new Rn(q,q,.16,10),"#31464e",b,S,U,H);return ne.rotation.z=Math.PI/2,ne}let ri=new Map,Gi=new Map;for(let b of Z.traffic){let S=new Ot;d.add(S);let U=new Ot;if(S.add(U),S.userData.rider=U,b.kind==="car"){m(0,.44,0,1.05,.46,1.95,b.color,S),m(0,.85,-.13,.87,.45,1.08,"#bbd8d8",S),m(0,1.1,-.18,.92,.08,1.08,b.color,S),m(0,.84,.43,.76,.32,.035,"#456c7d",S);for(let ne of[-.54,.54])for(let j of[-.63,.63])si(ne,.25,j,.24,S);for(let ne of[-.32,.32])m(ne,.48,.99,.24,.12,.035,"#fff0bd",S),m(ne,.48,-.99,.2,.1,.035,"#d66e61",S);let H=new Ot;H.position.set(.55,.55,.42),S.add(H),m(0,0,-.42,.065,.45,.85,b.color,H),S.userData.door=H,D(0,.99,-.07,.18,"#edbc91",U)}else{for(let H of[-.54,.54])si(0,.29,H,.28,S);m(0,.5,0,.26,.25,.85,b.color,S),m(0,.7,-.2,.35,.13,.46,"#354d53",S),m(0,.85,.39,.68,.06,.08,"#526970",S),m(0,1.01,-.08,.42,.5,.29,b.color,U),D(0,1.45,-.02,.25,"#f0dabb",U),D(0,1.59,-.04,.27,"#3d6473",U),m(0,.64,.55,.22,.19,.11,"#f9e6b3",S)}ri.set(b.id,S);let q=ee(b.color,!1,!0);q.name="celebrating-driver-"+b.id,q.visible=!1,O0(q),Gi.set(b.id,q)}let Nn=[];for(let[b,S,U]of[[7,-3,1],[24,-5,1.3],[51,2,1],[58,22,.8]]){let q=new Ot;q.position.set(b,9.5,S),d.add(q);for(let H=0;H<4;H++){let ne=D((H-1.5)*.95,Math.sin(H*2)*.2,0,.95,"#e8f0df",q);ne.castShadow=!1}q.scale.setScalar(U),Nn.push({object:q,x:b})}let ai=L(new Zn(.16),"#fff5bc",0,2,0),h0=new X0(new Zn(1),new Qt({color:"#ffffff"}),128);h0.count=0,h0.frustumCulled=!1,d.add(h0);let Fn=new Ht,Ys=new je,xn=new ln;xn.add(new $n("#f4fbff","#5b6f4e",2.5));let Zs=new Dn("#fff1cb",2.4);Zs.position.set(-3,6,6),xn.add(Zs);let B0=new t0(30,1,.1,200),A0=new Ot;xn.add(A0);let s0=new Ot;A0.add(s0);let Js=[-1,1].map(b=>{let S=new Ot;return S.position.set(b*.12,.42,0),s0.add(S),m(0,-.2,0,.18,.4,.22,"#294951",S),m(0,-.39,.05,.2,.07,.3,"#1d2b30",S),S});m(0,.66,0,.54,.56,.32,"#7cc59a",s0),m(0,.68,.165,.15,.19,.02,"#f6f3e8",s0),m(0,.8,.165,.03,.1,.02,"#2f6f52",s0),D(0,1.12,0,.3,"#efbc8d",s0),D(0,1.3,-.025,.31,"#3b2f26",s0);for(let b of[-1,1])m(b*.11,1.12,.26,.045,.06,.025,"#23333b",s0);m(0,1.01,.26,.12,.025,.02,"#a8574a",s0);let M=[-1,1].map(b=>{let S=new Ot;return S.position.set(b*.34,.86,0),s0.add(S),m(0,-.22,0,.15,.45,.2,"#7cc59a",S),D(0,-.48,.015,.095,"#efbc8d",S),S}),B=new Rt(new bs(.45,28),new Qt({color:"#08161b",transparent:!0,opacity:.3,depthWrite:!1}));B.rotation.x=-Math.PI/2,B.position.y=.004,A0.add(B),A0.traverse(b=>{b.castShadow=!1,b.receiveShadow=!1});let G=3600,X=-44,z=Math.tan(Oi.degToRad(15)),re={start:0,arrived:!1,done:!1,anchor:null,frame:null},we=new N,Ve=1.62;function Oe(){let b=f<.9,S=b?-.7:-.86,U=b?.02:-.06,q=b?0:.5,H=1.48;if(b&&re.frame){H=Ve;let j=Se=>1-2*Se/innerHeight;U=j(re.frame.headY),S=Math.max(-1.08,Math.min(j(re.frame.feetY),U-.34))}let ne=H/(U-S);return{k:ne,dist:ne/z,height:-S*ne,x:q*ne*f}}function Qe(b,S){if(re.done)return;re.start||(re.start=b);let U=Oe();B0.aspect=f,B0.position.set(0,U.height,U.dist),B0.lookAt(0,U.height,0),B0.updateProjectionMatrix();let q=mt?1:Math.min((b-re.start)/G,1),H=1-Math.pow(1-q,2.2),ne=.08*(U.dist-X)*z*f;A0.position.set(ne+(U.x-ne)*H,0,X*(1-H));let j=q<1,Se=j?Math.sin(S*9):0;if(Js[0].rotation.x=Se*.55,Js[1].rotation.x=-Se*.55,M[0].rotation.x=-Se*.45,s0.position.y=j?Math.abs(Se)*.05:0,j)M[1].rotation.set(Se*.45,0,0),s0.rotation.y=0;else{let te=(b-re.start-G)/1e3;s0.rotation.y=f<.9?0:-.22,M[1].rotation.set(0,0,2.5+(mt?0:Math.sin(te*7)*.35)),s0.position.y=mt?0:Math.max(0,Math.sin(te*2.2))*.02}l.autoClear=!1,l.clearDepth(),l.render(xn,B0),l.autoClear=!0,we.set(A0.position.x,Ve,A0.position.z).project(B0);let ke=(we.x*.5+.5)*innerWidth,st=(-we.y*.5+.5)*innerHeight;we.set(A0.position.x+.4,1.12,A0.position.z).project(B0),re.anchor={x:ke,y:st,r:Math.abs((we.x*.5+.5)*innerWidth-ke)},!j&&!re.arrived&&(re.arrived=!0,window.dispatchEvent(new CustomEvent("greeter:arrived")))}let Ue={storm:0,flash:0,flashAt:0,nextFlash:0,rainbow:0,baseAmbient:y.intensity,baseSun:C.intensity,windowBase:0},Je=new je("#2a3140"),ut=new je("#dfe8ff"),yt=innerWidth<700?450:900,It=(()=>{let b=new Float32Array(yt*6),S=new Float32Array(yt*6);for(let ne=0;ne<yt;ne++){let j=Math.random()*64-32,Se=Math.random()*52-30,ke=Math.random(),st=.8+Math.random()*.5;for(let te=0;te<2;te++){let xe=(ne*2+te)*3;b[xe]=j,b[xe+1]=te,b[xe+2]=Se,S[xe]=ke,S[xe+1]=st}}let U=new i0;U.setAttribute("position",new Kt(b,3)),U.setAttribute("seed",new Kt(S,3));let q=new jt({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCenter:{value:new N},uOpacity:{value:0}},vertexShader:"attribute vec3 seed;uniform float uTime;uniform vec3 uCenter;varying float vEnd;void main(){float H=20.;float y=mod(seed.x*H-uTime*19.*seed.y,H);vec3 p=vec3(uCenter.x+position.x+y*.1,y+position.y*1.25,uCenter.z+position.z);vEnd=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float uOpacity;varying float vEnd;void main(){gl_FragColor=vec4(.86,.92,1.,uOpacity*(.2+.8*vEnd));}"}),H=new ys(U,q);return H.frustumCulled=!1,H.renderOrder=4,H.visible=!1,d.add(H),H})(),Ct=C.position.clone().sub(C.target.position).normalize(),Mt=new Rn(1.25,3.3,22,24,1,!0);Mt.translate(0,11,0);let $e={vertexShader:"varying vec2 vUv;varying float vEdge;void main(){vUv=uv;vec3 n=normalize(normalMatrix*normal);vEdge=abs(n.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uOpacity;varying vec2 vUv;varying float vEdge;void main(){float a=uOpacity*smoothstep(0.,.12,vUv.y)*pow(1.-vUv.y,1.4)*pow(vEdge,1.6);gl_FragColor=vec4(1.,.9,.62,a);}"},Dt=r.map(b=>{let S=e.find(q=>q.id===b.building);if(!S)return null;let U=new Rt(Mt,new jt({...$e,uniforms:{uOpacity:{value:0}},transparent:!0,depthWrite:!1,blending:pn,side:l0}));return U.position.set(S.x+S.w/2,0,S.y+S.h/2),U.quaternion.setFromUnitVectors(new N(0,1,0),Ct),U.visible=!1,U.renderOrder=3,d.add(U),{m:U,key:"site:"+b.id}}).filter(Boolean),gt=new y0(2,1);gt.translate(0,.5,0);let Lt=new Rt(gt,new jt({transparent:!0,depthWrite:!1,depthTest:!1,side:l0,blending:pn,uniforms:{uOpacity:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uOpacity;varying vec2 vUv;vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}void main(){float r=length(vec2((vUv.x-.5)*2.,vUv.y));float b=(r-.85)/.11;if(b<0.||b>1.)discard;float edge=smoothstep(0.,.2,b)*smoothstep(1.,.8,b);float fade=smoothstep(.05,.45,vUv.y);gl_FragColor=vec4(hue((1.-b)*.76)*edge*fade*uOpacity,1.);}"})),b0=new ln;Lt.renderOrder=6,Lt.frustumCulled=!1,Lt.visible=!1,b0.add(Lt);let kt=new Rt(new y0(2,2),new jt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uStrength:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float uStrength;varying vec2 vUv;void main(){float r=length((vUv-.5)*2.)*.7071;vec4 c=mix(vec4(.07,.086,.157,.12),vec4(.275,.055,.118,.55),smoothstep(.3,1.,r));gl_FragColor=vec4(c.rgb,c.a*uStrength);}"}));kt.frustumCulled=!1,kt.renderOrder=9,kt.visible=!1,b0.add(kt);{let b=new dn;b.position.copy(g),b.lookAt(0,0,0),Lt.quaternion.copy(b.quaternion)}Lt.position.set(28,0,34),Lt.scale.setScalar(27);let r0=new Rt(new un(.93,1,128),ve("#7ff0a6"));r0.rotation.x=-Math.PI/2,r0.position.y=.12,r0.visible=!1,d.add(r0);function Ut(b,S,U,q,H){let ne=b.chaosStart||0,j=ne?Math.min(1,(S-ne)/900):0,Se=c?c("auto"):null,ke=Se==null?0:Math.min(1,(S-Se)/2500),st=r.filter(he=>c&&c("site:"+he.id)!=null).length,te=b.state==="title"?0:j*(1-ke)*(.35+.55*(1-st/Math.max(1,r.length)));kt.visible=te>.01,kt.visible&&(kt.material.uniforms.uStrength.value=te*(mt?1:1+.12*Math.sin(U*3.93)));let xe=j*(1-ke)*(1-.45*st/Math.max(1,r.length));Ue.storm+=(xe-Ue.storm)*(mt?1:1-Math.exp(-q*1.6));let ae=Ue.storm;!mt&&ae>.45&&S>Ue.nextFlash&&(Ue.nextFlash&&(Ue.flashAt=S),Ue.nextFlash=S+3800+Math.random()*5200,Ue.flashAt===S&&window.GameAudio?.thunder?.());let Pe=(S-Ue.flashAt)/1e3;if(Ue.flash=ae<.2||Pe>.7?0:Pe<.06?1:Pe<.13?.15:Pe<.22?.75:Math.max(0,.75-(Pe-.22)*1.6),y.intensity=Ue.baseAmbient*(1-.5*ae)+Ue.flash*2.4,C.intensity=Ue.baseSun*(1-.78*ae)+Ue.flash*1.6,d.background.lerp(Je,ae*.55).lerp(ut,Ue.flash*.5),d.fog.color.copy(d.background),It.visible=ae>.03&&!mt,It.visible){let he=It.material.uniforms;he.uTime.value=U,he.uOpacity.value=Math.min(1,ae*1.25),he.uCenter.value.set(v.x,0,v.z)}for(let he of Dt){let qe=c?c(he.key):null,tt=qe==null?-1:(S-qe)/1e3,ft=tt<0||tt>4.5?0:tt<.6?tt/.6:tt<2.2?1:1-(tt-2.2)/2.3;he.m.visible=ft>0&&!mt,he.m.material.uniforms.uOpacity.value=ft*.38}let Ze=Se==null||b.state==="deploying"?0:b.state==="celebration"?.2:S-Se<7e3?.26:0;Ue.rainbow+=(Ze*ke-Ue.rainbow)*(1-Math.exp(-q*(Ze?.8:3))),Lt.visible=Ue.rainbow>.01,Lt.visible&&(Lt.material.uniforms.uOpacity.value=Ue.rainbow);let pt=c?c("deploy"):null,St=pt==null?-1:(S-pt)/1e3;if(r0.visible=St>=0&&St<4.5&&!mt,r0.visible){let he=a.deploy||o;r0.position.x=he.x,r0.position.z=he.y,r0.scale.setScalar(Math.max(.01,St*ue)),r0.material.opacity=Math.max(0,1-St/4.5)*.9}Ke.forEach(he=>{let qe=pt==null?0:Be("deploy",he.bounds.x+he.bounds.w/2,he.bounds.y+he.bounds.h/2,S),tt=Ue.windowBase+Math.sin(qe*Math.PI)*1.5+qe*.22;he.materials.forEach(ft=>{ft.userData.window&&ft.emissiveIntensity!==tt&&(ft.emissiveIntensity=tt)})})}let Nt={start:0,angle:0,stage:-1},Jt=[["BUILD",.35],["TEST",1.05],["SECURITY",1.75],["DEPLOY",2.6]],Gt=document.createElement("canvas");Gt.width=1280,Gt.height=300;let Xt=new hn(Gt);Xt.colorSpace=Vt,Xt.anisotropy=p;let m0=new cn(new W0({map:Xt,transparent:!0,depthTest:!1,toneMapped:!1,opacity:0}));m0.renderOrder=7,m0.scale.set(8.4,8.4*300/1280,1),m0.visible=!1,d.add(m0);function Z0(b){let S=Gt.getContext("2d");S&&(S.setTransform(2,0,0,2,0,0),S.clearRect(0,0,640,150),S.fillStyle="#0d2a2ef2",S.strokeStyle=b>=Jt.length?"#9ff0b8":"#9ff0b866",S.lineWidth=2.5,S.beginPath(),S.roundRect(4,4,632,142,22),S.fill(),S.stroke(),S.textAlign="left",S.fillStyle="#9ff0b8",S.font='700 17px "JetBrains Mono", monospace',S.fillText(b>=Jt.length?"PIPELINE \u2713 v5.0.0 \u2192 PRODUCTION":"PIPELINE \xB7 v5.0.0 \u2192 PRODUCTION",26,38),Jt.forEach(([U],q)=>{let H=26+q*152,ne=60,j=q<b,Se=q===b;S.fillStyle=j?"#1f7a55":Se?"#6b5417":"#ffffff14",S.beginPath(),S.roundRect(H,ne,136,62,14),S.fill(),S.fillStyle=j?"#c9ffd9":Se?"#ffe08a":"#ffffff66",S.font="800 26px Inter, sans-serif",S.textAlign="center",S.fillText(j?"\u2713":Se?"\u25CF":"\u25CB",H+30,ne+41),S.font='700 15px "JetBrains Mono", monospace',S.textAlign="left",S.fillText(U,H+50,ne+38),q<Jt.length-1&&(S.fillStyle="#ffffff40",S.fillRect(H+136,ne+30,16,3))}),Xt.needsUpdate=!0)}function B2(b,S,U){let q=(b.state==="deploying"||b.state==="celebration")&&!!o;b.state==="deploying"&&!Nt.start&&(Nt.start=S,Nt.stage=-1),q||(Nt.start=0);let H=Nt.start?(S-Nt.start)/1e3:-1,ne=b.state==="deploying"&&!mt,j=ne?-.55+H*.38:0;Nt.angle+=(j-Nt.angle)*(mt?1:1-Math.exp(-U*(ne?2.6:1.4)));let Se=!!Nt.start&&(b.state==="deploying"||S-(b.celebrationTime||0)<2500),ke=H<0?0:Jt.filter(([,te])=>H>=te).length;Se&&ke!==Nt.stage&&(Nt.stage=ke,Z0(ke));let st=Se&&H>.15?1:0;return m0.material.opacity+=(st-m0.material.opacity)*(1-Math.exp(-U*6)),m0.visible=m0.material.opacity>.02,m0.visible&&m0.position.set(o.x,9.4,o.y),ne}let R0=(()=>{if(!l.capabilities?.isWebGL2||typeof l.setRenderTarget!="function")return null;let b=(window.devicePixelRatio||1)>=2,S=b?new f0(1,1):new f0(1,1,{samples:4,type:gn});S.isXRRenderTarget=!0,S.texture.colorSpace=b?Vt:sn;let U=b?S0:gn,q=new f0(1,1,{depthBuffer:!1,type:U}),H=new f0(1,1,{depthBuffer:!1,type:U}),ne="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",j=new jt({toneMapped:!1,depthTest:!1,depthWrite:!1,uniforms:{tSrc:{value:null},uDir:{value:new Me}},vertexShader:ne,fragmentShader:"uniform sampler2D tSrc;uniform vec2 uDir;varying vec2 vUv;void main(){vec4 c=texture2D(tSrc,vUv)*.2270;c+=(texture2D(tSrc,vUv+uDir*1.3846)+texture2D(tSrc,vUv-uDir*1.3846))*.3162;c+=(texture2D(tSrc,vUv+uDir*3.2308)+texture2D(tSrc,vUv-uDir*3.2308))*.0703;gl_FragColor=c;}"}),Se=new jt({toneMapped:!1,depthTest:!1,depthWrite:!1,defines:b?{DISPLAY_SPACE:""}:{},uniforms:{tScene:{value:S.texture},tBlur:{value:H.texture},uTilt:{value:1},uBloom:{value:.32},uFocus:{value:.52},uBand:{value:.2},uThreshold:{value:b?.72:.5}},vertexShader:ne,fragmentShader:`uniform sampler2D tScene,tBlur;uniform float uTilt,uBloom,uFocus,uBand,uThreshold;varying vec2 vUv;void main(){vec3 c=texture2D(tScene,vUv).rgb;vec3 b=texture2D(tBlur,vUv).rgb;float t=smoothstep(uBand,uBand+.32,abs(vUv.y-uFocus))*uTilt;vec3 col=mix(c,b,t*.92);float sat=max(b.r,max(b.g,b.b))-min(b.r,min(b.g,b.b));vec3 glow=max(b-vec3(uThreshold),0.)*smoothstep(.12,.35,sat);col+=glow*uBloom*2.4;col*=1.+t*.06;gl_FragColor=vec4(col,1.);
#ifndef DISPLAY_SPACE
#include <colorspace_fragment>
#endif
}`}),ke=new Rt(new y0(2,2),Se);ke.frustumCulled=!1;let st=new ln;st.add(ke);let te=new dn(-1,1,1,-1,0,1),xe=new Me,ae=!1,Pe=()=>!mt&&innerWidth>=900&&!matchMedia("(pointer: coarse)").matches;function Ze(){l.getDrawingBufferSize(xe),S.setSize(xe.x,xe.y);let St=Math.max(1,Math.round(xe.x/5)),he=Math.max(1,Math.round(xe.y/5));q.setSize(St,he),H.setSize(St,he)}function pt(St,he){ke.material=St,l.setRenderTarget(he),l.render(st,te)}return{get enabled(){return ae},set enabled(St){ae=St&&Pe(),ae&&Ze()},resize(){ae=ae&&Pe(),ae&&Ze()},render(){l.setRenderTarget(S),l.render(d,_);let St=q.width,he=q.height;j.uniforms.tSrc.value=S.texture,j.uniforms.uDir.value.set(1.6/St,0),pt(j,q),j.uniforms.tSrc.value=q.texture,j.uniforms.uDir.value.set(0,1.6/he),pt(j,H),j.uniforms.tSrc.value=H.texture,j.uniforms.uDir.value.set(2.4/St,0),pt(j,q),j.uniforms.tSrc.value=q.texture,j.uniforms.uDir.value.set(0,2.4/he),pt(j,H),pt(Se,null)},setTilt(St){Se.uniforms.uTilt.value=St},async warm(){l.compileAsync&&(ae&&(l.setRenderTarget(S),await l.compileAsync(d,_)),ke.material=j,l.setRenderTarget(q),await l.compileAsync(st,te),ke.material=Se,l.setRenderTarget(null),await l.compileAsync(st,te))}}})();R0&&(R0.enabled=!0);let io=1,so=.5,$s=new N,ro=new N,Pl=new N,z2=new N(0,1,0);function Dl(b,S,U=1.9){return $s.set(b/32,U,S/32).project(_),{x:($s.x*.5+.5)*innerWidth,y:(-$s.y*.5+.5)*innerHeight,visible:$s.z<1}}let z0=document.createElement("div");z0.id="world-direction",z0.setAttribute("aria-hidden","true"),z0.innerHTML="<span>\u27A4</span>",document.getElementById("game-root").appendChild(z0);function Ll(){f=innerWidth/innerHeight,u(),l.setPixelRatio(h.ratio),l.setSize(innerWidth,innerHeight),R0?.resize()}function H2(b){if(b>100||(h.frames++,h.sum+=b,h.frames<(R0?.enabled?45:90)))return;let S=h.sum/h.frames;h.frames=0,h.sum=0;let U=h.ratio;S>19&&R0?.enabled?(R0.enabled=!1,h.slow=0,h.good=-4):S>22&&h.ratio>h.min?++h.slow>=2&&(U=Math.max(h.min,h.ratio-.25),h.slow=0,h.good=0,performance.now()-h.upAt<12e3&&(h.locked=!0)):(h.slow=0,!h.locked&&S<17.6&&h.ratio<h.max&&++h.good>=4&&(U=Math.min(h.max,h.ratio+.25),h.good=0,h.upAt=performance.now())),U!==h.ratio&&(h.ratio=U,l.setPixelRatio(U),l.setSize(innerWidth,innerHeight),R0?.resize())}window.addEventListener("resize",Ll),Ll();function k2(b,S){let U=performance.now();H2(U-R);let q=Math.min((U-R)/1e3,.05);R=U;let H=mt?0:U/1e3,ne=b.state==="celebration",j=Z.celebrationMix,Se=b.state==="title"||b.state==="celebration"||b.state==="intro",ke=new Date,st=ke.getHours()*60+ke.getMinutes();if(st!==it){it=st;let{daylight:he,phase:qe}=Z.getTimeOfDay(ke);nt=he,Ue.baseAmbient=.85+he*1.55,Ue.baseSun=.45+he*2.95,Ue.windowBase=(1-he)*.55,C.color.set(he<.9?"#b8ccff":"#fff1cb"),Ae.set("#101e38").lerp(new je("#638b99"),he),d.background.copy(Ae),d.fog.color.copy(d.background),de.forEach(({bulb:ft})=>{ft.material.emissiveIntensity=1-he}),ie.opacity=(1-he)*.55,Ke.forEach(ft=>ft.materials.forEach(qt=>{qt.userData.window&&qt.emissive.set("#efc986")}));let tt=document.getElementById("time-badge");tt&&(tt.textContent={night:"\u263E NIGHT",dawn:"\u2600 DAWN",day:"\u2600 DAY",dusk:"\u25D0 DUSK"}[qe]+" \xB7 "+ke.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))}let te=B2(b,U,q),xe=te?f<1?20:15:Se?f<1?49:42:f<1?24:21,ae=mt?1:1-Math.exp(-q*4);w+=(xe-w)*ae,te?ro.set(o.x,3.2,o.y):ro.set(Se?28:b.player.x/32+.32,ne?3:0,Se?17:b.player.y/32+.4);let Pe=b.state==="chat"&&window.QuestChatView?window.QuestChatView.frac:.5;so+=(Pe-so)*ae,v.lerp(ro,te&&!mt?1-Math.exp(-q*2.2):ae),Pl.copy(g).applyAxisAngle(z2,Nt.angle),_.position.copy(v).add(Pl),_.lookAt(v),_.left=-w*f/2,_.right=w*f/2,_.top=w*so,_.bottom=_.top-w,_.updateProjectionMatrix(),_.updateMatrixWorld(),oe.position.set(b.player.x/32+.32,.03,b.player.y/32+.4);let Ze=oe.userData.body;Ze.rotation.y=q5[b.player.dir];let pt=b.player.moving&&(b.state==="playing"||b.state==="chat")?Math.sin(H*14):0;oe.userData.leftLeg.rotation.x=pt*.6,oe.userData.rightLeg.rotation.x=-pt*.6,Ze.position.y=Math.abs(pt)*.055,Ne.position.set(oe.position.x,.09,oe.position.z);for(let he of Z.people){let qe=g0.get(he.id);qe.position.set(he.x,.06,he.z),qe.userData.body.rotation.y=he.angle,qe.userData.launcher.visible=ne,qe.userData.arms[1].rotation.x=ne?-2.6:0;let tt=he.moving?Math.sin(H*9+he.x)*.5:0;if(qe.userData.leftLeg.rotation.x=tt,qe.userData.rightLeg.rotation.x=-tt,qe.userData.hammer){qe.userData.hammer.visible=!ne;let ft=-.8+Math.sin(H*5)*1.1;qe.userData.hammer.rotation.x=ft,ne||(qe.userData.arms[1].rotation.x=ft)}}for(let he of Z.traffic){let qe=ri.get(he.id);qe.position.set(he.x,.08,he.z),qe.rotation.y=he.angle;let tt=Gi.get(he.id),ft=j>.02;tt.visible=ft,qe.userData.rider.visible=!ft;let qt=j*j*(3-2*j);tt.position.set(he.x+Math.cos(he.angle)*1.55*qt,.08+(1-qt)*.25,he.z-Math.sin(he.angle)*1.55*qt),tt.userData.body.rotation.y=he.angle,tt.userData.launcher.visible=ne&&j>.8,tt.userData.arms[1].rotation.x=ne&&j>.8?-2.6:0;let e0=!mt&&j>0&&j<1?Math.sin(H*12)*.5:0;tt.userData.leftLeg.rotation.x=e0,tt.userData.rightLeg.rotation.x=-e0,qe.userData.door&&(qe.userData.door.rotation.y=-Math.sin(j*Math.PI)*1.35)}w0(b,U,H),Ut(b,U,H,q,w),_t&&document.body.classList.contains("dialog-open")&&_t(H);for(let{cable:he,load:qe}of vt){let tt=Math.sin(H*.45)*.65;qe.position.y=4.9+tt,he.scale.y=4.4-tt,he.position.y=7.2+tt/2}for(let he of Ke){let qe=he.bounds,tt=!Se&&oe.position.x>qe.x-.65&&oe.position.x<qe.x+qe.w+.65&&oe.position.z<qe.y+qe.h&&oe.position.z>qe.y-he.height*1.05;he.interior&&(he.interior.visible=tt);for(let ft of he.materials)ft.opacity+=((tt?.2:1)-ft.opacity)*ae,ft.depthWrite=ft.opacity>.95}P.forEach((he,qe)=>{let tt=H*.7+qe,ft=!mt;he.position.x=Math.sin(tt)*1.3,he.userData.body.rotation.y=Math.cos(tt)>0?Math.PI/2:-Math.PI/2,he.userData.leftLeg.rotation.x=ft?Math.sin(H*8+qe)*.45:0,he.userData.rightLeg.rotation.x=-he.userData.leftLeg.rotation.x});let St=(U-b.celebrationTime)/1e3;me.count=0,ne&&!mt&&Vi.forEach((he,qe)=>{if(!he.visible||!he.userData.launcher.visible)return;let tt=St-1-qe*.07;if(tt<0)return;let ft=tt%4.6,qt=1.25,e0=ft-qt;he.updateWorldMatrix(!0,!0);let On=he.userData.launcher.getWorldPosition(he.userData.origin||(he.userData.origin=new N)),Ks=(he.userData.apex||(he.userData.apex=new N)).set(On.x+(28-On.x)*.24,10+qe%4*1.3,On.z+(16-On.z)*.24),W2=(qe*.137+Math.floor(tt/4.6)*.17)%1,X2=ft<qt?8:48;for(let Bn=0;Bn<X2;Bn++){let ao;if(ft<qt){let Wi=Math.max(0,(ft-Bn*.023)/qt);fe.position.copy(On).lerp(Ks,Wi),ao=(1-Bn/9)*.13}else{let Wi=e0*3.1,oo=Math.acos(1-2*(Bn+.5)/48),Ul=Bn*2.39996;fe.position.set(Ks.x+Math.sin(oo)*Math.cos(Ul)*Wi,Ks.y+Math.cos(oo)*Wi-e0*e0*.65,Ks.z+Math.sin(oo)*Math.sin(Ul)*Wi),ao=Math.max(0,1-e0/3.35)*(.12+Bn%3*.028)}fe.scale.setScalar(ao),fe.updateMatrix(),me.setMatrixAt(me.count,fe.matrix),me.setColorAt(me.count,be.setHSL(W2,.85,ft<qt?.78:.65)),me.count++}}),me.instanceMatrix.needsUpdate=!0,me.instanceColor&&(me.instanceColor.needsUpdate=!0),Nn.forEach((he,qe)=>{he.object.position.x=he.x+Math.sin(H*.13+qe)*1.2}),h0.count=mt?0:Math.min(n.length,128);for(let he=0;he<h0.count;he++){let qe=n[he],tt=Math.max(0,qe.life/qe.maxLife);Fn.position.set(qe.x/32,.3+tt*.7,qe.y/32),Fn.scale.setScalar(qe.size/32*tt),Fn.updateMatrix(),h0.setMatrixAt(he,Fn.matrix),h0.setColorAt(he,Ys.set(qe.color))}if(h0.instanceMatrix.needsUpdate=!0,h0.instanceColor&&(h0.instanceColor.needsUpdate=!0),ai.visible=!!S&&!Se,S&&(ai.position.set(S.x/32,2.5+Math.sin(H*3)*.16,S.y/32),ai.rotation.y=H),z0.style.display="none",S&&b.state==="playing"){let he=Dl(S.x,S.y),qe=48;if(he.x<qe||he.x>innerWidth-qe||he.y<qe||he.y>innerHeight-qe){let tt=he.x-innerWidth/2,ft=he.y-innerHeight/2,qt=Math.min((innerWidth/2-qe)/Math.max(Math.abs(tt),.001),(innerHeight/2-qe)/Math.max(Math.abs(ft),.001));z0.style.display="grid",z0.style.left=innerWidth/2+tt*qt+"px",z0.style.top=innerHeight/2+ft*qt+"px",z0.firstElementChild.style.transform=`rotate(${Math.atan2(ft,tt)}rad)`}}R0?.enabled?(io+=((document.body.classList.contains("is-playing")?0:1)-io)*Math.min(1,q*3),R0.setTilt(io),R0.render()):l.render(d,_),(Lt.visible||kt.visible)&&(l.autoClear=!1,l.render(b0,_),l.autoClear=!0),b.state!=="title"&&re.start&&(re.done=!0),b.state==="title"&&typeof l.clearDepth=="function"&&Qe(U,H)}async function V2(){if(!l.compileAsync)return;let b=[d,b0,xn],S=[],U=new Set;for(let q of b)q.traverse(H=>{H.visible||(S.push(H),H.visible=!0);for(let ne of H.material?[].concat(H.material):[]){for(let j in ne)ne[j]?.isTexture&&U.add(ne[j]);if(ne.uniforms)for(let j of Object.values(ne.uniforms))j?.value?.isTexture&&U.add(j.value)}});try{l.setRenderTarget(null),await l.compileAsync(d,_),await l.compileAsync(b0,_),await l.compileAsync(xn,B0),await R0?.warm(),l.setRenderTarget(null);let q=0;for(let H of U)l.initTexture(H),++q%8===0&&await new Promise(ne=>requestAnimationFrame(ne))}catch(q){console.warn("Shader warm-up skipped.",q)}finally{S.forEach(q=>{q.visible=!1}),l.setRenderTarget(null)}}let G2=V2().then(()=>{document.getElementById("game-root").prepend(l.domElement)});return l.domElement.addEventListener("webglcontextlost",b=>{b.preventDefault(),delete window.QuestWorld3D,document.body.classList.remove("world-3d"),z0.style.display="none"}),document.body.classList.add("world-3d"),{ready:G2,render:k2,project:Dl,greeterAnchor:()=>re.arrived&&!re.done?re.anchor:null,setGreeterFrame:b=>{re.frame=b},skipGreeter:()=>{!re.arrived&&re.start&&(re.start=performance.now()-G)},resetGreeter:()=>{re.done=!1,re.arrived=!1,re.start=performance.now()-G}}}async function J5(){try{document.fonts?.ready&&await document.fonts.ready;let i=Z5(window.QuestWorldData());await i.ready,window.QuestWorld3D=i}catch(i){console.warn("3D rendering unavailable.",i)}}window.QuestWorldReady=J5();})();
