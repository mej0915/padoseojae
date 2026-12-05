(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ru="170",jp=0,hh=1,Jp=2,af=1,of=2,Ei=3,Ii=0,An=1,Fe=2,Ki=0,bs=1,Kn=2,dh=3,fh=4,cf=5,Ti=100,Kp=101,lf=102,Zp=103,Qp=104,t0=200,rl=201,e0=202,n0=203,al=204,ol=205,i0=206,s0=207,r0=208,a0=209,o0=210,c0=211,l0=212,u0=213,h0=214,cl=0,ll=1,ul=2,cr=3,hl=4,dl=5,fl=6,pl=7,uf=0,d0=1,f0=2,Zi=0,p0=1,m0=2,g0=3,v0=4,_0=5,x0=6,y0=7,ph="attached",M0="detached",hf=300,lr=301,ur=302,ml=303,gl=304,Ro=306,Li=1e3,Ms=1001,vl=1002,Fn=1003,S0=1004,ya=1005,In=1006,ac=1007,Ss=1008,Qn=1009,df=1010,ff=1011,na=1012,au=1013,Es=1014,ri=1015,_r=1016,ou=1017,cu=1018,hr=1020,pf=35902,mf=1021,gf=1022,Hn=1023,vf=1024,_f=1025,rr=1026,dr=1027,lu=1028,uu=1029,xf=1030,hu=1031,du=1033,so=33776,ro=33777,ao=33778,oo=33779,_l=35840,xl=35841,yl=35842,Ml=35843,Sl=36196,bl=37492,wl=37496,El=37808,Tl=37809,Al=37810,Cl=37811,Rl=37812,Pl=37813,Il=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,co=36492,kl=36494,zl=36495,yf=36283,Vl=36284,Gl=36285,Hl=36286,Mf=2200,b0=2201,w0=2202,vo=2300,Wl=2301,oc=2302,Qs=2400,tr=2401,_o=2402,fu=2500,pu=2501,E0=3200,T0=3201,Sf=0,A0=1,ji="",Ie="srgb",xr="srgb-linear",Po="linear",De="srgb",Ns=7680,mh=519,C0=512,R0=513,P0=514,bf=515,I0=516,L0=517,D0=518,N0=519,Xl=35044,gh="300 es",Ai=2e3,xo=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vh=1234567;const Jr=Math.PI/180,ia=180/Math.PI;function Wn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function mu(i,t){return(i%t+t)%t}function U0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function F0(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function O0(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function B0(i,t=1){return t-Math.abs(mu(i,t*2)-t)}function k0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function V0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function G0(i,t){return i+Math.random()*(t-i)}function H0(i){return i*(.5-Math.random())}function W0(i){i!==void 0&&(vh=i);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X0(i){return i*Jr}function q0(i){return i*ia}function Y0(i){return(i&i-1)===0&&i!==0}function $0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function j0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function J0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qe={DEG2RAD:Jr,RAD2DEG:ia,generateUUID:Wn,clamp:rn,euclideanModulo:mu,mapLinear:U0,inverseLerp:F0,lerp:Kr,damp:O0,pingpong:B0,smoothstep:k0,smootherstep:z0,randInt:V0,randFloat:G0,randFloatSpread:H0,seededRandom:W0,degToRad:X0,radToDeg:q0,isPowerOfTwo:Y0,ceilPowerOfTwo:$0,floorPowerOfTwo:j0,setQuaternionFromProperEuler:J0,normalize:Re,denormalize:Jn};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,s,r,a,o,l,c){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],_=s[4],x=s[7],A=s[2],E=s[5],b=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*m+o*_+l*E,r[6]=a*p+o*x+l*b,r[1]=c*v+u*y+h*A,r[4]=c*m+u*_+h*E,r[7]=c*p+u*x+h*b,r[2]=d*v+f*y+g*A,r[5]=d*m+f*_+g*E,r[8]=d*p+f*x+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(cc.makeScale(t,e)),this}rotate(t){return this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cc=new de;function wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function K0(){const i=sa("canvas");return i.style.display="block",i}const _h={};function $r(i){i in _h||(_h[i]=!0,console.warn(i))}function Z0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Q0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ee={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?Po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const xh=[.64,.33,.3,.6,.15,.06],yh=[.2126,.7152,.0722],Mh=[.3127,.329],Sh=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[xr]:{primaries:xh,whitePoint:Mh,transfer:Po,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:yh,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:xh,whitePoint:Mh,transfer:De,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:yh,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let Us;class em{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=sa("canvas")),Us.width=t.width,Us.height=t.height;const n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nm=0;class Ef{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lc(s[a].image)):r.push(lc(s[a]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function lc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?em.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let im=0;class dn extends As{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ms,s=Ms,r=In,a=Ss,o=Hn,l=Qn,c=dn.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Wn(),this.name="",this.source=new Ef(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Li:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Li:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=hf;dn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(f+1)/2,A=(p+1)/2,E=(u+d)/4,b=(h+v)/4,R=(g+m)/4;return _>x&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=b/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=b/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sm extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ef(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends sm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tf extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rm extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const A=Math.sqrt(_),E=Math.atan2(A,p*y);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}const x=o*y;if(l=l*m+d*x,c=c*m+f*x,u=u*m+g*x,h=h*m+v*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uc=new L,wh=new oi;class es{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(t.matrixWorld),this.union(Ma)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),Sa.subVectors(this.max,Dr),Fs.subVectors(t.a,Dr),Os.subVectors(t.b,Dr),Bs.subVectors(t.c,Dr),Vi.subVectors(Os,Fs),Gi.subVectors(Bs,Os),ls.subVectors(Fs,Bs);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ls.z,ls.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ls.z,0,-ls.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ls.y,ls.x,0];return!hc(e,Fs,Os,Bs,Sa)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,Fs,Os,Bs,Sa))?!1:(ba.crossVectors(Vi,Gi),e=[ba.x,ba.y,ba.z],hc(e,Fs,Os,Bs,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new L,new L,new L,new L,new L,new L,new L,new L],qn=new L,Ma=new es,Fs=new L,Os=new L,Bs=new L,Vi=new L,Gi=new L,ls=new L,Dr=new L,Sa=new L,ba=new L,us=new L;function hc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);const o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),u=n.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const am=new es,Nr=new L,dc=new L;class yr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);const e=Nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(dc)),this.expandByPoint(Nr.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new L,fc=new L,wa=new L,Hi=new L,pc=new L,Ea=new L,mc=new L;class Io{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(fc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(wa),o=Hi.dot(this.direction),l=-Hi.dot(wa),c=Hi.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fc).addScaledVector(wa,d),f}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){pc.subVectors(e,t),Ea.subVectors(n,t),mc.crossVectors(pc,Ea);let a=this.direction.dot(mc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,t);const l=o*this.direction.dot(Ea.crossVectors(Hi,Ea));if(l<0)return null;const c=o*this.direction.dot(pc.cross(Hi));if(c<0||l+c>a)return null;const u=-o*Hi.dot(mc);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,cm)}lookAt(t,e,n){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Wi.crossVectors(n,Dn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Wi.crossVectors(n,Dn)),Wi.normalize(),Ta.crossVectors(Dn,Wi),s[0]=Wi.x,s[4]=Ta.x,s[8]=Dn.x,s[1]=Wi.y,s[5]=Ta.y,s[9]=Dn.y,s[2]=Wi.z,s[6]=Ta.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],A=n[15],E=s[0],b=s[4],R=s[8],S=s[12],M=s[1],C=s[5],U=s[9],N=s[13],H=s[2],O=s[6],X=s[10],q=s[14],W=s[3],pt=s[7],xt=s[11],ht=s[15];return r[0]=a*E+o*M+l*H+c*W,r[4]=a*b+o*C+l*O+c*pt,r[8]=a*R+o*U+l*X+c*xt,r[12]=a*S+o*N+l*q+c*ht,r[1]=u*E+h*M+d*H+f*W,r[5]=u*b+h*C+d*O+f*pt,r[9]=u*R+h*U+d*X+f*xt,r[13]=u*S+h*N+d*q+f*ht,r[2]=g*E+v*M+m*H+p*W,r[6]=g*b+v*C+m*O+p*pt,r[10]=g*R+v*U+m*X+p*xt,r[14]=g*S+v*N+m*q+p*ht,r[3]=y*E+_*M+x*H+A*W,r[7]=y*b+_*C+x*O+A*pt,r[11]=y*R+_*U+x*X+A*xt,r[15]=y*S+_*N+x*q+A*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+e*c*h-e*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=h*m*c-v*d*c+v*l*f-o*m*f-h*l*p+o*d*p,_=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,x=u*v*c-g*h*c+g*o*f-a*v*f-u*o*p+a*h*p,A=g*h*l-u*v*l-g*o*d+a*v*d+u*o*m-a*h*m,E=e*y+n*_+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=y*b,t[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*b,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*b,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*b,t[4]=_*b,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*b,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*b,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*f+e*l*f)*b,t[8]=x*b,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*p-e*h*p)*b,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*b,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*f-e*o*f)*b,t[12]=A*b,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*m+e*h*m)*b,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*b,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,v=a*u,m=a*h,p=o*h,y=l*c,_=l*u,x=l*h,A=n.x,E=n.y,b=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+x)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+_)*b,s[9]=(m-y)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ks.set(s[0],s[1],s[2]).length();const a=ks.set(s[4],s[5],s[6]).length(),o=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);const c=1/r,u=1/a,h=1/o;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ai){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Ai)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===xo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ai){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*c,f=(n+s)*u;let g,v;if(o===Ai)g=(a+r)*h,v=-2*h;else if(o===xo)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ks=new L,Yn=new ve,om=new L(0,0,0),cm=new L(1,1,1),Wi=new L,Ta=new L,Dn=new L,Eh=new ve,Th=new oi;class ui{constructor(t=0,e=0,n=0,s=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lm=0;const Ah=new L,zs=new oi,Si=new ve,Aa=new L,Ur=new L,um=new L,hm=new oi,Ch=new L(1,0,0),Rh=new L(0,1,0),Ph=new L(0,0,1),Ih={type:"added"},dm={type:"removed"},Vs={type:"childadded",child:null},gc={type:"childremoved",child:null};class Ye extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ye.DEFAULT_UP.clone();const t=new L,e=new ui,n=new oi,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new de}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Aa.copy(t):Aa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Ur,Aa,this.up):Si.lookAt(Aa,Ur,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Si),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ih),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dm),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ih),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,um),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ye.DEFAULT_UP=new L(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new L,bi=new L,vc=new L,wi=new L,Gs=new L,Hs=new L,Lh=new L,_c=new L,xc=new L,yc=new L,Mc=new Ae,Sc=new Ae,bc=new Ae;class Gn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),bi.subVectors(n,e),vc.subVectors(t,e);const a=$n.dot($n),o=$n.dot(bi),l=$n.dot(vc),c=bi.dot(bi),u=bi.dot(vc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,n),bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),bi.subVectors(t,e),$n.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),$n.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Gs.subVectors(s,n),Hs.subVectors(r,n),_c.subVectors(t,n);const l=Gs.dot(_c),c=Hs.dot(_c);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,s);const u=Gs.dot(xc),h=Hs.dot(xc);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Gs,a);yc.subVectors(t,r);const f=Gs.dot(yc),g=Hs.dot(yc);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Hs,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Lh.subVectors(r,s),o=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Lh,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Gs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=mu(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wc(a,r,t+1/3),this.g=wc(a,r,t),this.b=wc(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Ee.fromWorkingColorSpace(_n.copy(this),t),Math.round(rn(_n.r*255,0,255))*65536+Math.round(rn(_n.g*255,0,255))*256+Math.round(rn(_n.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(_n.copy(this),e);const n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Ie){Ee.fromWorkingColorSpace(_n.copy(this),t);const e=_n.r,n=_n.g,s=_n.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ca);const n=Kr(Xi.h,Ca.h,e),s=Kr(Xi.s,Ca.s,e),r=Kr(Xi.l,Ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new ie;ie.NAMES=Af;let fm=0;class is extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Wn(),this.name="",this.blending=bs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ol,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==ol&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new L,Ra=new ot;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class vu extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cf extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class _e extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pm=0;const zn=new ve,Ec=new Ye,Ws=new L,Nn=new es,Fr=new es,sn=new L;class Oe extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Cf:vu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Nn.min,Fr.min),Nn.expandByPoint(sn),sn.addVectors(Nn.max,Fr.max),Nn.expandByPoint(sn)):(Nn.expandByPoint(Fr.min),Nn.expandByPoint(Fr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)sn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),sn.add(Ws)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;const c=new L,u=new L,h=new L,d=new ot,f=new ot,g=new ot,v=new L,m=new L;function p(R,S,M){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),o[R].add(v),o[S].add(v),o[M].add(v),l[R].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){const M=y[R],C=M.start,U=M.count;for(let N=C,H=C+U;N<H;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const _=new L,x=new L,A=new L,E=new L;function b(R){A.fromBufferAttribute(s,R),E.copy(A);const S=o[R];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),x.crossVectors(E,S);const C=x.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,S=y.length;R<S;++R){const M=y[R],C=M.start,U=M.count;for(let N=C,H=C+U;N<H;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new tn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dh=new ve,hs=new Io,Pa=new yr,Nh=new L,Ia=new L,La=new L,Da=new L,Tc=new L,Na=new L,Uh=new L,Ua=new L;class nt extends Ye{constructor(t=new Oe,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Tc.fromBufferAttribute(h,t),a?Na.addScaledVector(Tc,u):Na.addScaledVector(Tc.sub(e),u))}e.add(Na)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Pa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Pa,Nh)===null||hs.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),hs.copy(t.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=_;x<A;x+=3){const E=o.getX(x),b=o.getX(x+1),R=o.getX(x+2);s=Fa(this,p,t,n,c,u,h,E,b,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=Fa(this,a,t,n,c,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=_;x<A;x+=3){const E=x,b=x+1,R=x+2;s=Fa(this,p,t,n,c,u,h,E,b,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,x=m+2;s=Fa(this,a,t,n,c,u,h,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mm(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ua);return c<e.near||c>e.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ia),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);const u=mm(i,t,e,n,Ia,La,Da,Uh);if(u){const h=new L;Gn.getBarycoord(Uh,Ia,La,Da,h),s&&(u.uv=Gn.getInterpolatedAttribute(s,o,l,c,h,new ot)),r&&(u.uv1=Gn.getInterpolatedAttribute(r,o,l,c,h,new ot)),a&&(u.normal=Gn.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Gn.getNormal(Ia,La,Da,d.normal),u.face=d,u.barycoord=h}return u}class je extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(h,2));function g(v,m,p,y,_,x,A,E,b,R,S){const M=x/b,C=A/R,U=x/2,N=A/2,H=E/2,O=b+1,X=R+1;let q=0,W=0;const pt=new L;for(let xt=0;xt<X;xt++){const ht=xt*C-N;for(let Dt=0;Dt<O;Dt++){const kt=Dt*M-U;pt[v]=kt*y,pt[m]=ht*_,pt[p]=H,c.push(pt.x,pt.y,pt.z),pt[v]=0,pt[m]=0,pt[p]=E>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(Dt/b),h.push(1-xt/R),q+=1}}for(let xt=0;xt<R;xt++)for(let ht=0;ht<b;ht++){const Dt=d+ht+O*xt,kt=d+ht+O*(xt+1),$=d+(ht+1)+O*(xt+1),et=d+(ht+1)+O*xt;l.push(Dt,kt,et),l.push(kt,$,et),W+=6}o.addGroup(f,W,S),f+=W,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){const t={};for(let e=0;e<i.length;e++){const n=fr(i[e]);for(const s in n)t[s]=n[s]}return t}function gm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}const vm={clone:fr,merge:bn};var _m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pf extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new L,Fh=new ot,Oh=new ot;class wn extends Pf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xs=-90,qs=1;class ym extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(Xs,qs,t,e);s.layers=this.layers,this.add(s);const r=new wn(Xs,qs,t,e);r.layers=this.layers,this.add(r);const a=new wn(Xs,qs,t,e);a.layers=this.layers,this.add(a);const o=new wn(Xs,qs,t,e);o.layers=this.layers,this.add(o);const l=new wn(Xs,qs,t,e);l.layers=this.layers,this.add(l);const c=new wn(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class If extends dn{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:lr,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mm extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new If(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Ki});r.uniforms.tEquirect.value=e;const a=new nt(s,r),o=e.minFilter;return e.minFilter===Ss&&(e.minFilter=In),new ym(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ac=new L,Sm=new L,bm=new de;class $i{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ac.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ac),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bm.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new yr,Oa=new L;class _u{constructor(t=new $i,e=new $i,n=new $i,s=new $i,r=new $i,a=new $i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-f,x-p).normalize(),n[1].setComponents(l+r,d+c,m+f,x+p).normalize(),n[2].setComponents(l+a,d+u,m+g,x+y).normalize(),n[3].setComponents(l-a,d-u,m-g,x-y).normalize(),n[4].setComponents(l-o,d-h,m-v,x-_).normalize(),e===Ai)n[5].setComponents(l+o,d+h,m+v,x+_).normalize();else if(e===xo)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wm(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class He extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const y=p*d-a;for(let _=0;_<c;_++){const x=_*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const _=y+c*p,x=y+c*(p+1),A=y+1+c*(p+1),E=y+1+c*p;f.push(_,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dg=`#ifdef USE_GRADIENTMAP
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
}`,fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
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
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,bg=`struct PhysicalMaterial {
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
}`,wg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`#include <common>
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
}`,Iv=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lv=`#define DISTANCE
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
}`,Dv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,Vv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Yv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Jv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Zv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Cm,alphatest_fragment:Rm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:$m,cube_uv_reflection_fragment:jm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Km,displacementmap_vertex:Zm,emissivemap_fragment:Qm,emissivemap_pars_fragment:tg,colorspace_fragment:eg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:vg,envmap_vertex:og,fog_vertex:cg,fog_pars_vertex:lg,fog_fragment:ug,fog_pars_fragment:hg,gradientmap_pars_fragment:dg,lightmap_pars_fragment:fg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:_g,lights_toon_pars_fragment:xg,lights_phong_fragment:yg,lights_phong_pars_fragment:Mg,lights_physical_fragment:Sg,lights_physical_pars_fragment:bg,lights_fragment_begin:wg,lights_fragment_maps:Eg,lights_fragment_end:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Dg,map_particle_pars_fragment:Ng,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:zg,morphtarget_vertex:Vg,normal_fragment_begin:Gg,normal_fragment_maps:Hg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Kg,opaque_fragment:Zg,packing:Qg,premultiplied_alpha_fragment:tv,project_vertex:ev,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:rv,shadowmap_pars_fragment:av,shadowmap_pars_vertex:ov,shadowmap_vertex:cv,shadowmask_pars_fragment:lv,skinbase_vertex:uv,skinning_pars_vertex:hv,skinning_vertex:dv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:vv,transmission_fragment:_v,transmission_pars_fragment:xv,uv_pars_fragment:yv,uv_pars_vertex:Mv,uv_vertex:Sv,worldpos_vertex:bv,background_vert:wv,background_frag:Ev,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:Cv,cube_frag:Rv,depth_vert:Pv,depth_frag:Iv,distanceRGBA_vert:Lv,distanceRGBA_frag:Dv,equirect_vert:Nv,equirect_frag:Uv,linedashed_vert:Fv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:kv,meshlambert_vert:zv,meshlambert_frag:Vv,meshmatcap_vert:Gv,meshmatcap_frag:Hv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:Yv,meshphysical_vert:$v,meshphysical_frag:jv,meshtoon_vert:Jv,meshtoon_frag:Kv,points_vert:Zv,points_frag:Qv,shadow_vert:t_,shadow_frag:e_,sprite_vert:n_,sprite_frag:i_},Ct={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},si={basic:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:bn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:bn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:bn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new ie(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:bn([Ct.points,Ct.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:bn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:bn([Ct.common,Ct.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:bn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:bn([Ct.sprite,Ct.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:bn([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:bn([Ct.lights,Ct.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};si.physical={uniforms:bn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const Ba={r:0,b:0,g:0},fs=new ui,s_=new ve;function r_(i,t,e,n,s,r,a){const o=new ie(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const x=g(y);x===null?p(o,l):x&&x.isColor&&(p(x,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===Ro)?(u===void 0&&(u=new nt(new je(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:fr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),fs.copy(_.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(fs)),u.material.toneMapped=Ee.getTransfer(x.colorSpace)!==De,(h!==x||d!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new nt(new He(2,2),new Ln({name:"BackgroundMaterial",uniforms:fr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Ba,Rf(i)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m}}function a_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,C,U,N,H){let O=!1;const X=h(N,U,C);r!==X&&(r=X,c(r.object)),O=f(M,N,U,H),O&&g(M,N,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(M,C,U,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,U){const N=U.wireframe===!0;let H=n[M.id];H===void 0&&(H={},n[M.id]=H);let O=H[C.id];O===void 0&&(O={},H[C.id]=O);let X=O[N];return X===void 0&&(X=d(l()),O[N]=X),X}function d(M){const C=[],U=[],N=[];for(let H=0;H<e;H++)C[H]=0,U[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,C,U,N){const H=r.attributes,O=C.attributes;let X=0;const q=U.getAttributes();for(const W in q)if(q[W].location>=0){const xt=H[W];let ht=O[W];if(ht===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),xt===void 0||xt.attribute!==ht||ht&&xt.data!==ht.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function g(M,C,U,N){const H={},O=C.attributes;let X=0;const q=U.getAttributes();for(const W in q)if(q[W].location>=0){let xt=O[W];xt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor));const ht={};ht.attribute=xt,xt&&xt.data&&(ht.data=xt.data),H[W]=ht,X++}r.attributes=H,r.attributesNum=X,r.index=N}function v(){const M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const U=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;U[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),H[M]!==C&&(i.vertexAttribDivisor(M,C),H[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==M[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function _(M,C,U,N,H,O,X){X===!0?i.vertexAttribIPointer(M,C,U,H,O):i.vertexAttribPointer(M,C,U,N,H,O)}function x(M,C,U,N){v();const H=N.attributes,O=U.getAttributes(),X=C.defaultAttributeValues;for(const q in O){const W=O[q];if(W.location>=0){let pt=H[q];if(pt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),pt!==void 0){const xt=pt.normalized,ht=pt.itemSize,Dt=t.get(pt);if(Dt===void 0)continue;const kt=Dt.buffer,$=Dt.type,et=Dt.bytesPerElement,yt=$===i.INT||$===i.UNSIGNED_INT||pt.gpuType===au;if(pt.isInterleavedBufferAttribute){const mt=pt.data,Ot=mt.stride,rt=pt.offset;if(mt.isInstancedInterleavedBuffer){for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let gt=0;gt<W.locationSize;gt++)m(W.location+gt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let gt=0;gt<W.locationSize;gt++)_(W.location+gt,ht/W.locationSize,$,xt,Ot*et,(rt+ht/W.locationSize*gt)*et,yt)}else{if(pt.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)p(W.location+mt,pt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let mt=0;mt<W.locationSize;mt++)_(W.location+mt,ht/W.locationSize,$,xt,ht*et,ht/W.locationSize*mt*et,yt)}}else if(X!==void 0){const xt=X[q];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(W.location,xt);break;case 3:i.vertexAttrib3fv(W.location,xt);break;case 4:i.vertexAttrib4fv(W.location,xt);break;default:i.vertexAttrib1fv(W.location,xt)}}}}y()}function A(){R();for(const M in n){const C=n[M];for(const U in C){const N=C[U];for(const H in N)u(N[H].object),delete N[H];delete C[U]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const U in C){const N=C[U];for(const H in N)u(N[H].object),delete N[H];delete C[U]}delete n[M.id]}function b(M){for(const C in n){const U=n[C];if(U[M.id]===void 0)continue;const N=U[M.id];for(const H in N)u(N[H].object),delete N[H];delete U[M.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function o_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Hn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const R=b===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Qn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ri&&!R)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function l_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new $i,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const y=r?0:n,_=y*4;let x=p.clippingState||null;l.value=x,x=u(g,d,_,f);for(let A=0;A!==_;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=f;_!==v;++_,x+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function u_(i){let t=new WeakMap;function e(a,o){return o===ml?a.mapping=lr:o===gl&&(a.mapping=ur),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ml||o===gl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Mm(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Lo extends Pf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const er=4,Bh=[.125,.215,.35,.446,.526,.582],xs=20,Cc=new Lo,kh=new ie;let Rc=null,Pc=0,Ic=0,Lc=!1;const _s=(1+Math.sqrt(5))/2,Ys=1/_s,zh=[new L(-_s,Ys,0),new L(_s,Ys,0),new L(-Ys,0,_s),new L(Ys,0,_s),new L(0,_s,-Ys),new L(0,_s,Ys),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Vh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Pc,Ic),this._renderer.xr.enabled=Lc,t.scissorTest=!1,ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===lr||t.mapping===ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:_r,format:Hn,colorSpace:xr,depthBuffer:!1},s=Gh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h_(r)),this._blurMaterial=d_(r,t,e)}return s}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,n,s){const o=new wn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(kh),u.toneMapping=Zi,u.autoClear=!1;const f=new Ue({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),g=new nt(new je,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(kh),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;ka(s,y*_,p>2?_:0,_,_),u.setRenderTarget(s),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===lr||t.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;ka(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Cc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zh[(s-r-1)%zh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new nt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):xs;m>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);const p=[];let y=0;for(let b=0;b<xs;++b){const R=b/v,S=Math.exp(-R*R/2);p.push(S),b===0?y+=S:b<m&&(y+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const x=this._sizeLods[s],A=3*x*(s>_-er?s-_+er:0),E=4*(this._cubeSize-x);ka(e,A,E,3*x,2*x),l.setRenderTarget(e),l.render(h,Cc)}}function h_(i){const t=[],e=[],n=[];let s=i;const r=i-er+1+Bh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-er?l=Bh[a-i+er-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),_=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const b=E%3*2/3-1,R=E>2?0:-1,S=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];y.set(S,v*g*E),_.set(d,m*g*E);const M=[E,E,E,E,E,E];x.set(M,p*g*E)}const A=new Oe;A.setAttribute("position",new tn(y,v)),A.setAttribute("uv",new tn(_,m)),A.setAttribute("faceIndex",new tn(x,p)),t.push(A),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gh(i,t,e){const n=new li(i,t,e);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d_(i,t,e){const n=new Float32Array(xs),s=new L(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xu(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Hh(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Wh(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function xu(){return`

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
	`}function f_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ml||l===gl,u=l===lr||l===ur;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Vh(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Vh(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function p_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m_(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let _=0,x=y.length;_<x;_+=3){const A=y[_+0],E=y[_+1],b=y[_+2];d.push(A,E,E,b,b,A)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const A=_+0,E=_+1,b=_+2;d.push(A,E,E,b,b,A)}}else return;const m=new(wf(d)?Cf:vu)(d,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function g_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function v_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function __(i,t,e){const n=new WeakMap,s=new Ae;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let A=o.attributes.position.count*x,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const b=new Float32Array(A*E*4*h),R=new Tf(b,A,E,h);R.type=ri,R.needsUpdate=!0;const S=x*4;for(let C=0;C<h;C++){const U=p[C],N=y[C],H=_[C],O=A*E*4*C;for(let X=0;X<U.count;X++){const q=X*S;g===!0&&(s.fromBufferAttribute(U,X),b[O+q+0]=s.x,b[O+q+1]=s.y,b[O+q+2]=s.z,b[O+q+3]=0),v===!0&&(s.fromBufferAttribute(N,X),b[O+q+4]=s.x,b[O+q+5]=s.y,b[O+q+6]=s.z,b[O+q+7]=0),m===!0&&(s.fromBufferAttribute(H,X),b[O+q+8]=s.x,b[O+q+9]=s.y,b[O+q+10]=s.z,b[O+q+11]=H.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new ot(A,E)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Df extends dn{constructor(t,e,n,s,r,a,o,l,c,u=rr){if(u!==rr&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===rr&&(n=Es),n===void 0&&u===dr&&(n=hr),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Nf=new dn,Xh=new Df(1,1),Uf=new Tf,Ff=new rm,Of=new If,qh=[],Yh=[],$h=new Float32Array(16),jh=new Float32Array(9),Jh=new Float32Array(4);function Mr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Do(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function S_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function b_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function w_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),nn(e,n)}}function E_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),nn(e,n)}}function T_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),nn(e,n)}}function A_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function R_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function P_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function I_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function D_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function N_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function U_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=bf,r=Xh):r=Nf,e.setTexture2D(t||r,s)}function F_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ff,s)}function O_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Of,s)}function B_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Uf,s)}function k_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return w_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}function z_(i,t){i.uniform1fv(this.addr,t)}function V_(i,t){const e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){const e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function H_(i,t){const e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function W_(i,t){const e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X_(i,t){const e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q_(i,t){const e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function j_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function Z_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){const n=this.cache,s=t.length,r=Do(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nf,r[a])}function nx(i,t,e){const n=this.cache,s=t.length,r=Do(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ff,r[a])}function ix(i,t,e){const n=this.cache,s=t.length,r=Do(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Of,r[a])}function sx(i,t,e){const n=this.cache,s=t.length,r=Do(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Uf,r[a])}function rx(i){switch(i){case 5126:return z_;case 35664:return V_;case 35665:return G_;case 35666:return H_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return $_;case 35668:case 35672:return j_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return Z_;case 36295:return Q_;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}class ax{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k_(e.type)}}class ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}}class cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function Kh(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){const n=i.name,s=n.length;for(Dc.lastIndex=0;;){const r=Dc.exec(n),a=Dc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kh(e,c===void 0?new ax(o,i,t):new ox(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new cx(o),Kh(e,h)),e=h}}}class lo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);lx(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Zh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ux=37297;let hx=0;function dx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Qh=new de;function fx(i){Ee._getMatrix(Qh,Ee.workingColorSpace,i);const t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function td(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dx(i.getShaderSource(t),a)}else return s}function px(i,t){const e=fx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mx(i,t){let e;switch(t){case p0:e="Linear";break;case m0:e="Reinhard";break;case g0:e="Cineon";break;case v0:e="ACESFilmic";break;case x0:e="AgX";break;case y0:e="Neutral";break;case _0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new L;function gx(){Ee.getLuminanceCoefficients(za);const i=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function _x(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function ed(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(yx,Sx)}const Mx=new Map;function Sx(i,t){let e=fe[t];if(e===void 0){const n=Mx.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}const bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(bx,wx)}function wx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ex(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===af?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===of?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Tx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case ur:t="ENVMAP_TYPE_CUBE";break;case Ro:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ax(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:t="ENVMAP_MODE_REFRACTION";break}return t}function Cx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uf:t="ENVMAP_BLENDING_MULTIPLY";break;case d0:t="ENVMAP_BLENDING_MIX";break;case f0:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Px(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ex(e),c=Tx(e),u=Ax(e),h=Cx(e),d=Rx(e),f=vx(e),g=_x(r),v=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Zi?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=ql(a),a=ed(a,e),a=nd(a,e),o=ql(o),o=ed(o,e),o=nd(o,e),a=id(a),o=id(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+a,x=y+p+o,A=Zh(s,s.VERTEX_SHADER,_),E=Zh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(E).trim();let O=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{const q=td(s,A,"vertex"),W=td(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+q+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||H==="")&&(X=!1);X&&(C.diagnostics={runnable:O,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(A),s.deleteShader(E),R=new lo(s,v),S=xx(s,v)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,ux)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let Ix=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dx(t),e.set(t,n)),n}}class Dx{constructor(t){this.id=Ix++,this.code=t,this.usedTimes=0}}function Nx(i,t,e,n,s,r,a){const o=new gu,l=new Lx,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,U,N){const H=U.fog,O=N.geometry,X=S.isMeshStandardMaterial?U.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),W=q&&q.mapping===Ro?q.image.height:null,pt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=xt!==void 0?xt.length:0;let Dt=0;O.morphAttributes.position!==void 0&&(Dt=1),O.morphAttributes.normal!==void 0&&(Dt=2),O.morphAttributes.color!==void 0&&(Dt=3);let kt,$,et,yt;if(pt){const be=si[pt];kt=be.vertexShader,$=be.fragmentShader}else kt=S.vertexShader,$=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);const mt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),rt=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,bt=!!S.map,K=!!S.matcap,ct=!!q,I=!!S.aoMap,Bt=!!S.lightMap,vt=!!S.bumpMap,Ut=!!S.normalMap,Mt=!!S.displacementMap,Zt=!!S.emissiveMap,It=!!S.metalnessMap,P=!!S.roughnessMap,w=S.anisotropy>0,Y=S.clearcoat>0,it=S.dispersion>0,lt=S.iridescence>0,st=S.sheen>0,zt=S.transmission>0,St=w&&!!S.anisotropyMap,Ft=Y&&!!S.clearcoatMap,me=Y&&!!S.clearcoatNormalMap,_t=Y&&!!S.clearcoatRoughnessMap,Lt=lt&&!!S.iridescenceMap,Qt=lt&&!!S.iridescenceThicknessMap,te=st&&!!S.sheenColorMap,Nt=st&&!!S.sheenRoughnessMap,xe=!!S.specularMap,le=!!S.specularColorMap,Te=!!S.specularIntensityMap,z=zt&&!!S.transmissionMap,At=zt&&!!S.thicknessMap,tt=!!S.gradientMap,at=!!S.alphaMap,Pt=S.alphaTest>0,wt=!!S.alphaHash,ee=!!S.extensions;let Ne=Zi;S.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const Ke={shaderID:pt,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:$,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:rt,instancingColor:rt&&N.instanceColor!==null,instancingMorph:rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:xr,alphaToCoverage:!!S.alphaToCoverage,map:bt,matcap:K,envMap:ct,envMapMode:ct&&q.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Bt,bumpMap:vt,normalMap:Ut,displacementMap:d&&Mt,emissiveMap:Zt,normalMapObjectSpace:Ut&&S.normalMapType===A0,normalMapTangentSpace:Ut&&S.normalMapType===Sf,metalnessMap:It,roughnessMap:P,anisotropy:w,anisotropyMap:St,clearcoat:Y,clearcoatMap:Ft,clearcoatNormalMap:me,clearcoatRoughnessMap:_t,dispersion:it,iridescence:lt,iridescenceMap:Lt,iridescenceThicknessMap:Qt,sheen:st,sheenColorMap:te,sheenRoughnessMap:Nt,specularMap:xe,specularColorMap:le,specularIntensityMap:Te,transmission:zt,transmissionMap:z,thicknessMap:At,gradientMap:tt,opaque:S.transparent===!1&&S.blending===bs&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:Pt,alphaHash:wt,combine:S.combine,mapUv:bt&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:Bt&&v(S.lightMap.channel),bumpMapUv:vt&&v(S.bumpMap.channel),normalMapUv:Ut&&v(S.normalMap.channel),displacementMapUv:Mt&&v(S.displacementMap.channel),emissiveMapUv:Zt&&v(S.emissiveMap.channel),metalnessMapUv:It&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:St&&v(S.anisotropyMap.channel),clearcoatMapUv:Ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:te&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&v(S.sheenRoughnessMap.channel),specularMapUv:xe&&v(S.specularMap.channel),specularColorMapUv:le&&v(S.specularColorMap.channel),specularIntensityMapUv:Te&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:At&&v(S.thicknessMap.channel),alphaMapUv:at&&v(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ut||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(bt||at),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ot,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:bt&&S.map.isVideoTexture===!0&&Ee.getTransfer(S.map.colorSpace)===De,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(S.emissiveMap.colorSpace)===De,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Fe,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ee&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&S.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const M=g[S.type];let C;if(M){const U=si[M];C=vm.clone(U.uniforms)}else C=S.uniforms;return C}function A(S,M){let C;for(let U=0,N=u.length;U<N;U++){const H=u[U];if(H.cacheKey===M){C=H,++C.usedTimes;break}}return C===void 0&&(C=new Px(i,M,S,r),u.push(C)),C}function E(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:R}}function Ux(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ad(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,d,f,g,v,m){const p=a(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,v,m){const p=a(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Fx),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ox(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ad,i.set(n,[a])):s>=r.length?(a=new ad,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ie};break;case"SpotLight":e={position:new L,direction:new L,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function kx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zx=0;function Vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gx(i){const t=new Bx,e=kx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new ve,a=new ve;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,A=0,E=0,b=0;c.sort(Vx);for(let S=0,M=c.length;S<M;S++){const C=c[S],U=C.color,N=C.intensity,H=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*N,h+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],N);b++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,W=e.get(C);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=C.shadow.matrix,y++}n.directional[f]=X,f++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(N),X.distance=H,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;const q=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,q.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=q.matrix,C.castShadow){const W=e.get(C);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=O,x++}v++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(U).multiplyScalar(N),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const q=C.shadow,W=e.get(C);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(N),X.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==x||R.numSpotMaps!==A||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=x,R.numSpotMaps=A,R.numLightProbes=b,n.version=zx++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const _=c[p];if(_.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(_.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function od(i){const t=new Gx(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new od(i),t.set(s,[o])):r>=a.length?(o=new od(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Wx extends is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xx extends is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yx=`uniform sampler2D shadow_pass;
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
}`;function $x(i,t,e){let n=new _u;const s=new ot,r=new ot,a=new Ae,o=new Wx({depthPacking:T0}),l=new Xx,c={},u=e.maxTextureSize,h={[Ii]:An,[An]:Ii,[Fe]:Fe},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:qx,fragmentShader:Yx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let p=this.type;this.render=function(E,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ki),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==Ei&&this.type===Ei,H=p===Ei&&this.type!==Ei;for(let O=0,X=E.length;O<X;O++){const q=E[O],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const pt=W.getFrameExtents();if(s.multiply(pt),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,W.mapSize.y=r.y)),W.map===null||N===!0||H===!0){const ht=this.type!==Ei?{minFilter:Fn,magFilter:Fn}:{};W.map!==null&&W.map.dispose(),W.map=new li(s.x,s.y,ht),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const xt=W.getViewportCount();for(let ht=0;ht<xt;ht++){const Dt=W.getViewport(ht);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),U.viewport(a),W.updateMatrices(q,ht),n=W.getFrustum(),x(b,R,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===Ei&&y(W,R),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function y(E,b){const R=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,R,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,R,f,v,null)}function _(E,b,R,S){let M=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=M.uuid,N=b.uuid;let H=c[U];H===void 0&&(H={},c[U]=H);let O=H[N];O===void 0&&(O=M.clone(),H[N]=O,b.addEventListener("dispose",A)),M=O}if(M.visible=b.visible,M.wireframe=b.wireframe,S===Ei?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=i.properties.get(M);U.light=R}return M}function x(E,b,R,S,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ei)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const N=t.update(E),H=E.material;if(Array.isArray(H)){const O=N.groups;for(let X=0,q=O.length;X<q;X++){const W=O[X],pt=H[W.materialIndex];if(pt&&pt.visible){const xt=_(E,pt,S,M);E.onBeforeShadow(i,E,b,R,N,xt,W),i.renderBufferDirect(R,null,N,xt,E,W),E.onAfterShadow(i,E,b,R,N,xt,W)}}}else if(H.visible){const O=_(E,H,S,M);E.onBeforeShadow(i,E,b,R,N,O,null),i.renderBufferDirect(R,null,N,O,E,null),E.onAfterShadow(i,E,b,R,N,O,null)}}const U=E.children;for(let N=0,H=U.length;N<H;N++)x(U[N],b,R,S,M)}function A(E){E.target.removeEventListener("dispose",A);for(const R in c){const S=c[R],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const jx={[cl]:ll,[ul]:fl,[hl]:pl,[cr]:dl,[ll]:cl,[fl]:ul,[pl]:hl,[dl]:cr};function Jx(i,t){function e(){let z=!1;const At=new Ae;let tt=null;const at=new Ae(0,0,0,0);return{setMask:function(Pt){tt!==Pt&&!z&&(i.colorMask(Pt,Pt,Pt,Pt),tt=Pt)},setLocked:function(Pt){z=Pt},setClear:function(Pt,wt,ee,Ne,Ke){Ke===!0&&(Pt*=Ne,wt*=Ne,ee*=Ne),At.set(Pt,wt,ee,Ne),at.equals(At)===!1&&(i.clearColor(Pt,wt,ee,Ne),at.copy(At))},reset:function(){z=!1,tt=null,at.set(-1,0,0,0)}}}function n(){let z=!1,At=!1,tt=null,at=null,Pt=null;return{setReversed:function(wt){if(At!==wt){const ee=t.get("EXT_clip_control");At?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);const Ne=Pt;Pt=null,this.setClear(Ne)}At=wt},getReversed:function(){return At},setTest:function(wt){wt?mt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(wt){tt!==wt&&!z&&(i.depthMask(wt),tt=wt)},setFunc:function(wt){if(At&&(wt=jx[wt]),at!==wt){switch(wt){case cl:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=wt}},setLocked:function(wt){z=wt},setClear:function(wt){Pt!==wt&&(At&&(wt=1-wt),i.clearDepth(wt),Pt=wt)},reset:function(){z=!1,tt=null,at=null,Pt=null,At=!1}}}function s(){let z=!1,At=null,tt=null,at=null,Pt=null,wt=null,ee=null,Ne=null,Ke=null;return{setTest:function(be){z||(be?mt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(be){At!==be&&!z&&(i.stencilMask(be),At=be)},setFunc:function(be,mn,On){(tt!==be||at!==mn||Pt!==On)&&(i.stencilFunc(be,mn,On),tt=be,at=mn,Pt=On)},setOp:function(be,mn,On){(wt!==be||ee!==mn||Ne!==On)&&(i.stencilOp(be,mn,On),wt=be,ee=mn,Ne=On)},setLocked:function(be){z=be},setClear:function(be){Ke!==be&&(i.clearStencil(be),Ke=be)},reset:function(){z=!1,At=null,tt=null,at=null,Pt=null,wt=null,ee=null,Ne=null,Ke=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,A=null,E=null,b=new ie(0,0,0),R=0,S=!1,M=null,C=null,U=null,N=null,H=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=q>=2);let pt=null,xt={};const ht=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),kt=new Ae().fromArray(ht),$=new Ae().fromArray(Dt);function et(z,At,tt,at){const Pt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(z,wt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<tt;ee++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(At+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return wt}const yt={};yt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(cr),vt(!1),Ut(hh),mt(i.CULL_FACE),I(Ki);function mt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Ot(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function rt(z,At){return h[z]!==At?(i.bindFramebuffer(z,At),h[z]=At,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function gt(z,At){let tt=f,at=!1;if(z){tt=d.get(At),tt===void 0&&(tt=[],d.set(At,tt));const Pt=z.textures;if(tt.length!==Pt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,ee=Pt.length;wt<ee;wt++)tt[wt]=i.COLOR_ATTACHMENT0+wt;tt.length=Pt.length,at=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,at=!0);at&&i.drawBuffers(tt)}function bt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const K={[Ti]:i.FUNC_ADD,[Kp]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};K[Zp]=i.MIN,K[Qp]=i.MAX;const ct={[t0]:i.ZERO,[rl]:i.ONE,[e0]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[r0]:i.DST_COLOR,[i0]:i.DST_ALPHA,[n0]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[a0]:i.ONE_MINUS_DST_COLOR,[s0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[l0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[h0]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,At,tt,at,Pt,wt,ee,Ne,Ke,be){if(z===Ki){v===!0&&(Ot(i.BLEND),v=!1);return}if(v===!1&&(mt(i.BLEND),v=!0),z!==cf){if(z!==m||be!==S){if((p!==Ti||x!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,x=Ti),be)switch(z){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,A=null,E=null,b.set(0,0,0),R=0,m=z,S=be}return}Pt=Pt||At,wt=wt||tt,ee=ee||at,(At!==p||Pt!==x)&&(i.blendEquationSeparate(K[At],K[Pt]),p=At,x=Pt),(tt!==y||at!==_||wt!==A||ee!==E)&&(i.blendFuncSeparate(ct[tt],ct[at],ct[wt],ct[ee]),y=tt,_=at,A=wt,E=ee),(Ne.equals(b)===!1||Ke!==R)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Ke),b.copy(Ne),R=Ke),m=z,S=!1}function Bt(z,At){z.side===Fe?Ot(i.CULL_FACE):mt(i.CULL_FACE);let tt=z.side===An;At&&(tt=!tt),vt(tt),z.blending===bs&&z.transparent===!1?I(Ki):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const at=z.stencilWrite;o.setTest(at),at&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Zt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(z){M!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),M=z)}function Ut(z){z!==jp?(mt(i.CULL_FACE),z!==C&&(z===hh?i.cullFace(i.BACK):z===Jp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),C=z}function Mt(z){z!==U&&(X&&i.lineWidth(z),U=z)}function Zt(z,At,tt){z?(mt(i.POLYGON_OFFSET_FILL),(N!==At||H!==tt)&&(i.polygonOffset(At,tt),N=At,H=tt)):Ot(i.POLYGON_OFFSET_FILL)}function It(z){z?mt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+O-1),pt!==z&&(i.activeTexture(z),pt=z)}function w(z,At,tt){tt===void 0&&(pt===null?tt=i.TEXTURE0+O-1:tt=pt);let at=xt[tt];at===void 0&&(at={type:void 0,texture:void 0},xt[tt]=at),(at.type!==z||at.texture!==At)&&(pt!==tt&&(i.activeTexture(tt),pt=tt),i.bindTexture(z,At||yt[z]),at.type=z,at.texture=At)}function Y(){const z=xt[pt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Qt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(z){kt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),kt.copy(z))}function Nt(z){$.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),$.copy(z))}function xe(z,At){let tt=c.get(At);tt===void 0&&(tt=new WeakMap,c.set(At,tt));let at=tt.get(z);at===void 0&&(at=i.getUniformBlockIndex(At,z.name),tt.set(z,at))}function le(z,At){const at=c.get(At).get(z);l.get(At)!==at&&(i.uniformBlockBinding(At,at,z.__bindingPointIndex),l.set(At,at))}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},pt=null,xt={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,A=null,E=null,b=new ie(0,0,0),R=0,S=!1,M=null,C=null,U=null,N=null,H=null,kt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ot,bindFramebuffer:rt,drawBuffers:gt,useProgram:bt,setBlending:I,setMaterial:Bt,setFlipSided:vt,setCullFace:Ut,setLineWidth:Mt,setPolygonOffset:Zt,setScissorTest:It,activeTexture:P,bindTexture:w,unbindTexture:Y,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:Lt,texImage3D:Qt,updateUBOMapping:xe,uniformBlockBinding:le,texStorage2D:me,texStorage3D:_t,texSubImage2D:st,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:Ft,scissor:te,viewport:Nt,reset:Te}}function cd(i,t,e,n){const s=Kx(n);switch(e){case mf:return i*t;case vf:return i*t;case _f:return i*t*2;case lu:return i*t/s.components*s.byteLength;case uu:return i*t/s.components*s.byteLength;case xf:return i*t*2/s.components*s.byteLength;case hu:return i*t*2/s.components*s.byteLength;case gf:return i*t*3/s.components*s.byteLength;case Hn:return i*t*4/s.components*s.byteLength;case du:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case kl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yf:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kx(i){switch(i){case Qn:case df:return{byteLength:1,components:1};case na:case ff:case _r:return{byteLength:2,components:1};case ou:case cu:return{byteLength:2,components:4};case Es:case au:case ri:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):sa("canvas")}function v(P,w,Y){let it=1;const lt=It(P);if((lt.width>Y||lt.height>Y)&&(it=Y/Math.max(lt.width,lt.height)),it<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){const st=Math.floor(it*lt.width),zt=Math.floor(it*lt.height);h===void 0&&(h=g(st,zt));const St=w?g(st,zt):h;return St.width=st,St.height=zt,St.getContext("2d").drawImage(P,0,0,st,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+st+"x"+zt+")."),St}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,w,Y,it,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st=w;if(w===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),w===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),w===i.RGBA){const zt=lt?Po:Ee.getTransfer(it);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=zt===De?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(P,w){let Y;return P?w===null||w===Es||w===hr?Y=i.DEPTH24_STENCIL8:w===ri?Y=i.DEPTH32F_STENCIL8:w===na&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Es||w===hr?Y=i.DEPTH_COMPONENT24:w===ri?Y=i.DEPTH_COMPONENT32F:w===na&&(Y=i.DEPTH_COMPONENT16),Y}function A(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fn&&P.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&u.delete(w)}function b(P){const w=P.target;w.removeEventListener("dispose",b),M(w)}function R(P){const w=n.get(P);if(w.__webglInit===void 0)return;const Y=P.source,it=d.get(Y);if(it){const lt=it[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&S(P),Object.keys(it).length===0&&d.delete(Y)}n.remove(P)}function S(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const Y=P.source,it=d.get(Y);delete it[w.__cacheKey],a.memory.textures--}function M(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let lt=0;lt<w.__webglFramebuffer[it].length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[it][lt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=P.textures;for(let it=0,lt=Y.length;it<lt;it++){const st=n.get(Y[it]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(Y[it])}n.remove(P)}let C=0;function U(){C=0}function N(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function H(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function O(P,w){const Y=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){const it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Y,P,w);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function X(P,w){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){$(Y,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function q(P,w){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){$(Y,P,w);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function W(P,w){const Y=n.get(P);if(P.version>0&&Y.__version!==P.version){et(Y,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}const pt={[Li]:i.REPEAT,[Ms]:i.CLAMP_TO_EDGE,[vl]:i.MIRRORED_REPEAT},xt={[Fn]:i.NEAREST,[S0]:i.NEAREST_MIPMAP_NEAREST,[ya]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[ac]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},ht={[C0]:i.NEVER,[N0]:i.ALWAYS,[R0]:i.LESS,[bf]:i.LEQUAL,[P0]:i.EQUAL,[D0]:i.GEQUAL,[I0]:i.GREATER,[L0]:i.NOTEQUAL};function Dt(P,w){if(w.type===ri&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===ac||w.magFilter===ya||w.magFilter===Ss||w.minFilter===In||w.minFilter===ac||w.minFilter===ya||w.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,xt[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,xt[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fn||w.minFilter!==ya&&w.minFilter!==Ss||w.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function kt(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const it=w.source;let lt=d.get(it);lt===void 0&&(lt={},d.set(it,lt));const st=H(w);if(st!==P.__cacheKey){lt[st]===void 0&&(lt[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),lt[st].usedTimes++;const zt=lt[P.__cacheKey];zt!==void 0&&(lt[P.__cacheKey].usedTimes--,zt.usedTimes===0&&S(w)),P.__cacheKey=st,P.__webglTexture=lt[st].texture}return Y}function $(P,w,Y){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);const lt=kt(P,w),st=w.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+Y);const zt=n.get(st);if(st.version!==zt.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);const St=Ee.getPrimaries(Ee.workingColorSpace),Ft=w.colorSpace===ji?null:Ee.getPrimaries(w.colorSpace),me=w.colorSpace===ji||St===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let _t=v(w.image,!1,s.maxTextureSize);_t=Zt(w,_t);const Lt=r.convert(w.format,w.colorSpace),Qt=r.convert(w.type);let te=_(w.internalFormat,Lt,Qt,w.colorSpace,w.isVideoTexture);Dt(it,w);let Nt;const xe=w.mipmaps,le=w.isVideoTexture!==!0,Te=zt.__version===void 0||lt===!0,z=st.dataReady,At=A(w,_t);if(w.isDepthTexture)te=x(w.format===dr,w.type),Te&&(le?e.texStorage2D(i.TEXTURE_2D,1,te,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,te,_t.width,_t.height,0,Lt,Qt,null));else if(w.isDataTexture)if(xe.length>0){le&&Te&&e.texStorage2D(i.TEXTURE_2D,At,te,xe[0].width,xe[0].height);for(let tt=0,at=xe.length;tt<at;tt++)Nt=xe[tt],le?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Nt.width,Nt.height,Lt,Qt,Nt.data):e.texImage2D(i.TEXTURE_2D,tt,te,Nt.width,Nt.height,0,Lt,Qt,Nt.data);w.generateMipmaps=!1}else le?(Te&&e.texStorage2D(i.TEXTURE_2D,At,te,_t.width,_t.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Lt,Qt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,te,_t.width,_t.height,0,Lt,Qt,_t.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,te,xe[0].width,xe[0].height,_t.depth);for(let tt=0,at=xe.length;tt<at;tt++)if(Nt=xe[tt],w.format!==Hn)if(Lt!==null)if(le){if(z)if(w.layerUpdates.size>0){const Pt=cd(Nt.width,Nt.height,w.format,w.type);for(const wt of w.layerUpdates){const ee=Nt.data.subarray(wt*Pt/Nt.data.BYTES_PER_ELEMENT,(wt+1)*Pt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,wt,Nt.width,Nt.height,1,Lt,ee)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Nt.width,Nt.height,_t.depth,Lt,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,te,Nt.width,Nt.height,_t.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Nt.width,Nt.height,_t.depth,Lt,Qt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,te,Nt.width,Nt.height,_t.depth,0,Lt,Qt,Nt.data)}else{le&&Te&&e.texStorage2D(i.TEXTURE_2D,At,te,xe[0].width,xe[0].height);for(let tt=0,at=xe.length;tt<at;tt++)Nt=xe[tt],w.format!==Hn?Lt!==null?le?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Nt.width,Nt.height,Lt,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,te,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Nt.width,Nt.height,Lt,Qt,Nt.data):e.texImage2D(i.TEXTURE_2D,tt,te,Nt.width,Nt.height,0,Lt,Qt,Nt.data)}else if(w.isDataArrayTexture)if(le){if(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,te,_t.width,_t.height,_t.depth),z)if(w.layerUpdates.size>0){const tt=cd(_t.width,_t.height,w.format,w.type);for(const at of w.layerUpdates){const Pt=_t.data.subarray(at*tt/_t.data.BYTES_PER_ELEMENT,(at+1)*tt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,_t.width,_t.height,1,Lt,Qt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Lt,Qt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,te,_t.width,_t.height,_t.depth,0,Lt,Qt,_t.data);else if(w.isData3DTexture)le?(Te&&e.texStorage3D(i.TEXTURE_3D,At,te,_t.width,_t.height,_t.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Lt,Qt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,te,_t.width,_t.height,_t.depth,0,Lt,Qt,_t.data);else if(w.isFramebufferTexture){if(Te)if(le)e.texStorage2D(i.TEXTURE_2D,At,te,_t.width,_t.height);else{let tt=_t.width,at=_t.height;for(let Pt=0;Pt<At;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,te,tt,at,0,Lt,Qt,null),tt>>=1,at>>=1}}else if(xe.length>0){if(le&&Te){const tt=It(xe[0]);e.texStorage2D(i.TEXTURE_2D,At,te,tt.width,tt.height)}for(let tt=0,at=xe.length;tt<at;tt++)Nt=xe[tt],le?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Lt,Qt,Nt):e.texImage2D(i.TEXTURE_2D,tt,te,Lt,Qt,Nt);w.generateMipmaps=!1}else if(le){if(Te){const tt=It(_t);e.texStorage2D(i.TEXTURE_2D,At,te,tt.width,tt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Qt,_t)}else e.texImage2D(i.TEXTURE_2D,0,te,Lt,Qt,_t);m(w)&&p(it),zt.__version=st.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function et(P,w,Y){if(w.image.length!==6)return;const it=kt(P,w),lt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);const st=n.get(lt);if(lt.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+Y);const zt=Ee.getPrimaries(Ee.workingColorSpace),St=w.colorSpace===ji?null:Ee.getPrimaries(w.colorSpace),Ft=w.colorSpace===ji||zt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const me=w.isCompressedTexture||w.image[0].isCompressedTexture,_t=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let at=0;at<6;at++)!me&&!_t?Lt[at]=v(w.image[at],!0,s.maxCubemapSize):Lt[at]=_t?w.image[at].image:w.image[at],Lt[at]=Zt(w,Lt[at]);const Qt=Lt[0],te=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),xe=_(w.internalFormat,te,Nt,w.colorSpace),le=w.isVideoTexture!==!0,Te=st.__version===void 0||it===!0,z=lt.dataReady;let At=A(w,Qt);Dt(i.TEXTURE_CUBE_MAP,w);let tt;if(me){le&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,xe,Qt.width,Qt.height);for(let at=0;at<6;at++){tt=Lt[at].mipmaps;for(let Pt=0;Pt<tt.length;Pt++){const wt=tt[Pt];w.format!==Hn?te!==null?le?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,wt.width,wt.height,te,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,xe,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,0,0,wt.width,wt.height,te,Nt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt,xe,wt.width,wt.height,0,te,Nt,wt.data)}}}else{if(tt=w.mipmaps,le&&Te){tt.length>0&&At++;const at=It(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,xe,at.width,at.height)}for(let at=0;at<6;at++)if(_t){le?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Lt[at].width,Lt[at].height,te,Nt,Lt[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,xe,Lt[at].width,Lt[at].height,0,te,Nt,Lt[at].data);for(let Pt=0;Pt<tt.length;Pt++){const ee=tt[Pt].image[at].image;le?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,ee.width,ee.height,te,Nt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,xe,ee.width,ee.height,0,te,Nt,ee.data)}}else{le?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,te,Nt,Lt[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,xe,te,Nt,Lt[at]);for(let Pt=0;Pt<tt.length;Pt++){const wt=tt[Pt];le?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,0,0,te,Nt,wt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Pt+1,xe,te,Nt,wt.image[at])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),st.__version=lt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function yt(P,w,Y,it,lt,st){const zt=r.convert(Y.format,Y.colorSpace),St=r.convert(Y.type),Ft=_(Y.internalFormat,zt,St,Y.colorSpace),me=n.get(w),_t=n.get(Y);if(_t.__renderTarget=w,!me.__hasExternalTextures){const Lt=Math.max(1,w.width>>st),Qt=Math.max(1,w.height>>st);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,Ft,Lt,Qt,w.depth,0,zt,St,null):e.texImage2D(lt,st,Ft,Lt,Qt,0,zt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,lt,_t.__webglTexture,0,vt(w)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,lt,_t.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(P,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const it=w.depthTexture,lt=it&&it.isDepthTexture?it.type:null,st=x(w.stencilBuffer,lt),zt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=vt(w);Ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,st,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,st,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,st,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,P)}else{const it=w.textures;for(let lt=0;lt<it.length;lt++){const st=it[lt],zt=r.convert(st.format,st.colorSpace),St=r.convert(st.type),Ft=_(st.internalFormat,zt,St,st.colorSpace),me=vt(w);Y&&Ut(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ft,w.width,w.height):Ut(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const lt=it.__webglTexture,st=vt(w);if(w.depthTexture.format===rr)Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(w.depthTexture.format===dr)Ut(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function rt(P){const w=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){const lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",lt)};it.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=it}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ot(w.__webglFramebuffer,P)}else if(Y){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),mt(w.__webglDepthbuffer[it],P,!1);else{const lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),mt(w.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(P,w,Y){const it=n.get(P);w!==void 0&&yt(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&rt(P)}function bt(P){const w=P.texture,Y=n.get(P),it=n.get(w);P.addEventListener("dispose",b);const lt=P.textures,st=P.isWebGLCubeRenderTarget===!0,zt=lt.length>1;if(zt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,a.memory.textures++),st){Y.__webglFramebuffer=[];for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[St]=[];for(let Ft=0;Ft<w.mipmaps.length;Ft++)Y.__webglFramebuffer[St][Ft]=i.createFramebuffer()}else Y.__webglFramebuffer[St]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let St=0;St<w.mipmaps.length;St++)Y.__webglFramebuffer[St]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(zt)for(let St=0,Ft=lt.length;St<Ft;St++){const me=n.get(lt[St]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ut(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let St=0;St<lt.length;St++){const Ft=lt[St];Y.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[St]);const me=r.convert(Ft.format,Ft.colorSpace),_t=r.convert(Ft.type),Lt=_(Ft.internalFormat,me,_t,Ft.colorSpace,P.isXRRenderTarget===!0),Qt=vt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Y.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,w);for(let St=0;St<6;St++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)yt(Y.__webglFramebuffer[St][Ft],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft);else yt(Y.__webglFramebuffer[St],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let St=0,Ft=lt.length;St<Ft;St++){const me=lt[St],_t=n.get(me);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),Dt(i.TEXTURE_2D,me),yt(Y.__webglFramebuffer,P,me,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(me)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,it.__webglTexture),Dt(St,w),w.mipmaps&&w.mipmaps.length>0)for(let Ft=0;Ft<w.mipmaps.length;Ft++)yt(Y.__webglFramebuffer[Ft],P,w,i.COLOR_ATTACHMENT0,St,Ft);else yt(Y.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,St,0);m(w)&&p(St),e.unbindTexture()}P.depthBuffer&&rt(P)}function K(P){const w=P.textures;for(let Y=0,it=w.length;Y<it;Y++){const lt=w[Y];if(m(lt)){const st=y(P),zt=n.get(lt).__webglTexture;e.bindTexture(st,zt),p(st),e.unbindTexture()}}}const ct=[],I=[];function Bt(P){if(P.samples>0){if(Ut(P)===!1){const w=P.textures,Y=P.width,it=P.height;let lt=i.COLOR_BUFFER_BIT;const st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(P),St=w.length>1;if(St)for(let Ft=0;Ft<w.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<w.length;Ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const me=n.get(w[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,Y,it,0,0,Y,it,lt,i.NEAREST),l===!0&&(ct.length=0,I.length=0,ct.push(i.COLOR_ATTACHMENT0+Ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push(st),I.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ft=0;Ft<w.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);const me=n.get(w[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function vt(P){return Math.min(s.maxSamples,P.samples)}function Ut(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Mt(P){const w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Zt(P,w){const Y=P.colorSpace,it=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==xr&&Y!==ji&&(Ee.getTransfer(Y)===De?(it!==Hn||lt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function It(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=gt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ut}function Qx(i,t){function e(n,s=ji){let r;const a=Ee.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===ou)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.BYTE;if(n===ff)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===au)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===mf)return i.ALPHA;if(n===gf)return i.RGB;if(n===Hn)return i.RGBA;if(n===vf)return i.LUMINANCE;if(n===_f)return i.LUMINANCE_ALPHA;if(n===rr)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===uu)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===hu)return i.RG_INTEGER;if(n===du)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ll)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===kl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yf||n===Vl||n===Gl||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class ty extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xt extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ey={type:"move"};class Nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ey)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`;class sy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ry extends As{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new sy,m=e.getContextAttributes();let p=null,y=null;const _=[],x=[],A=new ot;let E=null;const b=new wn;b.viewport=new Ae;const R=new wn;R.viewport=new Ae;const S=[b,R],M=new ty;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=_[$];return et===void 0&&(et=new Nc,_[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=_[$];return et===void 0&&(et=new Nc,_[$]=et),et.getGripSpace()},this.getHand=function($){let et=_[$];return et===void 0&&(et=new Nc,_[$]=et),et.getHandSpace()};function N($){const et=x.indexOf($.inputSource);if(et===-1)return;const yt=_[et];yt!==void 0&&(yt.update($.inputSource,$.frame,c||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",O);for(let $=0;$<_.length;$++){const et=x[$];et!==null&&(x[$]=null,_[$].disconnect(et))}C=null,U=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new li(f.framebufferWidth,f.framebufferHeight,{format:Hn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,yt=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?dr:rr,yt=m.stencil?hr:Es);const Ot={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:Hn,type:Qn,depthTexture:new Df(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O($){for(let et=0;et<$.removed.length;et++){const yt=$.removed[et],mt=x.indexOf(yt);mt>=0&&(x[mt]=null,_[mt].disconnect(yt))}for(let et=0;et<$.added.length;et++){const yt=$.added[et];let mt=x.indexOf(yt);if(mt===-1){for(let rt=0;rt<_.length;rt++)if(rt>=x.length){x.push(yt),mt=rt;break}else if(x[rt]===null){x[rt]=yt,mt=rt;break}if(mt===-1)break}const Ot=_[mt];Ot&&Ot.connect(yt)}}const X=new L,q=new L;function W($,et,yt){X.setFromMatrixPosition(et.matrixWorld),q.setFromMatrixPosition(yt.matrixWorld);const mt=X.distanceTo(q),Ot=et.projectionMatrix.elements,rt=yt.projectionMatrix.elements,gt=Ot[14]/(Ot[10]-1),bt=Ot[14]/(Ot[10]+1),K=(Ot[9]+1)/Ot[5],ct=(Ot[9]-1)/Ot[5],I=(Ot[8]-1)/Ot[0],Bt=(rt[8]+1)/rt[0],vt=gt*I,Ut=gt*Bt,Mt=mt/(-I+Bt),Zt=Mt*-I;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Zt),$.translateZ(Mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ot[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const It=gt+Mt,P=bt+Mt,w=vt-Zt,Y=Ut+(mt-Zt),it=K*bt/P*It,lt=ct*bt/P*It;$.projectionMatrix.makePerspective(w,Y,it,lt,It,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function pt($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let et=$.near,yt=$.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),M.near=R.near=b.near=et,M.far=R.far=b.far=yt,(C!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,U=M.far),b.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,M.layers.mask=b.layers.mask|R.layers.mask;const mt=$.parent,Ot=M.cameras;pt(M,mt);for(let rt=0;rt<Ot.length;rt++)pt(Ot[rt],mt);Ot.length===2?W(M,b,R):M.projectionMatrix.copy(b.projectionMatrix),xt($,M,mt)};function xt($,et,yt){yt===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ia*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ht=null;function Dt($,et){if(u=et.getViewerPose(c||a),g=et,u!==null){const yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let mt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let rt=0;rt<yt.length;rt++){const gt=yt[rt];let bt=null;if(f!==null)bt=f.getViewport(gt);else{const ct=h.getViewSubImage(d,gt);bt=ct.viewport,rt===0&&(t.setRenderTargetTextures(y,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(y))}let K=S[rt];K===void 0&&(K=new wn,K.layers.enable(rt),K.viewport=new Ae,S[rt]=K),K.matrix.fromArray(gt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(gt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(bt.x,bt.y,bt.width,bt.height),rt===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(K)}const Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const rt=h.getDepthInformation(yt[0]);rt&&rt.isValid&&rt.texture&&v.init(t,rt,s.renderState)}}for(let yt=0;yt<_.length;yt++){const mt=x[yt],Ot=_[yt];mt!==null&&Ot!==void 0&&Ot.update(mt,et,c||a)}ht&&ht($,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const kt=new Lf;kt.setAnimationLoop(Dt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}}const ps=new ui,ay=new ve;function oy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===An&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===An&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,ps.copy(x),ps.x*=-1,ps.y*=-1,ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(ps)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cy(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(y,A);const E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){const _=h();y.__bindingPointIndex=_;const x=i.createBuffer(),A=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,b=x.length;E<b;E++){const R=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=R.length;S<M;S++){const C=R[S];if(f(C,E,S,A)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let H=0;for(let O=0;O<N.length;O++){const X=N[O],q=v(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+H,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,x,A){const E=y.value,b=_+"_"+x;if(A[b]===void 0)return typeof E=="number"||typeof E=="boolean"?A[b]=E:A[b]=E.clone(),!0;{const R=A[b];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[b]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){const _=y.uniforms;let x=0;const A=16;for(let b=0,R=_.length;b<R;b++){const S=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,C=S.length;M<C;M++){const U=S[M],N=Array.isArray(U.value)?U.value:[U.value];for(let H=0,O=N.length;H<O;H++){const X=N[H],q=v(X),W=x%A,pt=W%q.boundary,xt=W+pt;x+=pt,xt!==0&&A-xt<q.storage&&(x+=A-xt),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=q.storage}}}const E=x%A;return E>0&&(x+=A-E),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class ly{constructor(t={}){const{canvas:e=K0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Zi,this.toneMappingExposure=1;const x=this;let A=!1,E=0,b=0,R=null,S=-1,M=null;const C=new Ae,U=new Ae;let N=null;const H=new ie(0);let O=0,X=e.width,q=e.height,W=1,pt=null,xt=null;const ht=new Ae(0,0,X,q),Dt=new Ae(0,0,X,q);let kt=!1;const $=new _u;let et=!1,yt=!1;const mt=new ve,Ot=new ve,rt=new L,gt=new Ae,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function ct(){return R===null?W:1}let I=n;function Bt(T,V){return e.getContext(T,V)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ru}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),I===null){const V="webgl2";if(I=Bt(V,T),I===null)throw Bt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let vt,Ut,Mt,Zt,It,P,w,Y,it,lt,st,zt,St,Ft,me,_t,Lt,Qt,te,Nt,xe,le,Te,z;function At(){vt=new p_(I),vt.init(),le=new Qx(I,vt),Ut=new c_(I,vt,t,le),Mt=new Jx(I,vt),Ut.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Zt=new v_(I),It=new Ux,P=new Zx(I,vt,Mt,It,Ut,le,Zt),w=new u_(x),Y=new f_(x),it=new wm(I),Te=new a_(I,it),lt=new m_(I,it,Zt,Te),st=new x_(I,lt,it,Zt),te=new __(I,Ut,P),_t=new l_(It),zt=new Nx(x,w,Y,vt,Ut,Te,_t),St=new oy(x,It),Ft=new Ox,me=new Hx(vt),Qt=new r_(x,w,Y,Mt,st,f,l),Lt=new $x(x,st,Ut),z=new cy(I,Zt,Ut,Mt),Nt=new o_(I,vt,Zt),xe=new g_(I,vt,Zt),Zt.programs=zt.programs,x.capabilities=Ut,x.extensions=vt,x.properties=It,x.renderLists=Ft,x.shadowMap=Lt,x.state=Mt,x.info=Zt}At();const tt=new ry(x,I);this.xr=tt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(X,q,!1))},this.getSize=function(T){return T.set(X,q)},this.setSize=function(T,V,J=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,q=V,e.width=Math.floor(T*W),e.height=Math.floor(V*W),J===!0&&(e.style.width=T+"px",e.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(X*W,q*W).floor()},this.setDrawingBufferSize=function(T,V,J){X=T,q=V,W=J,e.width=Math.floor(T*J),e.height=Math.floor(V*J),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,V,J,Z){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,V,J,Z),Mt.viewport(C.copy(ht).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Dt)},this.setScissor=function(T,V,J,Z){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,V,J,Z),Mt.scissor(U.copy(Dt).multiplyScalar(W).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(T){Mt.setScissorTest(kt=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(T=!0,V=!0,J=!0){let Z=0;if(T){let k=!1;if(R!==null){const dt=R.texture.format;k=dt===du||dt===hu||dt===uu}if(k){const dt=R.texture.type,ut=dt===Qn||dt===Es||dt===na||dt===hr||dt===ou||dt===cu,Vt=Qt.getClearColor(),Et=Qt.getClearAlpha(),se=Vt.r,ce=Vt.g,qt=Vt.b;ut?(g[0]=se,g[1]=ce,g[2]=qt,g[3]=Et,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=se,v[1]=ce,v[2]=qt,v[3]=Et,I.clearBufferiv(I.COLOR,0,v))}else Z|=I.COLOR_BUFFER_BIT}V&&(Z|=I.DEPTH_BUFFER_BIT),J&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ft.dispose(),me.dispose(),It.dispose(),w.dispose(),Y.dispose(),st.dispose(),Te.dispose(),z.dispose(),zt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Rs),tt.removeEventListener("sessionend",Tr),ti.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Zt.autoReset,V=Lt.enabled,J=Lt.autoUpdate,Z=Lt.needsUpdate,k=Lt.type;At(),Zt.autoReset=T,Lt.enabled=V,Lt.autoUpdate=J,Lt.needsUpdate=Z,Lt.type=k}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){const V=T.target;V.removeEventListener("dispose",ee),Ne(V)}function Ne(T){Ke(T),It.remove(T)}function Ke(T){const V=It.get(T).programs;V!==void 0&&(V.forEach(function(J){zt.releaseProgram(J)}),T.isShaderMaterial&&zt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,J,Z,k,dt){V===null&&(V=bt);const ut=k.isMesh&&k.matrixWorld.determinant()<0,Vt=Jo(T,V,J,Z,k);Mt.setMaterial(Z,ut);let Et=J.index,se=1;if(Z.wireframe===!0){if(Et=lt.getWireframeAttribute(J),Et===void 0)return;se=2}const ce=J.drawRange,qt=J.attributes.position;let $t=ce.start*se,Jt=(ce.start+ce.count)*se;dt!==null&&($t=Math.max($t,dt.start*se),Jt=Math.min(Jt,(dt.start+dt.count)*se)),Et!==null?($t=Math.max($t,0),Jt=Math.min(Jt,Et.count)):qt!=null&&($t=Math.max($t,0),Jt=Math.min(Jt,qt.count));const Gt=Jt-$t;if(Gt<0||Gt===1/0)return;Te.setup(k,Z,Vt,J,Et);let ne,Ht=Nt;if(Et!==null&&(ne=it.get(Et),Ht=xe,Ht.setIndex(ne)),k.isMesh)Z.wireframe===!0?(Mt.setLineWidth(Z.wireframeLinewidth*ct()),Ht.setMode(I.LINES)):Ht.setMode(I.TRIANGLES);else if(k.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),Mt.setLineWidth(Yt*ct()),k.isLineSegments?Ht.setMode(I.LINES):k.isLineLoop?Ht.setMode(I.LINE_LOOP):Ht.setMode(I.LINE_STRIP)}else k.isPoints?Ht.setMode(I.POINTS):k.isSprite&&Ht.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Yt=k._multiDrawStarts,Xe=k._multiDrawCounts,re=k._multiDrawCount,ye=Et?it.get(Et).bytesPerElement:1,gi=It.get(Z).currentProgram.getUniforms();for(let gn=0;gn<re;gn++)gi.setValue(I,"_gl_DrawID",gn),Ht.render(Yt[gn]/ye,Xe[gn])}else if(k.isInstancedMesh)Ht.renderInstances($t,Gt,k.count);else if(J.isInstancedBufferGeometry){const Yt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xe=Math.min(J.instanceCount,Yt);Ht.renderInstances($t,Gt,Xe)}else Ht.render($t,Gt)};function be(T,V,J){T.transparent===!0&&T.side===Fe&&T.forceSinglePass===!1?(T.side=An,T.needsUpdate=!0,Is(T,V,J),T.side=Ii,T.needsUpdate=!0,Is(T,V,J),T.side=Fe):Is(T,V,J)}this.compile=function(T,V,J=null){J===null&&(J=T),p=me.get(J),p.init(V),_.push(p),J.traverseVisible(function(k){k.isLight&&k.layers.test(V.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==J&&T.traverseVisible(function(k){k.isLight&&k.layers.test(V.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const Z=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const dt=k.material;if(dt)if(Array.isArray(dt))for(let ut=0;ut<dt.length;ut++){const Vt=dt[ut];be(Vt,J,k),Z.add(Vt)}else be(dt,J,k),Z.add(dt)}),_.pop(),p=null,Z},this.compileAsync=function(T,V,J=null){const Z=this.compile(T,V,J);return new Promise(k=>{function dt(){if(Z.forEach(function(ut){It.get(ut).currentProgram.isReady()&&Z.delete(ut)}),Z.size===0){k(T);return}setTimeout(dt,10)}vt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let mn=null;function On(T){mn&&mn(T)}function Rs(){ti.stop()}function Tr(){ti.start()}const ti=new Lf;ti.setAnimationLoop(On),typeof self!="undefined"&&ti.setContext(self),this.setAnimationLoop=function(T){mn=T,tt.setAnimationLoop(T),T===null?ti.stop():ti.start()},tt.addEventListener("sessionstart",Rs),tt.addEventListener("sessionend",Tr),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(V),V=tt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,V,R),p=me.get(T,_.length),p.init(V),_.push(p),Ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),$.setFromProjectionMatrix(Ot),yt=this.localClippingEnabled,et=_t.init(this.clippingPlanes,yt),m=Ft.get(T,y.length),m.init(),y.push(m),tt.enabled===!0&&tt.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&Fi(dt,V,-1/0,x.sortObjects)}Fi(T,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(pt,xt),K=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,K&&Qt.addToRenderList(m,T),this.info.render.frame++,et===!0&&_t.beginShadows();const J=p.state.shadowsArray;Lt.render(J,T,V),et===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,k=m.transmissive;if(p.setupLights(),V.isArrayCamera){const dt=V.cameras;if(k.length>0)for(let ut=0,Vt=dt.length;ut<Vt;ut++){const Et=dt[ut];ma(Z,k,T,Et)}K&&Qt.render(T);for(let ut=0,Vt=dt.length;ut<Vt;ut++){const Et=dt[ut];pa(m,T,Et,Et.viewport)}}else k.length>0&&ma(Z,k,T,V),K&&Qt.render(T),pa(m,T,V);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(x,T,V),Te.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&_t.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Fi(T,V,J,Z){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){Z&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ot);const ut=st.update(T),Vt=T.material;Vt.visible&&m.push(T,ut,Vt,J,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){const ut=st.update(T),Vt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),gt.copy(ut.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(Ot)),Array.isArray(Vt)){const Et=ut.groups;for(let se=0,ce=Et.length;se<ce;se++){const qt=Et[se],$t=Vt[qt.materialIndex];$t&&$t.visible&&m.push(T,ut,$t,J,gt.z,qt)}}else Vt.visible&&m.push(T,ut,Vt,J,gt.z,null)}}const dt=T.children;for(let ut=0,Vt=dt.length;ut<Vt;ut++)Fi(dt[ut],V,J,Z)}function pa(T,V,J,Z){const k=T.opaque,dt=T.transmissive,ut=T.transparent;p.setupLightsView(J),et===!0&&_t.setGlobalState(x.clippingPlanes,J),Z&&Mt.viewport(C.copy(Z)),k.length>0&&mi(k,V,J),dt.length>0&&mi(dt,V,J),ut.length>0&&mi(ut,V,J),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ma(T,V,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new li(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?_r:Qn,minFilter:Ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));const dt=p.state.transmissionRenderTarget[Z.id],ut=Z.viewport||C;dt.setSize(ut.z,ut.w);const Vt=x.getRenderTarget();x.setRenderTarget(dt),x.getClearColor(H),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),K&&Qt.render(J);const Et=x.toneMapping;x.toneMapping=Zi;const se=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),et===!0&&_t.setGlobalState(x.clippingPlanes,Z),mi(T,J,Z),P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let qt=0,$t=V.length;qt<$t;qt++){const Jt=V[qt],Gt=Jt.object,ne=Jt.geometry,Ht=Jt.material,Yt=Jt.group;if(Ht.side===Fe&&Gt.layers.test(Z.layers)){const Xe=Ht.side;Ht.side=An,Ht.needsUpdate=!0,Ps(Gt,J,Z,ne,Ht,Yt),Ht.side=Xe,Ht.needsUpdate=!0,ce=!0}}ce===!0&&(P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt))}x.setRenderTarget(Vt),x.setClearColor(H,O),se!==void 0&&(Z.viewport=se),x.toneMapping=Et}function mi(T,V,J){const Z=V.isScene===!0?V.overrideMaterial:null;for(let k=0,dt=T.length;k<dt;k++){const ut=T[k],Vt=ut.object,Et=ut.geometry,se=Z===null?ut.material:Z,ce=ut.group;Vt.layers.test(J.layers)&&Ps(Vt,V,J,Et,se,ce)}}function Ps(T,V,J,Z,k,dt){T.onBeforeRender(x,V,J,Z,k,dt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(x,V,J,Z,T,dt),k.transparent===!0&&k.side===Fe&&k.forceSinglePass===!1?(k.side=An,k.needsUpdate=!0,x.renderBufferDirect(J,V,Z,k,T,dt),k.side=Ii,k.needsUpdate=!0,x.renderBufferDirect(J,V,Z,k,T,dt),k.side=Fe):x.renderBufferDirect(J,V,Z,k,T,dt),T.onAfterRender(x,V,J,Z,k,dt)}function Is(T,V,J){V.isScene!==!0&&(V=bt);const Z=It.get(T),k=p.state.lights,dt=p.state.shadowsArray,ut=k.state.version,Vt=zt.getParameters(T,k.state,dt,V,J),Et=zt.getProgramCacheKey(Vt);let se=Z.programs;Z.environment=T.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(T.isMeshStandardMaterial?Y:w).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,se===void 0&&(T.addEventListener("dispose",ee),se=new Map,Z.programs=se);let ce=se.get(Et);if(ce!==void 0){if(Z.currentProgram===ce&&Z.lightsStateVersion===ut)return ss(T,Vt),ce}else Vt.uniforms=zt.getUniforms(T),T.onBeforeCompile(Vt,x),ce=zt.acquireProgram(Vt,Et),se.set(Et,ce),Z.uniforms=Vt.uniforms;const qt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qt.clippingPlanes=_t.uniform),ss(T,Vt),Z.needsLights=cn(T),Z.lightsStateVersion=ut,Z.needsLights&&(qt.ambientLightColor.value=k.state.ambient,qt.lightProbe.value=k.state.probe,qt.directionalLights.value=k.state.directional,qt.directionalLightShadows.value=k.state.directionalShadow,qt.spotLights.value=k.state.spot,qt.spotLightShadows.value=k.state.spotShadow,qt.rectAreaLights.value=k.state.rectArea,qt.ltc_1.value=k.state.rectAreaLTC1,qt.ltc_2.value=k.state.rectAreaLTC2,qt.pointLights.value=k.state.point,qt.pointLightShadows.value=k.state.pointShadow,qt.hemisphereLights.value=k.state.hemi,qt.directionalShadowMap.value=k.state.directionalShadowMap,qt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,qt.spotShadowMap.value=k.state.spotShadowMap,qt.spotLightMatrix.value=k.state.spotLightMatrix,qt.spotLightMap.value=k.state.spotLightMap,qt.pointShadowMap.value=k.state.pointShadowMap,qt.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=ce,Z.uniformsList=null,ce}function Ar(T){if(T.uniformsList===null){const V=T.currentProgram.getUniforms();T.uniformsList=lo.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function ss(T,V){const J=It.get(T);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Jo(T,V,J,Z,k){V.isScene!==!0&&(V=bt),P.resetTextureUnits();const dt=V.fog,ut=Z.isMeshStandardMaterial?V.environment:null,Vt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:xr,Et=(Z.isMeshStandardMaterial?Y:w).get(Z.envMap||ut),se=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ce=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qt=!!J.morphAttributes.position,$t=!!J.morphAttributes.normal,Jt=!!J.morphAttributes.color;let Gt=Zi;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Gt=x.toneMapping);const ne=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ht=ne!==void 0?ne.length:0,Yt=It.get(Z),Xe=p.state.lights;if(et===!0&&(yt===!0||T!==M)){const Be=T===M&&Z.id===S;_t.setState(Z,T,Be)}let re=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Xe.state.version||Yt.outputColorSpace!==Vt||k.isBatchedMesh&&Yt.batching===!1||!k.isBatchedMesh&&Yt.batching===!0||k.isBatchedMesh&&Yt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Yt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Yt.instancing===!1||!k.isInstancedMesh&&Yt.instancing===!0||k.isSkinnedMesh&&Yt.skinning===!1||!k.isSkinnedMesh&&Yt.skinning===!0||k.isInstancedMesh&&Yt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Yt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Yt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Yt.instancingMorph===!1&&k.morphTexture!==null||Yt.envMap!==Et||Z.fog===!0&&Yt.fog!==dt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==_t.numPlanes||Yt.numIntersection!==_t.numIntersection)||Yt.vertexAlphas!==se||Yt.vertexTangents!==ce||Yt.morphTargets!==qt||Yt.morphNormals!==$t||Yt.morphColors!==Jt||Yt.toneMapping!==Gt||Yt.morphTargetsCount!==Ht)&&(re=!0):(re=!0,Yt.__version=Z.version);let ye=Yt.currentProgram;re===!0&&(ye=Is(Z,V,k));let gi=!1,gn=!1,Oi=!1;const Ce=ye.getUniforms(),ln=Yt.uniforms;if(Mt.useProgram(ye.program)&&(gi=!0,gn=!0,Oi=!0),Z.id!==S&&(S=Z.id,gn=!0),gi||M!==T){Mt.buffers.depth.getReversed()?(mt.copy(T.projectionMatrix),Q0(mt),tm(mt),Ce.setValue(I,"projectionMatrix",mt)):Ce.setValue(I,"projectionMatrix",T.projectionMatrix),Ce.setValue(I,"viewMatrix",T.matrixWorldInverse);const ei=Ce.map.cameraPosition;ei!==void 0&&ei.setValue(I,rt.setFromMatrixPosition(T.matrixWorld)),Ut.logarithmicDepthBuffer&&Ce.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ce.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,gn=!0,Oi=!0)}if(k.isSkinnedMesh){Ce.setOptional(I,k,"bindMatrix"),Ce.setOptional(I,k,"bindMatrixInverse");const Be=k.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ce.setValue(I,"boneTexture",Be.boneTexture,P))}k.isBatchedMesh&&(Ce.setOptional(I,k,"batchingTexture"),Ce.setValue(I,"batchingTexture",k._matricesTexture,P),Ce.setOptional(I,k,"batchingIdTexture"),Ce.setValue(I,"batchingIdTexture",k._indirectTexture,P),Ce.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&Ce.setValue(I,"batchingColorTexture",k._colorsTexture,P));const vi=J.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&te.update(k,J,ye),(gn||Yt.receiveShadow!==k.receiveShadow)&&(Yt.receiveShadow=k.receiveShadow,Ce.setValue(I,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ln.envMap.value=Et,ln.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),gn&&(Ce.setValue(I,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&rs(ln,Oi),dt&&Z.fog===!0&&St.refreshFogUniforms(ln,dt),St.refreshMaterialUniforms(ln,Z,W,q,p.state.transmissionRenderTarget[T.id]),lo.upload(I,Ar(Yt),ln,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(lo.upload(I,Ar(Yt),ln,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ce.setValue(I,"center",k.center),Ce.setValue(I,"modelViewMatrix",k.modelViewMatrix),Ce.setValue(I,"normalMatrix",k.normalMatrix),Ce.setValue(I,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Be=Z.uniformsGroups;for(let ei=0,Bn=Be.length;ei<Bn;ei++){const Cr=Be[ei];z.update(Cr,ye),z.bind(Cr,ye)}}return ye}function rs(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function cn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,V,J){It.get(T.texture).__webglTexture=V,It.get(T.depthTexture).__webglTexture=J;const Z=It.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=J===void 0,Z.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){const J=It.get(T);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,J=0){R=T,E=V,b=J;let Z=!0,k=null,dt=!1,ut=!1;if(T){const Et=It.get(T);if(Et.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Et.__hasExternalTextures)P.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const qt=T.depthTexture;if(Et.__boundDepthTexture!==qt){if(qt!==null&&It.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const se=T.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(ut=!0);const ce=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ce[V])?k=ce[V][J]:k=ce[V],dt=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?k=It.get(T).__webglMultisampledFramebuffer:Array.isArray(ce)?k=ce[J]:k=ce,C.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else C.copy(ht).multiplyScalar(W).floor(),U.copy(Dt).multiplyScalar(W).floor(),N=kt;if(Mt.bindFramebuffer(I.FRAMEBUFFER,k)&&Z&&Mt.drawBuffers(T,k),Mt.viewport(C),Mt.scissor(U),Mt.setScissorTest(N),dt){const Et=It.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,J)}else if(ut){const Et=It.get(T.texture),se=V||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.__webglTexture,J||0,se)}S=-1},this.readRenderTargetPixels=function(T,V,J,Z,k,dt,ut){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(Vt=Vt[ut]),Vt){Mt.bindFramebuffer(I.FRAMEBUFFER,Vt);try{const Et=T.texture,se=Et.format,ce=Et.type;if(!Ut.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Z&&J>=0&&J<=T.height-k&&I.readPixels(V,J,Z,k,le.convert(se),le.convert(ce),dt)}finally{const Et=R!==null?It.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(T,V,J,Z,k,dt,ut){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(Vt=Vt[ut]),Vt){const Et=T.texture,se=Et.format,ce=Et.type;if(!Ut.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-Z&&J>=0&&J<=T.height-k){Mt.bindFramebuffer(I.FRAMEBUFFER,Vt);const qt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.bufferData(I.PIXEL_PACK_BUFFER,dt.byteLength,I.STREAM_READ),I.readPixels(V,J,Z,k,le.convert(se),le.convert(ce),0);const $t=R!==null?It.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,$t);const Jt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Z0(I,Jt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,dt),I.deleteBuffer(qt),I.deleteSync(Jt),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,J=0){T.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-J),k=Math.floor(T.image.width*Z),dt=Math.floor(T.image.height*Z),ut=V!==null?V.x:0,Vt=V!==null?V.y:0;P.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,ut,Vt,k,dt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,V,J=null,Z=null,k=0){T.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],V=arguments[2],k=arguments[3]||0,J=null);let dt,ut,Vt,Et,se,ce,qt,$t,Jt;const Gt=T.isCompressedTexture?T.mipmaps[k]:T.image;J!==null?(dt=J.max.x-J.min.x,ut=J.max.y-J.min.y,Vt=J.isBox3?J.max.z-J.min.z:1,Et=J.min.x,se=J.min.y,ce=J.isBox3?J.min.z:0):(dt=Gt.width,ut=Gt.height,Vt=Gt.depth||1,Et=0,se=0,ce=0),Z!==null?(qt=Z.x,$t=Z.y,Jt=Z.z):(qt=0,$t=0,Jt=0);const ne=le.convert(V.format),Ht=le.convert(V.type);let Yt;V.isData3DTexture?(P.setTexture3D(V,0),Yt=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),Yt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),Yt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);const Xe=I.getParameter(I.UNPACK_ROW_LENGTH),re=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ye=I.getParameter(I.UNPACK_SKIP_PIXELS),gi=I.getParameter(I.UNPACK_SKIP_ROWS),gn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Gt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Gt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Et),I.pixelStorei(I.UNPACK_SKIP_ROWS,se),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ce);const Oi=T.isDataArrayTexture||T.isData3DTexture,Ce=V.isDataArrayTexture||V.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ln=It.get(T),vi=It.get(V),Be=It.get(ln.__renderTarget),ei=It.get(vi.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Be.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Bn=0;Bn<Vt;Bn++)Oi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.get(T).__webglTexture,k,ce+Bn),T.isDepthTexture?(Ce&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,It.get(V).__webglTexture,k,Jt+Bn),I.blitFramebuffer(Et,se,dt,ut,qt,$t,dt,ut,I.DEPTH_BUFFER_BIT,I.NEAREST)):Ce?I.copyTexSubImage3D(Yt,k,qt,$t,Jt+Bn,Et,se,dt,ut):I.copyTexSubImage2D(Yt,k,qt,$t,Jt+Bn,Et,se,dt,ut);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ce?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Yt,k,qt,$t,Jt,dt,ut,Vt,ne,Ht,Gt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Yt,k,qt,$t,Jt,dt,ut,Vt,ne,Gt.data):I.texSubImage3D(Yt,k,qt,$t,Jt,dt,ut,Vt,ne,Ht,Gt):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,qt,$t,dt,ut,ne,Ht,Gt.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,qt,$t,Gt.width,Gt.height,ne,Gt.data):I.texSubImage2D(I.TEXTURE_2D,k,qt,$t,dt,ut,ne,Ht,Gt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,re),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ye),I.pixelStorei(I.UNPACK_SKIP_ROWS,gi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,gn),k===0&&V.generateMipmaps&&I.generateMipmap(Yt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(T,V,J=null,Z=null,k=0){return T.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],V=arguments[3],k=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,V,J,Z,k)},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){E=0,b=0,R=null,Mt.reset(),Te.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}class Zr extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class uy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new L;class yo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class uo extends is{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let $s;const Or=new L,js=new L,Js=new L,Ks=new ot,Br=new ot,Bf=new ve,Va=new L,kr=new L,Ga=new L,ld=new ot,Uc=new ot,ud=new ot;class Fc extends Ye{constructor(t=new uo){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uy(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new yo(n,3,0,!1)),$s.setAttribute("uv",new yo(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Bf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Js.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ha(Va.set(-.5,-.5,0),Js,a,js,s,r),Ha(kr.set(.5,-.5,0),Js,a,js,s,r),Ha(Ga.set(.5,.5,0),Js,a,js,s,r),ld.set(0,0),Uc.set(1,0),ud.set(1,1);let o=t.ray.intersectTriangle(Va,kr,Ga,!1,Or);if(o===null&&(Ha(kr.set(-.5,.5,0),Js,a,js,s,r),Uc.set(0,1),o=t.ray.intersectTriangle(Va,Ga,kr,!1,Or),o===null))return;const l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:Gn.getInterpolation(Or,Va,kr,Ga,ld,Uc,ud,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ha(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Ks.x-s*Ks.y,Br.y=s*Ks.x+r*Ks.y):Br.copy(Ks),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(Bf)}const hd=new L,dd=new Ae,fd=new Ae,hy=new L,pd=new ve,Wa=new L,Oc=new yr,md=new ve,Bc=new Io;class gd extends nt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new es),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yr),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oc.copy(this.boundingSphere),Oc.applyMatrix4(s),t.ray.intersectsSphere(Oc)!==!1&&(md.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(md),!(this.boundingBox!==null&&Bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===M0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;dd.fromBufferAttribute(s.attributes.skinIndex,t),fd.fromBufferAttribute(s.attributes.skinWeight,t),hd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=fd.getComponent(r);if(a!==0){const o=dd.getComponent(r);pd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(hy.copy(hd).applyMatrix4(pd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class kf extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zf extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fn,u=Fn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const vd=new ve,dy=new ve;class yu{constructor(t=[],e=[]){this.uuid=Wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:dy;vd.multiplyMatrices(o,e[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new yu(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new zf(e,t,t,Hn,ri);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new kf),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class No extends is{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _d=new ve,Yl=new Io,Xa=new yr,qa=new L;class Uo extends Ye{constructor(t=new Oe,e=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,t.ray.intersectsSphere(Xa)===!1)return;_d.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(_d);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);qa.fromBufferAttribute(h,m),xd(qa,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++)qa.fromBufferAttribute(h,g),xd(qa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xd(i,t,e,n,s,r,a){const o=Yl.distanceSqToPoint(i);if(o<e){const l=new L;Yl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class yn extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class di{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],a=[],o=new L,l=new ve;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(rn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(rn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mu extends di{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fy extends Mu{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Su(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ya=new L,kc=new Su,zc=new Su,Vc=new Su;class Fo extends di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ya.subVectors(s[0],s[1]).add(s[0]),c=Ya);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),kc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),zc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),Vc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),zc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Vc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(kc.calc(l),zc.calc(l),Vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function yd(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function py(i,t){const e=1-i;return e*e*t}function my(i,t){return 2*(1-i)*i*t}function gy(i,t){return i*i*t}function Qr(i,t,e,n){return py(i,t)+my(i,e)+gy(i,n)}function vy(i,t){const e=1-i;return e*e*e*t}function _y(i,t){const e=1-i;return 3*e*e*i*t}function xy(i,t){return 3*(1-i)*i*i*t}function yy(i,t){return i*i*i*t}function ta(i,t,e,n,s){return vy(i,t)+_y(i,e)+xy(i,n)+yy(i,s)}class Vf extends di{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class My extends di{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Gf extends di{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sy extends di{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends di{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wf extends di{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(yd(o,l.x,c.x,u.x,h.x),yd(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Mo=Object.freeze({__proto__:null,ArcCurve:fy,CatmullRomCurve3:Fo,CubicBezierCurve:Vf,CubicBezierCurve3:My,EllipseCurve:Mu,LineCurve:Gf,LineCurve3:Sy,QuadraticBezierCurve:Hf,QuadraticBezierCurve3:Wf,SplineCurve:bu});class by extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Mo[s.type]().fromJSON(s))}return this}}class $l extends by{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Gf(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hf(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Vf(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Mu(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ni extends Oe{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=rn(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,h=new L,d=new ot,f=new L,g=new L,v=new L;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*u*s,x=Math.sin(_),A=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*x,h.y=t[E].y,h.z=t[E].x*A,a.push(h.x,h.y,h.z),d.x=y/e,d.y=E/(t.length-1),o.push(d.x,d.y);const b=l[3*E+0]*x,R=l[3*E+1],S=l[3*E+0]*A;c.push(b,R,S)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,A=x,E=x+t.length,b=x+t.length+1,R=x+1;r.push(A,E,R),r.push(b,R,E)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.points,t.segments,t.phiStart,t.phiLength)}}class Ri extends Ni{constructor(t=1,e=1,n=4,s=8){const r=new $l;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ri(t.radius,t.length,t.capSegments,t.radialSegments)}}class Mn extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,u=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class we extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function y(){const x=new L,A=new L;let E=0;const b=(e-t)/n;for(let R=0;R<=r;R++){const S=[],M=R/r,C=M*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,H=N*l+o,O=Math.sin(H),X=Math.cos(H);A.x=C*O,A.y=-M*n+m,A.z=C*X,h.push(A.x,A.y,A.z),x.set(O,b,X).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-M),S.push(g++)}v.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const M=v[S][R],C=v[S+1][R],U=v[S+1][R+1],N=v[S][R+1];(t>0||S!==0)&&(u.push(M,C,N),E+=3),(e>0||S!==r-1)&&(u.push(C,U,N),E+=3)}c.addGroup(p,E,0),p+=E}function _(x){const A=g,E=new ot,b=new L;let R=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const H=U/s*l+o,O=Math.cos(H),X=Math.sin(H);b.x=S*X,b.y=m*M,b.z=S*O,h.push(b.x,b.y,b.z),d.push(0,M,0),E.x=O*.5+.5,E.y=X*.5*M+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){const N=A+U,H=C+U;x===!0?u.push(H,H+1,N):u.push(H+1,H,N),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends we{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oo extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new L,x=new L,A=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],x),f(e[E+2],A),l(_,x,A,y)}function l(y,_,x,A){const E=A+1,b=[];for(let R=0;R<=E;R++){b[R]=[];const S=y.clone().lerp(x,R/E),M=_.clone().lerp(x,R/E),C=E-R;for(let U=0;U<=C;U++)U===0&&R===E?b[R][U]=S:b[R][U]=S.clone().lerp(M,U/C)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){const M=Math.floor(S/2);S%2===0?(d(b[R][M+1]),d(b[R+1][M]),d(b[R][M])):(d(b[R][M+1]),d(b[R+1][M+1]),d(b[R+1][M]))}}function c(y){const _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=m(y)/2/Math.PI+.5,A=p(y)/Math.PI+.5;a.push(x,1-A)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){const _=a[y+0],x=a[y+2],A=a[y+4],E=Math.max(_,x,A),b=Math.min(_,x,A);E>.9&&b<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new L,_=new L,x=new L,A=new L,E=new ot,b=new ot,R=new ot;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(a[M+0],a[M+1]),b.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),A.copy(y).add(_).add(x).divideScalar(3);const C=m(A);v(E,M+0,y,C),v(b,M+2,_,C),v(R,M+4,x,C)}}function v(y,_,x,A){A<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.vertices,t.indices,t.radius,t.details)}}class wu extends Oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wu(t.radius,t.detail)}}class ns extends $l{constructor(t){super(t),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new $l().fromJSON(s))}return this}}const wy={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Xf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,f;if(n&&(r=Ry(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return ra(r,a,e,o,l,f,0),a}};function Xf(i,t,e,n,s){let r,a;if(s===zy(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Md(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Md(r,i[r],i[r+1],a);return a&&Bo(a,a.next)&&(oa(a),a=a.next),a}function Ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bo(e,e.next)||We(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ra(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ny(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ty(i,n,s,r):Ey(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),oa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ay(Ts(i),t,e),ra(i,t,e,n,s,r,2)):a===2&&Cy(i,t,e,n,s,r):ra(Ts(i),t,e,n,s,r,1);break}}}function Ey(i){const t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&nr(s,o,r,l,a,c,g.x,g.y)&&We(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ty(i,t,e,n){const s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=jl(f,g,t,e,n),y=jl(v,m,t,e,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&nr(o,u,l,h,c,d,_.x,_.y)&&We(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&nr(o,u,l,h,c,d,x.x,x.y)&&We(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&nr(o,u,l,h,c,d,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&nr(o,u,l,h,c,d,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ay(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Bo(s,r)&&qf(s,n,n.next,r)&&aa(s,r)&&aa(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),oa(n),oa(n.next),n=i=r),n=n.next}while(n!==i);return Ts(n)}function Cy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Oy(a,o)){let l=Yf(a,o);a=Ts(a,a.next),l=Ts(l,l.next),ra(a,t,e,n,s,r,0),ra(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ry(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Xf(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Fy(c));for(s.sort(Py),r=0;r<s.length;r++)e=Iy(s[r],e);return e}function Py(i,t){return i.x-t.x}function Iy(i,t){const e=Ly(i,t);if(!e)return t;const n=Yf(e,i);return Ts(n,n.next),Ts(e,e.next)}function Ly(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&nr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(r-e.x),aa(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Dy(s,e)))&&(s=e,u=h)),e=e.next;while(e!==o);return s}function Dy(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Ny(i,t,e,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uy(s)}function Uy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Oy(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!By(i,t)&&(aa(i,t)&&aa(t,i)&&ky(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Bo(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bo(i,t){return i.x===t.x&&i.y===t.y}function qf(i,t,e,n){const s=ja(We(i,t,e)),r=ja(We(i,t,n)),a=ja(We(e,n,i)),o=ja(We(e,n,t));return!!(s!==r&&a!==o||s===0&&$a(i,e,t)||r===0&&$a(i,n,t)||a===0&&$a(e,i,n)||o===0&&$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ja(i){return i>0?1:i<0?-1:0}function By(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function aa(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function ky(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yf(i,t){const e=new Jl(i.i,i.x,i.y),n=new Jl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Md(i,t,e,n){const s=new Jl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zy(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Qi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Sd(t),bd(n,t);let a=t.length;e.forEach(Sd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bd(n,e[l]);const o=wy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Sd(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ko extends Oe{constructor(t=new ns([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Vy;let _,x=!1,A,E,b,R;p&&(_=p.getSpacedPoints(u),x=!0,d=!1,A=p.computeFrenetFrames(u,!1),E=new L,b=new L,R=new L),d||(m=0,f=0,g=0,v=0);const S=o.extractPoints(c);let M=S.shape;const C=S.holes;if(!Qi.isClockWise(M)){M=M.reverse();for(let K=0,ct=C.length;K<ct;K++){const I=C[K];Qi.isClockWise(I)&&(C[K]=I.reverse())}}const N=Qi.triangulateShape(M,C),H=M;for(let K=0,ct=C.length;K<ct;K++){const I=C[K];M=M.concat(I)}function O(K,ct,I){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ct,I)}const X=M.length,q=N.length;function W(K,ct,I){let Bt,vt,Ut;const Mt=K.x-ct.x,Zt=K.y-ct.y,It=I.x-K.x,P=I.y-K.y,w=Mt*Mt+Zt*Zt,Y=Mt*P-Zt*It;if(Math.abs(Y)>Number.EPSILON){const it=Math.sqrt(w),lt=Math.sqrt(It*It+P*P),st=ct.x-Zt/it,zt=ct.y+Mt/it,St=I.x-P/lt,Ft=I.y+It/lt,me=((St-st)*P-(Ft-zt)*It)/(Mt*P-Zt*It);Bt=st+Mt*me-K.x,vt=zt+Zt*me-K.y;const _t=Bt*Bt+vt*vt;if(_t<=2)return new ot(Bt,vt);Ut=Math.sqrt(_t/2)}else{let it=!1;Mt>Number.EPSILON?It>Number.EPSILON&&(it=!0):Mt<-Number.EPSILON?It<-Number.EPSILON&&(it=!0):Math.sign(Zt)===Math.sign(P)&&(it=!0),it?(Bt=-Zt,vt=Mt,Ut=Math.sqrt(w)):(Bt=Mt,vt=Zt,Ut=Math.sqrt(w/2))}return new ot(Bt/Ut,vt/Ut)}const pt=[];for(let K=0,ct=H.length,I=ct-1,Bt=K+1;K<ct;K++,I++,Bt++)I===ct&&(I=0),Bt===ct&&(Bt=0),pt[K]=W(H[K],H[I],H[Bt]);const xt=[];let ht,Dt=pt.concat();for(let K=0,ct=C.length;K<ct;K++){const I=C[K];ht=[];for(let Bt=0,vt=I.length,Ut=vt-1,Mt=Bt+1;Bt<vt;Bt++,Ut++,Mt++)Ut===vt&&(Ut=0),Mt===vt&&(Mt=0),ht[Bt]=W(I[Bt],I[Ut],I[Mt]);xt.push(ht),Dt=Dt.concat(ht)}for(let K=0;K<m;K++){const ct=K/m,I=f*Math.cos(ct*Math.PI/2),Bt=g*Math.sin(ct*Math.PI/2)+v;for(let vt=0,Ut=H.length;vt<Ut;vt++){const Mt=O(H[vt],pt[vt],Bt);mt(Mt.x,Mt.y,-I)}for(let vt=0,Ut=C.length;vt<Ut;vt++){const Mt=C[vt];ht=xt[vt];for(let Zt=0,It=Mt.length;Zt<It;Zt++){const P=O(Mt[Zt],ht[Zt],Bt);mt(P.x,P.y,-I)}}}const kt=g+v;for(let K=0;K<X;K++){const ct=d?O(M[K],Dt[K],kt):M[K];x?(b.copy(A.normals[0]).multiplyScalar(ct.x),E.copy(A.binormals[0]).multiplyScalar(ct.y),R.copy(_[0]).add(b).add(E),mt(R.x,R.y,R.z)):mt(ct.x,ct.y,0)}for(let K=1;K<=u;K++)for(let ct=0;ct<X;ct++){const I=d?O(M[ct],Dt[ct],kt):M[ct];x?(b.copy(A.normals[K]).multiplyScalar(I.x),E.copy(A.binormals[K]).multiplyScalar(I.y),R.copy(_[K]).add(b).add(E),mt(R.x,R.y,R.z)):mt(I.x,I.y,h/u*K)}for(let K=m-1;K>=0;K--){const ct=K/m,I=f*Math.cos(ct*Math.PI/2),Bt=g*Math.sin(ct*Math.PI/2)+v;for(let vt=0,Ut=H.length;vt<Ut;vt++){const Mt=O(H[vt],pt[vt],Bt);mt(Mt.x,Mt.y,h+I)}for(let vt=0,Ut=C.length;vt<Ut;vt++){const Mt=C[vt];ht=xt[vt];for(let Zt=0,It=Mt.length;Zt<It;Zt++){const P=O(Mt[Zt],ht[Zt],Bt);x?mt(P.x,P.y+_[u-1].y,_[u-1].x+I):mt(P.x,P.y,h+I)}}}$(),et();function $(){const K=s.length/3;if(d){let ct=0,I=X*ct;for(let Bt=0;Bt<q;Bt++){const vt=N[Bt];Ot(vt[2]+I,vt[1]+I,vt[0]+I)}ct=u+m*2,I=X*ct;for(let Bt=0;Bt<q;Bt++){const vt=N[Bt];Ot(vt[0]+I,vt[1]+I,vt[2]+I)}}else{for(let ct=0;ct<q;ct++){const I=N[ct];Ot(I[2],I[1],I[0])}for(let ct=0;ct<q;ct++){const I=N[ct];Ot(I[0]+X*u,I[1]+X*u,I[2]+X*u)}}n.addGroup(K,s.length/3-K,0)}function et(){const K=s.length/3;let ct=0;yt(H,ct),ct+=H.length;for(let I=0,Bt=C.length;I<Bt;I++){const vt=C[I];yt(vt,ct),ct+=vt.length}n.addGroup(K,s.length/3-K,1)}function yt(K,ct){let I=K.length;for(;--I>=0;){const Bt=I;let vt=I-1;vt<0&&(vt=K.length-1);for(let Ut=0,Mt=u+m*2;Ut<Mt;Ut++){const Zt=X*Ut,It=X*(Ut+1),P=ct+Bt+Zt,w=ct+vt+Zt,Y=ct+vt+It,it=ct+Bt+It;rt(P,w,Y,it)}}}function mt(K,ct,I){l.push(K),l.push(ct),l.push(I)}function Ot(K,ct,I){gt(K),gt(ct),gt(I);const Bt=s.length/3,vt=y.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);bt(vt[0]),bt(vt[1]),bt(vt[2])}function rt(K,ct,I,Bt){gt(K),gt(ct),gt(Bt),gt(ct),gt(I),gt(Bt);const vt=s.length/3,Ut=y.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);bt(Ut[0]),bt(Ut[1]),bt(Ut[3]),bt(Ut[1]),bt(Ut[2]),bt(Ut[3])}function gt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function bt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gy(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mo[s.type]().fromJSON(s)),new ko(n,t.options)}}const Vy={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-h),new ot(d,1-g),new ot(v,1-p)]:[new ot(o,1-l),new ot(u,1-h),new ot(f,1-g),new ot(m,1-p)]}};function Gy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Sr extends Oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sr(t.radius,t.detail)}}class zo extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new L,g=new ot;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const y=p+m,_=y,x=y+n+1,A=y+n+2,E=y+1;o.push(_,x,E),o.push(x,A,E)}}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pr extends Oe{constructor(t=new ns([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(a,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;Qi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const y=g[m];Qi.isClockWise(y)===!0&&(g[m]=y.reverse())}const v=Qi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){const y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){const y=v[m],_=y[0]+h,x=y[1]+h,A=y[2]+h;n.push(_,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Hy(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new pr(n,t.curveSegments)}}function Hy(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Me extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const E=A/e;h.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),h.y=t*Math.cos(a+_*o),h.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(E+x,1-_),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=u[p][y+1],x=u[p][y],A=u[p+1][y],E=u[p+1][y+1];(p!==0||a>0)&&f.push(_,x,E),(p!==n-1||l<Math.PI)&&f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pn extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(v,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ha extends Oe{constructor(t=new Wf(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new ot;let u=new L;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),p()}function m(_){u=t.getPointAt(_/e,u);const x=a.normals[_],A=a.binormals[_];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,R=Math.sin(b),S=-Math.cos(b);l.x=S*x.x+R*A.x,l.y=S*x.y+R*A.y,l.z=S*x.z+R*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let x=1;x<=s;x++){const A=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),b=(s+1)*_+x,R=(s+1)*(_-1)+x;g.push(A,E,R),g.push(E,b,R)}}function y(){for(let _=0;_<=e;_++)for(let x=0;x<=s;x++)c.x=_/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ha(new Mo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Wy extends is{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ie(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Eu extends is{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sf,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}function Ja(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qy(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function wd(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function $f(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}class Vo{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yy extends Vo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qs,endingEnd:Qs}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tr:r=t,o=2*e-n;break;case _o:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tr:a=t,l=2*n-e;break;case _o:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}const c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+y*a[c+A]+_*a[l+A]+x*a[h+A];return r}}class jf extends Vo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class $y extends Vo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class fi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ja(e,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ja(t.times,Array),values:Ja(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $y(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yy(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Xy(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=e[h+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Wl;class br extends fi{constructor(t,e,n){super(t,e,n)}}br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=vo;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class Jf extends fi{}Jf.prototype.ValueTypeName="color";class So extends fi{}So.prototype.ValueTypeName="number";class jy extends Vo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e);let c=t*o;for(let u=c+o;c!==u;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class da extends fi{InterpolantFactoryMethodLinear(t){return new jy(this.times,this.values,this.getValueSize(),t)}}da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;class wr extends fi{constructor(t,e,n){super(t,e,n)}}wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=vo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;class ca extends fi{}ca.prototype.ValueTypeName="vector";class Kl{constructor(t="",e=-1,n=[],s=fu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Wn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(Ky(n[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=qy(l);l=wd(l,1,u),c=wd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new So(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const m=[],p=[];$f(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){const _=d[g];m.push(_.time),p.push(_.morphTarget===v?1:0)}s.push(new So(".morphTargetInfluence["+v+"]",m,p))}l=f.length*a}else{const f=".bones["+e[h].name+"]";n(ca,f+".position",d,"pos",s),n(da,f+".quaternion",d,"rot",s),n(ca,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Jy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return So;case"vector":case"vector2":case"vector3":case"vector4":return ca;case"color":return Jf;case"quaternion":return da;case"bool":case"boolean":return br;case"string":return wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ky(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Jy(i.type);if(i.times===void 0){const e=[],n=[];$f(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Ed={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Zy{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Qy=new Zy;class Tu{constructor(t){this.manager=t!==void 0?t:Qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Tu.DEFAULT_MATERIAL_NAME="__DEFAULT";class t1 extends Tu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ed.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=sa("img");function l(){u(),Ed.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class e1 extends Tu{constructor(t){super(t)}load(t,e,n,s){const r=new dn,a=new t1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Au extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class n1 extends Au{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Gc=new ve,Td=new L,Ad=new L;class Kf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _u,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ad),e.updateMatrixWorld(),Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Cd=new ve,zr=new L,Hc=new L;class i1 extends Kf{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zr.setFromMatrixPosition(t.matrixWorld),n.position.copy(zr),Hc.copy(n.position),Hc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hc),n.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd)}}class s1 extends Au{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new i1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class r1 extends Kf{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rd extends Au{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new r1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class a1{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){oi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const a=this._workIndex*r;oi.multiplyQuaternionsFlat(t,a,t,e,t,n),oi.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*s}}}const Cu="\\[\\]\\.:\\/",o1=new RegExp("["+Cu+"]","g"),Ru="[^"+Cu+"]",c1="[^"+Cu.replace("\\.","")+"]",l1=/((?:WC+[\/:])*)/.source.replace("WC",Ru),u1=/(WCOD+)?/.source.replace("WCOD",c1),h1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),d1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),f1=new RegExp("^"+l1+u1+h1+d1+"$"),p1=["material","materials","bones","map"];class m1{constructor(t,e,n){const s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Pe{constructor(t,e,n){this.path=e,this.parsedPath=n||Pe.parseTrackName(e),this.node=Pe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Pe.Composite(t,e,n):new Pe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(t){const e=f1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Pe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[s];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Pe.Composite=m1;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class g1{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Qs,endingEnd:Qs};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=b0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case pu:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case fu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const a=n===w0;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===Mf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){const o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=tr,s.endingEnd=tr):(t?s.endingStart=this.zeroSlopeAtStart?tr:Qs:s.endingStart=_o,e?s.endingEnd=this.zeroSlopeAtEnd?tr:Qs:s.endingEnd=_o)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}}const v1=new Float32Array(1);class _1 extends As{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=e&&e._propertyBindings[h].binding.parsedPath;g=new a1(Pe.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;const h=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[e];a===void 0&&(a={},s[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new jf(new Float32Array(2),new Float32Array(2),1,v1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let a=typeof t=="string"?Kl.findByName(s,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=fu),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new g1(this,a,e,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?Kl.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Pd=new ve;class Id{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,n=[]){return Zl(t,this,n,e),n.sort(Ld),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zl(t[s],this,n,e);return n.sort(Ld),n}}function Ld(i,t){return i.distance-t.distance}function Zl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Zl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ru}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ru);const fa=`
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
`;let ms=null;function x1(){return ms||(ms=new zf(new Uint8Array([120,160,205,238,255]),5,1,lu),ms.minFilter=ms.magFilter=In,ms.needsUpdate=!0,ms)}function jt(i,{map:t=null,grain:e=6,grainAmt:n=.12,tint:s="#9a86c4",rim:r=0,form:a=0,side:o=Ii,transparent:l=!1,opacity:c=1}={}){const u=new Eu({color:i,map:t,gradientMap:x1(),side:o,transparent:l,opacity:c});return u.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTint:{value:new ie(s)},uGrain:{value:e},uGrainAmt:{value:n},uRim:{value:r},uRimCol:{value:new ie("#ffb98a")},uForm:{value:a}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec3 uTint; uniform float uGrain; uniform float uGrainAmt; uniform float uRim; uniform vec3 uRimCol; uniform float uForm;
${fa}`).replace("#include <dithering_fragment>",`
#include <dithering_fragment>
{
  vec3 col = gl_FragColor.rgb;
  float shade = dot(col, vec3(0.333)) / max(dot(diffuseColor.rgb, vec3(0.333)), 0.01);
  float t = smoothstep(0.95, 0.45, shade);
  col = mix(col, col * mix(vec3(1.0), uTint * 1.6, 0.6), t);          // 그림자는 라벤더로
  col *= 1.0 - uGrainAmt * 0.5 + uGrainAmt * fbm(vWP * uGrain);       // 물감 얼룩
  col *= 0.97 + 0.05 * vnoise(vWP * uGrain * 9.0);                    // 종이결
  vec3 vn = normalize(normal);
  float rim = 1.0 - abs(dot(vn, normalize(vViewPosition)));
  col *= 1.0 - 0.14 * smoothstep(0.55, 1.0, rim);                       // 가장자리 물감 고임
  col *= 1.0 + uForm * (0.12 * vn.y - 0.12 * smoothstep(0.4, 0.95, rim)); // 둥근 덩어리감
  col += uRimCol * uRim * smoothstep(0.62, 1.0, rim) * (0.6 + 0.4 * vn.y); // 노을 역광 테두리
  gl_FragColor.rgb = col;
}`)},u}const Wc=new Map;function Zf(i="#7a5646",t=.008,e=12){const n=`${i}|${t}|${e}`;if(Wc.has(n))return Wc.get(n);const s=new Ue({color:i,side:An});return s.onBeforeCompile=r=>{r.uniforms.uThick={value:t},r.uniforms.uFreq={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick; uniform float uFreq;
${fa}`).replace("#include <begin_vertex>",`
#include <begin_vertex>
float wob = vnoise(position * uFreq);
transformed += normal * uThick * (0.4 + 1.2 * wob);`)},Wc.set(n,s),s}function Je(i,t,e,n){const s=new nt(i.geometry,Zf(t,e,n));return s.name=`${i.name||"mesh"}-outline`,i.add(s),i}function y1(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(110,70,90,0.5)"),e.addColorStop(1,"rgba(110,70,90,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new yn(i);return n.colorSpace=Ie,n}function Qf(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#e9e2f0",t.fillRect(0,0,256,256);let e=11;const n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<4;r++)t.fillStyle="rgba(126, 168, 196, 0.38)",t.fillRect(r*64+14,0,26,256),t.fillStyle="rgba(240, 160, 140, 0.34)",t.fillRect(0,r*64+14,256,26);for(let r=0;r<1600;r++)t.fillStyle=`rgba(110, 80, 90, ${n()*.05})`,t.fillRect(n()*256,n()*256,1+n()*2,1);const s=new yn(i);return s.colorSpace=Ie,s.wrapS=s.wrapT=Li,s.anisotropy=4,s}function M1(i=20261115){let t=i>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=l=>({t0:l,d:6.5+e()*3,s:.42+.58*Math.pow(e(),.8),seed:1+e()*40});let s=n(.5),r=n(s.t0+s.d*(.75+e()*.2));const a=l=>(l=Math.min(1,Math.max(0,l)),Math.pow(Math.sin(Math.PI*Math.pow(l,.7)),1.3));let o=0;return{at(l){for(;(l-s.t0)/s.d>1.12;)s=r,r=n(s.t0+s.d*(.75+e()*.2)),o++;const c=(l-s.t0)/s.d,u=(l-r.t0)/r.d;return{a:[c,s.s,s.seed],b:[u,r.s,r.seed],wash:Math.max(s.s*a(c),r.s*a(u)),count:o,period:s.d,strength:s.s}}}}const tp=`
uniform vec3 uWA, uWB; uniform float uTime;
float wshape(float p){ p = clamp(p, 0.0, 1.0); return pow(sin(3.14159265 * pow(p, 0.7)), 1.3); }
float wreach(vec3 w, float x, float lag){
  float n = vnoise(vec3(x * 0.0045, w.z, 2.0)) - 0.5;          // 해안선을 따라 도착 시간·높이가 조금씩 다름
  return w.y * wshape(w.x - lag - n * 0.14) * (50.0 + 44.0 * n);
}
float restLine(float x){ return 690.0 + (vnoise(vec3(x * 0.006, 1.0, 0.0)) - 0.5) * 24.0 + sin(x * 0.013 + uTime * 0.4) * 4.0; }
float frontY(float x, float lag){ return restLine(x) + max(wreach(uWA, x, lag), wreach(uWB, x, lag)); }   // 최대 약 778 (마른 모래 기준선 800 미만)
`,ep=i=>typeof window!="undefined"&&window.__ASSETS&&window.__ASSETS[i]||"./"+i,un={w:1536,h:1024,horizon:355,focusX:768},S1=800,ze={x0:-256,w:2048,y0:640,h:512},np=`
${fa}
vec3 toLin(vec3 c){ return pow(c, vec3(2.2)); }
vec3 over(vec3 base, vec4 c){ return mix(base, c.rgb, c.a); }
vec4 layerM(sampler2D t, vec2 P, float top, float h){      // 그림 좌우 바깥은 거울처럼 이어 붙임(하늘에서 볼 때 바다가 끊기지 않게)
  vec2 uv = vec2(P.x / 1536.0, 1.0 - (P.y - top) / h);
  if (uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  uv.x = abs(mod(uv.x + 1.0, 2.0) - 1.0);
  return texture2D(t, vec2(clamp(uv.x, 0.002, 0.998), clamp(uv.y, 0.004, 0.996)));
}
vec4 layer(sampler2D t, vec2 P, float top, float h){
  vec2 uv = vec2(P.x / 1536.0, 1.0 - (P.y - top) / h);
  if (uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(t, vec2(clamp(uv.x, 0.002, 0.998), clamp(uv.y, 0.004, 0.996)));   // 그림 밖(좌우)은 가장자리 색을 이어 씀
}
`,b1=`
uniform sampler2D tSky; uniform vec2 uRes; uniform vec4 uView; uniform float uS, uDpr, uTime; uniform vec3 uSky;
${np}
void main(){
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr + vec2(uSky.z, 0.0);
  vec2 c = uView.xy * 0.5;
  vec2 P = ((c + (fc - c) / uSky.y) - uView.zw) / uS + vec2(uSky.x, 0.0);
  P.x += (vnoise(vec3(P.y * 0.05, 3.0, 1.0)) - 0.5) * 14.0 * step(1536.0, max(P.x, 1536.0 - P.x));   // 그림 밖은 살짝 흔들어 줄무늬가 덜 보이게
  vec3 col = layer(tSky, vec2(P.x, min(P.y, 418.0)), 0.0, 420.0).rgb;
  // 천천히 흐르는 엷은 구름과 해 주변의 빛 번짐
  float cl = fbm(vec3(P.x * 0.0035 + uTime * 0.012, P.y * 0.011, 2.0 + uTime * 0.006));
  float wisp = smoothstep(0.5, 0.78, cl) * smoothstep(350.0, 250.0, P.y) * smoothstep(-40.0, 90.0, P.y);
  col = mix(col, toLin(vec3(1.0, 0.9, 0.86)), wisp * 0.42);
  float sd = length((P - vec2(1000.0, 232.0)) * vec2(1.0, 1.15));
  float rays = 0.75 + 0.25 * sin(atan(P.y - 232.0, P.x - 1000.0) * 14.0 + uTime * 0.15);
  col += toLin(vec3(1.0, 0.8, 0.5)) * (0.5 * exp(-sd / 70.0) + 0.22 * exp(-sd / 260.0) * rays);
  gl_FragColor = vec4(col, 1.0);
}`,w1=`
uniform sampler2D tSky, tSea, tWaves, tSand, tMap;
uniform vec2 uRes; uniform vec4 uView; uniform float uS, uDpr; uniform vec3 uSky; uniform mat4 uRefVP; uniform vec2 uMapPx;
varying vec3 vWP;
${np}
${tp}
void main(){
  float t = uTime;
  // 바닥 점 → 기준 카메라 화면 → 무대 좌표
  vec4 cp = uRefVP * vec4(vWP, 1.0);
  vec2 P;
  if (cp.w > 0.05) { vec2 n = cp.xy / cp.w; P = (vec2((n.x * 0.5 + 0.5) * uView.x, (0.5 - n.y * 0.5) * uView.y) - uView.zw) / uS; }
  else P = vec2(768.0 + vWP.x * 120.0, 4000.0);
  P.y = min(P.y, 4000.0);
  // 위에서 내려다볼 때(둘러보기·글 보기) 먼 바다 그림은 세로로만 크게 늘어나 줄무늬처럼 보인다.
  // 늘어난 비율(세로/가로 무늬 밀도)만큼 가로도 같이 넓혀 무늬가 둥글게 보이게 한다. 기본 시점(비율≈1)에서는 그대로.
  vec2 dP = fwidth(P);
  float iso = clamp((dP.y / max(dP.x, 1e-4)) / 0.8, 0.12, 1.0);
  vec2 Pi = vec2(768.0 + (P.x - 768.0) * iso, P.y);
  // 하늘(수평선 바로 아래 바다 가장자리가 반투명이라 밑색으로 필요)
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr + vec2(uSky.z, 0.0), c = uView.xy * 0.5;
  vec2 Ps = ((c + (fc - c) / uSky.y) - uView.zw) / uS + vec2(uSky.x, 0.0);
  vec3 col = layer(tSky, vec2(Ps.x, min(Ps.y, 418.0)), 0.0, 420.0).rgb;

  // ---- 바다: 잔물결, 윤슬 ----
  float depth = clamp((P.y - 355.0) / 250.0, 0.0, 1.0);
  vec2 flow = vec2(vnoise(vec3(P.x * 0.012, P.y * 0.09, t * 0.25)) - 0.5, vnoise(vec3(P.x * 0.01 + 7.0, P.y * 0.07, t * 0.22)) - 0.5);
  vec4 sea = layerM(tSea, Pi + flow * vec2(5.0, 2.2) * (0.25 + depth), 330.0, 270.0);
  float path = exp(-pow((P.x - 1000.0) / (18.0 + depth * 60.0), 2.0)) * step(356.0, P.y) * (1.0 - smoothstep(600.0, 700.0, P.y));
  float spark = smoothstep(0.72, 0.92, vnoise(vec3(P.x * 0.18, P.y * 0.5, t * 1.4)));
  sea.rgb = mix(sea.rgb, sea.rgb * toLin(vec3(0.86, 1.0, 1.04)) + toLin(vec3(0.0, 0.07, 0.09)), 0.55 * sea.a);     // 바다색을 더 맑고 깊게
  float wide = exp(-pow((P.x - 1000.0) / (120.0 + depth * 300.0), 2.0)) * step(356.0, P.y);
  sea.rgb += toLin(vec3(1.0, 0.78, 0.5)) * wide * 0.13 * sea.a;
  sea.rgb += toLin(vec3(1.0, 0.92, 0.68)) * path * (0.25 + spark) * 0.8 * sea.a;
  sea.rgb += toLin(vec3(1.0, 0.95, 0.8)) * smoothstep(0.8, 0.95, vnoise(vec3(P.x * 0.09, P.y * 0.45, t * 1.1 + 4.0))) * 0.22 * sea.a * depth;
  col = over(col, sea);
  vec2 Pw = Pi + vec2((vnoise(vec3(P.y * 0.05, t * 0.4, 3.0)) - 0.5) * 6.0, sin(t * 0.9 + P.x * 0.004) * 2.5);
  col = over(col, layerM(tWaves, Pw, 520.0, 240.0));

  // ---- 모래: 그림 + 그림 아래쪽(카메라 발밑)은 같은 색으로 이어 칠함 + 바닥에 붙은 모래알 ----
  // 그림 좌우 바깥의 모래는 가장자리 띠에서 얼룩지게 가져와 줄무늬가 생기지 않게 한다
  float outX = max(-P.x, P.x - 1536.0);
  vec2 Pn = vec2(P.x, min(P.y, 1020.0));
  if (outX > 0.0) {
    float nx = vnoise(vec3(vWP.xz * 2.3, 6.0)), ny = vnoise(vec3(vWP.xz * 1.9, 8.0));
    Pn.x = P.x < 0.0 ? 6.0 + 70.0 * nx : 1530.0 - 70.0 * nx;
    Pn.y = clamp(Pn.y + (ny - 0.5) * 36.0, 700.0, 1020.0);
  }
  vec4 sand = layer(tSand, Pn, 680.0, 344.0);
  float beyond = smoothstep(1010.0, 1130.0, P.y);
  vec3 plain = toLin(vec3(0.95, 0.72, 0.45)) * (0.92 + 0.16 * fbm(vec3(vWP.xz * 1.7, 4.0)));
  sand.rgb = mix(sand.rgb, plain, beyond * 0.85);
  float grain = vnoise(vec3(vWP.xz * 55.0, 1.0)) * 0.6 + vnoise(vec3(vWP.xz * 140.0, 2.0)) * 0.4;
  sand.rgb *= 0.95 + 0.10 * grain;
  float rip = sin(vWP.z * 26.0 + vnoise(vec3(vWP.xz * 1.6, 3.0)) * 9.0 + vWP.x * 2.0);                          // 바람이 만든 잔 모래결
  sand.rgb *= 1.0 + 0.045 * rip * smoothstep(790.0, 840.0, P.y);
  sand.rgb *= mix(vec3(1.0), toLin(vec3(1.03, 1.0, 0.97)), 0.9);
  sand.rgb *= 0.93 + 0.14 * fbm(vec3(vWP.xz * 0.9, 9.0));                                                      // 넓은 얼룩(햇빛 드는 곳과 살짝 눅은 곳)
  sand.rgb += toLin(vec3(1.0, 0.85, 0.6)) * 0.10 * exp(-pow((P.x - 1000.0) / 420.0, 2.0)) * smoothstep(1024.0, 780.0, P.y);
  sand.rgb += toLin(vec3(1.0, 0.96, 0.85)) * 0.5 * step(0.985, h3(vec3(floor(vWP.xz * 260.0), 1.0))) * (0.5 + 0.5 * sin(t * 2.0 + vWP.x * 40.0));
  col = over(col, sand);

  // ---- 모래 상태 지도 ----
  vec2 muv = vec2((P.x - ${ze.x0.toFixed(1)}) / ${ze.w.toFixed(1)}, (P.y - ${ze.y0.toFixed(1)}) / ${ze.h.toFixed(1)});
  float inMap = step(0.0, muv.x) * step(muv.x, 1.0) * step(0.0, muv.y) * step(muv.y, 1.0);
  vec4 m = texture2D(tMap, muv) * inMap;
  float wet = smoothstep(0.02, 0.75, m.r) * smoothstep(668.0, 690.0, P.y);
  // 파인 자국: 홈 안쪽은 어둡게, 해를 등진 벽은 그늘, 해를 보는 벽은 밝게
  float gU = texture2D(tMap, muv - vec2(0.0, uMapPx.y * 1.5)).g, gD = texture2D(tMap, muv + vec2(0.0, uMapPx.y * 1.5)).g;
  float gL = texture2D(tMap, muv - vec2(uMapPx.x * 1.5, 0.0)).g, gR = texture2D(tMap, muv + vec2(uMapPx.x * 1.5, 0.0)).g;
  float slope = (gD - gU) + 0.35 * (gL - gR);
  col *= 1.0 - 0.34 * smoothstep(0.05, 0.9, m.g) * inMap;
  col *= 1.0 - 0.55 * clamp(slope, 0.0, 1.0) * inMap;
  col += toLin(vec3(1.0, 0.9, 0.72)) * 0.3 * clamp(-slope, 0.0, 1.0) * inMap;

  // ---- 젖은 모래: 어둡고, 해 쪽으로 반사광 ----
  col *= mix(vec3(1.0), toLin(vec3(0.78, 0.71, 0.76)), wet * 0.72);
  col = mix(col, toLin(vec3(0.99, 0.74, 0.70)), wet * 0.16 * smoothstep(800.0, 690.0, P.y));   // 젖은 모래에 비친 노을
  float refl = exp(-pow((P.x - 1000.0 + (P.y - 700.0) * 0.35) / (60.0 + (P.y - 690.0) * 0.5), 2.0)) * wet;
  refl *= 0.45 + 0.55 * vnoise(vec3(P.x * 0.05, P.y * 0.4, t * 0.7));
  col += toLin(vec3(1.0, 0.86, 0.62)) * refl * 0.5;
  col += toLin(vec3(1.0, 0.9, 0.8)) * 0.05 * wet * smoothstep(0.55, 0.8, vnoise(vec3(P.x * 0.3, P.y * 0.8, 5.0)));   // 젖은 모래의 잔 반짝임

  // ---- 밀려오는 물과 포말 (두 겹) ----
  float e1 = frontY(P.x, 0.0), e2 = restLine(P.x) - 6.0 + 0.88 * (frontY(P.x, 0.11) - restLine(P.x));
  float shallow = smoothstep(e1 + 2.0, e1 - 12.0, P.y) * smoothstep(672.0, 696.0, P.y);
  float lagoon = smoothstep(585.0, 690.0, P.y) * smoothstep(e1 + 2.0, e1 - 14.0, P.y);                           // 물가의 맑은 옥빛
  col = mix(col, toLin(vec3(0.50, 0.86, 0.83)), lagoon * 0.34);
  float ca = abs(vnoise(vec3(P.x * 0.07 + t * 0.3, P.y * 0.2, t * 0.5)) - 0.5); ca = smoothstep(0.06, 0.0, ca);
  col += toLin(vec3(0.9, 1.0, 0.95)) * ca * 0.16 * lagoon;
  col = mix(col, col * toLin(vec3(0.78, 0.96, 0.96)) + toLin(vec3(0.05, 0.10, 0.10)), shallow * 0.7);
  float lacy1 = fbm(vec3(P.x * 0.06, P.y * 0.14, t * 0.45));
  float front1 = smoothstep(5.0 + 7.0 * lacy1, 0.0, abs(P.y - e1 + 3.0)) * smoothstep(0.36, 0.62, lacy1 + 0.18 + 0.12 * sin(P.x * 0.03 + t * 0.9));
  float lacy2 = fbm(vec3(P.x * 0.05 + 9.0, P.y * 0.12, t * 0.4));
  float front2 = smoothstep(4.0 + 6.0 * lacy2, 0.0, abs(P.y - e2 + 2.0)) * smoothstep(0.4, 0.66, lacy2 + 0.14) * 0.7;
  float bub = smoothstep(0.62, 0.72, vnoise(vec3(P.x * 0.35, P.y * 0.6, t * 0.3))) * smoothstep(e1 - 28.0, e1 - 2.0, P.y) * smoothstep(e1 + 2.0, e1 - 10.0, P.y) * 0.5;
  float foam = clamp(front1 + front2 + bub, 0.0, 1.0) * step(660.0, P.y);
  col = mix(col, toLin(vec3(1.0, 0.98, 0.94)), foam * 0.88);
  col = mix(col, col * toLin(vec3(1.0, 0.93, 0.95)), smoothstep(10.0, 0.0, abs(P.y - e1 - 6.0)) * 0.3);
  gl_FragColor = vec4(col, 1.0);
}`,E1=`
uniform sampler2D tPrev; uniform float uDt; varying vec2 vUv;
${fa}
${tp}
void main(){
  vec2 P = vec2(${ze.x0.toFixed(1)} + vUv.x * ${ze.w.toFixed(1)}, ${ze.y0.toFixed(1)} + vUv.y * ${ze.h.toFixed(1)});
  vec4 prev = texture2D(tPrev, vUv);
  float e1 = frontY(P.x, 0.0);
  float cover = smoothstep(e1 + 3.0, e1 - 5.0, P.y);                     // 지금 물이 덮고 있는가
  float rnd = h3(vec3(P * 0.37, uTime * 7.0));
  // 젖음: 덮이면 1. 마를 때는 8비트 한 칸(1/255)씩, 확률로 내려 아주 느린 속도도 표현
  float dry = uDt / 16.0 * (0.7 + 0.9 * vnoise(vec3(P * 0.03, 3.0)));
  float wet = prev.r - floor(dry * 255.0 + rnd) / 255.0;
  wet = max(wet, cover);
  // 파인 깊이: 물이 덮는 동안 불규칙하게 조금씩 메워짐 (물에 닿은 쪽부터, 여러 번에 걸쳐)
  float crumble = 0.35 + 1.5 * vnoise(vec3(P * 0.11, uTime * 0.35));
  float fill = cover * uDt * 0.2 * crumble;
  float g = prev.g - floor(fill * 255.0 + rnd) / 255.0;
  gl_FragColor = vec4(clamp(wet, 0.0, 1.0), clamp(g, 0.0, 1.0), 0.0, 1.0);
}`;function T1(i,{mapW:t=1024}={}){const e=new e1;let n=4;const s={done:!1},r=q=>{const W=e.load(ep(`bg/${q}.webp`),()=>{--n===0&&(s.done=!0)});return W.colorSpace=Ie,W.minFilter=In,W.generateMipmaps=!1,W},a=t/4,o=()=>new li(t,a,{type:Qn,depthBuffer:!1,minFilter:In,magFilter:In});let l=o(),c=o();const u={uRes:{value:new ot(1,1)},uView:{value:new Ae(1,1,0,0)},uS:{value:1},uDpr:{value:1},uSky:{value:new L(0,1,0)},uTime:{value:0},uWA:{value:new L(-1,0,1)},uWB:{value:new L(-1,0,2)}},h={value:r("sky")},d=new nt(new He(2,2),new Ln({uniforms:{tSky:h,...u},depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:b1}));d.frustumCulled=!1,d.renderOrder=-100;const f={tSky:h,tSea:{value:r("sea")},tWaves:{value:r("waves")},tSand:{value:r("sand")},tMap:{value:l.texture},uRefVP:{value:new ve},uMapPx:{value:new ot(1/t,1/a)},...u},g=new Oe,v=400,m=-900,p=40;g.setAttribute("position",new tn(new Float32Array([-v,0,m,v,0,m,-v,0,p,v,0,p]),3)),g.setIndex([0,2,1,1,2,3]);const y=new nt(g,new Ln({uniforms:f,vertexShader:"varying vec3 vWP; void main(){ vWP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }",fragmentShader:w1}));y.frustumCulled=!1,y.renderOrder=-50;const _=new Zr,x=new Lo(-1,1,1,-1,0,1),A={tPrev:{value:null},uDt:{value:.1},uTime:u.uTime,uWA:u.uWA,uWB:u.uWB},E=new nt(new He(2,2),new Ln({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:E1}));E.frustumCulled=!1,_.add(E);const b=new Zr,R=new Ln({uniforms:{tStamp:{value:null},uAmt:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,side:Fe,blending:cf,blendEquation:Ti,blendSrc:rl,blendDst:rl,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4((modelMatrix * vec4(position, 1.0)).xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D tStamp; uniform float uAmt; varying vec2 vUv; void main(){ gl_FragColor = vec4(0.0, texture2D(tStamp, vUv).a * uAmt, 0.0, 0.0); }"}),S=new nt(new He(1,1),R);S.frustumCulled=!1,b.add(S);let M=!1,C=0;function U(q){const W=i.getRenderTarget(),pt=i.autoClear;if(!M){for(const xt of[l,c])i.setRenderTarget(xt),i.setClearColor(0,1),i.clear();M=!0}A.tPrev.value=l.texture,A.uDt.value=q,i.setRenderTarget(c),i.render(_,x),[l,c]=[c,l],f.tMap.value=l.texture,i.setRenderTarget(W),i.autoClear=pt}function N(q,W,pt,xt,ht,Dt=1,kt=!1){R.blendEquation=kt?lf:Ti;const $=new yn(q);$.flipY=!0,R.uniforms.tStamp.value=$,R.uniforms.uAmt.value=Dt;const et=(W-ze.x0)/ze.w,yt=(pt-ze.y0)/ze.h;S.position.set(et*2-1,yt*2-1,0),S.scale.set(xt/ze.w*2,-(ht/ze.h)*2,1);const mt=i.getRenderTarget(),Ot=i.autoClear;i.autoClear=!1,i.setRenderTarget(l),i.render(b,x),i.setRenderTarget(mt),i.autoClear=Ot,$.dispose()}function H(q=ze.x0,W=ze.y0,pt=ze.w,xt=ze.h){const ht=Math.max(0,Math.floor((q-ze.x0)/ze.w*t)),Dt=Math.max(0,Math.floor((W-ze.y0)/ze.h*a)),kt=Math.max(1,Math.min(t-ht,Math.round(pt/ze.w*t))),$=Math.max(1,Math.min(a-Dt,Math.round(xt/ze.h*a))),et=new Uint8Array(kt*$*4);i.readRenderTargetPixels(l,ht,Dt,kt,$,et);let yt=0,mt=0;for(let rt=0;rt<et.length;rt+=4)yt+=et[rt],mt+=et[rt+1];const Ot=kt*$*255;return[yt/Ot,mt/Ot]}function O(q,W,pt){const xt=q/W<1;let ht,Dt,kt,$=0;if(xt)ht=W/un.h,Dt=q/2-un.focusX*ht,kt=0;else{ht=Math.max(q/un.w,W/un.h);const et=W/ht,yt=Math.max(0,S1-.93*et),mt=Math.min(un.h-et,200,un.horizon-.12*et);$=Math.min(un.h-et,Math.max(yt,Math.min(mt,un.horizon-.2*et))),Dt=(q-un.w*ht)/2,kt=-$*ht}return u.uRes.value.set(Math.round(q*pt),Math.round(W*pt)),u.uView.value.set(q,W,Dt,kt),u.uS.value=ht,u.uDpr.value=pt,{portrait:xt,scale:ht,tx:Dt,ty:kt,horizonFrac:(kt+un.horizon*ht)/W,w:q,h:W,stageTop:-kt/ht,stageBottom:(W-kt)/ht}}function X(q,W,pt,xt=1){u.uTime.value=q,u.uWA.value.fromArray(pt.a),u.uWB.value.fromArray(pt.b),C+=W;let ht=0;for(;C>=.1&&ht<3*xt;)U(.1),C-=.1,ht++;C>.3*xt&&(C=0)}return{sky:d,ground:y,layout:O,update:X,stamp:N,readMap:H,ready:s,shared:u,setRef:q=>f.uRefVP.value.copy(q),setSky:(q,W)=>{u.uSky.value.x=q,u.uSky.value.y=W},setOffset:q=>{u.uSky.value.z=q},mapSize:[t,a]}}const Dd="#7a5646",ip={strawHat:{slot:"head",label:"밀짚모자",build(){const i=new Xt;i.name="item:strawHat";const t=jt("#ecd096",{grain:30,grainAmt:.22,tint:"#b49ac0",rim:.35}),e=new nt(new we(.25,.27,.02,40),t);e.position.y=-.035,e.castShadow=!0,Je(e,Dd,.006,20);const n=e.geometry.attributes.position;for(let a=0;a<n.count;a++){const o=Math.hypot(n.getX(a),n.getZ(a));o>.2&&n.setY(a,n.getY(a)-(o-.2)*.35)}e.geometry.computeVertexNormals();const s=new nt(new Me(.15,32,16,0,Math.PI*2,0,Math.PI/2),t);s.scale.set(1,.72,.95),s.position.y=-.03,s.castShadow=!0,Je(s,Dd,.006,20);const r=new nt(new we(.152,.152,.032,40,1,!0),jt("#ec8f7c",{grain:12,side:Fe}));return r.position.y=-.012,r.scale.z=.95,i.add(e,s,r),i.rotation.z=.12,i.scale.setScalar(1.35),i}},glasses:{slot:"face",label:"안경",build(){const i=new Xt;i.name="item:glasses";const t=jt("#8a5a46",{grain:8,rim:.2}),e=new Ue({color:"#cfe6ee",transparent:!0,opacity:.22,depthWrite:!1});for(const s of[-1,1]){const r=new nt(new pn(.052,.008,10,36),t);r.position.set(s*.092,0,-.012),r.scale.y=.92,i.add(r);const a=new nt(new Mn(.052,28),e);a.position.set(s*.092,0,-.012),a.rotation.y=Math.PI,i.add(a);const o=new nt(new we(.005,.005,.17,6),t);o.rotation.x=Math.PI/2,o.position.set(s*.146,0,.07),i.add(o)}const n=new nt(new we(.0055,.0055,.06,6),t);return n.rotation.z=Math.PI/2,n.position.set(0,.012,-.014),i.add(n),i}}},A1="#f6db8c",Pu="#7c573f",C1=[[0,0],[.17,.01],[.27,.05],[.325,.14],[.34,.26],[.33,.38],[.3,.49],[.272,.58],[.262,.65],[.266,.73],[.258,.81],[.232,.89],[.18,.96],[.1,1.01],[0,1.03]];function R1(){const t=new bu(C1.map(([o,l])=>new ot(o,l))).getPoints(48).map(o=>new ot(Math.max(0,o.x),o.y));t[0].x=0,t[t.length-1].x=0;const e=new Ni(t,48);e.scale(1,1,.9);const n=e.attributes.position,s=[],r=[],a=(o,l,c)=>{const u=Math.min(1,Math.max(0,(c-o)/(l-o)));return u*u*(3-2*u)};for(let o=0;o<n.count;o++){const l=n.getY(o),c=a(.58,.74,l),u=a(.28,.5,l),h=u-c,d=1-u;s.push(0,1,2,0),r.push(d,h,c,0)}return e.setAttribute("skinIndex",new vu(s,4)),e.setAttribute("skinWeight",new _e(r,4)),e}function Rn(i,t,e,{outline:n=!0,shadow:s=!0}={}){const r=new nt(i,t);return r.name=e,r.castShadow=s,n&&Je(r,Pu,.006,16),r}function P1(){const n=[[.338,.29],[.355,.26],[.358,.2],[.362,.13],[.385,.06],[.44,.022],[.52,.01],[.585,.008]],s=l=>{const c=l*(n.length-1),u=Math.min(n.length-2,Math.floor(c)),h=c-u;return[n[u][0]+(n[u+1][0]-n[u][0])*h,n[u][1]+(n[u+1][1]-n[u][1])*h]},r=new He(1,1,40,18),a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++){const c=o.getX(l),u=1-o.getY(l),h=(c-.5)*2*2,d=Math.abs(c-.5)*2;let[f,g]=s(u);const v=.036*Math.pow(u,1.2)*(Math.sin(h*6+.7)+.45*Math.sin(h*11+2.1));f+=v+.012*Math.sin(h*3.1),u<.12&&(f+=.018*(1-u/.12)),g+=(d*d*.02+(c-.5)*.07)*(1-u),u>.8&&(g=Math.max(.006,g+.006*Math.sin(h*9))),a.setXYZ(l,Math.sin(h)*f,g,-Math.cos(h)*f*.9)}return r.computeVertexNormals(),r}function I1(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#efe2cf",t.fillRect(0,0,256,256);let e=3;const n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<1400;r++){const a=n()*256,o=n()*256,l=2+n()*4,c=t.createRadialGradient(a-1,o-1,0,a,o,l);c.addColorStop(0,"rgba(255,250,240,.9)"),c.addColorStop(.7,"rgba(236,220,198,.5)"),c.addColorStop(1,"rgba(180,150,120,0)"),t.fillStyle=c,t.beginPath(),t.arc(a,o,l,0,6.3),t.fill()}for(let r=0;r<6;r++)t.fillStyle="rgba(176,120,96,.10)",t.fillRect(0,r*44+10,256,12),t.fillRect(r*44+10,0,12,256);const s=new yn(i);return s.colorSpace=Ie,s.wrapS=s.wrapT=Li,s.repeat.set(3,2),s}function L1(i=null){const t=new Xt;t.name="shawl";const e=jt("#ffffff",{map:i||I1(),grain:30,grainAmt:.18,tint:"#a08ac8",rim:.35,side:Fe}),n=[[.27,.225],[.33,.175],[.385,.09],[.41,-.02],[.425,-.14],[.43,-.26]],s=g=>{const v=g*(n.length-1),m=Math.min(n.length-2,Math.floor(v)),p=v-m;return[n[m][0]+(n[m+1][0]-n[m][0])*p,n[m][1]+(n[m+1][1]-n[m][1])*p]},r=2,a=(g,v)=>{const m=(g-.5)*2*r;let[p,y]=s(v);p+=.012*Math.sin(m*7)*v*v+.01+.028*Math.pow(Math.sin(m*3.2),2)*Math.pow(Math.sin(v*Math.PI*2.2+.4),2);const _=Math.abs(g-.5)*2;return y-=_*_*.05*v,new L(Math.sin(m)*p,y,Math.cos(m)*p*.9)},o=48,l=16,c=new He(1,1,o,l),u=c.attributes.position,h=c.attributes.uv;for(let g=0;g<u.count;g++){const v=a(h.getX(g),1-h.getY(g));u.setXYZ(g,v.x,v.y,v.z)}c.computeVertexNormals();const d=new nt(c,e);d.castShadow=!0,t.add(d);const f=(g,v)=>{const m=new nt(new ha(new Fo(g),g.length*6,v,8,!1),e);m.castShadow=!0,Je(m,Pu,.005,14),t.add(m)};f(Array.from({length:13},(g,v)=>a(v/12,0).add(new L(0,.015,0))),.058);for(const g of[0,1])f(Array.from({length:8},(v,m)=>a(g,m/7)),.038);return f(Array.from({length:13},(g,v)=>a(v/12,1)),.036),t}function D1({shawlMap:i=null}={}){const t=new Xt;t.name="seal";const e=jt(A1,{grain:6,grainAmt:.22,tint:"#c4a0b0",rim:.45,form:1}),n=jt("#fbecc4",{grain:9,grainAmt:.1,tint:"#c4a0b0",rim:.3,form:.6}),s=new Ue({color:"#3d2c25"}),r=(rt,gt,bt,K,ct)=>{const I=new kf;return I.name=rt,I.position.set(gt,bt,K),ct&&ct.add(I),I},a=r("root",0,0,0),o=r("spine",0,.42,0,a),l=r("head",0,.24,0,o),c=r("armL",-.255,.05,-.05,o),u=r("armR",.255,.05,-.05,o),h=r("footL",-.12,.07,-.22,a),d=r("footR",.12,.07,-.22,a),f=r("book",0,.03,-.37,o);f.scale.setScalar(1.75),l.rotation.x=-.26,f.rotation.x=-1.05;const g=R1(),v=new gd(g,e);v.name="body",v.castShadow=!0,v.add(a);const m=new yu([a,o,l,c,u,h,d,f]);v.bind(m);const p=new gd(g,Zf(Pu,.0045,14));p.name="body-outline",v.add(p),p.bind(m,v.bindMatrix),t.add(v);const y=new Me(.021,14,10);for(const rt of[-1,1]){const gt=new nt(y,s);gt.name=rt<0?"eyeL":"eyeR",gt.position.set(rt*.092,.17,-.212),gt.scale.set(1,1.15,.6),l.add(gt);const bt=new nt(new Mn(.034,18),new Ue({color:"#f2a0a0",transparent:!0,opacity:.45,depthWrite:!1}));bt.position.set(rt*.15,.11,-.195),bt.rotation.y=Math.PI+rt*-.62,bt.scale.y=.7,bt.name=rt<0?"blushL":"blushR",l.add(bt);const K=Rn(new Me(.048,18,12),n,rt<0?"muzzleL":"muzzleR",{outline:!1});K.position.set(rt*.038,.095,-.222),K.scale.set(1,.85,.7),l.add(K)}const _=new nt(new Me(.02,12,8),s);_.name="nose",_.position.set(0,.125,-.252),_.scale.set(1.3,.85,.8),l.add(_);const x=Rn(new Me(.2,24,16),n,"belly",{outline:!1});x.position.set(0,-.12,-.215),x.scale.set(1.05,1.3,.35),o.add(x);const A=new Me(.07,18,12);for(const[rt,gt]of[[c,-1],[u,1]]){const bt=Rn(A,e,`${rt.name}-flipper`);bt.scale.set(.8,1.7,.62),bt.position.set(0,-.09,0),rt.add(bt),rt.rotation.set(1.45,0,gt*.3)}const E=new Me(.07,18,12);for(const[rt,gt]of[[h,-1],[d,1]]){const bt=Rn(E,e,`${rt.name}-flipper`);bt.scale.set(.9,.55,1.5),bt.position.set(0,0,-.06),rt.add(bt),rt.rotation.set(.15,gt*.25,0)}const b=jt("#f8efdc",{grain:14,tint:"#b6a6cf",rim:.2}),R=jt("#6286a8",{grain:10});for(const rt of[-1,1]){const gt=new Xt,bt=Rn(new je(.15,.2,.024),b,"pages");bt.position.x=rt*.08;const K=new nt(new je(.16,.21,.007),R);K.position.set(rt*.082,0,-.016),K.castShadow=!0,gt.add(bt,K),gt.rotation.y=rt*-.4,f.add(gt)}const S=(rt,gt,bt,K,ct,I=0)=>{const Bt=new Ye;return Bt.name=`slot:${rt}`,Bt.position.set(bt,K,ct),Bt.rotation.x=I,gt.add(Bt),Bt},M={head:S("head",l,0,.345,0,.08),face:S("face",l,0,.17,-.22),neck:S("neck",o,0,.2,0),back:S("back",o,0,0,.27),hand:S("hand",f,0,0,0)},C=new pn(.024,.0062,6,16,Math.PI),U=[-1,1].map(rt=>{const gt=new nt(C,s);return gt.name=rt<0?"lidL":"lidR",gt.position.set(rt*.092,.162,-.216),gt.rotation.y=Math.PI,gt.visible=!1,l.add(gt),gt}),N=new Xt;N.name="mug";{const rt=Rn(new we(.05,.043,.095,18),jt("#fbf3e6",{grain:30}),"mug-cup");N.add(rt);const gt=new nt(new we(.0515,.048,.026,18,1,!0),jt("#6fb0c6",{grain:20}));N.add(gt);const bt=Rn(new pn(.026,.008,6,12,Math.PI),jt("#fbf3e6"),"mug-handle");bt.position.x=.05,bt.rotation.z=-Math.PI/2,N.add(bt);const K=new nt(new Mn(.045,16),new Ue({color:"#9a6240"}));K.rotation.x=-Math.PI/2,K.position.y=.042,N.add(K)}N.position.set(0,-.2,-.04),N.rotation.set(-2.3,0,0),N.visible=!1,u.add(N);const H=new Xt;H.name="wine";{const rt=new Eu({color:"#eef8fa",transparent:!0,opacity:.45,depthWrite:!1}),gt=new nt(new Me(.048,18,12,0,Math.PI*2,Math.PI*.32,Math.PI*.68),rt);gt.position.y=.045,gt.scale.set(1,1.15,1),H.add(gt);const bt=new nt(new Me(.044,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),new Ue({color:"#9b2340"}));bt.renderOrder=3,bt.position.y=.045,bt.scale.set(1,1.1,1),H.add(bt);const K=new nt(new Mn(.043,16),new Ue({color:"#a8294a"}));K.rotation.x=-Math.PI/2,K.position.y=.045,K.renderOrder=3,H.add(K);const ct=Rn(new we(.006,.007,.075,8),rt,"wine-stem",{outline:!1});ct.position.y=-.03,H.add(ct);const I=Rn(new we(.032,.034,.006,16),rt,"wine-foot",{outline:!1});I.position.y=-.068,H.add(I)}H.position.set(0,-.21,-.05),H.rotation.set(-2.3,0,0),H.scale.setScalar(1.45),H.visible=!1,u.add(H);const O=new Xt;O.name="leaf",O.rotation.y=-.4,f.add(O);{const rt=Rn(new je(.145,.195,.004),b,"leaf-page");rt.position.set(.078,0,.015),O.add(rt)}O.visible=!1;const X=Qf();X.repeat.set(2.2,1.4);const q=new nt(P1(),jt("#ffffff",{map:X,grain:5,tint:"#a08ac8",rim:.2,side:Fe}));q.name="blanket",q.castShadow=!0,q.receiveShadow=!0,q.visible=!1,a.add(q);const W=ip.glasses.build();W.visible=!1,M.face.add(W);const pt=[l.getObjectByName("eyeL"),l.getObjectByName("eyeR")],xt=L1(i);xt.visible=!1,o.add(xt);const ht=new Xt;ht.name="skewer";{const rt=Rn(new we(.008,.01,.62,6),jt("#b98a5a"),"stick");rt.position.y=-.26,ht.add(rt);const gt=Rn(new Ri(.045,.2,6,12),jt("#fff8ea",{grain:20}),"tteok");gt.position.y=-.5,ht.add(gt);for(let bt=0;bt<6;bt++){const K=new nt(new Mn(.012,8),new Ue({color:"#c9874a",transparent:!0,opacity:0})),ct=bt*1.7;K.position.set(Math.cos(ct)*.046,-.43-bt%3*.06,Math.sin(ct)*.046),K.lookAt(K.position.clone().multiplyScalar(2).setY(K.position.y)),K.name="toast",ht.add(K)}}ht.position.set(0,-.17,-.03),ht.rotation.set(-1.05,0,.55),ht.visible=!1,u.add(ht);const Dt=new Xt,kt=new Xt;l.add(Dt,kt);const $=jt("#f6b8b4",{grain:10,rim:.2});for(const rt of[-1,1]){const gt=Rn(new Me(.075,18,12),e,"earBear");gt.scale.set(1,1,.55),gt.position.set(rt*.235,.285,.02),gt.rotation.z=rt*-.75,gt.scale.multiplyScalar(1.1),Dt.add(gt);const bt=new nt(new Mn(.045,16),$);bt.position.set(rt*.235,.285,-.025),bt.rotation.set(0,Math.PI,rt*.75),Dt.add(bt);const K=Rn(new Ri(.05,.2,6,14),e,"earBunny");K.scale.set(1,1,.5),K.position.set(rt*.085,.47,.03),K.rotation.z=rt*-.22,K.rotation.x=.12,kt.add(K);const ct=new nt(new Ri(.028,.15,4,10),$);ct.scale.set(1,1,.3),ct.position.set(rt*.085,.47,.006),ct.rotation.z=rt*-.22,ct.rotation.x=.12,kt.add(ct)}Dt.visible=kt.visible=!1;const et=new nt(new Xn(.03,.13,10),jt("#f08a3c",{grain:10,rim:.3}));et.rotation.x=-Math.PI/2,et.position.set(0,.125,-.3),et.visible=!1,l.add(et);const yt={seal:{name:"노란 물범",fur:"#f6db8c",cream:"#fbecc4"},bear:{name:"곰돌이",fur:"#c99670",cream:"#f3dcc0"},bunny:{name:"하얀 토끼",fur:"#fbf4ea",cream:"#ffffff"},snowman:{name:"눈사람",fur:"#fdfcfa",cream:"#ffffff"}};let mt="seal";function Ot(rt){yt[rt]||(rt="seal"),mt=rt;const gt=yt[rt];e.color.set(gt.fur),n.color.set(gt.cream),Dt.visible=rt==="bear",kt.visible=rt==="bunny",et.visible=rt==="snowman";const bt=l.getObjectByName("nose");return bt&&(bt.visible=rt!=="snowman"),gt.name}return{group:t,body:v,skeleton:m,bones:{root:a,spine:o,head:l,armL:c,armR:u,footL:h,footR:d,book:f},slots:M,extras:{lids:U,eyes:pt,mug:N,wine:H,blushes:[l.getObjectByName("blushL"),l.getObjectByName("blushR")],leaf:O,blanket:q,glasses:W,shawl:xt,skewer:ht},setKind:Ot,get kind(){return mt},KINDS:yt}}const Nd=30,sp=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),xn=(i,t,e)=>sp((i-t)/(e-t)),he=(i,t,e,n,s)=>xn(i,t,e)*(1-xn(i,n,s)),Ka=(i,t,e=9,n=5)=>i<t?0:Math.exp(-(i-t)*n)*Math.sin((i-t)*e),jn=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),Vr=new oi,N1=new ui;function Vn(i,t,e){const n=Math.round(t*Nd)+1,s=Array.from({length:n},(o,l)=>l/Nd),r=[];for(const[o,l]of Object.entries(e)){const c=o.split(".").pop(),u=[];for(const h of s){const d=l(h);c==="quaternion"?(Vr.setFromEuler(N1.set(d[0]||0,d[1]||0,d[2]||0)),u.push(Vr.x,Vr.y,Vr.z,Vr.w)):u.push(d[0]||0,d[1]||0,d[2]||0)}r.push(c==="quaternion"?new da(o,s,u):new ca(o,s,u))}const a=new Kl(i,t,r);return a.blendMode=pu,a}const gs=i=>({"book.position":t=>[0,-.11*i(t),.1*i(t)],"book.quaternion":t=>[-.45*i(t),0,.12*i(t)]}),Xc={read:{loop:!0,clip:()=>{const t=e=>.5-.5*Math.cos(e*2*Math.PI/3.6);return Vn("read",7.2,{"spine.scale":e=>[.008*t(e),.02*t(e),.012*t(e)],"head.quaternion":e=>[.03*Math.sin(e*2*Math.PI/7.2),.05*Math.sin(e*2*Math.PI/7.2+1.2),.02*Math.sin(e*2*Math.PI/7.2+.4)],"book.position":e=>[0,.005*t(e),0]})}},page:{D:1.9,show:{leaf:[.35,1.45]},cues:[[.45,"page"]],clip:()=>{const t=n=>he(n,.05,.4,1.25,1.75),e=n=>xn(n,.4,1.2);return Vn("page",1.9,{"armR.quaternion":n=>[.25*t(n),0,-.15*t(n)-.55*e(n)*t(n)],"leaf.quaternion":n=>[0,-2.3*xn(n,.42,1.25)-.08*Ka(n,1.25,14,7),0],"head.quaternion":n=>[.03*t(n),(-.1+.22*e(n))*t(n),.04*Math.sin(Math.PI*e(n))],"spine.quaternion":n=>[0,.05*Math.sin(Math.PI*e(n)),0],"book.quaternion":n=>[.05*jn(n,.5,.15),0,0]})}},coffee:{D:3.8,eyes:i=>he(i,1.15,1.35,2.5,2.75),show:{mug:[.2,3.45]},cues:[[1.25,"sip"],[2.6,"ahh"],[3.35,"clink"]],clip:()=>{const t=s=>he(s,0,.5,3.1,3.7),e=s=>he(s,.35,1.1,2.7,3.4),n=s=>he(s,1.05,1.35,2.3,2.7);return Vn("coffee",3.8,{...gs(t),"armR.quaternion":s=>[.95*e(s)+.15*n(s),0,-.5*e(s)],"armL.quaternion":s=>[-.25*t(s),0,0],"head.quaternion":s=>[.34*e(s)+.12*n(s)-.05*jn(s,1.6,.1),-.06*e(s),.05*n(s)],"spine.quaternion":s=>[.06*n(s),0,0],"spine.scale":s=>[.02*jn(s,2.65,.2),-.035*jn(s,2.65,.2),.02*jn(s,2.65,.2)]})}},sea:{D:6.4,sleepy:!0,eyes:i=>.55*he(i,2.4,2.8,3.7,4.1),cues:[[.3,"breeze"]],clip:()=>{const t=e=>he(e,.25,1.9,4.6,6.2);return Vn("sea",6.4,{"head.quaternion":e=>[.42*t(e)+.03*Math.sin(e*1.3)*t(e),.95*t(e),-.06*t(e)],"spine.quaternion":e=>[.04*t(e),.45*t(e),0],"root.quaternion":e=>[0,.12*t(e),0],"spine.scale":e=>[0,.03*jn(e,3.2,.5),0],...gs(e=>.6*t(e))})}},stretch:{D:3.9,eyes:i=>he(i,.5,.8,2.6,2.9),cues:[[.5,"stretch"],[2.55,"plop"]],clip:()=>{const t=s=>he(s,.45,1.15,2.4,2.75),e=s=>he(s,0,.4,.45,.75),n=s=>he(s,1.15,1.35,2.2,2.4)*Math.sin(s*38);return Vn("stretch",3.9,{...gs(s=>he(s,.1,.55,2.9,3.6)),"spine.scale":s=>[-.03*t(s)+.03*e(s)+.04*Ka(s,2.6,16,6),.09*t(s)-.04*e(s)-.05*Ka(s,2.6,16,6),0],"root.position":s=>[0,.02*t(s)+.025*Math.max(0,Ka(s,2.6,13,6)),0],"armL.quaternion":s=>[1.3*t(s)+.05*n(s),0,-1.2*t(s)],"armR.quaternion":s=>[1.3*t(s)-.05*n(s),0,1.2*t(s)],"head.quaternion":s=>[.4*t(s)-.08*e(s),0,.03*n(s)],"footL.quaternion":s=>[-.35*t(s),0,0],"footR.quaternion":s=>[-.35*t(s),0,0]})}},doze:{D:6.6,sleepy:!0,eyes:i=>xn(i,.4,1.3)*(1-xn(i,4.15,4.25)),cues:[[1,"snore"],[4.15,"wake"]],clip:()=>{const t=s=>.22*he(s,1,1.9,2,2.4)+.36*he(s,2.6,3.6,4.1,4.3)+.06*he(s,.3,.9,3.8,4.2),e=s=>s<4.12?0:Math.exp(-(s-4.12)*3.5)*Math.cos((s-4.12)*9)*(1-xn(s,5.4,6.2)),n=s=>he(s,4.5,4.7,5.3,5.6)*Math.sin((s-4.5)*17);return Vn("doze",6.6,{"head.quaternion":s=>[-t(s)+.14*Math.max(0,e(s)),.22*n(s),.06*he(s,1,2,3.8,4.2)],"spine.quaternion":s=>[-.35*t(s),0,0],"book.position":s=>[0,-.06*t(s)/.36*(s<4.2?1:0),0],"book.quaternion":s=>[.4*t(s),0,0],"root.position":s=>[0,.05*Math.max(0,e(s)),0],"spine.scale":s=>[0,.05*Math.max(0,e(s)),0],"armL.quaternion":s=>[-.25*t(s)+.3*Math.max(0,e(s)),0,-.25*Math.max(0,e(s))],"armR.quaternion":s=>[-.25*t(s)+.3*Math.max(0,e(s)),0,.25*Math.max(0,e(s))],"eyeL.scale":s=>[.25*Math.max(0,e(s)),.45*Math.max(0,e(s)),0],"eyeR.scale":s=>[.25*Math.max(0,e(s)),.45*Math.max(0,e(s)),0]})}},clap:{D:3,eyes:i=>he(i,.45,.6,2.3,2.5),cues:[[.62,"pat"],[.98,"pat"],[1.34,"pat"],[1.7,"pat"],[.55,"coo"]],clip:()=>{const t=n=>he(n,.1,.5,2.1,2.7),e=n=>n>.45&&n<1.9?.5-.5*Math.cos((n-.45)*Math.PI*2/.36):0;return Vn("clap",3,{...gs(t),"armL.quaternion":n=>[.3*t(n),0,(.7+.8*e(n))*t(n)],"armR.quaternion":n=>[.3*t(n),0,-(.7+.8*e(n))*t(n)],"root.position":n=>[0,.018*e(n)*t(n),0],"spine.scale":n=>[.015*e(n)*t(n),-.02*e(n)*t(n),0],"head.quaternion":n=>[.22*t(n),-.5*t(n),.1*Math.sin(n*5)*t(n)]})}},hello:{D:3,eyes:i=>he(i,.9,1,2,2.1),cues:[[.35,"coo"],[.5,"flap"]],clip:()=>{const t=n=>he(n,.1,.55,2.3,2.85),e=n=>he(n,0,.45,2.4,2.95);return Vn("hello",3,{"armR.quaternion":n=>[1.5*t(n),0,.85*t(n)+.4*t(n)*Math.sin(Math.max(0,n-.5)*12)],"head.quaternion":n=>[.2*e(n),-.85*e(n),.14*e(n)*Math.sin(Math.max(0,n-.3)*4.5)],"spine.quaternion":n=>[0,-.25*e(n),.05*t(n)],"spine.scale":n=>[0,.02*t(n),0]})}},write:{D:3.2,cues:[[.6,"scratch"]],clip:()=>{const t=n=>he(n,.1,.65,2.5,3.1),e=n=>he(n,.6,.75,2.3,2.5);return Vn("write",3.2,{...gs(t),"root.quaternion":n=>[-.28*t(n),-.35*t(n),0],"spine.quaternion":n=>[-.25*t(n),0,0],"head.quaternion":n=>[-.2*t(n),0,.05*Math.sin(n*7)*e(n)],"armR.quaternion":n=>[-.55*t(n)+.12*Math.sin(n*15)*e(n),0,-.2*t(n)+.25*Math.sin(n*9.5)*e(n)]})}},tteok:{D:7.6,eyes:i=>he(i,4.6,4.8,6.4,6.7),show:{skewer:[.25,7]},cues:[[1,"sizzle"],[2.4,"sizzle"],[4.1,"ahh"],[4.7,"nyam"]],clip:()=>{const t=r=>he(r,0,.5,6.9,7.5),e=r=>he(r,.3,1,3.3,4),n=r=>he(r,3.5,4.3,6.6,7.2),s=r=>Math.sin(r*5)*e(r);return Vn("tteok",7.6,{...gs(t),"armR.quaternion":r=>[.55*e(r)+.95*n(r),.15*s(r),-.9*e(r)-.45*n(r)],"armL.quaternion":r=>[-.25*t(r),0,0],"head.quaternion":r=>[.1*e(r)+.3*n(r)+.06*Math.sin(r*9)*he(r,4.7,4.9,6.2,6.6),-.35*e(r),.06*e(r)],"spine.quaternion":r=>[.05*e(r),-.18*e(r),0],"spine.scale":r=>[.02*jn(r,4.7,.2),-.03*jn(r,4.7,.2),.02*jn(r,4.7,.2)]})}},wine:{D:12.6,show:{wine:[.25,3.35]},sleepy:i=>i>3.6&&i<8.95,eyes:i=>i<3.6?he(i,1.25,1.4,2.5,2.7):xn(i,3.9,4.6)*(1-xn(i,8.9,8.98)),blush:i=>xn(i,2.4,3.8)*(1-xn(i,10.8,12.4)),cues:[[.75,"clink"],[1.3,"sip"],[2,"sip"],[2.65,"ahh"],[3.6,"hic"],[4.7,"snore"],[7.1,"melt"],[8.9,"wake"],[9.35,"flap"],[11.9,"plop"]],clip:()=>{const t=h=>he(h,0,.5,11.2,12.2),e=h=>he(h,.3,1.1,2.75,3.3),n=h=>he(h,1.2,1.45,1.7,1.85)+he(h,1.9,2.15,2.4,2.6),s=h=>he(h,3.2,3.8,8.6,8.9)*Math.sin((h-3.2)*2.1),r=h=>.18*he(h,4.3,4.9,5,5.35)+.32*he(h,5.6,6.4,6.6,6.9)+.1*he(h,4,4.6,8.7,8.95),a=h=>he(h,6.9,8.2,8.88,8.96),o=h=>h<8.9?0:Math.exp(-(h-8.9)*3.2)*Math.cos((h-8.9)*10)*(1-xn(h,10,10.6)),l=h=>he(h,9.2,9.8,10.9,11.8),c=h=>he(h,10,10.2,10.8,11)*Math.sin((h-10)*17),u=h=>jn(h,3.62,.06);return Vn("wine",12.6,{...gs(t),"armR.quaternion":h=>[.95*e(h)+.18*n(h)-.35*a(h)+.6*l(h),0,-.5*e(h)+.45*a(h)+.9*l(h)],"armL.quaternion":h=>[-.25*t(h)-.35*a(h)+.6*l(h),0,-.45*a(h)-.9*l(h)],"head.quaternion":h=>[.32*e(h)+.14*n(h)-r(h)-.12*a(h)+.14*Math.max(0,o(h))+.12*l(h),-.06*e(h)+.22*c(h),.08*s(h)+.28*a(h)],"spine.quaternion":h=>[.05*n(h)-.3*r(h)-.1*a(h),0,.05*s(h)+.12*a(h)],"spine.scale":h=>[.1*a(h)-.03*l(h)+.02*jn(h,2.7,.2),-.13*a(h)+.07*Math.max(0,o(h))+.1*l(h)+.05*u(h),.08*a(h)],"root.position":h=>[0,-.035*a(h)+.05*Math.max(0,o(h))+.11*l(h)+.02*u(h),0],"footL.quaternion":h=>[.25*a(h)-.5*l(h),0,.2*a(h)],"footR.quaternion":h=>[.25*a(h)-.5*l(h),0,-.2*a(h)],"eyeL.scale":h=>[.3*Math.max(0,o(h)),.5*Math.max(0,o(h)),0],"eyeR.scale":h=>[.3*Math.max(0,o(h)),.5*Math.max(0,o(h)),0]})}},startle:{D:2.2,cues:[],clip:()=>{const i=e=>e<.12?sp(e/.12):Math.exp(-(e-.12)*3.2)*Math.cos((e-.12)*11)*(1-xn(e,1.6,2.2)),t=e=>xn(e,0,.1)*(1-xn(e,.9,1.9));return Vn("startle",2.2,{"root.position":e=>[0,.045*Math.max(0,i(e)),0],"spine.scale":e=>[-.02*t(e),.045*Math.max(0,i(e)),0],"head.quaternion":e=>[.16*t(e),0,.08*Math.sin(e*9)*(1-xn(e,.4,1.4))*t(e)],"eyeL.scale":e=>[.3*t(e),.45*t(e),0],"eyeR.scale":e=>[.3*t(e),.45*t(e),0]})}}};function U1(i,{onCue:t}={}){const e=new _1(i),n={};for(const[c,u]of Object.entries(Xc)){const h=e.clipAction(u.clip());h.blendMode=pu,u.loop||(h.setLoop(Mf,1),h.clampWhenFinished=!1),n[c]=h}n.read.play();let s=null,r=0,a=0,o=1;const l={eyes:0,show:{}};return{mixer:e,actions:n,state:l,play(c){const u=Xc[c];if(!u||u.loop)return!1;s&&s!==c&&n[s].fadeOut(.35);const h=n[c];return h.reset(),h.setEffectiveWeight(1),h.fadeIn(s&&s!==c?.3:.12),h.play(),s=c,r=0,a=0,!0},get current(){return s},get time(){return r},isPlaying:c=>s===c,update(c){if(s){const u=Xc[s];r+=c;const h=u.cues||[];for(;a<h.length&&h[a][0]<=r;)t==null||t(h[a][1],s),a++;l.eyes=u.eyes?u.eyes(r):0,l.sleepy=typeof u.sleepy=="function"?u.sleepy(r):!!u.sleepy,l.blush=u.blush?u.blush(r):0,l.show={};for(const[d,[f,g]]of Object.entries(u.show||{}))l.show[d]=r>=f&&r<=g;r>=u.D&&(s=null,l.eyes=0,l.show={},l.sleepy=!1,l.blush=0)}o+=((s?.35:1)-o)*Math.min(1,c*3),n.read.setEffectiveWeight(o),e.update(c)}}}const Iu="#8a6250",Se=(i,t,e={},n=.006)=>{const s=new nt(i,jt(t,{grain:14,grainAmt:.16,rim:.25,...e}));return s.castShadow=!0,n&&Je(s,e.line||Iu,n,16),s};let Ud=11;const hn=()=>(Ud=Ud*16807%2147483647)/2147483647;function qc(i="#ee8f78",t="#fbeeda",e=null){const n=new Xt;n.name="parasol";const s=Se(new we(.022,.026,2.35,10),"#e9dcc6",{grain:20});s.position.y=1.17,n.add(s);const r=new Xt;r.position.y=2.2,n.add(r);const a=10,o=1.32,l=.46;for(let u=0;u<a;u++){const h=new nt(new Xn(o,l,5,1,!0,u/a*Math.PI*2,Math.PI*2/a),jt(u%2?t:e&&u%4===2?e:i,{grain:6,grainAmt:.14,side:Fe,tint:"#a08ac8",rim:.2}));h.castShadow=!0,r.add(h);const d=Se(new Me(.035,8,6),u%2?i:t,{},0),f=(u+.5)/a*Math.PI*2;d.position.set(Math.sin(f)*o*.99,-l/2-.02,Math.cos(f)*o*.99),d.userData.tip=!0,r.add(d)}const c=Se(new Me(.05,10,8),"#c99662");return c.position.y=l/2+.03,r.add(c),n.userData.top=r,n.rotation.z=.1,n.rotation.x=.06,n}function F1(){const i=new Xt;i.name="table";const t={grain:9,grainAmt:.2,tint:"#8a6a9c"},e=Se(new we(.3,.3,.035,24),"#d2a06c",t);e.position.y=.44,i.add(e);for(let h=0;h<3;h++){const d=h/3*Math.PI*2+.4,f=Se(new we(.018,.022,.46,8),"#c08d5c",t,.004);f.position.set(Math.cos(d)*.2,.22,Math.sin(d)*.2),f.rotation.set(Math.sin(d)*.16,0,-Math.cos(d)*.16),i.add(f)}const n=new Xt;n.position.set(-.1,.46,.06);const s=Se(new we(.058,.05,.11,20),"#fbf3e6",{grain:30});s.position.y=.055,n.add(s);const r=new nt(new we(.0595,.056,.03,20,1,!0),jt("#7fb6c9",{grain:20}));r.position.y=.05,n.add(r);const a=Se(new pn(.032,.01,8,14,Math.PI),"#fbf3e6",{},.004);a.position.set(.058,.055,0),a.rotation.z=-Math.PI/2,n.add(a);const o=new nt(new Mn(.052,18),new Ue({color:"#b97a4e"}));o.rotation.x=-Math.PI/2,o.position.y=.105,n.add(o);const l=[],c=new Ue({color:"#fff6ea",transparent:!0,opacity:.35,depthWrite:!1});for(let h=0;h<4;h++){const d=new nt(new Me(.022,8,6),c.clone());d.userData.ph=h/4,n.add(d),l.push(d)}return i.add(n),["#e58f7a","#7fb0bf","#f0cf86"].forEach((h,d)=>{const f=Se(new je(.2,.034,.145),h,{grain:22},.004);f.position.set(.09,.475+d*.036,-.06),f.rotation.y=.25-d*.22,i.add(f);const g=new nt(new je(.19,.024,.14),jt("#fbf3e0",{grain:30}));g.position.copy(f.position),g.position.x+=.006,g.rotation.y=f.rotation.y,i.add(g)}),i.userData.update=h=>l.forEach(d=>{const f=(h*.22+d.userData.ph)%1;d.position.set(Math.sin(f*6+d.userData.ph*9)*.02,.12+f*.26,0),d.scale.setScalar(.6+f*1.6),d.material.opacity=.36*Math.sin(Math.PI*f)}),i}function O1(){const i=new Xt;i.name="lantern";const t="#6e5a58",e=Se(new we(.07,.08,.03,14),t,{},.004);e.position.y=.015,i.add(e);const n=Se(new Xn(.085,.07,14),t,{},.004);n.position.y=.245,i.add(n);for(let c=0;c<4;c++){const u=c/4*Math.PI*2+.78,h=new nt(new we(.006,.006,.19,6),jt(t));h.position.set(Math.cos(u)*.062,.12,Math.sin(u)*.062),i.add(h)}const s=new nt(new Me(.045,12,10),new Ue({color:"#ffd98a"}));s.position.y=.12,i.add(s);const r=new nt(new Me(.16,14,10),new Ue({color:"#ffc36a",transparent:!0,opacity:.2,depthWrite:!1,blending:Kn}));r.position.y=.12,i.add(r);const a=new nt(new pn(.035,.006,6,14),jt(t));a.position.y=.3,i.add(a);const o=new s1("#ffb866",.3,2.2,2);o.position.y=.14,i.add(o);let l=1;return i.userData.setOn=c=>{l=c,s.material.color.set("#7a6658").lerp(new ie("#ffd98a"),c)},i.userData.glowAt=s,i.userData.update=c=>{const u=.85+.15*Math.sin(c*7.3)*Math.sin(c*2.9+1);o.intensity=1*u*l,r.material.opacity=(.16+.07*u)*l,r.scale.setScalar(.95+.1*u)},i}function Yc(i=!1){const t=new Xt;t.name="mat";const e=new He(1.5,.95,12,8),n=e.attributes.position;for(let l=0;l<n.count;l++)n.setZ(l,.012*Math.sin(n.getX(l)*7)*Math.cos(n.getY(l)*6)+.006*hn());e.computeVertexNormals();const s=Qf();s.repeat.set(3,2);const r=new nt(e,jt("#ffffff",{map:s,grain:5,tint:"#a08ac8"}));if(r.rotation.x=-Math.PI/2,r.position.y=.012,r.receiveShadow=!0,t.add(r),i)return t;const a=ip.strawHat.build();a.scale.setScalar(1.25),a.position.set(-.38,.1,-.1),a.rotation.set(.06,.6,.05),t.add(a);for(const l of[-1,1]){const c=Se(new Ri(.045,.13,4,10),"#ee8f78",{grain:24},.004);c.rotation.set(Math.PI/2,0,.25*l+.3),c.scale.z=.3,c.position.set(.42+l*.07,.03,.22+l*.02),t.add(c);const u=new nt(new pn(.04,.008,6,12,Math.PI),jt("#fbf3e6"));u.position.copy(c.position),u.position.y+=.012,u.position.z-=.03,u.rotation.y=.25*l+.3,t.add(u)}const o=new Xt;o.position.set(.1,.03,-.15),o.rotation.y=-.4;for(const l of[-1,1]){const c=Se(new je(.14,.012,.2),"#7fb0bf",{grain:22},.004);c.position.set(l*.068,.025,0),c.rotation.z=l*.38,o.add(c)}return t.add(o),t}function $c(){const i=new Xt;i.name="castle";const t={grain:40,grainAmt:.3,tint:"#b98a8a",rim:.15},e="#efc58d",n="#e2b27c",s=new nt(new Mn(.42,28),jt("#e9bd88",{...t,transparent:!0,opacity:.55}));s.rotation.x=-Math.PI/2,s.position.y=.004,i.add(s);for(const[M,C,U]of[[-.18,.2,.035],[.12,.26,.03],[.24,-.1,.028]]){const N=new nt(new Mn(U,12),jt("#cf9f6e",{transparent:!0,opacity:.45}));N.rotation.x=-Math.PI/2,N.position.set(M,.006,C),N.scale.y=1.4,i.add(N)}const r=[1,2,3,4,5].map(()=>{const M=new Xt;return i.add(M),M}),a=Se(new Me(.3,20,10,0,Math.PI*2,0,Math.PI/2),n,t,.005);a.scale.set(1.1,.42,1.1),r[0].add(a);const o=new Xt;r[0].add(o);for(const[M,C]of[[.3,.12],[-.28,.18],[.05,.34]]){const U=Se(new Me(.07,10,6,0,Math.PI*2,0,Math.PI/2),n,t,.004);U.scale.y=.6,U.position.set(M,0,C),o.add(U)}const l=Se(new we(.3,.36,.16,20),e,t,.005);l.position.y=.08,r[1].add(l);const c=(M,C,U,N,H)=>{const O=Se(new we(N*.9,N,H,14),e,t,.005);O.position.set(C,H/2,U),M.add(O)},u=(M,C,U,N,H)=>{const O=Se(new Xn(N*1.05,N*1.3,14),"#f3d09c",t,.005);O.position.set(C,H+N*.62,U),M.add(O);for(let X=0;X<6;X++){const q=X/6*Math.PI*2,W=new nt(new je(N*.3,N*.3,N*.3),jt(e,t));W.position.set(C+Math.cos(q)*N*.82,H+N*.08,U+Math.sin(q)*N*.82),W.castShadow=!0,M.add(W)}};c(r[2],0,0,.13,.42);const h=new nt(new Mn(.045,12,0,Math.PI),new Ue({color:"#b98c62"}));h.position.set(0,.03,.372),r[2].add(h);const d=[[-.27,.12,.085,.27],[.27,.1,.085,.25],[.02,.3,.07,.2]];for(const M of d)c(r[3],...M);for(const M of[[0,0,.13,.42],...d])u(r[4],...M);const f=Se(new we(.006,.006,.22,6),"#c99662",{},0);f.position.set(0,.42+.17+.11,0),r[4].add(f);const g=new He(.13,.08,6,1);g.translate(.065,0,0);const v=new nt(g,jt("#ee8f78",{side:Fe,grain:20}));v.position.set(0,.42+.17+.17,0),v.castShadow=!0,r[4].add(v);const m=Se(new we(.105,.08,.16,18,1,!0),"#74b9c4",{grain:22,side:Fe});m.position.set(.55,.08,.28),i.add(m);const p=new nt(new Mn(.098,16),jt(e,t));p.rotation.x=-Math.PI/2,p.position.set(.55,.14,.28),i.add(p);const y=new nt(new pn(.105,.007,6,18,Math.PI),jt("#fbf3e6"));y.position.set(.55,.16,.28),y.rotation.x=-.5,i.add(y);const _=new Xt;_.position.set(.36,.02,.52),_.rotation.set(0,.9,0);const x=Se(new we(.012,.012,.22,8),"#f2c35f",{},.004);x.rotation.z=Math.PI/2,_.add(x);const A=Se(new je(.1,.012,.075),"#f2c35f",{},.004);A.position.x=.15,_.add(A),i.add(_);let E=5,b=null;i.userData.setLevel=(M,{animate:C=!1}={})=>{M=Math.max(0,Math.min(5,M|0));const U=E;E=M,r.forEach((N,H)=>{N.visible=H<M,N.scale.set(1,1,1)}),r[0].visible=M===1,o.visible=M===1,b=C&&M>U&&M>=1?{s:r[M-1],t:0}:null,b&&b.s.scale.set(1,.01,1),s.material.opacity=M===0?.7:.4},i.userData.getLevel=()=>E;const R=g.attributes.position,S=Float32Array.from(R.array);return i.userData.update=(M,C=.016)=>{if(b){b.t=Math.min(1,b.t+Math.min(.1,C)/1.4);const U=1-Math.pow(1-b.t,3);b.s.scale.set(1,Math.max(.01,U*(1+.12*Math.sin(b.t*Math.PI))),1),b.t>=1&&(b.s.scale.set(1,1,1),b=null)}if(!(E<5)){for(let U=0;U<R.count;U++){const N=S[U*3];R.setZ(U,Math.sin(N*40-M*5)*.012*(N/.13))}R.needsUpdate=!0}},i}function B1(){const i=document.createElement("canvas");i.width=256,i.height=64;const t=i.getContext("2d");["#ee8f78","#fbf3e6","#74b9c4","#fbf3e6","#f2c35f","#fbf3e6"].forEach((s,r)=>{t.fillStyle=s,t.fillRect(r*256/6,0,256/6+1,64)});const e=new yn(i);e.colorSpace=Ie;const n=new nt(new Me(.2,28,18),jt("#ffffff",{map:e,grain:8,rim:.3,form:1}));return n.castShadow=!0,Je(n,Iu,.006,12),n.rotation.set(.5,.4,.3),n.name="ball",n}function k1(){const i=new Xt;return i.name="rocks",[[0,0,.32,.62],[.42,.12,.2,.6],[-.36,.2,.17,.55],[.15,.36,.12,.5],[-.62,-.05,.1,.6]].forEach(([t,e,n,s],r)=>{const a=new Sr(n,1),o=a.attributes.position;for(let c=0;c<o.count;c++){const u=1+.16*Math.sin(o.getX(c)*23+r)*Math.cos(o.getZ(c)*19+o.getY(c)*13);o.setXYZ(c,o.getX(c)*u,o.getY(c)*u,o.getZ(c)*u)}a.computeVertexNormals();const l=Se(a,r%2?"#a99aa6":"#b9a79f",{grain:16,grainAmt:.3,tint:"#7d6f9c",rim:.35,form:1},.008);l.scale.y=s,l.position.set(t,n*s*.55,e),l.rotation.y=r*1.3,i.add(l)}),i}function Fd(i="#f08f6f"){const t=new ns,e=5;for(let a=0;a<e*2;a++){const o=a/(e*2)*Math.PI*2,l=a%2?.045:.13,c=Math.cos(o)*l,u=Math.sin(o)*l;a===0?t.moveTo(c,u):t.lineTo(c,u)}t.closePath();const n=new ko(t,{depth:.025,bevelEnabled:!0,bevelThickness:.015,bevelSize:.018,bevelSegments:3,curveSegments:4}),s=Se(n,i,{grain:50,grainAmt:.3,rim:.4},.005);s.rotation.x=-Math.PI/2,s.name="starfish";const r=new Xt;return r.add(s),r}function Za(i="#f2a9a0"){const t=new Xt;t.name="shell";const e=new Me(.15,36,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let r=0;r<n.count;r++){const a=n.getX(r),o=n.getZ(r),l=Math.hypot(a,o)||1,c=Math.atan2(o,a),u=1+.11*Math.cos(c*11)*Math.min(1,l/.1);n.setX(r,a*u),n.setZ(r,o*u)}e.computeVertexNormals();const s=Se(e,i,{grain:28,grainAmt:.25,tint:"#b07ab0",rim:.35,line:"#a4645a"});return s.scale.set(1,.55,.9),t.add(s),t.rotation.set(.12,.5,-.1),t}function jc(i="#f6dcc4"){const t=[];for(let s=0;s<=14;s++){const r=s/14;t.push(new ot(.075*Math.sin(Math.PI*Math.pow(r,.75))*(1+.12*Math.sin(r*30)),r*.24))}const e=Se(new Ni(t,20),i,{grain:30,grainAmt:.25,tint:"#b07ab0",rim:.4,line:"#a4645a"},.005);e.rotation.set(Math.PI/2-.15,0,.4),e.position.y=.06;const n=new Xt;return n.add(e),n.name="conch",n}function Od(i=16,t=.7){const e=new Xt;e.name="grass";const n=[],s=["#9db77a","#b7c486","#86a76f","#c9cf93"];for(let r=0;r<i;r++){const a=t*(.55+hn()*.6),o=new He(.035,a,1,5);o.translate(0,a/2,0);const l=o.attributes.position;for(let f=0;f<l.count;f++){const g=l.getY(f)/a;l.setX(f,l.getX(f)*(1-g*.92)),l.setZ(f,g*g*.22*a)}o.computeVertexNormals();const c=new nt(o,jt(s[r%4],{grain:20,grainAmt:.2,side:Fe,rim:.45,tint:"#6f8a9c"}));c.castShadow=!0;const u=new Xt,h=hn()*Math.PI*2,d=hn()*.16;u.position.set(Math.cos(h)*d,0,Math.sin(h)*d),u.rotation.y=hn()*Math.PI*2,u.rotation.x=(hn()-.3)*.5,u.add(c),e.add(u),n.push([u,u.rotation.x,hn()*6])}for(let r=0;r<3;r++){const a=new nt(new Me(.028,8,6),jt(r%2?"#f6b3c2":"#fbe9a6",{rim:.4}));a.position.set((hn()-.5)*.3,t*(.45+hn()*.3),(hn()-.5)*.3),e.add(a)}return e.userData.update=r=>n.forEach(([a,o,l])=>{a.rotation.x=o+Math.sin(r*1.3+l)*.07+Math.sin(r*.37+l*2)*.05}),e}function z1(i=.045,t="#b3a092"){const e=Se(new Me(i,12,8),t,{grain:30,grainAmt:.2},0);return e.scale.set(1.2,.55,.9),e.position.y=i*.2,e}function V1(){const i=new Xt;i.name="campfire";for(let u=0;u<9;u++){const h=u/9*Math.PI*2,d=Se(new wu(.06+hn()*.02,0),u%2?"#9c8d86":"#b3a39a",{grain:30},.004);d.scale.y=.65,d.position.set(Math.cos(h)*.24,.03,Math.sin(h)*.24),d.rotation.set(hn(),hn()*3,hn()),i.add(d)}const t=new nt(new Mn(.2,20),new Ue({color:"#5b4a44"}));t.rotation.x=-Math.PI/2,t.position.y=.006,i.add(t);for(let u=0;u<4;u++){const h=Se(new we(.03,.035,.36,8),u%2?"#8a5a3c":"#9b6a48",{grain:26},.004);h.rotation.set(Math.PI/2-.35,u/4*Math.PI*2+.3,0),h.position.y=.07,i.add(h)}const e=(u,h,d)=>new Ue({color:u,transparent:!0,opacity:h,depthWrite:!1,toneMapped:!1,blending:d?Kn:bs}),n=[["#f2541b",.88,.13,.36],["#ff9a2e",.9,.09,.28],["#fff1b0",.9,.05,.17]].map(([u,h,d,f],g)=>{const v=new Xn(d,f,10,4,!0),m=v.attributes.position;for(let y=0;y<m.count;y++){const _=m.getY(y);m.setX(y,m.getX(y)*(1+.25*Math.sin(_*18+g)))}const p=new nt(v,e(u,h,g===2));return p.renderOrder=4+g,p.position.y=.08+f/2,p.userData.h=f,i.add(p),p}),s=Array.from({length:14},()=>({t:hn()*2,x:0,z:0})),r=new Oe;r.setAttribute("position",new tn(new Float32Array(42),3)),r.setAttribute("color",new tn(new Float32Array(42),3));const a=new Uo(r,new No({size:.024,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Kn}));a.frustumCulled=!1,i.add(a);const o=new ie("#ffcf6a"),l=new Ye;l.position.y=.2,i.add(l);let c=0;return i.userData.on=0,i.userData.setOn=u=>{c=u,i.userData.on=u},i.userData.glowAt=l,i.userData.update=(u,h)=>{if(n.forEach((d,f)=>{d.visible=c>.02,d.scale.set(c*(.9+.12*Math.sin(u*(11+f*3)+f)),c*(.85+.25*Math.sin(u*(7+f*2)+f*2)),c*(.9+.1*Math.cos(u*9+f))),d.rotation.y=u*(.8+f*.5),d.position.y=.08+d.userData.h/2*d.scale.y}),a.visible=c>.3,a.visible){const d=r.attributes.position.array,f=r.attributes.color.array;s.forEach((g,v)=>{g.t+=(h||.016)*.7,g.t>1&&(g.t=0,g.x=(hn()-.5)*.12,g.z=(hn()-.5)*.12),d[v*3]=g.x+Math.sin(g.t*8+g.x*50)*.04*g.t,d[v*3+1]=.15+g.t*.7,d[v*3+2]=g.z;const m=(1-Math.min(1,g.t))*c;f[v*3]=o.r*m,f[v*3+1]=o.g*m,f[v*3+2]=o.b*m}),r.attributes.position.needsUpdate=!0,r.attributes.color.needsUpdate=!0}},i}function G1(){const i=new Xt;i.name="bottle";const t=new nt(new Ri(.05,.13,6,14),new Eu({color:"#9fd6c2",transparent:!0,opacity:.6}));t.rotation.z=Math.PI/2,t.position.y=.05,i.add(t),Je(t,"#4f7f74",.004,12);const e=new nt(new we(.02,.03,.05,10),t.material);e.rotation.z=Math.PI/2,e.position.set(.12,.05,0),i.add(e);const n=Se(new we(.019,.017,.035,10),"#b98a5a",{},.003);n.rotation.z=Math.PI/2,n.position.set(.155,.05,0),i.add(n);const s=Se(new we(.025,.025,.12,10),"#fbf0d8",{},0);s.rotation.z=Math.PI/2,s.position.y=.05,i.add(s);const r=Se(new pn(.026,.004,6,14),"#e07a5f",{},0);return r.rotation.y=Math.PI/2,r.position.y=.05,i.add(r),i.userData.update=a=>{i.rotation.z=Math.sin(a*1.6)*.06,i.position.y=(i.userData.y0||0)+Math.abs(Math.sin(a*1.6))*.01},i}function H1(){const i=new Xt;i.name="notebook";const t=.15,e=.2,n=Se(new je(t*2+.02,.012,e+.02),"#7d9bb8",{grain:18},.004);n.position.y=.006,i.add(n);const s=jt("#fbf3e1",{grain:10,grainAmt:.1,rim:.15}),r=new Ue({color:"#b9c9d8"});for(const h of[-1,1]){const d=new nt(new je(t-.008,.01,e-.01),s);d.position.set(h*(t/2+.002),.016,0),d.rotation.z=-h*.04,i.add(d),Je(d,Iu,.003,12);for(let f=0;f<6;f++){const g=new nt(new He(t-.04,.0035),r);g.rotation.x=-Math.PI/2,g.position.set(h*(t/2+.002),.0222,-e/2+.04+f*.025),i.add(g)}}const a=new Xt;a.position.set(0,.022,0),i.add(a);const o=new nt(new He(t-.01,e-.014),jt("#fffaf0",{grain:8,grainAmt:.08,rim:.1,side:Fe}));o.rotation.x=-Math.PI/2,o.position.x=(t-.01)/2,a.add(o);const l=Se(new je(.008,.002,.09),"#e07a5f",{},0);l.position.set(.01,.024,e/2+.03),l.rotation.y=.25,i.add(l);const c=Se(new we(.006,.006,.16,6),"#f2c14e",{},.003);c.rotation.z=Math.PI/2,c.rotation.y=.5,c.position.set(.06,.03,e/2+.015),i.add(c);const u=Se(new Xn(.006,.02,6),"#e8c9a0",{},0);return u.rotation.z=-Math.PI/2,u.position.set(.09,0,0),c.add(u),u.position.set(0,.09,0),u.rotation.z=0,i.userData.update=h=>{const d=Math.max(0,Math.sin(h*.7)*Math.sin(h*1.9+1));a.rotation.z=d*.9+Math.sin(h*3.1)*.03},i}const W1="#6a4a44",Bd=(i,t,e={},n=0)=>{const s=new nt(i,jt(t,{grain:16,grainAmt:.12,rim:.35,...e}));return s.castShadow=!0,n&&Je(s,e.line||W1,n,18),s};function X1(i=.285){const t=new Xt,e="#fbf3e6",n="#7fc8c0",s=Bd(new pn(i,.02,8,28,Math.PI),e);t.add(s);for(const r of[-1,1]){const a=Bd(new we(i*.32,i*.32,.07,20),n,{},.006);a.rotation.z=Math.PI/2,a.position.set(r*(i+.01),-.01,0),t.add(a)}return t}const Gr=[[.266,.07],[.258,.15],[.232,.23],[.18,.3],[.1,.35],[0,.37]],ws="#7c573f";function ys(i){if(i<=Gr[0][1])return Gr[0][0];for(let t=1;t<Gr.length;t++){const[e,n]=Gr[t],[s,r]=Gr[t-1];if(i<=n){const a=(i-r)/(n-r);return s+(e-s)*a}}return 0}function rp(i,t,e=.03,n=18){const s=[];for(let r=0;r<=n;r++){const a=r/n,o=i+(.37-i)*a,l=Math.max(0,ys(o)+t*(1-a*a*.4));s.push(new ot(r===n?0:l,o+e*Math.pow(a,3)))}return new Ni(s,40)}function Lu(i,t=256,e=256,n=[1,1]){const s=document.createElement("canvas");s.width=t,s.height=e,i(s.getContext("2d"),t,e);const r=new yn(s);return r.colorSpace=Ie,r.wrapS=r.wrapT=Li,r.repeat.set(...n),r.anisotropy=4,r}const Du=i=>()=>(i=i*16807%2147483647)/2147483647;function bo(i,t,e){return Lu((n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);const a=16,o=s/a,l=Du(3);for(let c=0;c<a;c++){n.fillStyle=t,n.fillRect(c*o,0,o*.22,r),n.fillStyle=e,n.fillRect(c*o+o*.45,0,o*.22,r);for(let u=0;u<22;u++)n.fillStyle="rgba(0,0,0,.07)",n.beginPath(),n.ellipse(c*o+o*.5,u*r/22+4,o*.32,r/44,0,0,6.3),n.fill()}for(let c=0;c<900;c++)n.fillStyle=l()<.5?"rgba(255,255,255,.08)":"rgba(0,0,0,.08)",n.fillRect(l()*s,l()*r,1.5,1.5)},256,256,[4,1])}function q1(){const i=new Xt;i.name="beanie";const t=new nt(rp(.2,.045,.05),jt("#ffffff",{map:bo("#d96a5c","rgba(110,30,30,.35)","rgba(255,200,180,.25)"),grain:10,tint:"#9a6a9a",rim:.25,side:Fe}));t.castShadow=!0,Je(t,ws,.006,16),i.add(t);const e=.195,n=.26,s=[];for(let u=0;u<=8;u++){const h=u/8,d=e+(n-e)*h;s.push(new ot(ys(d)+.058+Math.sin(h*Math.PI)*.014,d))}const r=new nt(new Ni(s,40),jt("#ffffff",{map:bo("#f3e6cf","rgba(120,90,60,.3)","rgba(255,255,255,.35)"),grain:10,tint:"#9a86c4",rim:.2,side:Fe}));r.castShadow=!0,Je(r,ws,.006,16),i.add(r);const a=new Sr(.068,3),o=a.attributes.position,l=Du(8);for(let u=0;u<o.count;u++){const h=new L().fromBufferAttribute(o,u);h.multiplyScalar(1+(l()-.5)*.18),o.setXYZ(u,h.x,h.y,h.z)}a.computeVertexNormals();const c=new nt(a,jt("#f3e6cf",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3}));return c.position.set(0,.46,.02),c.scale.setScalar(1.25),c.castShadow=!0,Je(c,ws,.005,12),i.add(c),i.rotation.x=.06,i.scale.setScalar(1.08),i.scale.z=.98,i}function Y1(){const i=new Xt;i.name="sunhat";const t=Lu((c,u,h)=>{c.fillStyle="#ead29a",c.fillRect(0,0,u,h);const d=Du(5);for(let f=0;f<h;f+=6)c.fillStyle=f%12?"rgba(160,110,50,.18)":"rgba(255,245,215,.35)",c.fillRect(0,f,u,3);for(let f=0;f<1200;f++)c.fillStyle=d()<.5?"rgba(130,90,40,.15)":"rgba(255,250,230,.25)",c.fillRect(d()*u,d()*h,3,1)},256,256,[6,3]),e=jt("#ffffff",{map:t,grain:10,tint:"#a08ac8",rim:.25,side:Fe}),n=new nt(rp(.19,.024,.02),e);n.castShadow=!0,Je(n,ws,.006,16),i.add(n);const s=new zo(ys(.19)+.02,ys(.19)+.15,48,4),r=s.attributes.position;for(let c=0;c<r.count;c++){const u=r.getX(c),h=r.getY(c),d=Math.hypot(u,h),f=(d-ys(.19)-.02)/.13,g=Math.atan2(h,u);r.setXYZ(c,u,.19-f*f*.06+Math.sin(g*5)*.006*f,h)}s.computeVertexNormals();const a=new nt(s,e);a.castShadow=!0,Je(a,ws,.005,16),i.add(a);const o=[new ot(ys(.2)+.027,.195),new ot(ys(.24)+.027,.24)],l=new nt(new Ni(o,40),jt("#6fa8b8",{grain:20,side:Fe}));return i.add(l),i.rotation.x=.1,i.scale.z=.9,i}function $1(i=new Date){const t=new URLSearchParams(location.search).get("season");if(t==="winter")return!0;if(t==="summer")return!1;const e=i.getMonth()+1;return e>=11||e<=2}function j1(){return $1()?q1():Y1()}function J1(i=!1){const t=new Xt;t.name="scarf";const e=i?bo("#3f8a63","rgba(20,60,40,.35)","rgba(200,255,220,.2)"):bo("#d96a5c","rgba(110,30,30,.35)","rgba(255,200,180,.25)"),n=Lu((c,u,h)=>{c.drawImage(e.image,0,0,u,h),c.fillStyle="rgba(246,236,220,.95)",c.fillRect(0,h*.2,u,h*.09),c.fillRect(0,h*.7,u,h*.09),i&&(c.fillStyle="#d8463f",c.fillRect(0,h*.42,u,h*.12))},256,256,[6,1]),s=jt("#ffffff",{map:n,grain:12,tint:"#9a86c4",rim:.25,side:Fe}),r=(c,u,h,d)=>{const f=new nt(new pn(u,h,12,40),s);return f.rotation.x=Math.PI/2+d,f.position.y=c,f.scale.set(1,1,1),f.castShadow=!0,Je(f,ws,.006,14),t.add(f),f};r(.12,.3,.05,.08),r(.185,.285,.045,-.06);const a=new je(.11,.24,.035,2,8,1),o=a.attributes.position;for(let c=0;c<o.count;c++){const u=o.getY(c),h=(.12-u)/.24;o.setZ(c,o.getZ(c)-h*h*.05),o.setX(c,o.getX(c)*(1+h*.15))}a.computeVertexNormals();const l=new nt(a,s);l.position.set(.17,.01,-.24),l.rotation.set(.15,.55,.12),l.castShadow=!0,Je(l,ws,.005,14),t.add(l);{const c=new nt(new je(.118,.035,.04),jt("#f3e6cf",{grain:12}));c.position.set(0,-.09,0),l.add(c)}for(let c=0;c<5;c++){const u=new nt(new we(.006,.004,.04,5),jt("#f6ecdc"));u.position.set(-.044+c*.022,-.14,0),l.add(u)}return t.scale.z=.9,t}const Nu="#7c573f",En=(i,t,e={},n=.005)=>{const s=new nt(i,jt(t,{grain:14,grainAmt:.16,rim:.25,...e}));return s.castShadow=!0,n&&Je(s,e.line||Nu,n,16),s},Cs=i=>()=>(i=i*16807%2147483647)/2147483647,ir=["#ff6b5e","#ffd36a","#7fd6ff","#9df0a6","#ffa8d8"],Hr=[[.266,.07],[.258,.15],[.232,.23],[.18,.3],[.1,.35],[0,.37]];function Qa(i){if(i<=Hr[0][1])return Hr[0][0];for(let t=1;t<Hr.length;t++){const[e,n]=Hr[t],[s,r]=Hr[t-1];if(i<=n){const a=(i-r)/(n-r);return s+(e-s)*a}}return 0}function ap(){const i=new Xt;i.name="santa";const t=.2,e=.78,n=.3,s=(m,p,y)=>{if(p<=n)return[m,p,y];const _=(p-n)/(e-n);return[m+_*_*.05,p-_*_*.2,y+_*_*.3]},r=[];for(let m=0;m<=24;m++){const p=m/24,y=t+(e-t)*p,_=y<.37?Math.max(Qa(y)+.045,(Qa(t)+.045)*(1-p)*1.02):(Qa(.32)+.045)*Math.pow(1-(y-.37)/(e-.37),1.15)*.95+.004;r.push(new ot(m===24?0:_,y))}const a=new Ni(r,40),o=a.attributes.position;for(let m=0;m<o.count;m++){const[p,y,_]=s(o.getX(m),o.getY(m),o.getZ(m));o.setXYZ(m,p,y,_)}a.computeVertexNormals();const l=En(a,"#d8463f",{grain:10,tint:"#9a6a9a",side:Fe},.006);i.add(l);const c=new pn(Qa(.22)+.06,.042,12,48),u=c.attributes.position,h=Cs(4);for(let m=0;m<u.count;m++){const p=new L().fromBufferAttribute(u,m);p.multiplyScalar(1+(h()-.5)*.04),u.setXYZ(m,p.x,p.y,p.z)}c.computeVertexNormals();const d=En(c,"#fbf4ea",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3},.005);d.rotation.x=Math.PI/2,d.position.y=.225,i.add(d);const f=new Sr(.06,3),g=f.attributes.position;for(let m=0;m<g.count;m++){const p=new L().fromBufferAttribute(g,m);p.multiplyScalar(1+(h()-.5)*.2),g.setXYZ(m,p.x,p.y,p.z)}f.computeVertexNormals();const v=En(f,"#fbf4ea",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3},.004);return v.position.set(...s(0,e,0)),i.add(v),i.rotation.x=.06,i.scale.setScalar(1.06),i.scale.z=.98,i}function K1(){const i=new Xt;i.name="xmas-tree";const t=En(new we(.05,.065,.22,8),"#8a5a3c");t.position.y=.11,i.add(t);const e=[[.42,.5,.36],[.33,.42,.66],[.22,.36,.93]],n=[],s=Cs(21);e.forEach(([l,c,u],h)=>{const d=new Xn(l,c,14,3),f=d.attributes.position;for(let p=0;p<f.count;p++){const y=f.getY(p);if(y<-c/2+.001){const _=Math.atan2(f.getZ(p),f.getX(p)),x=1+.08*Math.sin(_*7);f.setX(p,f.getX(p)*x),f.setZ(p,f.getZ(p)*x),f.setY(p,y-.03*Math.abs(Math.sin(_*7)))}}d.computeVertexNormals();const g=En(d,h===1?"#3f8a63":"#357a58",{grain:18,grainAmt:.22},.006);g.position.y=u,i.add(g);const v=new nt(new Xn(l*.38,c*.36,14),jt("#fbf6ef",{grain:30,grainAmt:.2}));v.position.y=u+c/2-c*.18+.002,i.add(v);const m=7-h*2;for(let p=0;p<m;p++){const y=p/m*Math.PI*2+h*.7,_=u-c*.28+s()*.05,x=l*.72,A=En(new Me(.035,10,8),["#e34b44","#f2c14e","#5aa8e0","#f5f0e6"][(p+h)%4],{rim:.5},.003);A.position.set(Math.cos(y)*x,_,Math.sin(y)*x),i.add(A);const E=new nt(new Me(.018,8,6),jt(ir[(p+h*2)%ir.length],{grain:4})),b=y+Math.PI/m;E.position.set(Math.cos(b)*l*.62,u-c*.05,Math.sin(b)*l*.62),E.userData.col=ir[(p+h*2)%ir.length],i.add(E),n.push(E)}});const r=new ns;for(let l=0;l<10;l++){const c=l/10*Math.PI*2+Math.PI/2,u=l%2?.045:.1;l?r.lineTo(Math.cos(c)*u,Math.sin(c)*u):r.moveTo(Math.cos(c)*u,Math.sin(c)*u)}const a=En(new ko(r,{depth:.03,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1}),"#ffd04a",{rim:.5},.004);a.position.set(0,1.2,-.015),i.add(a),n.push(a),a.userData.col="#ffe07a";const o=(l,c,u,h,d,f,g,v)=>{const m=En(new je(l,c,u),h,{},.005);m.position.set(f,c/2,g),m.rotation.y=v;const p=new nt(new je(l*1.02,c*1.02,u*.18),jt(d));m.add(p);const y=new nt(new je(l*.18,c*1.02,u*1.02),jt(d));m.add(y);for(const _ of[-1,1]){const x=new nt(new pn(.03,.012,6,12),jt(d));x.position.set(_*.03,c/2+.02,0),x.rotation.y=Math.PI/2,x.rotation.x=_*.5,m.add(x)}i.add(m)};return o(.2,.15,.18,"#e9615a","#fbe7b0",.36,-.12,.3),o(.15,.12,.15,"#6fb7c9","#fbf4ea",.3,.14,-.4),i.userData.bulbs=n,i}function Z1(){const i=new Xt;i.name="snowman";const t="#fbf7f0",e=En(new Me(.2,18,14),t,{grain:30,grainAmt:.2,rim:.35},.006);e.position.y=.17,e.scale.y=.9,i.add(e);const n=En(new Me(.14,18,14),t,{grain:30,grainAmt:.2,rim:.35},.006);n.position.y=.44,i.add(n);for(const o of[-1,1]){const l=new nt(new Me(.016,8,6),jt("#3b2d2a"));l.position.set(o*.045,.48,-.125),i.add(l)}const s=En(new Xn(.022,.11,8),"#f08a3c",{},.003);s.rotation.x=-Math.PI/2,s.position.set(0,.44,-.18),i.add(s);for(const o of[-1,1]){const l=En(new we(.008,.01,.26,5),"#7a5238",{},.003);l.position.set(o*.24,.32,0),l.rotation.z=o*-1,i.add(l)}for(let o=0;o<2;o++){const l=new nt(new Me(.018,8,6),jt("#3b2d2a"));l.position.set(0,.2+o*.08,-.19+o*.012),i.add(l)}const r=En(new pn(.12,.03,8,24),"#5aa8a0",{},.004);r.rotation.x=Math.PI/2,r.position.y=.335,i.add(r);const a=ap();return a.scale.setScalar(.5),a.position.y=.43,a.rotation.x=0,i.add(a),i}function Q1(i){const t=i.userData.top,e=[];t.traverse(o=>{o.userData.tip&&e.push(o.position.clone())});const n=new Xt;n.name="parasol-lights",t.add(n);const s=[],r=[];for(let o=0;o<e.length;o++){const l=e[o],c=e[(o+1)%e.length];for(let u=0;u<6;u++){const h=u/6,d=l.clone().lerp(c,h);if(d.y-=Math.sin(h*Math.PI)*.16+.01,d.multiplyScalar(1),r.push(d.clone()),u%2===1){const f=ir[(o*3+u)%ir.length],g=new nt(new Me(.03,8,6),jt(f,{grain:4}));g.scale.y=1.3,g.position.copy(d).y-=.03,g.userData.col=f,n.add(g),s.push(g)}}}r.push(r[0].clone());const a=new nt(new ha(new Fo(r),200,.006,4,!0),jt("#3e5b45"));return n.add(a),n.userData.bulbs=s,n}function kd(i,t=600){const e=document.createElement("canvas");e.width=e.height=32;const n=e.getContext("2d"),s=n.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.45,"rgba(255,255,255,.9)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,32,32);const r=new yn(e),a=new Oe,o=new Float32Array(t*3),l=[],c=Cs(77),u=9,h=5,d=-6,f=4;for(let m=0;m<t;m++)l.push({x:(c()-.5)*u*2,y:c()*h,z:d+c()*(f-d),sp:.25+c()*.35,ph:c()*10,sw:.1+c()*.2});a.setAttribute("position",new tn(o,3));const g=new No({map:r,size:.13,transparent:!0,depthWrite:!1,opacity:.95,color:"#ffffff",sizeAttenuation:!0}),v=new Uo(a,g);return v.frustumCulled=!1,v.position.copy(i),v.userData.update=m=>{for(let p=0;p<t;p++){const y=l[p];let _=y.y-m*y.sp;_=(_%h+h)%h,o[p*3]=y.x+Math.sin(m*.7+y.ph)*y.sw,o[p*3+1]=_,o[p*3+2]=y.z+Math.cos(m*.5+y.ph)*y.sw*.6}a.attributes.position.needsUpdate=!0},v}const op="padoseojae.edition";function cp(i=new Date){return i.getMonth()===11}function tM(){const i=new URLSearchParams(location.search).get("xmas");if(i)return i!=="off"&&i!=="0";let t=null;try{t=localStorage.getItem(op)}catch{}return t==="classic"?!1:t==="xmas"?!0:cp()}function eM(i){try{localStorage.setItem(op,i?"xmas":"classic")}catch{}const t=new URL(location.href);t.searchParams.delete("xmas"),location.replace(t.toString())}function nM(){if(!tM())return null;const i=new URLSearchParams(location.search).get("xmas"),t=["snow","tree","lights","parasol","mat","beard"];return!i||i==="1"||i==="all"||i==="on"?new Set(t):new Set(i.split(","))}function iM(){const i=new Xt;i.name="beard";const t=jt("#ffffff",{grain:40,grainAmt:.12,tint:"#b8a8d8",rim:.5}),e=Cs(31),n=(r,a,o,l)=>{const c=new Sr(l,2),u=c.attributes.position;for(let d=0;d<u.count;d++){const f=new L().fromBufferAttribute(u,d);f.multiplyScalar(1+(e()-.5)*.22),u.setXYZ(d,f.x,f.y,f.z)}c.computeVertexNormals();const h=new nt(c,t);return h.position.set(r,a,o),h.castShadow=!0,i.add(h),h},s=[[.07,6,.19,.055],[.01,5,.155,.06],[-.05,4,.115,.058],[-.11,3,.07,.052],[-.16,1,0,.045]];for(const[r,a,o,l]of s)for(let c=0;c<a;c++){const u=a===1?0:c/(a-1)-.5,h=u*2*o,d=Math.asin(Math.max(-.95,Math.min(.95,h/.27))),f=r>.05?.255:.25-(.05-r)*.25;n(h,r,-Math.cos(d)*f,l*(.9+e()*.25))}for(const r of[-1,1])n(r*.045,.095,-.262,.036).scale.set(1.5,.8,.8),n(r*.1,.105,-.24,.03).scale.set(1.3,.8,.8);return i}function sM(){const i=new Xt;i.name="mat";const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#f2e7d6",e.fillRect(0,0,256,256);const n=Cs(9);for(let p=0;p<2600;p++){const y=n()*256,_=n()*256,x=1.5+n()*3.5,A=e.createRadialGradient(y-1,_-1,0,y,_,x);A.addColorStop(0,"rgba(255,252,246,.95)"),A.addColorStop(.7,"rgba(232,218,198,.5)"),A.addColorStop(1,"rgba(170,140,115,0)"),e.fillStyle=A,e.beginPath(),e.arc(y,_,x,0,6.3),e.fill()}const s=new yn(t);s.colorSpace=Ie,s.wrapS=s.wrapT=Li,s.repeat.set(3,2);const r=new ns;r.absellipse(0,0,.8,.52,0,Math.PI*2);const a=new pr(r,48),o=a.attributes.position,l=a.attributes.uv;for(let p=0;p<o.count;p++){const y=Math.hypot(o.getX(p)/.8,o.getY(p)/.52);o.setZ(p,.022*(1-y*y)+.004*n()),l.setXY(p,o.getX(p)+.8,o.getY(p)+.52)}a.computeVertexNormals();const c=new nt(a,jt("#ffffff",{map:s,grain:30,grainAmt:.2,tint:"#a08ac8",rim:.2}));c.rotation.x=-Math.PI/2,c.position.y=.006,c.receiveShadow=!0,i.add(c);const u=64,h=[];for(let p=0;p<u;p++){const y=p/u*Math.PI*2;h.push(new L(Math.cos(y)*.8,.02+.006*Math.sin(y*9),Math.sin(y)*.52))}const d=new Fo(h,!0),f=document.createElement("canvas");f.width=256,f.height=16;const g=f.getContext("2d");for(let p=0;p<16;p++)g.fillStyle=p%2?"#3f8a63":"#d8463f",g.fillRect(p*16,0,16,16),g.fillStyle="#fbf4ea",g.fillRect(p*16+6,5,4,6);const v=new yn(f);v.colorSpace=Ie,v.wrapS=Li,v.repeat.set(4,1);const m=new nt(new ha(d,160,.03,8,!0),jt("#ffffff",{map:v,grain:20,tint:"#a08ac8",rim:.25}));return m.castShadow=!0,m.receiveShadow=!0,Je(m,Nu,.004,14),i.add(m),i}function rM(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#c9433d",t.fillRect(0,0,256,256);const e=Cs(5);for(let r=0;r<1300;r++){const a=e()*256,o=e()*256,l=2+e()*4,c=t.createRadialGradient(a-1,o-1,0,a,o,l);c.addColorStop(0,"rgba(240,120,110,.55)"),c.addColorStop(1,"rgba(120,30,30,0)"),t.fillStyle=c,t.beginPath(),t.arc(a,o,l,0,6.3),t.fill()}for(const r of[18,200]){t.fillStyle="#f6eee2",t.fillRect(0,r,256,6),t.fillRect(0,r+32,256,6),t.fillStyle="#2f7a55",t.fillRect(0,r+8,256,22),t.fillStyle="#f6eee2";for(let a=0;a<16;a++){const o=a*16+8;t.beginPath(),t.moveTo(o,r+11),t.lineTo(o+6,r+19),t.lineTo(o,r+27),t.lineTo(o-6,r+19),t.closePath(),t.fill()}}const n=(r,a,o)=>{t.strokeStyle="#f6eee2",t.lineWidth=2.2,t.lineCap="round";for(let l=0;l<3;l++){const c=l*Math.PI/3;t.beginPath(),t.moveTo(r-Math.cos(c)*o,a-Math.sin(c)*o),t.lineTo(r+Math.cos(c)*o,a+Math.sin(c)*o),t.stroke()}};for(const[r,a]of[[40,100],[128,130],[216,100],[84,160],[172,160]])n(r,a,11);const s=new yn(i);return s.colorSpace=Ie,s.wrapS=s.wrapT=Li,s.repeat.set(2,1),s}function aM(i=.285){const t=new Xt;t.name="earmuffs";const e=En(new pn(i+.03,.018,8,28,Math.PI),"#d8463f",{},.004);t.add(e);const n=jt("#fbf4ea",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3}),s=Cs(17),r=i*.36;for(const a of[-1,1]){const o=new Xt;o.position.set(a*(i+.03),-.01,0),o.rotation.y=a*Math.PI/2,t.add(o);const l=En(new Me(r,24,14,0,Math.PI*2,0,Math.PI/2),"#3f8a63",{grain:12,rim:.4},.005);l.rotation.x=Math.PI/2,l.scale.set(1,.55,1),o.add(l);const c=new pn(r,.03,10,36),u=c.attributes.position;for(let d=0;d<u.count;d++){const f=new L().fromBufferAttribute(u,d);f.multiplyScalar(1+(s()-.5)*.05),u.setXYZ(d,f.x,f.y,f.z)}c.computeVertexNormals();const h=new nt(c,n);h.castShadow=!0,Je(h,Nu,.004,12),o.add(h)}return t}const an=[{id:"pen",label:"손글씨 펜",css:'"Nanum Pen Script", "Gaegu", "Segoe Script", cursive',k:1.12},{id:"gaegu",label:"또박 손글씨",css:'"Gaegu", "Nanum Pen Script", cursive',k:1}];async function oM(){for(const i of["woff2","otf","ttf"])try{const t=new FontFace("SandCustom",`url(./fonts/custom.${i})`);return await t.load(),document.fonts.add(t),an.push({id:"custom",label:"내 서체",css:'"SandCustom", "Nanum Pen Script", cursive',k:1}),!0}catch{}return!1}const cM=3,wo=i=>()=>(i=i*16807%2147483647)/2147483647;async function mr(i,t){try{await document.fonts.load(`48px ${i.css}`,t||"가")}catch{}}function la(i,t,e="#000",n=768,s=256){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=String(i).split(`
`).slice(0,2).map(u=>u.slice(0,14));if(!o.join(""))return r;const l=wo(o.join("|").length*131+17),c=Math.min(s/o.length*.82,n*.92/Math.max(...o.map(u=>u.length),3)/.92)*t.k;return a.textBaseline="middle",a.textAlign="center",a.fillStyle=e,a.strokeStyle=e,a.lineJoin="round",a.lineWidth=c*.012,a.font=`${c}px ${t.css}`,o.forEach((u,h)=>{const d=a.measureText("가").width*.86,f=[...u].reduce((m,p)=>m+(/\s/.test(p)?d*.5:/[ -~]/.test(p)?d*.62:d),0);let g=n/2-f/2;const v=s/o.length*(h+.5);for(const m of u){const p=/\s/.test(m)?d*.5:/[ -~]/.test(m)?d*.62:d;if(!/\s/.test(m)){a.save(),a.translate(g+p/2,v+(l()-.5)*c*.14),a.rotate((l()-.5)*.22-.03);const y=.93+l()*.14;a.scale(y,y),a.fillText(m,0,0),a.strokeText(m,0,0),a.restore()}g+=p}}),r}function zd(i){var e,n;if(i.length<3)return i;const t=[i[0]];for(let s=0;s<i.length-1;s++){const r=i[s],a=i[s+1],o=(e=r[2])!=null?e:1,l=(n=a[2])!=null?n:1;t.push([r[0]*.75+a[0]*.25,r[1]*.75+a[1]*.25,o*.75+l*.25],[r[0]*.25+a[0]*.75,r[1]*.25+a[1]*.75,o*.25+l*.75])}return t.push(i[i.length-1]),t}function Go(i,t="#000",e=768,n=256){var o,l,c;const s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");r.strokeStyle=t,r.fillStyle=t,r.lineCap="round",r.lineJoin="round";const a=n*.058;for(const u of i){if(!u.length)continue;if(u.length===1){r.beginPath(),r.arc(u[0][0]*e,u[0][1]*n,a*.5*((o=u[0][2])!=null?o:1.1),0,6.3),r.fill();continue}const h=zd(zd(u)),d=h.length;for(let f=1;f<d;f++){const g=h[f-1],v=h[f],m=Math.min(1,.45+.55*Math.min(f,d-f)/Math.min(6,d/2));r.lineWidth=a*(((l=g[2])!=null?l:1)+((c=v[2])!=null?c:1))/2*m,r.beginPath(),r.moveTo(g[0]*e,g[1]*n),r.lineTo(v[0]*e,v[1]*n),r.stroke()}}return s}const Jc=new Map;function Vd(i,t){const e=i+"x"+t;if(Jc.has(e))return Jc.get(e);const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d"),r=wo(77),a=s.createLinearGradient(0,0,i*.3,t);a.addColorStop(0,"#f1d3a4"),a.addColorStop(.55,"#e9c48f"),a.addColorStop(1,"#ddb27c"),s.fillStyle=a,s.fillRect(0,0,i,t);for(let l=0;l<26;l++){const c=r()*i,u=r()*t,h=30+r()*110,d=s.createRadialGradient(c,u,0,c,u,h),f=r()<.5;d.addColorStop(0,f?"rgba(170,118,70,.13)":"rgba(255,240,212,.16)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<15;l++){const c=(l+r()*.6)/15*t*1.25-t*.12,u=3+r()*4,h=r()*6.3,d=.012+r()*.008;for(const[f,g]of[[0,"rgba(160,108,62,.14)"],[2.2,"rgba(255,244,222,.22)"]]){s.beginPath();for(let v=-10;v<=i+10;v+=8){const m=c+f+Math.sin(v*d+h)*u+v*.06;v<0?s.moveTo(v,m):s.lineTo(v,m)}s.strokeStyle=g,s.lineWidth=2.4,s.stroke()}}const o=["rgba(255,247,230,.55)","rgba(140,95,60,.35)","rgba(205,140,80,.35)","rgba(90,70,60,.3)","rgba(255,255,255,.5)"];for(let l=0;l<i*t/55;l++){s.fillStyle=o[r()*o.length|0];const c=r()<.92?1+r()*1.2:1.8+r()*1.8;s.fillRect(r()*i,r()*t,c,c*(.7+r()*.6))}for(let l=0;l<7;l++)s.save(),s.translate(r()*i,r()*t),s.rotate(r()*6.3),s.fillStyle=r()<.5?"rgba(255,236,226,.8)":"rgba(240,214,190,.85)",s.beginPath(),s.ellipse(0,0,2.5+r()*3,1.5+r()*2,0,0,6.3),s.fill(),s.fillStyle="rgba(150,100,70,.35)",s.fillRect(-1,1,3,1),s.restore();return Jc.set(e,n),n}const Kc={};function lp(i,t,e){const n=Kc[i]||(Kc[i]=document.createElement("canvas"));(n.width!==t||n.height!==e)&&(n.width=t,n.height=e);const s=n.getContext("2d");return s.clearRect(0,0,t,e),s.globalCompositeOperation="source-over",[n,s]}function Wr(i,t,e,n,s){const[r,a]=lp(i,n,s);return a.drawImage(t,0,0,n,s),a.globalCompositeOperation="source-in",a.fillStyle=e,a.fillRect(0,0,n,s),r}function Ho(i,t,e,n){i.drawImage(Vd(t,e),0,0);const s=t/720;i.save(),i.filter=`blur(${3*s}px)`,i.globalAlpha=.7,i.drawImage(Wr("a",n,"#fff2d6",t,e),0,5*s),i.drawImage(Wr("a",n,"#fbe6c0",t,e),0,-5*s),i.restore(),i.save(),i.filter=`blur(${1.2*s}px)`,i.drawImage(Wr("a",n,"#fff0d4",t,e),0,2.5*s),i.drawImage(Wr("a",n,"#6b4029",t,e),0,-2.5*s),i.restore(),i.save(),i.filter=`blur(${.8*s}px)`,i.drawImage(Wr("a",n,"#b07f54",t,e),0,0),i.restore();const[r,a]=lp("b",t,e);a.drawImage(n,0,0,t,e),a.globalCompositeOperation="source-in",a.drawImage(Vd(t,e),0,0),i.save(),i.globalAlpha=.5,i.globalCompositeOperation="multiply",i.drawImage(r,0,0),i.restore()}function Xr(i,t){const e=document.createElement("canvas");e.width=i.width,e.height=i.height;const n=e.getContext("2d");return n.drawImage(i,0,0),n.globalCompositeOperation="source-in",n.fillStyle=t,n.fillRect(0,0,e.width,e.height),e}function up(i,t=1,e=1024,n=342){if(i.strokes){const o=i.strokes.reduce((h,d)=>h+Math.max(1,d.length),0);let l=Math.ceil(o*t);const c=[];for(const h of i.strokes){if(l<=0)break;c.push(h.slice(0,Math.max(1,l))),l-=Math.max(1,h.length)}return Go(c,"#000",e,n)}const s=an.find(o=>o.id===i.font)||an[0],r=la(i.text||"",s,"#000",e,n),a=document.createElement("canvas");a.width=e,a.height=n;{const o=a.getContext("2d");for(const[l,c]of[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,-2],[2,-2],[-2,2]])o.drawImage(r,l,c)}if(t<1){const o=a.getContext("2d");o.globalCompositeOperation="destination-in";const l=o.createLinearGradient(0,0,e,0),c=t*1.08*e;l.addColorStop(0,"#000"),l.addColorStop(Math.max(0,Math.min(1,(c-40)/e)),"#000"),l.addColorStop(Math.max(0,Math.min(1,c/e)),"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,e,n)}return a}function lM(i,t,e=1){const n=i.width,s=i.height,r=i.getContext("2d");r.clearRect(0,0,n,s);const a=up(t,e,n,s),o=(t.strokes,1);r.save(),r.filter="blur(3px)",r.globalAlpha=.55,r.drawImage(Xr(a,"#fff1d8"),0,5*o),r.restore(),r.save(),r.filter="blur(2px)",r.globalAlpha=.5,r.drawImage(Xr(a,"#e9c79a"),0,-6*o),r.restore(),r.globalAlpha=.95,r.drawImage(Xr(a,"#fbe7c6"),0,3),r.globalAlpha=.95,r.drawImage(Xr(a,"#5d3726"),0,-3),r.globalAlpha=1,r.drawImage(Xr(a,"#8d5c3e"),0,0);const l=document.createElement("canvas");l.width=n,l.height=s;const c=l.getContext("2d");c.drawImage(a,0,0),c.globalCompositeOperation="source-in";const u=wo(9);for(let f=0;f<900;f++)c.fillStyle=u()<.5?"rgba(60,32,20,.35)":"rgba(190,140,95,.35)",c.fillRect(u()*n,u()*s,2.5,2.5);r.globalAlpha=.8,r.drawImage(l,0,0);const h=a.getContext("2d").getImageData(0,0,n,s).data,d=wo(21);r.globalAlpha=1;for(let f=0;f<2600;f++){const g=Math.floor(d()*n),v=Math.floor(d()*s);if(h[(v*n+g)*4+3]>10){const p=(d()-.5)*22,y=6+d()*12,_=Math.min(n-1,Math.max(0,Math.round(g+p))),x=Math.min(s-1,Math.round(v+y));h[(x*n+_)*4+3]<10&&(r.fillStyle=d()<.7?"rgba(255,238,206,.85)":"rgba(150,100,66,.6)",r.fillRect(_,x,2+d()*2,2+d()*1.5))}}r.globalAlpha=1}const Gd=200;function uM(i,t){if(i.length<3)return i;const e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;const n=[[0,i.length-1]];for(;n.length;){const[s,r]=n.pop(),a=i[s][0]*3,o=i[s][1],l=i[r][0]*3,c=i[r][1],u=Math.hypot(l-a,c-o);let h=0,d=-1;for(let f=s+1;f<r;f++){const g=i[f][0]*3,v=i[f][1],m=u<1e-6?Math.hypot(g-a,v-o):Math.abs((l-a)*(o-v)-(a-g)*(c-o))/u;m>h&&(h=m,d=f)}h>t&&d>0&&(e[d]=1,n.push([s,d],[d,r]))}return i.filter((s,r)=>e[r])}const Hd=(i,t)=>Math.max(0,Math.min(t-1,Math.round(i*(t-1))));function hM(i){if(i.text)return`t|${i.font||"pen"}|${i.text}`.slice(0,Gd);for(let t=.003;t<.2;t*=1.35){const n="h|"+i.strokes.map(s=>{let r="",a=-1;for(const o of uM(s,t)){const l=Hd(o[0],128)*64+Hd(o[1],64);l!==a&&(r+=String.fromCharCode(44032+l)),a=l}return r}).filter(Boolean).join(" ");if(n.length<=Gd)return n}return null}function Wd(i){if(typeof i!="string")return null;if(i.startsWith("t|")){const[,t,...e]=i.split("|"),n=e.join("|");return n?{text:n,font:t}:null}if(i.startsWith("h|")){const t=i.slice(2).split(" ").filter(Boolean).map(e=>[...e].map(n=>{const s=n.charCodeAt(0)-44032;return[Math.floor(s/64)/127,s%64/63,1]}));return t.length?{strokes:t}:null}return null}const Pn=(i,t={})=>new Ue({color:i,side:Fe,...t}),ua=i=>{const t=new Oe;return t.setAttribute("position",new tn(new Float32Array(i.flat()),3)),t.computeVertexNormals(),t};function Xd(i=7,t="#b06c74",e="#fff4e4"){const n=new Xt,s=new Xt;n.add(s);const r=new ns;r.moveTo(-.5,.16),r.lineTo(.55,.16),r.lineTo(.4,0),r.lineTo(-.38,0),r.closePath(),s.add(new nt(new pr(r),Pn(t)));const a=new nt(new He(.02,.95),Pn("#8c6a66"));a.position.set(.02,.62,0),s.add(a),s.add(new nt(ua([[.05,.22,0],[.05,1.08,0],[.5,.22,0]]),Pn(e))),s.add(new nt(ua([[-.02,.24,0],[-.02,.92,0],[-.36,.24,0]]),Pn("#ffd9c2")));const o=new nt(new He(.9,.22),Pn("#fff0e0",{transparent:!0,opacity:.28}));return o.position.y=-.1,s.add(o),s.scale.setScalar(i),n.userData.update=l=>{s.rotation.z=Math.sin(l*.9+i)*.035,s.position.y=Math.sin(l*1.1+i)*.05*i*.2},n}function dM(){const i=new Xt,t=new ns;t.moveTo(-30,0),t.bezierCurveTo(-22,9,-10,13,0,11),t.bezierCurveTo(10,15,24,8,34,0),t.closePath(),i.add(new nt(new pr(t,16),Pn("#b99ab8")));const e=new ns;e.moveTo(10,0),e.bezierCurveTo(22,6,40,7,58,0),e.closePath();const n=new nt(new pr(e,12),Pn("#cfb4c6"));n.position.z=-2,i.add(n);const s=new nt(new He(2.6,14),Pn("#fff1e6"));s.position.set(-6,18,.5),i.add(s);const r=new nt(new He(2.6,3),Pn("#e58a7c"));r.position.set(-6,17,.6),i.add(r);const a=new nt(ua([[-8,25,.6],[-4,25,.6],[-6,28.5,.6]]),Pn("#c9706a"));i.add(a);const o=new nt(new Mn(3.2,20),Pn("#fff3b8",{transparent:!0,opacity:.8,blending:Kn,depthWrite:!1}));return o.position.set(-6,24,.8),i.add(o),i.userData.update=l=>{const c=.5+.5*Math.sin(l*1.3);o.material.opacity=.25+.6*c*c,o.scale.setScalar(.7+.8*c)},i}function Zc({cx:i=0,cy:t=6,cz:e=-30,rx:n=14,rz:s=6,speed:r=.22,ph:a=0,size:o=1}={}){const l=new Xt,c=Pn("#fffaf2"),u=Pn("#8b7a88"),h=new nt(new Me(.16,8,6),c);h.scale.set(.7,.6,2),l.add(h);const d=new nt(new Xn(.035,.14,6),Pn("#f0a45c"));d.rotation.x=-Math.PI/2,d.position.z=-.38,l.add(d);const f=[-1,1].map(g=>{const v=new Xt,m=new Xt;v.add(m),m.scale.x=g,m.add(new nt(ua([[0,0,-.16],[0,0,.14],[.62,0,-.1],[0,0,.14],[.62,0,.06],[.62,0,-.1]]),c));const p=new Xt;return p.position.x=.62,m.add(p),p.add(new nt(ua([[0,0,-.1],[0,0,.06],[.55,0,.1]]),u)),l.add(v),{piv:v,outer:p,s:g}});return l.scale.setScalar(o),l.userData.update=g=>{const v=g*r+a,m=i+Math.sin(v)*n,p=e+Math.cos(v)*s,y=Math.cos(v)*n,_=-Math.sin(v)*s;l.position.set(m,t+Math.sin(g*.5+a)*.5,p),l.rotation.set(0,Math.atan2(-y,-_),0),l.rotateZ(-.25);const x=Math.sin(g*.33+a*2)>.55?.25:1,A=Math.sin(g*5.2+a*3)*.55*x+.12;for(const E of f)E.piv.rotation.z=A*E.s,E.outer.rotation.z=A*.7-.15},l}function qd(i="#ea7458",t=.6,e=0){const n=new Xt,s=new Xt;n.add(s);const r=jt(i,{grain:26,grainAmt:.22,rim:.4,tint:"#b0527a"}),a=new nt(new Me(.1,16,10),r);a.scale.set(1.25,.55,.9),a.position.y=.075,a.castShadow=!0,Je(a,"#9a4a48",.006,20),s.add(a);const o=[-1,1].map(x=>{const A=new Xt;A.position.set(x*.045,.11,-.06);const E=new nt(new we(.008,.008,.06,6),r);E.position.y=.03,A.add(E);const b=new nt(new Me(.02,8,6),new Ue({color:"#3a2a34"}));b.position.y=.065,A.add(b);const R=new nt(new Me(.007,6,4),new Ue({color:"#ffffff"}));return R.position.set(.006,.073,-.014),A.add(R),s.add(A),A}),l=[-1,1].map(x=>{const A=new Xt;A.position.set(x*.11,.07,-.05);const E=new nt(new Ri(.014,.06,3,6),r);E.rotation.z=x*-1.1,E.position.set(x*.03,.015,0),A.add(E);const b=new nt(new Me(.036,10,8),r);return b.scale.set(1.25,.8,.7),b.position.set(x*.075,.04,-.01),b.castShadow=!0,Je(b,"#9a4a48",.005,20),A.add(b),s.add(A),{p:A,s:x}}),c=[];for(const x of[-1,1])for(let A=0;A<3;A++){const E=new Xt;E.position.set(x*.1,.06,-.02+A*.04);const b=new nt(new Ri(.008,.09,3,5),r);b.rotation.z=x*.95,b.position.set(x*.045,-.025,0),E.add(b),s.add(E),c.push({p:E,s:x,i:A})}let u=0,h=0,d=0,f=0,g=1+e,v=0,m=0,p=Math.random,y=0;const _=()=>{const x=p()*Math.PI*2,A=t*Math.sqrt(p());d=Math.cos(x)*A,f=Math.sin(x)*A*.7};return n.userData.poke=()=>{v=1,y=.35,g=Math.max(g,.6)},n.userData.worldPos=x=>(x.set(u,.08,h),s.parent.localToWorld(x)),n.userData.update=(x,A)=>{const E=Math.min(A,.1);if(y=Math.max(0,y-E),g>0)g-=E,g<=0&&_();else{const S=d-u,M=f-h,C=Math.hypot(S,M);if(C<.02)g=.8+2.6*p(),p()<.5&&(v=1);else{const U=.32*E;u+=S/C*Math.min(U,C),h+=M/C*Math.min(U,C);let N=Math.atan2(M,-S)*0+Math.atan2(-M,S);Math.abs(Math.atan2(Math.sin(N-m),Math.cos(N-m)))>Math.PI/2&&(N+=Math.PI),m+=Math.atan2(Math.sin(N-m),Math.cos(N-m))*Math.min(1,E*5)}}const b=g<=0?1:0;s.position.set(u,b*Math.abs(Math.sin(x*14))*.006+Math.sin(Math.PI*Math.min(1,y/.35))*.05,h),s.rotation.set(0,m,b*Math.sin(x*14)*.05);for(const S of c)S.p.rotation.z=b*Math.sin(x*16+S.i*2.1+(S.s>0?0:1.5))*.35;v=Math.max(0,v-E*.45);const R=Math.sin(Math.PI*Math.min(1,v*1.4))*.9;for(const S of l)S.p.rotation.z=S.s*(R*.9+Math.sin(x*2+S.s)*.06),S.p.position.y=.07+R*.03;for(const S of o)S.rotation.x=Math.sin(x*1.7+e)*.12+y*1.2},n}function fM(i=46){const t=document.createElement("canvas");t.width=t.height=32;const e=t.getContext("2d"),n=e.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,240,200,0.5)"),n.addColorStop(1,"rgba(255,230,180,0)"),e.fillStyle=n,e.fillRect(0,0,32,32);const s=new Float32Array(i*3),r=[];for(let l=0;l<i;l++)r.push([Math.random()*7-3.5,.25+Math.random()*2.3,-3.2+Math.random()*5.6,Math.random()*6.28,.4+Math.random()]);const a=new Oe;a.setAttribute("position",new tn(s,3));const o=new Uo(a,new No({map:new yn(t),size:.07,transparent:!0,opacity:.6,depthWrite:!1,blending:Kn,color:"#ffe6b0",sizeAttenuation:!0}));return o.frustumCulled=!1,o.userData.update=l=>{for(let c=0;c<i;c++){const u=r[c];s[c*3]=u[0]+Math.sin(l*.21*u[4]+u[3])*.5+l*.05*u[4]%1*.6,s[c*3+1]=u[1]+Math.sin(l*.33*u[4]+u[3]*2)*.22,s[c*3+2]=u[2]+Math.cos(l*.17*u[4]+u[3])*.4}a.attributes.position.needsUpdate=!0,o.material.opacity=.5+.12*Math.sin(l*.8)},o}const Eo={low:{label:"낮음",pixelRatio:1,shadow:1024,fps:30,map:512,msaa:0,finish:!1},mid:{label:"보통",pixelRatio:1.5,shadow:1024,fps:30,map:2048,msaa:0,finish:!0},high:{label:"높음",pixelRatio:2,shadow:2048,fps:60,map:2048,msaa:4,finish:!0}};function pM(){const i=new URLSearchParams(location.search).get("quality");if(Eo[i])return i;try{const e=sessionStorage.getItem("s5q");if(Eo[e])return e}catch{}return(matchMedia==null?void 0:matchMedia("(pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")?"mid":"high"}const mM=`
uniform sampler2D tScene; uniform vec2 uRes, uSun; uniform float uDpr, uPaper, uDof, uFocus, uDusk, uHor, uSkyK, uNight, uSink, uTime, uSunR; uniform vec3 uLamp0, uLamp1, uLamp2; uniform vec2 uSunD; uniform float uOX, uMoonX, uXDark;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
${fa}
void main(){
  vec2 px = gl_FragCoord.xy / uDpr;
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 w = (vec2(vnoise(vec3(px * 0.045, 1.0)), vnoise(vec3(px * 0.045, 7.0))) - 0.5) * uPaper;
  vec2 uvw = uv + w * 1.4 * uDpr / uRes;
  // 몰입감: 캐릭터가 있는 높이만 또렷하게, 먼 바다와 하늘, 화면 맨 앞은 부드럽게 흐림
  float far = smoothstep(0.14, 0.46, uv.y - uFocus), near = smoothstep(0.30, 0.55, uFocus - uv.y);
  float blur = uDof * max(far * 0.8, near * 0.45);
  vec3 c = texture2D(tScene, uvw).rgb;
  if (blur > 0.02) {
    vec2 rad = blur * 4.2 * uDpr / uRes; vec3 acc = c; 
    for (int i = 0; i < 12; i++) { float a = float(i) * 2.399963, rr = sqrt((float(i) + 0.5) / 12.0); acc += texture2D(tScene, uvw + vec2(cos(a), sin(a)) * rr * rad).rgb; }
    c = acc / 13.0;
    c = mix(c, mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.9) * 1.02 + vec3(0.008, 0.005, 0.003), far * uDof);     // 먼 곳은 살짝 옅게
  } else {
    // S7: 또렷한 곳은 살짝 선명하게(언샤프): 윤곽선과 질감이 뭉개지지 않게
    vec2 o1 = 1.2 * uDpr / uRes;
    vec3 nb = (texture2D(tScene, uvw + vec2(o1.x, 0.0)).rgb + texture2D(tScene, uvw - vec2(o1.x, 0.0)).rgb + texture2D(tScene, uvw + vec2(0.0, o1.y)).rgb + texture2D(tScene, uvw - vec2(0.0, o1.y)).rgb) * 0.25;
    c = max(c + (c - nb) * 0.55, vec3(0.0));
  }
  // S10 해가 바다 뒤로: 그림 속 해를 위에서부터 하늘빛으로 덮어 점점 내려가 사라지는 것처럼
  if (uSink > 0.001) {
    vec2 dS = (uv - uSunD) * vec2(uRes.x / uRes.y, 1.0); float dl = length(dS);
    float disc = 1.0 - smoothstep(uSunR * 1.05, uSunR * 1.9, dl);
    float line = uSunD.y + uSunR * 1.3 - uSink * uSunR * 2.6;           // 이 높이보다 위쪽은 이미 진 부분
    float gone = disc * smoothstep(line - 0.003, line + 0.003, uv.y) * step(uHor + 0.002, uv.y);
    vec3 skyL = texture2D(tScene, uvw + vec2(uSunR * 2.6 * uRes.y / uRes.x, 0.0)).rgb, skyR = texture2D(tScene, uvw - vec2(uSunR * 2.6 * uRes.y / uRes.x, 0.0)).rgb;
    c = mix(c, (skyL + skyR) * 0.5, gone);
    float bandSea = (1.0 - step(uHor, uv.y)) * exp(-abs(uv.x - uSunD.x) * 9.0);    // 바다에 비친 해길도 함께 흐려짐
    c = mix(c, c * 0.78, bandSea * uSink);
  }
  vec4 o = linearToOutputTexel(vec4(c, 1.0));
  float paper = 0.955 + 0.06 * fbm(vec3(px * 0.22, 2.0)) + 0.025 * (vnoise(vec3(px * 1.3, 4.0)) - 0.5);
  o.rgb *= mix(1.0, paper, uPaper * 0.8);
  // 채색 (S7: 색감은 유지하고 대비를 올림) — 어두운 곳을 더 깊게, 밝은 곳은 그대로, 채도 조금 더
  float lum = dot(o.rgb, vec3(0.3, 0.59, 0.11));
  o.rgb = mix(vec3(lum), o.rgb, 1.14);
  o.rgb = clamp((o.rgb - 0.045) / 0.955, 0.0, 1.0);                         // 검은 쪽 기준점을 내림(뿌연 막 걷어냄)
  o.rgb = mix(o.rgb, o.rgb * o.rgb * (3.0 - 2.0 * o.rgb), 0.48);           // S자 대비
  vec3 shadowTint = vec3(0.93, 0.9, 1.02), lightTint = vec3(1.03, 1.0, 0.95);  // 그늘은 살짝 보랏빛, 빛은 살짝 따뜻하게
  float l2 = dot(o.rgb, vec3(0.3, 0.59, 0.11));
  o.rgb *= mix(shadowTint, lightTint, smoothstep(0.2, 0.75, l2));
  float sunD = length((uv - uSun) * vec2(uRes.x / uRes.y, 1.0));
  o.rgb += vec3(1.0, 0.72, 0.42) * (0.10 * exp(-sunD * 2.4) + 0.08 * exp(-sunD * 7.0));
  // S9 공기 원근: 멀어질수록(화면 위쪽, 수평선 쪽) 채도를 조금씩 낮추고 하늘빛으로 살짝 옅게 — 부드러운 파스텔 느낌
  { float farK = smoothstep(uFocus + 0.04, uFocus + 0.42, uv.y); float lm = dot(o.rgb, vec3(0.3, 0.59, 0.11));
    o.rgb = mix(o.rgb, mix(vec3(lm), o.rgb, 0.62) * 0.96 + vec3(0.05, 0.045, 0.06), farK * 0.55); }
  // S8 노을: 머무는 시간이 길어질수록(uDusk 0→1) 하늘은 주황·분홍·보라로, 땅은 따뜻하고 낮게, 그늘은 보랏빛으로
  if (uDusk > 0.001) {
    float l3 = dot(o.rgb, vec3(0.3, 0.59, 0.11));
    float sky = smoothstep(uHor - 0.015, uHor + 0.06, uv.y) * uSkyK;
    float up = smoothstep(uHor, uHor + 0.5, uv.y);
    vec3 skyGrad = mix(mix(vec3(1.0, 0.6, 0.3), vec3(0.98, 0.5, 0.5), smoothstep(0.0, 0.45, up)), vec3(0.52, 0.42, 0.7), smoothstep(0.35, 1.0, up));
    vec3 skyC = skyGrad * (0.62 + 0.55 * l3);
    o.rgb = mix(o.rgb, skyC, sky * uDusk * 0.72);
    vec3 warm = o.rgb * mix(vec3(0.66, 0.56, 0.72), vec3(1.12, 0.84, 0.64), smoothstep(0.12, 0.8, l3));
    o.rgb = mix(o.rgb, warm, (1.0 - sky) * uDusk * 0.8);
    float band = exp(-abs(uv.y - uHor) * 22.0) * uSkyK;                       // 수평선 근처 바다에 노을빛 띠
    o.rgb += vec3(1.0, 0.5, 0.25) * band * 0.16 * uDusk;
    o.rgb += vec3(1.0, 0.45, 0.2) * 0.22 * exp(-sunD * 3.2) * uDusk;          // 해 주변이 붉게 번짐
  }
  // S10 밤바다: 푸르고 어둡게. 랜턴·파라솔 아래만 따뜻하게 밝음. 하늘엔 별이 하나둘, 달 하나
  if (uNight > 0.001) {
    vec3 day = o.rgb; float lmN = dot(o.rgb, vec3(0.3, 0.59, 0.11));
    vec3 nightC = lmN * vec3(0.30, 0.37, 0.62) + o.rgb * 0.10 + vec3(0.015, 0.02, 0.05);
    o.rgb = mix(o.rgb, nightC, uNight * 0.92);
    vec2 asp = vec2(uRes.x / uRes.y, 1.0);
    float p2 = uLamp2.z > 0.001 ? exp(-pow(length((uv - uLamp2.xy) * asp) / uLamp2.z, 2.0)) : 0.0;
    float p0 = exp(-pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z, 1e-3), 2.0)), p1 = exp(-pow(length((uv - uLamp1.xy) * asp) / max(uLamp1.z, 1e-3), 2.0));
    o.rgb = mix(o.rgb, day * vec3(1.05, 0.78, 0.52), clamp(p0 * 0.5 + p1 * 0.34 + p2 * 0.66, 0.0, 1.0) * uNight);
    /* S12: 밤에는 불빛(랜턴·모닥불·물범 둘레)에서 먼 바다와 하늘을 더 어둡게 */
    /* 밝은 둘레는 좁게, 어둠은 바깥에서 안쪽으로 부드럽게 (가우스 대신 완만한 꼬리로 그라데이션) */
    float halo = 1.0 / (1.0 + pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z * 1.0, 1e-3), 2.6));
    float keep = clamp(p0 * 1.0 + p1 * 0.35 + p2 * 1.0 + halo * 0.7, 0.0, 1.0);
    o.rgb *= 1.0 - uNight * 0.8 * (1.0 - keep);
    o.rgb = mix(o.rgb, o.rgb * vec3(0.82, 0.86, 1.08), uNight * (1.0 - keep) * 0.6);
    o.rgb *= 1.0 - uXDark * uNight * (1.0 - keep * 0.7);   /* 크리스마스: 밤을 더 어둡게 (눈이 잘 보이게) */
    /* 밤하늘은 깜깜하게: 하늘은 불빛과 상관없이 많이 어둡게, 먼 바다도 한 번 더 (별·달은 이 뒤에 더해져서 그대로 밝음) */
    { float skyM = smoothstep(uHor - 0.02, uHor + 0.05, uv.y) * uSkyK;
      o.rgb *= 1.0 - uNight * skyM * 0.75;
      o.rgb *= 1.0 - uNight * (1.0 - skyM) * 0.3 * (1.0 - keep); }
    float skyN = step(uHor + 0.006, uv.y);
    vec2 cellP = (px + vec2(uOX, 0.0)) / 22.0, cell = floor(cellP), f = fract(cellP);
    float hs = h21(cell), on = step(0.66, h21(cell + 9.1));
    vec2 sp = vec2(h21(cell + 1.3), h21(cell + 7.7)) * 0.8 + 0.1;
    float d = length(f - sp) * 22.0, sz = 0.7 + 1.5 * h21(cell + 3.3);
    float appear = smoothstep(hs, hs + 0.15, uNight * 1.15);
    float tw = 0.6 + 0.4 * sin(uTime * (1.2 + 2.5 * hs) + hs * 50.0);
    float star = on * appear * tw * (1.0 - smoothstep(0.0, sz, d)) * smoothstep(uHor + 0.01, uHor + 0.12, uv.y);
    o.rgb += vec3(1.0, 0.96, 0.86) * star * skyN;
    vec2 mc = vec2(uMoonX, min(uHor + 0.3, 0.86)); float md = length((uv - mc) * asp);
    float moon = (1.0 - smoothstep(0.028, 0.031, md)) * smoothstep(0.02, 0.026, length((uv - mc - vec2(0.012, 0.006)) * asp));   // 초승달
    o.rgb += (vec3(1.0, 0.95, 0.8) * moon * 0.9 + vec3(0.5, 0.55, 0.8) * exp(-md * 14.0) * 0.12) * uNight * skyN;
  }
  float v = length((uv - 0.5) * vec2(1.0, 0.9));
  o.rgb *= mix(vec3(1.0), vec3(0.74, 0.69, 0.82), smoothstep(0.42, 0.95, v));
  gl_FragColor = vec4(o.rgb, 1.0);
}`,Yi=new L(0,0,-.8);function gM(i,t=null){var ch,lh;const e=pM(),n=Eo[e],s=new ly({canvas:i,antialias:!1,powerPreference:"default"});s.setPixelRatio(Math.min(devicePixelRatio||1,n.pixelRatio)),s.shadowMap.enabled=!0,s.shadowMap.type=of,s.outputColorSpace=Ie,s.info.autoReset=!1;const r=s.getContext(),a=s.capabilities.isWebGL2&&(s.extensions.has("EXT_color_buffer_half_float")||s.extensions.has("EXT_color_buffer_float")),o=new Zr,l=new wn(40,1,.05,2e3);l.rotation.order="YXZ";const c=new wn(40,1,.05,2e3),u=T1(s,{mapW:n.map});o.add(u.sky,u.ground);const h=M1(Number(new URLSearchParams(location.search).get("seed"))||20261115),d=new n1("#efd2dc","#d9b08e",.9);o.add(d);const f=new Rd("#ffd6a8",1.35);f.position.set(1.6,4,-7.8),f.target.position.set(0,0,-.3),o.add(f.target),f.castShadow=!0,f.shadow.mapSize.set(n.shadow*2,n.shadow*2),Object.assign(f.shadow.camera,{left:-10,right:10,top:7,bottom:-7,near:1,far:22}),f.shadow.bias=-8e-4,f.shadow.normalBias=.02,f.shadow.radius=5,o.add(f);const g=new Rd("#fff0dc",1.3);g.position.set(-2.4,3.6,3.2),o.add(g);const v=new nt(new He(24,16),new Wy({color:"#5e2f4c",opacity:.58}));v.rotation.x=-Math.PI/2,v.position.set(0,.002,1),v.receiveShadow=!0,o.add(v);const m=new L(Yi.x+.05,0,Yi.z+.1),p=-2.25,y=nM(),_=!!y,x=D=>!!y&&y.has(D),A=x("mat")?sM():Yc(!0);A.scale.setScalar(1.12),A.position.set(m.x+.08,0,m.z+.08),A.rotation.y=.1,o.add(A);const E=new nt(new He(1.3,1.1),new Ue({map:y1(),transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.set(m.x,.03,m.z+.05),o.add(E);const b=D1(_?{shawlMap:rM()}:{});o.add(b.group);let R=null;const S=U1(b.group,{onCue:(D,B)=>R==null?void 0:R(D,B)});b.group.rotation.order="YXZ",b.group.position.set(m.x,.03,m.z),b.group.rotation.set(0,p,0);const M=_?ap():j1();b.bones.head.add(M);const C=_?aM(.265):X1(.265);C.position.set(0,.13,0),C.visible=!1,b.bones.head.add(C);const U=b.extras,N=J1(_);N.visible=!1,b.bones.spine.add(N);const H=iM();b.bones.head.add(H);const O={cap:!0,blanket:!1,headset:!1,glasses:!1,beard:x("beard")},X=()=>{M.visible=O.cap,C.visible=O.headset,U.blanket.visible=!1,N.visible=O.blanket,U.glasses.visible=O.glasses,H.visible=O.beard};X();let q=2.2;const W={group:b.group,head:b.bones.head,front:-1,update(D,B){S.update(B),q-=B,q<-.13&&(q=2.4+Math.random()*3.4+(Math.random()<.2?-2.1:0));const F=S.state.eyes>.5||q<0,ft=S.state.eyes<=.5||S.state.sleepy;for(const j of U.lids)j.visible=F,j.rotation.z=ft?Math.PI:0,j.position.y=ft?.178:.162;for(const j of U.eyes)j.visible=!F;U.mug.visible=!!S.state.show.mug,U.wine.visible=!!S.state.show.wine;{const j=S.state.blush||0;for(const Q of U.blushes)Q.material.opacity=.45+.5*j,Q.material.color.setRGB(.95,.63-.3*j,.63-.3*j),Q.scale.set(1+.45*j,.7+.35*j,1)}U.leaf.visible=!!S.state.show.leaf,U.skewer.visible=!!S.state.show.skewer}},pt=[W],xt=0;function ht(D){return O[D]=!O[D],X(),O[D]}const Dt=D=>S.play(D),kt=[],$=[],et=(D,B,F,ft,j,Q=1,Tt=null)=>(Tt!==null&&(D.rotation.y=Tt),o.add(D),kt.push({o:D,dxL:B,syL:F,dxP:ft,syP:j,sP:Q,s0:D.scale.x,y0:D.position.y}),D.userData.update&&$.push(D),D),yt=x("parasol")?qc("#d8463f","#fbf4ea","#3f8a63"):qc();yt.scale.setScalar(.86),o.add(yt);const mt=[];yt.traverse(D=>{D.userData.tip&&mt.push(D)});const Ot=O1();Ot.position.set(m.x+.5,.03,m.z+.22),Ot.scale.setScalar(1.25),o.add(Ot),$.push(Ot);const rt=V1();rt.position.set(m.x+.38,.02,m.z+.95),rt.scale.setScalar(.95),o.add(rt),$.push(rt);let gt=0,bt=0;const K=new Zr,ct=(()=>{const D=document.createElement("canvas");D.width=D.height=64;const B=D.getContext("2d"),F=B.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"rgba(255,240,200,1)"),F.addColorStop(.2,"rgba(255,200,120,.75)"),F.addColorStop(.5,"rgba(255,170,90,.22)"),F.addColorStop(1,"rgba(255,150,80,0)"),B.fillStyle=F,B.fillRect(0,0,64,64);const ft=new yn(D);return ft.colorSpace=Ie,ft})(),I=D=>{const B=new Fc(new uo({map:ct,transparent:!0,depthWrite:!1,depthTest:!1,blending:Kn,opacity:0}));return B.scale.setScalar(D),K.add(B),B},Bt=mt.map(()=>I(.3)),vt=I(.75),Ut=I(1.6),Mt=(D,B,F)=>{const ft=new Oe;ft.setAttribute("position",new tn(new Float32Array(D*3),3)),ft.setAttribute("aA",new tn(new Float32Array(D),1));const j=new Ln({uniforms:{map:{value:ct},uC:{value:new ie(F)},uS:{value:B},uH:{value:400}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Kn,vertexShader:"attribute float aA; varying float vA; uniform float uS, uH; void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aA > 0.003 ? uS * projectionMatrix[1][1] * uH / -mv.z : 0.0; }",fragmentShader:`uniform sampler2D map; uniform vec3 uC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(t.rgb * uC, t.a * vA); 
#include <colorspace_fragment>
}`}),Q=new Uo(ft,j);return Q.frustumCulled=!1,K.add(Q),Q},Zt=Mt(22,.12,"#e4ff9c"),It=Mt(46,.32,"#6fe6ff");_&&(Zt.visible=It.visible=!1);const P=Array.from({length:22},()=>({x:-3+Math.random()*6,y:.25+Math.random()*1.1,z:m.z-.8+Math.random()*2.6,ph:Math.random()*20,sp:.3+Math.random()*.5})),w=Array.from({length:46},(D,B)=>({i:B,ph:Math.random()*10,base:new L}));function Y(){if(!ne)return;const D=$t/ne.scale/2;w.forEach((B,F)=>{const ft=un.focusX-D*1.1+F/(w.length-1)*D*2.2,j=748+26*Math.sin(F*1.7)*Math.random();B.base.copy(vi(ft,j)).setY(.03)})}const it=new ie("#ffc874");et(F1(),255,812,150,828,.85);const lt=et($c(),545,880,168,985,.72,-.3);et(k1(),-600,776,-250,760,.35),et(Fd("#ef8466"),-470,935,-232,940,.85,.4);const st=[[-345,875,-190,870],[-330,992,-165,1e3],[250,975,160,1003],[395,890,205,885]],zt=["#f4a99c","#f6e3cf","#e5c3ea","#f7c9a8"],St=st.map(([D,B,F,ft],j)=>et(j===2?jc(zt[j]):Za(zt[j]),D,B,F,ft,.9,.6+j*1.7));St.forEach((D,B)=>{D.scale.setScalar(.9),kt[kt.length-St.length+B].s0=.9});const Ft=[[-560,870],[470,820],[-120,1e3],[600,960],[130,905]].map(([D,B],F)=>et(z1(.032+F%3*.01,F%2?"#a99486":"#bba59e"),D,B,D*.32,B+F%3*8,1,F));et(Od(16,.75),-735,1006,-232,1012,.7),et(Od(12,.6),748,1010,236,1016,.7,1.2);const me=et(qd("#e8694c",4,0),415,820,-150,806,.6),_t=et(qd("#f2a06a",3.5,2.3),300,860,-60,850,.42);_t.visible=!1;const Lt=et(G1(),-260,792,-120,786,1.1,.5);Lt.visible=!1,Lt.userData.y0=0;const Qt=et(H1(),-110,945,-40,952,1.5,.35);let te=null,Nt=null;if(_){const D=[];if(x("snow")&&(te=kd(new L(m.x,0,m.z)),o.add(te),$.push(te),Nt=kd(new L(m.x,0,m.z)),Nt.material.depthTest=!0,Nt.material.opacity=0,K.add(Nt),$.push(Nt)),x("snowman")&&et(Z1(),-215,935,-215,935,.85,-.25),x("tree")){const ft=et(K1(),-235,850,-235,850,.85,.2);D.push(...ft.userData.bulbs)}if(x("lights")){const ft=Q1(yt);D.push(...ft.userData.bulbs)}const B=D.map(ft=>{const j=I(.22);return j.material.color.set(ft.userData.col),j.material.depthTest=!0,j}),F=new L;$.push({userData:{update:ft=>{const j=Le.night;te&&(te.material.opacity=.95*(1-j),te.visible=j<.98,Nt.material.opacity=.9*j),D.forEach((Q,Tt)=>{var ae;const Kt=.7+.3*Math.sin(ft*2.1+Tt*1.7);(ae=Q.material.emissive)==null||ae.set(Q.userData.col).multiplyScalar(.25+.75*j*Kt),Q.getWorldPosition(F),B[Tt].position.copy(F),B[Tt].material.opacity=j*Kt})}}})}const xe=(()=>{const D=document.createElement("canvas");D.width=D.height=64;const B=D.getContext("2d");B.translate(32,32);const F=B.createRadialGradient(0,0,0,0,0,30);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.25,"rgba(255,246,214,0.55)"),F.addColorStop(1,"rgba(255,230,180,0)"),B.fillStyle=F,B.fillRect(-32,-32,64,64),B.fillStyle="rgba(255,255,255,0.95)";for(const j of[0,Math.PI/2])B.save(),B.rotate(j),B.beginPath(),B.moveTo(-30,0),B.quadraticCurveTo(0,2.5,30,0),B.quadraticCurveTo(0,-2.5,-30,0),B.fill(),B.restore();const ft=new yn(D);return ft.colorSpace=Ie,ft})(),le=St.map(()=>{const D=new Fc(new uo({map:xe,transparent:!0,depthWrite:!1,blending:Kn,opacity:0}));return D.scale.setScalar(.2),o.add(D),D}),Te=St.map(()=>0),z=Xd(7.5);z.position.set(-22,0,-125),o.add(z),$.push(z);const At=Xd(9,"#8f7aa6","#ffe9d6");At.position.set(30,0,-300),o.add(At),$.push(At);const tt=dM();tt.position.set(-58,0,-560),tt.scale.setScalar(1.35),o.add(tt),$.push(tt);const at=[Zc({cx:-6,cy:7,cz:-34,rx:15,rz:6,speed:.2,ph:0}),Zc({cx:6,cy:8.5,cz:-44,rx:18,rz:8,speed:-.16,ph:2.2,size:1.1}),Zc({cx:-2,cy:4.2,cz:-17,rx:7,rz:3,speed:.27,ph:4.1,size:.8})];for(const D of at)o.add(D),$.push(D);const Pt=fM(n.finish?46:24);o.add(Pt),$.push(Pt);const wt=new Xt;wt.visible=!1,o.add(wt);const ee=(D,B,F,ft=0,j=1)=>(D.position.x=B,D.position.z=F,D.rotation.y=ft,D.scale.setScalar(j),wt.add(D),D.userData.update&&$.push(D),D),Ne=(D,B="rgba(255,248,236,0.92)",F="#5a4034")=>{const[ft,j]=String(D).split(`
`),Q=document.createElement("canvas");Q.width=512,Q.height=j?210:112;const Tt=Q.getContext("2d"),Kt='"Gaegu", "Nanum Pen Script", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';Tt.font=`600 44px ${Kt}`;let ae=Tt.measureText(ft).width;j&&(Tt.font=`400 40px ${Kt}`,ae=Math.max(ae,Tt.measureText(j).width)),ae=Math.min(496,ae+56),Tt.fillStyle=B,Tt.beginPath(),Tt.roundRect(256-ae/2,14,ae,Q.height-28,42),Tt.fill(),Tt.fillStyle=F,Tt.textAlign="center",Tt.textBaseline="middle",Tt.font=`600 44px ${Kt}`,Tt.fillText(ft,256,j?60:58,450),j&&(Tt.font=`400 40px ${Kt}`,Tt.fillStyle="#7a6052",Tt.fillText(j,256,142,450));const Wt=new yn(Q);return Wt.colorSpace=Ie,Wt},Ke=[],be=[{x:m.x,z:m.z,mine:!0,seat:-1}],mn=[],On=[["바다의 뚜껑","파도 소리 들으면서 읽으니까 문장이 더 천천히 들어온다"],["작은 것들의 신","오늘은 스무 쪽. 내일 또 올게"],["어린 왕자","길들인다는 건 시간을 쓰는 일"],["달러구트 꿈 백화점","졸리지만 한 장만 더"],["모모","시간은 삶이고 삶은 마음속에 있다"],["긴긴밤","노을이 예뻐서 책을 잠깐 덮었다"]],Rs=(D,B,F,ft=.6,j)=>{const Q=new Fc(new uo({map:Ne(D,j),transparent:!0,depthTest:!1,depthWrite:!1}));return Q.scale.set(3.7,String(D).includes(`
`)?1.52:.81,1),Q.position.set(B,ft,F),Q.renderOrder=50,Q.userData.text=D,Q.userData.bg=j,wt.add(Q),Ke.push(Q),Q},Tr=[],ti=[],Fi=(D,B,F,ft,j=2.6)=>{const Q=new Ue({transparent:!0,depthWrite:!1,opacity:.85}),Tt=new nt(new He(j,j/3),Q);Tt.rotation.set(-Math.PI/2,0,ft),Tt.position.set(B,.006,F),Tt.renderOrder=2,wt.add(Tt);const Kt=()=>{var oe;const ae=document.createElement("canvas");ae.width=768,ae.height=256;const Wt=ae.getContext("2d");Wt.globalAlpha=.7,Wt.drawImage(la(D,an[0],"#fff0d8"),2,3),Wt.globalAlpha=1,Wt.drawImage(la(D,an[0],"#8a5644"),0,0),(oe=Q.map)==null||oe.dispose(),Q.map=new yn(ae),Q.map.colorSpace=Ie,Q.needsUpdate=!0};Kt(),Tr.push(Kt),ti.push(Tt)},pa=new Ue({color:"#7a4a3c",transparent:!0,opacity:.3,depthWrite:!1}),ma=new Mn(.07,10),mi=(D,B,F,ft)=>{const j=Math.round(Math.hypot(F-D,ft-B)/.32),Q=Math.atan2(F-D,ft-B);for(let Tt=0;Tt<=j;Tt++){const Kt=Tt/j,ae=Tt%2?1:-1,Wt=new nt(ma,pa);Wt.rotation.set(-Math.PI/2,0,Q),Wt.scale.set(.7,1.25,1),Wt.position.set(D+(F-D)*Kt+Math.cos(Q)*.09*ae+Math.sin(Kt*9)*.05,.005,B+(ft-B)*Kt-Math.sin(Q)*.09*ae),Wt.renderOrder=2,wt.add(Wt)}},Ps=[],Is=[[.35,1.5],[-.4,1.3],[.35,1.45],[.35,1.45],[.1,1.5],[.35,1.45]];[[-5.4,1.2,"#6fa8c9",.3,"소미 · 읽는 중"],[4.9,.4,"#f2c14e",-.4,"바다곰 · 읽는 중"],[-2.9,4,"#b98ad0",.8,null],[3.2,3.6,"#7cc4a0",-.2,"달빛 · 쉬는 중"],[8.2,2.6,"#ee8f78",.5,null],[-8.4,3.4,"#f0a8b8",-.6,null]].forEach(([D,B,F,ft,j],Q)=>{const Tt=ee(qc(F,"#fbeeda"),D,B,ft,.86);Tt.rotation.z=.08*(Q%2?1:-1),ee(Yc(),D+.9,B+.6,ft+.4,.9);const ae={o:ee(Q%2?jc():Za(zt[Q%6]),D-.5,B+1,Q,1),who:j?j.split(" ")[0]:"누군가",title:On[Q][0],text:On[Q][1]};mn.push(ae),be.push({x:D+.3,z:B+.4,mine:!1,seat:Q}),Q%3===0&&ee(B1(),D+1.7,B-.3,0,.9);const Wt=Rs(j||"",D,B-1.5,.6);Wt.visible=!!j,Ps.push({x:D,z:B,ry:ft,name:j,entry:ae,label:Wt,sample:{...ae},sand:null,at:Is[Q]})}),ee($c(),-6.6,4.4,.5,.9),ee($c(),6.3,4.6,-.8,.75),ee(Yc(),5.6,-.4+2.6,-.3,.9),ee(Za("#f7c9b6"),6.5,2.9,1,.9),ee(jc(),5,3,2,.8),be.push({x:5.7,z:2.6,mine:!1,seat:-1}),Rs("10분 전에 집에 갔어요",5.8,1.35,.6,"rgba(255,236,214,0.94)"),mi(6.2,2.9,10.5,5.6),mi(-5,1.9,-3.4,-.9),mi(3,3.2,1.6,5.8),mi(-8,4,-10.5,2),Fi("오늘도 수고했어",-3.3,1.9,.12),Fi("소미 다녀감",2.6,1.5,-.1,2),Fi("또 올게 바다야",-6.6,2.5,.2,2.4),Fi("한 장만 더",7.2,1,-.15,2);const Ar=(D,B)=>{var F;D.userData.text=B,(F=D.material.map)==null||F.dispose(),D.material.map=Ne(B,D.userData.bg),D.scale.y=B.includes(`
`)?1.52:.81,D.visible=!!B},ss=(D,B)=>{const F=[...String(D||"").replace(/\s+/g," ").trim()];return F.length>B?F.slice(0,B).join("")+"…":F.join("")};function Jo(D=[]){const B=D.length>0;ti.forEach(F=>{F.visible=!B}),Ps.forEach((F,ft)=>{const j=D[ft];if(F.person=j||null,F.sand&&(F.sand.visible=!1),!j){Object.assign(F.entry,F.sample),F.entry.o.visible=!0,Ar(F.label,B?"":F.name||"");return}const Q=j.shell;if(Ar(F.label,Q?`${ss(j.nick,12)}
${Q.title?"『"+ss(Q.title,10)+"』 ":""}${ss(Q.text||Q.title,Q.title?8:14)}`:ss(j.nick,12)),Q&&Object.assign(F.entry,{id:Q.id,who:j.nick,title:Q.title,text:Q.text,sample:!1}),F.entry.o.visible=!!Q,j.sand){if(!F.sand){const Tt=new Ue({transparent:!0,depthWrite:!1});F.sand=new nt(new He(2.3,2.3/3),Tt),F.sand.rotation.set(-Math.PI/2,0,F.ry*.2),F.sand.position.set(F.x+F.at[0],.007,F.z+F.at[1]),F.sand.renderOrder=2,wt.add(F.sand),F.sandCv=document.createElement("canvas"),F.sandCv.width=768,F.sandCv.height=256,Tt.map=new yn(F.sandCv),Tt.map.colorSpace=Ie}lM(F.sandCv,j.sand),F.sand.material.map.needsUpdate=!0,F.sand.visible=!0}})}[[-1.8,2.6],[1.4,4.3],[-4.2,3.1],[6.9,3.9],[-7.3,1.5],[9.2,4.4],[.6,5.4],[-9.4,4.9]].forEach(([D,B],F)=>ee(F%3?Za(zt[F%6]):Fd(F%2?"#f6b56a":"#e88aa0"),D,B,F*1.3,.85));const rs=new nt(new zo(1.25,1.36,48),new Ue({color:"#fff3c8",transparent:!0,opacity:.8,depthWrite:!1,blending:Kn}));rs.rotation.x=-Math.PI/2,rs.position.set(Yi.x,.012,Yi.z+.1),wt.add(rs),Rs("내 자리",Yi.x,Yi.z-1.7,.6,"rgba(255,255,255,0.96)"),(lh=(ch=document.fonts)==null?void 0:ch.ready)==null||lh.then(()=>setTimeout(()=>{Tr.forEach(D=>D()),Ke.forEach(D=>{D.material.map.dispose(),D.material.map=Ne(D.userData.text,D.userData.bg)})},300));let cn="seat",T=null;const V={k:0,b:0},J={x:m.x,z:m.z,mine:!0};function Z(D,B=null){cn=D,D==="focus"&&Object.assign(J,B||be[0]),D!=="bird"&&(ye.tx=0,ye.ty=0),D!=="focus"&&(ut.on=!1),T==null||T(D,J)}const k={pos:new L,pitch:0,fov:40,init:!1},dt={pos:new L,pitch:0,fov:40},ut={on:!1,onShell:null,onOther:null,noted:new Set,hover:-1},Vt=new li(1,1,{type:a?_r:Qn,samples:n.msaa});a||(Vt.texture.colorSpace=Ie);const Et={uOX:{value:0},uMoonX:{value:.2},tScene:{value:Vt.texture},uRes:{value:new ot},uDpr:{value:1},uPaper:{value:n.finish?1:0},uSun:{value:new ot(.7,.75)},uDof:{value:1},uFocus:{value:.35},uDusk:{value:0},uHor:{value:.6},uSkyK:{value:1},uNight:{value:0},uSink:{value:0},uTime:{value:0},uSunR:{value:.04},uLamp0:{value:new L},uLamp1:{value:new L},uSunD:{value:new ot(.65,.7)},uLamp2:{value:new L},uXDark:{value:_?.5:0}},se=new Zr,ce=new nt(new He(2,2),new Ln({uniforms:Et,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:mM}));ce.frustumCulled=!1,se.add(ce);const qt=new Lo;let $t=1,Jt=1,Gt=1,ne=null,Ht=0,Yt=0,Xe=0;const re={pos:new L,pitch:0,fov:40,f:1,d:5},ye={on:!1,x:0,y:0,tx:0,ty:0,k:0},gi=new $i(new L(0,1,0),0),gn=new Id,Oi=new ot,Ce=new L,ln=new L;function vi(D,B){const F=ne.tx+D*ne.scale,ft=ne.ty+B*ne.scale;return Oi.set(F/$t*2-1,-(ft/Gt)*2+1),gn.setFromCamera(Oi,c),gn.ray.intersectPlane(gi,Ce)?Ce.clone():new L}function Be(D){return ln.copy(D).project(l),[(ln.x+1)/2*Jt,(1-ln.y)/2*Gt]}function ei(D){return ln.copy(D).project(c),[((ln.x+1)/2*$t-ne.tx)/ne.scale,((1-ln.y)/2*Gt-ne.ty)/ne.scale]}function Bn(){Jt=i.clientWidth||innerWidth,Gt=i.clientHeight||innerHeight,$t=Math.max(Jt,Yt||0),Xe=Math.max(0,Math.min($t-Jt,Xe)),s.setSize(Jt,Gt,!1);const D=s.getPixelRatio();Vt.setSize(Math.round(Jt*D),Math.round(Gt*D)),Et.uRes.value.set(Math.round(Jt*D),Math.round(Gt*D)),Et.uDpr.value=D,ne=u.layout($t,Gt,D);const B=ne.scale,F=Gt/2,ft=ne.portrait?178:205,j=.3,Q=ne.horizonFrac*Gt;Et.uHor.value=1-ne.horizonFrac;const Tt=Math.min(805,ne.stageBottom-.2*(ne.stageBottom-ne.stageTop)),Kt=ne.ty+Tt*B,ae=F-Q,Wt=(Kt-F)/ae,oe=(-(Wt+1)+Math.sqrt((Wt+1)**2+4*Wt*j*j))/(2*Wt*j),Ve=ae/oe,ue=Ve/(ft*B),Ge=j*ue;re.pitch=Math.atan(oe),re.f=Ve,re.d=ue,re.fov=Qe.radToDeg(2*Math.atan(Gt/2/Ve)),re.pos.set(0,Ge,ue+Yi.z-.36),c.fov=re.fov,c.aspect=$t/Gt,c.position.copy(re.pos),c.rotation.order="YXZ",c.rotation.set(-re.pitch,0,0),c.updateProjectionMatrix(),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),u.setRef(new ve().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),ne.feetStage=Tt,ne.camY=Ge,ne.camDist=ue;const xi=$t/B/2,ki=ne.stageBottom,Lr=un.focusX,zi=Qe.clamp((xi-237)/360,0,1),ke=Qe.lerp;for(const $e of kt){const uh=vi(Lr+ke($e.dxP,$e.dxL,zi),Math.min(ke($e.syP,$e.syL,zi),ki+4));$e.o.position.set(uh.x,$e.y0,uh.z),$e.o.scale.setScalar($e.s0*ke($e.sP,1,zi)),$e.o.userData.s0=$e.o.scale.x}yt.position.set(ke(-.5,-.92,zi),0,Yi.z-.42),Cr(),Hu(!0),Y==null||Y()}function Cr(){if(!ne)return;const D=ne.scale;u.setOffset(Xe),Et.uOX.value=Xe,Et.uMoonX.value=(($t-Jt)/2+.2*Jt-Xe)/Jt,Et.uSun.value.set((ne.tx+1e3*D-Xe)/Jt,1-(ne.ty+232*D)/Gt),Et.uSunR.value=30*D/Gt,Et.uSunD.value.set((ne.tx+1e3*D-Xe)/Jt,1-(ne.ty+338*D)/Gt)}let Rr=0;function Hu(D){var ue;const B=ye.k,F=ye.x*B,ft=ye.y*B,j=(1-B)*(ne.portrait?.035:.07),Q=F*.95+Math.sin(Ht*.21)*j,Tt=(ft<0?-ft*1:-ft*.45)+.25*B+(Math.sin(Ht*.13+1)*.5+.5)*j,Kt=Math.atan2(Q,re.d)*.18,ae=1+.08*B,Wt=$t/Gt>1?1:0,oe=Qe.radToDeg(2*Math.atan(Math.tan(Qe.degToRad(re.fov)/2)/ae));if(cn==="bird")dt.pos.set(ye.x*(Wt?4.5:6.5),Wt?13.5:15,3.4+ye.y*3.2),dt.pitch=-1.32,dt.fov=Wt?52:64;else if(cn==="focus"){const Ge=Jt/Gt<.8,xi=Ge?6.4:Wt?4.3:5.6,ki=Ge?4.2:Wt?3.3:3.6;dt.fov=Ge?52:Wt?44:54,dt.pitch=-.93;const Lr=$t>Jt+.5?(Xe+Jt/2)/$t*2-1:0,zi=Lr*Math.tan(Qe.degToRad(dt.fov)/2)*($t/Gt)*Math.hypot(xi,ki+.4);dt.pos.set(J.x-zi,xi,J.z+ki)}else dt.pos.set(re.pos.x+Q,re.pos.y-.1*Math.max(0,Tt),re.pos.z-Tt),dt.pitch=-re.pitch,dt.fov=oe;if(!k.init||D===!0)k.pos.copy(dt.pos),k.pitch=dt.pitch,k.fov=dt.fov,k.init=!0;else{const Ge=Math.min(1,Rr*3.2);k.pos.lerp(dt.pos,Ge),k.pitch+=(dt.pitch-k.pitch)*Ge,k.fov+=(dt.fov-k.fov)*Ge}l.fov=k.fov,l.aspect=$t/Gt,l.position.copy(k.pos);const Ve=Qe.clamp((-k.pitch-re.pitch)/.5,0,1);l.rotation.set(k.pitch,Kt*(1-Ve),0),$t>Jt+.5?l.setViewOffset($t,Gt,Xe,0,Jt,Gt):(ue=l.view)!=null&&ue.enabled&&l.clearViewOffset(),l.updateProjectionMatrix(),l.updateMatrixWorld(),V.k=Ve,V.b=Qe.clamp((-k.pitch-1)/.3,0,1),u.setSky(-(re.f*Math.tan(Kt))/ne.scale,ae)}addEventListener("resize",Bn),Bn();let as=null,ga=null;const Wu=new Id,Xu=new ot;i.addEventListener("pointerup",D=>{var j;if(!ga||Math.hypot(D.clientX-ga.x,D.clientY-ga.y)>8)return;const B=i.getBoundingClientRect();Xu.set((D.clientX-B.left)/B.width*2-1,-((D.clientY-B.top)/B.height)*2+1),Wu.setFromCamera(Xu,l);const F=D.clientX-B.left,ft=D.clientY-B.top;if(cn==="bird"){if(!Wu.ray.intersectPlane(gi,Ce))return;let Q=null,Tt=2.6;for(const Kt of be){const ae=Math.hypot(Ce.x-Kt.x,Ce.z-Kt.z);ae<Tt&&(Tt=ae,Q=Kt)}Q&&Z("focus",Q);return}if(cn==="seat"){const Q=Yu(F,ft);(j=ut.onTap)==null||j.call(ut,F,ft,!!Q),Q&&Q.fire();return}if(cn==="focus"){let Q=null,Tt=56;St.forEach((Kt,ae)=>{const[Wt,oe]=Be(Kt.position),Ve=Math.hypot(Wt-F,oe-ft);Ve<Tt&&(Tt=Ve,Q=()=>{var ue;return(ue=ut.onShell)==null?void 0:ue.call(ut,ae)})}),mn.forEach(Kt=>{if(!Kt.o.visible)return;const[ae,Wt]=Be(Kt.o.position),oe=Math.hypot(ae-F,Wt-ft);oe<Tt&&(Tt=oe,Q=()=>{var Ve;return(Ve=ut.onOther)==null?void 0:Ve.call(ut,Kt)})}),Q==null||Q()}});const _i=new es,qu=new es,Ko=new L;function Up(D,B=46){_i.makeEmpty(),D.updateWorldMatrix(!0,!0);const F=Wt=>{if(!(!Wt.visible||Wt.userData.noHit)){Wt.isMesh&&Wt.geometry&&(Wt.geometry.boundingBox||Wt.geometry.computeBoundingBox(),qu.copy(Wt.geometry.boundingBox).applyMatrix4(Wt.matrixWorld),_i.union(qu));for(const oe of Wt.children)F(oe)}};F(D);let ft=1/0,j=1/0,Q=-1/0,Tt=-1/0;if(_i.isEmpty()){const[Wt,oe]=Be(Ko.setFromMatrixPosition(D.matrixWorld));ft=Q=Wt,j=Tt=oe}else for(let Wt=0;Wt<8;Wt++){Ko.set(Wt&1?_i.max.x:_i.min.x,Wt&2?_i.max.y:_i.min.y,Wt&4?_i.max.z:_i.min.z);const[oe,Ve]=Be(Ko);ft=Math.min(ft,oe),Q=Math.max(Q,oe),j=Math.min(j,Ve),Tt=Math.max(Tt,Ve)}const Kt=Math.max(6,(B-(Q-ft))/2),ae=Math.max(6,(B-(Tt-j))/2);return{x0:ft,y0:j,x1:Q,y1:Tt,px:Kt,py:ae,area:Math.max(1,(Q-ft)*(Tt-j)),cx:(ft+Q)/2,cy:(j+Tt)/2}}function Fp(){const D=[],B=(F,ft,j={})=>D.push({...Up(F),fire:ft,...j});St.forEach((F,ft)=>B(F,()=>{var j;Te[ft]=1,(j=ut.onShell)==null||j.call(ut,ft)},{shell:ft}));for(const F of[me,_t])F.visible&&B(F,()=>{var Q;const[ft,j]=Be(F.userData.worldPos(Cn));F.userData.poke(),(Q=ut.onCrab)==null||Q.call(ut,ft,j,F===_t)});return Qt.visible&&B(Qt,()=>{var F;return(F=ut.onNotebook)==null?void 0:F.call(ut)}),Lt.visible&&B(Lt,()=>{var F;return(F=ut.onBottle)==null?void 0:F.call(ut)}),ut.onCastle&&B(lt,()=>{var F;return(F=ut.onCastle)==null?void 0:F.call(ut)}),D}function Yu(D,B){let F=null,ft=1/0;for(const j of Fp()){const Q=D>=j.x0&&D<=j.x1&&B>=j.y0&&B<=j.y1;if(!(D>=j.x0-j.px&&D<=j.x1+j.px&&B>=j.y0-j.py&&B<=j.y1+j.py))continue;const Kt=(Q?0:1e9)+(Q?j.area:Math.hypot(D-j.cx,B-j.cy));Kt<ft&&(ft=Kt,F=j)}return F}i.addEventListener("pointermove",D=>{if(D.pointerType!=="mouse"||cn!=="seat"){ut.hover=-1;return}const B=i.getBoundingClientRect(),F=Yu(D.clientX-B.left,D.clientY-B.top);ut.hover=F&&F.shell!=null?F.shell:-1,i.style.cursor=F?"pointer":""}),i.addEventListener("pointerdown",D=>{var B;ga={x:D.clientX,y:D.clientY},cn==="bird"&&(as={x:D.clientX,y:D.clientY,tx:ye.tx,ty:ye.ty},(B=i.setPointerCapture)==null||B.call(i,D.pointerId))}),i.addEventListener("pointermove",D=>{if(!as)return;const B=Math.min($t,Gt)*.9;ye.tx=Qe.clamp(as.tx-(D.clientX-as.x)/B*2,-1,1),ye.ty=Qe.clamp(as.ty+(D.clientY-as.y)/B*2,-1,1)});const $u=()=>{as=null};i.addEventListener("pointerup",$u),i.addEventListener("pointercancel",$u);function Op(D){ye.on=D,D||(ye.tx=0,ye.ty=0)}let kn=null;const ju=1.6;function Bp(){const D=$t/ne.scale/2,B=Qe.clamp((D-237)/360,0,1),F=Qe.lerp(300,400,B);return{cx:un.focusX+Qe.lerp(-5,-40,B),cy:Qe.lerp(950,946,B),w:F,h:F/3*ju}}const Ju=(D,B)=>up(D,B,768,256*ju|0);function kp(D,{instant:B=!1,delay:F=.7}={}){kn&&kn.drawn>0&&(kn.erasing={mask:Ju(kn.spec,1),box:kn.box,left:4});const ft=Bp(),j=kn==null?void 0:kn.erasing;return kn={spec:D,box:ft,p:B?1:0,wait:B?Ht<1?1-Ht:0:F,dur:D.strokes?2:1.7,drawn:0,erasing:j,instant:B},kn}function zp(D){const B=kn;if(!(!B||!tc)){if(B.erasing&&B.erasing.left>0){const F=B.erasing;u.stamp(F.mask,F.box.cx,F.box.cy,F.box.w,F.box.h,.3,!0),F.left--;return}if(B.wait>0){B.wait-=D;return}B.drawn>=1||(B.p=B.instant?1:Math.min(1,B.p+D/B.dur),(B.p-B.drawn>.035||B.p>=1)&&(u.stamp(Ju(B.spec,B.p),B.box.cx,B.box.cy,B.box.w,B.box.h,1),B.drawn=B.p))}}const Zo=new li(256,256);Zo.texture.colorSpace=Ie;const Qo=new wn(24,1,.1,30),Ku=new Uint8Array(256*256*4),Vp=new ie("#cfe7ea"),os=new L;function Gp(D){const B=pt[xt],F=B.group.rotation.y,ft=B.front,j=Math.sin(F)*ft,Q=Math.cos(F)*ft,Tt=B===W;B.head.getWorldPosition(os),Qo.position.set(os.x+j*2.6+Q*.2,os.y+(Tt?.22:.02),os.z+Q*2.6-j*.2),Qo.lookAt(os.x,os.y+(Tt?.16:-.06),os.z);const Kt=o.children.map(oe=>oe.visible);o.children.forEach(oe=>{!oe.isLight&&oe!==pt[xt].group&&(oe.visible=!1)});const ae=o.background;o.background=Vp,s.setRenderTarget(Zo),s.render(o,Qo),s.setRenderTarget(null),o.background=ae,o.children.forEach((oe,Ve)=>{oe.visible=Kt[Ve]}),s.readRenderTargetPixels(Zo,0,0,256,256,Ku);const Wt=D.createImageData(256,256);for(let oe=0;oe<256;oe++)Wt.data.set(Ku.subarray((255-oe)*1024,(256-oe)*1024),oe*1024);D.putImageData(Wt,0,0)}function Hp(D="파도서재"){const B=document.createElement("canvas");B.width=512,B.height=128;const F=B.getContext("2d");F.clearRect(0,0,512,128),F.font='700 84px "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',F.textAlign="center",F.textBaseline="middle",F.lineJoin="round",F.lineWidth=9,F.strokeStyle="rgba(0,0,0,0.55)",F.strokeText(D,256,68),F.fillStyle="#000",F.fillText(D,256,68);const ft=$t/ne.scale/2,j=ft<420,Q=j?ft*.55:360,Tt=j?un.focusX-ft+Q/2+14:un.focusX-330,Kt=735;return u.stamp(B,Tt,Kt,Q,Q/4,1),{cx:Tt,cy:Kt,w:Q,h:Q/4}}let tc=!1,Zu=14,Qu=0,Ls=1,th=1;const Cn=new L;function Wp(){const D=document.createElement("canvas");D.width=512,D.height=256;const B=D.getContext("2d");B.fillStyle="rgba(0,0,0,0.85)";for(let Tt=0;Tt<15;Tt++){const Kt=Tt/14,ae=480-Kt*400-Math.sin(Kt*3)*30,Wt=236-Kt*190+Math.sin(Kt*5)*6,oe=Tt%2?1:-1;B.save(),B.translate(ae+oe*5,Wt+oe*6),B.rotate(-.6-Kt*.3+oe*.25),B.beginPath(),B.ellipse(0,0,9,5,0,0,6.3),B.fill(),B.restore()}const F=$t/ne.scale/2,ft=Qe.clamp((F-237)/360,0,1);u.stamp(D,un.focusX+Qe.lerp(120,390,ft),915,Qe.lerp(260,520,ft),Qe.lerp(180,230,ft),.8);const j=document.createElement("canvas");j.width=j.height=128;const Q=j.getContext("2d");Q.strokeStyle="rgba(0,0,0,0.95)",Q.lineWidth=9,Q.lineCap="round",Q.lineJoin="round",Q.beginPath(),Q.moveTo(64,108),Q.bezierCurveTo(8,66,20,18,64,44),Q.bezierCurveTo(108,18,120,66,64,108),Q.stroke(),u.stamp(j,un.focusX+Qe.lerp(-120,-250,ft),792,84,52,1)}const ni=Number(new URLSearchParams(location.search).get("timescale"))||1,eh=Number(new URLSearchParams(location.search).get("dusk")),nh=Number(new URLSearchParams(location.search).get("night")),Le={start:performance.now(),minutes:10,forced:Number.isFinite(eh)&&new URLSearchParams(location.search).has("dusk")?eh:null,v:0,night:0,sink:0,nightForced:Number.isFinite(nh)&&new URLSearchParams(location.search).has("night")?nh:null};let cs=null,ec=-1,Pr=0;const Bi={sun:new ie("#ffd6a8"),sunD:new ie("#ff9a5c"),fill:new ie("#fff0dc"),fillD:new ie("#e9b2b8"),sky:new ie("#efd2dc"),skyD:new ie("#d9a0b8"),night:new ie("#8fa2d8")},Ds=new L;function Xp(){var Wt,oe,Ve;const D=(performance.now()-Le.start)/6e4,B=ue=>(ue=Math.min(1,Math.max(0,ue)),ue*ue*(3-2*ue));if(Le.to!==void 0){const ue=(Wt=Le.nightForced)!=null?Wt:Le.night,Ge=Rr/7,xi=ue+Math.max(-Ge,Math.min(Ge,Le.to-ue));Le.nightForced=xi,xi===Le.to&&(Le.to=void 0)}let F=(oe=Le.nightForced)!=null?oe:B((D-11)/8),ft=Le.nightForced!==null?Math.min(1,Le.nightForced*3):B((D-10)/4);const j=F>0?1:(Ve=Le.forced)!=null?Ve:Math.min(1,D/Le.minutes),Q=j*j*(3-2*j);Le.v=Q,Le.night=F,Le.sink=ft,Et.uDusk.value=Q*(1-F*.6),Et.uNight.value=F,Et.uSink.value=ft,Et.uTime.value=Ht;const Tt=F;for(let ue=0;ue<mt.length;ue++)mt[ue].material.emissive.copy(it).multiplyScalar(Tt*.9),mt[ue].getWorldPosition(Cn),Bt[ue].position.copy(Cn),Bt[ue].material.opacity=Tt*(.75+.25*Math.sin(Ht*2.3+ue));Ot.userData.setOn(B((F-.15)/.3)),Ot.userData.glowAt.getWorldPosition(Cn),vt.position.copy(Cn),vt.material.opacity=B((F-.15)/.3)*(.85+.15*Math.sin(Ht*7.3));{const[ue,Ge]=Be(Cn);Et.uLamp0.value.set(ue/Jt,1-Ge/Gt,.32*Math.min(1,Gt/$t*1.6,Jt/Gt*1.15))}{Cn.set(yt.position.x,1.3,yt.position.z);const[ue,Ge]=Be(Cn);Et.uLamp1.value.set(ue/Jt,1-Ge/Gt,.42*Math.min(1,Gt/$t*1.6,Jt/Gt*1.15))}F<.25&&(gt=0),bt+=(gt-bt)*Math.min(1,Rr*1.5),rt.userData.setOn(bt),rt.userData.glowAt.getWorldPosition(Cn),Ut.position.copy(Cn),Ut.material.opacity=bt*(.36+.1*Math.sin(Ht*9.1)*Math.sin(Ht*3.7));{const[ue,Ge]=Be(Cn);Et.uLamp2.value.set(ue/Jt,1-Ge/Gt,.5*Math.min(1,Gt/$t*1.6,Jt/Gt*1.15)*bt)}{const ue=Zt.geometry.attributes.position.array,Ge=Zt.geometry.attributes.aA.array,xi=B((F-.5)/.4);P.forEach((ke,$e)=>{ue[$e*3]=ke.x+Math.sin(Ht*ke.sp+ke.ph)*.5,ue[$e*3+1]=ke.y+Math.sin(Ht*ke.sp*1.7+ke.ph*2)*.2,ue[$e*3+2]=ke.z+Math.cos(Ht*ke.sp*.8+ke.ph)*.4,Ge[$e]=xi*Math.max(0,Math.sin(Ht*1.3+ke.ph*3))**2});const ki=It.geometry.attributes.position.array,Lr=It.geometry.attributes.aA.array,zi=B((F-.4)/.4)*(.25+.75*(Ir.wash||0));w.forEach((ke,$e)=>{ki[$e*3]=ke.base.x,ki[$e*3+1]=ke.base.y,ki[$e*3+2]=ke.base.z,Lr[$e]=zi*(.5+.5*Math.sin(Ht*3+ke.ph))});for(const ke of[Zt,It])ke.geometry.attributes.position.needsUpdate=!0,ke.geometry.attributes.aA.needsUpdate=!0,ke.material.uniforms.uH.value=s.domElement.height*.5}Pr+=((F>.4?1:0)-Pr)*Math.min(1,Rr*2.5),U.shawl.visible=Pr>.02,U.shawl.scale.setScalar(.85+.15*Pr),U.shawl.position.y=(1-Pr)*.12;const Kt=F>.4?2:F>.02?1:0;if(Kt!==ec){const ue=ec;ec=Kt,ue>=0?cs==null||cs(Kt,F):cs==null||cs(Kt,F,!0)}va==null||va(F);{const ue=F<.3;z.visible=At.visible=ue;for(const Ge of at)Ge.visible=ue}if(f.color.copy(Bi.sun).lerp(Bi.sunD,Q),f.intensity=(1.35-.25*Q)*(1-.85*F),g.color.copy(Bi.fill).lerp(Bi.fillD,Q).lerp(Bi.night,F),g.intensity=(1.3-.45*Q)*(1-.5*F),d.color.copy(Bi.sky).lerp(Bi.skyD,Q).lerp(Bi.night,F),d.intensity=(.9-.2*Q)*(1-.45*F),l.getWorldDirection(Ds),Ds.y=0,Ds.lengthSq()<1e-6){Et.uHor.value=9;return}Ds.normalize(),Cn.set(l.position.x+Ds.x*1500,0,l.position.z+Ds.z*1500);const[,ae]=Be(Cn);Et.uHor.value=1-ae/Gt}const qp=D=>{Le.forced=D},Yp=D=>{Le.nightForced=D};let va=null;const ih={paused:!1};let nc=performance.now(),sh=0,ic=null,_a=0,sc=nc,rh=0,ah=0,rc=0,Ir=h.at(0);const xa={calls:0,triangles:0};function oh(D){if(requestAnimationFrame(oh),D-sh<1e3/n.fps-2)return;const B=performance.now(),F=ih.paused?0:Math.min(.1,(D-nc)/1e3)*ni;nc=D,sh=D,Ht+=F,ye.x+=(ye.tx-ye.x)*Math.min(1,F/ni*4.5),ye.y+=(ye.ty-ye.y)*Math.min(1,F/ni*4.5),ye.k+=((ye.on?1:0)-ye.k)*Math.min(1,F/ni*3.5),Rr=F/ni,Hu(),Ir=h.at(Ht),pt[xt].update(Ht,F),Ht>Zu&&cn==="seat"&&!S.current&&(Zu=Ht+22+Math.random()*20,Dt(Math.random()<.8?"page":"sea"));for(const j of $)j.userData.update(Ht,F);if(yt.userData.top.rotation.z=Math.sin(Ht*.7)*.012,yt.userData.top.rotation.x=Math.sin(Ht*.53+1)*.01,!tc&&Ht>.6&&(tc=!0,Wp()),wt.visible=V.k>.03,wt.visible){for(const j of Ke)j.material.opacity=V.b;rs.material.opacity=(.55+.3*Math.sin(Ht*2.4))*V.b,rs.scale.setScalar(1+.04*Math.sin(Ht*2.4))}const ft=cn==="focus"?1:0;Ls+=((cn==="focus"&&J.mine?.28:1)-Ls)*Math.min(1,F/ni*3),Math.abs(Ls-th)>.005&&(th=Ls,yt.userData.top.traverse(j=>{j.material&&!j.userData.isOutline&&(j.material.transparent=Ls<.99,j.material.opacity=Ls)})),mn.forEach((j,Q)=>{j.o.position.y=ft*Math.abs(Math.sin(Ht*3+Q*1.7))*.04}),Et.uDof.value+=((cn==="seat"?1:cn==="focus"?.35:0)-Et.uDof.value)*Math.min(1,F/ni*3);{const[,j]=Be(Cn.set(m.x,.55,m.z));Et.uFocus.value=1-j/Gt}if(St.forEach((j,Q)=>{var Ve;const Tt=(Ve=j.userData.y0)!=null?Ve:j.userData.y0=j.position.y;Te[Q]=Math.max(0,Te[Q]-F/ni*1.6);const Kt=Te[Q]>0?Math.sin(Math.PI*(1-Te[Q])):0;j.position.y=Tt+Kt*.12,j.rotation.z=Kt*.35;const ae=(Ht*.42+Q*.29)%1,Wt=Math.max(0,Math.sin(Math.PI*Math.min(1,ae/.22))),oe=le[Q];oe.position.set(j.position.x+.06,j.position.y+.14*j.scale.x/.9,j.position.z),oe.material.opacity=cn==="bird"?0:(ae<.22?Wt:0)*(ut.noted.has(Q)?1:.85)+(ut.hover===Q?.6:0),oe.scale.setScalar(.16+.12*Wt+(ut.hover===Q?.08:0)),oe.material.rotation=Ht*.6+Q,j.scale.setScalar(j.userData.s0),ut.hover===Q&&j.scale.multiplyScalar(1.12)}),zp(F/ni),Xp(),t!=null&&t.ready&&(Qu+=F)>.2&&(Qu=0,t.setWash(Ir.wash)),s.info.reset(),u.update(Ht,F,Ir,ni),s.setRenderTarget(Vt),s.render(o,l),s.setRenderTarget(null),s.render(se,qt),Le.night>.01){const j=s.autoClear;s.autoClear=!1,s.render(K,l),s.autoClear=j}xa.calls=s.info.render.calls,xa.triangles=s.info.render.triangles,r.flush(),rc+=performance.now()-B,_a++,ic===null&&u.ready.done&&(ic=Math.round(D),setTimeout($p,2500)),D-sc>=1e3&&(rh=Math.round(_a*1e3/(D-sc)),ah=+(rc/_a).toFixed(1),_a=0,rc=0,sc=D)}function $p(){var D;try{const B=[];o.traverse(ft=>{ft.visible||(B.push(ft),ft.visible=!0)});const F=s.compileAsync?s.compileAsync(o,l):(s.compile(o,l),null);s.compile(K,l);for(const ft of B)ft.visible=!1;(D=F==null?void 0:F.catch)==null||D.call(F,()=>{})}catch{}}return requestAnimationFrame(oh),{setVirtual(D){Math.round(D)!==Math.round(Yt)&&(Yt=D,Xe=(Math.max(Jt,D)-Jt)/2,Bn())},setOffsetX(D){Xe=Math.max(0,Math.min($t-Jt,D)),Cr()},get offsetX(){return Xe},get virtualSize(){return[$t,Jt,Gt]},setView:Z,get view(){return cn},set onView(D){T=D},pick:ut,writeSand:kp,renderMirror:Gp,toggleItem:ht,worn:O,act:Dt,motion:S,ctl:ih,set onCue(D){R=D},get sandWriting(){return kn},setDusk:qp,get dusk(){return Le.v},setNight:Yp,get night(){return Le.night},set onNight(D){cs=D},set onNightLevel(D){va=D},setKind:D=>b.setKind(D),get kind(){return b.kind},objects2:{lantern:Ot,tips:mt,fire:rt,bottle:Lt,castle:lt,crab2:_t},setNightTarget:D=>{Le.to=D,Le.nightForced===null&&(Le.nightForced=Le.night),D===0&&(Le.forced=0)},setFire:D=>(gt=D&&Le.night>.25?1:0,gt===1),get fireOn(){return gt===1},showBottle:D=>{Lt.visible=D},get bottleVisible(){return Lt.visible},showNotebook:D=>{Qt.visible=D},get notebook(){return Qt},otherShells:mn,setPeople:Jo,seatPerson:D=>{var B;return((B=Ps[D])==null?void 0:B.person)||null},setCastleLevel:(D,B)=>lt.userData.setLevel(D,B),addCrabFriend:()=>{_t.visible=!0},Q:n,qName:e,renderer:s,camera:l,refCam:c,beach:u,look:ye,setLook:Op,stampTest:Hp,groundFromStage:vi,screenOf:Be,stageOf:ei,objects:{crab:me,shells:St,pebbles:Ft,parasol:yt,seal:b},xmas:_,motion:S,get layoutInfo(){return ne},get wave(){return Ir},get simT(){return Ht},stats:()=>({fps:rh,workMs:ah,calls:xa.calls,triangles:xa.triangles,firstFrameMs:ic,quality:e,pixelRatio:s.getPixelRatio(),size:[$t,Gt],halfFloat:a,map:u.mapSize,fpsCap:n.fps})}}const qr={waveNear:"wave-near.ogg",waveFar:"wave-far.ogg",windBirds:"wind-birds.ogg",gull:"gull.ogg",page:"page.ogg",step1:"step1.ogg",step2:"step2.ogg",step3:"step3.ogg",step4:"step4.ogg"},vM=(()=>{try{return!!document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')}catch{return!0}})();async function Yd(i){if(i.startsWith("data:")){const e=atob(i.slice(i.indexOf(",")+1)),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n.buffer}const t=await fetch(i);if(!t.ok)throw new Error(t.status);return t.arrayBuffer()}function _M(i="./audio/"){const t=window.AudioContext||window.webkitAudioContext;let e=null,n=!1,s=null;const r={},a={bg:.8,sfx:.8};let o=!1,l=1,c=null,u=0;const h=()=>l>.01&&u<.3,d={},f={step:0,page:0,gull:0};let g=0,v=-1;const m=O=>new Promise((X,q)=>{const W=e.decodeAudioData(O,X,q);W&&W.then&&W.then(X,q)}),p=O=>i==="./audio/"?ep("audio/"+O):i+O,y=O=>{const X=O.replace(/\.ogg$/,".m4a");return vM?[O,X]:[X,O]},_={},x=O=>_[O]||(_[O]=Yd(p(y(qr[O])[0])).catch(()=>null));function A(){for(const O of Object.keys(qr))x(O)}const E=[];async function b(){return s||(s=Promise.all(Object.keys(qr).map(async O=>{const[,X]=y(qr[O]);try{const q=await x(O);try{if(!q)throw 0;r[O]=await m(q.slice(0))}catch{r[O]=await m(await Yd(p(X)))}}catch(q){r[O]=null,console.warn("[audio] 불러오기 실패",qr[O],q)}E.forEach(q=>q(O))})),s)}function R(O,{gain:X,pan:q=0,lp:W=0,offset:pt=0}){const xt=r[O];if(!xt)return null;const ht=e.createBufferSource();ht.buffer=xt,ht.loop=!0;const Dt=e.createGain();Dt.gain.value=X;let kt=ht.connect(Dt);if(W){const $=e.createBiquadFilter();$.type="lowpass",$.frequency.value=W,kt.connect($),kt=$}if(e.createStereoPanner){const $=e.createStereoPanner();$.pan.value=q,kt.connect($),kt=$}return kt.connect(d.bg),ht.start(0,pt%xt.duration),Dt}const S={},M={step:180,page:400,pick:250,gull:5e3},C=O=>{const X=performance.now();return X-(S[O]||-1e9)<(M[O]||0)?!0:(S[O]=X,!1)};function U(O,{gain:X=1,rate:q=1,pan:W=0,lp:pt=0,bus:xt="sfx"}={}){const ht=r[O];if(!e||!ht||!n)return;const Dt=e.createBufferSource();Dt.buffer=ht,Dt.playbackRate.value=q;const kt=e.createGain();kt.gain.value=X;let $=Dt.connect(kt);if(pt){const et=e.createBiquadFilter();et.type="lowpass",et.frequency.value=pt,$.connect(et),$=et}if(e.createStereoPanner){const et=e.createStereoPanner();et.pan.value=W,$.connect(et),$=et}$.connect(d[xt]),Dt.start()}function N(){if(!e)return;const O=e.currentTime;d.master.gain.setTargetAtTime(o?0:1,O,.08),d.bg.gain.setTargetAtTime(a.bg*l*(1-.8*u),O,.6),d.sfx.gain.setTargetAtTime(a.sfx,O,.05)}function H(){clearTimeout(g),g=setTimeout(()=>{n&&!document.hidden&&h()&&(f.gull++,U("gull",{gain:.5,rate:.95+Math.random()*.1,pan:(Math.random()-.5)*1.4,lp:2600})),H()},3e4+Math.random()*4e4)}return{unlock(){return c||(c=this._unlock().finally(()=>{c=null}))},async _unlock(){if(!t)return!1;e||(e=new t,d.master=e.createGain(),d.master.connect(e.destination),d.bg=e.createGain(),d.sfx=e.createGain(),d.bg.connect(d.master),d.sfx.connect(d.master),N());try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(e.state!=="running"&&await Promise.race([e.resume().catch(()=>{}),new Promise(O=>setTimeout(O,1500))]),!n){n=!0;const O=X=>{X==="waveNear"&&!d.near&&(d.near=R("waveNear",{gain:.9,pan:-.15})),X==="waveFar"&&!d.far&&(d.far=R("waveFar",{gain:.5,pan:.2,offset:7})),X==="windBirds"&&!d.wind&&(d.wind=R("windBirds",{gain:.45}))};E.push(O),Object.keys(r).forEach(X=>r[X]&&O(X)),H()}return b(),e.state==="running"},prefetch:A,setWash(O){var X;d.near&&e&&(d.near.gain.setTargetAtTime(.55+.4*O,e.currentTime,.3),(X=d.far)==null||X.gain.setTargetAtTime(.5-.12*O,e.currentTime,.3))},step(O=1){if(C("step"))return;let X;do X=1+Math.floor(Math.random()*4);while(X===v);v=X,f.step++,U("step"+X,{gain:(.8+Math.random()*.3)*(.5+.5*O),rate:.92+Math.random()*.16,pan:(Math.random()-.5)*.2,lp:O<.5?2400+O*6e3:0})},pick(){C("pick")||(f.pick=(f.pick||0)+1,U("step3",{gain:.5,rate:1.55,pan:0}))},page(){C("page")||(f.page++,U("page",{gain:1,rate:.96+Math.random()*.08}))},gull(){h()&&(f.gull++,U("gull",{gain:.5,lp:2600}))},setNight(O){Math.abs(O-u)<.02&&O!==0&&O!==1||(u=O,N())},setBgScale(O){l=O,N()},get ctx(){return e},get out(){return d.master},get sfxBus(){return d.sfx},get ready(){return n},setVolume(O,X){a[O]=Math.min(1,Math.max(0,X)),N()},getVolume:O=>a[O],setMuted(O){o=O,N()},get muted(){return o},diag(){var O;return{supported:!!t,state:(O=e==null?void 0:e.state)!=null?O:"none",started:n,loaded:Object.fromEntries(Object.entries(r).map(([X,q])=>[X,q?+q.duration.toFixed(1):null])),bgGain:d.bg?+d.bg.gain.value.toFixed(3):null,sfxGain:d.sfx?+d.sfx.gain.value.toFixed(3):null,vol:{...a},muted:o,played:{...f}}}}}const Qc=i=>440*Math.pow(2,(i-69)/12),ii=[{title:"오후의 책장",bpm:72,seed:3,pent:[72,74,76,79,81],chords:[{b:36,n:[55,59,62,64]},{b:33,n:[52,55,60,64]},{b:41,n:[53,57,60,64]},{b:43,n:[55,59,62,65]}]},{title:"파도 사이",bpm:64,seed:8,pent:[74,76,78,81,83],chords:[{b:38,n:[57,61,64,66]},{b:35,n:[54,57,62,66]},{b:43,n:[59,62,66,69]},{b:45,n:[57,61,66,69]}]},{title:"노을 아래 한 장",bpm:78,seed:5,pent:[77,79,81,84,86],chords:[{b:41,n:[57,60,64,67]},{b:40,n:[55,59,62,67]},{b:38,n:[53,57,60,64]},{b:36,n:[55,59,64,67]}]}];function xM(i){let t=null,e=null,n=null,s=null,r=0,a=!1,o=0,l=0,c=0,u=Math.random;const h=new Set,d=()=>h.forEach(b=>b({playing:a,index:o,title:ii[o].title})),f=b=>()=>(b=b*16807%2147483647)/2147483647;let g=null;function v(){const b=e;b&&(b.gain.cancelScheduledValues(t.currentTime),b.gain.setTargetAtTime(0,t.currentTime,.08),setTimeout(()=>b.disconnect(),600)),e=t.createGain(),e.gain.value=0,e.connect(g),e.connect(n)}function m(){t=i.ctx,e=t.createGain(),e.gain.value=0;const b=t.createBiquadFilter();b.type="lowpass",b.frequency.value=3200,g=b,e.connect(b),b.connect(i.out);const R=t.sampleRate*1.8,S=t.createBuffer(2,R,t.sampleRate);for(let U=0;U<2;U++){const N=S.getChannelData(U);for(let H=0;H<R;H++)N[H]=(Math.random()*2-1)*Math.pow(1-H/R,2.6)}n=t.createConvolver(),n.buffer=S;const M=t.createGain();M.gain.value=.32,e.connect(n),n.connect(M),M.connect(b),s=t.createBuffer(1,t.sampleRate,t.sampleRate);const C=s.getChannelData(0);for(let U=0;U<C.length;U++)C[U]=Math.random()*2-1}function p(b,R,S,M){const C=t.createGain();C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(M,b+.01),C.gain.exponentialRampToValueAtTime(1e-4,b+S);const U=t.createOscillator();U.type="sine",U.frequency.value=Qc(R);const N=t.createOscillator();N.type="triangle",N.frequency.value=Qc(R)*2.003;const H=t.createGain();H.gain.value=.18,U.connect(C),N.connect(H),H.connect(C),C.connect(e),U.start(b),N.start(b),U.stop(b+S+.05),N.stop(b+S+.05)}function y(b,R,S){const M=t.createGain();M.gain.setValueAtTime(1e-4,b),M.gain.exponentialRampToValueAtTime(.2,b+.03),M.gain.exponentialRampToValueAtTime(1e-4,b+S);const C=t.createOscillator();C.type="sine",C.frequency.value=Qc(R),C.connect(M),M.connect(e),C.start(b),C.stop(b+S+.05)}function _(b,R,S=6e3,M=.05){const C=t.createBufferSource();C.buffer=s,C.playbackRate.value=.8+Math.random()*.4;const U=t.createBiquadFilter();U.type="highpass",U.frequency.value=S;const N=t.createGain();N.gain.setValueAtTime(R,b),N.gain.exponentialRampToValueAtTime(1e-4,b+M),C.connect(U),U.connect(N),N.connect(e),C.start(b,Math.random()*.8),C.stop(b+M+.02)}function x(b,R){const S=60/R.bpm,M=R.chords[c%4],C=.12*S;y(b,M.b,S*1.8),y(b+S*2.5,M.b+(c%2?7:0),S*1.3);const U=[0,2,1,3,2,1,3,2];for(let N=0;N<8;N++){const H=b+N*S*.5+(N%2?C:0);u()<.86&&p(H,M.n[U[N]],S*1.6,.05+.025*u()),N%2&&_(H,.05+.02*u())}if(u()<.7){const N=R.pent[Math.floor(u()*5)],H=b+S*(1+Math.floor(u()*3))+C;p(H,N,S*2.2,.075),u()<.5&&p(H+S*.75,R.pent[Math.floor(u()*5)],S*1.8,.06)}for(let N=0;N<4;N++)u()<.5&&_(b+u()*S*4,.05,2500,.012)}function A(){if(!a||!t)return;const b=ii[o];for(;l<t.currentTime+1.2;)if(x(l,b),l+=60/b.bpm*4,c++,c>=36){E((o+1)%ii.length);return}}function E(b){o=(b+ii.length)%ii.length,c=0,u=f(ii[o].seed*977+Math.floor(Math.random()*1e3)),l=((t==null?void 0:t.currentTime)||0)+.15,d()}return{start(){i.ctx&&(t||m(),!a&&(a=!0,v(),E(o),e.gain.setTargetAtTime(.9,t.currentTime,.5),clearInterval(r),r=setInterval(A,250),A()))},stop(){a&&(a=!1,clearInterval(r),r=0,e&&(e.gain.cancelScheduledValues(t.currentTime),e.gain.setTargetAtTime(0,t.currentTime,.12)),d())},next(){a?(v(),e.gain.setTargetAtTime(.9,t.currentTime,.3),E(o+1)):(o=(o+1)%ii.length,d())},prev(){a?(v(),e.gain.setTargetAtTime(.9,t.currentTime,.3),E(o-1)):(o=(o+ii.length-1)%ii.length,d())},onChange(b){h.add(b)},get playing(){return a},get title(){return ii[o].title}}}const tl={videos:["BxFbF8oGlic","fS-glIMAoUM","nPk1bo_9CfM","gSpQUDDPUpw","21yPAtV20cw","f4S3Hn5wHsE","5852pGvlogw","nREb6TRDqwo"],list:"PLX1dUi8qyxTg"},yM={list:"PLY6a13clJ44o"};function MM(i,t){const e=new URLSearchParams(location.search),n=e.get("yt")?e.get("yt").split(","):tl.videos,s=n[0];let r=e.get("ytlist")||tl.list,a=0,o=null,l=!1,c=!1,u=!1,h="유튜브 음악",d=!1;const f=new Set,g=()=>f.forEach(_=>_({playing:y.playing,title:y.title,source:v()?"youtube":"built-in"})),v=()=>l&&!c;i.onChange(()=>{v()||g()});let m=!1;function p(){if(m)return;if(m=!0,!t||e.get("yt")==="off"){c=!0;return}const _=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{_==null||_();const b={autoplay:0,controls:1,playsinline:1,rel:0,modestbranding:1,loop:1};r?Object.assign(b,{listType:"playlist",list:r}):b.playlist=n.join(","),o=new window.YT.Player(t.querySelector(".yt-frame"),{width:200,height:200,...r?{}:{videoId:s},playerVars:b,events:{onReady:()=>{l=!0,setTimeout(A,1500);try{o.setVolume(70)}catch{}if(g(),d){t.hidden=!1;try{o.playVideo()}catch{}}},onStateChange:R=>{var M;const S=window.YT.PlayerState;u=R.data===S.PLAYING||R.data===S.BUFFERING,R.data===S.PLAYING&&(a=0,i.playing&&i.stop(),d||o.pauseVideo());try{const C=(M=o.getVideoData())==null?void 0:M.title;C&&(h=C)}catch{}R.data===S.ENDED&&n.length===1&&!r&&(o.seekTo(0),o.playVideo()),g()},onError:R=>{if(r&&(R.data===2||R.data===100&&a===0||a>=2)){x("error "+R.data);return}if(a++,a<n.length&&(r||n.length>1)){try{o.nextVideo()}catch{}return}c=!0,t.hidden=!0,d&&i.start(),g()}}})};function x(b){if(r){console.info("[yt] 플레이리스트 사용 불가 → 영상 목록:",b),r="",a=0;try{d?o.loadPlaylist(n):o.cuePlaylist(n),o.setLoop(!0)}catch{}}}function A(){if(!r)return;let b=0;try{b=(o.getPlaylist()||[]).length}catch{}b||x("empty")}const E=document.createElement("script");E.src="https://www.youtube.com/iframe_api",E.async=!0,E.onerror=()=>{c=!0,g()},document.head.appendChild(E),setTimeout(()=>{!l&&d&&!i.playing&&i.start(),g()},12e3)}const y={start(){if(d=!0,p(),v()){t.hidden=!1;try{o.playVideo()}catch{}g(),clearTimeout(y._chk),y._chk=setTimeout(()=>{d&&!u&&!i.playing&&(i.start(),g())},2500)}else i.start()},stop(){if(d=!1,clearTimeout(y._chk),v()){try{o.pauseVideo()}catch{}u=!1,g()}i.stop()},hide(){y.stop(),t.hidden=!0},next(){v()?r||n.length>1?o.nextVideo():o.seekTo(Math.min((o.getCurrentTime()||0)+30,(o.getDuration()||1e9)-1),!0):i.next()},prev(){v()?r||n.length>1?o.previousVideo():o.seekTo(Math.max(0,(o.getCurrentTime()||0)-30),!0):i.prev()},onChange(_){f.add(_)},get playing(){return v()&&u||i.playing},get title(){return v()&&u?h:i.playing?i.title:h},get source(){return v()&&!i.playing?"youtube":"built-in"},get single(){return!r&&n.length===1},setList(_){const x=_==="xmas"?e.get("ytxmas")||yM.list:e.get("ytlist")||tl.list;if(_===y.listKind&&r===x)return!0;if(y.listKind=_,r=x,a=0,v()&&r){const A=(()=>{try{return(o.getPlaylist()||[]).join(",")}catch{return""}})(),E=()=>{try{const S={list:r,listType:"playlist",index:0};d?o.loadPlaylist(S):o.cuePlaylist(S),o.setLoop(!0)}catch{}};E();const b=r;clearTimeout(y._sw);const R=S=>{y._sw=setTimeout(()=>{if(r!==b)return;let M="";try{M=(o.getPlaylist()||[]).join(",")}catch{}(!M||M===A)&&(E(),S<3&&R(S+1))},900)};R(0)}return!0},listKind:"book"};return setTimeout(()=>(window.requestIdleCallback||(_=>setTimeout(_,1)))(p,{timeout:4e3}),2e4),y}function SM(i){let t=null,e=null;const n=()=>i.ctx&&i.ready,s=()=>{if(!t){const c=i.ctx;t=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const u=t.getChannelData(0);let h=0;for(let d=0;d<u.length;d++)h=.6*h+.4*(Math.random()*2-1),u[d]=h}return t};function r(c,u,{type:h="bandpass",f0:d=3e3,f1:f=d,q:g=.8,gain:v=.2,attack:m=.01}={}){const p=i.ctx,y=p.createBufferSource();y.buffer=s(),y.loop=!0;const _=p.createBiquadFilter();_.type=h,_.Q.value=g,_.frequency.setValueAtTime(d,c),_.frequency.exponentialRampToValueAtTime(f,c+u);const x=p.createGain();x.gain.setValueAtTime(1e-4,c),x.gain.exponentialRampToValueAtTime(v,c+m),x.gain.exponentialRampToValueAtTime(1e-4,c+u),y.connect(_),_.connect(x),x.connect(i.sfxBus),y.start(c,Math.random()),y.stop(c+u+.05)}function a(c,u,h,d=.08,f="sine"){const g=i.ctx,v=g.createOscillator(),m=g.createGain();v.type=f,v.frequency.value=u,m.gain.setValueAtTime(d,c),m.gain.exponentialRampToValueAtTime(1e-4,c+h),v.connect(m),m.connect(i.sfxBus),v.start(c),v.stop(c+h+.02)}function o(c,u,h=.06,d=7){const f=i.ctx,g=f.createOscillator(),v=f.createOscillator(),m=f.createGain(),p=f.createBiquadFilter(),y=f.createOscillator(),_=f.createGain();g.type="triangle",v.type="sine",p.type="lowpass",p.frequency.value=2200,p.Q.value=.8,y.frequency.value=d,_.gain.value=12,y.connect(_),_.connect(g.frequency),_.connect(v.frequency),g.frequency.setValueAtTime(u[0][1],c),v.frequency.setValueAtTime(u[0][1]*2,c);for(const[E,b]of u.slice(1))g.frequency.exponentialRampToValueAtTime(b,c+E),v.frequency.exponentialRampToValueAtTime(b*2,c+E);const x=c+u[u.length-1][0];m.gain.setValueAtTime(1e-4,c),m.gain.exponentialRampToValueAtTime(h,c+.04),m.gain.setTargetAtTime(h*.7,c+.08,.1),m.gain.exponentialRampToValueAtTime(1e-4,x+.05);const A=f.createGain();A.gain.value=.18,g.connect(p),v.connect(A),A.connect(p),p.connect(m),m.connect(i.sfxBus);for(const E of[g,v,y])E.start(c),E.stop(x+.1)}const l=()=>i.ctx.currentTime+.01;return{sand(c=5){if(!n())return;let u=i.ctx.currentTime+.02;for(let h=0;h<c;h++){const d=.16+Math.random()*.18;r(u,d,{f0:2600+Math.random()*900,f1:1900+Math.random()*700,q:.7,gain:.34,attack:.03}),u+=d*.85+.05}},scratchStart(){if(!n()||e)return;const c=i.ctx,u=c.createBufferSource();u.buffer=s(),u.loop=!0;const h=c.createBiquadFilter();h.type="bandpass",h.frequency.value=2400,h.Q.value=.7;const d=c.createGain();d.gain.value=1e-4,u.connect(h),h.connect(d),d.connect(i.sfxBus),u.start(),e={s:u,f:h,g:d}},scratchMove(c){if(!e)return;const u=i.ctx,h=Math.min(1,c);e.g.gain.setTargetAtTime(.06+.4*h,u.currentTime,.03),e.f.frequency.setTargetAtTime(1900+1500*h,u.currentTime,.05),clearTimeout(e.t),e.t=setTimeout(()=>e&&e.g.gain.setTargetAtTime(1e-4,i.ctx.currentTime,.05),70)},scratchStop(){if(!e)return;const{s:c,g:u}=e;clearTimeout(e.t),e=null,u.gain.setTargetAtTime(1e-4,i.ctx.currentTime,.03),c.stop(i.ctx.currentTime+.2)},sip(){if(!n())return;const c=l();r(c,.42,{f0:700,f1:2300,q:2.2,gain:.28,attack:.08}),r(c+.5,.16,{f0:500,f1:320,q:1.5,gain:.12})},ahh(){if(!n())return;const c=l();r(c,.75,{type:"lowpass",f0:1300,f1:380,q:.6,gain:.16,attack:.14}),o(c+.02,[[0,420],[.35,360]],.025,5)},clink(){if(!n())return;const c=l();a(c,1750,.09,.05),a(c+.01,2630,.06,.03),r(c,.05,{type:"lowpass",f0:900,q:.6,gain:.12})},breeze(){if(!n())return;const c=l();r(c,2.6,{f0:320,f1:900,q:.5,gain:.13,attack:1}),r(c+.6,2.2,{type:"lowpass",f0:600,f1:1400,q:.4,gain:.08,attack:.9}),setTimeout(()=>{var u;return(u=i.gull)==null?void 0:u.call(i)},1500)},stretch(){if(!n())return;const c=l();r(c,.95,{f0:500,f1:1500,q:.7,gain:.12,attack:.5}),this.cloth(),o(c+.55,[[0,520],[.35,760],[.9,700],[1.3,620]],.05,9)},plop(){if(!n())return;const c=l(),u=i.ctx,h=u.createOscillator(),d=u.createGain();h.frequency.setValueAtTime(190,c),h.frequency.exponentialRampToValueAtTime(85,c+.16),d.gain.setValueAtTime(.22,c),d.gain.exponentialRampToValueAtTime(1e-4,c+.2),h.connect(d),d.connect(i.sfxBus),h.start(c),h.stop(c+.25),r(c+.02,.5,{type:"lowpass",f0:1200,f1:400,q:.5,gain:.18,attack:.04})},snore(){if(!n())return;const c=l();for(const u of[0,1.55]){r(c+u,1.1,{type:"lowpass",f0:380,f1:180,q:1.2,gain:.2,attack:.45});const h=i.ctx,d=h.createOscillator(),f=h.createGain(),g=h.createBiquadFilter();d.type="sawtooth",d.frequency.value=62+u*6,g.type="lowpass",g.frequency.value=260,f.gain.setValueAtTime(1e-4,c+u),f.gain.exponentialRampToValueAtTime(.04,c+u+.5),f.gain.exponentialRampToValueAtTime(1e-4,c+u+1.1),d.connect(g),g.connect(f),f.connect(i.sfxBus),d.start(c+u),d.stop(c+u+1.2)}},wake(){if(!n())return;const c=l();o(c,[[0,700],[.08,1150],[.16,980]],.07,0),this.plop()},hic(){if(!n())return;const c=l();o(c,[[0,520],[.05,980],[.1,760]],.06,0),r(c,.05,{type:"lowpass",f0:900,f1:400,q:1,gain:.12,attack:.004})},melt(){if(!n())return;const c=l();r(c,1.6,{type:"lowpass",f0:520,f1:200,q:.8,gain:.16,attack:.3}),o(c+.1,[[0,520],[.6,420],[1.2,330]],.035,4)},pat(){if(!n())return;const c=l();r(c,.08,{type:"lowpass",f0:1800,f1:600,q:.7,gain:.42,attack:.004}),a(c,230,.07,.08)},yip(){if(!n())return;const c=l();o(c,[[0,900],[.05,1350],[.11,1e3]],.05,0),o(c+.17,[[0,950],[.05,1400],[.1,1050]],.04,0)},fireOn(){if(!n()||this._fire)return;const c=i.ctx,u=c.createBufferSource();u.buffer=s(),u.loop=!0;const h=c.createBiquadFilter();h.type="lowpass",h.frequency.value=520;const d=c.createGain();d.gain.value=1e-4,d.gain.setTargetAtTime(.09,c.currentTime,1.2),u.connect(h),h.connect(d),d.connect(i.sfxBus),u.start();const f=()=>{if(!this._fire)return;const g=l(),v=1+(Math.random()*3|0);for(let m=0;m<v;m++)r(g+m*(.02+Math.random()*.05),.02+Math.random()*.04,{type:"highpass",f0:1800+Math.random()*2500,q:.7,gain:.05+Math.random()*.12,attack:.002});this._fire.timer=setTimeout(f,120+Math.random()*700)};this._fire={s:u,g:d,timer:0},f()},fireOff(){const c=this._fire;if(!c)return;this._fire=null,clearTimeout(c.timer);const u=i.ctx.currentTime;c.g.gain.setTargetAtTime(1e-4,u,.5),setTimeout(()=>{try{c.s.stop()}catch{}},2500)},sizzle(){if(!n())return;const c=l();r(c,1.6,{type:"highpass",f0:3500,f1:2600,q:.5,gain:.05,attack:.3})},nyam(){if(!n())return;const c=l();for(let u=0;u<3;u++)r(c+u*.26,.12,{type:"bandpass",f0:700,f1:420,q:1.2,gain:.12,attack:.02});o(c+.9,[[0,620],[.15,820],[.35,720]],.045)},twinkle(){if(!n())return;const c=l();[1568,2093,2637,3136].forEach((u,h)=>a(c+h*.07,u,.5,.035))},coo(){if(!n())return;const c=l();o(c,[[0,640],[.12,880],[.32,760]],.055),o(c+.38,[[0,700],[.14,920]],.045)},flap(){if(!n())return;const c=l();for(let u=0;u<3;u++)r(c+u*.26,.2,{f0:700,f1:1500,q:.8,gain:.07,attack:.05})},scratch(){this.sand(9)},tick(){if(!n())return;const c=l();a(c,1250,.035,.05,"triangle"),r(c,.03,{f0:2500,q:1.2,gain:.05})},shell(){if(!n())return;const c=l();r(c,.06,{f0:3800,q:2.5,gain:.16}),a(c+.01,2900,.12,.035),a(c+.09,3700,.1,.025),r(c+.1,.05,{f0:3200,q:2.5,gain:.1}),[1760,2350,2960].forEach((u,h)=>a(c+.2+h*.06,u,.35,.018))},shellClose(){if(!n())return;const c=l();r(c,.05,{f0:2600,q:2,gain:.16}),a(c,1900,.09,.035)},done(){if(!n())return;const c=l();[1047,1319,1568,2093].forEach((u,h)=>{a(c+h*.16,u,1.4,.045),a(c+h*.16,u*2.01,.6,.012)})},cloth(){if(!n())return;const c=i.ctx.currentTime;r(c,.28,{type:"lowpass",f0:1800,f1:700,q:.5,gain:.3,attack:.06}),r(c+.2,.22,{type:"lowpass",f0:1400,f1:600,q:.5,gain:.2,attack:.05})},click(){if(!n())return;const c=i.ctx.currentTime;a(c,1300,.04,.07),a(c+.09,900,.05,.07)},chime(){if(!n())return;const c=i.ctx.currentTime;[1320,1760,2640].forEach((u,h)=>a(c+h*.07,u,.5,.035))},whoosh(){n()&&r(i.ctx.currentTime,.7,{f0:400,f1:1500,q:.6,gain:.14,attack:.3})}}}const $d="padoseojae.journal.v1",el={sand:"padoseojae.sand.v1",notes:"padoseojae.shellnotes.v2",wishes:"padoseojae.wishes"},Yr=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);function bM({onFull:i}={}){var a,o,l;let t=[],e=!0;try{t=JSON.parse(localStorage.getItem($d)||"null")}catch{t=null}if(!Array.isArray(t)){t=[];try{const c=JSON.parse(localStorage.getItem(el.sand)||"null");c&&(c.text||(a=c.strokes)!=null&&a.length)&&t.push({id:Yr(),kind:"sand",at:c.at||Date.now(),...s(c)})}catch{}try{const c=JSON.parse(localStorage.getItem(el.notes)||"{}")||{};for(const[u,h]of Object.entries(c))h&&(h.title||h.text)&&t.push({id:Yr(),kind:"shell",at:h.at||Date.now(),shell:+u,ref:h.ref||h.at,title:h.title||"",text:h.text||""})}catch{}try{const c=JSON.parse(localStorage.getItem(el.wishes)||"[]")||[];for(const u of c)u!=null&&u.t&&t.push({id:Yr(),kind:"wish",at:u.at||Date.now(),text:u.t})}catch{}t.sort((c,u)=>c.at-u.at),n()}try{(l=(o=navigator.storage)==null?void 0:o.persist)==null||l.call(o)}catch{}function n(){try{localStorage.setItem($d,JSON.stringify(t)),e=!0}catch{e=!1,i==null||i()}return e}function s(c){return c.text?{text:c.text,font:c.font}:{strokes:c.strokes}}function r(c){const u={id:Yr(),at:Date.now(),...c};return t.push(u),n(),u}return{get all(){return t.slice()},get saved(){return e},addSand:c=>r({kind:"sand",...s(c)}),addWish:c=>r({kind:"wish",text:c}),addQuote(c){const u=t.find(h=>h.kind==="quote"&&h.text===c.text);return u?(c.marks&&(u.marks=c.marks,n()),null):r({kind:"quote",title:c.book,text:c.text,src:c.src,marks:c.marks||[]})},setQuoteMarks(c,u){const h=t.find(d=>d.id===c);h&&(h.marks=u,h.edited=Date.now(),n())},putShell(c,u){const h=t.find(d=>d.kind==="shell"&&d.ref===u.ref&&u.ref);return h?(h.title=u.title,h.text=u.text,h.edited=Date.now(),n(),h):r({kind:"shell",shell:c,ref:u.ref,title:u.title,text:u.text})},remove(c){t=t.filter(u=>u.id!==c),n()},exportFile(c={}){const u=new Blob([JSON.stringify({app:"padoseojae",v:1,exported:new Date().toISOString(),entries:t,...c},null,1)],{type:"application/json"}),h=document.createElement("a");h.href=URL.createObjectURL(u),h.download=`파도서재-남긴글-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(h.href),4e3)},async importFile(c,u){const h=JSON.parse(await c.text()),d=Array.isArray(h)?h:h==null?void 0:h.entries;if(!Array.isArray(d))throw new Error("파도서재 파일이 아니에요");const f=new Set(t.map(v=>v.id));let g=0;for(const v of d)!v||!["sand","shell","wish","quote"].includes(v.kind)||f.has(v.id)||(t.push({...v,id:v.id||Yr(),at:+v.at||Date.now()}),f.add(v.id),g++);return t.sort((v,m)=>v.at-m.at),n(),u==null||u(h),g}}}const nl=[{kind:"poem",author:"윤동주",book:"하늘과 바람과 별과 시",year:1948,where:"「서시」",text:`죽는 날까지 하늘을 우러러
한 점 부끄럼이 없기를,
잎새에 이는 바람에도
나는 괴로워했다.
별을 노래하는 마음으로
모든 죽어 가는 것을 사랑해야지
그리고 나한테 주어진 길을
걸어가야겠다.

오늘 밤에도 별이 바람에 스치운다.`},{kind:"line",author:"생텍쥐페리",book:"어린 왕자",year:1943,where:"21장, 여우의 말",text:`내 비밀은 이거야. 아주 간단해.
마음으로 보아야 잘 보인다는 것.
가장 중요한 것은 눈에 보이지 않아.`,orig:"Voici mon secret. Il est très simple : on ne voit bien qu'avec le cœur. L'essentiel est invisible pour les yeux."},{kind:"poem",author:"김소월",book:"진달래꽃",year:1925,where:"「산유화」 첫 연",text:`산에는 꽃 피네
꽃이 피네
갈 봄 여름 없이
꽃이 피네`},{kind:"para",author:"헨리 데이비드 소로",book:"월든",year:1854,where:"2장 「나는 어디서, 무엇을 위해 살았나」",text:`내가 숲으로 간 것은
삶을 의도적으로 살아 보고 싶었기 때문이다.
삶의 본질적인 사실들만 마주하고,
삶이 가르쳐 주는 것을 내가 배울 수 있는지 알아보고 싶었다.
그리고 죽음을 맞을 때, 내가 제대로 살지 않았다는 걸 깨닫고 싶지 않았다.`,orig:"I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived."},{kind:"line",author:"루시 모드 몽고메리",book:"빨간 머리 앤",year:1908,where:"21장, 앤의 말",text:`내일은 아직 아무 실수도 하지 않은
새로운 날이라고 생각하면 기분 좋지 않아요?`,orig:"Isn't it nice to think that tomorrow is a new day with no mistakes in it yet?"},{kind:"poem",author:"정지용",book:"정지용 시집",year:1935,where:"「호수 1」 전문",text:`얼굴 하나야
손바닥 둘로
폭 가리지만,

보고 싶은 마음
호수만 하니
눈 감을밖에.`},{kind:"para",author:"라이너 마리아 릴케",book:"젊은 시인에게 보내는 편지",year:1929,where:"네 번째 편지 (1903)",text:`마음속에 풀리지 않은 채 남아 있는 모든 것에 인내심을 가지세요.
그리고 그 물음들 자체를,
잠긴 방이나 아주 낯선 말로 쓰인 책처럼 사랑하려고 해 보세요.
지금 당장 답을 찾으려 하지 마세요.
지금은 그 물음들을 살아 보세요.`,orig:"…Geduld zu haben gegen alles Ungelöste in Ihrem Herzen und zu versuchen, die Fragen selbst liebzuhaben wie verschlossene Stuben und wie Bücher, die in einer sehr fremden Sprache geschrieben sind. Forschen Sie jetzt nicht nach den Antworten… Leben Sie jetzt die Fragen."},{kind:"poem",author:"에밀리 디킨슨",book:"에밀리 디킨슨 시집 (두 번째 묶음)",year:1891,where:"「희망은 날개 달린 것」 첫 연",text:`희망은 날개 달린 것 —
영혼 속에 내려앉아 —
가사 없는 노래를 부르고 —
결코 멈추지 않는다 — 조금도 —`,orig:`"Hope" is the thing with feathers –
That perches in the soul –
And sings the tune without the words –
And never stops – at all –`},{kind:"poem",author:"윤동주",book:"하늘과 바람과 별과 시",year:1948,where:"「별 헤는 밤」 가운데",text:`별 하나에 추억과
별 하나에 사랑과
별 하나에 쓸쓸함과
별 하나에 동경과
별 하나에 시와
별 하나에 어머니, 어머니,`},{kind:"line",author:"루이자 메이 올컷",book:"작은 아씨들",year:1869,where:"2부, 에이미의 말",text:`나는 폭풍이 두렵지 않아.
내 배를 모는 법을 배우고 있으니까.`,orig:"I'm not afraid of storms, for I'm learning how to sail my ship."},{kind:"poem",author:"김소월",book:"진달래꽃",year:1925,where:"「엄마야 누나야」 전문",text:`엄마야 누나야 강변 살자
뜰에는 반짝이는 금모래 빛
뒷문 밖에는 갈잎의 노래
엄마야 누나야 강변 살자`},{kind:"para",author:"헤르만 헤세",book:"데미안",year:1919,where:"5장",text:`새는 알에서 나오려고 싸운다.
알은 세계다.
태어나려는 자는 하나의 세계를 깨뜨려야 한다.
새는 신에게로 날아간다.
그 신의 이름은 아브락사스다.`,orig:"Der Vogel kämpft sich aus dem Ei. Das Ei ist die Welt. Wer geboren werden will, muß eine Welt zerstören. Der Vogel fliegt zu Gott. Der Gott heißt Abraxas."},{kind:"poem",author:"크리스티나 로세티",book:"싱송 (Sing-Song)",year:1872,where:"「누가 바람을 보았나요?」 첫 연",text:`누가 바람을 보았나요?
나도 너도 못 보았지.
하지만 나뭇잎이 떨며 매달려 있을 때
바람이 지나가고 있는 거야.`,orig:`Who has seen the wind?
Neither I nor you:
But when the leaves hang trembling,
The wind is passing through.`},{kind:"line",author:"헨리 데이비드 소로",book:"월든",year:1854,where:"6장 「손님들」",text:`내 집에는 의자가 셋 있었다.
하나는 고독을 위해, 둘은 우정을 위해,
셋은 사귐을 위해.`,orig:"I had three chairs in my house; one for solitude, two for friendship, three for society."},{kind:"poem",author:"이육사",book:"육사시집",year:1946,where:"「청포도」 첫 두 연",text:`내 고장 칠월은
청포도가 익어 가는 시절

이 마을 전설이 주저리주저리 열리고
먼 데 하늘이 꿈꾸며 알알이 들어와 박혀`},{kind:"para",author:"존 키츠",book:"엔디미온",year:1818,where:"1권 첫머리",text:`아름다운 것은 영원한 기쁨이니,
그 사랑스러움은 자라날 뿐 결코
없음으로 사라지지 않고, 언제나
우리를 위해 고요한 그늘과, 잠을 —
달콤한 꿈과 건강과 고요한 숨으로 가득한 잠을 지켜 주리라.`,orig:`A thing of beauty is a joy for ever:
Its loveliness increases; it will never
Pass into nothingness; but still will keep
A bower quiet for us, and a sleep
Full of sweet dreams, and health, and quiet breathing.`},{kind:"line",author:"버지니아 울프",book:"자기만의 방",year:1929,where:"4장",text:`원한다면 도서관 문을 잠가도 좋다.
하지만 내 정신의 자유에 걸어 둘 수 있는
문도, 자물쇠도, 빗장도 없다.`,orig:"Lock up your libraries if you like; but there is no gate, no lock, no bolt that you can set upon the freedom of my mind."},{kind:"poem",author:"윤동주",book:"하늘과 바람과 별과 시",year:1948,where:"「새로운 길」 첫 연",text:`내를 건너서 숲으로
고개를 넘어서 마을로

어제도 가고 오늘도 갈
나의 길 새로운 길`},{kind:"line",author:"월트 휘트먼",book:"풀잎",year:1855,where:"「나 자신의 노래」 1절",text:`나는 느긋하게 거닐며 내 영혼을 불러낸다.
몸을 기대고 한가로이 거닐며 여름 풀잎 하나를 바라본다.`,orig:`I loafe and invite my soul,
I lean and loafe at my ease observing a spear of summer grass.`},{kind:"para",author:"찰스 디킨스",book:"두 도시 이야기",year:1859,where:"1권 1장 첫 문장",text:`최고의 시절이었고, 최악의 시절이었다.
지혜의 시대였고, 어리석음의 시대였다.
믿음의 세기였고, 불신의 세기였다.
빛의 계절이었고, 어둠의 계절이었다.
희망의 봄이었고, 절망의 겨울이었다.`,orig:"It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair…"},{kind:"poem",author:"김소월",book:"진달래꽃",year:1925,where:"「진달래꽃」 첫 연",text:`나 보기가 역겨워
가실 때에는
말없이 고이 보내 드리우리다.`},{kind:"line",author:"에밀리 브론테",book:"폭풍의 언덕",year:1847,where:"9장, 캐서린의 말",text:`우리 영혼이 무엇으로 만들어졌든,
그의 영혼과 내 영혼은 똑같아.`,orig:"Whatever our souls are made of, his and mine are the same."},{kind:"poem",author:"윌리엄 셰익스피어",book:"템페스트",year:1623,where:"4막 1장, 프로스페로의 말",text:`우리는 꿈과 같은 재료로 만들어졌고,
우리의 짧은 삶은
잠으로 둘러싸여 있다.`,orig:`We are such stuff
As dreams are made on, and our little life
Is rounded with a sleep.`},{kind:"line",author:"한용운",book:"님의 침묵",year:1926,where:"「님의 침묵」 첫 줄",text:"님은 갔습니다. 아아, 사랑하는 나의 님은 갔습니다."}],wM={poem:"시 한 편",line:"필사하기 좋은 문장",para:"다섯 줄 문단"},jd=i=>`${i.author}, 『${i.book}』(${i.year}) ${i.where}`,il="padoseojae.noteIdx",Jd="padoseojae.noteMarks.v1",to=i=>`${i.author}|${i.book}|${i.where}`,Kd=i=>{const t=[...i].sort((n,s)=>n-s),e=[];for(const n of t){const s=e[e.length-1];s&&s[1]===n?s[1]++:e.push([n,n+1])}return e},hp=i=>{const t=new Set;for(const[e,n]of i||[])for(let s=e;s<n;s++)t.add(s);return t};function dp(i,t,e,n=!1){i.textContent="";const s=hp(e);if(n){[...t].forEach((o,l)=>{const c=document.createElement("span");c.textContent=o,c.dataset.i=l,s.has(l)&&(c.className="hl"),i.appendChild(c)});return}let r=0;const a=[...t];for(;r<a.length;){const o=s.has(r);let l=r;for(;l<a.length&&s.has(l)===o;)l++;const c=a.slice(r,l).join("");if(o){const u=document.createElement("mark");u.textContent=c,i.appendChild(u)}else i.appendChild(document.createTextNode(c));r=l}}function EM({S:i,journal:t,audio:e,sfx:n,tip:s,soundOn:r}){const a=A=>document.getElementById(A);let o=[],l=0,c=null,u={};try{const A=JSON.parse(localStorage.getItem(il)||"null");A&&Array.isArray(A.order)&&A.order.length===nl.length&&(o=A.order,l=A.at|0)}catch{}try{u=JSON.parse(localStorage.getItem(Jd)||"{}")||{}}catch{u={}}if(!o.length){o=nl.map((A,E)=>E);for(let A=o.length-1;A>0;A--){const E=Math.floor(Math.random()*(A+1));[o[A],o[E]]=[o[E],o[A]]}}const h=()=>{try{localStorage.setItem(Jd,JSON.stringify(u))}catch{}},d=a("note-text");let f=new Set;function g(){d.querySelectorAll("span").forEach(A=>A.classList.toggle("hl",f.has(+A.dataset.i)))}function v(){var b;const A=Kd(f);A.length?u[to(c)]=A:delete u[to(c)],h();const E=t.all.find(R=>R.kind==="quote"&&R.text===c.text);E&&((b=t.setQuoteMarks)==null||b.call(t,E.id,A))}function m(A){c=nl[o[l%o.length]],l=(l+1)%o.length;try{localStorage.setItem(il,JSON.stringify({order:o,at:l}))}catch{}const E=()=>{f=hp(u[to(c)]),a("note-kind").textContent=wM[c.kind],dp(d,c.text,u[to(c)],!0),a("note-src").textContent="— "+jd(c),a("note-orig-box").hidden=!c.orig,a("note-orig-box").open=!1,a("note-orig").textContent=c.orig||"",a("note-hint").textContent=(c.orig?"실제 책에 있는 구절이에요. 원문을 우리말로 옮겼어요. ":"실제 책에 있는 구절이에요. ")+"마음에 닿는 곳을 옆으로 쓸면 형광펜이 칠해져요",a("note-copy").disabled=!1,a("note-copy").textContent="📒 옮겨 적기"};if(!A)return E();const b=document.querySelector(".note-page");b.classList.remove("flip"),b.offsetWidth,b.classList.add("flip"),setTimeout(E,220)}const p=(A,E)=>{const b=document.elementFromPoint(A,E);return b&&b.parentElement===d&&b.dataset.i!=null?+b.dataset.i:-1},y=A=>/\s/.test([...c.text][A]||" ");let _=null;d.addEventListener("pointerdown",A=>{var b;const E=p(A.clientX,A.clientY);E<0||(_={a:E,b:E,erase:f.has(E),base:new Set(f),moved:!1,x:A.clientX,id:A.pointerId},(b=d.setPointerCapture)==null||b.call(d,A.pointerId))}),d.addEventListener("pointermove",A=>{if(!_||A.pointerId!==_.id)return;Math.abs(A.clientX-_.x)>6&&(_.moved=!0);const E=p(A.clientX,A.clientY);if(E<0||!_.moved)return;_.b=E,f=new Set(_.base);const[b,R]=_.a<E?[_.a,E]:[E,_.a];for(let S=b;S<=R;S++)_.erase?f.delete(S):(!y(S)||S>b&&S<R)&&f.add(S);g()});const x=A=>{var E;if(!(!_||A.pointerId!==_.id)){if(!_.moved){const b=[...c.text];let R=_.a,S=_.a;if(!y(R)){for(;R>0&&!/\s/.test(b[R-1]);)R--;for(;S<b.length-1&&!/\s/.test(b[S+1]);)S++;for(let M=R;M<=S;M++)_.erase?f.delete(M):f.add(M)}g()}r()&&!_.erase&&((E=n.tick)==null||E.call(n)),_=null,v()}};d.addEventListener("pointerup",x),d.addEventListener("pointercancel",A=>{_&&A.pointerId===_.id&&(f=_.base,g(),_=null)}),i.pick.onNotebook=()=>{r()&&e.page(),m(!1),a("dlg-note").hidden=!1},a("note-next").addEventListener("click",()=>{r()&&e.page(),m(!0)}),a("note-copy").addEventListener("click",()=>{var b;if(!c)return;const A=Kd(f),E=t.addQuote({book:c.book,text:c.text,src:jd(c),marks:A});(b=n.tick)==null||b.call(n),a("note-copy").disabled=!0,a("note-copy").textContent="옮겨 적었어요 ✓",s(E?"📒 남긴 글에 옮겨 적었어요"+(A.length?" (형광펜도 같이)":""):"이미 옮겨 적은 구절이에요",3e3)}),a("note-close").addEventListener("click",()=>{a("dlg-note").hidden=!0}),setTimeout(()=>{let A=!0;try{A=!!localStorage.getItem(il)}catch{}i.view==="seat"&&!A&&s("모래 위에 누군가 두고 간 노트가 있어요. 눌러 보세요 📓",5e3)},24e3)}const TM=4/3,Zd=10;function AM(i,t,{onFirstWide:e}={}){const n=i.renderer,s=n.getPixelRatio();let r=1;const a=()=>{const M=Math.max(.5,s*r);return Math.abs(n.getPixelRatio()-M)>.01?(n.setPixelRatio(M),!0):!1};let o=0,l=0;const c=performance.now();setInterval(()=>{if(document.visibilityState!=="visible"||performance.now()-c<1e4)return;const M=i.stats(),C=M.fpsCap||30,U=M.fps;U&&U<C*.75?(l=0,++o>=3&&r>.6&&(r=Math.max(.6,r*.85),o=0,a()&&dispatchEvent(new Event("resize")))):U>=C*.95?(o=0,++l>=15&&r<1&&(r=Math.min(1,r/.9),l=0,a()&&dispatchEvent(new Event("resize")))):(o=0,l=0)},2e3);let u=0,h=0,d=!1,f=0,g=0,v=null,m=0,p=0,y=!1;const _=M=>Math.max(-g,Math.min(g,M)),x=()=>{d&&i.setOffsetX(g-f)},A=()=>d&&i.view!=="bird";function E(){const M=t.parentElement,C=M.clientWidth||innerWidth,U=M.clientHeight||innerHeight;C!==u?(u=C,h=U):h=Math.max(h,U);const N=C/h<1,H=N?Math.round(h*TM):0;d=N,g=N?Math.max(0,(H-C)/2):0,f=_(f),i.setVirtual(H),i.view==="bird"&&f?b():x(),N&&!y&&(y=!0,e==null||e())}function b(){cancelAnimationFrame(p);const M=f,C=performance.now(),U=()=>{const N=Math.min(1,(performance.now()-C)/500),H=N*N*(3-2*N);f=M*(1-H),x(),N<1&&(p=requestAnimationFrame(U))};p=requestAnimationFrame(U)}const R=()=>{m*=.92,f=_(f+m),x(),Math.abs(m)>.3&&Math.abs(f)<g&&(p=requestAnimationFrame(R))};t.addEventListener("pointerdown",M=>{A()&&(cancelAnimationFrame(p),v={id:M.pointerId,x:M.clientX,p:f,lx:M.clientX,t:performance.now(),on:!1},m=0)}),addEventListener("pointermove",M=>{if(!v||M.pointerId!==v.id)return;const C=M.clientX-v.x;if(!v.on){if(Math.abs(C)<Zd)return;v.on=!0,v.x+=Math.sign(C)*Zd}const U=performance.now(),N=Math.max(1,U-v.t);m=m*.6+(M.clientX-v.lx)/N*16*.4,v.lx=M.clientX,v.t=U,f=_(v.p+(M.clientX-v.x)),x()});const S=M=>{if(!v||M.pointerId!==v.id)return;const C=performance.now()-v.t,U=v.on;v=null,U&&C<80&&Math.abs(m)>1&&(p=requestAnimationFrame(R))};return addEventListener("pointerup",S),addEventListener("pointercancel",S),addEventListener("resize",E),addEventListener("orientationchange",()=>setTimeout(E,200)),E(),{get adapt(){return r},size:E,get pan(){return f},set pan(M){f=_(M),x()},get max(){return g},get active(){return d}}}const eo={url:"https://isflaifkfqyvsdynmzow.supabase.co",anonKey:"sb_publishable__S34HdsTyRarqEhKiF5OWw_Y42ttV4T"},vs="padoseojae.nick",no="padoseojae.shareOn",Qd="padoseojae.reported",Un={get:(i,t="")=>{var e;try{return(e=localStorage.getItem(i))!=null?e:t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function CM({S:i,tip:t,sfx:e}){const n=p=>document.getElementById(p),r=eo.url.replace(/\/$/,"")+"/rest/v1",a={apikey:eo.anonKey,"Content-Type":"application/json",...eo.anonKey.startsWith("eyJ")?{Authorization:`Bearer ${eo.anonKey}`}:{}};let o=new Set;try{o=new Set(JSON.parse(Un.get(Qd,"[]")))}catch{}let l=[];async function c(p=40,y=""){const _=await fetch(`${r}/notes?select=id,created_at,kind,nickname,title,body${y?"&kind=eq."+y:""}&order=created_at.desc&limit=${p}`,{headers:a});if(!_.ok)throw new Error("불러오기 실패 "+_.status);return(await _.json()).filter(x=>!o.has(x.id))}async function u(p){const y=await fetch(`${r}/notes`,{method:"POST",headers:{...a,Prefer:"return=minimal"},body:JSON.stringify(p)});if(!y.ok)throw new Error(await y.text().catch(()=>"")||"올리기 실패 "+y.status)}async function h(p){o.add(p),Un.set(Qd,JSON.stringify([...o])),await fetch(`${r}/rpc/report_note`,{method:"POST",headers:a,body:JSON.stringify({note_id:p})}).catch(()=>{})}async function d(){var x;try{l=await c(120)}catch{return}const p=Un.get(vs).trim(),y=new Map;for(const A of l){const E=(A.nickname||"").trim();if(!E||E===p)continue;if(!y.has(E)){if(y.size>=6)continue;y.set(E,{nick:E,shell:null,sand:null})}const b=y.get(E);if(A.kind==="shell"&&!b.shell&&(b.shell={id:A.id,title:A.title,text:A.body}),A.kind==="sand"&&!b.sand){const R=Wd(A.body);R&&(b.sand=R,b.sandId=A.id)}}const _=[...y.values()];await Promise.all(_.filter(A=>{var E;return(E=A.sand)==null?void 0:E.text}).map(A=>mr(an.find(E=>E.id===A.sand.font)||an[0],A.sand.text))),(x=i.setPeople)==null||x.call(i,_)}n("share-row").hidden=!1,n("share-on").checked=Un.get(no)==="1",n("share-nick").value=Un.get(vs);const f=()=>{n("share-nick").hidden=!n("share-on").checked};n("share-on").addEventListener("change",()=>{Un.set(no,n("share-on").checked?"1":"0"),f(),n("share-on").checked&&!n("share-nick").value&&n("share-nick").focus()}),f(),n("share-nick").addEventListener("change",()=>Un.set(vs,n("share-nick").value.trim())),n("share-row-sand").hidden=!1;const g=()=>{n("share-on-sand").checked=Un.get(no)==="1",n("share-nick-sand").value=Un.get(vs),n("share-nick-sand").hidden=!n("share-on-sand").checked};n("share-on-sand").addEventListener("change",()=>{Un.set(no,n("share-on-sand").checked?"1":"0"),n("share-on").checked=n("share-on-sand").checked,f(),n("share-nick-sand").hidden=!n("share-on-sand").checked,n("share-on-sand").checked&&!n("share-nick-sand").value&&n("share-nick-sand").focus()}),n("share-nick-sand").addEventListener("change",()=>{Un.set(vs,n("share-nick-sand").value.trim()),n("share-nick").value=n("share-nick-sand").value.trim()}),g();let v=null;n("shell-report").addEventListener("click",async()=>{v!=null&&v.id&&(await h(v.id),n("dlg-shell").hidden=!0,t("신고했어요. 이 기기에서는 이제 보이지 않아요",4e3),d())}),n("jr-shared").hidden=!1;async function m(){const p=n("sh-list");p.textContent="",n("sh-count").textContent="불러오는 중…";let y=[];try{y=await c(60)}catch{n("sh-count").textContent="지금은 불러올 수 없어요. 잠시 후 다시 열어 주세요";return}n("sh-count").textContent=y.length?`최근 쪽지 ${y.length}개`:"아직 모두에게 보이는 쪽지가 없어요. 첫 쪽지를 남겨 보세요";for(const _ of y){const x=document.createElement("li"),A=document.createElement("div");A.className="jr-head";const E=new Date(_.created_at);if(A.textContent=`${_.nickname} · ${E.getMonth()+1}.${E.getDate()}`,x.appendChild(A),_.kind==="sand"){const S=Wd(_.body);if(!S)continue;A.textContent+=" · ✍️ 모래글씨";const M=document.createElement("canvas");M.width=360,M.height=120,M.className="jr-sand",x.appendChild(M);const C=()=>Ho(M.getContext("2d"),360,120,S.strokes?Go(S.strokes,"#000",360,120):la(S.text,an.find(U=>U.id===S.font)||an[0],"#000",360,120));S.text?mr(an.find(U=>U.id===S.font)||an[0],S.text).then(C):C()}else{if(_.title){const M=document.createElement("b");M.textContent=`『${_.title}』`,x.appendChild(M)}const S=document.createElement("p");S.textContent=_.body,x.appendChild(S)}const b=document.createElement("div");b.className="jr-btns";const R=document.createElement("button");R.type="button",R.textContent="신고",R.className="jr-del",R.onclick=async()=>{await h(_.id),x.remove(),t("신고했어요. 이 기기에서는 이제 보이지 않아요",3e3)},b.appendChild(R),x.appendChild(b),p.appendChild(x)}}return n("jr-shared").addEventListener("click",()=>{n("dlg-journal").hidden=!0,n("dlg-shared").hidden=!1,m()}),n("sh-close").addEventListener("click",()=>{n("dlg-shared").hidden=!0}),n("sh-refresh").addEventListener("click",()=>{var p;(p=e.tick)==null||p.call(e),m()}),d(),setInterval(()=>{document.visibilityState==="visible"&&d()},12e4),{on:!0,opened(p,y){v=y?null:p,y&&(document.querySelector("#dlg-shell .hint").textContent="'모두에게도 보이기'를 켜지 않으면 이 기기에만 저장돼요"),n("share-row").hidden=!y,n("shell-report").hidden=y||!(p!=null&&p.id)},sandOpened(){g()},async sandSaved(p){if(!n("share-on-sand").checked)return;const y=n("share-nick-sand").value.trim().slice(0,12);if(!y){t("모두에게 보이려면 별명을 적어 주세요. 글씨는 이 기기에 남겼어요",5e3);return}Un.set(vs,y),n("share-nick").value=y;const _=hM(p);if(!_){t("글씨가 너무 길어서 모두에게는 올리지 못했어요",5e3);return}try{await u({kind:"sand",nickname:y,title:"",body:_}),setTimeout(()=>t("모두의 쪽지에도 모래글씨를 남겼어요 🌊",3500),4200),d()}catch{t("모두에게 올리지 못했어요. 글씨는 이 기기에 남겼어요",5e3)}},async saved({title:p,text:y}){if(!n("share-on").checked)return;const _=n("share-nick").value.trim().slice(0,12);if(!_){t("모두에게 보이려면 별명을 적어 주세요. 쪽지는 이 기기에 저장했어요",5e3);return}Un.set(vs,_);try{await u({kind:"shell",nickname:_,title:p.slice(0,40),body:(y||p).slice(0,200)}),t("모두의 쪽지에도 남겼어요 🌊",3500),d()}catch{t("모두에게 올리지 못했어요. 쪽지는 이 기기에 저장했어요",5e3)}}}}const fp=1.75;document.documentElement.style.setProperty("--max-aspect",fp);const G=i=>document.getElementById(i),gr=new URLSearchParams(location.search);gr.get("fill")==="1"&&document.body.classList.add("fill");const fn=_M(),Rt=gM(G("c"),fn),on=MM(xM(fn),document.getElementById("yt-box")),pe=SM(fn),ge=(i,t=3500)=>{G("tip").textContent=i,G("tip").hidden=!1,clearTimeout(ge.t),ge.t=setTimeout(()=>{G("tip").hidden=!0},t)},hi=bM({onFull:()=>setTimeout(()=>ge("저장 공간이 가득 찼어요. 📒 남긴 글에서 파일로 내보내 주세요",6e3),300)});let Pi=!1;async function pi(i){Pi=i,fn.setMuted(!i);const t=G("btn-sound");if(t.setAttribute("aria-pressed",String(i)),t.textContent=i?fn.ready?"소리 끄기":"소리 켜는 중…":"소리 켜기",!i)return;const e=await fn.unlock();Pi&&(t.textContent="소리 끄기"),!e&&Pi&&ge("소리가 안 들리면 폰 옆의 무음 스위치와 볼륨을 확인해 주세요",5e3)}G("btn-sound").addEventListener("click",()=>pi(!Pi));addEventListener("pointerdown",i=>{!Pi&&!i.target.closest("#btn-sound")&&pi(!0)},{once:!0});setTimeout(()=>fn.prefetch(),3e3);Rt.onView=(i,t)=>{var e;if(ho==null||ho.size(),document.body.classList.toggle("bird",i==="bird"),document.body.classList.toggle("focus",i==="focus"),G("btn-home").hidden=i==="seat",G("btn-view").hidden=i==="bird",pe.whoosh(),i==="bird"&&ge("끌어서 해변을 둘러보세요. 자리를 누르면 가까이 볼 수 있어요",4500),i==="focus"){const n=t.mine?null:(e=Rt.seatPerson)==null?void 0:e.call(Rt,t.seat);ge(t.mine?"통통 뛰는 조개를 누르면 쪽지를 남기거나 읽을 수 있어요":n?`${n.nick} 님 자리예요${n.shell?" · 조개를 누르면 쪽지를 읽을 수 있어요":""}${n.sand?" · 앞에 모래글씨도 남겼어요":""}`:"이 자리의 조개를 누르면 쪽지를 읽을 수 있어요",5e3)}};G("btn-view").addEventListener("click",()=>Rt.setView("bird"));var ho=AM(Rt,G("c"),{onFirstWide:()=>setTimeout(()=>ge("손가락으로 좌우로 밀면 해변 양옆도 볼 수 있어요 👈👉",4500),2500)});window.__wp=ho;G("btn-home").addEventListener("click",()=>Rt.setView("seat"));const Ql={motion:G("pane-motion"),dress:G("pane-dress")};function pp(i){for(const[t,e]of Object.entries(Ql)){const n=t===i&&e.hidden;e.hidden=!n,G("rail-"+t).setAttribute("aria-expanded",String(n))}pe.tick()}G("rail-motion").addEventListener("click",()=>pp("motion"));G("rail-dress").addEventListener("click",()=>pp("dress"));const Ui=()=>{for(const i in Ql)Ql[i].hidden=!0,G("rail-"+i).setAttribute("aria-expanded","false")};G("c").addEventListener("pointerdown",Ui);document.querySelectorAll("[data-motion]").forEach(i=>i.addEventListener("click",()=>{if(pi(!0),Ui(),i.dataset.motion==="tteok")return LM();Rt.act(i.dataset.motion)}));Rt.onCue=i=>{var t;i==="page"?fn.page():i==="gull"?fn.gull():(t=pe[i])==null||t.call(pe)};const mp=["cap","blanket","headset","glasses","beard"];Rt.xmas&&(G("act-beard").hidden=!1,document.querySelectorAll('[data-item="beard"]').forEach(i=>{i.hidden=!1}));if(Rt.xmas||cp()){const i=G("act-edition");i.hidden=!1,i.querySelector("i").textContent=Rt.xmas?"🏖️":"🎄",i.querySelector("span").textContent=Rt.xmas?"기존 버전으로":"크리스마스 버전으로",i.addEventListener("click",()=>eM(!Rt.xmas))}function gp(){for(const i of mp)G("act-"+i).setAttribute("aria-pressed",String(Rt.worn[i])),document.querySelectorAll(`[data-item="${i}"]`).forEach(t=>t.setAttribute("aria-pressed",String(Rt.worn[i])))}async function Uu(i){const t=Rt.toggleItem(i);i==="headset"?(t?(on.start(),fn.setBgScale(Fu()),pi(!0)):(on.hide(),fn.setBgScale(1)),G("np").hidden=!t):pe.cloth(),i==="headset"&&pe.click(),gp()}for(const i of mp)G("act-"+i).addEventListener("click",()=>Uu(i));document.querySelectorAll("[data-item]").forEach(i=>i.addEventListener("click",()=>Uu(i.dataset.item)));on.onChange(i=>{G("np-title").textContent=i.title,G("np-src").textContent=i.source==="youtube"?"유튜브 · 헤드셋 음악":"독서 음악",G("np-prev").setAttribute("aria-label",on.source==="youtube"&&on.single?"30초 뒤로":"이전 곡"),G("np-next").setAttribute("aria-label",on.source==="youtube"&&on.single?"30초 앞으로":"다음 곡"),G("np-play").textContent=i.playing?"⏸":"▶",G("np-play").setAttribute("aria-label",i.playing?"일시정지":"다시 재생"),G("np").classList.toggle("paused",!i.playing)});G("np-play").addEventListener("click",()=>{on.playing?(on.stop(),fn.setBgScale(1)):(on.start(),fn.setBgScale(Fu())),pe.click()});const vp="padoseojae.wavesWithMusic";let Ji=!0;try{Ji=localStorage.getItem(vp)!=="0"}catch{}function Fu(){return Ji?.35:0}const _p=()=>{G("np-wave").setAttribute("aria-pressed",String(Ji)),G("np-wave").title=Ji?"파도 소리 켜짐 (누르면 끔)":"파도 소리 꺼짐 (누르면 켬)"};_p();G("np-wave").addEventListener("click",()=>{Ji=!Ji;try{localStorage.setItem(vp,Ji?"1":"0")}catch{}_p(),on.playing&&fn.setBgScale(Fu()),pe.click(),ge(Ji?"음악과 함께 파도 소리도 들려요":"음악만 들려요 (파도 소리 끔)")});const xp=()=>{G("np-list-book").setAttribute("aria-pressed",String(on.listKind!=="xmas")),G("np-list-xmas").setAttribute("aria-pressed",String(on.listKind==="xmas"))};G("np-list-book").addEventListener("click",()=>{on.setList("book"),xp(),pe.click(),ge("📚 책 bgm을 들려줄게요")});G("np-list-xmas").addEventListener("click",()=>{pe.click(),on.setList("xmas")?(xp(),ge("🎄 크리스마스 노래만 들려줄게요")):ge("🎄 크리스마스 플레이리스트는 곧 준비돼요")});G("np-prev").addEventListener("click",()=>on.prev());G("np-next").addEventListener("click",()=>on.next());gp();let yp=0;const tf=G("mirror").getContext("2d");G("act-mirror").addEventListener("click",()=>{Ui(),pe.chime(),G("dlg-mirror").hidden=!1,Rt.renderMirror(tf),yp=setInterval(()=>Rt.renderMirror(tf),90)});G("mirror-close").addEventListener("click",()=>{G("dlg-mirror").hidden=!0,clearInterval(yp)});const Zn=G("pad"),RM=Zn.getContext("2d");let ts=[],ai=null,Wo="hand";const PM=()=>{tu=0,Ho(RM,Zn.width,Zn.height,Go(ai?[...ts,ai]:ts,"#000",Zn.width,Zn.height))};let tu=0;const Er=()=>{tu||(tu=requestAnimationFrame(PM))},Mp=i=>{const t=Zn.getBoundingClientRect();return[Math.min(1,Math.max(0,(i.clientX-t.left)/t.width)),Math.min(1,Math.max(0,(i.clientY-t.top)/t.height))]};let eu=0,fo=1.1;Zn.addEventListener("pointerdown",i=>{var e;Zn.setPointerCapture(i.pointerId),i.preventDefault();try{(e=getSelection())==null||e.removeAllRanges()}catch{}const t=Mp(i);eu=performance.now(),fo=1.15,ai=[[t[0],t[1],1.15]],Er(),pe.scratchStart()});Zn.addEventListener("pointermove",i=>{var e;if(!ai)return;let t=0;for(const n of((e=i.getCoalescedEvents)==null?void 0:e.call(i))||[i]){const s=Mp(n),r=ai[ai.length-1],a=Math.hypot((s[0]-r[0])*cM,s[1]-r[1]);if(a<.006)continue;const o=n.timeStamp||performance.now(),l=Math.max(4,o-eu);eu=o;const c=a/l*1e3;fo=fo*.7+Math.min(1.3,Math.max(.6,1.35-c*.16))*.3,ai.push([s[0],s[1],+fo.toFixed(2)]),t+=a}t&&(Er(),pe.scratchMove(t*14))});const Sp=()=>{pe.scratchStop(),ai&&(ts.push(ai),ai=null,Er())};Zn.addEventListener("pointerup",Sp);Zn.addEventListener("pointercancel",Sp);const nu=()=>an.find(i=>i.id===G("sand-font").value)||an[0];async function Xo(){const i=nu(),t=G("sand-text").value;await mr(i,t),Ho(G("sand-prev").getContext("2d"),720,240,la(t,i,"#000",720,240))}function bp(){G("sand-font").innerHTML=an.map(i=>`<option value="${i.id}">${i.label}</option>`).join("")}bp();(window.__ASSETS?Promise.resolve(!1):oM()).then(i=>{i&&(bp(),G("sand-font").value="custom")});G("sand-text").addEventListener("input",()=>{Xo(),pe.sand(1)});G("sand-font").addEventListener("change",Xo);function Ou(i){Wo=i,G("tab-hand").setAttribute("aria-pressed",String(i==="hand")),G("tab-type").setAttribute("aria-pressed",String(i==="type")),G("pane-hand").hidden=i!=="hand",G("pane-type").hidden=i!=="type",G("sand-undo").hidden=i!=="hand",i==="type"?(Xo(),G("sand-text").focus()):Er()}G("tab-hand").addEventListener("click",()=>Ou("hand"));G("tab-type").addEventListener("click",()=>Ou("type"));G("act-sand").addEventListener("click",()=>{Ui(),G("dlg-sand").hidden=!1,Ou(Wo),ci==null||ci.sandOpened()});G("sand-undo").addEventListener("click",()=>{ts.pop(),Er()});G("sand-clear").addEventListener("click",()=>{Wo==="hand"?(ts=[],Er()):(G("sand-text").value="",Xo())});G("sand-cancel").addEventListener("click",()=>{G("dlg-sand").hidden=!0});const Bu="padoseojae.sand.v1";G("sand-ok").addEventListener("click",async()=>{let i;if(Wo==="hand"){if(!ts.length)return ge("모래판에 먼저 글씨를 써 주세요");i={strokes:ts.map(t=>t.map(([e,n,s=1])=>[+e.toFixed(4),+n.toFixed(4),s]))}}else{const t=G("sand-text").value.trim();if(!t)return ge("남길 말을 먼저 적어 주세요");await mr(nu(),t),i={text:t,font:nu().id}}G("dlg-sand").hidden=!0,ts=[],G("sand-text").value="",Rt.view!=="seat"&&Rt.setView("seat"),pi(!0),Rt.act("write"),Rt.writeSand(i,{delay:.75});try{localStorage.setItem(Bu,JSON.stringify(i))}catch{}hi.addSand(i),ci==null||ci.sandSaved(i),setTimeout(()=>ge("모래에 글씨를 새겼어요. 지금까지 쓴 글은 📒 남긴 글에 모두 모여 있어요",4500),2600)});var sf;try{const i=JSON.parse(localStorage.getItem(Bu)||"null");i&&((sf=i.strokes)!=null&&sf.length||i.text)&&mr(an.find(t=>t.id===i.font)||an[0],i.text||"가").then(()=>Rt.writeSand(i,{instant:!0}))}catch{}const wp="padoseojae.shellnotes.v2";let Di={},ea=-1;try{Di=JSON.parse(localStorage.getItem(wp)||"{}")||{}}catch{Di={}}const ku=()=>{try{localStorage.setItem(wp,JSON.stringify(Di))}catch{}Rt.pick.noted=new Set(Object.keys(Di).map(Number))};ku();function Ep(i,t,e){G("shell-h").textContent=t?i?"내가 남긴 쪽지":"조개 속에 쪽지 남기기":"조개 속 쪽지",G("shell-title").value=(i==null?void 0:i.title)||"",G("shell-text").value=(i==null?void 0:i.text)||"",G("shell-who").hidden=t,G("shell-who").textContent=t?"":`${e} 님이 남긴 쪽지${(i==null?void 0:i.sample)===!1?"":" (예시)"}`,ci==null||ci.opened(i,t);for(const n of["shell-title","shell-text"])G(n).readOnly=!t;G("shell-del").hidden=!t||!i,G("shell-ok").hidden=!t,document.querySelector("#dlg-shell .hint").hidden=!t,G("dlg-shell").hidden=!1}Rt.onNightLevel=i=>fn.setNight(i);Rt.onNight=(i,t,e)=>{e||(i===1&&ge("해가 바다 뒤로 넘어가요. 곧 밤바다예요",4500),i===2&&(pe.cloth(),ge("밤이 되어 랜턴을 켜고 털담요를 둘렀어요",4500)))};const Tp="padoseojae.kind",po=Rt.xmas?["seal","bear","bunny","snowman"]:["seal","bear","bunny"];function iu(i,t){const e=Rt.setKind(i);try{localStorage.setItem(Tp,i)}catch{}G("act-kind").querySelector("span").textContent=e,t||(pe.cloth(),Rt.act("hello"))}try{const i=localStorage.getItem(Tp)||"seal";iu(po.includes(i)?i:"seal",!0)}catch{iu("seal",!0)}G("act-kind").addEventListener("click",()=>{const i=po.indexOf(Rt.kind);iu(po[(i+1)%po.length])});function IM(){const i=Rt.night>.5,t=G("act-daynight");t.setAttribute("aria-pressed",String(i)),t.querySelector("i").textContent=i?"☀️":"🌙",t.querySelector("span").textContent=i?"낮으로":"밤으로",G("act-fire").hidden=!(Rt.night>.3),Rt.night<=.3&&Rt.fireOn&&To(!1)}G("act-daynight").addEventListener("click",()=>{pi(!0),Ui();const i=Rt.night<.5;Rt.setNightTarget(i?1:0),pe.twinkle(),ge(i?"해가 바다 뒤로 넘어가요…":"다시 해가 떠요",3500)});setInterval(IM,400);function To(i){const t=Rt.setFire(i);return G("act-fire").setAttribute("aria-pressed",String(t)),t?pe.fireOn():pe.fireOff(),t}G("act-fire").addEventListener("click",async()=>{await pi(!0),Ui();const i=!Rt.fireOn;if(i&&!To(!0))return ge("모닥불은 밤에만 켤 수 있어요");i?ge("모닥불을 켰어요. 동작 메뉴에서 가래떡을 구워 보세요",4e3):To(!1)});async function LM(){if(Rt.night<.3)return ge("밤이 되면 모닥불에 가래떡을 구울 수 있어요 (🌙 단추)",4e3);await pi(!0),Rt.fireOn?Rt.act("tteok"):(To(!0),setTimeout(()=>Rt.act("tteok"),900))}const su="padoseojae.wishes";function Zs(){if(Rt.night>.6&&Rt.view==="seat"&&document.visibilityState==="visible"&&G("star-fall").hidden){const i=G("star-fall"),t=innerWidth,e=innerHeight;i.style.left=t*(.3+Math.random()*.45)+"px",i.style.top=e*(.02+Math.random()*.08)+"px",i.hidden=!1,i.style.animation="none",i.offsetWidth,i.style.animation="",clearTimeout(Zs.t),Zs.t=setTimeout(()=>{i.hidden=!0},6e3),Zs.told||(Zs.told=!0,ge("별똥별이 지나가요! 눌러서 소원을 빌어 보세요 🌠",4500))}setTimeout(Zs,18e3+Math.random()*25e3)}setTimeout(Zs,6e3);G("star-fall").addEventListener("pointerdown",()=>{if(G("star-fall").hidden)return;G("star-fall").hidden=!0,Pi&&pe.twinkle(),G("dlg-wish").hidden=!1;let i=0;try{i=JSON.parse(localStorage.getItem(su)||"[]").length}catch{}G("wish-count").textContent=i?`지금까지 별에 보낸 소원 ${i}개`:"",G("wish-text").focus()});G("wish-close").addEventListener("click",()=>{G("dlg-wish").hidden=!0});G("wish-ok").addEventListener("click",()=>{const i=G("wish-text").value.trim();if(!i)return ge("소원을 먼저 적어 주세요");try{const t=JSON.parse(localStorage.getItem(su)||"[]");t.push({t:i,at:Date.now()}),localStorage.setItem(su,JSON.stringify(t))}catch{}hi.addWish(i),G("wish-text").value="",G("dlg-wish").hidden=!0,pe.twinkle(),Rt.act("clap"),ge("소원이 별을 타고 날아갔어요 ✨",4e3)});const io=[["책은 한 번에 한 사람에게 말을 건다.","파도서재 메모"],["오늘 읽은 한 문장이 내일의 나를 조금 바꾼다.","파도서재 메모"],["가장 중요한 것은 눈에 보이지 않아.","생텍쥐페리, 「어린 왕자」"],["네가 네 장미에게 들인 시간 때문에 네 장미가 그토록 소중한 거야.","생텍쥐페리, 「어린 왕자」"],["행복한 가정은 모두 비슷하고, 불행한 가정은 저마다의 이유로 불행하다.","톨스토이, 「안나 카레니나」"],["내일은 또 다른 날이니까.","마거릿 미첼, 「바람과 함께 사라지다」"],["나는 생각한다, 그러므로 나는 존재한다.","데카르트, 「방법서설」"],["새는 알에서 나오려고 투쟁한다. 알은 세계이다.","헤르만 헤세, 「데미안」"],["우리가 할 수 있는 것은 주어진 시간으로 무엇을 할지 정하는 것뿐이야.","톨킨, 「반지의 제왕」"],["천천히 서두르라.","옛 라틴어 격언"],["한 권의 책을 읽은 사람은 그만큼의 바다를 건넌 사람이다.","파도서재 메모"],["우리는 모두 시궁창에 있지만, 그중 몇몇은 별을 바라보고 있다.","오스카 와일드, 「윈더미어 부인의 부채」"]],ef="padoseojae.bottleIdx";function Ao(i){clearTimeout(Ao.t),Ao.t=setTimeout(()=>{Rt.bottleVisible||(Rt.showBottle(!0),ge("파도가 유리병을 데려왔어요. 눌러 보세요",4500))},i)}Ao(45e3);Rt.pick.onBottle=()=>{Pi&&pe.shell();let i=0;try{i=(+localStorage.getItem(ef)||0)%io.length,localStorage.setItem(ef,String(i+1))}catch{i=Math.floor(Math.random()*io.length)}G("bottle-quote").textContent=io[i][0],G("bottle-src").textContent="— "+io[i][1],G("dlg-bottle").hidden=!1,Rt.showBottle(!1)};G("bottle-close").addEventListener("click",()=>{G("dlg-bottle").hidden=!0,Ao(15e4+Math.random()*12e4)});const Ap="padoseojae.castle.v1",zu=20*60,or=5,vr=zu*or,qe=(()=>{let i=null;try{i=JSON.parse(localStorage.getItem(Ap)||"null")}catch{}return(!i||typeof i.sec!="number"||!Array.isArray(i.stamps))&&(i={sec:0,stamps:[]}),i.stamps=i.stamps.filter(t=>typeof t=="number"&&t>0),i.sec=Math.max(0,Math.min(vr-1,i.sec||0)),i})(),Cp=()=>{try{localStorage.setItem(Ap,JSON.stringify(qe))}catch{}},qo=()=>Math.min(or,Math.floor(qe.sec/zu)),Rp=["맨 모래","모래 더미","둥근 성벽","큰 탑","작은 탑 세 개","지붕과 깃발"];let sr=qo(),mo=!1;Rt.setCastleLevel(sr);function Vu(i){const t=qe.sec;qe.sec+=i;let e=0;for(;qe.sec>=vr;)qe.sec-=vr,e++,qe.stamps.push(Date.now());if(Cp(),e){mo=!0,sr=or,Rt.setCastleLevel(or,{animate:!0}),pe.twinkle(),Rt.act("clap"),ge(`모래성을 완성했어요! 🏰 스탬프 ${qe.stamps.length}개째`,6e3),setTimeout(()=>Yo(!0),1600);return}const n=qo();n>Math.floor(t/zu)&&n>0?(mo=!1,sr=n,Rt.setCastleLevel(n,{animate:!0}),pe.twinkle(),ge(`모래를 조금 더 쌓았어요. ${Rp[n]} (${n}/${or}단계) 🏖️`,5e3)):!mo&&sr!==n&&(sr=n,Rt.setCastleLevel(n)),G("dlg-castle")&&!G("dlg-castle").hidden&&Pp()}setInterval(()=>{document.visibilityState==="visible"&&Vu(5)},5e3);const DM=i=>{const t=new Date(i);return`${String(t.getFullYear()).slice(2)}.${t.getMonth()+1}.${t.getDate()}`};function Pp(i){const t=qo(),e=Math.ceil((vr-qe.sec)/60),n=qe.stamps.length;G("castle-now").textContent=mo&&t===0?"방금 완성했어요! 다음 모래성은 맨 모래부터 다시 쌓아요":`지금 ${t}/${or}단계 · ${Rp[t]}`,G("castle-bar").style.setProperty("--p",(qe.sec/vr*100).toFixed(1)+"%"),G("castle-bar").setAttribute("aria-valuenow",String(Math.floor(qe.sec/60))),G("castle-left").textContent=`완성까지 ${e}분 더 읽으면 돼요 (20분마다 한 단계)`,G("castle-count").textContent=n?`지금까지 모래성 ${n}개를 완성했어요`:"아직 완성한 모래성이 없어요. 100분을 채우면 첫 스탬프를 찍어요";const s=G("castle-stamps");s.textContent="";const r=Math.max(10,Math.ceil((n+1)/5)*5);for(let a=0;a<r;a++){const o=document.createElement("li");if(a<n){o.className="on"+(i&&a===n-1?" fresh":""),o.innerHTML='<span aria-hidden="true">🏰</span>';const l=document.createElement("small");l.textContent=DM(qe.stamps[a]),o.appendChild(l),o.title=`${a+1}번째 모래성 · ${Np(qe.stamps[a])}`}else o.className="off",o.textContent=String(a+1);s.appendChild(o)}}function Yo(i){Ui(),Pp(i),G("dlg-castle").hidden=!1,i&&pe.shell()}Rt.pick.onCastle=()=>{pe.tick(),Yo(!1)};G("castle-close").addEventListener("click",()=>{G("dlg-castle").hidden=!0});G("jr-castle").addEventListener("click",()=>{G("dlg-journal").hidden=!0,Yo(!1)});window.__castle={add:i=>Vu(i*60),get state(){return{...qe,lv:qo(),shown:sr}},open:()=>Yo(!1)};EM({S:Rt,journal:hi,audio:fn,sfx:pe,tip:ge,soundOn:()=>Pi});let NM=0;const nf=["뿅","뀨","꼬륵","챱","*.*","+••+","집게 조심!","사각사각","안녕?","...!","♪","킁"];Rt.pick.onCrab=(i,t,e)=>{var s;Pi&&((s=pe.yip)==null||s.call(pe)),!e&&++NM===5&&(Rt.addCrabFriend(),setTimeout(()=>ge("꽃게 친구가 놀러 왔어요 🦀🦀",4e3),600));const n=document.createElement("div");n.className="bubble",n.textContent=nf[Math.floor(Math.random()*nf.length)],n.style.left=i+G("c").getBoundingClientRect().left+"px",n.style.top=t+"px",G("app").appendChild(n),setTimeout(()=>n.remove(),1700)};Rt.pick.onShell=i=>{ea=i,pe.shell(),setTimeout(()=>Ep(Di[i],!0),380)};Rt.pick.onOther=i=>Ep(i,!1,i.who);G("shell-cancel").addEventListener("click",()=>{G("dlg-shell").hidden=!0});G("shell-del").addEventListener("click",()=>{delete Di[ea],ku(),G("dlg-shell").hidden=!0,ge("조개에서 쪽지를 꺼냈어요. 📒 남긴 글에는 그대로 남아 있어요",4500)});G("shell-ok").addEventListener("click",()=>{const i=G("shell-title").value.trim(),t=G("shell-text").value.trim();if(!i&&!t)return ge("책 제목이나 남길 말을 적어 주세요");const e=Di[ea],n=(e==null?void 0:e.ref)||(e==null?void 0:e.at)||Date.now();Di[ea]={title:i,text:t,at:Date.now(),ref:n},ku(),hi.putShell(ea,{ref:n,title:i,text:t}),pe.shellClose(),G("dlg-shell").hidden=!0,ge("조개 속에 쪽지를 넣었어요. 반짝이는 조개를 누르면 다시 읽을 수 있어요"),ci.saved({title:i,text:t})});Rt.pick.onTap=(i,t,e)=>{const n=G("c").getBoundingClientRect(),s=document.createElement("div");s.className="tap-ring"+(e?" hit":""),s.style.left=i+n.left+"px",s.style.top=t+n.top+"px",G("app").appendChild(s),setTimeout(()=>s.remove(),700)};var ci=CM({S:Rt,tip:ge,sfx:pe});const sl=["low","mid","high"];G("btn-quality").textContent=`품질: ${Rt.Q.label}`;G("btn-quality").addEventListener("click",()=>{const i=sl[(sl.indexOf(Rt.qName)+1)%sl.length];let t=!1;try{sessionStorage.setItem("s5q",i),t=!0}catch{}if(t&&!gr.get("quality"))location.reload();else{const e=new URL(location.href);e.searchParams.set("quality",i),location.href=e.toString()}});function Ip(){G("btn-fill").hidden=innerWidth/innerHeight<=fp+.01}Ip();addEventListener("resize",Ip);var rf;{const i=matchMedia("(orientation: landscape) and (max-height: 500px)");let t=!1;const e=()=>{gr.get("fill")||(i.matches&&!document.body.classList.contains("fill")?(document.body.classList.add("fill"),t=!0):!i.matches&&t&&(document.body.classList.remove("fill"),t=!1),G("btn-fill").setAttribute("aria-pressed",String(document.body.classList.contains("fill"))),dispatchEvent(new Event("resize")))};(rf=i.addEventListener)==null||rf.call(i,"change",e),e()}G("btn-fill").addEventListener("click",()=>{const i=document.body.classList.toggle("fill");G("btn-fill").setAttribute("aria-pressed",String(i)),dispatchEvent(new Event("resize"))});G("hud").hidden=gr.get("hud")!=="1";setInterval(()=>{if(G("hud").hidden)return;const i=Rt.stats();G("hud").textContent=`초당 ${i.fps}장 (상한 ${i.fpsCap}) · 한 장 ${i.workMs}ms
품질 ${Eo[i.quality].label} · ${i.size[0]}×${i.size[1]} ×${i.pixelRatio} · 그리기 ${i.calls}회`},500);window.__s5=Rt;window.__ui={music:on,audio:fn,sfx:pe,toggle:Uu,notes:()=>Di,journal:hi};const Gu="padoseojae.timer.v1";let Tn=null;const Lp=i=>{const t=Math.max(0,Math.ceil(i/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function $o(){const i=!!Tn;G("btn-timer").classList.toggle("on",i),G("timer-text").textContent=i?Lp(Tn.end-Date.now()):"타이머",G("timer-h").textContent=i?`${Tn.min}분 읽는 중`:"얼마나 읽을까요?",G("timer-mins").hidden=i,G("timer-stop").hidden=!i,G("timer-hint").textContent=i?"타이머를 끄고 그냥 쉴 수도 있어요":"시간이 다 되면 물범이 기지개를 켜고 알려 줘요"}function Dp(i){Tn={end:Date.now()+i*6e4/(Number(gr.get("timescale"))>1&&gr.get("fasttimer")?60:1),min:i};try{localStorage.setItem(Gu,JSON.stringify(Tn))}catch{}G("dlg-timer").hidden=!0,$o(),pi(!0),pe.tick(),Rt.act("page"),ge(`${i}분 동안 함께 읽어요`)}function Co(i){const t=Tn==null?void 0:Tn.min;Tn=null;try{localStorage.removeItem(Gu)}catch{}$o(),i&&(pe.done(),Rt.act("stretch"),setTimeout(()=>Rt.act("clap"),3700),G("toast").textContent=`${t}분 독서 완료 ✓  오늘도 한 장 넘겼어요`,G("toast").hidden=!1,clearTimeout(Co.t),Co.t=setTimeout(()=>{G("toast").hidden=!0},12e3))}try{const i=JSON.parse(localStorage.getItem(Gu)||"null");i&&i.end>Date.now()&&(Tn=i)}catch{}G("btn-timer").addEventListener("click",()=>{Ui(),$o(),G("dlg-timer").hidden=!1,pe.tick()});document.querySelectorAll("[data-min]").forEach(i=>i.addEventListener("click",()=>Dp(+i.dataset.min)));G("timer-stop").addEventListener("click",()=>{Co(!1),G("dlg-timer").hidden=!0,ge("타이머를 껐어요")});G("timer-close").addEventListener("click",()=>{G("dlg-timer").hidden=!0});G("toast").addEventListener("click",()=>{G("toast").hidden=!0});setInterval(()=>{Tn&&(Date.now()>=Tn.end?Co(!0):G("timer-text").textContent=Lp(Tn.end-Date.now()))},500);$o();window.__timer={start:Dp,finish:()=>{Tn&&(Tn.end=Date.now()-1)}};setTimeout(()=>{Rt.view==="seat"&&ge("반짝이는 조개를 누르면 쪽지를 남길 수 있어요 · 오른쪽에서 동작을 골라 보세요",5500)},1800);const UM={sand:"✍️ 모래글씨",shell:"🐚 조개 쪽지",wish:"🌠 소원",quote:"📓 옮겨 적은 구절"};let go="all";const Np=i=>{const t=new Date(i);return`${t.getFullYear()}.${t.getMonth()+1}.${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`};function jo(){var n;const i=hi.all.reverse(),t=i.filter(s=>go==="all"||s.kind===go);G("jr-count").textContent=i.length?`모두 ${i.length}개 · 이 기기(브라우저)에 저장돼요`:"",document.querySelectorAll("[data-jf]").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.jf===go)));const e=G("jr-list");if(e.textContent="",!t.length){const s=document.createElement("li");s.className="empty",s.textContent=i.length?"이 종류로 남긴 글은 아직 없어요":"아직 남긴 글이 없어요. 모래글씨나 조개 쪽지를 남겨 보세요",e.appendChild(s);return}for(const s of t){const r=document.createElement("li"),a=document.createElement("div");if(a.className="jr-head",a.textContent=`${UM[s.kind]} · ${Np(s.at)}`,r.appendChild(a),s.kind==="sand"&&s.strokes){const c=document.createElement("canvas");c.width=360,c.height=120,c.className="jr-sand",Ho(c.getContext("2d"),360,120,Go(s.strokes,"#000",360,120)),r.appendChild(c)}else{if(s.title){const c=document.createElement("b");c.textContent=`『${s.title}』`,r.appendChild(c)}if(s.text){const c=document.createElement("p");(n=s.marks)!=null&&n.length?dp(c,s.text,s.marks):c.textContent=s.text,r.appendChild(c)}if(s.src){const c=document.createElement("p");c.className="jr-src",c.textContent="— "+s.src,r.appendChild(c)}}const o=document.createElement("div");if(o.className="jr-btns",s.kind==="sand"){const c=document.createElement("button");c.type="button",c.textContent="다시 모래에 새기기",c.onclick=async()=>{const u=s.strokes?{strokes:s.strokes}:{text:s.text,font:s.font};await mr(an.find(h=>h.id===s.font)||an[0],s.text||"가"),G("dlg-journal").hidden=!0,Rt.view!=="seat"&&Rt.setView("seat"),pi(!0),Rt.act("write"),Rt.writeSand(u,{delay:.75});try{localStorage.setItem(Bu,JSON.stringify(u))}catch{}},o.appendChild(c)}const l=document.createElement("button");l.type="button",l.textContent="지우기",l.className="jr-del",l.onclick=()=>{l.dataset.sure?(hi.remove(s.id),jo()):(l.dataset.sure="1",l.textContent="정말 지울까요?",setTimeout(()=>{l.isConnected&&(delete l.dataset.sure,l.textContent="지우기")},3e3))},o.appendChild(l),r.appendChild(o),e.appendChild(r)}}function FM(i){if(!i||!Array.isArray(i.stamps))return;const t=new Set(qe.stamps);for(const e of i.stamps)typeof e=="number"&&e>0&&!t.has(e)&&(qe.stamps.push(e),t.add(e));qe.stamps.sort((e,n)=>e-n),typeof i.sec=="number"&&i.sec>qe.sec&&i.sec<vr&&(qe.sec=i.sec),Cp(),Vu(0)}G("act-journal").addEventListener("click",()=>{Ui(),pe.tick(),jo(),G("dlg-journal").hidden=!1});G("jr-close").addEventListener("click",()=>{G("dlg-journal").hidden=!0});document.querySelectorAll("[data-jf]").forEach(i=>i.addEventListener("click",()=>{go=i.dataset.jf,jo()}));G("jr-export").addEventListener("click",()=>{if(!hi.all.length&&!qe.stamps.length)return ge("아직 내보낼 글이 없어요");hi.exportFile({castle:qe}),ge("남긴 글을 파일로 저장했어요. 다른 기기에서 불러올 수 있어요",4500)});G("jr-import").addEventListener("click",()=>G("jr-file").click());G("jr-file").addEventListener("change",async()=>{const i=G("jr-file").files[0];if(G("jr-file").value="",!!i)try{const t=await hi.importFile(i,e=>FM(e==null?void 0:e.castle));jo(),ge(t?`남긴 글 ${t}개를 불러왔어요`:"새로 불러올 글이 없어요 (이미 모두 있어요)",4e3)}catch{ge("이 파일은 불러올 수 없어요. 파도서재에서 내보낸 파일인지 확인해 주세요",5e3)}});G("dlg-sand").addEventListener("selectstart",i=>{/^(INPUT|TEXTAREA)$/.test(i.target.tagName)||i.preventDefault()});
