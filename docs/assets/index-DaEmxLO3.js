(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nl="170",hp=0,Ou=1,dp=2,Pd=1,Id=2,wi=3,Ri=0,bn=1,Be=2,Hi=0,js=1,Zn=2,Bu=3,ku=4,Ld=5,Ei=100,fp=101,Dd=102,pp=103,mp=104,gp=200,Dc=201,vp=202,_p=203,Nc=204,Uc=205,xp=206,yp=207,Mp=208,Sp=209,bp=210,wp=211,Ep=212,Tp=213,Ap=214,Fc=0,Oc=1,Bc=2,Qs=3,kc=4,zc=5,Vc=6,Gc=7,Nd=0,Cp=1,Rp=2,Wi=0,Pp=1,Ip=2,Lp=3,Dp=4,Np=5,Up=6,Fp=7,zu="attached",Op="detached",Ud=300,tr=301,er=302,Hc=303,Wc=304,ca=306,nr=1e3,ds=1001,Xc=1002,Fn=1003,Bp=1004,io=1005,Cn=1006,Na=1007,fs=1008,ei=1009,Fd=1010,Od=1011,Gr=1012,Ul=1013,ms=1014,ai=1015,lr=1016,Fl=1017,Ol=1018,ir=1020,Bd=35902,kd=1021,zd=1022,Gn=1023,Vd=1024,Gd=1025,Js=1026,sr=1027,Bl=1028,kl=1029,Hd=1030,zl=1031,Vl=1033,ko=33776,zo=33777,Vo=33778,Go=33779,qc=35840,Yc=35841,$c=35842,jc=35843,Jc=36196,Kc=37492,Zc=37496,Qc=37808,tl=37809,el=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,ul=37819,hl=37820,dl=37821,Ho=36492,fl=36494,pl=36495,Wd=36283,ml=36284,gl=36285,vl=36286,Xd=2200,kp=2201,zp=2202,Ko=2300,_l=2301,Ua=2302,Ws=2400,Xs=2401,Zo=2402,Gl=2500,Hl=2501,Vp=3200,Gp=3201,qd=0,Hp=1,Vi="",Ne="srgb",ur="srgb-linear",la="linear",Re="srgb",ws=7680,Vu=519,Wp=512,Xp=513,qp=514,Yd=515,Yp=516,$p=517,jp=518,Jp=519,xl=35044,Gu="300 es",Ti=2e3,Qo=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hu=1234567;const Fr=Math.PI/180,Hr=180/Math.PI;function Hn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function Wl(i,t){return(i%t+t)%t}function Kp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zp(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function Qp(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function t0(i,t=1){return t-Math.abs(Wl(i,t*2)-t)}function e0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function n0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function i0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function s0(i,t){return i+Math.random()*(t-i)}function r0(i){return i*(.5-Math.random())}function o0(i){i!==void 0&&(Hu=i);let t=Hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function a0(i){return i*Fr}function c0(i){return i*Hr}function l0(i){return(i&i-1)===0&&i!==0}function u0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function h0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Qe={DEG2RAD:Fr,RAD2DEG:Hr,generateUUID:Hn,clamp:en,euclideanModulo:Wl,mapLinear:Kp,inverseLerp:Zp,lerp:Or,damp:Qp,pingpong:t0,smoothstep:e0,smootherstep:n0,randInt:i0,randFloat:s0,randFloatSpread:r0,seededRandom:o0,degToRad:a0,radToDeg:c0,isPowerOfTwo:l0,ceilPowerOfTwo:u0,floorPowerOfTwo:h0,setQuaternionFromProperEuler:d0,normalize:Ae,denormalize:Kn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,n,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],S=s[1],M=s[4],_=s[7],R=s[2],T=s[5],b=s[8];return r[0]=o*v+a*S+l*R,r[3]=o*p+a*M+l*T,r[6]=o*m+a*_+l*b,r[1]=c*v+u*S+h*R,r[4]=c*p+u*M+h*T,r[7]=c*m+u*_+h*b,r[2]=d*v+f*S+g*R,r[5]=d*p+f*M+g*T,r[8]=d*m+f*_+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new ee;function $d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function f0(){const i=Wr("canvas");return i.style.display="block",i}const Wu={};function Nr(i){i in Wu||(Wu[i]=!0,console.warn(i))}function p0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function m0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function g0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ye={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=Ks(i.r),i.g=Ks(i.g),i.b=Ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?la:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Xu=[.64,.33,.3,.6,.15,.06],qu=[.2126,.7152,.0722],Yu=[.3127,.329],$u=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye.define({[ur]:{primaries:Xu,whitePoint:Yu,transfer:la,toXYZ:$u,fromXYZ:ju,luminanceCoefficients:qu,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Xu,whitePoint:Yu,transfer:Re,toXYZ:$u,fromXYZ:ju,luminanceCoefficients:qu,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let Es;class v0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=Wr("canvas")),Es.width=t.width,Es.height=t.height;const n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let _0=0;class jd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?v0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x0=0;class un extends vs{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=ds,s=ds,r=Cn,o=fs,a=Gn,l=ei,c=un.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Hn(),this.name="",this.source=new jd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case ds:t.x=t.x<0?0:1;break;case Xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case ds:t.y=t.y<0?0:1;break;case Xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ud;un.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(f+1)/2,R=(m+1)/2,T=(u+d)/4,b=(h+v)/4,A=(g+p)/4;return M>_&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=b/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=b/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-g)*(p-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class y0 extends vs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends y0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jd extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class M0 extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let p=1-a;const m=l*d+c*f+u*g+h*v,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const R=Math.sqrt(M),T=Math.atan2(R,m*S);p=Math.sin(p*T)/R,a=Math.sin(a*T)/R}const _=a*S;if(l=l*p+d*_,c=c*p+f*_,u=u*p+g*_,h=h*p+v*_,p===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-a*f,t[e+2]=c*g+u*f+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ju.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new I,Ju=new li;class hr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),so.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),so.copy(n.boundingBox)),so.applyMatrix4(t.matrixWorld),this.union(so)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),ro.subVectors(this.max,Sr),Ts.subVectors(t.a,Sr),As.subVectors(t.b,Sr),Cs.subVectors(t.c,Sr),Di.subVectors(As,Ts),Ni.subVectors(Cs,As),es.subVectors(Ts,Cs);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-es.z,es.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,es.z,0,-es.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-es.y,es.x,0];return!ka(e,Ts,As,Cs,ro)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,Ts,As,Cs,ro))?!1:(oo.crossVectors(Di,Ni),e=[oo.x,oo.y,oo.z],ka(e,Ts,As,Cs,ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xi=[new I,new I,new I,new I,new I,new I,new I,new I],Yn=new I,so=new hr,Ts=new I,As=new I,Cs=new I,Di=new I,Ni=new I,es=new I,Sr=new I,ro=new I,oo=new I,ns=new I;function ka(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);const a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),u=n.dot(ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const S0=new hr,br=new I,za=new I;class dr{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):S0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);const e=br.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(za)),this.expandByPoint(br.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new I,Va=new I,ao=new I,Ui=new I,Ga=new I,co=new I,Ha=new I;class ua{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Va.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Va);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ao),a=Ui.dot(this.direction),l=-Ui.dot(ao),c=Ui.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Va).addScaledVector(ao,d),f}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,n,s,r){Ga.subVectors(e,t),co.subVectors(n,t),Ha.crossVectors(Ga,co);let o=this.direction.dot(Ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);const l=a*this.direction.dot(co.crossVectors(Ui,co));if(l<0)return null;const c=a*this.direction.dot(Ga.cross(Ui));if(c<0||l+c>o)return null;const u=-a*Ui.dot(Ha);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,p){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,p)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,v=a*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b0,t,w0)}lookAt(t,e,n){const s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Fi.crossVectors(n,Nn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Fi.crossVectors(n,Nn)),Fi.normalize(),lo.crossVectors(Nn,Fi),s[0]=Fi.x,s[4]=lo.x,s[8]=Nn.x,s[1]=Fi.y,s[5]=lo.y,s[9]=Nn.y,s[2]=Fi.z,s[6]=lo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],S=n[3],M=n[7],_=n[11],R=n[15],T=s[0],b=s[4],A=s[8],y=s[12],x=s[1],C=s[5],N=s[9],D=s[13],G=s[2],J=s[6],Y=s[10],j=s[14],k=s[3],rt=s[7],ht=s[11],dt=s[15];return r[0]=o*T+a*x+l*G+c*k,r[4]=o*b+a*C+l*J+c*rt,r[8]=o*A+a*N+l*Y+c*ht,r[12]=o*y+a*D+l*j+c*dt,r[1]=u*T+h*x+d*G+f*k,r[5]=u*b+h*C+d*J+f*rt,r[9]=u*A+h*N+d*Y+f*ht,r[13]=u*y+h*D+d*j+f*dt,r[2]=g*T+v*x+p*G+m*k,r[6]=g*b+v*C+p*J+m*rt,r[10]=g*A+v*N+p*Y+m*ht,r[14]=g*y+v*D+p*j+m*dt,r[3]=S*T+M*x+_*G+R*k,r[7]=S*b+M*C+_*J+R*rt,r[11]=S*A+M*N+_*Y+R*ht,r[15]=S*y+M*D+_*j+R*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+p*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],S=h*p*c-v*d*c+v*l*f-a*p*f-h*l*m+a*d*m,M=g*d*c-u*p*c-g*l*f+o*p*f+u*l*m-o*d*m,_=u*v*c-g*h*c+g*a*f-o*v*f-u*a*m+o*h*m,R=g*h*l-u*v*l-g*a*d+o*v*d+u*a*p-o*h*p,T=e*S+n*M+s*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=S*b,t[1]=(v*d*r-h*p*r-v*s*f+n*p*f+h*s*m-n*d*m)*b,t[2]=(a*p*r-v*l*r+v*s*c-n*p*c-a*s*m+n*l*m)*b,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*b,t[4]=M*b,t[5]=(u*p*r-g*d*r+g*s*f-e*p*f-u*s*m+e*d*m)*b,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*b,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*b,t[8]=_*b,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*m-e*h*m)*b,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*m+e*a*m)*b,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*b,t[12]=R*b,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*p+e*h*p)*b,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*p-e*a*p)*b,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,p=o*h,m=a*h,S=l*c,M=l*u,_=l*h,R=n.x,T=n.y,b=n.z;return s[0]=(1-(v+m))*R,s[1]=(f+_)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+m))*T,s[6]=(p+S)*T,s[7]=0,s[8]=(g+M)*b,s[9]=(p-S)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Rs.set(s[0],s[1],s[2]).length();const o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const c=1/r,u=1/o,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ti){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Ti)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Qo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ti){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*c,f=(n+s)*u;let g,v;if(a===Ti)g=(o+r)*h,v=-2*h;else if(a===Qo)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Rs=new I,$n=new le,b0=new I(0,0,0),w0=new I(1,1,1),Fi=new I,lo=new I,Nn=new I,Ku=new le,Zu=new li;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let E0=0;const Qu=new I,Ps=new li,Mi=new le,uo=new I,wr=new I,T0=new I,A0=new li,th=new I(1,0,0),eh=new I(0,1,0),nh=new I(0,0,1),ih={type:"added"},C0={type:"removed"},Is={type:"childadded",child:null},Wa={type:"childremoved",child:null};class Xe extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new I,e=new hi,n=new li,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ee}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return Qu.copy(t).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(wr,uo,this.up):Mi.lookAt(uo,wr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C0),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,T0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,A0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new I(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new I,Si=new I,Xa=new I,bi=new I,Ls=new I,Ds=new I,sh=new I,qa=new I,Ya=new I,$a=new I,ja=new Me,Ja=new Me,Ka=new Me;class Vn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Si.subVectors(n,e),Xa.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(Si),l=jn.dot(Xa),c=Si.dot(Si),u=Si.dot(Xa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ja.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),ja.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ja,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Si.subVectors(t,e),jn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),jn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),qa.subVectors(t,n);const l=Ls.dot(qa),c=Ds.dot(qa);if(l<=0&&c<=0)return e.copy(n);Ya.subVectors(t,s);const u=Ls.dot(Ya),h=Ds.dot(Ya);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ls,o);$a.subVectors(t,r);const f=Ls.dot($a),g=Ds.dot($a);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ds,a);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return sh.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(sh,a);const m=1/(p+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Wl(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const n=Kd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ye.fromWorkingColorSpace(pn.copy(this),t),Math.round(en(pn.r*255,0,255))*65536+Math.round(en(pn.g*255,0,255))*256+Math.round(en(pn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(pn.copy(this),e);const n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ne){ye.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,n=pn.g,s=pn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(ho);const n=Or(Oi.h,ho.h,e),s=Or(Oi.s,ho.s,e),r=Or(Oi.l,ho.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Jt;Jt.NAMES=Kd;let R0=0;class Yi extends vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Hn(),this.name="",this.blending=js,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Uc&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends Yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ye=new I,fo=new at;class nn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xl,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xl&&(t.usage=this.usage),t}}class ql extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zd extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let P0=0;const kn=new le,Qa=new Xe,Ns=new I,Un=new hr,Er=new hr,tn=new I;class ke extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?Zd:ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Un.min,Er.min),Un.expandByPoint(tn),tn.addVectors(Un.max,Er.max),Un.expandByPoint(tn)):(Un.expandByPoint(Er.min),Un.expandByPoint(Er.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)tn.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),tn.add(Ns)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const c=new I,u=new I,h=new I,d=new at,f=new at,g=new at,v=new I,p=new I;function m(A,y,x){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,x),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),a[A].add(v),a[y].add(v),a[x].add(v),l[A].add(p),l[y].add(p),l[x].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,y=S.length;A<y;++A){const x=S[A],C=x.start,N=x.count;for(let D=C,G=C+N;D<G;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new I,_=new I,R=new I,T=new I;function b(A){R.fromBufferAttribute(s,A),T.copy(R);const y=a[A];M.copy(y),M.sub(R.multiplyScalar(R.dot(y))).normalize(),_.crossVectors(T,y);const C=_.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,y=S.length;A<y;++A){const x=S[A],C=x.start,N=x.count;for(let D=C,G=C+N;D<G;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new nn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rh=new le,is=new ua,po=new dr,oh=new I,mo=new I,go=new I,vo=new I,tc=new I,_o=new I,ah=new I,xo=new I;class ot extends Xe{constructor(t=new ke,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(tc.fromBufferAttribute(h,t),o?_o.addScaledVector(tc,u):_o.addScaledVector(tc.sub(e),u))}e.add(_o)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(po.containsPoint(is.origin)===!1&&(is.intersectSphere(po,oh)===null||is.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(rh.copy(r).invert(),is.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],S=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=S,R=M;_<R;_+=3){const T=a.getX(_),b=a.getX(_+1),A=a.getX(_+2);s=yo(this,m,t,n,c,u,h,T,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const S=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=yo(this,o,t,n,c,u,h,S,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=o[p.materialIndex],S=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=S,R=M;_<R;_+=3){const T=_,b=_+1,A=_+2;s=yo(this,m,t,n,c,u,h,T,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const S=p,M=p+1,_=p+2;s=yo(this,o,t,n,c,u,h,S,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function I0(i,t,e,n,s,r,o,a){let l;if(t.side===bn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:i}}function yo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,mo),i.getVertexPosition(l,go),i.getVertexPosition(c,vo);const u=I0(i,t,e,n,mo,go,vo,ah);if(u){const h=new I;Vn.getBarycoord(ah,mo,go,vo,h),s&&(u.uv=Vn.getInterpolatedAttribute(s,a,l,c,h,new at)),r&&(u.uv1=Vn.getInterpolatedAttribute(r,a,l,c,h,new at)),o&&(u.normal=Vn.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};Vn.getNormal(mo,go,vo,d.normal),u.face=d,u.barycoord=h}return u}class sn extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(h,2));function g(v,p,m,S,M,_,R,T,b,A,y){const x=_/b,C=R/A,N=_/2,D=R/2,G=T/2,J=b+1,Y=A+1;let j=0,k=0;const rt=new I;for(let ht=0;ht<Y;ht++){const dt=ht*C-D;for(let Pt=0;Pt<J;Pt++){const Vt=Pt*x-N;rt[v]=Vt*S,rt[p]=dt*M,rt[m]=G,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[m]=T>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Pt/b),h.push(1-ht/A),j+=1}}for(let ht=0;ht<A;ht++)for(let dt=0;dt<b;dt++){const Pt=d+dt+J*ht,Vt=d+dt+J*(ht+1),K=d+(dt+1)+J*(ht+1),st=d+(dt+1)+J*ht;l.push(Pt,Vt,st),l.push(Vt,K,st),k+=6}a.addGroup(f,k,y),f+=k,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){const t={};for(let e=0;e<i.length;e++){const n=rr(i[e]);for(const s in n)t[s]=n[s]}return t}function L0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}const D0={clone:rr,merge:yn};var N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class tf extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new I,ch=new at,lh=new at;class Mn extends tf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,ch,lh),e.subVectors(lh,ch)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Us=-90,Fs=1;class F0 extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Us,Fs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(Us,Fs,t,e);r.layers=this.layers,this.add(r);const o=new Mn(Us,Fs,t,e);o.layers=this.layers,this.add(o);const a=new Mn(Us,Fs,t,e);a.layers=this.layers,this.add(a);const l=new Mn(Us,Fs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ef extends un{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class O0 extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ef(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Hi});r.uniforms.tEquirect.value=e;const o=new ot(s,r),a=e.minFilter;return e.minFilter===fs&&(e.minFilter=Cn),new F0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ec=new I,B0=new I,k0=new ee;class zi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ec.subVectors(n,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||k0.getNormalMatrix(t),s=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ss=new dr,Mo=new I;class Yl{constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],S=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,p-f,_-m).normalize(),n[1].setComponents(l+r,d+c,p+f,_+m).normalize(),n[2].setComponents(l+o,d+u,p+g,_+S).normalize(),n[3].setComponents(l-o,d-u,p-g,_-S).normalize(),n[4].setComponents(l-a,d-h,p-v,_-M).normalize(),e===Ti)n[5].setComponents(l+a,d+h,p+v,_+M).normalize();else if(e===Qo)n[5].setComponents(a,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function z0(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class We extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){const S=m*d-o;for(let M=0;M<c;M++){const _=M*h-r;g.push(_,-S,0),v.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const M=S+c*m,_=S+c*(m+1),R=S+1+c*(m+1),T=S+1+c*m;f.push(M,_,T),f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.widthSegments,t.heightSegments)}}var V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,J0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,hv=`#define STANDARD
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 color;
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
}`,_v=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:V0,alphahash_pars_fragment:G0,alphamap_fragment:H0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:Y0,aomap_pars_fragment:$0,batching_pars_vertex:j0,batching_vertex:J0,begin_vertex:K0,beginnormal_vertex:Z0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:cm,color_vertex:lm,common:um,cube_uv_reflection_fragment:hm,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:vm,colorspace_pars_fragment:_m,envmap_fragment:xm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Dm,envmap_vertex:bm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Vm,lights_fragment_end:Gm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:$m,map_particle_fragment:jm,map_particle_pars_fragment:Jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:hg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:vg,dithering_fragment:_g,dithering_pars_fragment:xg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:wg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:kg,background_vert:zg,background_frag:Vg,backgroundCube_vert:Gg,backgroundCube_frag:Hg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distanceRGBA_vert:$g,distanceRGBA_frag:jg,equirect_vert:Jg,equirect_frag:Kg,linedashed_vert:Zg,linedashed_frag:Qg,meshbasic_vert:tv,meshbasic_frag:ev,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:cv,meshphong_frag:lv,meshphysical_vert:uv,meshphysical_frag:hv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:_v,sprite_frag:xv},wt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},oi={basic:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:yn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:yn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:yn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:yn([wt.points,wt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:yn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:yn([wt.common,wt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:yn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:yn([wt.sprite,wt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:yn([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:yn([wt.lights,wt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};oi.physical={uniforms:yn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const So={r:0,b:0,g:0},rs=new hi,yv=new le;function Mv(i,t,e,n,s,r,o){const a=new Jt(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1;const _=g(S);_===null?m(a,l):_&&_.isColor&&(m(_,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===ca)?(u===void 0&&(u=new ot(new sn(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:rr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rs.copy(M.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(rs)),u.material.toneMapped=ye.getTransfer(_.colorSpace)!==Re,(h!==_||d!==_.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ot(new We(2,2),new Rn({name:"BackgroundMaterial",uniforms:rr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ye.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,M){S.getRGB(So,Qd(i)),n.buffers.color.setClear(So.r,So.g,So.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:v,addToRenderList:p}}function Sv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(x,C,N,D,G){let J=!1;const Y=h(D,N,C);r!==Y&&(r=Y,c(r.object)),J=f(x,D,N,G),J&&g(x,D,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(x,C,N,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,C,N){const D=N.wireframe===!0;let G=n[x.id];G===void 0&&(G={},n[x.id]=G);let J=G[C.id];J===void 0&&(J={},G[C.id]=J);let Y=J[D];return Y===void 0&&(Y=d(l()),J[D]=Y),Y}function d(x){const C=[],N=[],D=[];for(let G=0;G<e;G++)C[G]=0,N[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,C,N,D){const G=r.attributes,J=C.attributes;let Y=0;const j=N.getAttributes();for(const k in j)if(j[k].location>=0){const ht=G[k];let dt=J[k];if(dt===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor)),ht===void 0||ht.attribute!==dt||dt&&ht.data!==dt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function g(x,C,N,D){const G={},J=C.attributes;let Y=0;const j=N.getAttributes();for(const k in j)if(j[k].location>=0){let ht=J[k];ht===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor));const dt={};dt.attribute=ht,ht&&ht.data&&(dt.data=ht.data),G[k]=dt,Y++}r.attributes=G,r.attributesNum=Y,r.index=D}function v(){const x=r.newAttributes;for(let C=0,N=x.length;C<N;C++)x[C]=0}function p(x){m(x,0)}function m(x,C){const N=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;N[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),G[x]!==C&&(i.vertexAttribDivisor(x,C),G[x]=C)}function S(){const x=r.newAttributes,C=r.enabledAttributes;for(let N=0,D=C.length;N<D;N++)C[N]!==x[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function M(x,C,N,D,G,J,Y){Y===!0?i.vertexAttribIPointer(x,C,N,G,J):i.vertexAttribPointer(x,C,N,D,G,J)}function _(x,C,N,D){v();const G=D.attributes,J=N.getAttributes(),Y=C.defaultAttributeValues;for(const j in J){const k=J[j];if(k.location>=0){let rt=G[j];if(rt===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const ht=rt.normalized,dt=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;const Vt=Pt.buffer,K=Pt.type,st=Pt.bytesPerElement,bt=K===i.INT||K===i.UNSIGNED_INT||rt.gpuType===Ul;if(rt.isInterleavedBufferAttribute){const $=rt.data,ct=$.stride,mt=rt.offset;if($.isInstancedInterleavedBuffer){for(let xt=0;xt<k.locationSize;xt++)m(k.location+xt,$.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<k.locationSize;xt++)p(k.location+xt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let xt=0;xt<k.locationSize;xt++)M(k.location+xt,dt/k.locationSize,K,ht,ct*st,(mt+dt/k.locationSize*xt)*st,bt)}else{if(rt.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)m(k.location+$,rt.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let $=0;$<k.locationSize;$++)p(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let $=0;$<k.locationSize;$++)M(k.location+$,dt/k.locationSize,K,ht,dt*st,dt/k.locationSize*$*st,bt)}}else if(Y!==void 0){const ht=Y[j];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(k.location,ht);break;case 3:i.vertexAttrib3fv(k.location,ht);break;case 4:i.vertexAttrib4fv(k.location,ht);break;default:i.vertexAttrib1fv(k.location,ht)}}}}S()}function R(){A();for(const x in n){const C=n[x];for(const N in C){const D=C[N];for(const G in D)u(D[G].object),delete D[G];delete C[N]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const C=n[x.id];for(const N in C){const D=C[N];for(const G in D)u(D[G].object),delete D[G];delete C[N]}delete n[x.id]}function b(x){for(const C in n){const N=n[C];if(N[x.id]===void 0)continue;const D=N[x.id];for(const G in D)u(D[G].object),delete D[G];delete N[x.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function bv(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Gn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const A=b===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ei&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ai&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Ev(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zi,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const S=r?0:n,M=S*4;let _=m.clippingState||null;l.value=_,_=u(g,d,M,f);for(let R=0;R!==M;++R)_[R]=e[R];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Tv(i){let t=new WeakMap;function e(o,a){return a===Hc?o.mapping=tr:a===Wc&&(o.mapping=er),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hc||a===Wc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new O0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ha extends tf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qs=4,uh=[.125,.215,.35,.446,.526,.582],us=20,nc=new ha,hh=new Jt;let ic=null,sc=0,rc=0,oc=!1;const ls=(1+Math.sqrt(5))/2,Os=1/ls,dh=[new I(-ls,Os,0),new I(ls,Os,0),new I(-Os,0,ls),new I(Os,0,ls),new I(0,ls,-Os),new I(0,ls,Os),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class fh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=oc,t.scissorTest=!1,bo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:lr,format:Gn,colorSpace:ur,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Cv(r,t,e)}return s}_compileMaterial(t){const e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,nc)}_sceneToCubeUV(t,e,n,s){const a=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(hh),u.toneMapping=Wi,u.autoClear=!1;const f=new Ue({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new ot(new sn,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(hh),v=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const M=this._cubeSize;bo(s,S*M,m>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===tr||t.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;bo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,nc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dh[(s-r-1)%dh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ot(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*us-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):us;p>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${us}`);const m=[];let S=0;for(let b=0;b<us;++b){const A=b/v,y=Math.exp(-A*A/2);m.push(y),b===0?S+=y:b<p&&(S+=2*y)}for(let b=0;b<m.length;b++)m[b]=m[b]/S;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],R=3*_*(s>M-qs?s-M+qs:0),T=4*(this._cubeSize-_);bo(e,R,T,3*_,2*_),l.setRenderTarget(e),l.render(h,nc)}}function Av(i){const t=[],e=[],n=[];let s=i;const r=i-qs+1+uh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-qs?l=uh[o-i+qs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,p=2,m=1,S=new Float32Array(v*g*f),M=new Float32Array(p*g*f),_=new Float32Array(m*g*f);for(let T=0;T<f;T++){const b=T%3*2/3-1,A=T>2?0:-1,y=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];S.set(y,v*g*T),M.set(d,p*g*T);const x=[T,T,T,T,T,T];_.set(x,m*g*T)}const R=new ke;R.setAttribute("position",new nn(S,v)),R.setAttribute("uv",new nn(M,p)),R.setAttribute("faceIndex",new nn(_,m)),t.push(R),s>qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){const n=new ui(i,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Cv(i,t,e){const n=new Float32Array(us),s=new I(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function mh(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gh(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function $l(){return`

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
	`}function Rv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hc||l===Wc,u=l===tr||l===er;if(c||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fh(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new fh(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Iv(i,t,e,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let M=0,_=S.length;M<_;M+=3){const R=S[M+0],T=S[M+1],b=S[M+2];d.push(R,T,T,b,b,R)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const R=M+0,T=M+1,b=M+2;d.push(R,T,T,b,b,R)}}else return;const p=new($d(d)?Zd:ql)(d,1);p.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Lv(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*v[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Dv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Nv(i,t,e){const n=new WeakMap,s=new Me;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let x=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let R=a.attributes.position.count*_,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const b=new Float32Array(R*T*4*h),A=new Jd(b,R,T,h);A.type=ai,A.needsUpdate=!0;const y=_*4;for(let C=0;C<h;C++){const N=m[C],D=S[C],G=M[C],J=R*T*4*C;for(let Y=0;Y<N.count;Y++){const j=Y*y;g===!0&&(s.fromBufferAttribute(N,Y),b[J+j+0]=s.x,b[J+j+1]=s.y,b[J+j+2]=s.z,b[J+j+3]=0),v===!0&&(s.fromBufferAttribute(D,Y),b[J+j+4]=s.x,b[J+j+5]=s.y,b[J+j+6]=s.z,b[J+j+7]=0),p===!0&&(s.fromBufferAttribute(G,Y),b[J+j+8]=s.x,b[J+j+9]=s.y,b[J+j+10]=s.z,b[J+j+11]=G.itemSize===4?s.w:1)}}d={count:h,texture:A,size:new at(R,T)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Uv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class sf extends un{constructor(t,e,n,s,r,o,a,l,c,u=Js){if(u!==Js&&u!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Js&&(n=ms),n===void 0&&u===sr&&(n=ir),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const rf=new un,vh=new sf(1,1),of=new Jd,af=new M0,cf=new ef,_h=[],xh=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function fr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function zv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),je(e,n)}}function Vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),je(e,n)}}function Gv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if($e(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),je(e,n)}}function Hv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Yv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Kv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=Yd,r=vh):r=rf,e.setTexture2D(t||r,s)}function Zv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function Qv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cf,s)}function t_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function e_(i){switch(i){case 5126:return Fv;case 35664:return Ov;case 35665:return Bv;case 35666:return kv;case 35674:return zv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return $v;case 36295:return jv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(i,t){i.uniform1fv(this.addr,t)}function i_(i,t){const e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function s_(i,t){const e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function r_(i,t){const e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){const e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a_(i,t){const e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){const e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function h_(i,t){i.uniform3iv(this.addr,t)}function d_(i,t){i.uniform4iv(this.addr,t)}function f_(i,t){i.uniform1uiv(this.addr,t)}function p_(i,t){i.uniform2uiv(this.addr,t)}function m_(i,t){i.uniform3uiv(this.addr,t)}function g_(i,t){i.uniform4uiv(this.addr,t)}function v_(i,t,e){const n=this.cache,s=t.length,r=da(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rf,r[o])}function __(i,t,e){const n=this.cache,s=t.length,r=da(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||af,r[o])}function x_(i,t,e){const n=this.cache,s=t.length,r=da(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cf,r[o])}function y_(i,t,e){const n=this.cache,s=t.length,r=da(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||of,r[o])}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return h_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}class S_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}}class b_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M_(e.type)}}class w_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ac=/(\w+)(\])?(\[|\.)?/g;function bh(i,t){i.seq.push(t),i.map[t.id]=t}function E_(i,t,e){const n=i.name,s=n.length;for(ac.lastIndex=0;;){const r=ac.exec(n),o=ac.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bh(e,c===void 0?new S_(a,i,t):new b_(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new w_(a),bh(e,h)),e=h}}}class Wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);E_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function wh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const T_=37297;let A_=0;function C_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Eh=new ee;function R_(i){ye._getMatrix(Eh,ye.workingColorSpace,i);const t=`mat3( ${Eh.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+C_(i.getShaderSource(t),o)}else return s}function P_(i,t){const e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I_(i,t){let e;switch(t){case Pp:e="Linear";break;case Ip:e="Reinhard";break;case Lp:e="Cineon";break;case Dp:e="ACESFilmic";break;case Up:e="AgX";break;case Fp:e="Neutral";break;case Np:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wo=new I;function L_(){ye.getLuminanceCoefficients(wo);const i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function N_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function Ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(F_,B_)}const O_=new Map;function B_(i,t){let e=ne[t];if(e===void 0){const n=O_.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(k_,z_)}function z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function V_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function G_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function W_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Cp:t="ENVMAP_BLENDING_MIX";break;case Rp:t="ENVMAP_BLENDING_ADD";break}return t}function X_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function q_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=V_(e),c=G_(e),u=H_(e),h=W_(e),d=X_(e),f=D_(e),g=N_(r),v=s.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(p=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Wi?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,P_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=yl(o),o=Ah(o,e),o=Ch(o,e),a=yl(a),a=Ah(a,e),a=Ch(a,e),o=Rh(o),a=Rh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=S+p+o,_=S+m+a,R=wh(s,s.VERTEX_SHADER,M),T=wh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,R),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(R).trim(),G=s.getShaderInfoLog(T).trim();let J=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{const j=Th(s,R,"vertex"),k=Th(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+j+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||G==="")&&(Y=!1);Y&&(C.diagnostics={runnable:J,programLog:N,vertexShader:{log:D,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(R),s.deleteShader(T),A=new Wo(s,v),y=U_(s,v)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,T_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}let Y_=0;class $_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new j_(t),e.set(t,n)),n}}class j_{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}}function J_(i,t,e,n,s,r,o){const a=new Xl,l=new $_,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,x,C,N,D){const G=N.fog,J=D.geometry,Y=y.isMeshStandardMaterial?N.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||Y),k=j&&j.mapping===ca?j.image.height:null,rt=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,dt=ht!==void 0?ht.length:0;let Pt=0;J.morphAttributes.position!==void 0&&(Pt=1),J.morphAttributes.normal!==void 0&&(Pt=2),J.morphAttributes.color!==void 0&&(Pt=3);let Vt,K,st,bt;if(rt){const be=oi[rt];Vt=be.vertexShader,K=be.fragmentShader}else Vt=y.vertexShader,K=y.fragmentShader,l.update(y),st=l.getVertexShaderID(y),bt=l.getFragmentShaderID(y);const $=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,xt=D.isBatchedMesh===!0,Gt=!!y.map,nt=!!y.matcap,pt=!!j,L=!!y.aoMap,Bt=!!y.lightMap,ft=!!y.bumpMap,Nt=!!y.normalMap,yt=!!y.displacementMap,Wt=!!y.emissiveMap,Lt=!!y.metalnessMap,P=!!y.roughnessMap,E=y.anisotropy>0,W=y.clearcoat>0,tt=y.dispersion>0,lt=y.iridescence>0,et=y.sheen>0,Ut=y.transmission>0,Mt=E&&!!y.anisotropyMap,Rt=W&&!!y.clearcoatMap,re=W&&!!y.clearcoatNormalMap,gt=W&&!!y.clearcoatRoughnessMap,It=lt&&!!y.iridescenceMap,Xt=lt&&!!y.iridescenceThicknessMap,jt=et&&!!y.sheenColorMap,Dt=et&&!!y.sheenRoughnessMap,he=!!y.specularMap,$t=!!y.specularColorMap,de=!!y.specularIntensityMap,B=Ut&&!!y.transmissionMap,St=Ut&&!!y.thicknessMap,Q=!!y.gradientMap,it=!!y.alphaMap,At=y.alphaTest>0,Et=!!y.alphaHash,Zt=!!y.extensions;let Ie=Wi;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ie=i.toneMapping);const Je={shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:Vt,fragmentShader:K,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:xt,batchingColor:xt&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ur,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:nt,envMap:pt,envMapMode:pt&&j.mapping,envMapCubeUVHeight:k,aoMap:L,lightMap:Bt,bumpMap:ft,normalMap:Nt,displacementMap:d&&yt,emissiveMap:Wt,normalMapObjectSpace:Nt&&y.normalMapType===Hp,normalMapTangentSpace:Nt&&y.normalMapType===qd,metalnessMap:Lt,roughnessMap:P,anisotropy:E,anisotropyMap:Mt,clearcoat:W,clearcoatMap:Rt,clearcoatNormalMap:re,clearcoatRoughnessMap:gt,dispersion:tt,iridescence:lt,iridescenceMap:It,iridescenceThicknessMap:Xt,sheen:et,sheenColorMap:jt,sheenRoughnessMap:Dt,specularMap:he,specularColorMap:$t,specularIntensityMap:de,transmission:Ut,transmissionMap:B,thicknessMap:St,gradientMap:Q,opaque:y.transparent===!1&&y.blending===js&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:At,alphaHash:Et,combine:y.combine,mapUv:Gt&&v(y.map.channel),aoMapUv:L&&v(y.aoMap.channel),lightMapUv:Bt&&v(y.lightMap.channel),bumpMapUv:ft&&v(y.bumpMap.channel),normalMapUv:Nt&&v(y.normalMap.channel),displacementMapUv:yt&&v(y.displacementMap.channel),emissiveMapUv:Wt&&v(y.emissiveMap.channel),metalnessMapUv:Lt&&v(y.metalnessMap.channel),roughnessMapUv:P&&v(y.roughnessMap.channel),anisotropyMapUv:Mt&&v(y.anisotropyMap.channel),clearcoatMapUv:Rt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:re&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&v(y.sheenRoughnessMap.channel),specularMapUv:he&&v(y.specularMap.channel),specularColorMapUv:$t&&v(y.specularColorMap.channel),specularIntensityMapUv:de&&v(y.specularIntensityMap.channel),transmissionMapUv:B&&v(y.transmissionMap.channel),thicknessMapUv:St&&v(y.thicknessMap.channel),alphaMapUv:it&&v(y.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Nt||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!J.attributes.uv&&(Gt||it),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Pt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Re,decodeVideoTextureEmissive:Wt&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Be,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Zt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&y.extensions.multiDraw===!0||xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function m(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)x.push(C),x.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(S(x,y),M(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function S(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function M(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const x=g[y.type];let C;if(x){const N=oi[x];C=D0.clone(N.uniforms)}else C=y.uniforms;return C}function R(y,x){let C;for(let N=0,D=u.length;N<D;N++){const G=u[N];if(G.cacheKey===x){C=G,++C.usedTimes;break}}return C===void 0&&(C=new q_(i,x,y,r),u.push(C)),C}function T(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function b(y){l.remove(y)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:b,programs:u,dispose:A}}function K_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,d,f,g,v,p){const m=o(h,d,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(h,d,f,g,v,p){const m=o(h,d,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||Z_),n.length>1&&n.sort(d||Ih),s.length>1&&s.sort(d||Ih)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Q_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Lh,i.set(n,[o])):s>=r.length?(o=new Lh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function tx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Jt};break;case"SpotLight":e={position:new I,direction:new I,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function ex(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let nx=0;function ix(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sx(i){const t=new tx,e=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new le,o=new le;function a(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,S=0,M=0,_=0,R=0,T=0,b=0;c.sort(ix);for(let y=0,x=c.length;y<x;y++){const C=c[y],N=C.color,D=C.intensity,G=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=N.r*D,h+=N.g*D,d+=N.b*D;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],D);b++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,k=e.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=C.shadow.matrix,S++}n.directional[f]=Y,f++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(N).multiplyScalar(D),Y.distance=G,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[v]=Y;const j=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,j.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,C.castShadow){const k=e.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=J,_++}v++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(N).multiplyScalar(D),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=Y,p++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const j=C.shadow,k=e.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(D),Y.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[m]=Y,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==R||A.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=R,A.numLightProbes=b,n.version=nx++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const p=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const M=c[m];if(M.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Dh(i){const t=new sx(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function rx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Dh(i),t.set(s,[a])):r>=o.length?(a=new Dh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class ox extends Yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ax extends Yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function ux(i,t,e){let n=new Yl;const s=new at,r=new at,o=new Me,a=new ox({depthPacking:Gp}),l=new ax,c={},u=e.maxTextureSize,h={[Ri]:bn,[bn]:Ri,[Be]:Be},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:cx,fragmentShader:lx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ot(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pd;let m=this.type;this.render=function(T,b,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Hi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const D=m!==wi&&this.type===wi,G=m===wi&&this.type!==wi;for(let J=0,Y=T.length;J<Y;J++){const j=T[J],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const rt=k.getFrameExtents();if(s.multiply(rt),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y)),k.map===null||D===!0||G===!0){const dt=this.type!==wi?{minFilter:Fn,magFilter:Fn}:{};k.map!==null&&k.map.dispose(),k.map=new ui(s.x,s.y,dt),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const ht=k.getViewportCount();for(let dt=0;dt<ht;dt++){const Pt=k.getViewport(dt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),N.viewport(o),k.updateMatrices(j,dt),n=k.getFrustum(),_(b,A,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===wi&&S(k,A),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(y,x,C)};function S(T,b){const A=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,A,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,A,f,v,null)}function M(T,b,A,y){let x=null;const C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)x=C;else if(x=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const N=x.uuid,D=b.uuid;let G=c[N];G===void 0&&(G={},c[N]=G);let J=G[D];J===void 0&&(J=x.clone(),G[D]=J,b.addEventListener("dispose",R)),x=J}if(x.visible=b.visible,x.wireframe=b.wireframe,y===wi?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:h[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=A}return x}function _(T,b,A,y,x){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===wi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const D=t.update(T),G=T.material;if(Array.isArray(G)){const J=D.groups;for(let Y=0,j=J.length;Y<j;Y++){const k=J[Y],rt=G[k.materialIndex];if(rt&&rt.visible){const ht=M(T,rt,y,x);T.onBeforeShadow(i,T,b,A,D,ht,k),i.renderBufferDirect(A,null,D,ht,T,k),T.onAfterShadow(i,T,b,A,D,ht,k)}}}else if(G.visible){const J=M(T,G,y,x);T.onBeforeShadow(i,T,b,A,D,J,null),i.renderBufferDirect(A,null,D,J,T,null),T.onAfterShadow(i,T,b,A,D,J,null)}}const N=T.children;for(let D=0,G=N.length;D<G;D++)_(N[D],b,A,y,x)}function R(T){T.target.removeEventListener("dispose",R);for(const A in c){const y=c[A],x=T.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const hx={[Fc]:Oc,[Bc]:Vc,[kc]:Gc,[Qs]:zc,[Oc]:Fc,[Vc]:Bc,[Gc]:kc,[zc]:Qs};function dx(i,t){function e(){let B=!1;const St=new Me;let Q=null;const it=new Me(0,0,0,0);return{setMask:function(At){Q!==At&&!B&&(i.colorMask(At,At,At,At),Q=At)},setLocked:function(At){B=At},setClear:function(At,Et,Zt,Ie,Je){Je===!0&&(At*=Ie,Et*=Ie,Zt*=Ie),St.set(At,Et,Zt,Ie),it.equals(St)===!1&&(i.clearColor(At,Et,Zt,Ie),it.copy(St))},reset:function(){B=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let B=!1,St=!1,Q=null,it=null,At=null;return{setReversed:function(Et){if(St!==Et){const Zt=t.get("EXT_clip_control");St?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const Ie=At;At=null,this.setClear(Ie)}St=Et},getReversed:function(){return St},setTest:function(Et){Et?$(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(Et){Q!==Et&&!B&&(i.depthMask(Et),Q=Et)},setFunc:function(Et){if(St&&(Et=hx[Et]),it!==Et){switch(Et){case Fc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Et}},setLocked:function(Et){B=Et},setClear:function(Et){At!==Et&&(St&&(Et=1-Et),i.clearDepth(Et),At=Et)},reset:function(){B=!1,Q=null,it=null,At=null,St=!1}}}function s(){let B=!1,St=null,Q=null,it=null,At=null,Et=null,Zt=null,Ie=null,Je=null;return{setTest:function(be){B||(be?$(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(be){St!==be&&!B&&(i.stencilMask(be),St=be)},setFunc:function(be,hn,vn){(Q!==be||it!==hn||At!==vn)&&(i.stencilFunc(be,hn,vn),Q=be,it=hn,At=vn)},setOp:function(be,hn,vn){(Et!==be||Zt!==hn||Ie!==vn)&&(i.stencilOp(be,hn,vn),Et=be,Zt=hn,Ie=vn)},setLocked:function(be){B=be},setClear:function(be){Je!==be&&(i.clearStencil(be),Je=be)},reset:function(){B=!1,St=null,Q=null,it=null,At=null,Et=null,Zt=null,Ie=null,Je=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,S=null,M=null,_=null,R=null,T=null,b=new Jt(0,0,0),A=0,y=!1,x=null,C=null,N=null,D=null,G=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),Y=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Y=j>=2);let rt=null,ht={};const dt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Vt=new Me().fromArray(dt),K=new Me().fromArray(Pt);function st(B,St,Q,it){const At=new Uint8Array(4),Et=i.createTexture();i.bindTexture(B,Et),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<Q;Zt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(St+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Et}const bt={};bt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Qs),ft(!1),Nt(Ou),$(i.CULL_FACE),L(Hi);function $(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function ct(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function mt(B,St){return h[B]!==St?(i.bindFramebuffer(B,St),h[B]=St,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function xt(B,St){let Q=f,it=!1;if(B){Q=d.get(St),Q===void 0&&(Q=[],d.set(St,Q));const At=B.textures;if(Q.length!==At.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,Zt=At.length;Et<Zt;Et++)Q[Et]=i.COLOR_ATTACHMENT0+Et;Q.length=At.length,it=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,it=!0);it&&i.drawBuffers(Q)}function Gt(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const nt={[Ei]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};nt[pp]=i.MIN,nt[mp]=i.MAX;const pt={[gp]:i.ZERO,[Dc]:i.ONE,[vp]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[xp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[yp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function L(B,St,Q,it,At,Et,Zt,Ie,Je,be){if(B===Hi){v===!0&&(ct(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),B!==Ld){if(B!==p||be!==y){if((m!==Ei||_!==Ei)&&(i.blendEquation(i.FUNC_ADD),m=Ei,_=Ei),be)switch(B){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,M=null,R=null,T=null,b.set(0,0,0),A=0,p=B,y=be}return}At=At||St,Et=Et||Q,Zt=Zt||it,(St!==m||At!==_)&&(i.blendEquationSeparate(nt[St],nt[At]),m=St,_=At),(Q!==S||it!==M||Et!==R||Zt!==T)&&(i.blendFuncSeparate(pt[Q],pt[it],pt[Et],pt[Zt]),S=Q,M=it,R=Et,T=Zt),(Ie.equals(b)===!1||Je!==A)&&(i.blendColor(Ie.r,Ie.g,Ie.b,Je),b.copy(Ie),A=Je),p=B,y=!1}function Bt(B,St){B.side===Be?ct(i.CULL_FACE):$(i.CULL_FACE);let Q=B.side===bn;St&&(Q=!Q),ft(Q),B.blending===js&&B.transparent===!1?L(Hi):L(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const it=B.stencilWrite;a.setTest(it),it&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Wt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(B){x!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),x=B)}function Nt(B){B!==hp?($(i.CULL_FACE),B!==C&&(B===Ou?i.cullFace(i.BACK):B===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),C=B}function yt(B){B!==N&&(Y&&i.lineWidth(B),N=B)}function Wt(B,St,Q){B?($(i.POLYGON_OFFSET_FILL),(D!==St||G!==Q)&&(i.polygonOffset(St,Q),D=St,G=Q)):ct(i.POLYGON_OFFSET_FILL)}function Lt(B){B?$(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function P(B){B===void 0&&(B=i.TEXTURE0+J-1),rt!==B&&(i.activeTexture(B),rt=B)}function E(B,St,Q){Q===void 0&&(rt===null?Q=i.TEXTURE0+J-1:Q=rt);let it=ht[Q];it===void 0&&(it={type:void 0,texture:void 0},ht[Q]=it),(it.type!==B||it.texture!==St)&&(rt!==Q&&(i.activeTexture(Q),rt=Q),i.bindTexture(B,St||bt[B]),it.type=B,it.texture=St)}function W(){const B=ht[rt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function jt(B){Vt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Vt.copy(B))}function Dt(B){K.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),K.copy(B))}function he(B,St){let Q=c.get(St);Q===void 0&&(Q=new WeakMap,c.set(St,Q));let it=Q.get(B);it===void 0&&(it=i.getUniformBlockIndex(St,B.name),Q.set(B,it))}function $t(B,St){const it=c.get(St).get(B);l.get(St)!==it&&(i.uniformBlockBinding(St,it,B.__bindingPointIndex),l.set(St,it))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},rt=null,ht={},h={},d=new WeakMap,f=[],g=null,v=!1,p=null,m=null,S=null,M=null,_=null,R=null,T=null,b=new Jt(0,0,0),A=0,y=!1,x=null,C=null,N=null,D=null,G=null,Vt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ct,bindFramebuffer:mt,drawBuffers:xt,useProgram:Gt,setBlending:L,setMaterial:Bt,setFlipSided:ft,setCullFace:Nt,setLineWidth:yt,setPolygonOffset:Wt,setScissorTest:Lt,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:lt,texImage2D:It,texImage3D:Xt,updateUBOMapping:he,uniformBlockBinding:$t,texStorage2D:re,texStorage3D:gt,texSubImage2D:et,texSubImage3D:Ut,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Rt,scissor:jt,viewport:Dt,reset:de}}function Nh(i,t,e,n){const s=fx(n);switch(e){case kd:return i*t;case Vd:return i*t;case Gd:return i*t*2;case Bl:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case Hd:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case zd:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Vl:return i*t*4/s.components*s.byteLength;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:case jc:return Math.max(i,16)*Math.max(t,8)/4;case qc:case $c:return Math.max(i,8)*Math.max(t,8)/2;case Jc:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wd:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fx(i){switch(i){case ei:case Fd:return{byteLength:1,components:1};case Gr:case Od:case lr:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case ms:case Ul:case ai:return{byteLength:4,components:1};case Bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function px(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return f?new OffscreenCanvas(P,E):Wr("canvas")}function v(P,E,W){let tt=1;const lt=Lt(P);if((lt.width>W||lt.height>W)&&(tt=W/Math.max(lt.width,lt.height)),tt<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){const et=Math.floor(tt*lt.width),Ut=Math.floor(tt*lt.height);h===void 0&&(h=g(et,Ut));const Mt=E?g(et,Ut):h;return Mt.width=et,Mt.height=Ut,Mt.getContext("2d").drawImage(P,0,0,et,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+et+"x"+Ut+")."),Mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,E,W,tt,lt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et=E;if(E===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),E===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),E===i.RGBA){const Ut=lt?la:ye.getTransfer(tt);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=Ut===Re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(P,E){let W;return P?E===null||E===ms||E===ir?W=i.DEPTH24_STENCIL8:E===ai?W=i.DEPTH32F_STENCIL8:E===Gr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ms||E===ir?W=i.DEPTH_COMPONENT24:E===ai?W=i.DEPTH_COMPONENT32F:E===Gr&&(W=i.DEPTH_COMPONENT16),W}function R(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fn&&P.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function T(P){const E=P.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&u.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),x(E)}function A(P){const E=n.get(P);if(E.__webglInit===void 0)return;const W=P.source,tt=d.get(W);if(tt){const lt=tt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&y(P),Object.keys(tt).length===0&&d.delete(W)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const W=P.source,tt=d.get(W);delete tt[E.__cacheKey],o.memory.textures--}function x(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let lt=0;lt<E.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=P.textures;for(let tt=0,lt=W.length;tt<lt;tt++){const et=n.get(W[tt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(W[tt])}n.remove(P)}let C=0;function N(){C=0}function D(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function G(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function J(P,E){const W=n.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const tt=P.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,P,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function Y(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){K(W,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function j(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){K(W,P,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function k(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){st(W,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const rt={[nr]:i.REPEAT,[ds]:i.CLAMP_TO_EDGE,[Xc]:i.MIRRORED_REPEAT},ht={[Fn]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},dt={[Wp]:i.NEVER,[Jp]:i.ALWAYS,[Xp]:i.LESS,[Yd]:i.LEQUAL,[qp]:i.EQUAL,[jp]:i.GEQUAL,[Yp]:i.GREATER,[$p]:i.NOTEQUAL};function Pt(P,E){if(E.type===ai&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===Na||E.magFilter===io||E.magFilter===fs||E.minFilter===Cn||E.minFilter===Na||E.minFilter===io||E.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,rt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,rt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,rt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ht[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ht[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fn||E.minFilter!==io&&E.minFilter!==fs||E.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Vt(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",T));const tt=E.source;let lt=d.get(tt);lt===void 0&&(lt={},d.set(tt,lt));const et=G(E);if(et!==P.__cacheKey){lt[et]===void 0&&(lt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),lt[et].usedTimes++;const Ut=lt[P.__cacheKey];Ut!==void 0&&(lt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(E)),P.__cacheKey=et,P.__webglTexture=lt[et].texture}return W}function K(P,E,W){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);const lt=Vt(P,E),et=E.source;e.bindTexture(tt,P.__webglTexture,i.TEXTURE0+W);const Ut=n.get(et);if(et.version!==Ut.__version||lt===!0){e.activeTexture(i.TEXTURE0+W);const Mt=ye.getPrimaries(ye.workingColorSpace),Rt=E.colorSpace===Vi?null:ye.getPrimaries(E.colorSpace),re=E.colorSpace===Vi||Mt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let gt=v(E.image,!1,s.maxTextureSize);gt=Wt(E,gt);const It=r.convert(E.format,E.colorSpace),Xt=r.convert(E.type);let jt=M(E.internalFormat,It,Xt,E.colorSpace,E.isVideoTexture);Pt(tt,E);let Dt;const he=E.mipmaps,$t=E.isVideoTexture!==!0,de=Ut.__version===void 0||lt===!0,B=et.dataReady,St=R(E,gt);if(E.isDepthTexture)jt=_(E.format===sr,E.type),de&&($t?e.texStorage2D(i.TEXTURE_2D,1,jt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,jt,gt.width,gt.height,0,It,Xt,null));else if(E.isDataTexture)if(he.length>0){$t&&de&&e.texStorage2D(i.TEXTURE_2D,St,jt,he[0].width,he[0].height);for(let Q=0,it=he.length;Q<it;Q++)Dt=he[Q],$t?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,It,Xt,Dt.data):e.texImage2D(i.TEXTURE_2D,Q,jt,Dt.width,Dt.height,0,It,Xt,Dt.data);E.generateMipmaps=!1}else $t?(de&&e.texStorage2D(i.TEXTURE_2D,St,jt,gt.width,gt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,It,Xt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,jt,gt.width,gt.height,0,It,Xt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){$t&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,jt,he[0].width,he[0].height,gt.depth);for(let Q=0,it=he.length;Q<it;Q++)if(Dt=he[Q],E.format!==Gn)if(It!==null)if($t){if(B)if(E.layerUpdates.size>0){const At=Nh(Dt.width,Dt.height,E.format,E.type);for(const Et of E.layerUpdates){const Zt=Dt.data.subarray(Et*At/Dt.data.BYTES_PER_ELEMENT,(Et+1)*At/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Et,Dt.width,Dt.height,1,It,Zt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Dt.width,Dt.height,gt.depth,It,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,jt,Dt.width,Dt.height,gt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Dt.width,Dt.height,gt.depth,It,Xt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,jt,Dt.width,Dt.height,gt.depth,0,It,Xt,Dt.data)}else{$t&&de&&e.texStorage2D(i.TEXTURE_2D,St,jt,he[0].width,he[0].height);for(let Q=0,it=he.length;Q<it;Q++)Dt=he[Q],E.format!==Gn?It!==null?$t?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,It,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,jt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Dt.width,Dt.height,It,Xt,Dt.data):e.texImage2D(i.TEXTURE_2D,Q,jt,Dt.width,Dt.height,0,It,Xt,Dt.data)}else if(E.isDataArrayTexture)if($t){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,jt,gt.width,gt.height,gt.depth),B)if(E.layerUpdates.size>0){const Q=Nh(gt.width,gt.height,E.format,E.type);for(const it of E.layerUpdates){const At=gt.data.subarray(it*Q/gt.data.BYTES_PER_ELEMENT,(it+1)*Q/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,gt.width,gt.height,1,It,Xt,At)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,It,Xt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,jt,gt.width,gt.height,gt.depth,0,It,Xt,gt.data);else if(E.isData3DTexture)$t?(de&&e.texStorage3D(i.TEXTURE_3D,St,jt,gt.width,gt.height,gt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,It,Xt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,jt,gt.width,gt.height,gt.depth,0,It,Xt,gt.data);else if(E.isFramebufferTexture){if(de)if($t)e.texStorage2D(i.TEXTURE_2D,St,jt,gt.width,gt.height);else{let Q=gt.width,it=gt.height;for(let At=0;At<St;At++)e.texImage2D(i.TEXTURE_2D,At,jt,Q,it,0,It,Xt,null),Q>>=1,it>>=1}}else if(he.length>0){if($t&&de){const Q=Lt(he[0]);e.texStorage2D(i.TEXTURE_2D,St,jt,Q.width,Q.height)}for(let Q=0,it=he.length;Q<it;Q++)Dt=he[Q],$t?B&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,Xt,Dt):e.texImage2D(i.TEXTURE_2D,Q,jt,It,Xt,Dt);E.generateMipmaps=!1}else if($t){if(de){const Q=Lt(gt);e.texStorage2D(i.TEXTURE_2D,St,jt,Q.width,Q.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Xt,gt)}else e.texImage2D(i.TEXTURE_2D,0,jt,It,Xt,gt);p(E)&&m(tt),Ut.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function st(P,E,W){if(E.image.length!==6)return;const tt=Vt(P,E),lt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const et=n.get(lt);if(lt.version!==et.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);const Ut=ye.getPrimaries(ye.workingColorSpace),Mt=E.colorSpace===Vi?null:ye.getPrimaries(E.colorSpace),Rt=E.colorSpace===Vi||Ut===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const re=E.isCompressedTexture||E.image[0].isCompressedTexture,gt=E.image[0]&&E.image[0].isDataTexture,It=[];for(let it=0;it<6;it++)!re&&!gt?It[it]=v(E.image[it],!0,s.maxCubemapSize):It[it]=gt?E.image[it].image:E.image[it],It[it]=Wt(E,It[it]);const Xt=It[0],jt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),he=M(E.internalFormat,jt,Dt,E.colorSpace),$t=E.isVideoTexture!==!0,de=et.__version===void 0||tt===!0,B=lt.dataReady;let St=R(E,Xt);Pt(i.TEXTURE_CUBE_MAP,E);let Q;if(re){$t&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,he,Xt.width,Xt.height);for(let it=0;it<6;it++){Q=It[it].mipmaps;for(let At=0;At<Q.length;At++){const Et=Q[At];E.format!==Gn?jt!==null?$t?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,Et.width,Et.height,jt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,he,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,0,0,Et.width,Et.height,jt,Dt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At,he,Et.width,Et.height,0,jt,Dt,Et.data)}}}else{if(Q=E.mipmaps,$t&&de){Q.length>0&&St++;const it=Lt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,he,it.width,it.height)}for(let it=0;it<6;it++)if(gt){$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It[it].width,It[it].height,jt,Dt,It[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,he,It[it].width,It[it].height,0,jt,Dt,It[it].data);for(let At=0;At<Q.length;At++){const Zt=Q[At].image[it].image;$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,Zt.width,Zt.height,jt,Dt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,he,Zt.width,Zt.height,0,jt,Dt,Zt.data)}}else{$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,jt,Dt,It[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,he,jt,Dt,It[it]);for(let At=0;At<Q.length;At++){const Et=Q[At];$t?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,0,0,jt,Dt,Et.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,At+1,he,jt,Dt,Et.image[it])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),et.__version=lt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function bt(P,E,W,tt,lt,et){const Ut=r.convert(W.format,W.colorSpace),Mt=r.convert(W.type),Rt=M(W.internalFormat,Ut,Mt,W.colorSpace),re=n.get(E),gt=n.get(W);if(gt.__renderTarget=E,!re.__hasExternalTextures){const It=Math.max(1,E.width>>et),Xt=Math.max(1,E.height>>et);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,et,Rt,It,Xt,E.depth,0,Ut,Mt,null):e.texImage2D(lt,et,Rt,It,Xt,0,Ut,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Nt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,lt,gt.__webglTexture,0,ft(E)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,lt,gt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const tt=E.depthTexture,lt=tt&&tt.isDepthTexture?tt.type:null,et=_(E.stencilBuffer,lt),Ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=ft(E);Nt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,et,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{const tt=E.textures;for(let lt=0;lt<tt.length;lt++){const et=tt[lt],Ut=r.convert(et.format,et.colorSpace),Mt=r.convert(et.type),Rt=M(et.internalFormat,Ut,Mt,et.colorSpace),re=ft(E);W&&Nt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Rt,E.width,E.height):Nt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Rt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J(E.depthTexture,0);const lt=tt.__webglTexture,et=ft(E);if(E.depthTexture.format===Js)Nt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(E.depthTexture.format===sr)Nt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function mt(P){const E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const tt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){const lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",lt)};tt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=tt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ct(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),$(E.__webglDepthbuffer[tt],P,!1);else{const lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),$(E.__webglDepthbuffer,P,!1);else{const tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,E,W){const tt=n.get(P);E!==void 0&&bt(tt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&mt(P)}function Gt(P){const E=P.texture,W=n.get(P),tt=n.get(E);P.addEventListener("dispose",b);const lt=P.textures,et=P.isWebGLCubeRenderTarget===!0,Ut=lt.length>1;if(Ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,o.memory.textures++),et){W.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Mt]=[];for(let Rt=0;Rt<E.mipmaps.length;Rt++)W.__webglFramebuffer[Mt][Rt]=i.createFramebuffer()}else W.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)W.__webglFramebuffer[Mt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++){const re=n.get(lt[Mt]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Nt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Mt=0;Mt<lt.length;Mt++){const Rt=lt[Mt];W.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt]);const re=r.convert(Rt.format,Rt.colorSpace),gt=r.convert(Rt.type),It=M(Rt.internalFormat,re,gt,Rt.colorSpace,P.isXRRenderTarget===!0),Xt=ft(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,It,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),$(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)bt(W.__webglFramebuffer[Mt][Rt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Rt);else bt(W.__webglFramebuffer[Mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++){const re=lt[Mt],gt=n.get(re);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),Pt(i.TEXTURE_2D,re),bt(W.__webglFramebuffer,P,re,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),p(re)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Mt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,tt.__webglTexture),Pt(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Rt=0;Rt<E.mipmaps.length;Rt++)bt(W.__webglFramebuffer[Rt],P,E,i.COLOR_ATTACHMENT0,Mt,Rt);else bt(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Mt,0);p(E)&&m(Mt),e.unbindTexture()}P.depthBuffer&&mt(P)}function nt(P){const E=P.textures;for(let W=0,tt=E.length;W<tt;W++){const lt=E[W];if(p(lt)){const et=S(P),Ut=n.get(lt).__webglTexture;e.bindTexture(et,Ut),m(et),e.unbindTexture()}}}const pt=[],L=[];function Bt(P){if(P.samples>0){if(Nt(P)===!1){const E=P.textures,W=P.width,tt=P.height;let lt=i.COLOR_BUFFER_BIT;const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),Mt=E.length>1;if(Mt)for(let Rt=0;Rt<E.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Rt=0;Rt<E.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Rt]);const re=n.get(E[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,lt,i.NEAREST),l===!0&&(pt.length=0,L.length=0,pt.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pt.push(et),L.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Rt=0;Rt<E.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Rt]);const re=n.get(E[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ft(P){return Math.min(s.maxSamples,P.samples)}function Nt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(P){const E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Wt(P,E){const W=P.colorSpace,tt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==ur&&W!==Vi&&(ye.getTransfer(W)===Re?(tt!==Gn||lt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Lt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=xt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Nt}function mx(i,t){function e(n,s=Vi){let r;const o=ye.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fd)return i.BYTE;if(n===Od)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===ms)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===kd)return i.ALPHA;if(n===zd)return i.RGB;if(n===Gn)return i.RGBA;if(n===Vd)return i.LUMINANCE;if(n===Gd)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===Hd)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===ko||n===zo||n===Vo||n===Go)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===$c||n===jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===Kc||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jc||n===Kc)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qc)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===fl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wd||n===ml||n===gl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class gx extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vx={type:"move"};class cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`;class yx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:_x,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mx extends vs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new yx,p=e.getContextAttributes();let m=null,S=null;const M=[],_=[],R=new at;let T=null;const b=new Mn;b.viewport=new Me;const A=new Mn;A.viewport=new Me;const y=[b,A],x=new gx;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=M[K];return st===void 0&&(st=new cc,M[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=M[K];return st===void 0&&(st=new cc,M[K]=st),st.getGripSpace()},this.getHand=function(K){let st=M[K];return st===void 0&&(st=new cc,M[K]=st),st.getHandSpace()};function D(K){const st=_.indexOf(K.inputSource);if(st===-1)return;const bt=M[st];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||o),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let K=0;K<M.length;K++){const st=_[K];st!==null&&(_[K]=null,M[K].disconnect(st))}C=null,N=null,v.reset(),t.setRenderTarget(m),f=null,d=null,h=null,s=null,S=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ui(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,bt=null,$=null;p.depth&&($=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?sr:Js,bt=p.stencil?ir:ms);const ct={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ui(d.textureWidth,d.textureHeight,{format:Gn,type:ei,depthTexture:new sf(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(K){for(let st=0;st<K.removed.length;st++){const bt=K.removed[st],$=_.indexOf(bt);$>=0&&(_[$]=null,M[$].disconnect(bt))}for(let st=0;st<K.added.length;st++){const bt=K.added[st];let $=_.indexOf(bt);if($===-1){for(let mt=0;mt<M.length;mt++)if(mt>=_.length){_.push(bt),$=mt;break}else if(_[mt]===null){_[mt]=bt,$=mt;break}if($===-1)break}const ct=M[$];ct&&ct.connect(bt)}}const Y=new I,j=new I;function k(K,st,bt){Y.setFromMatrixPosition(st.matrixWorld),j.setFromMatrixPosition(bt.matrixWorld);const $=Y.distanceTo(j),ct=st.projectionMatrix.elements,mt=bt.projectionMatrix.elements,xt=ct[14]/(ct[10]-1),Gt=ct[14]/(ct[10]+1),nt=(ct[9]+1)/ct[5],pt=(ct[9]-1)/ct[5],L=(ct[8]-1)/ct[0],Bt=(mt[8]+1)/mt[0],ft=xt*L,Nt=xt*Bt,yt=$/(-L+Bt),Wt=yt*-L;if(st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(yt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ct[10]===-1)K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Lt=xt+yt,P=Gt+yt,E=ft-Wt,W=Nt+($-Wt),tt=nt*Gt/P*Lt,lt=pt*Gt/P*Lt;K.projectionMatrix.makePerspective(E,W,tt,lt,Lt,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function rt(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let st=K.near,bt=K.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),x.near=A.near=b.near=st,x.far=A.far=b.far=bt,(C!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,N=x.far),b.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,x.layers.mask=b.layers.mask|A.layers.mask;const $=K.parent,ct=x.cameras;rt(x,$);for(let mt=0;mt<ct.length;mt++)rt(ct[mt],$);ct.length===2?k(x,b,A):x.projectionMatrix.copy(b.projectionMatrix),ht(K,x,$)};function ht(K,st,bt){bt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let dt=null;function Pt(K,st){if(u=st.getViewerPose(c||o),g=st,u!==null){const bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let $=!1;bt.length!==x.cameras.length&&(x.cameras.length=0,$=!0);for(let mt=0;mt<bt.length;mt++){const xt=bt[mt];let Gt=null;if(f!==null)Gt=f.getViewport(xt);else{const pt=h.getViewSubImage(d,xt);Gt=pt.viewport,mt===0&&(t.setRenderTargetTextures(S,pt.colorTexture,d.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(S))}let nt=y[mt];nt===void 0&&(nt=new Mn,nt.layers.enable(mt),nt.viewport=new Me,y[mt]=nt),nt.matrix.fromArray(xt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(xt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),mt===0&&(x.matrix.copy(nt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),$===!0&&x.cameras.push(nt)}const ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const mt=h.getDepthInformation(bt[0]);mt&&mt.isValid&&mt.texture&&v.init(t,mt,s.renderState)}}for(let bt=0;bt<M.length;bt++){const $=_[bt],ct=M[bt];$!==null&&ct!==void 0&&ct.update($,st,c||o)}dt&&dt(K,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const Vt=new nf;Vt.setAnimationLoop(Pt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}}const os=new hi,Sx=new le;function bx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===bn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===bn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),M=S.envMap,_=S.envMapRotation;M&&(p.envMap.value=M,os.copy(_),os.x*=-1,os.y*=-1,os.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),p.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(os)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){const _=M.program;n.uniformBlockBinding(S,_)}function c(S,M){let _=s[S.id];_===void 0&&(g(S),_=u(S),s[S.id]=_,S.addEventListener("dispose",p));const R=M.program;n.updateUBOMapping(S,R);const T=t.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function u(S){const M=h();S.__bindingPointIndex=M;const _=i.createBuffer(),R=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const M=s[S.id],_=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,b=_.length;T<b;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,x=A.length;y<x;y++){const C=A[y];if(f(C,T,y,R)===!0){const N=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let J=0;J<D.length;J++){const Y=D[J],j=v(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,N+G,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,_,R){const T=S.value,b=M+"_"+_;if(R[b]===void 0)return typeof T=="number"||typeof T=="boolean"?R[b]=T:R[b]=T.clone(),!0;{const A=R[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return R[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(S){const M=S.uniforms;let _=0;const R=16;for(let b=0,A=M.length;b<A;b++){const y=Array.isArray(M[b])?M[b]:[M[b]];for(let x=0,C=y.length;x<C;x++){const N=y[x],D=Array.isArray(N.value)?N.value:[N.value];for(let G=0,J=D.length;G<J;G++){const Y=D[G],j=v(Y),k=_%R,rt=k%j.boundary,ht=k+rt;_+=rt,ht!==0&&R-ht<j.storage&&(_+=R-ht),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=j.storage}}}const T=_%R;return T>0&&(_+=R-T),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){const M=S.target;M.removeEventListener("dispose",p);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class Ex{constructor(t={}){const{canvas:e=f0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Wi,this.toneMappingExposure=1;const _=this;let R=!1,T=0,b=0,A=null,y=-1,x=null;const C=new Me,N=new Me;let D=null;const G=new Jt(0);let J=0,Y=e.width,j=e.height,k=1,rt=null,ht=null;const dt=new Me(0,0,Y,j),Pt=new Me(0,0,Y,j);let Vt=!1;const K=new Yl;let st=!1,bt=!1;const $=new le,ct=new le,mt=new I,xt=new Me,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function pt(){return A===null?k:1}let L=n;function Bt(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Et,!1),L===null){const U="webgl2";if(L=Bt(U,w),L===null)throw Bt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ft,Nt,yt,Wt,Lt,P,E,W,tt,lt,et,Ut,Mt,Rt,re,gt,It,Xt,jt,Dt,he,$t,de,B;function St(){ft=new Pv(L),ft.init(),$t=new mx(L,ft),Nt=new wv(L,ft,t,$t),yt=new dx(L,ft),Nt.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),Wt=new Dv(L),Lt=new K_,P=new px(L,ft,yt,Lt,Nt,$t,Wt),E=new Tv(_),W=new Rv(_),tt=new z0(L),de=new Sv(L,tt),lt=new Iv(L,tt,Wt,de),et=new Uv(L,lt,tt,Wt),jt=new Nv(L,Nt,P),gt=new Ev(Lt),Ut=new J_(_,E,W,ft,Nt,de,gt),Mt=new bx(_,Lt),Rt=new Q_,re=new rx(ft),Xt=new Mv(_,E,W,yt,et,f,l),It=new ux(_,et,Nt),B=new wx(L,Wt,Nt,yt),Dt=new bv(L,ft,Wt),he=new Lv(L,ft,Wt),Wt.programs=Ut.programs,_.capabilities=Nt,_.extensions=ft,_.properties=Lt,_.renderLists=Rt,_.shadowMap=It,_.state=yt,_.info=Wt}St();const Q=new Mx(_,L);this.xr=Q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(w){w!==void 0&&(k=w,this.setSize(Y,j,!1))},this.getSize=function(w){return w.set(Y,j)},this.setSize=function(w,U,z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,j=U,e.width=Math.floor(w*k),e.height=Math.floor(U*k),z===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Y*k,j*k).floor()},this.setDrawingBufferSize=function(w,U,z){Y=w,j=U,k=z,e.width=Math.floor(w*z),e.height=Math.floor(U*z),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,U,z,X){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,U,z,X),yt.viewport(C.copy(dt).multiplyScalar(k).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,U,z,X){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,U,z,X),yt.scissor(N.copy(Pt).multiplyScalar(k).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(w){yt.setScissorTest(Vt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(w=!0,U=!0,z=!0){let X=0;if(w){let O=!1;if(A!==null){const _t=A.texture.format;O=_t===Vl||_t===zl||_t===kl}if(O){const _t=A.texture.type,Tt=_t===ei||_t===ms||_t===Gr||_t===ir||_t===Fl||_t===Ol,kt=Xt.getClearColor(),Ot=Xt.getClearAlpha(),qt=kt.r,Kt=kt.g,Ct=kt.b;Tt?(g[0]=qt,g[1]=Kt,g[2]=Ct,g[3]=Ot,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=qt,v[1]=Kt,v[2]=Ct,v[3]=Ot,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}U&&(X|=L.DEPTH_BUFFER_BIT),z&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Rt.dispose(),re.dispose(),Lt.dispose(),E.dispose(),W.dispose(),et.dispose(),de.dispose(),B.dispose(),Ut.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ke),Q.removeEventListener("sessionend",Ji),Pn.stop()};function it(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const w=Wt.autoReset,U=It.enabled,z=It.autoUpdate,X=It.needsUpdate,O=It.type;St(),Wt.autoReset=w,It.enabled=U,It.autoUpdate=z,It.needsUpdate=X,It.type=O}function Et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Zt(w){const U=w.target;U.removeEventListener("dispose",Zt),Ie(U)}function Ie(w){Je(w),Lt.remove(w)}function Je(w){const U=Lt.get(w).programs;U!==void 0&&(U.forEach(function(z){Ut.releaseProgram(z)}),w.isShaderMaterial&&Ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,z,X,O,_t){U===null&&(U=Gt);const Tt=O.isMesh&&O.matrixWorld.determinant()<0,kt=Qr(w,U,z,X,O);yt.setMaterial(X,Tt);let Ot=z.index,qt=1;if(X.wireframe===!0){if(Ot=lt.getWireframeAttribute(z),Ot===void 0)return;qt=2}const Kt=z.drawRange,Ct=z.attributes.position;let ve=Kt.start*qt,Te=(Kt.start+Kt.count)*qt;_t!==null&&(ve=Math.max(ve,_t.start*qt),Te=Math.min(Te,(_t.start+_t.count)*qt)),Ot!==null?(ve=Math.max(ve,0),Te=Math.min(Te,Ot.count)):Ct!=null&&(ve=Math.max(ve,0),Te=Math.min(Te,Ct.count));const Ee=Te-ve;if(Ee<0||Ee===1/0)return;de.setup(O,X,kt,z,Ot);let on,oe=Dt;if(Ot!==null&&(on=tt.get(Ot),oe=he,oe.setIndex(on)),O.isMesh)X.wireframe===!0?(yt.setLineWidth(X.wireframeLinewidth*pt()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(O.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),yt.setLineWidth(zt*pt()),O.isLineSegments?oe.setMode(L.LINES):O.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else O.isPoints?oe.setMode(L.POINTS):O.isSprite&&oe.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const zt=O._multiDrawStarts,On=O._multiDrawCounts,xe=O._multiDrawCount,In=Ot?tt.get(Ot).bytesPerElement:1,_i=Lt.get(X).currentProgram.getUniforms();for(let dn=0;dn<xe;dn++)_i.setValue(L,"_gl_DrawID",dn),oe.render(zt[dn]/In,On[dn])}else if(O.isInstancedMesh)oe.renderInstances(ve,Ee,O.count);else if(z.isInstancedBufferGeometry){const zt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,On=Math.min(z.instanceCount,zt);oe.renderInstances(ve,Ee,On)}else oe.render(ve,Ee)};function be(w,U,z){w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,vi(w,U,z),w.side=Ri,w.needsUpdate=!0,vi(w,U,z),w.side=Be):vi(w,U,z)}this.compile=function(w,U,z=null){z===null&&(z=w),m=re.get(z),m.init(U),M.push(m),z.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),w!==z&&w.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const _t=O.material;if(_t)if(Array.isArray(_t))for(let Tt=0;Tt<_t.length;Tt++){const kt=_t[Tt];be(kt,z,O),X.add(kt)}else be(_t,z,O),X.add(_t)}),M.pop(),m=null,X},this.compileAsync=function(w,U,z=null){const X=this.compile(w,U,z);return new Promise(O=>{function _t(){if(X.forEach(function(Tt){Lt.get(Tt).currentProgram.isReady()&&X.delete(Tt)}),X.size===0){O(w);return}setTimeout(_t,10)}ft.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let hn=null;function vn(w){hn&&hn(w)}function Ke(){Pn.stop()}function Ji(){Pn.start()}const Pn=new nf;Pn.setAnimationLoop(vn),typeof self!="undefined"&&Pn.setContext(self),this.setAnimationLoop=function(w){hn=w,Q.setAnimationLoop(w),w===null?Pn.stop():Pn.start()},Q.addEventListener("sessionstart",Ke),Q.addEventListener("sessionend",Ji),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(U),U=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,A),m=re.get(w,M.length),m.init(U),M.push(m),ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K.setFromProjectionMatrix(ct),bt=this.localClippingEnabled,st=gt.init(this.clippingPlanes,bt),p=Rt.get(w,S.length),p.init(),S.push(p),Q.enabled===!0&&Q.isPresenting===!0){const _t=_.xr.getDepthSensingMesh();_t!==null&&gi(_t,U,-1/0,_.sortObjects)}gi(w,U,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(rt,ht),nt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,nt&&Xt.addToRenderList(p,w),this.info.render.frame++,st===!0&&gt.beginShadows();const z=m.state.shadowsArray;It.render(z,w,U),st===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,O=p.transmissive;if(m.setupLights(),U.isArrayCamera){const _t=U.cameras;if(O.length>0)for(let Tt=0,kt=_t.length;Tt<kt;Tt++){const Ot=_t[Tt];Ze(X,O,w,Ot)}nt&&Xt.render(w);for(let Tt=0,kt=_t.length;Tt<kt;Tt++){const Ot=_t[Tt];vr(p,w,Ot,Ot.viewport)}}else O.length>0&&Ze(X,O,w,U),nt&&Xt.render(w),vr(p,w,U);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(_,w,U),de.resetDefaultState(),y=-1,x=null,M.pop(),M.length>0?(m=M[M.length-1],st===!0&&gt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function gi(w,U,z,X){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){X&&xt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ct);const Tt=et.update(w),kt=w.material;kt.visible&&p.push(w,Tt,kt,z,xt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const Tt=et.update(w),kt=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),xt.copy(w.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),xt.copy(Tt.boundingSphere.center)),xt.applyMatrix4(w.matrixWorld).applyMatrix4(ct)),Array.isArray(kt)){const Ot=Tt.groups;for(let qt=0,Kt=Ot.length;qt<Kt;qt++){const Ct=Ot[qt],ve=kt[Ct.materialIndex];ve&&ve.visible&&p.push(w,Tt,ve,z,xt.z,Ct)}}else kt.visible&&p.push(w,Tt,kt,z,xt.z,null)}}const _t=w.children;for(let Tt=0,kt=_t.length;Tt<kt;Tt++)gi(_t[Tt],U,z,X)}function vr(w,U,z,X){const O=w.opaque,_t=w.transmissive,Tt=w.transparent;m.setupLightsView(z),st===!0&&gt.setGlobalState(_.clippingPlanes,z),X&&yt.viewport(C.copy(X)),O.length>0&&qe(O,U,z),_t.length>0&&qe(_t,U,z),Tt.length>0&&qe(Tt,U,z),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ze(w,U,z,X){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new ui(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?lr:ei,minFilter:fs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ye.workingColorSpace}));const _t=m.state.transmissionRenderTarget[X.id],Tt=X.viewport||C;_t.setSize(Tt.z,Tt.w);const kt=_.getRenderTarget();_.setRenderTarget(_t),_.getClearColor(G),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),nt&&Xt.render(z);const Ot=_.toneMapping;_.toneMapping=Wi;const qt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),st===!0&&gt.setGlobalState(_.clippingPlanes,X),qe(w,z,X),P.updateMultisampleRenderTarget(_t),P.updateRenderTargetMipmap(_t),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ct=0,ve=U.length;Ct<ve;Ct++){const Te=U[Ct],Ee=Te.object,on=Te.geometry,oe=Te.material,zt=Te.group;if(oe.side===Be&&Ee.layers.test(X.layers)){const On=oe.side;oe.side=bn,oe.needsUpdate=!0,_e(Ee,z,X,on,oe,zt),oe.side=On,oe.needsUpdate=!0,Kt=!0}}Kt===!0&&(P.updateMultisampleRenderTarget(_t),P.updateRenderTargetMipmap(_t))}_.setRenderTarget(kt),_.setClearColor(G,J),qt!==void 0&&(X.viewport=qt),_.toneMapping=Ot}function qe(w,U,z){const X=U.isScene===!0?U.overrideMaterial:null;for(let O=0,_t=w.length;O<_t;O++){const Tt=w[O],kt=Tt.object,Ot=Tt.geometry,qt=X===null?Tt.material:X,Kt=Tt.group;kt.layers.test(z.layers)&&_e(kt,U,z,Ot,qt,Kt)}}function _e(w,U,z,X,O,_t){w.onBeforeRender(_,U,z,X,O,_t),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,U,z,X,w,_t),O.transparent===!0&&O.side===Be&&O.forceSinglePass===!1?(O.side=bn,O.needsUpdate=!0,_.renderBufferDirect(z,U,X,O,w,_t),O.side=Ri,O.needsUpdate=!0,_.renderBufferDirect(z,U,X,O,w,_t),O.side=Be):_.renderBufferDirect(z,U,X,O,w,_t),w.onAfterRender(_,U,z,X,O,_t)}function vi(w,U,z){U.isScene!==!0&&(U=Gt);const X=Lt.get(w),O=m.state.lights,_t=m.state.shadowsArray,Tt=O.state.version,kt=Ut.getParameters(w,O.state,_t,U,z),Ot=Ut.getProgramCacheKey(kt);let qt=X.programs;X.environment=w.isMeshStandardMaterial?U.environment:null,X.fog=U.fog,X.envMap=(w.isMeshStandardMaterial?W:E).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Zt),qt=new Map,X.programs=qt);let Kt=qt.get(Ot);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===Tt)return _r(w,kt),Kt}else kt.uniforms=Ut.getUniforms(w),w.onBeforeCompile(kt,_),Kt=Ut.acquireProgram(kt,Ot),qt.set(Ot,Kt),X.uniforms=kt.uniforms;const Ct=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=gt.uniform),_r(w,kt),X.needsLights=we(w),X.lightsStateVersion=Tt,X.needsLights&&(Ct.ambientLightColor.value=O.state.ambient,Ct.lightProbe.value=O.state.probe,Ct.directionalLights.value=O.state.directional,Ct.directionalLightShadows.value=O.state.directionalShadow,Ct.spotLights.value=O.state.spot,Ct.spotLightShadows.value=O.state.spotShadow,Ct.rectAreaLights.value=O.state.rectArea,Ct.ltc_1.value=O.state.rectAreaLTC1,Ct.ltc_2.value=O.state.rectAreaLTC2,Ct.pointLights.value=O.state.point,Ct.pointLightShadows.value=O.state.pointShadow,Ct.hemisphereLights.value=O.state.hemi,Ct.directionalShadowMap.value=O.state.directionalShadowMap,Ct.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ct.spotShadowMap.value=O.state.spotShadowMap,Ct.spotLightMatrix.value=O.state.spotLightMatrix,Ct.spotLightMap.value=O.state.spotLightMap,Ct.pointShadowMap.value=O.state.pointShadowMap,Ct.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Kt,X.uniformsList=null,Kt}function Ve(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Wo.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function _r(w,U){const z=Lt.get(w);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Qr(w,U,z,X,O){U.isScene!==!0&&(U=Gt),P.resetTextureUnits();const _t=U.fog,Tt=X.isMeshStandardMaterial?U.environment:null,kt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ur,Ot=(X.isMeshStandardMaterial?W:E).get(X.envMap||Tt),qt=X.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Kt=!!z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ct=!!z.morphAttributes.position,ve=!!z.morphAttributes.normal,Te=!!z.morphAttributes.color;let Ee=Wi;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const on=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,oe=on!==void 0?on.length:0,zt=Lt.get(X),On=m.state.lights;if(st===!0&&(bt===!0||w!==x)){const _n=w===x&&X.id===y;gt.setState(X,w,_n)}let xe=!1;X.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==On.state.version||zt.outputColorSpace!==kt||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==Ot||X.fog===!0&&zt.fog!==_t||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==gt.numPlanes||zt.numIntersection!==gt.numIntersection)||zt.vertexAlphas!==qt||zt.vertexTangents!==Kt||zt.morphTargets!==Ct||zt.morphNormals!==ve||zt.morphColors!==Te||zt.toneMapping!==Ee||zt.morphTargetsCount!==oe)&&(xe=!0):(xe=!0,zt.__version=X.version);let In=zt.currentProgram;xe===!0&&(In=vi(X,U,O));let _i=!1,dn=!1,Ki=!1;const ae=In.getUniforms(),Ln=zt.uniforms;if(yt.useProgram(In.program)&&(_i=!0,dn=!0,Ki=!0),X.id!==y&&(y=X.id,dn=!0),_i||x!==w){yt.buffers.depth.getReversed()?($.copy(w.projectionMatrix),m0($),g0($),ae.setValue(L,"projectionMatrix",$)):ae.setValue(L,"projectionMatrix",w.projectionMatrix),ae.setValue(L,"viewMatrix",w.matrixWorldInverse);const ni=ae.map.cameraPosition;ni!==void 0&&ni.setValue(L,mt.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&ae.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,dn=!0,Ki=!0)}if(O.isSkinnedMesh){ae.setOptional(L,O,"bindMatrix"),ae.setOptional(L,O,"bindMatrixInverse");const _n=O.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),ae.setValue(L,"boneTexture",_n.boneTexture,P))}O.isBatchedMesh&&(ae.setOptional(L,O,"batchingTexture"),ae.setValue(L,"batchingTexture",O._matricesTexture,P),ae.setOptional(L,O,"batchingIdTexture"),ae.setValue(L,"batchingIdTexture",O._indirectTexture,P),ae.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ae.setValue(L,"batchingColorTexture",O._colorsTexture,P));const Zi=z.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&jt.update(O,z,In),(dn||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,ae.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ln.envMap.value=Ot,Ln.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&U.environment!==null&&(Ln.envMapIntensity.value=U.environmentIntensity),dn&&(ae.setValue(L,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&Ea(Ln,Ki),_t&&X.fog===!0&&Mt.refreshFogUniforms(Ln,_t),Mt.refreshMaterialUniforms(Ln,X,k,j,m.state.transmissionRenderTarget[w.id]),Wo.upload(L,Ve(zt),Ln,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Wo.upload(L,Ve(zt),Ln,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue(L,"center",O.center),ae.setValue(L,"modelViewMatrix",O.modelViewMatrix),ae.setValue(L,"normalMatrix",O.normalMatrix),ae.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const _n=X.uniformsGroups;for(let ni=0,ii=_n.length;ni<ii;ni++){const xs=_n[ni];B.update(xs,In),B.bind(xs,In)}}return In}function Ea(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function we(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,U,z){Lt.get(w.texture).__webglTexture=U,Lt.get(w.depthTexture).__webglTexture=z;const X=Lt.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=z===void 0,X.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const z=Lt.get(w);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,z=0){A=w,T=U,b=z;let X=!0,O=null,_t=!1,Tt=!1;if(w){const Ot=Lt.get(w);if(Ot.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Ot.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Ot.__hasExternalTextures)P.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(Ot.__boundDepthTexture!==Ct){if(Ct!==null&&Lt.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);const Kt=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[U])?O=Kt[U][z]:O=Kt[U],_t=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?O=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?O=Kt[z]:O=Kt,C.copy(w.viewport),N.copy(w.scissor),D=w.scissorTest}else C.copy(dt).multiplyScalar(k).floor(),N.copy(Pt).multiplyScalar(k).floor(),D=Vt;if(yt.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&yt.drawBuffers(w,O),yt.viewport(C),yt.scissor(N),yt.setScissorTest(D),_t){const Ot=Lt.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ot.__webglTexture,z)}else if(Tt){const Ot=Lt.get(w.texture),qt=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,z||0,qt)}y=-1},this.readRenderTargetPixels=function(w,U,z,X,O,_t,Tt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(kt=kt[Tt]),kt){yt.bindFramebuffer(L.FRAMEBUFFER,kt);try{const Ot=w.texture,qt=Ot.format,Kt=Ot.type;if(!Nt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-X&&z>=0&&z<=w.height-O&&L.readPixels(U,z,X,O,$t.convert(qt),$t.convert(Kt),_t)}finally{const Ot=A!==null?Lt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,U,z,X,O,_t,Tt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(kt=kt[Tt]),kt){const Ot=w.texture,qt=Ot.format,Kt=Ot.type;if(!Nt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-X&&z>=0&&z<=w.height-O){yt.bindFramebuffer(L.FRAMEBUFFER,kt);const Ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ct),L.bufferData(L.PIXEL_PACK_BUFFER,_t.byteLength,L.STREAM_READ),L.readPixels(U,z,X,O,$t.convert(qt),$t.convert(Kt),0);const ve=A!==null?Lt.get(A).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,ve);const Te=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await p0(L,Te,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_t),L.deleteBuffer(Ct),L.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,z=0){w.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const X=Math.pow(2,-z),O=Math.floor(w.image.width*X),_t=Math.floor(w.image.height*X),Tt=U!==null?U.x:0,kt=U!==null?U.y:0;P.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,Tt,kt,O,_t),yt.unbindTexture()},this.copyTextureToTexture=function(w,U,z=null,X=null,O=0){w.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],U=arguments[2],O=arguments[3]||0,z=null);let _t,Tt,kt,Ot,qt,Kt,Ct,ve,Te;const Ee=w.isCompressedTexture?w.mipmaps[O]:w.image;z!==null?(_t=z.max.x-z.min.x,Tt=z.max.y-z.min.y,kt=z.isBox3?z.max.z-z.min.z:1,Ot=z.min.x,qt=z.min.y,Kt=z.isBox3?z.min.z:0):(_t=Ee.width,Tt=Ee.height,kt=Ee.depth||1,Ot=0,qt=0,Kt=0),X!==null?(Ct=X.x,ve=X.y,Te=X.z):(Ct=0,ve=0,Te=0);const on=$t.convert(U.format),oe=$t.convert(U.type);let zt;U.isData3DTexture?(P.setTexture3D(U,0),zt=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),zt=L.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),zt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);const On=L.getParameter(L.UNPACK_ROW_LENGTH),xe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),In=L.getParameter(L.UNPACK_SKIP_PIXELS),_i=L.getParameter(L.UNPACK_SKIP_ROWS),dn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);const Ki=w.isDataArrayTexture||w.isData3DTexture,ae=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Ln=Lt.get(w),Zi=Lt.get(U),_n=Lt.get(Ln.__renderTarget),ni=Lt.get(Zi.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,_n.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<kt;ii++)Ki&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,O,Kt+ii),w.isDepthTexture?(ae&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(U).__webglTexture,O,Te+ii),L.blitFramebuffer(Ot,qt,_t,Tt,Ct,ve,_t,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ae?L.copyTexSubImage3D(zt,O,Ct,ve,Te+ii,Ot,qt,_t,Tt):L.copyTexSubImage2D(zt,O,Ct,ve,Te+ii,Ot,qt,_t,Tt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ae?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(zt,O,Ct,ve,Te,_t,Tt,kt,on,oe,Ee.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(zt,O,Ct,ve,Te,_t,Tt,kt,on,Ee.data):L.texSubImage3D(zt,O,Ct,ve,Te,_t,Tt,kt,on,oe,Ee):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Ct,ve,_t,Tt,on,oe,Ee.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Ct,ve,Ee.width,Ee.height,on,Ee.data):L.texSubImage2D(L.TEXTURE_2D,O,Ct,ve,_t,Tt,on,oe,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,On),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,In),L.pixelStorei(L.UNPACK_SKIP_ROWS,_i),L.pixelStorei(L.UNPACK_SKIP_IMAGES,dn),O===0&&U.generateMipmaps&&L.generateMipmap(zt),yt.unbindTexture()},this.copyTextureToTexture3D=function(w,U,z=null,X=null,O=0){return w.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,X=arguments[1]||null,w=arguments[2],U=arguments[3],O=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,z,X,O)},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,yt.reset(),de.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}class Br extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xl,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new I;class ta{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ta(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xo extends Yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const Tr=new I,ks=new I,zs=new I,Vs=new at,Ar=new at,lf=new le,Eo=new I,Cr=new I,To=new I,Uh=new at,lc=new at,Fh=new at;class uc extends Xe{constructor(t=new Xo){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tx(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ta(n,3,0,!1)),Bs.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-zs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ao(Eo.set(-.5,-.5,0),zs,o,ks,s,r),Ao(Cr.set(.5,-.5,0),zs,o,ks,s,r),Ao(To.set(.5,.5,0),zs,o,ks,s,r),Uh.set(0,0),lc.set(1,0),Fh.set(1,1);let a=t.ray.intersectTriangle(Eo,Cr,To,!1,Tr);if(a===null&&(Ao(Cr.set(-.5,.5,0),zs,o,ks,s,r),lc.set(0,1),a=t.ray.intersectTriangle(Eo,To,Cr,!1,Tr),a===null))return;const l=t.ray.origin.distanceTo(Tr);l<t.near||l>t.far||e.push({distance:l,point:Tr.clone(),uv:Vn.getInterpolation(Tr,Eo,Cr,To,Uh,lc,Fh,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ao(i,t,e,n,s,r){Vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ar.x=r*Vs.x-s*Vs.y,Ar.y=s*Vs.x+r*Vs.y):Ar.copy(Vs),i.copy(t),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(lf)}const Oh=new I,Bh=new Me,kh=new Me,Ax=new I,zh=new le,Co=new I,hc=new dr,Vh=new le,dc=new ua;class Gh extends ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hr),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dr),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(s),t.ray.intersectsSphere(hc)!==!1&&(Vh.copy(s).invert(),dc.copy(t.ray).applyMatrix4(Vh),!(this.boundingBox!==null&&dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,dc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Bh.fromBufferAttribute(s.attributes.skinIndex,t),kh.fromBufferAttribute(s.attributes.skinWeight,t),Oh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=kh.getComponent(r);if(o!==0){const a=Bh.getComponent(r);zh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Ax.copy(Oh).applyMatrix4(zh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class uf extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class hf extends un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fn,u=Fn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hh=new le,Cx=new le;class jl{constructor(t=[],e=[]){this.uuid=Hn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Cx;Hh.multiplyMatrices(a,e[r]),Hh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new jl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new hf(e,t,t,Gn,ai);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new uf),this.bones.push(o),this.boneInverses.push(new le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Jl extends Yi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wh=new le,Ml=new ua,Ro=new dr,Po=new I;class Kl extends Xe{constructor(t=new ke,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Wh.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(Wh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const p=c.getX(g);Po.fromBufferAttribute(h,p),Xh(Po,p,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Po.fromBufferAttribute(h,g),Xh(Po,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xh(i,t,e,n,s,r,o){const a=Ml.distanceSqToPoint(i);if(a<e){const l=new I;Ml.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Qn extends un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],r=[],o=[],a=new I,l=new le;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(en(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zl extends fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Rx extends Zl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Io=new I,fc=new Ql,pc=new Ql,mc=new Ql;class df extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Io.subVectors(s[0],s[1]).add(s[0]),c=Io);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Io.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Io),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),fc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,p),pc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,p),mc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),pc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),mc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(fc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function qh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Px(i,t){const e=1-i;return e*e*t}function Ix(i,t){return 2*(1-i)*i*t}function Lx(i,t){return i*i*t}function kr(i,t,e,n){return Px(i,t)+Ix(i,e)+Lx(i,n)}function Dx(i,t){const e=1-i;return e*e*e*t}function Nx(i,t){const e=1-i;return 3*e*e*i*t}function Ux(i,t){return 3*(1-i)*i*i*t}function Fx(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Dx(i,t)+Nx(i,e)+Ux(i,n)+Fx(i,s)}class ff extends fi{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ox extends fi{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pf extends fi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bx extends fi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mf extends fi{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends fi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(qh(a,l.x,c.x,u.x,h.x),qh(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var ea=Object.freeze({__proto__:null,ArcCurve:Rx,CatmullRomCurve3:df,CubicBezierCurve:ff,CubicBezierCurve3:Ox,EllipseCurve:Zl,LineCurve:pf,LineCurve3:Bx,QuadraticBezierCurve:mf,QuadraticBezierCurve3:gf,SplineCurve:tu});class kx extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ea[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ea[s.type]().fromJSON(s))}return this}}class Sl extends kx{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pf(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mf(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new ff(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new tu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Zl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $i extends ke{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,d=new at,f=new I,g=new I,v=new I;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=e;S++){const M=n+S*u*s,_=Math.sin(M),R=Math.cos(M);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*_,h.y=t[T].y,h.z=t[T].x*R,o.push(h.x,h.y,h.z),d.x=S/e,d.y=T/(t.length-1),a.push(d.x,d.y);const b=l[3*T+0]*_,A=l[3*T+1],y=l[3*T+0]*R;c.push(b,A,y)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const _=M+S*t.length,R=_,T=_+t.length,b=_+t.length+1,A=_+1;r.push(R,T,A),r.push(b,A,T)}this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("uv",new pe(a,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.points,t.segments,t.phiStart,t.phiLength)}}class Ci extends $i{constructor(t=1,e=1,n=4,s=8){const r=new Sl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ci(t.radius,t.length,t.capSegments,t.radialSegments)}}class gn extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Se extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;S(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function S(){const _=new I,R=new I;let T=0;const b=(e-t)/n;for(let A=0;A<=r;A++){const y=[],x=A/r,C=x*(e-t)+t;for(let N=0;N<=s;N++){const D=N/s,G=D*l+a,J=Math.sin(G),Y=Math.cos(G);R.x=C*J,R.y=-x*n+p,R.z=C*Y,h.push(R.x,R.y,R.z),_.set(J,b,Y).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-x),y.push(g++)}v.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){const x=v[y][A],C=v[y+1][A],N=v[y+1][A+1],D=v[y][A+1];(t>0||y!==0)&&(u.push(x,C,D),T+=3),(e>0||y!==r-1)&&(u.push(C,N,D),T+=3)}c.addGroup(m,T,0),m+=T}function M(_){const R=g,T=new at,b=new I;let A=0;const y=_===!0?t:e,x=_===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*x,0),d.push(0,x,0),f.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const G=N/s*l+a,J=Math.cos(G),Y=Math.sin(G);b.x=y*Y,b.y=p*x,b.z=y*J,h.push(b.x,b.y,b.z),d.push(0,x,0),T.x=J*.5+.5,T.y=Y*.5*x+.5,f.push(T.x,T.y),g++}for(let N=0;N<s;N++){const D=R+N,G=C+N;_===!0?u.push(G,G+1,D):u.push(G+1,G,D),A+=3}c.addGroup(m,A,_===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ji extends Se{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fa extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new I,_=new I,R=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],M),f(e[T+1],_),f(e[T+2],R),l(M,_,R,S)}function l(S,M,_,R){const T=R+1,b=[];for(let A=0;A<=T;A++){b[A]=[];const y=S.clone().lerp(_,A/T),x=M.clone().lerp(_,A/T),C=T-A;for(let N=0;N<=C;N++)N===0&&A===T?b[A][N]=y:b[A][N]=y.clone().lerp(x,N/C)}for(let A=0;A<T;A++)for(let y=0;y<2*(T-A)-1;y++){const x=Math.floor(y/2);y%2===0?(d(b[A][x+1]),d(b[A+1][x]),d(b[A][x])):(d(b[A][x+1]),d(b[A+1][x+1]),d(b[A+1][x]))}}function c(S){const M=new I;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(S),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){const S=new I;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const _=p(S)/2/Math.PI+.5,R=m(S)/Math.PI+.5;o.push(_,1-R)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){const M=o[S+0],_=o[S+2],R=o[S+4],T=Math.max(M,_,R),b=Math.min(M,_,R);T>.9&&b<.1&&(M<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,M){const _=S*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const S=new I,M=new I,_=new I,R=new I,T=new at,b=new at,A=new at;for(let y=0,x=0;y<r.length;y+=9,x+=6){S.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),T.set(o[x+0],o[x+1]),b.set(o[x+2],o[x+3]),A.set(o[x+4],o[x+5]),R.copy(S).add(M).add(_).divideScalar(3);const C=p(R);v(T,x+0,S,C),v(b,x+2,M,C),v(A,x+4,_,C)}}function v(S,M,_,R){R<0&&S.x===1&&(o[M]=S.x-1),_.x===0&&_.z===0&&(o[M]=R/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fa(t.vertices,t.indices,t.radius,t.details)}}class eu extends fa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eu(t.radius,t.detail)}}class or extends Sl{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Sl().fromJSON(s))}return this}}const zx={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=vf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=Xx(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Xr(r,o,e,a,l,f,0),o}};function vf(i,t,e,n,s){let r,o;if(s===ny(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Yh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Yh(r,i[r],i[r+1],o);return o&&pa(o,o.next)&&(Yr(o),o=o.next),o}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||ze(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jx(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Gx(i,n,s,r):Vx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hx(gs(i),t,e),Xr(i,t,e,n,s,r,2)):o===2&&Wx(i,t,e,n,s,r):Xr(gs(i),t,e,n,s,r,1);break}}}function Vx(i){const t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ys(s,a,r,l,o,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gx(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=a>l?a>c?a:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=bl(f,g,t,e,n),S=bl(v,p,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=S;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ys(a,u,l,h,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ys(a,u,l,h,c,d,_.x,_.y)&&ze(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Ys(a,u,l,h,c,d,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Ys(a,u,l,h,c,d,_.x,_.y)&&ze(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hx(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!pa(s,r)&&_f(s,n,n.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yr(n),Yr(n.next),n=i=r),n=n.next}while(n!==i);return gs(n)}function Wx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qx(o,a)){let l=xf(o,a);o=gs(o,o.next),l=gs(l,l.next),Xr(o,t,e,n,s,r,0),Xr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xx(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Zx(c));for(s.sort(qx),r=0;r<s.length;r++)e=Yx(s[r],e);return e}function qx(i,t){return i.x-t.x}function Yx(i,t){const e=$x(i,t);if(!e)return t;const n=xf(e,i);return gs(n,n.next),gs(e,e.next)}function $x(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ys(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),qr(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&jx(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function jx(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function Jx(i,t,e,n){let s=i;do s.z===0&&(s.z=bl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kx(s)}function Kx(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function bl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ys(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ty(i,t)&&(qr(i,t)&&qr(t,i)&&ey(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||pa(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function _f(i,t,e,n){const s=Do(ze(i,t,e)),r=Do(ze(i,t,n)),o=Do(ze(e,n,i)),a=Do(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&Lo(i,e,t)||r===0&&Lo(i,n,t)||o===0&&Lo(e,i,n)||a===0&&Lo(e,t,n))}function Lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Do(i){return i>0?1:i<0?-1:0}function ty(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_f(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function ey(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xf(i,t){const e=new wl(i.i,i.x,i.y),n=new wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Yh(i,t,e,n){const s=new wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ny(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Xi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];$h(t),jh(n,t);let o=t.length;e.forEach($h);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,jh(n,e[l]);const a=zx.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function $h(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class nu extends ke{constructor(t=new or([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:iy;let M,_=!1,R,T,b,A;m&&(M=m.getSpacedPoints(u),_=!0,d=!1,R=m.computeFrenetFrames(u,!1),T=new I,b=new I,A=new I),d||(p=0,f=0,g=0,v=0);const y=a.extractPoints(c);let x=y.shape;const C=y.holes;if(!Xi.isClockWise(x)){x=x.reverse();for(let nt=0,pt=C.length;nt<pt;nt++){const L=C[nt];Xi.isClockWise(L)&&(C[nt]=L.reverse())}}const D=Xi.triangulateShape(x,C),G=x;for(let nt=0,pt=C.length;nt<pt;nt++){const L=C[nt];x=x.concat(L)}function J(nt,pt,L){return pt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,L)}const Y=x.length,j=D.length;function k(nt,pt,L){let Bt,ft,Nt;const yt=nt.x-pt.x,Wt=nt.y-pt.y,Lt=L.x-nt.x,P=L.y-nt.y,E=yt*yt+Wt*Wt,W=yt*P-Wt*Lt;if(Math.abs(W)>Number.EPSILON){const tt=Math.sqrt(E),lt=Math.sqrt(Lt*Lt+P*P),et=pt.x-Wt/tt,Ut=pt.y+yt/tt,Mt=L.x-P/lt,Rt=L.y+Lt/lt,re=((Mt-et)*P-(Rt-Ut)*Lt)/(yt*P-Wt*Lt);Bt=et+yt*re-nt.x,ft=Ut+Wt*re-nt.y;const gt=Bt*Bt+ft*ft;if(gt<=2)return new at(Bt,ft);Nt=Math.sqrt(gt/2)}else{let tt=!1;yt>Number.EPSILON?Lt>Number.EPSILON&&(tt=!0):yt<-Number.EPSILON?Lt<-Number.EPSILON&&(tt=!0):Math.sign(Wt)===Math.sign(P)&&(tt=!0),tt?(Bt=-Wt,ft=yt,Nt=Math.sqrt(E)):(Bt=yt,ft=Wt,Nt=Math.sqrt(E/2))}return new at(Bt/Nt,ft/Nt)}const rt=[];for(let nt=0,pt=G.length,L=pt-1,Bt=nt+1;nt<pt;nt++,L++,Bt++)L===pt&&(L=0),Bt===pt&&(Bt=0),rt[nt]=k(G[nt],G[L],G[Bt]);const ht=[];let dt,Pt=rt.concat();for(let nt=0,pt=C.length;nt<pt;nt++){const L=C[nt];dt=[];for(let Bt=0,ft=L.length,Nt=ft-1,yt=Bt+1;Bt<ft;Bt++,Nt++,yt++)Nt===ft&&(Nt=0),yt===ft&&(yt=0),dt[Bt]=k(L[Bt],L[Nt],L[yt]);ht.push(dt),Pt=Pt.concat(dt)}for(let nt=0;nt<p;nt++){const pt=nt/p,L=f*Math.cos(pt*Math.PI/2),Bt=g*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Nt=G.length;ft<Nt;ft++){const yt=J(G[ft],rt[ft],Bt);$(yt.x,yt.y,-L)}for(let ft=0,Nt=C.length;ft<Nt;ft++){const yt=C[ft];dt=ht[ft];for(let Wt=0,Lt=yt.length;Wt<Lt;Wt++){const P=J(yt[Wt],dt[Wt],Bt);$(P.x,P.y,-L)}}}const Vt=g+v;for(let nt=0;nt<Y;nt++){const pt=d?J(x[nt],Pt[nt],Vt):x[nt];_?(b.copy(R.normals[0]).multiplyScalar(pt.x),T.copy(R.binormals[0]).multiplyScalar(pt.y),A.copy(M[0]).add(b).add(T),$(A.x,A.y,A.z)):$(pt.x,pt.y,0)}for(let nt=1;nt<=u;nt++)for(let pt=0;pt<Y;pt++){const L=d?J(x[pt],Pt[pt],Vt):x[pt];_?(b.copy(R.normals[nt]).multiplyScalar(L.x),T.copy(R.binormals[nt]).multiplyScalar(L.y),A.copy(M[nt]).add(b).add(T),$(A.x,A.y,A.z)):$(L.x,L.y,h/u*nt)}for(let nt=p-1;nt>=0;nt--){const pt=nt/p,L=f*Math.cos(pt*Math.PI/2),Bt=g*Math.sin(pt*Math.PI/2)+v;for(let ft=0,Nt=G.length;ft<Nt;ft++){const yt=J(G[ft],rt[ft],Bt);$(yt.x,yt.y,h+L)}for(let ft=0,Nt=C.length;ft<Nt;ft++){const yt=C[ft];dt=ht[ft];for(let Wt=0,Lt=yt.length;Wt<Lt;Wt++){const P=J(yt[Wt],dt[Wt],Bt);_?$(P.x,P.y+M[u-1].y,M[u-1].x+L):$(P.x,P.y,h+L)}}}K(),st();function K(){const nt=s.length/3;if(d){let pt=0,L=Y*pt;for(let Bt=0;Bt<j;Bt++){const ft=D[Bt];ct(ft[2]+L,ft[1]+L,ft[0]+L)}pt=u+p*2,L=Y*pt;for(let Bt=0;Bt<j;Bt++){const ft=D[Bt];ct(ft[0]+L,ft[1]+L,ft[2]+L)}}else{for(let pt=0;pt<j;pt++){const L=D[pt];ct(L[2],L[1],L[0])}for(let pt=0;pt<j;pt++){const L=D[pt];ct(L[0]+Y*u,L[1]+Y*u,L[2]+Y*u)}}n.addGroup(nt,s.length/3-nt,0)}function st(){const nt=s.length/3;let pt=0;bt(G,pt),pt+=G.length;for(let L=0,Bt=C.length;L<Bt;L++){const ft=C[L];bt(ft,pt),pt+=ft.length}n.addGroup(nt,s.length/3-nt,1)}function bt(nt,pt){let L=nt.length;for(;--L>=0;){const Bt=L;let ft=L-1;ft<0&&(ft=nt.length-1);for(let Nt=0,yt=u+p*2;Nt<yt;Nt++){const Wt=Y*Nt,Lt=Y*(Nt+1),P=pt+Bt+Wt,E=pt+ft+Wt,W=pt+ft+Lt,tt=pt+Bt+Lt;mt(P,E,W,tt)}}}function $(nt,pt,L){l.push(nt),l.push(pt),l.push(L)}function ct(nt,pt,L){xt(nt),xt(pt),xt(L);const Bt=s.length/3,ft=S.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);Gt(ft[0]),Gt(ft[1]),Gt(ft[2])}function mt(nt,pt,L,Bt){xt(nt),xt(pt),xt(Bt),xt(pt),xt(L),xt(Bt);const ft=s.length/3,Nt=S.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Gt(Nt[0]),Gt(Nt[1]),Gt(Nt[3]),Gt(Nt[1]),Gt(Nt[2]),Gt(Nt[3])}function xt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Gt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sy(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ea[s.type]().fromJSON(s)),new nu(n,t.options)}}const iy={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-h),new at(d,1-g),new at(v,1-m)]:[new at(a,1-l),new at(u,1-h),new at(f,1-g),new at(p,1-m)]}};function sy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ma extends fa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ma(t.radius,t.detail)}}class ga extends ke{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new I,g=new at;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<s;v++){const p=v*(n+1);for(let m=0;m<n;m++){const S=m+p,M=S,_=S+n+1,R=S+n+2,T=S+1;a.push(M,_,T),a.push(_,R,T)}}this.setIndex(a),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $r extends ke{constructor(t=new or([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(o,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;Xi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];Xi.isClockWise(S)===!0&&(g[p]=S.reverse())}const v=Xi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,m=v.length;p<m;p++){const S=v[p],M=S[0]+h,_=S[1]+h,R=S[2]+h;n.push(M,_,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ry(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new $r(n,t.curveSegments)}}function ry(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Pe extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,d=new I,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const S=[],M=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const T=R/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),p.push(T+_,1-M),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const M=u[m][S+1],_=u[m][S],R=u[m+1][S],T=u[m+1][S+1];(m!==0||o>0)&&f.push(M,_,T),(m!==n-1||l<Math.PI)&&f.push(_,R,T)}this.setIndex(f),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new I,h=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(v,p,S),o.push(p,m,S)}this.setIndex(o),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class iu extends ke{constructor(t=new gf(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new at;let u=new I;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(f,2));function v(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),S(),m()}function p(M){u=t.getPointAt(M/e,u);const _=o.normals[M],R=o.binormals[M];for(let T=0;T<=s;T++){const b=T/s*Math.PI*2,A=Math.sin(b),y=-Math.cos(b);l.x=y*_.x+A*R.x,l.y=y*_.y+A*R.y,l.z=y*_.z+A*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=s;_++){const R=(s+1)*(M-1)+(_-1),T=(s+1)*M+(_-1),b=(s+1)*M+_,A=(s+1)*(M-1)+_;g.push(R,T,A),g.push(T,b,A)}}function S(){for(let M=0;M<=e;M++)for(let _=0;_<=s;_++)c.x=M/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new iu(new ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class oy extends Yi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class su extends Yi{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Jt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qd,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}function No(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ay(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cy(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Jh(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function yf(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class va{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ly extends va{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:r=t,a=2*e-n;break;case Zo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:o=t,l=2*n-e;break;case Zo:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-d*p+2*d*v-d*g,S=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let R=0;R!==a;++R)r[R]=m*o[u+R]+S*o[c+R]+M*o[l+R]+_*o[h+R];return r}}class Mf extends va{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class uy extends va{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class pi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ly(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&ay(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=e[h+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=_l;class pr extends pi{constructor(t,e,n){super(t,e,n)}}pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Ko;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Sf extends pi{}Sf.prototype.ValueTypeName="color";class na extends pi{}na.prototype.ValueTypeName="number";class hy extends va{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let u=c+a;c!==u;c+=4)li.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Kr extends pi{InterpolantFactoryMethodLinear(t){return new hy(this.times,this.values,this.getValueSize(),t)}}Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;class mr extends pi{constructor(t,e,n){super(t,e,n)}}mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Ko;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class jr extends pi{}jr.prototype.ValueTypeName="vector";class El{constructor(t="",e=-1,n=[],s=Gl){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Hn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(fy(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(pi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=cy(l);l=Jh(l,1,u),c=Jh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new na(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const p=[],m=[];yf(f,p,m,g),p.length!==0&&v.push(new h(d,p,m))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let S=0;S!==d[g].morphTargets.length;++S){const M=d[g];p.push(M.time),m.push(M.morphTarget===v?1:0)}s.push(new na(".morphTargetInfluence["+v+"]",p,m))}l=f.length*o}else{const f=".bones["+e[h].name+"]";n(jr,f+".position",d,"pos",s),n(Kr,f+".quaternion",d,"rot",s),n(jr,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function dy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return na;case"vector":case"vector2":case"vector3":case"vector4":return jr;case"color":return Sf;case"quaternion":return Kr;case"bool":case"boolean":return pr;case"string":return mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=dy(i.type);if(i.times===void 0){const e=[],n=[];yf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Kh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class py{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const my=new py;class ru{constructor(t){this.manager=t!==void 0?t:my,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ru.DEFAULT_MATERIAL_NAME="__DEFAULT";class gy extends ru{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Kh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Wr("img");function l(){u(),Kh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class vy extends ru{constructor(t){super(t)}load(t,e,n,s){const r=new un,o=new gy(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class ou extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _y extends ou{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const gc=new le,Zh=new I,Qh=new I;class bf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const td=new le,Rr=new I,vc=new I;class xy extends bf{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rr),vc.copy(n.position),vc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vc),n.updateMatrixWorld(),s.makeTranslation(-Rr.x,-Rr.y,-Rr.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}}class yy extends ou{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class My extends bf{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ed extends ou{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new My}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sy{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){li.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const o=this._workIndex*r;li.multiplyQuaternionsFlat(t,o,t,e,t,n),li.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*s}}}const au="\\[\\]\\.:\\/",by=new RegExp("["+au+"]","g"),cu="[^"+au+"]",wy="[^"+au.replace("\\.","")+"]",Ey=/((?:WC+[\/:])*)/.source.replace("WC",cu),Ty=/(WCOD+)?/.source.replace("WCOD",wy),Ay=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Ry=new RegExp("^"+Ey+Ty+Ay+Cy+"$"),Py=["material","materials","bones","map"];class Iy{constructor(t,e,n){const s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ce{constructor(t,e,n){this.path=e,this.parsedPath=n||Ce.parseTrackName(e),this.node=Ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ce.Composite(t,e,n):new Ce(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(by,"")}static parseTrackName(t){const e=Ry.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Py.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ce.Composite=Iy;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ly{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Ws,endingEnd:Ws};for(let c=0;c!==o;++c){const u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Hl:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Gl:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const o=n===zp;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===Xd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Xs,s.endingEnd=Xs):(t?s.endingStart=this.zeroSlopeAtStart?Xs:Ws:s.endingStart=Zo,e?s.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:s.endingEnd=Zo)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}}const Dy=new Float32Array(1);class Ny extends vs{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=e&&e._propertyBindings[h].binding.parsedPath;g=new Sy(Ce.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Mf(new Float32Array(2),new Float32Array(2),1,Dy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let o=typeof t=="string"?El.findByName(s,t):t;const a=o!==null?o.uuid:t,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Gl),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new Ly(this,o,e,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?El.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const nd=new le;class id{constructor(t,e,n=0,s=1/0){this.ray=new ua(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(t,e=!0,n=[]){return Tl(t,this,n,e),n.sort(sd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tl(t[s],this,n,e);return n.sort(sd),n}}function sd(i,t){return i.distance-t.distance}function Tl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Tl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);const Zr=`
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
`;let as=null;function Uy(){return as||(as=new hf(new Uint8Array([120,160,205,238,255]),5,1,Bl),as.minFilter=as.magFilter=Cn,as.needsUpdate=!0,as)}function Qt(i,{map:t=null,grain:e=6,grainAmt:n=.12,tint:s="#9a86c4",rim:r=0,form:o=0,side:a=Ri,transparent:l=!1,opacity:c=1}={}){const u=new su({color:i,map:t,gradientMap:Uy(),side:a,transparent:l,opacity:c});return u.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTint:{value:new Jt(s)},uGrain:{value:e},uGrainAmt:{value:n},uRim:{value:r},uRimCol:{value:new Jt("#ffb98a")},uForm:{value:o}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec3 uTint; uniform float uGrain; uniform float uGrainAmt; uniform float uRim; uniform vec3 uRimCol; uniform float uForm;
${Zr}`).replace("#include <dithering_fragment>",`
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
}`)},u}const _c=new Map;function wf(i="#7a5646",t=.008,e=12){const n=`${i}|${t}|${e}`;if(_c.has(n))return _c.get(n);const s=new Ue({color:i,side:bn});return s.onBeforeCompile=r=>{r.uniforms.uThick={value:t},r.uniforms.uFreq={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick; uniform float uFreq;
${Zr}`).replace("#include <begin_vertex>",`
#include <begin_vertex>
float wob = vnoise(position * uFreq);
transformed += normal * uThick * (0.4 + 1.2 * wob);`)},_c.set(n,s),s}function rn(i,t,e,n){const s=new ot(i.geometry,wf(t,e,n));return s.name=`${i.name||"mesh"}-outline`,i.add(s),i}function Fy(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(110,70,90,0.5)"),e.addColorStop(1,"rgba(110,70,90,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Qn(i);return n.colorSpace=Ne,n}function Ef(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#e9e2f0",t.fillRect(0,0,256,256);let e=11;const n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<4;r++)t.fillStyle="rgba(126, 168, 196, 0.38)",t.fillRect(r*64+14,0,26,256),t.fillStyle="rgba(240, 160, 140, 0.34)",t.fillRect(0,r*64+14,256,26);for(let r=0;r<1600;r++)t.fillStyle=`rgba(110, 80, 90, ${n()*.05})`,t.fillRect(n()*256,n()*256,1+n()*2,1);const s=new Qn(i);return s.colorSpace=Ne,s.wrapS=s.wrapT=nr,s.anisotropy=4,s}function Oy(i=20261115){let t=i>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=l=>({t0:l,d:6.5+e()*3,s:.42+.58*Math.pow(e(),.8),seed:1+e()*40});let s=n(.5),r=n(s.t0+s.d*(.75+e()*.2));const o=l=>(l=Math.min(1,Math.max(0,l)),Math.pow(Math.sin(Math.PI*Math.pow(l,.7)),1.3));let a=0;return{at(l){for(;(l-s.t0)/s.d>1.12;)s=r,r=n(s.t0+s.d*(.75+e()*.2)),a++;const c=(l-s.t0)/s.d,u=(l-r.t0)/r.d;return{a:[c,s.s,s.seed],b:[u,r.s,r.seed],wash:Math.max(s.s*o(c),r.s*o(u)),count:a,period:s.d,strength:s.s}}}}const Tf=`
uniform vec3 uWA, uWB; uniform float uTime;
float wshape(float p){ p = clamp(p, 0.0, 1.0); return pow(sin(3.14159265 * pow(p, 0.7)), 1.3); }
float wreach(vec3 w, float x, float lag){
  float n = vnoise(vec3(x * 0.0045, w.z, 2.0)) - 0.5;          // 해안선을 따라 도착 시간·높이가 조금씩 다름
  return w.y * wshape(w.x - lag - n * 0.14) * (50.0 + 44.0 * n);
}
float restLine(float x){ return 690.0 + (vnoise(vec3(x * 0.006, 1.0, 0.0)) - 0.5) * 24.0 + sin(x * 0.013 + uTime * 0.4) * 4.0; }
float frontY(float x, float lag){ return restLine(x) + max(wreach(uWA, x, lag), wreach(uWB, x, lag)); }   // 최대 약 778 (마른 모래 기준선 800 미만)
`,Af=i=>typeof window!="undefined"&&window.__ASSETS&&window.__ASSETS[i]||"./"+i,cn={w:1536,h:1024,horizon:355,focusX:768},By=800,Oe={x0:-256,w:2048,y0:640,h:512},Cf=`
${Zr}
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
`,ky=`
uniform sampler2D tSky; uniform vec2 uRes; uniform vec4 uView; uniform float uS, uDpr, uTime; uniform vec3 uSky;
${Cf}
void main(){
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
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
}`,zy=`
uniform sampler2D tSky, tSea, tWaves, tSand, tMap;
uniform vec2 uRes; uniform vec4 uView; uniform float uS, uDpr; uniform vec3 uSky; uniform mat4 uRefVP; uniform vec2 uMapPx;
varying vec3 vWP;
${Cf}
${Tf}
void main(){
  float t = uTime;
  // 바닥 점 → 기준 카메라 화면 → 무대 좌표
  vec4 cp = uRefVP * vec4(vWP, 1.0);
  vec2 P;
  if (cp.w > 0.05) { vec2 n = cp.xy / cp.w; P = (vec2((n.x * 0.5 + 0.5) * uView.x, (0.5 - n.y * 0.5) * uView.y) - uView.zw) / uS; }
  else P = vec2(768.0 + vWP.x * 120.0, 4000.0);
  P.y = min(P.y, 4000.0);
  // 하늘(수평선 바로 아래 바다 가장자리가 반투명이라 밑색으로 필요)
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr, c = uView.xy * 0.5;
  vec2 Ps = ((c + (fc - c) / uSky.y) - uView.zw) / uS + vec2(uSky.x, 0.0);
  vec3 col = layer(tSky, vec2(Ps.x, min(Ps.y, 418.0)), 0.0, 420.0).rgb;

  // ---- 바다: 잔물결, 윤슬 ----
  float depth = clamp((P.y - 355.0) / 250.0, 0.0, 1.0);
  vec2 flow = vec2(vnoise(vec3(P.x * 0.012, P.y * 0.09, t * 0.25)) - 0.5, vnoise(vec3(P.x * 0.01 + 7.0, P.y * 0.07, t * 0.22)) - 0.5);
  vec4 sea = layerM(tSea, P + flow * vec2(5.0, 2.2) * (0.25 + depth), 330.0, 270.0);
  float path = exp(-pow((P.x - 1000.0) / (18.0 + depth * 60.0), 2.0)) * step(356.0, P.y) * (1.0 - smoothstep(600.0, 700.0, P.y));
  float spark = smoothstep(0.72, 0.92, vnoise(vec3(P.x * 0.18, P.y * 0.5, t * 1.4)));
  sea.rgb = mix(sea.rgb, sea.rgb * toLin(vec3(0.86, 1.0, 1.04)) + toLin(vec3(0.0, 0.07, 0.09)), 0.55 * sea.a);     // 바다색을 더 맑고 깊게
  float wide = exp(-pow((P.x - 1000.0) / (120.0 + depth * 300.0), 2.0)) * step(356.0, P.y);
  sea.rgb += toLin(vec3(1.0, 0.78, 0.5)) * wide * 0.13 * sea.a;
  sea.rgb += toLin(vec3(1.0, 0.92, 0.68)) * path * (0.25 + spark) * 0.8 * sea.a;
  sea.rgb += toLin(vec3(1.0, 0.95, 0.8)) * smoothstep(0.8, 0.95, vnoise(vec3(P.x * 0.09, P.y * 0.45, t * 1.1 + 4.0))) * 0.22 * sea.a * depth;
  col = over(col, sea);
  vec2 Pw = P + vec2((vnoise(vec3(P.y * 0.05, t * 0.4, 3.0)) - 0.5) * 6.0, sin(t * 0.9 + P.x * 0.004) * 2.5);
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
  vec2 muv = vec2((P.x - ${Oe.x0.toFixed(1)}) / ${Oe.w.toFixed(1)}, (P.y - ${Oe.y0.toFixed(1)}) / ${Oe.h.toFixed(1)});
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
}`,Vy=`
uniform sampler2D tPrev; uniform float uDt; varying vec2 vUv;
${Zr}
${Tf}
void main(){
  vec2 P = vec2(${Oe.x0.toFixed(1)} + vUv.x * ${Oe.w.toFixed(1)}, ${Oe.y0.toFixed(1)} + vUv.y * ${Oe.h.toFixed(1)});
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
}`;function Gy(i,{mapW:t=1024}={}){const e=new vy;let n=4;const s={done:!1},r=j=>{const k=e.load(Af(`bg/${j}.webp`),()=>{--n===0&&(s.done=!0)});return k.colorSpace=Ne,k.minFilter=Cn,k.generateMipmaps=!1,k},o=t/4,a=()=>new ui(t,o,{type:ei,depthBuffer:!1,minFilter:Cn,magFilter:Cn});let l=a(),c=a();const u={uRes:{value:new at(1,1)},uView:{value:new Me(1,1,0,0)},uS:{value:1},uDpr:{value:1},uSky:{value:new I(0,1,0)},uTime:{value:0},uWA:{value:new I(-1,0,1)},uWB:{value:new I(-1,0,2)}},h={value:r("sky")},d=new ot(new We(2,2),new Rn({uniforms:{tSky:h,...u},depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:ky}));d.frustumCulled=!1,d.renderOrder=-100;const f={tSky:h,tSea:{value:r("sea")},tWaves:{value:r("waves")},tSand:{value:r("sand")},tMap:{value:l.texture},uRefVP:{value:new le},uMapPx:{value:new at(1/t,1/o)},...u},g=new ke,v=400,p=-900,m=40;g.setAttribute("position",new nn(new Float32Array([-v,0,p,v,0,p,-v,0,m,v,0,m]),3)),g.setIndex([0,2,1,1,2,3]);const S=new ot(g,new Rn({uniforms:f,vertexShader:"varying vec3 vWP; void main(){ vWP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }",fragmentShader:zy}));S.frustumCulled=!1,S.renderOrder=-50;const M=new Br,_=new ha(-1,1,1,-1,0,1),R={tPrev:{value:null},uDt:{value:.1},uTime:u.uTime,uWA:u.uWA,uWB:u.uWB},T=new ot(new We(2,2),new Rn({uniforms:R,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Vy}));T.frustumCulled=!1,M.add(T);const b=new Br,A=new Rn({uniforms:{tStamp:{value:null},uAmt:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,side:Be,blending:Ld,blendEquation:Ei,blendSrc:Dc,blendDst:Dc,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4((modelMatrix * vec4(position, 1.0)).xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D tStamp; uniform float uAmt; varying vec2 vUv; void main(){ gl_FragColor = vec4(0.0, texture2D(tStamp, vUv).a * uAmt, 0.0, 0.0); }"}),y=new ot(new We(1,1),A);y.frustumCulled=!1,b.add(y);let x=!1,C=0;function N(j){const k=i.getRenderTarget(),rt=i.autoClear;if(!x){for(const ht of[l,c])i.setRenderTarget(ht),i.setClearColor(0,1),i.clear();x=!0}R.tPrev.value=l.texture,R.uDt.value=j,i.setRenderTarget(c),i.render(M,_),[l,c]=[c,l],f.tMap.value=l.texture,i.setRenderTarget(k),i.autoClear=rt}function D(j,k,rt,ht,dt,Pt=1,Vt=!1){A.blendEquation=Vt?Dd:Ei;const K=new Qn(j);K.flipY=!0,A.uniforms.tStamp.value=K,A.uniforms.uAmt.value=Pt;const st=(k-Oe.x0)/Oe.w,bt=(rt-Oe.y0)/Oe.h;y.position.set(st*2-1,bt*2-1,0),y.scale.set(ht/Oe.w*2,-(dt/Oe.h)*2,1);const $=i.getRenderTarget(),ct=i.autoClear;i.autoClear=!1,i.setRenderTarget(l),i.render(b,_),i.setRenderTarget($),i.autoClear=ct,K.dispose()}function G(j=Oe.x0,k=Oe.y0,rt=Oe.w,ht=Oe.h){const dt=Math.max(0,Math.floor((j-Oe.x0)/Oe.w*t)),Pt=Math.max(0,Math.floor((k-Oe.y0)/Oe.h*o)),Vt=Math.max(1,Math.min(t-dt,Math.round(rt/Oe.w*t))),K=Math.max(1,Math.min(o-Pt,Math.round(ht/Oe.h*o))),st=new Uint8Array(Vt*K*4);i.readRenderTargetPixels(l,dt,Pt,Vt,K,st);let bt=0,$=0;for(let mt=0;mt<st.length;mt+=4)bt+=st[mt],$+=st[mt+1];const ct=Vt*K*255;return[bt/ct,$/ct]}function J(j,k,rt){const ht=j/k<1;let dt,Pt,Vt,K=0;if(ht)dt=k/cn.h,Pt=j/2-cn.focusX*dt,Vt=0;else{dt=Math.max(j/cn.w,k/cn.h);const st=k/dt,bt=Math.max(0,By-.93*st),$=Math.min(cn.h-st,200,cn.horizon-.12*st);K=Math.min(cn.h-st,Math.max(bt,Math.min($,cn.horizon-.2*st))),Pt=(j-cn.w*dt)/2,Vt=-K*dt}return u.uRes.value.set(Math.round(j*rt),Math.round(k*rt)),u.uView.value.set(j,k,Pt,Vt),u.uS.value=dt,u.uDpr.value=rt,{portrait:ht,scale:dt,tx:Pt,ty:Vt,horizonFrac:(Vt+cn.horizon*dt)/k,w:j,h:k,stageTop:-Vt/dt,stageBottom:(k-Vt)/dt}}function Y(j,k,rt,ht=1){u.uTime.value=j,u.uWA.value.fromArray(rt.a),u.uWB.value.fromArray(rt.b),C+=k;let dt=0;for(;C>=.1&&dt<3*ht;)N(.1),C-=.1,dt++;C>.3*ht&&(C=0)}return{sky:d,ground:S,layout:J,update:Y,stamp:D,readMap:G,ready:s,shared:u,setRef:j=>f.uRefVP.value.copy(j),setSky:(j,k)=>u.uSky.value.set(j,k,0),mapSize:[t,o]}}const rd="#7a5646",Rf={strawHat:{slot:"head",label:"밀짚모자",build(){const i=new Ht;i.name="item:strawHat";const t=Qt("#ecd096",{grain:30,grainAmt:.22,tint:"#b49ac0",rim:.35}),e=new ot(new Se(.25,.27,.02,40),t);e.position.y=-.035,e.castShadow=!0,rn(e,rd,.006,20);const n=e.geometry.attributes.position;for(let o=0;o<n.count;o++){const a=Math.hypot(n.getX(o),n.getZ(o));a>.2&&n.setY(o,n.getY(o)-(a-.2)*.35)}e.geometry.computeVertexNormals();const s=new ot(new Pe(.15,32,16,0,Math.PI*2,0,Math.PI/2),t);s.scale.set(1,.72,.95),s.position.y=-.03,s.castShadow=!0,rn(s,rd,.006,20);const r=new ot(new Se(.152,.152,.032,40,1,!0),Qt("#ec8f7c",{grain:12,side:Be}));return r.position.y=-.012,r.scale.z=.95,i.add(e,s,r),i.rotation.z=.12,i.scale.setScalar(1.35),i}},glasses:{slot:"face",label:"안경",build(){const i=new Ht;i.name="item:glasses";const t=Qt("#8a5a46",{grain:8,rim:.2}),e=new Ue({color:"#cfe6ee",transparent:!0,opacity:.22,depthWrite:!1});for(const s of[-1,1]){const r=new ot(new Wn(.052,.008,10,36),t);r.position.set(s*.092,0,-.012),r.scale.y=.92,i.add(r);const o=new ot(new gn(.052,28),e);o.position.set(s*.092,0,-.012),o.rotation.y=Math.PI,i.add(o);const a=new ot(new Se(.005,.005,.17,6),t);a.rotation.x=Math.PI/2,a.position.set(s*.146,0,.07),i.add(a)}const n=new ot(new Se(.0055,.0055,.06,6),t);return n.rotation.z=Math.PI/2,n.position.set(0,.012,-.014),i.add(n),i}}},Hy="#f6db8c",lu="#7c573f",Wy=[[0,0],[.17,.01],[.27,.05],[.325,.14],[.34,.26],[.33,.38],[.3,.49],[.272,.58],[.262,.65],[.266,.73],[.258,.81],[.232,.89],[.18,.96],[.1,1.01],[0,1.03]];function Xy(){const t=new tu(Wy.map(([a,l])=>new at(a,l))).getPoints(48).map(a=>new at(Math.max(0,a.x),a.y));t[0].x=0,t[t.length-1].x=0;const e=new $i(t,48);e.scale(1,1,.9);const n=e.attributes.position,s=[],r=[],o=(a,l,c)=>{const u=Math.min(1,Math.max(0,(c-a)/(l-a)));return u*u*(3-2*u)};for(let a=0;a<n.count;a++){const l=n.getY(a),c=o(.58,.74,l),u=o(.28,.5,l),h=u-c,d=1-u;s.push(0,1,2,0),r.push(d,h,c,0)}return e.setAttribute("skinIndex",new ql(s,4)),e.setAttribute("skinWeight",new pe(r,4)),e}function En(i,t,e,{outline:n=!0,shadow:s=!0}={}){const r=new ot(i,t);return r.name=e,r.castShadow=s,n&&rn(r,lu,.006,16),r}function qy(){const n=[[.338,.29],[.355,.26],[.358,.2],[.362,.13],[.385,.06],[.44,.022],[.52,.01],[.585,.008]],s=l=>{const c=l*(n.length-1),u=Math.min(n.length-2,Math.floor(c)),h=c-u;return[n[u][0]+(n[u+1][0]-n[u][0])*h,n[u][1]+(n[u+1][1]-n[u][1])*h]},r=new We(1,1,40,18),o=r.attributes.position,a=r.attributes.uv;for(let l=0;l<o.count;l++){const c=a.getX(l),u=1-a.getY(l),h=(c-.5)*2*2,d=Math.abs(c-.5)*2;let[f,g]=s(u);const v=.036*Math.pow(u,1.2)*(Math.sin(h*6+.7)+.45*Math.sin(h*11+2.1));f+=v+.012*Math.sin(h*3.1),u<.12&&(f+=.018*(1-u/.12)),g+=(d*d*.02+(c-.5)*.07)*(1-u),u>.8&&(g=Math.max(.006,g+.006*Math.sin(h*9))),o.setXYZ(l,Math.sin(h)*f,g,-Math.cos(h)*f*.9)}return r.computeVertexNormals(),r}function Yy(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#efe2cf",t.fillRect(0,0,256,256);let e=3;const n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<1400;r++){const o=n()*256,a=n()*256,l=2+n()*4,c=t.createRadialGradient(o-1,a-1,0,o,a,l);c.addColorStop(0,"rgba(255,250,240,.9)"),c.addColorStop(.7,"rgba(236,220,198,.5)"),c.addColorStop(1,"rgba(180,150,120,0)"),t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,6.3),t.fill()}for(let r=0;r<6;r++)t.fillStyle="rgba(176,120,96,.10)",t.fillRect(0,r*44+10,256,12),t.fillRect(r*44+10,0,12,256);const s=new Qn(i);return s.colorSpace=Ne,s.wrapS=s.wrapT=nr,s.repeat.set(3,2),s}function $y(){const i=new Ht;i.name="shawl";const t=Qt("#ffffff",{map:Yy(),grain:30,grainAmt:.18,tint:"#a08ac8",rim:.35,side:Be}),e=[[.27,.225],[.33,.175],[.385,.09],[.41,-.02],[.425,-.14],[.43,-.26]],n=f=>{const g=f*(e.length-1),v=Math.min(e.length-2,Math.floor(g)),p=g-v;return[e[v][0]+(e[v+1][0]-e[v][0])*p,e[v][1]+(e[v+1][1]-e[v][1])*p]},s=2,r=(f,g)=>{const v=(f-.5)*2*s;let[p,m]=n(g);p+=.012*Math.sin(v*7)*g*g+.01+.028*Math.pow(Math.sin(v*3.2),2)*Math.pow(Math.sin(g*Math.PI*2.2+.4),2);const S=Math.abs(f-.5)*2;return m-=S*S*.05*g,new I(Math.sin(v)*p,m,Math.cos(v)*p*.9)},o=48,a=16,l=new We(1,1,o,a),c=l.attributes.position,u=l.attributes.uv;for(let f=0;f<c.count;f++){const g=r(u.getX(f),1-u.getY(f));c.setXYZ(f,g.x,g.y,g.z)}l.computeVertexNormals();const h=new ot(l,t);h.castShadow=!0,i.add(h);const d=(f,g)=>{const v=new ot(new iu(new df(f),f.length*6,g,8,!1),t);v.castShadow=!0,rn(v,lu,.005,14),i.add(v)};d(Array.from({length:13},(f,g)=>r(g/12,0).add(new I(0,.015,0))),.058);for(const f of[0,1])d(Array.from({length:8},(g,v)=>r(f,v/7)),.038);return d(Array.from({length:13},(f,g)=>r(g/12,1)),.036),i}function jy(){const i=new Ht;i.name="seal";const t=Qt(Hy,{grain:6,grainAmt:.22,tint:"#c4a0b0",rim:.45,form:1}),e=Qt("#fbecc4",{grain:9,grainAmt:.1,tint:"#c4a0b0",rim:.3,form:.6}),n=new Ue({color:"#3d2c25"}),s=($,ct,mt,xt,Gt)=>{const nt=new uf;return nt.name=$,nt.position.set(ct,mt,xt),Gt&&Gt.add(nt),nt},r=s("root",0,0,0),o=s("spine",0,.42,0,r),a=s("head",0,.24,0,o),l=s("armL",-.255,.05,-.05,o),c=s("armR",.255,.05,-.05,o),u=s("footL",-.12,.07,-.22,r),h=s("footR",.12,.07,-.22,r),d=s("book",0,.03,-.37,o);d.scale.setScalar(1.75),a.rotation.x=-.26,d.rotation.x=-1.05;const f=Xy(),g=new Gh(f,t);g.name="body",g.castShadow=!0,g.add(r);const v=new jl([r,o,a,l,c,u,h,d]);g.bind(v);const p=new Gh(f,wf(lu,.0045,14));p.name="body-outline",g.add(p),p.bind(v,g.bindMatrix),i.add(g);const m=new Pe(.021,14,10);for(const $ of[-1,1]){const ct=new ot(m,n);ct.name=$<0?"eyeL":"eyeR",ct.position.set($*.092,.17,-.212),ct.scale.set(1,1.15,.6),a.add(ct);const mt=new ot(new gn(.034,18),new Ue({color:"#f2a0a0",transparent:!0,opacity:.45,depthWrite:!1}));mt.position.set($*.15,.11,-.195),mt.rotation.y=Math.PI+$*-.62,mt.scale.y=.7,mt.name=$<0?"blushL":"blushR",a.add(mt);const xt=En(new Pe(.048,18,12),e,$<0?"muzzleL":"muzzleR",{outline:!1});xt.position.set($*.038,.095,-.222),xt.scale.set(1,.85,.7),a.add(xt)}const S=new ot(new Pe(.02,12,8),n);S.name="nose",S.position.set(0,.125,-.252),S.scale.set(1.3,.85,.8),a.add(S);const M=En(new Pe(.2,24,16),e,"belly",{outline:!1});M.position.set(0,-.12,-.215),M.scale.set(1.05,1.3,.35),o.add(M);const _=new Pe(.07,18,12);for(const[$,ct]of[[l,-1],[c,1]]){const mt=En(_,t,`${$.name}-flipper`);mt.scale.set(.8,1.7,.62),mt.position.set(0,-.09,0),$.add(mt),$.rotation.set(1.45,0,ct*.3)}const R=new Pe(.07,18,12);for(const[$,ct]of[[u,-1],[h,1]]){const mt=En(R,t,`${$.name}-flipper`);mt.scale.set(.9,.55,1.5),mt.position.set(0,0,-.06),$.add(mt),$.rotation.set(.15,ct*.25,0)}const T=Qt("#f8efdc",{grain:14,tint:"#b6a6cf",rim:.2}),b=Qt("#6286a8",{grain:10});for(const $ of[-1,1]){const ct=new Ht,mt=En(new sn(.15,.2,.024),T,"pages");mt.position.x=$*.08;const xt=new ot(new sn(.16,.21,.007),b);xt.position.set($*.082,0,-.016),xt.castShadow=!0,ct.add(mt,xt),ct.rotation.y=$*-.4,d.add(ct)}const A=($,ct,mt,xt,Gt,nt=0)=>{const pt=new Xe;return pt.name=`slot:${$}`,pt.position.set(mt,xt,Gt),pt.rotation.x=nt,ct.add(pt),pt},y={head:A("head",a,0,.345,0,.08),face:A("face",a,0,.17,-.22),neck:A("neck",o,0,.2,0),back:A("back",o,0,0,.27),hand:A("hand",d,0,0,0)},x=new Wn(.024,.0062,6,16,Math.PI),C=[-1,1].map($=>{const ct=new ot(x,n);return ct.name=$<0?"lidL":"lidR",ct.position.set($*.092,.162,-.216),ct.rotation.y=Math.PI,ct.visible=!1,a.add(ct),ct}),N=new Ht;N.name="mug";{const $=En(new Se(.05,.043,.095,18),Qt("#fbf3e6",{grain:30}),"mug-cup");N.add($);const ct=new ot(new Se(.0515,.048,.026,18,1,!0),Qt("#6fb0c6",{grain:20}));N.add(ct);const mt=En(new Wn(.026,.008,6,12,Math.PI),Qt("#fbf3e6"),"mug-handle");mt.position.x=.05,mt.rotation.z=-Math.PI/2,N.add(mt);const xt=new ot(new gn(.045,16),new Ue({color:"#9a6240"}));xt.rotation.x=-Math.PI/2,xt.position.y=.042,N.add(xt)}N.position.set(0,-.2,-.04),N.rotation.set(-2.3,0,0),N.visible=!1,c.add(N);const D=new Ht;D.name="wine";{const $=new su({color:"#eef8fa",transparent:!0,opacity:.45,depthWrite:!1}),ct=new ot(new Pe(.048,18,12,0,Math.PI*2,Math.PI*.32,Math.PI*.68),$);ct.position.y=.045,ct.scale.set(1,1.15,1),D.add(ct);const mt=new ot(new Pe(.044,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),new Ue({color:"#9b2340"}));mt.renderOrder=3,mt.position.y=.045,mt.scale.set(1,1.1,1),D.add(mt);const xt=new ot(new gn(.043,16),new Ue({color:"#a8294a"}));xt.rotation.x=-Math.PI/2,xt.position.y=.045,xt.renderOrder=3,D.add(xt);const Gt=En(new Se(.006,.007,.075,8),$,"wine-stem",{outline:!1});Gt.position.y=-.03,D.add(Gt);const nt=En(new Se(.032,.034,.006,16),$,"wine-foot",{outline:!1});nt.position.y=-.068,D.add(nt)}D.position.set(0,-.21,-.05),D.rotation.set(-2.3,0,0),D.scale.setScalar(1.45),D.visible=!1,c.add(D);const G=new Ht;G.name="leaf",G.rotation.y=-.4,d.add(G);{const $=En(new sn(.145,.195,.004),T,"leaf-page");$.position.set(.078,0,.015),G.add($)}G.visible=!1;const J=Ef();J.repeat.set(2.2,1.4);const Y=new ot(qy(),Qt("#ffffff",{map:J,grain:5,tint:"#a08ac8",rim:.2,side:Be}));Y.name="blanket",Y.castShadow=!0,Y.receiveShadow=!0,Y.visible=!1,r.add(Y);const j=Rf.glasses.build();j.visible=!1,y.face.add(j);const k=[a.getObjectByName("eyeL"),a.getObjectByName("eyeR")],rt=$y();rt.visible=!1,o.add(rt);const ht=new Ht;ht.name="skewer";{const $=En(new Se(.008,.01,.62,6),Qt("#b98a5a"),"stick");$.position.y=-.26,ht.add($);const ct=En(new Ci(.045,.2,6,12),Qt("#fff8ea",{grain:20}),"tteok");ct.position.y=-.5,ht.add(ct);for(let mt=0;mt<6;mt++){const xt=new ot(new gn(.012,8),new Ue({color:"#c9874a",transparent:!0,opacity:0})),Gt=mt*1.7;xt.position.set(Math.cos(Gt)*.046,-.43-mt%3*.06,Math.sin(Gt)*.046),xt.lookAt(xt.position.clone().multiplyScalar(2).setY(xt.position.y)),xt.name="toast",ht.add(xt)}}ht.position.set(0,-.17,-.03),ht.rotation.set(-1.05,0,.55),ht.visible=!1,c.add(ht);const dt=new Ht,Pt=new Ht;a.add(dt,Pt);const Vt=Qt("#f6b8b4",{grain:10,rim:.2});for(const $ of[-1,1]){const ct=En(new Pe(.075,18,12),t,"earBear");ct.scale.set(1,1,.55),ct.position.set($*.235,.285,.02),ct.rotation.z=$*-.75,ct.scale.multiplyScalar(1.1),dt.add(ct);const mt=new ot(new gn(.045,16),Vt);mt.position.set($*.235,.285,-.025),mt.rotation.set(0,Math.PI,$*.75),dt.add(mt);const xt=En(new Ci(.05,.2,6,14),t,"earBunny");xt.scale.set(1,1,.5),xt.position.set($*.085,.47,.03),xt.rotation.z=$*-.22,xt.rotation.x=.12,Pt.add(xt);const Gt=new ot(new Ci(.028,.15,4,10),Vt);Gt.scale.set(1,1,.3),Gt.position.set($*.085,.47,.006),Gt.rotation.z=$*-.22,Gt.rotation.x=.12,Pt.add(Gt)}dt.visible=Pt.visible=!1;const K={seal:{name:"노란 물범",fur:"#f6db8c",cream:"#fbecc4"},bear:{name:"곰돌이",fur:"#c99670",cream:"#f3dcc0"},bunny:{name:"하얀 토끼",fur:"#fbf4ea",cream:"#ffffff"}};let st="seal";function bt($){K[$]||($="seal"),st=$;const ct=K[$];return t.color.set(ct.fur),e.color.set(ct.cream),dt.visible=$==="bear",Pt.visible=$==="bunny",ct.name}return{group:i,body:g,skeleton:v,bones:{root:r,spine:o,head:a,armL:l,armR:c,footL:u,footR:h,book:d},slots:y,extras:{lids:C,eyes:k,mug:N,wine:D,blushes:[a.getObjectByName("blushL"),a.getObjectByName("blushR")],leaf:G,blanket:Y,glasses:j,shawl:rt,skewer:ht},setKind:bt,get kind(){return st},KINDS:K}}const od=30,Pf=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),mn=(i,t,e)=>Pf((i-t)/(e-t)),te=(i,t,e,n,s)=>mn(i,t,e)*(1-mn(i,n,s)),Uo=(i,t,e=9,n=5)=>i<t?0:Math.exp(-(i-t)*n)*Math.sin((i-t)*e),Jn=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),Pr=new li,Jy=new hi;function zn(i,t,e){const n=Math.round(t*od)+1,s=Array.from({length:n},(a,l)=>l/od),r=[];for(const[a,l]of Object.entries(e)){const c=a.split(".").pop(),u=[];for(const h of s){const d=l(h);c==="quaternion"?(Pr.setFromEuler(Jy.set(d[0]||0,d[1]||0,d[2]||0)),u.push(Pr.x,Pr.y,Pr.z,Pr.w)):u.push(d[0]||0,d[1]||0,d[2]||0)}r.push(c==="quaternion"?new Kr(a,s,u):new jr(a,s,u))}const o=new El(i,t,r);return o.blendMode=Hl,o}const cs=i=>({"book.position":t=>[0,-.11*i(t),.1*i(t)],"book.quaternion":t=>[-.45*i(t),0,.12*i(t)]}),xc={read:{loop:!0,clip:()=>{const t=e=>.5-.5*Math.cos(e*2*Math.PI/3.6);return zn("read",7.2,{"spine.scale":e=>[.008*t(e),.02*t(e),.012*t(e)],"head.quaternion":e=>[.03*Math.sin(e*2*Math.PI/7.2),.05*Math.sin(e*2*Math.PI/7.2+1.2),.02*Math.sin(e*2*Math.PI/7.2+.4)],"book.position":e=>[0,.005*t(e),0]})}},page:{D:1.9,show:{leaf:[.35,1.45]},cues:[[.45,"page"]],clip:()=>{const t=n=>te(n,.05,.4,1.25,1.75),e=n=>mn(n,.4,1.2);return zn("page",1.9,{"armR.quaternion":n=>[.25*t(n),0,-.15*t(n)-.55*e(n)*t(n)],"leaf.quaternion":n=>[0,-2.3*mn(n,.42,1.25)-.08*Uo(n,1.25,14,7),0],"head.quaternion":n=>[.03*t(n),(-.1+.22*e(n))*t(n),.04*Math.sin(Math.PI*e(n))],"spine.quaternion":n=>[0,.05*Math.sin(Math.PI*e(n)),0],"book.quaternion":n=>[.05*Jn(n,.5,.15),0,0]})}},coffee:{D:3.8,eyes:i=>te(i,1.15,1.35,2.5,2.75),show:{mug:[.2,3.45]},cues:[[1.25,"sip"],[2.6,"ahh"],[3.35,"clink"]],clip:()=>{const t=s=>te(s,0,.5,3.1,3.7),e=s=>te(s,.35,1.1,2.7,3.4),n=s=>te(s,1.05,1.35,2.3,2.7);return zn("coffee",3.8,{...cs(t),"armR.quaternion":s=>[.95*e(s)+.15*n(s),0,-.5*e(s)],"armL.quaternion":s=>[-.25*t(s),0,0],"head.quaternion":s=>[.34*e(s)+.12*n(s)-.05*Jn(s,1.6,.1),-.06*e(s),.05*n(s)],"spine.quaternion":s=>[.06*n(s),0,0],"spine.scale":s=>[.02*Jn(s,2.65,.2),-.035*Jn(s,2.65,.2),.02*Jn(s,2.65,.2)]})}},sea:{D:6.4,sleepy:!0,eyes:i=>.55*te(i,2.4,2.8,3.7,4.1),cues:[[.3,"breeze"]],clip:()=>{const t=e=>te(e,.25,1.9,4.6,6.2);return zn("sea",6.4,{"head.quaternion":e=>[.42*t(e)+.03*Math.sin(e*1.3)*t(e),.95*t(e),-.06*t(e)],"spine.quaternion":e=>[.04*t(e),.45*t(e),0],"root.quaternion":e=>[0,.12*t(e),0],"spine.scale":e=>[0,.03*Jn(e,3.2,.5),0],...cs(e=>.6*t(e))})}},stretch:{D:3.9,eyes:i=>te(i,.5,.8,2.6,2.9),cues:[[.5,"stretch"],[2.55,"plop"]],clip:()=>{const t=s=>te(s,.45,1.15,2.4,2.75),e=s=>te(s,0,.4,.45,.75),n=s=>te(s,1.15,1.35,2.2,2.4)*Math.sin(s*38);return zn("stretch",3.9,{...cs(s=>te(s,.1,.55,2.9,3.6)),"spine.scale":s=>[-.03*t(s)+.03*e(s)+.04*Uo(s,2.6,16,6),.09*t(s)-.04*e(s)-.05*Uo(s,2.6,16,6),0],"root.position":s=>[0,.02*t(s)+.025*Math.max(0,Uo(s,2.6,13,6)),0],"armL.quaternion":s=>[1.3*t(s)+.05*n(s),0,-1.2*t(s)],"armR.quaternion":s=>[1.3*t(s)-.05*n(s),0,1.2*t(s)],"head.quaternion":s=>[.4*t(s)-.08*e(s),0,.03*n(s)],"footL.quaternion":s=>[-.35*t(s),0,0],"footR.quaternion":s=>[-.35*t(s),0,0]})}},doze:{D:6.6,sleepy:!0,eyes:i=>mn(i,.4,1.3)*(1-mn(i,4.15,4.25)),cues:[[1,"snore"],[4.15,"wake"]],clip:()=>{const t=s=>.22*te(s,1,1.9,2,2.4)+.36*te(s,2.6,3.6,4.1,4.3)+.06*te(s,.3,.9,3.8,4.2),e=s=>s<4.12?0:Math.exp(-(s-4.12)*3.5)*Math.cos((s-4.12)*9)*(1-mn(s,5.4,6.2)),n=s=>te(s,4.5,4.7,5.3,5.6)*Math.sin((s-4.5)*17);return zn("doze",6.6,{"head.quaternion":s=>[-t(s)+.14*Math.max(0,e(s)),.22*n(s),.06*te(s,1,2,3.8,4.2)],"spine.quaternion":s=>[-.35*t(s),0,0],"book.position":s=>[0,-.06*t(s)/.36*(s<4.2?1:0),0],"book.quaternion":s=>[.4*t(s),0,0],"root.position":s=>[0,.05*Math.max(0,e(s)),0],"spine.scale":s=>[0,.05*Math.max(0,e(s)),0],"armL.quaternion":s=>[-.25*t(s)+.3*Math.max(0,e(s)),0,-.25*Math.max(0,e(s))],"armR.quaternion":s=>[-.25*t(s)+.3*Math.max(0,e(s)),0,.25*Math.max(0,e(s))],"eyeL.scale":s=>[.25*Math.max(0,e(s)),.45*Math.max(0,e(s)),0],"eyeR.scale":s=>[.25*Math.max(0,e(s)),.45*Math.max(0,e(s)),0]})}},clap:{D:3,eyes:i=>te(i,.45,.6,2.3,2.5),cues:[[.62,"pat"],[.98,"pat"],[1.34,"pat"],[1.7,"pat"],[.55,"coo"]],clip:()=>{const t=n=>te(n,.1,.5,2.1,2.7),e=n=>n>.45&&n<1.9?.5-.5*Math.cos((n-.45)*Math.PI*2/.36):0;return zn("clap",3,{...cs(t),"armL.quaternion":n=>[.3*t(n),0,(.7+.8*e(n))*t(n)],"armR.quaternion":n=>[.3*t(n),0,-(.7+.8*e(n))*t(n)],"root.position":n=>[0,.018*e(n)*t(n),0],"spine.scale":n=>[.015*e(n)*t(n),-.02*e(n)*t(n),0],"head.quaternion":n=>[.22*t(n),-.5*t(n),.1*Math.sin(n*5)*t(n)]})}},hello:{D:3,eyes:i=>te(i,.9,1,2,2.1),cues:[[.35,"coo"],[.5,"flap"]],clip:()=>{const t=n=>te(n,.1,.55,2.3,2.85),e=n=>te(n,0,.45,2.4,2.95);return zn("hello",3,{"armR.quaternion":n=>[1.5*t(n),0,.85*t(n)+.4*t(n)*Math.sin(Math.max(0,n-.5)*12)],"head.quaternion":n=>[.2*e(n),-.85*e(n),.14*e(n)*Math.sin(Math.max(0,n-.3)*4.5)],"spine.quaternion":n=>[0,-.25*e(n),.05*t(n)],"spine.scale":n=>[0,.02*t(n),0]})}},write:{D:3.2,cues:[[.6,"scratch"]],clip:()=>{const t=n=>te(n,.1,.65,2.5,3.1),e=n=>te(n,.6,.75,2.3,2.5);return zn("write",3.2,{...cs(t),"root.quaternion":n=>[-.28*t(n),-.35*t(n),0],"spine.quaternion":n=>[-.25*t(n),0,0],"head.quaternion":n=>[-.2*t(n),0,.05*Math.sin(n*7)*e(n)],"armR.quaternion":n=>[-.55*t(n)+.12*Math.sin(n*15)*e(n),0,-.2*t(n)+.25*Math.sin(n*9.5)*e(n)]})}},tteok:{D:7.6,eyes:i=>te(i,4.6,4.8,6.4,6.7),show:{skewer:[.25,7]},cues:[[1,"sizzle"],[2.4,"sizzle"],[4.1,"ahh"],[4.7,"nyam"]],clip:()=>{const t=r=>te(r,0,.5,6.9,7.5),e=r=>te(r,.3,1,3.3,4),n=r=>te(r,3.5,4.3,6.6,7.2),s=r=>Math.sin(r*5)*e(r);return zn("tteok",7.6,{...cs(t),"armR.quaternion":r=>[.55*e(r)+.95*n(r),.15*s(r),-.9*e(r)-.45*n(r)],"armL.quaternion":r=>[-.25*t(r),0,0],"head.quaternion":r=>[.1*e(r)+.3*n(r)+.06*Math.sin(r*9)*te(r,4.7,4.9,6.2,6.6),-.35*e(r),.06*e(r)],"spine.quaternion":r=>[.05*e(r),-.18*e(r),0],"spine.scale":r=>[.02*Jn(r,4.7,.2),-.03*Jn(r,4.7,.2),.02*Jn(r,4.7,.2)]})}},wine:{D:12.6,show:{wine:[.25,3.35]},sleepy:i=>i>3.6&&i<8.95,eyes:i=>i<3.6?te(i,1.25,1.4,2.5,2.7):mn(i,3.9,4.6)*(1-mn(i,8.9,8.98)),blush:i=>mn(i,2.4,3.8)*(1-mn(i,10.8,12.4)),cues:[[.75,"clink"],[1.3,"sip"],[2,"sip"],[2.65,"ahh"],[3.6,"hic"],[4.7,"snore"],[7.1,"melt"],[8.9,"wake"],[9.35,"flap"],[11.9,"plop"]],clip:()=>{const t=h=>te(h,0,.5,11.2,12.2),e=h=>te(h,.3,1.1,2.75,3.3),n=h=>te(h,1.2,1.45,1.7,1.85)+te(h,1.9,2.15,2.4,2.6),s=h=>te(h,3.2,3.8,8.6,8.9)*Math.sin((h-3.2)*2.1),r=h=>.18*te(h,4.3,4.9,5,5.35)+.32*te(h,5.6,6.4,6.6,6.9)+.1*te(h,4,4.6,8.7,8.95),o=h=>te(h,6.9,8.2,8.88,8.96),a=h=>h<8.9?0:Math.exp(-(h-8.9)*3.2)*Math.cos((h-8.9)*10)*(1-mn(h,10,10.6)),l=h=>te(h,9.2,9.8,10.9,11.8),c=h=>te(h,10,10.2,10.8,11)*Math.sin((h-10)*17),u=h=>Jn(h,3.62,.06);return zn("wine",12.6,{...cs(t),"armR.quaternion":h=>[.95*e(h)+.18*n(h)-.35*o(h)+.6*l(h),0,-.5*e(h)+.45*o(h)+.9*l(h)],"armL.quaternion":h=>[-.25*t(h)-.35*o(h)+.6*l(h),0,-.45*o(h)-.9*l(h)],"head.quaternion":h=>[.32*e(h)+.14*n(h)-r(h)-.12*o(h)+.14*Math.max(0,a(h))+.12*l(h),-.06*e(h)+.22*c(h),.08*s(h)+.28*o(h)],"spine.quaternion":h=>[.05*n(h)-.3*r(h)-.1*o(h),0,.05*s(h)+.12*o(h)],"spine.scale":h=>[.1*o(h)-.03*l(h)+.02*Jn(h,2.7,.2),-.13*o(h)+.07*Math.max(0,a(h))+.1*l(h)+.05*u(h),.08*o(h)],"root.position":h=>[0,-.035*o(h)+.05*Math.max(0,a(h))+.11*l(h)+.02*u(h),0],"footL.quaternion":h=>[.25*o(h)-.5*l(h),0,.2*o(h)],"footR.quaternion":h=>[.25*o(h)-.5*l(h),0,-.2*o(h)],"eyeL.scale":h=>[.3*Math.max(0,a(h)),.5*Math.max(0,a(h)),0],"eyeR.scale":h=>[.3*Math.max(0,a(h)),.5*Math.max(0,a(h)),0]})}},startle:{D:2.2,cues:[],clip:()=>{const i=e=>e<.12?Pf(e/.12):Math.exp(-(e-.12)*3.2)*Math.cos((e-.12)*11)*(1-mn(e,1.6,2.2)),t=e=>mn(e,0,.1)*(1-mn(e,.9,1.9));return zn("startle",2.2,{"root.position":e=>[0,.045*Math.max(0,i(e)),0],"spine.scale":e=>[-.02*t(e),.045*Math.max(0,i(e)),0],"head.quaternion":e=>[.16*t(e),0,.08*Math.sin(e*9)*(1-mn(e,.4,1.4))*t(e)],"eyeL.scale":e=>[.3*t(e),.45*t(e),0],"eyeR.scale":e=>[.3*t(e),.45*t(e),0]})}}};function Ky(i,{onCue:t}={}){const e=new Ny(i),n={};for(const[c,u]of Object.entries(xc)){const h=e.clipAction(u.clip());h.blendMode=Hl,u.loop||(h.setLoop(Xd,1),h.clampWhenFinished=!1),n[c]=h}n.read.play();let s=null,r=0,o=0,a=1;const l={eyes:0,show:{}};return{mixer:e,actions:n,state:l,play(c){const u=xc[c];if(!u||u.loop)return!1;s&&s!==c&&n[s].fadeOut(.35);const h=n[c];return h.reset(),h.setEffectiveWeight(1),h.fadeIn(s&&s!==c?.3:.12),h.play(),s=c,r=0,o=0,!0},get current(){return s},get time(){return r},isPlaying:c=>s===c,update(c){if(s){const u=xc[s];r+=c;const h=u.cues||[];for(;o<h.length&&h[o][0]<=r;)t==null||t(h[o][1],s),o++;l.eyes=u.eyes?u.eyes(r):0,l.sleepy=typeof u.sleepy=="function"?u.sleepy(r):!!u.sleepy,l.blush=u.blush?u.blush(r):0,l.show={};for(const[d,[f,g]]of Object.entries(u.show||{}))l.show[d]=r>=f&&r<=g;r>=u.D&&(s=null,l.eyes=0,l.show={},l.sleepy=!1,l.blush=0)}a+=((s?.35:1)-a)*Math.min(1,c*3),n.read.setEffectiveWeight(a),e.update(c)}}}const uu="#8a6250",me=(i,t,e={},n=.006)=>{const s=new ot(i,Qt(t,{grain:14,grainAmt:.16,rim:.25,...e}));return s.castShadow=!0,n&&rn(s,e.line||uu,n,16),s};let ad=11;const ln=()=>(ad=ad*16807%2147483647)/2147483647;function cd(i="#ee8f78",t="#fbeeda"){const e=new Ht;e.name="parasol";const n=me(new Se(.022,.026,2.35,10),"#e9dcc6",{grain:20});n.position.y=1.17,e.add(n);const s=new Ht;s.position.y=2.2,e.add(s);const r=10,o=1.32,a=.46;for(let c=0;c<r;c++){const u=new ot(new ji(o,a,5,1,!0,c/r*Math.PI*2,Math.PI*2/r),Qt(c%2?t:i,{grain:6,grainAmt:.14,side:Be,tint:"#a08ac8",rim:.2}));u.castShadow=!0,s.add(u);const h=me(new Pe(.035,8,6),c%2?i:t,{},0),d=(c+.5)/r*Math.PI*2;h.position.set(Math.sin(d)*o*.99,-a/2-.02,Math.cos(d)*o*.99),h.userData.tip=!0,s.add(h)}const l=me(new Pe(.05,10,8),"#c99662");return l.position.y=a/2+.03,s.add(l),e.userData.top=s,e.rotation.z=.1,e.rotation.x=.06,e}function Zy(){const i=new Ht;i.name="table";const t={grain:9,grainAmt:.2,tint:"#8a6a9c"},e=me(new Se(.3,.3,.035,24),"#d2a06c",t);e.position.y=.44,i.add(e);for(let h=0;h<3;h++){const d=h/3*Math.PI*2+.4,f=me(new Se(.018,.022,.46,8),"#c08d5c",t,.004);f.position.set(Math.cos(d)*.2,.22,Math.sin(d)*.2),f.rotation.set(Math.sin(d)*.16,0,-Math.cos(d)*.16),i.add(f)}const n=new Ht;n.position.set(-.1,.46,.06);const s=me(new Se(.058,.05,.11,20),"#fbf3e6",{grain:30});s.position.y=.055,n.add(s);const r=new ot(new Se(.0595,.056,.03,20,1,!0),Qt("#7fb6c9",{grain:20}));r.position.y=.05,n.add(r);const o=me(new Wn(.032,.01,8,14,Math.PI),"#fbf3e6",{},.004);o.position.set(.058,.055,0),o.rotation.z=-Math.PI/2,n.add(o);const a=new ot(new gn(.052,18),new Ue({color:"#b97a4e"}));a.rotation.x=-Math.PI/2,a.position.y=.105,n.add(a);const l=[],c=new Ue({color:"#fff6ea",transparent:!0,opacity:.35,depthWrite:!1});for(let h=0;h<4;h++){const d=new ot(new Pe(.022,8,6),c.clone());d.userData.ph=h/4,n.add(d),l.push(d)}return i.add(n),["#e58f7a","#7fb0bf","#f0cf86"].forEach((h,d)=>{const f=me(new sn(.2,.034,.145),h,{grain:22},.004);f.position.set(.09,.475+d*.036,-.06),f.rotation.y=.25-d*.22,i.add(f);const g=new ot(new sn(.19,.024,.14),Qt("#fbf3e0",{grain:30}));g.position.copy(f.position),g.position.x+=.006,g.rotation.y=f.rotation.y,i.add(g)}),i.userData.update=h=>l.forEach(d=>{const f=(h*.22+d.userData.ph)%1;d.position.set(Math.sin(f*6+d.userData.ph*9)*.02,.12+f*.26,0),d.scale.setScalar(.6+f*1.6),d.material.opacity=.36*Math.sin(Math.PI*f)}),i}function Qy(){const i=new Ht;i.name="lantern";const t="#6e5a58",e=me(new Se(.07,.08,.03,14),t,{},.004);e.position.y=.015,i.add(e);const n=me(new ji(.085,.07,14),t,{},.004);n.position.y=.245,i.add(n);for(let c=0;c<4;c++){const u=c/4*Math.PI*2+.78,h=new ot(new Se(.006,.006,.19,6),Qt(t));h.position.set(Math.cos(u)*.062,.12,Math.sin(u)*.062),i.add(h)}const s=new ot(new Pe(.045,12,10),new Ue({color:"#ffd98a"}));s.position.y=.12,i.add(s);const r=new ot(new Pe(.16,14,10),new Ue({color:"#ffc36a",transparent:!0,opacity:.2,depthWrite:!1,blending:Zn}));r.position.y=.12,i.add(r);const o=new ot(new Wn(.035,.006,6,14),Qt(t));o.position.y=.3,i.add(o);const a=new yy("#ffb866",.3,2.2,2);a.position.y=.14,i.add(a);let l=1;return i.userData.setOn=c=>{l=c,s.material.color.set("#7a6658").lerp(new Jt("#ffd98a"),c)},i.userData.glowAt=s,i.userData.update=c=>{const u=.85+.15*Math.sin(c*7.3)*Math.sin(c*2.9+1);a.intensity=1*u*l,r.material.opacity=(.16+.07*u)*l,r.scale.setScalar(.95+.1*u)},i}function yc(i=!1){const t=new Ht;t.name="mat";const e=new We(1.5,.95,12,8),n=e.attributes.position;for(let l=0;l<n.count;l++)n.setZ(l,.012*Math.sin(n.getX(l)*7)*Math.cos(n.getY(l)*6)+.006*ln());e.computeVertexNormals();const s=Ef();s.repeat.set(3,2);const r=new ot(e,Qt("#ffffff",{map:s,grain:5,tint:"#a08ac8"}));if(r.rotation.x=-Math.PI/2,r.position.y=.012,r.receiveShadow=!0,t.add(r),i)return t;const o=Rf.strawHat.build();o.scale.setScalar(1.25),o.position.set(-.38,.1,-.1),o.rotation.set(.06,.6,.05),t.add(o);for(const l of[-1,1]){const c=me(new Ci(.045,.13,4,10),"#ee8f78",{grain:24},.004);c.rotation.set(Math.PI/2,0,.25*l+.3),c.scale.z=.3,c.position.set(.42+l*.07,.03,.22+l*.02),t.add(c);const u=new ot(new Wn(.04,.008,6,12,Math.PI),Qt("#fbf3e6"));u.position.copy(c.position),u.position.y+=.012,u.position.z-=.03,u.rotation.y=.25*l+.3,t.add(u)}const a=new Ht;a.position.set(.1,.03,-.15),a.rotation.y=-.4;for(const l of[-1,1]){const c=me(new sn(.14,.012,.2),"#7fb0bf",{grain:22},.004);c.position.set(l*.068,.025,0),c.rotation.z=l*.38,a.add(c)}return t.add(a),t}function Mc(){const i=new Ht;i.name="castle";const t={grain:40,grainAmt:.3,tint:"#b98a8a",rim:.15},e="#efc58d",n="#e2b27c",s=new ot(new gn(.42,28),Qt("#e9bd88",{...t,transparent:!0,opacity:.55}));s.rotation.x=-Math.PI/2,s.position.y=.004,i.add(s);for(const[x,C,N]of[[-.18,.2,.035],[.12,.26,.03],[.24,-.1,.028]]){const D=new ot(new gn(N,12),Qt("#cf9f6e",{transparent:!0,opacity:.45}));D.rotation.x=-Math.PI/2,D.position.set(x,.006,C),D.scale.y=1.4,i.add(D)}const r=[1,2,3,4,5].map(()=>{const x=new Ht;return i.add(x),x}),o=me(new Pe(.3,20,10,0,Math.PI*2,0,Math.PI/2),n,t,.005);o.scale.set(1.1,.42,1.1),r[0].add(o);const a=new Ht;r[0].add(a);for(const[x,C]of[[.3,.12],[-.28,.18],[.05,.34]]){const N=me(new Pe(.07,10,6,0,Math.PI*2,0,Math.PI/2),n,t,.004);N.scale.y=.6,N.position.set(x,0,C),a.add(N)}const l=me(new Se(.3,.36,.16,20),e,t,.005);l.position.y=.08,r[1].add(l);const c=(x,C,N,D,G)=>{const J=me(new Se(D*.9,D,G,14),e,t,.005);J.position.set(C,G/2,N),x.add(J)},u=(x,C,N,D,G)=>{const J=me(new ji(D*1.05,D*1.3,14),"#f3d09c",t,.005);J.position.set(C,G+D*.62,N),x.add(J);for(let Y=0;Y<6;Y++){const j=Y/6*Math.PI*2,k=new ot(new sn(D*.3,D*.3,D*.3),Qt(e,t));k.position.set(C+Math.cos(j)*D*.82,G+D*.08,N+Math.sin(j)*D*.82),k.castShadow=!0,x.add(k)}};c(r[2],0,0,.13,.42);const h=new ot(new gn(.045,12,0,Math.PI),new Ue({color:"#b98c62"}));h.position.set(0,.03,.372),r[2].add(h);const d=[[-.27,.12,.085,.27],[.27,.1,.085,.25],[.02,.3,.07,.2]];for(const x of d)c(r[3],...x);for(const x of[[0,0,.13,.42],...d])u(r[4],...x);const f=me(new Se(.006,.006,.22,6),"#c99662",{},0);f.position.set(0,.42+.17+.11,0),r[4].add(f);const g=new We(.13,.08,6,1);g.translate(.065,0,0);const v=new ot(g,Qt("#ee8f78",{side:Be,grain:20}));v.position.set(0,.42+.17+.17,0),v.castShadow=!0,r[4].add(v);const p=me(new Se(.105,.08,.16,18,1,!0),"#74b9c4",{grain:22,side:Be});p.position.set(.55,.08,.28),i.add(p);const m=new ot(new gn(.098,16),Qt(e,t));m.rotation.x=-Math.PI/2,m.position.set(.55,.14,.28),i.add(m);const S=new ot(new Wn(.105,.007,6,18,Math.PI),Qt("#fbf3e6"));S.position.set(.55,.16,.28),S.rotation.x=-.5,i.add(S);const M=new Ht;M.position.set(.36,.02,.52),M.rotation.set(0,.9,0);const _=me(new Se(.012,.012,.22,8),"#f2c35f",{},.004);_.rotation.z=Math.PI/2,M.add(_);const R=me(new sn(.1,.012,.075),"#f2c35f",{},.004);R.position.x=.15,M.add(R),i.add(M);let T=5,b=null;i.userData.setLevel=(x,{animate:C=!1}={})=>{x=Math.max(0,Math.min(5,x|0));const N=T;T=x,r.forEach((D,G)=>{D.visible=G<x,D.scale.set(1,1,1)}),r[0].visible=x===1,a.visible=x===1,b=C&&x>N&&x>=1?{s:r[x-1],t:0}:null,b&&b.s.scale.set(1,.01,1),s.material.opacity=x===0?.7:.4},i.userData.getLevel=()=>T;const A=g.attributes.position,y=Float32Array.from(A.array);return i.userData.update=(x,C=.016)=>{if(b){b.t=Math.min(1,b.t+Math.min(.1,C)/1.4);const N=1-Math.pow(1-b.t,3);b.s.scale.set(1,Math.max(.01,N*(1+.12*Math.sin(b.t*Math.PI))),1),b.t>=1&&(b.s.scale.set(1,1,1),b=null)}if(!(T<5)){for(let N=0;N<A.count;N++){const D=y[N*3];A.setZ(N,Math.sin(D*40-x*5)*.012*(D/.13))}A.needsUpdate=!0}},i}function t1(){const i=document.createElement("canvas");i.width=256,i.height=64;const t=i.getContext("2d");["#ee8f78","#fbf3e6","#74b9c4","#fbf3e6","#f2c35f","#fbf3e6"].forEach((s,r)=>{t.fillStyle=s,t.fillRect(r*256/6,0,256/6+1,64)});const e=new Qn(i);e.colorSpace=Ne;const n=new ot(new Pe(.2,28,18),Qt("#ffffff",{map:e,grain:8,rim:.3,form:1}));return n.castShadow=!0,rn(n,uu,.006,12),n.rotation.set(.5,.4,.3),n.name="ball",n}function e1(){const i=new Ht;return i.name="rocks",[[0,0,.32,.62],[.42,.12,.2,.6],[-.36,.2,.17,.55],[.15,.36,.12,.5],[-.62,-.05,.1,.6]].forEach(([t,e,n,s],r)=>{const o=new ma(n,1),a=o.attributes.position;for(let c=0;c<a.count;c++){const u=1+.16*Math.sin(a.getX(c)*23+r)*Math.cos(a.getZ(c)*19+a.getY(c)*13);a.setXYZ(c,a.getX(c)*u,a.getY(c)*u,a.getZ(c)*u)}o.computeVertexNormals();const l=me(o,r%2?"#a99aa6":"#b9a79f",{grain:16,grainAmt:.3,tint:"#7d6f9c",rim:.35,form:1},.008);l.scale.y=s,l.position.set(t,n*s*.55,e),l.rotation.y=r*1.3,i.add(l)}),i}function ld(i="#f08f6f"){const t=new or,e=5;for(let o=0;o<e*2;o++){const a=o/(e*2)*Math.PI*2,l=o%2?.045:.13,c=Math.cos(a)*l,u=Math.sin(a)*l;o===0?t.moveTo(c,u):t.lineTo(c,u)}t.closePath();const n=new nu(t,{depth:.025,bevelEnabled:!0,bevelThickness:.015,bevelSize:.018,bevelSegments:3,curveSegments:4}),s=me(n,i,{grain:50,grainAmt:.3,rim:.4},.005);s.rotation.x=-Math.PI/2,s.name="starfish";const r=new Ht;return r.add(s),r}function Fo(i="#f2a9a0"){const t=new Ht;t.name="shell";const e=new Pe(.15,36,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let r=0;r<n.count;r++){const o=n.getX(r),a=n.getZ(r),l=Math.hypot(o,a)||1,c=Math.atan2(a,o),u=1+.11*Math.cos(c*11)*Math.min(1,l/.1);n.setX(r,o*u),n.setZ(r,a*u)}e.computeVertexNormals();const s=me(e,i,{grain:28,grainAmt:.25,tint:"#b07ab0",rim:.35,line:"#a4645a"});return s.scale.set(1,.55,.9),t.add(s),t.rotation.set(.12,.5,-.1),t}function Sc(i="#f6dcc4"){const t=[];for(let s=0;s<=14;s++){const r=s/14;t.push(new at(.075*Math.sin(Math.PI*Math.pow(r,.75))*(1+.12*Math.sin(r*30)),r*.24))}const e=me(new $i(t,20),i,{grain:30,grainAmt:.25,tint:"#b07ab0",rim:.4,line:"#a4645a"},.005);e.rotation.set(Math.PI/2-.15,0,.4),e.position.y=.06;const n=new Ht;return n.add(e),n.name="conch",n}function ud(i=16,t=.7){const e=new Ht;e.name="grass";const n=[],s=["#9db77a","#b7c486","#86a76f","#c9cf93"];for(let r=0;r<i;r++){const o=t*(.55+ln()*.6),a=new We(.035,o,1,5);a.translate(0,o/2,0);const l=a.attributes.position;for(let f=0;f<l.count;f++){const g=l.getY(f)/o;l.setX(f,l.getX(f)*(1-g*.92)),l.setZ(f,g*g*.22*o)}a.computeVertexNormals();const c=new ot(a,Qt(s[r%4],{grain:20,grainAmt:.2,side:Be,rim:.45,tint:"#6f8a9c"}));c.castShadow=!0;const u=new Ht,h=ln()*Math.PI*2,d=ln()*.16;u.position.set(Math.cos(h)*d,0,Math.sin(h)*d),u.rotation.y=ln()*Math.PI*2,u.rotation.x=(ln()-.3)*.5,u.add(c),e.add(u),n.push([u,u.rotation.x,ln()*6])}for(let r=0;r<3;r++){const o=new ot(new Pe(.028,8,6),Qt(r%2?"#f6b3c2":"#fbe9a6",{rim:.4}));o.position.set((ln()-.5)*.3,t*(.45+ln()*.3),(ln()-.5)*.3),e.add(o)}return e.userData.update=r=>n.forEach(([o,a,l])=>{o.rotation.x=a+Math.sin(r*1.3+l)*.07+Math.sin(r*.37+l*2)*.05}),e}function n1(i=.045,t="#b3a092"){const e=me(new Pe(i,12,8),t,{grain:30,grainAmt:.2},0);return e.scale.set(1.2,.55,.9),e.position.y=i*.2,e}function i1(){const i=new Ht;i.name="campfire";for(let u=0;u<9;u++){const h=u/9*Math.PI*2,d=me(new eu(.06+ln()*.02,0),u%2?"#9c8d86":"#b3a39a",{grain:30},.004);d.scale.y=.65,d.position.set(Math.cos(h)*.24,.03,Math.sin(h)*.24),d.rotation.set(ln(),ln()*3,ln()),i.add(d)}const t=new ot(new gn(.2,20),new Ue({color:"#5b4a44"}));t.rotation.x=-Math.PI/2,t.position.y=.006,i.add(t);for(let u=0;u<4;u++){const h=me(new Se(.03,.035,.36,8),u%2?"#8a5a3c":"#9b6a48",{grain:26},.004);h.rotation.set(Math.PI/2-.35,u/4*Math.PI*2+.3,0),h.position.y=.07,i.add(h)}const e=(u,h)=>new Ue({color:u,transparent:!0,opacity:h,depthWrite:!1,blending:Zn}),n=[["#ff7a2e",.85,.13,.34],["#ffb347",.8,.09,.27],["#fff1b0",.9,.05,.17]].map(([u,h,d,f],g)=>{const v=new ji(d,f,10,4,!0),p=v.attributes.position;for(let S=0;S<p.count;S++){const M=p.getY(S);p.setX(S,p.getX(S)*(1+.25*Math.sin(M*18+g)))}const m=new ot(v,e(u,h));return m.position.y=.08+f/2,m.userData.h=f,i.add(m),m}),s=Array.from({length:14},()=>({t:ln()*2,x:0,z:0})),r=new ke;r.setAttribute("position",new nn(new Float32Array(42),3)),r.setAttribute("color",new nn(new Float32Array(42),3));const o=new Kl(r,new Jl({size:.024,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zn}));o.frustumCulled=!1,i.add(o);const a=new Jt("#ffcf6a"),l=new Xe;l.position.y=.2,i.add(l);let c=0;return i.userData.on=0,i.userData.setOn=u=>{c=u,i.userData.on=u},i.userData.glowAt=l,i.userData.update=(u,h)=>{if(n.forEach((d,f)=>{d.visible=c>.02,d.scale.set(c*(.9+.12*Math.sin(u*(11+f*3)+f)),c*(.85+.25*Math.sin(u*(7+f*2)+f*2)),c*(.9+.1*Math.cos(u*9+f))),d.rotation.y=u*(.8+f*.5),d.position.y=.08+d.userData.h/2*d.scale.y}),o.visible=c>.3,o.visible){const d=r.attributes.position.array,f=r.attributes.color.array;s.forEach((g,v)=>{g.t+=(h||.016)*.7,g.t>1&&(g.t=0,g.x=(ln()-.5)*.12,g.z=(ln()-.5)*.12),d[v*3]=g.x+Math.sin(g.t*8+g.x*50)*.04*g.t,d[v*3+1]=.15+g.t*.7,d[v*3+2]=g.z;const p=(1-Math.min(1,g.t))*c;f[v*3]=a.r*p,f[v*3+1]=a.g*p,f[v*3+2]=a.b*p}),r.attributes.position.needsUpdate=!0,r.attributes.color.needsUpdate=!0}},i}function s1(){const i=new Ht;i.name="bottle";const t=new ot(new Ci(.05,.13,6,14),new su({color:"#9fd6c2",transparent:!0,opacity:.6}));t.rotation.z=Math.PI/2,t.position.y=.05,i.add(t),rn(t,"#4f7f74",.004,12);const e=new ot(new Se(.02,.03,.05,10),t.material);e.rotation.z=Math.PI/2,e.position.set(.12,.05,0),i.add(e);const n=me(new Se(.019,.017,.035,10),"#b98a5a",{},.003);n.rotation.z=Math.PI/2,n.position.set(.155,.05,0),i.add(n);const s=me(new Se(.025,.025,.12,10),"#fbf0d8",{},0);s.rotation.z=Math.PI/2,s.position.y=.05,i.add(s);const r=me(new Wn(.026,.004,6,14),"#e07a5f",{},0);return r.rotation.y=Math.PI/2,r.position.y=.05,i.add(r),i.userData.update=o=>{i.rotation.z=Math.sin(o*1.6)*.06,i.position.y=(i.userData.y0||0)+Math.abs(Math.sin(o*1.6))*.01},i}function r1(){const i=new Ht;i.name="notebook";const t=.15,e=.2,n=me(new sn(t*2+.02,.012,e+.02),"#7d9bb8",{grain:18},.004);n.position.y=.006,i.add(n);const s=Qt("#fbf3e1",{grain:10,grainAmt:.1,rim:.15}),r=new Ue({color:"#b9c9d8"});for(const h of[-1,1]){const d=new ot(new sn(t-.008,.01,e-.01),s);d.position.set(h*(t/2+.002),.016,0),d.rotation.z=-h*.04,i.add(d),rn(d,uu,.003,12);for(let f=0;f<6;f++){const g=new ot(new We(t-.04,.0035),r);g.rotation.x=-Math.PI/2,g.position.set(h*(t/2+.002),.0222,-e/2+.04+f*.025),i.add(g)}}const o=new Ht;o.position.set(0,.022,0),i.add(o);const a=new ot(new We(t-.01,e-.014),Qt("#fffaf0",{grain:8,grainAmt:.08,rim:.1,side:Be}));a.rotation.x=-Math.PI/2,a.position.x=(t-.01)/2,o.add(a);const l=me(new sn(.008,.002,.09),"#e07a5f",{},0);l.position.set(.01,.024,e/2+.03),l.rotation.y=.25,i.add(l);const c=me(new Se(.006,.006,.16,6),"#f2c14e",{},.003);c.rotation.z=Math.PI/2,c.rotation.y=.5,c.position.set(.06,.03,e/2+.015),i.add(c);const u=me(new ji(.006,.02,6),"#e8c9a0",{},0);return u.rotation.z=-Math.PI/2,u.position.set(.09,0,0),c.add(u),u.position.set(0,.09,0),u.rotation.z=0,i.userData.update=h=>{const d=Math.max(0,Math.sin(h*.7)*Math.sin(h*1.9+1));o.rotation.z=d*.9+Math.sin(h*3.1)*.03},i}const o1="#6a4a44",hd=(i,t,e={},n=0)=>{const s=new ot(i,Qt(t,{grain:16,grainAmt:.12,rim:.35,...e}));return s.castShadow=!0,n&&rn(s,e.line||o1,n,18),s};function a1(i=.285){const t=new Ht,e="#fbf3e6",n="#7fc8c0",s=hd(new Wn(i,.02,8,28,Math.PI),e);t.add(s);for(const r of[-1,1]){const o=hd(new Se(i*.32,i*.32,.07,20),n,{},.006);o.rotation.z=Math.PI/2,o.position.set(r*(i+.01),-.01,0),t.add(o)}return t}const Ir=[[.266,.07],[.258,.15],[.232,.23],[.18,.3],[.1,.35],[0,.37]],ps="#7c573f";function hs(i){if(i<=Ir[0][1])return Ir[0][0];for(let t=1;t<Ir.length;t++){const[e,n]=Ir[t],[s,r]=Ir[t-1];if(i<=n){const o=(i-r)/(n-r);return s+(e-s)*o}}return 0}function If(i,t,e=.03,n=18){const s=[];for(let r=0;r<=n;r++){const o=r/n,a=i+(.37-i)*o,l=Math.max(0,hs(a)+t*(1-o*o*.4));s.push(new at(r===n?0:l,a+e*Math.pow(o,3)))}return new $i(s,40)}function hu(i,t=256,e=256,n=[1,1]){const s=document.createElement("canvas");s.width=t,s.height=e,i(s.getContext("2d"),t,e);const r=new Qn(s);return r.colorSpace=Ne,r.wrapS=r.wrapT=nr,r.repeat.set(...n),r.anisotropy=4,r}const du=i=>()=>(i=i*16807%2147483647)/2147483647;function Al(i,t,e){return hu((n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);const o=16,a=s/o,l=du(3);for(let c=0;c<o;c++){n.fillStyle=t,n.fillRect(c*a,0,a*.22,r),n.fillStyle=e,n.fillRect(c*a+a*.45,0,a*.22,r);for(let u=0;u<22;u++)n.fillStyle="rgba(0,0,0,.07)",n.beginPath(),n.ellipse(c*a+a*.5,u*r/22+4,a*.32,r/44,0,0,6.3),n.fill()}for(let c=0;c<900;c++)n.fillStyle=l()<.5?"rgba(255,255,255,.08)":"rgba(0,0,0,.08)",n.fillRect(l()*s,l()*r,1.5,1.5)},256,256,[4,1])}function c1(){const i=new Ht;i.name="beanie";const t=new ot(If(.2,.045,.05),Qt("#ffffff",{map:Al("#d96a5c","rgba(110,30,30,.35)","rgba(255,200,180,.25)"),grain:10,tint:"#9a6a9a",rim:.25,side:Be}));t.castShadow=!0,rn(t,ps,.006,16),i.add(t);const e=.195,n=.26,s=[];for(let u=0;u<=8;u++){const h=u/8,d=e+(n-e)*h;s.push(new at(hs(d)+.058+Math.sin(h*Math.PI)*.014,d))}const r=new ot(new $i(s,40),Qt("#ffffff",{map:Al("#f3e6cf","rgba(120,90,60,.3)","rgba(255,255,255,.35)"),grain:10,tint:"#9a86c4",rim:.2,side:Be}));r.castShadow=!0,rn(r,ps,.006,16),i.add(r);const o=new ma(.068,3),a=o.attributes.position,l=du(8);for(let u=0;u<a.count;u++){const h=new I().fromBufferAttribute(a,u);h.multiplyScalar(1+(l()-.5)*.18),a.setXYZ(u,h.x,h.y,h.z)}o.computeVertexNormals();const c=new ot(o,Qt("#f3e6cf",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3}));return c.position.set(0,.46,.02),c.scale.setScalar(1.25),c.castShadow=!0,rn(c,ps,.005,12),i.add(c),i.rotation.x=.06,i.scale.setScalar(1.08),i.scale.z=.98,i}function l1(){const i=new Ht;i.name="sunhat";const t=hu((c,u,h)=>{c.fillStyle="#ead29a",c.fillRect(0,0,u,h);const d=du(5);for(let f=0;f<h;f+=6)c.fillStyle=f%12?"rgba(160,110,50,.18)":"rgba(255,245,215,.35)",c.fillRect(0,f,u,3);for(let f=0;f<1200;f++)c.fillStyle=d()<.5?"rgba(130,90,40,.15)":"rgba(255,250,230,.25)",c.fillRect(d()*u,d()*h,3,1)},256,256,[6,3]),e=Qt("#ffffff",{map:t,grain:10,tint:"#a08ac8",rim:.25,side:Be}),n=new ot(If(.19,.024,.02),e);n.castShadow=!0,rn(n,ps,.006,16),i.add(n);const s=new ga(hs(.19)+.02,hs(.19)+.15,48,4),r=s.attributes.position;for(let c=0;c<r.count;c++){const u=r.getX(c),h=r.getY(c),d=Math.hypot(u,h),f=(d-hs(.19)-.02)/.13,g=Math.atan2(h,u);r.setXYZ(c,u,.19-f*f*.06+Math.sin(g*5)*.006*f,h)}s.computeVertexNormals();const o=new ot(s,e);o.castShadow=!0,rn(o,ps,.005,16),i.add(o);const a=[new at(hs(.2)+.027,.195),new at(hs(.24)+.027,.24)],l=new ot(new $i(a,40),Qt("#6fa8b8",{grain:20,side:Be}));return i.add(l),i.rotation.x=.1,i.scale.z=.9,i}function u1(i=new Date){const t=new URLSearchParams(location.search).get("season");if(t==="winter")return!0;if(t==="summer")return!1;const e=i.getMonth()+1;return e>=11||e<=2}function h1(){return u1()?c1():l1()}function d1(){const i=new Ht;i.name="scarf";const t=Al("#d96a5c","rgba(110,30,30,.35)","rgba(255,200,180,.25)"),e=hu((l,c,u)=>{l.drawImage(t.image,0,0,c,u),l.fillStyle="rgba(246,236,220,.95)",l.fillRect(0,u*.2,c,u*.09),l.fillRect(0,u*.7,c,u*.09)},256,256,[6,1]),n=Qt("#ffffff",{map:e,grain:12,tint:"#9a86c4",rim:.25,side:Be}),s=(l,c,u,h)=>{const d=new ot(new Wn(c,u,12,40),n);return d.rotation.x=Math.PI/2+h,d.position.y=l,d.scale.set(1,1,1),d.castShadow=!0,rn(d,ps,.006,14),i.add(d),d};s(.12,.3,.05,.08),s(.185,.285,.045,-.06);const r=new sn(.11,.24,.035,2,8,1),o=r.attributes.position;for(let l=0;l<o.count;l++){const c=o.getY(l),u=(.12-c)/.24;o.setZ(l,o.getZ(l)-u*u*.05),o.setX(l,o.getX(l)*(1+u*.15))}r.computeVertexNormals();const a=new ot(r,n);a.position.set(.17,.01,-.24),a.rotation.set(.15,.55,.12),a.castShadow=!0,rn(a,ps,.005,14),i.add(a);{const l=new ot(new sn(.118,.035,.04),Qt("#f3e6cf",{grain:12}));l.position.set(0,-.09,0),a.add(l)}for(let l=0;l<5;l++){const c=new ot(new Se(.006,.004,.04,5),Qt("#f6ecdc"));c.position.set(-.044+l*.022,-.14,0),a.add(c)}return i.scale.z=.9,i}const Xn=[{id:"pen",label:"손글씨 펜",css:'"Nanum Pen Script", "Gaegu", "Segoe Script", cursive',k:1.12},{id:"gaegu",label:"또박 손글씨",css:'"Gaegu", "Nanum Pen Script", cursive',k:1}];async function f1(){for(const i of["woff2","otf","ttf"])try{const t=new FontFace("SandCustom",`url(./fonts/custom.${i})`);return await t.load(),document.fonts.add(t),Xn.push({id:"custom",label:"내 서체",css:'"SandCustom", "Nanum Pen Script", cursive',k:1}),!0}catch{}return!1}const p1=3,Lf=i=>()=>(i=i*16807%2147483647)/2147483647;async function _a(i,t){try{await document.fonts.load(`48px ${i.css}`,t||"가")}catch{}}function ia(i,t,e="#000",n=768,s=256){const r=document.createElement("canvas");r.width=n,r.height=s;const o=r.getContext("2d"),a=String(i).split(`
`).slice(0,2).map(u=>u.slice(0,14));if(!a.join(""))return r;const l=Lf(a.join("|").length*131+17),c=Math.min(s/a.length*.82,n*.92/Math.max(...a.map(u=>u.length),3)/.92)*t.k;return o.textBaseline="middle",o.textAlign="center",o.fillStyle=e,o.strokeStyle=e,o.lineJoin="round",o.lineWidth=c*.012,o.font=`${c}px ${t.css}`,a.forEach((u,h)=>{const d=o.measureText("가").width*.86,f=[...u].reduce((p,m)=>p+(/\s/.test(m)?d*.5:/[ -~]/.test(m)?d*.62:d),0);let g=n/2-f/2;const v=s/a.length*(h+.5);for(const p of u){const m=/\s/.test(p)?d*.5:/[ -~]/.test(p)?d*.62:d;if(!/\s/.test(p)){o.save(),o.translate(g+m/2,v+(l()-.5)*c*.14),o.rotate((l()-.5)*.22-.03);const S=.93+l()*.14;o.scale(S,S),o.fillText(p,0,0),o.strokeText(p,0,0),o.restore()}g+=m}}),r}function dd(i){var e,n;if(i.length<3)return i;const t=[i[0]];for(let s=0;s<i.length-1;s++){const r=i[s],o=i[s+1],a=(e=r[2])!=null?e:1,l=(n=o[2])!=null?n:1;t.push([r[0]*.75+o[0]*.25,r[1]*.75+o[1]*.25,a*.75+l*.25],[r[0]*.25+o[0]*.75,r[1]*.25+o[1]*.75,a*.25+l*.75])}return t.push(i[i.length-1]),t}function fu(i,t="#000",e=768,n=256){var a,l,c;const s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");r.strokeStyle=t,r.fillStyle=t,r.lineCap="round",r.lineJoin="round";const o=n*.058;for(const u of i){if(!u.length)continue;if(u.length===1){r.beginPath(),r.arc(u[0][0]*e,u[0][1]*n,o*.5*((a=u[0][2])!=null?a:1.1),0,6.3),r.fill();continue}const h=dd(dd(u)),d=h.length;for(let f=1;f<d;f++){const g=h[f-1],v=h[f],p=Math.min(1,.45+.55*Math.min(f,d-f)/Math.min(6,d/2));r.lineWidth=o*(((l=g[2])!=null?l:1)+((c=v[2])!=null?c:1))/2*p,r.beginPath(),r.moveTo(g[0]*e,g[1]*n),r.lineTo(v[0]*e,v[1]*n),r.stroke()}}return s}const bc=new Map;function fd(i,t){const e=i+"x"+t;if(bc.has(e))return bc.get(e);const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d"),r=Lf(77),o=s.createLinearGradient(0,0,i*.3,t);o.addColorStop(0,"#f1d3a4"),o.addColorStop(.55,"#e9c48f"),o.addColorStop(1,"#ddb27c"),s.fillStyle=o,s.fillRect(0,0,i,t);for(let l=0;l<26;l++){const c=r()*i,u=r()*t,h=30+r()*110,d=s.createRadialGradient(c,u,0,c,u,h),f=r()<.5;d.addColorStop(0,f?"rgba(170,118,70,.13)":"rgba(255,240,212,.16)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<15;l++){const c=(l+r()*.6)/15*t*1.25-t*.12,u=3+r()*4,h=r()*6.3,d=.012+r()*.008;for(const[f,g]of[[0,"rgba(160,108,62,.14)"],[2.2,"rgba(255,244,222,.22)"]]){s.beginPath();for(let v=-10;v<=i+10;v+=8){const p=c+f+Math.sin(v*d+h)*u+v*.06;v<0?s.moveTo(v,p):s.lineTo(v,p)}s.strokeStyle=g,s.lineWidth=2.4,s.stroke()}}const a=["rgba(255,247,230,.55)","rgba(140,95,60,.35)","rgba(205,140,80,.35)","rgba(90,70,60,.3)","rgba(255,255,255,.5)"];for(let l=0;l<i*t/55;l++){s.fillStyle=a[r()*a.length|0];const c=r()<.92?1+r()*1.2:1.8+r()*1.8;s.fillRect(r()*i,r()*t,c,c*(.7+r()*.6))}for(let l=0;l<7;l++)s.save(),s.translate(r()*i,r()*t),s.rotate(r()*6.3),s.fillStyle=r()<.5?"rgba(255,236,226,.8)":"rgba(240,214,190,.85)",s.beginPath(),s.ellipse(0,0,2.5+r()*3,1.5+r()*2,0,0,6.3),s.fill(),s.fillStyle="rgba(150,100,70,.35)",s.fillRect(-1,1,3,1),s.restore();return bc.set(e,n),n}const wc={};function Df(i,t,e){const n=wc[i]||(wc[i]=document.createElement("canvas"));(n.width!==t||n.height!==e)&&(n.width=t,n.height=e);const s=n.getContext("2d");return s.clearRect(0,0,t,e),s.globalCompositeOperation="source-over",[n,s]}function Lr(i,t,e,n,s){const[r,o]=Df(i,n,s);return o.drawImage(t,0,0,n,s),o.globalCompositeOperation="source-in",o.fillStyle=e,o.fillRect(0,0,n,s),r}function pu(i,t,e,n){i.drawImage(fd(t,e),0,0);const s=t/720;i.save(),i.filter=`blur(${3*s}px)`,i.globalAlpha=.7,i.drawImage(Lr("a",n,"#fff2d6",t,e),0,5*s),i.drawImage(Lr("a",n,"#fbe6c0",t,e),0,-5*s),i.restore(),i.save(),i.filter=`blur(${1.2*s}px)`,i.drawImage(Lr("a",n,"#fff0d4",t,e),0,2.5*s),i.drawImage(Lr("a",n,"#6b4029",t,e),0,-2.5*s),i.restore(),i.save(),i.filter=`blur(${.8*s}px)`,i.drawImage(Lr("a",n,"#b07f54",t,e),0,0),i.restore();const[r,o]=Df("b",t,e);o.drawImage(n,0,0,t,e),o.globalCompositeOperation="source-in",o.drawImage(fd(t,e),0,0),i.save(),i.globalAlpha=.5,i.globalCompositeOperation="multiply",i.drawImage(r,0,0),i.restore()}function m1(i,t=1,e=1024,n=342){if(i.strokes){const a=i.strokes.reduce((h,d)=>h+Math.max(1,d.length),0);let l=Math.ceil(a*t);const c=[];for(const h of i.strokes){if(l<=0)break;c.push(h.slice(0,Math.max(1,l))),l-=Math.max(1,h.length)}return fu(c,"#000",e,n)}const s=Xn.find(a=>a.id===i.font)||Xn[0],r=ia(i.text||"",s,"#000",e,n),o=document.createElement("canvas");o.width=e,o.height=n;{const a=o.getContext("2d");for(const[l,c]of[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,-2],[2,-2],[-2,2]])a.drawImage(r,l,c)}if(t<1){const a=o.getContext("2d");a.globalCompositeOperation="destination-in";const l=a.createLinearGradient(0,0,e,0),c=t*1.08*e;l.addColorStop(0,"#000"),l.addColorStop(Math.max(0,Math.min(1,(c-40)/e)),"#000"),l.addColorStop(Math.max(0,Math.min(1,c/e)),"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,e,n)}return o}const Tn=(i,t={})=>new Ue({color:i,side:Be,...t}),Jr=i=>{const t=new ke;return t.setAttribute("position",new nn(new Float32Array(i.flat()),3)),t.computeVertexNormals(),t};function pd(i=7,t="#b06c74",e="#fff4e4"){const n=new Ht,s=new Ht;n.add(s);const r=new or;r.moveTo(-.5,.16),r.lineTo(.55,.16),r.lineTo(.4,0),r.lineTo(-.38,0),r.closePath(),s.add(new ot(new $r(r),Tn(t)));const o=new ot(new We(.02,.95),Tn("#8c6a66"));o.position.set(.02,.62,0),s.add(o),s.add(new ot(Jr([[.05,.22,0],[.05,1.08,0],[.5,.22,0]]),Tn(e))),s.add(new ot(Jr([[-.02,.24,0],[-.02,.92,0],[-.36,.24,0]]),Tn("#ffd9c2")));const a=new ot(new We(.9,.22),Tn("#fff0e0",{transparent:!0,opacity:.28}));return a.position.y=-.1,s.add(a),s.scale.setScalar(i),n.userData.update=l=>{s.rotation.z=Math.sin(l*.9+i)*.035,s.position.y=Math.sin(l*1.1+i)*.05*i*.2},n}function g1(){const i=new Ht,t=new or;t.moveTo(-30,0),t.bezierCurveTo(-22,9,-10,13,0,11),t.bezierCurveTo(10,15,24,8,34,0),t.closePath(),i.add(new ot(new $r(t,16),Tn("#b99ab8")));const e=new or;e.moveTo(10,0),e.bezierCurveTo(22,6,40,7,58,0),e.closePath();const n=new ot(new $r(e,12),Tn("#cfb4c6"));n.position.z=-2,i.add(n);const s=new ot(new We(2.6,14),Tn("#fff1e6"));s.position.set(-6,18,.5),i.add(s);const r=new ot(new We(2.6,3),Tn("#e58a7c"));r.position.set(-6,17,.6),i.add(r);const o=new ot(Jr([[-8,25,.6],[-4,25,.6],[-6,28.5,.6]]),Tn("#c9706a"));i.add(o);const a=new ot(new gn(3.2,20),Tn("#fff3b8",{transparent:!0,opacity:.8,blending:Zn,depthWrite:!1}));return a.position.set(-6,24,.8),i.add(a),i.userData.update=l=>{const c=.5+.5*Math.sin(l*1.3);a.material.opacity=.25+.6*c*c,a.scale.setScalar(.7+.8*c)},i}function Ec({cx:i=0,cy:t=6,cz:e=-30,rx:n=14,rz:s=6,speed:r=.22,ph:o=0,size:a=1}={}){const l=new Ht,c=Tn("#fffaf2"),u=Tn("#8b7a88"),h=new ot(new Pe(.16,8,6),c);h.scale.set(.7,.6,2),l.add(h);const d=new ot(new ji(.035,.14,6),Tn("#f0a45c"));d.rotation.x=-Math.PI/2,d.position.z=-.38,l.add(d);const f=[-1,1].map(g=>{const v=new Ht,p=new Ht;v.add(p),p.scale.x=g,p.add(new ot(Jr([[0,0,-.16],[0,0,.14],[.62,0,-.1],[0,0,.14],[.62,0,.06],[.62,0,-.1]]),c));const m=new Ht;return m.position.x=.62,p.add(m),m.add(new ot(Jr([[0,0,-.1],[0,0,.06],[.55,0,.1]]),u)),l.add(v),{piv:v,outer:m,s:g}});return l.scale.setScalar(a),l.userData.update=g=>{const v=g*r+o,p=i+Math.sin(v)*n,m=e+Math.cos(v)*s,S=Math.cos(v)*n,M=-Math.sin(v)*s;l.position.set(p,t+Math.sin(g*.5+o)*.5,m),l.rotation.set(0,Math.atan2(-S,-M),0),l.rotateZ(-.25);const _=Math.sin(g*.33+o*2)>.55?.25:1,R=Math.sin(g*5.2+o*3)*.55*_+.12;for(const T of f)T.piv.rotation.z=R*T.s,T.outer.rotation.z=R*.7-.15},l}function md(i="#ea7458",t=.6,e=0){const n=new Ht,s=new Ht;n.add(s);const r=Qt(i,{grain:26,grainAmt:.22,rim:.4,tint:"#b0527a"}),o=new ot(new Pe(.1,16,10),r);o.scale.set(1.25,.55,.9),o.position.y=.075,o.castShadow=!0,rn(o,"#9a4a48",.006,20),s.add(o);const a=[-1,1].map(_=>{const R=new Ht;R.position.set(_*.045,.11,-.06);const T=new ot(new Se(.008,.008,.06,6),r);T.position.y=.03,R.add(T);const b=new ot(new Pe(.02,8,6),new Ue({color:"#3a2a34"}));b.position.y=.065,R.add(b);const A=new ot(new Pe(.007,6,4),new Ue({color:"#ffffff"}));return A.position.set(.006,.073,-.014),R.add(A),s.add(R),R}),l=[-1,1].map(_=>{const R=new Ht;R.position.set(_*.11,.07,-.05);const T=new ot(new Ci(.014,.06,3,6),r);T.rotation.z=_*-1.1,T.position.set(_*.03,.015,0),R.add(T);const b=new ot(new Pe(.036,10,8),r);return b.scale.set(1.25,.8,.7),b.position.set(_*.075,.04,-.01),b.castShadow=!0,rn(b,"#9a4a48",.005,20),R.add(b),s.add(R),{p:R,s:_}}),c=[];for(const _ of[-1,1])for(let R=0;R<3;R++){const T=new Ht;T.position.set(_*.1,.06,-.02+R*.04);const b=new ot(new Ci(.008,.09,3,5),r);b.rotation.z=_*.95,b.position.set(_*.045,-.025,0),T.add(b),s.add(T),c.push({p:T,s:_,i:R})}let u=0,h=0,d=0,f=0,g=1+e,v=0,p=0,m=Math.random,S=0;const M=()=>{const _=m()*Math.PI*2,R=t*Math.sqrt(m());d=Math.cos(_)*R,f=Math.sin(_)*R*.7};return n.userData.poke=()=>{v=1,S=.35,g=Math.max(g,.6)},n.userData.worldPos=_=>(_.set(u,.08,h),s.parent.localToWorld(_)),n.userData.update=(_,R)=>{const T=Math.min(R,.1);if(S=Math.max(0,S-T),g>0)g-=T,g<=0&&M();else{const y=d-u,x=f-h,C=Math.hypot(y,x);if(C<.02)g=.8+2.6*m(),m()<.5&&(v=1);else{const N=.32*T;u+=y/C*Math.min(N,C),h+=x/C*Math.min(N,C);let D=Math.atan2(x,-y)*0+Math.atan2(-x,y);Math.abs(Math.atan2(Math.sin(D-p),Math.cos(D-p)))>Math.PI/2&&(D+=Math.PI),p+=Math.atan2(Math.sin(D-p),Math.cos(D-p))*Math.min(1,T*5)}}const b=g<=0?1:0;s.position.set(u,b*Math.abs(Math.sin(_*14))*.006+Math.sin(Math.PI*Math.min(1,S/.35))*.05,h),s.rotation.set(0,p,b*Math.sin(_*14)*.05);for(const y of c)y.p.rotation.z=b*Math.sin(_*16+y.i*2.1+(y.s>0?0:1.5))*.35;v=Math.max(0,v-T*.45);const A=Math.sin(Math.PI*Math.min(1,v*1.4))*.9;for(const y of l)y.p.rotation.z=y.s*(A*.9+Math.sin(_*2+y.s)*.06),y.p.position.y=.07+A*.03;for(const y of a)y.rotation.x=Math.sin(_*1.7+e)*.12+S*1.2},n}function v1(i=46){const t=document.createElement("canvas");t.width=t.height=32;const e=t.getContext("2d"),n=e.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,240,200,0.5)"),n.addColorStop(1,"rgba(255,230,180,0)"),e.fillStyle=n,e.fillRect(0,0,32,32);const s=new Float32Array(i*3),r=[];for(let l=0;l<i;l++)r.push([Math.random()*7-3.5,.25+Math.random()*2.3,-3.2+Math.random()*5.6,Math.random()*6.28,.4+Math.random()]);const o=new ke;o.setAttribute("position",new nn(s,3));const a=new Kl(o,new Jl({map:new Qn(t),size:.07,transparent:!0,opacity:.6,depthWrite:!1,blending:Zn,color:"#ffe6b0",sizeAttenuation:!0}));return a.frustumCulled=!1,a.userData.update=l=>{for(let c=0;c<i;c++){const u=r[c];s[c*3]=u[0]+Math.sin(l*.21*u[4]+u[3])*.5+l*.05*u[4]%1*.6,s[c*3+1]=u[1]+Math.sin(l*.33*u[4]+u[3]*2)*.22,s[c*3+2]=u[2]+Math.cos(l*.17*u[4]+u[3])*.4}o.attributes.position.needsUpdate=!0,a.material.opacity=.5+.12*Math.sin(l*.8)},a}const sa={low:{label:"낮음",pixelRatio:1,shadow:1024,fps:30,map:512,msaa:0,finish:!1},mid:{label:"보통",pixelRatio:1.5,shadow:1024,fps:30,map:2048,msaa:0,finish:!0},high:{label:"높음",pixelRatio:2,shadow:2048,fps:60,map:2048,msaa:4,finish:!0}};function _1(){const i=new URLSearchParams(location.search).get("quality");if(sa[i])return i;try{const e=sessionStorage.getItem("s5q");if(sa[e])return e}catch{}return(matchMedia==null?void 0:matchMedia("(pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")?"mid":"high"}const x1=`
uniform sampler2D tScene; uniform vec2 uRes, uSun; uniform float uDpr, uPaper, uDof, uFocus, uDusk, uHor, uSkyK, uNight, uSink, uTime, uSunR; uniform vec3 uLamp0, uLamp1, uLamp2; uniform vec2 uSunD;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
${Zr}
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
    float keep = clamp(p0 * 1.1 + p1 * 0.5 + p2 * 1.1 + exp(-pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z * 2.4, 1e-3), 2.0)) * 0.85, 0.0, 1.0);
    o.rgb *= 1.0 - uNight * 0.6 * (1.0 - keep);
    o.rgb = mix(o.rgb, o.rgb * vec3(0.82, 0.86, 1.08), uNight * (1.0 - keep) * 0.6);
    float skyN = step(uHor + 0.006, uv.y);
    vec2 cellP = px / 22.0, cell = floor(cellP), f = fract(cellP);
    float hs = h21(cell), on = step(0.66, h21(cell + 9.1));
    vec2 sp = vec2(h21(cell + 1.3), h21(cell + 7.7)) * 0.8 + 0.1;
    float d = length(f - sp) * 22.0, sz = 0.7 + 1.5 * h21(cell + 3.3);
    float appear = smoothstep(hs, hs + 0.15, uNight * 1.15);
    float tw = 0.6 + 0.4 * sin(uTime * (1.2 + 2.5 * hs) + hs * 50.0);
    float star = on * appear * tw * (1.0 - smoothstep(0.0, sz, d)) * smoothstep(uHor + 0.01, uHor + 0.12, uv.y);
    o.rgb += vec3(1.0, 0.96, 0.86) * star * skyN;
    vec2 mc = vec2(0.2, min(uHor + 0.3, 0.86)); float md = length((uv - mc) * asp);
    float moon = (1.0 - smoothstep(0.028, 0.031, md)) * smoothstep(0.02, 0.026, length((uv - mc - vec2(0.012, 0.006)) * asp));   // 초승달
    o.rgb += (vec3(1.0, 0.95, 0.8) * moon * 0.9 + vec3(0.5, 0.55, 0.8) * exp(-md * 14.0) * 0.12) * uNight * skyN;
  }
  float v = length((uv - 0.5) * vec2(1.0, 0.9));
  o.rgb *= mix(vec3(1.0), vec3(0.74, 0.69, 0.82), smoothstep(0.42, 0.95, v));
  gl_FragColor = vec4(o.rgb, 1.0);
}`,ki=new I(0,0,-.8);function y1(i,t=null){var Nu,Uu;const e=_1(),n=sa[e],s=new Ex({canvas:i,antialias:!1,powerPreference:"default"});s.setPixelRatio(Math.min(devicePixelRatio||1,n.pixelRatio)),s.shadowMap.enabled=!0,s.shadowMap.type=Id,s.outputColorSpace=Ne,s.info.autoReset=!1;const r=s.getContext(),o=s.capabilities.isWebGL2&&(s.extensions.has("EXT_color_buffer_half_float")||s.extensions.has("EXT_color_buffer_float")),a=new Br,l=new Mn(40,1,.05,2e3);l.rotation.order="YXZ";const c=new Mn(40,1,.05,2e3),u=Gy(s,{mapW:n.map});a.add(u.sky,u.ground);const h=Oy(Number(new URLSearchParams(location.search).get("seed"))||20261115),d=new _y("#efd2dc","#d9b08e",.9);a.add(d);const f=new ed("#ffd6a8",1.35);f.position.set(1.6,4,-7.8),f.target.position.set(0,0,-.3),a.add(f.target),f.castShadow=!0,f.shadow.mapSize.set(n.shadow*2,n.shadow*2),Object.assign(f.shadow.camera,{left:-10,right:10,top:7,bottom:-7,near:1,far:22}),f.shadow.bias=-8e-4,f.shadow.normalBias=.02,f.shadow.radius=5,a.add(f);const g=new ed("#fff0dc",1.3);g.position.set(-2.4,3.6,3.2),a.add(g);const v=new ot(new We(24,16),new oy({color:"#5e2f4c",opacity:.58}));v.rotation.x=-Math.PI/2,v.position.set(0,.002,1),v.receiveShadow=!0,a.add(v);const p=new I(ki.x+.05,0,ki.z+.1),m=-2.25,S=yc(!0);S.scale.setScalar(1.12),S.position.set(p.x+.08,0,p.z+.08),S.rotation.y=.1,a.add(S);const M=new ot(new We(1.3,1.1),new Ue({map:Fy(),transparent:!0,depthWrite:!1}));M.rotation.x=-Math.PI/2,M.position.set(p.x,.03,p.z+.05),a.add(M);const _=jy();a.add(_.group);let R=null;const T=Ky(_.group,{onCue:(F,V)=>R==null?void 0:R(F,V)});_.group.rotation.order="YXZ",_.group.position.set(p.x,.03,p.z),_.group.rotation.set(0,m,0);const b=h1();_.bones.head.add(b);const A=a1(.265);A.position.set(0,.13,0),A.visible=!1,_.bones.head.add(A);const y=_.extras,x=d1();x.visible=!1,_.bones.spine.add(x);const C={cap:!0,blanket:!1,headset:!1,glasses:!1},N=()=>{b.visible=C.cap,A.visible=C.headset,y.blanket.visible=!1,x.visible=C.blanket,y.glasses.visible=C.glasses};N();let D=2.2;const G={group:_.group,head:_.bones.head,front:-1,update(F,V){T.update(V),D-=V,D<-.13&&(D=2.4+Math.random()*3.4+(Math.random()<.2?-2.1:0));const q=T.state.eyes>.5||D<0,vt=T.state.eyes<=.5||T.state.sleepy;for(const Z of y.lids)Z.visible=q,Z.rotation.z=vt?Math.PI:0,Z.position.y=vt?.178:.162;for(const Z of y.eyes)Z.visible=!q;y.mug.visible=!!T.state.show.mug,y.wine.visible=!!T.state.show.wine;{const Z=T.state.blush||0;for(const ut of y.blushes)ut.material.opacity=.45+.5*Z,ut.material.color.setRGB(.95,.63-.3*Z,.63-.3*Z),ut.scale.set(1+.45*Z,.7+.35*Z,1)}y.leaf.visible=!!T.state.show.leaf,y.skewer.visible=!!T.state.show.skewer}},J=[G],Y=0;function j(F){return C[F]=!C[F],N(),C[F]}const k=F=>T.play(F),rt=[],ht=[],dt=(F,V,q,vt,Z,ut=1,Yt=null)=>(Yt!==null&&(F.rotation.y=Yt),a.add(F),rt.push({o:F,dxL:V,syL:q,dxP:vt,syP:Z,sP:ut,s0:F.scale.x,y0:F.position.y}),F.userData.update&&ht.push(F),F),Pt=cd();Pt.scale.setScalar(.86),a.add(Pt);const Vt=[];Pt.traverse(F=>{F.userData.tip&&Vt.push(F)});const K=Qy();K.position.set(p.x+.5,.03,p.z+.22),K.scale.setScalar(1.25),a.add(K),ht.push(K);const st=i1();st.position.set(p.x+.38,.02,p.z+.95),st.scale.setScalar(.95),a.add(st),ht.push(st);let bt=0,$=0;const ct=new Br,mt=(()=>{const F=document.createElement("canvas");F.width=F.height=64;const V=F.getContext("2d"),q=V.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,"rgba(255,240,200,1)"),q.addColorStop(.2,"rgba(255,200,120,.75)"),q.addColorStop(.5,"rgba(255,170,90,.22)"),q.addColorStop(1,"rgba(255,150,80,0)"),V.fillStyle=q,V.fillRect(0,0,64,64);const vt=new Qn(F);return vt.colorSpace=Ne,vt})(),xt=F=>{const V=new uc(new Xo({map:mt,transparent:!0,depthWrite:!1,depthTest:!1,blending:Zn,opacity:0}));return V.scale.setScalar(F),ct.add(V),V},Gt=Vt.map(()=>xt(.3)),nt=xt(.75),pt=xt(1.6),L=(F,V,q)=>{const vt=new ke;vt.setAttribute("position",new nn(new Float32Array(F*3),3)),vt.setAttribute("aA",new nn(new Float32Array(F),1));const Z=new Rn({uniforms:{map:{value:mt},uC:{value:new Jt(q)},uS:{value:V},uH:{value:400}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Zn,vertexShader:"attribute float aA; varying float vA; uniform float uS, uH; void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aA > 0.003 ? uS * projectionMatrix[1][1] * uH / -mv.z : 0.0; }",fragmentShader:`uniform sampler2D map; uniform vec3 uC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(t.rgb * uC, t.a * vA); 
#include <colorspace_fragment>
}`}),ut=new Kl(vt,Z);return ut.frustumCulled=!1,ct.add(ut),ut},Bt=L(22,.12,"#e4ff9c"),ft=L(46,.32,"#6fe6ff"),Nt=Array.from({length:22},()=>({x:-3+Math.random()*6,y:.25+Math.random()*1.1,z:p.z-.8+Math.random()*2.6,ph:Math.random()*20,sp:.3+Math.random()*.5})),yt=Array.from({length:46},(F,V)=>({i:V,ph:Math.random()*10,base:new I}));function Wt(){if(!U)return;const F=we/U.scale/2;yt.forEach((V,q)=>{const vt=cn.focusX-F*1.1+q/(yt.length-1)*F*2.2,Z=748+26*Math.sin(q*1.7)*Math.random();V.base.copy(Kt(vt,Z)).setY(.03)})}const Lt=new Jt("#ffc874");dt(Zy(),255,812,150,828,.85);const P=dt(Mc(),545,880,168,985,.72,-.3);dt(e1(),-600,776,-250,760,.35),dt(ld("#ef8466"),-470,935,-232,940,.85,.4);const E=[[-345,875,-190,870],[-330,992,-165,1e3],[250,975,160,1003],[395,890,205,885]],W=["#f4a99c","#f6e3cf","#e5c3ea","#f7c9a8"],tt=E.map(([F,V,q,vt],Z)=>dt(Z===2?Sc(W[Z]):Fo(W[Z]),F,V,q,vt,.9,.6+Z*1.7));tt.forEach((F,V)=>{F.scale.setScalar(.9),rt[rt.length-tt.length+V].s0=.9});const lt=[[-560,870],[470,820],[-120,1e3],[600,960],[130,905]].map(([F,V],q)=>dt(n1(.032+q%3*.01,q%2?"#a99486":"#bba59e"),F,V,F*.32,V+q%3*8,1,q));dt(ud(16,.75),-735,1006,-232,1012,.7),dt(ud(12,.6),748,1010,236,1016,.7,1.2);const et=dt(md("#e8694c",4,0),415,820,-150,806,.6),Ut=dt(md("#f2a06a",3.5,2.3),300,860,-60,850,.42);Ut.visible=!1;const Mt=dt(s1(),-260,792,-120,786,1.1,.5);Mt.visible=!1,Mt.userData.y0=0;const Rt=dt(r1(),-110,945,-40,952,1.5,.35),re=(()=>{const F=document.createElement("canvas");F.width=F.height=64;const V=F.getContext("2d");V.translate(32,32);const q=V.createRadialGradient(0,0,0,0,0,30);q.addColorStop(0,"rgba(255,255,255,1)"),q.addColorStop(.25,"rgba(255,246,214,0.55)"),q.addColorStop(1,"rgba(255,230,180,0)"),V.fillStyle=q,V.fillRect(-32,-32,64,64),V.fillStyle="rgba(255,255,255,0.95)";for(const Z of[0,Math.PI/2])V.save(),V.rotate(Z),V.beginPath(),V.moveTo(-30,0),V.quadraticCurveTo(0,2.5,30,0),V.quadraticCurveTo(0,-2.5,-30,0),V.fill(),V.restore();const vt=new Qn(F);return vt.colorSpace=Ne,vt})(),gt=tt.map(()=>{const F=new uc(new Xo({map:re,transparent:!0,depthWrite:!1,blending:Zn,opacity:0}));return F.scale.setScalar(.2),a.add(F),F}),It=tt.map(()=>0),Xt=pd(7.5);Xt.position.set(-22,0,-125),a.add(Xt),ht.push(Xt);const jt=pd(9,"#8f7aa6","#ffe9d6");jt.position.set(30,0,-300),a.add(jt),ht.push(jt);const Dt=g1();Dt.position.set(-58,0,-560),Dt.scale.setScalar(1.35),a.add(Dt),ht.push(Dt);for(const F of[Ec({cx:-6,cy:7,cz:-34,rx:15,rz:6,speed:.2,ph:0}),Ec({cx:6,cy:8.5,cz:-44,rx:18,rz:8,speed:-.16,ph:2.2,size:1.1}),Ec({cx:-2,cy:4.2,cz:-17,rx:7,rz:3,speed:.27,ph:4.1,size:.8})])a.add(F),ht.push(F);const he=v1(n.finish?46:24);a.add(he),ht.push(he);const $t=new Ht;$t.visible=!1,a.add($t);const de=(F,V,q,vt=0,Z=1)=>(F.position.x=V,F.position.z=q,F.rotation.y=vt,F.scale.setScalar(Z),$t.add(F),F.userData.update&&ht.push(F),F),B=(F,V="rgba(255,248,236,0.92)",q="#5a4034")=>{const vt=document.createElement("canvas");vt.width=512,vt.height=112;const Z=vt.getContext("2d");Z.font='600 44px "Gaegu", "Nanum Pen Script", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';const ut=Math.min(480,Z.measureText(F).width+56);Z.fillStyle=V,Z.beginPath(),Z.roundRect(256-ut/2,14,ut,84,42),Z.fill(),Z.fillStyle=q,Z.textAlign="center",Z.textBaseline="middle",Z.fillText(F,256,58,440);const Yt=new Qn(vt);return Yt.colorSpace=Ne,Yt},St=[],Q=[{x:p.x,z:p.z,mine:!0}],it=[],At=[["바다의 뚜껑","파도 소리 들으면서 읽으니까 문장이 더 천천히 들어온다"],["작은 것들의 신","오늘은 스무 쪽. 내일 또 올게"],["어린 왕자","길들인다는 건 시간을 쓰는 일"],["달러구트 꿈 백화점","졸리지만 한 장만 더"],["모모","시간은 삶이고 삶은 마음속에 있다"],["긴긴밤","노을이 예뻐서 책을 잠깐 덮었다"]],Et=(F,V,q,vt=.6,Z)=>{const ut=new uc(new Xo({map:B(F,Z),transparent:!0,depthTest:!1,depthWrite:!1}));return ut.scale.set(3.7,.81,1),ut.position.set(V,vt,q),ut.renderOrder=50,ut.userData.text=F,ut.userData.bg=Z,$t.add(ut),St.push(ut),ut},Zt=[],Ie=(F,V,q,vt,Z=2.6)=>{const ut=new Ue({transparent:!0,depthWrite:!1,opacity:.85}),Yt=new ot(new We(Z,Z/3),ut);Yt.rotation.set(-Math.PI/2,0,vt),Yt.position.set(V,.006,q),Yt.renderOrder=2,$t.add(Yt);const ie=()=>{var se;const De=document.createElement("canvas");De.width=768,De.height=256;const ce=De.getContext("2d");ce.globalAlpha=.7,ce.drawImage(ia(F,Xn[0],"#fff0d8"),2,3),ce.globalAlpha=1,ce.drawImage(ia(F,Xn[0],"#8a5644"),0,0),(se=ut.map)==null||se.dispose(),ut.map=new Qn(De),ut.map.colorSpace=Ne,ut.needsUpdate=!0};ie(),Zt.push(ie)},Je=new Ue({color:"#7a4a3c",transparent:!0,opacity:.3,depthWrite:!1}),be=new gn(.07,10),hn=(F,V,q,vt)=>{const Z=Math.round(Math.hypot(q-F,vt-V)/.32),ut=Math.atan2(q-F,vt-V);for(let Yt=0;Yt<=Z;Yt++){const ie=Yt/Z,De=Yt%2?1:-1,ce=new ot(be,Je);ce.rotation.set(-Math.PI/2,0,ut),ce.scale.set(.7,1.25,1),ce.position.set(F+(q-F)*ie+Math.cos(ut)*.09*De+Math.sin(ie*9)*.05,.005,V+(vt-V)*ie-Math.sin(ut)*.09*De),ce.renderOrder=2,$t.add(ce)}};[[-5.4,1.2,"#6fa8c9",.3,"소미 · 읽는 중"],[4.9,.4,"#f2c14e",-.4,"바다곰 · 읽는 중"],[-2.9,4,"#b98ad0",.8,null],[3.2,3.6,"#7cc4a0",-.2,"달빛 · 쉬는 중"],[8.2,2.6,"#ee8f78",.5,null],[-8.4,3.4,"#f0a8b8",-.6,null]].forEach(([F,V,q,vt,Z],ut)=>{const Yt=de(cd(q,"#fbeeda"),F,V,vt,.86);Yt.rotation.z=.08*(ut%2?1:-1),de(yc(),F+.9,V+.6,vt+.4,.9);const ie=de(ut%2?Sc():Fo(W[ut%6]),F-.5,V+1,ut,1);it.push({o:ie,who:Z?Z.split(" ")[0]:"누군가",title:At[ut][0],text:At[ut][1]}),Q.push({x:F+.3,z:V+.4}),ut%3===0&&de(t1(),F+1.7,V-.3,0,.9),Z&&Et(Z,F,V-1.5,.6)}),de(Mc(),-6.6,4.4,.5,.9),de(Mc(),6.3,4.6,-.8,.75),de(yc(),5.6,-.4+2.6,-.3,.9),de(Fo("#f7c9b6"),6.5,2.9,1,.9),de(Sc(),5,3,2,.8),Q.push({x:5.7,z:2.6}),Et("10분 전에 집에 갔어요",5.8,1.35,.6,"rgba(255,236,214,0.94)"),hn(6.2,2.9,10.5,5.6),hn(-5,1.9,-3.4,-.9),hn(3,3.2,1.6,5.8),hn(-8,4,-10.5,2),Ie("오늘도 수고했어",-3.3,1.9,.12),Ie("소미 다녀감",2.6,1.5,-.1,2),Ie("또 올게 바다야",-6.6,2.5,.2,2.4),Ie("한 장만 더",7.2,1,-.15,2),[[-1.8,2.6],[1.4,4.3],[-4.2,3.1],[6.9,3.9],[-7.3,1.5],[9.2,4.4],[.6,5.4],[-9.4,4.9]].forEach(([F,V],q)=>de(q%3?Fo(W[q%6]):ld(q%2?"#f6b56a":"#e88aa0"),F,V,q*1.3,.85));const vn=new ot(new ga(1.25,1.36,48),new Ue({color:"#fff3c8",transparent:!0,opacity:.8,depthWrite:!1,blending:Zn}));vn.rotation.x=-Math.PI/2,vn.position.set(ki.x,.012,ki.z+.1),$t.add(vn),Et("내 자리",ki.x,ki.z-1.7,.6,"rgba(255,255,255,0.96)"),(Uu=(Nu=document.fonts)==null?void 0:Nu.ready)==null||Uu.then(()=>setTimeout(()=>{Zt.forEach(F=>F()),St.forEach(F=>{F.material.map.dispose(),F.material.map=B(F.userData.text,F.userData.bg)})},300));let Ke="seat",Ji=null;const Pn={k:0,b:0},gi={x:p.x,z:p.z,mine:!0};function vr(F,V=null){Ke=F,F==="focus"&&Object.assign(gi,V||Q[0]),F!=="bird"&&(O.tx=0,O.ty=0),F!=="focus"&&(_e.on=!1),Ji==null||Ji(F,gi)}const Ze={pos:new I,pitch:0,fov:40,init:!1},qe={pos:new I,pitch:0,fov:40},_e={on:!1,onShell:null,onOther:null,noted:new Set,hover:-1},vi=new ui(1,1,{type:o?lr:ei,samples:n.msaa});o||(vi.texture.colorSpace=Ne);const Ve={tScene:{value:vi.texture},uRes:{value:new at},uDpr:{value:1},uPaper:{value:n.finish?1:0},uSun:{value:new at(.7,.75)},uDof:{value:1},uFocus:{value:.35},uDusk:{value:0},uHor:{value:.6},uSkyK:{value:1},uNight:{value:0},uSink:{value:0},uTime:{value:0},uSunR:{value:.04},uLamp0:{value:new I},uLamp1:{value:new I},uSunD:{value:new at(.65,.7)},uLamp2:{value:new I}},_r=new Br,Qr=new ot(new We(2,2),new Rn({uniforms:Ve,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:x1}));Qr.frustumCulled=!1,_r.add(Qr);const Ea=new ha;let we=1,w=1,U=null,z=0;const X={pos:new I,pitch:0,fov:40,f:1,d:5},O={on:!1,x:0,y:0,tx:0,ty:0,k:0},_t=new zi(new I(0,1,0),0),Tt=new id,kt=new at,Ot=new I,qt=new I;function Kt(F,V){const q=U.tx+F*U.scale,vt=U.ty+V*U.scale;return kt.set(q/we*2-1,-(vt/w)*2+1),Tt.setFromCamera(kt,c),Tt.ray.intersectPlane(_t,Ot)?Ot.clone():new I}function Ct(F){return qt.copy(F).project(l),[(qt.x+1)/2*we,(1-qt.y)/2*w]}function ve(F){return qt.copy(F).project(c),[((qt.x+1)/2*we-U.tx)/U.scale,((1-qt.y)/2*w-U.ty)/U.scale]}function Te(){we=i.clientWidth||innerWidth,w=i.clientHeight||innerHeight,s.setSize(we,w,!1);const F=s.getPixelRatio();vi.setSize(Math.round(we*F),Math.round(w*F)),Ve.uRes.value.set(Math.round(we*F),Math.round(w*F)),Ve.uDpr.value=F,U=u.layout(we,w,F);const V=U.scale,q=w/2,vt=U.portrait?178:205,Z=.3,ut=U.horizonFrac*w;Ve.uHor.value=1-U.horizonFrac;const Yt=Math.min(805,U.stageBottom-.2*(U.stageBottom-U.stageTop)),ie=U.ty+Yt*V,De=q-ut,ce=(ie-q)/De,se=(-(ce+1)+Math.sqrt((ce+1)**2+4*ce*Z*Z))/(2*ce*Z),an=De/se,fe=an/(vt*V),Dn=Z*fe;X.pitch=Math.atan(se),X.f=an,X.d=fe,X.fov=Qe.radToDeg(2*Math.atan(w/2/an)),X.pos.set(0,Dn,fe+ki.z-.36),c.fov=X.fov,c.aspect=we/w,c.position.copy(X.pos),c.rotation.order="YXZ",c.rotation.set(-X.pitch,0,0),c.updateProjectionMatrix(),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),u.setRef(new le().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),U.feetStage=Yt,U.camY=Dn,U.camDist=fe;const Ss=we/V/2,Mr=U.stageBottom,Da=cn.focusX,bs=Qe.clamp((Ss-237)/360,0,1),Fe=Qe.lerp;for(const qn of rt){const Fu=Kt(Da+Fe(qn.dxP,qn.dxL,bs),Math.min(Fe(qn.syP,qn.syL,bs),Mr+4));qn.o.position.set(Fu.x,qn.y0,Fu.z),qn.o.scale.setScalar(qn.s0*Fe(qn.sP,1,bs)),qn.o.userData.s0=qn.o.scale.x}Pt.position.set(Fe(-.5,-.92,bs),0,ki.z-.42);const Bn=[U.tx+1e3*V,U.ty+232*V];Ve.uSun.value.set(Bn[0]/we,1-Bn[1]/w),Ve.uSunR.value=30*V/w,Ve.uSunD.value.set((U.tx+1e3*V)/we,1-(U.ty+338*V)/w),on(!0),Wt==null||Wt()}let Ee=0;function on(F){const V=O.k,q=O.x*V,vt=O.y*V,Z=(1-V)*(U.portrait?.035:.07),ut=q*.95+Math.sin(z*.21)*Z,Yt=(vt<0?-vt*1:-vt*.45)+.25*V+(Math.sin(z*.13+1)*.5+.5)*Z,ie=Math.atan2(ut,X.d)*.18,De=1+.08*V,ce=we/w>1?1:0,se=Qe.radToDeg(2*Math.atan(Math.tan(Qe.degToRad(X.fov)/2)/De));if(Ke==="bird"?(qe.pos.set(O.x*(ce?4.5:6.5),ce?13.5:15,3.4+O.y*3.2),qe.pitch=-1.32,qe.fov=ce?52:64):Ke==="focus"?(qe.pos.set(gi.x,ce?4.3:5.6,gi.z+(ce?3.3:3.6)),qe.pitch=-.93,qe.fov=ce?44:54):(qe.pos.set(X.pos.x+ut,X.pos.y-.1*Math.max(0,Yt),X.pos.z-Yt),qe.pitch=-X.pitch,qe.fov=se),!Ze.init||F===!0)Ze.pos.copy(qe.pos),Ze.pitch=qe.pitch,Ze.fov=qe.fov,Ze.init=!0;else{const fe=Math.min(1,Ee*3.2);Ze.pos.lerp(qe.pos,fe),Ze.pitch+=(qe.pitch-Ze.pitch)*fe,Ze.fov+=(qe.fov-Ze.fov)*fe}l.fov=Ze.fov,l.aspect=we/w,l.position.copy(Ze.pos);const an=Qe.clamp((-Ze.pitch-X.pitch)/.5,0,1);l.rotation.set(Ze.pitch,ie*(1-an),0),l.updateProjectionMatrix(),l.updateMatrixWorld(),Pn.k=an,Pn.b=Qe.clamp((-Ze.pitch-1)/.3,0,1),u.setSky(-(X.f*Math.tan(ie))/U.scale,De)}addEventListener("resize",Te),Te();let oe=null,zt=null;const On=new id,xe=new at;i.addEventListener("pointerup",F=>{if(!zt||Math.hypot(F.clientX-zt.x,F.clientY-zt.y)>8)return;const V=i.getBoundingClientRect();xe.set((F.clientX-V.left)/V.width*2-1,-((F.clientY-V.top)/V.height)*2+1),On.setFromCamera(xe,l);const q=F.clientX-V.left,vt=F.clientY-V.top;if(Ke==="bird"){if(!On.ray.intersectPlane(_t,Ot))return;let Z=null,ut=2.6;for(const Yt of Q){const ie=Math.hypot(Ot.x-Yt.x,Ot.z-Yt.z);ie<ut&&(ut=ie,Z=Yt)}Z&&vr("focus",Z);return}if(Ke==="seat"){const Z=_i(q,vt);Z&&Z.fire();return}if(Ke==="focus"){let Z=null,ut=56;tt.forEach((Yt,ie)=>{const[De,ce]=Ct(Yt.position),se=Math.hypot(De-q,ce-vt);se<ut&&(ut=se,Z=()=>{var an;return(an=_e.onShell)==null?void 0:an.call(_e,ie)})}),it.forEach(Yt=>{const[ie,De]=Ct(Yt.o.position),ce=Math.hypot(ie-q,De-vt);ce<ut&&(ut=ce,Z=()=>{var se;return(se=_e.onOther)==null?void 0:se.call(_e,Yt)})}),Z==null||Z()}});function In(){const F=(q,vt)=>Math.max(vt,Math.min(innerWidth,innerHeight)*q),V=[];tt.forEach((q,vt)=>{Ge.copy(q.position).setY(.04);const[Z,ut]=Ct(Ge);V.push({x:Z,y:ut,r:F(.085,44),shell:vt,fire:()=>{var Yt;It[vt]=1,(Yt=_e.onShell)==null||Yt.call(_e,vt)}})});for(const q of[et,Ut]){if(!q.visible)continue;const[vt,Z]=Ct(q.userData.worldPos(Ge));V.push({x:vt,y:Z,r:F(.08,44),fire:()=>{var ut;q.userData.poke(),(ut=_e.onCrab)==null||ut.call(_e,vt,Z,q===Ut)}})}if(Rt.visible){Ge.copy(Rt.position).setY(.03);const[q,vt]=Ct(Ge);V.push({x:q,y:vt,r:F(.09,48),fire:()=>{var Z;return(Z=_e.onNotebook)==null?void 0:Z.call(_e)}})}if(Mt.visible){Ge.copy(Mt.position).setY(.06);const[q,vt]=Ct(Ge);V.push({x:q,y:vt,r:F(.09,48),fire:()=>{var Z;return(Z=_e.onBottle)==null?void 0:Z.call(_e)}})}if(_e.onCastle){Ge.copy(P.position).setY(.15);const[q,vt]=Ct(Ge);V.push({x:q,y:vt,r:F(.1,52),fire:()=>{var Z;return(Z=_e.onCastle)==null?void 0:Z.call(_e)}})}return V}function _i(F,V){let q=null,vt=1;for(const Z of In()){const ut=Math.hypot(Z.x-F,Z.y-V)/Z.r;ut<vt&&(vt=ut,q=Z)}return q}i.addEventListener("pointermove",F=>{if(F.pointerType!=="mouse"||Ke!=="seat"){_e.hover=-1;return}const V=i.getBoundingClientRect(),q=_i(F.clientX-V.left,F.clientY-V.top);_e.hover=q&&q.shell!=null?q.shell:-1,i.style.cursor=q?"pointer":""}),i.addEventListener("pointerdown",F=>{var V;zt={x:F.clientX,y:F.clientY},Ke==="bird"&&(oe={x:F.clientX,y:F.clientY,tx:O.tx,ty:O.ty},(V=i.setPointerCapture)==null||V.call(i,F.pointerId))}),i.addEventListener("pointermove",F=>{if(!oe)return;const V=Math.min(we,w)*.9;O.tx=Qe.clamp(oe.tx-(F.clientX-oe.x)/V*2,-1,1),O.ty=Qe.clamp(oe.ty+(F.clientY-oe.y)/V*2,-1,1)});const dn=()=>{oe=null};i.addEventListener("pointerup",dn),i.addEventListener("pointercancel",dn);function Ki(F){O.on=F,F||(O.tx=0,O.ty=0)}let ae=null;const Ln=1.6;function Zi(){const F=we/U.scale/2,V=Qe.clamp((F-237)/360,0,1),q=Qe.lerp(300,400,V);return{cx:cn.focusX+Qe.lerp(-5,-40,V),cy:Qe.lerp(950,946,V),w:q,h:q/3*Ln}}const _n=(F,V)=>m1(F,V,768,256*Ln|0);function ni(F,{instant:V=!1,delay:q=.7}={}){ae&&ae.drawn>0&&(ae.erasing={mask:_n(ae.spec,1),box:ae.box,left:4});const vt=Zi(),Z=ae==null?void 0:ae.erasing;return ae={spec:F,box:vt,p:V?1:0,wait:V?z<1?1-z:0:q,dur:F.strokes?2:1.7,drawn:0,erasing:Z,instant:V},ae}function ii(F){const V=ae;if(!(!V||!Aa)){if(V.erasing&&V.erasing.left>0){const q=V.erasing;u.stamp(q.mask,q.box.cx,q.box.cy,q.box.w,q.box.h,.3,!0),q.left--;return}if(V.wait>0){V.wait-=F;return}V.drawn>=1||(V.p=V.instant?1:Math.min(1,V.p+F/V.dur),(V.p-V.drawn>.035||V.p>=1)&&(u.stamp(_n(V.spec,V.p),V.box.cx,V.box.cy,V.box.w,V.box.h,1),V.drawn=V.p))}}const xs=new ui(256,256);xs.texture.colorSpace=Ne;const Ta=new Mn(24,1,.1,30),bu=new Uint8Array(256*256*4),ip=new Jt("#cfe7ea"),Qi=new I;function sp(F){const V=J[Y],q=V.group.rotation.y,vt=V.front,Z=Math.sin(q)*vt,ut=Math.cos(q)*vt,Yt=V===G;V.head.getWorldPosition(Qi),Ta.position.set(Qi.x+Z*2.6+ut*.2,Qi.y+(Yt?.22:.02),Qi.z+ut*2.6-Z*.2),Ta.lookAt(Qi.x,Qi.y+(Yt?.16:-.06),Qi.z);const ie=a.children.map(se=>se.visible);a.children.forEach(se=>{!se.isLight&&se!==J[Y].group&&(se.visible=!1)});const De=a.background;a.background=ip,s.setRenderTarget(xs),s.render(a,Ta),s.setRenderTarget(null),a.background=De,a.children.forEach((se,an)=>{se.visible=ie[an]}),s.readRenderTargetPixels(xs,0,0,256,256,bu);const ce=F.createImageData(256,256);for(let se=0;se<256;se++)ce.data.set(bu.subarray((255-se)*1024,(256-se)*1024),se*1024);F.putImageData(ce,0,0)}function rp(F="파도서재"){const V=document.createElement("canvas");V.width=512,V.height=128;const q=V.getContext("2d");q.clearRect(0,0,512,128),q.font='700 84px "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',q.textAlign="center",q.textBaseline="middle",q.lineJoin="round",q.lineWidth=9,q.strokeStyle="rgba(0,0,0,0.55)",q.strokeText(F,256,68),q.fillStyle="#000",q.fillText(F,256,68);const vt=we/U.scale/2,Z=vt<420,ut=Z?vt*.55:360,Yt=Z?cn.focusX-vt+ut/2+14:cn.focusX-330,ie=735;return u.stamp(V,Yt,ie,ut,ut/4,1),{cx:Yt,cy:ie,w:ut,h:ut/4}}let Aa=!1,wu=14,Eu=0,ys=1,Tu=1;const Ge=new I;function op(){const F=document.createElement("canvas");F.width=512,F.height=256;const V=F.getContext("2d");V.fillStyle="rgba(0,0,0,0.85)";for(let Yt=0;Yt<15;Yt++){const ie=Yt/14,De=480-ie*400-Math.sin(ie*3)*30,ce=236-ie*190+Math.sin(ie*5)*6,se=Yt%2?1:-1;V.save(),V.translate(De+se*5,ce+se*6),V.rotate(-.6-ie*.3+se*.25),V.beginPath(),V.ellipse(0,0,9,5,0,0,6.3),V.fill(),V.restore()}const q=we/U.scale/2,vt=Qe.clamp((q-237)/360,0,1);u.stamp(F,cn.focusX+Qe.lerp(120,390,vt),915,Qe.lerp(260,520,vt),Qe.lerp(180,230,vt),.8);const Z=document.createElement("canvas");Z.width=Z.height=128;const ut=Z.getContext("2d");ut.strokeStyle="rgba(0,0,0,0.95)",ut.lineWidth=9,ut.lineCap="round",ut.lineJoin="round",ut.beginPath(),ut.moveTo(64,108),ut.bezierCurveTo(8,66,20,18,64,44),ut.bezierCurveTo(108,18,120,66,64,108),ut.stroke(),u.stamp(Z,cn.focusX+Qe.lerp(-120,-250,vt),792,84,52,1)}const si=Number(new URLSearchParams(location.search).get("timescale"))||1,Au=Number(new URLSearchParams(location.search).get("dusk")),Cu=Number(new URLSearchParams(location.search).get("night")),Le={start:performance.now(),minutes:10,forced:Number.isFinite(Au)&&new URLSearchParams(location.search).has("dusk")?Au:null,v:0,night:0,sink:0,nightForced:Number.isFinite(Cu)&&new URLSearchParams(location.search).has("night")?Cu:null};let ts=null,Ca=-1,xr=0;const Li={sun:new Jt("#ffd6a8"),sunD:new Jt("#ff9a5c"),fill:new Jt("#fff0dc"),fillD:new Jt("#e9b2b8"),sky:new Jt("#efd2dc"),skyD:new Jt("#d9a0b8"),night:new Jt("#8fa2d8")},Ms=new I;function ap(){var ce,se,an;const F=(performance.now()-Le.start)/6e4,V=fe=>(fe=Math.min(1,Math.max(0,fe)),fe*fe*(3-2*fe));if(Le.to!==void 0){const fe=(ce=Le.nightForced)!=null?ce:Le.night,Dn=Ee/7,Ss=fe+Math.max(-Dn,Math.min(Dn,Le.to-fe));Le.nightForced=Ss,Ss===Le.to&&(Le.to=void 0)}let q=(se=Le.nightForced)!=null?se:V((F-11)/8),vt=Le.nightForced!==null?Math.min(1,Le.nightForced*3):V((F-10)/4);const Z=q>0?1:(an=Le.forced)!=null?an:Math.min(1,F/Le.minutes),ut=Z*Z*(3-2*Z);Le.v=ut,Le.night=q,Le.sink=vt,Ve.uDusk.value=ut*(1-q*.6),Ve.uNight.value=q,Ve.uSink.value=vt,Ve.uTime.value=z;const Yt=q;for(let fe=0;fe<Vt.length;fe++)Vt[fe].material.emissive.copy(Lt).multiplyScalar(Yt*.9),Vt[fe].getWorldPosition(Ge),Gt[fe].position.copy(Ge),Gt[fe].material.opacity=Yt*(.75+.25*Math.sin(z*2.3+fe));K.userData.setOn(V((q-.15)/.3)),K.userData.glowAt.getWorldPosition(Ge),nt.position.copy(Ge),nt.material.opacity=V((q-.15)/.3)*(.85+.15*Math.sin(z*7.3));{const[fe,Dn]=Ct(Ge);Ve.uLamp0.value.set(fe/we,1-Dn/w,.32*Math.min(1,w/we*1.6,we/w*1.15))}{Ge.set(Pt.position.x,1.3,Pt.position.z);const[fe,Dn]=Ct(Ge);Ve.uLamp1.value.set(fe/we,1-Dn/w,.42*Math.min(1,w/we*1.6,we/w*1.15))}st.visible=q>.25,q<.25&&(bt=0),$+=(bt-$)*Math.min(1,Ee*1.5),st.userData.setOn($),st.userData.glowAt.getWorldPosition(Ge),pt.position.copy(Ge),pt.material.opacity=$*(.55+.15*Math.sin(z*9.1)*Math.sin(z*3.7));{const[fe,Dn]=Ct(Ge);Ve.uLamp2.value.set(fe/we,1-Dn/w,.5*Math.min(1,w/we*1.6,we/w*1.15)*$)}{const fe=Bt.geometry.attributes.position.array,Dn=Bt.geometry.attributes.aA.array,Ss=V((q-.5)/.4);Nt.forEach((Fe,Bn)=>{fe[Bn*3]=Fe.x+Math.sin(z*Fe.sp+Fe.ph)*.5,fe[Bn*3+1]=Fe.y+Math.sin(z*Fe.sp*1.7+Fe.ph*2)*.2,fe[Bn*3+2]=Fe.z+Math.cos(z*Fe.sp*.8+Fe.ph)*.4,Dn[Bn]=Ss*Math.max(0,Math.sin(z*1.3+Fe.ph*3))**2});const Mr=ft.geometry.attributes.position.array,Da=ft.geometry.attributes.aA.array,bs=V((q-.4)/.4)*(.25+.75*(yr.wash||0));yt.forEach((Fe,Bn)=>{Mr[Bn*3]=Fe.base.x,Mr[Bn*3+1]=Fe.base.y,Mr[Bn*3+2]=Fe.base.z,Da[Bn]=bs*(.5+.5*Math.sin(z*3+Fe.ph))});for(const Fe of[Bt,ft])Fe.geometry.attributes.position.needsUpdate=!0,Fe.geometry.attributes.aA.needsUpdate=!0,Fe.material.uniforms.uH.value=s.domElement.height*.5}xr+=((q>.4?1:0)-xr)*Math.min(1,Ee*2.5),y.shawl.visible=xr>.02,y.shawl.scale.setScalar(.85+.15*xr),y.shawl.position.y=(1-xr)*.12;const ie=q>.4?2:q>.02?1:0;if(ie!==Ca){const fe=Ca;Ca=ie,fe>=0?ts==null||ts(ie,q):ts==null||ts(ie,q,!0)}if(to==null||to(q),f.color.copy(Li.sun).lerp(Li.sunD,ut),f.intensity=(1.35-.25*ut)*(1-.85*q),g.color.copy(Li.fill).lerp(Li.fillD,ut).lerp(Li.night,q),g.intensity=(1.3-.45*ut)*(1-.5*q),d.color.copy(Li.sky).lerp(Li.skyD,ut).lerp(Li.night,q),d.intensity=(.9-.2*ut)*(1-.45*q),l.getWorldDirection(Ms),Ms.y=0,Ms.lengthSq()<1e-6){Ve.uHor.value=9;return}Ms.normalize(),Ge.set(l.position.x+Ms.x*1500,0,l.position.z+Ms.z*1500);const[,De]=Ct(Ge);Ve.uHor.value=1-De/w}const cp=F=>{Le.forced=F},lp=F=>{Le.nightForced=F};let to=null;const Ru={paused:!1};let Ra=performance.now(),Pu=0,Pa=null,eo=0,Ia=Ra,Iu=0,Lu=0,La=0,yr=h.at(0);const no={calls:0,triangles:0};function Du(F){if(requestAnimationFrame(Du),F-Pu<1e3/n.fps-2)return;const V=performance.now(),q=Ru.paused?0:Math.min(.1,(F-Ra)/1e3)*si;Ra=F,Pu=F,z+=q,O.x+=(O.tx-O.x)*Math.min(1,q/si*4.5),O.y+=(O.ty-O.y)*Math.min(1,q/si*4.5),O.k+=((O.on?1:0)-O.k)*Math.min(1,q/si*3.5),Ee=q/si,on(),yr=h.at(z),J[Y].update(z,q),z>wu&&Ke==="seat"&&!T.current&&(wu=z+22+Math.random()*20,k(Math.random()<.8?"page":"sea"));for(const Z of ht)Z.userData.update(z,q);if(Pt.userData.top.rotation.z=Math.sin(z*.7)*.012,Pt.userData.top.rotation.x=Math.sin(z*.53+1)*.01,!Aa&&z>.6&&(Aa=!0,op()),$t.visible=Pn.k>.03,$t.visible){for(const Z of St)Z.material.opacity=Pn.b;vn.material.opacity=(.55+.3*Math.sin(z*2.4))*Pn.b,vn.scale.setScalar(1+.04*Math.sin(z*2.4))}const vt=Ke==="focus"?1:0;ys+=((Ke==="focus"&&gi.mine?.28:1)-ys)*Math.min(1,q/si*3),Math.abs(ys-Tu)>.005&&(Tu=ys,Pt.userData.top.traverse(Z=>{Z.material&&!Z.userData.isOutline&&(Z.material.transparent=ys<.99,Z.material.opacity=ys)})),it.forEach((Z,ut)=>{Z.o.position.y=vt*Math.abs(Math.sin(z*3+ut*1.7))*.04}),Ve.uDof.value+=((Ke==="seat"?1:Ke==="focus"?.35:0)-Ve.uDof.value)*Math.min(1,q/si*3);{const[,Z]=Ct(Ge.set(p.x,.55,p.z));Ve.uFocus.value=1-Z/w}if(tt.forEach((Z,ut)=>{var an;const Yt=(an=Z.userData.y0)!=null?an:Z.userData.y0=Z.position.y;It[ut]=Math.max(0,It[ut]-q/si*1.6);const ie=It[ut]>0?Math.sin(Math.PI*(1-It[ut])):0;Z.position.y=Yt+ie*.12,Z.rotation.z=ie*.35;const De=(z*.42+ut*.29)%1,ce=Math.max(0,Math.sin(Math.PI*Math.min(1,De/.22))),se=gt[ut];se.position.set(Z.position.x+.06,Z.position.y+.14*Z.scale.x/.9,Z.position.z),se.material.opacity=Ke==="bird"?0:(De<.22?ce:0)*(_e.noted.has(ut)?1:.85)+(_e.hover===ut?.6:0),se.scale.setScalar(.16+.12*ce+(_e.hover===ut?.08:0)),se.material.rotation=z*.6+ut,Z.scale.setScalar(Z.userData.s0),_e.hover===ut&&Z.scale.multiplyScalar(1.12)}),ii(q/si),ap(),t!=null&&t.ready&&(Eu+=q)>.2&&(Eu=0,t.setWash(yr.wash)),s.info.reset(),u.update(z,q,yr,si),s.setRenderTarget(vi),s.render(a,l),s.setRenderTarget(null),s.render(_r,Ea),Le.night>.01){const Z=s.autoClear;s.autoClear=!1,s.render(ct,l),s.autoClear=Z}no.calls=s.info.render.calls,no.triangles=s.info.render.triangles,r.flush(),La+=performance.now()-V,eo++,Pa===null&&u.ready.done&&(Pa=Math.round(F),setTimeout(up,2500)),F-Ia>=1e3&&(Iu=Math.round(eo*1e3/(F-Ia)),Lu=+(La/eo).toFixed(1),eo=0,La=0,Ia=F)}function up(){var F;try{const V=[];a.traverse(vt=>{vt.visible||(V.push(vt),vt.visible=!0)});const q=s.compileAsync?s.compileAsync(a,l):(s.compile(a,l),null);s.compile(ct,l);for(const vt of V)vt.visible=!1;(F=q==null?void 0:q.catch)==null||F.call(q,()=>{})}catch{}}return requestAnimationFrame(Du),{setView:vr,get view(){return Ke},set onView(F){Ji=F},pick:_e,writeSand:ni,renderMirror:sp,toggleItem:j,worn:C,act:k,motion:T,ctl:Ru,set onCue(F){R=F},get sandWriting(){return ae},setDusk:cp,get dusk(){return Le.v},setNight:lp,get night(){return Le.night},set onNight(F){ts=F},set onNightLevel(F){to=F},setKind:F=>_.setKind(F),get kind(){return _.kind},objects2:{lantern:K,tips:Vt,fire:st,bottle:Mt,castle:P,crab2:Ut},setNightTarget:F=>{Le.to=F,Le.nightForced===null&&(Le.nightForced=Le.night),F===0&&(Le.forced=0)},setFire:F=>(bt=F&&Le.night>.25?1:0,bt===1),get fireOn(){return bt===1},showBottle:F=>{Mt.visible=F},get bottleVisible(){return Mt.visible},showNotebook:F=>{Rt.visible=F},get notebook(){return Rt},otherShells:it,setCastleLevel:(F,V)=>P.userData.setLevel(F,V),addCrabFriend:()=>{Ut.visible=!0},Q:n,qName:e,renderer:s,camera:l,refCam:c,beach:u,look:O,setLook:Ki,stampTest:rp,groundFromStage:Kt,screenOf:Ct,stageOf:ve,objects:{crab:et,shells:tt,pebbles:lt,parasol:Pt,seal:_},motion:T,get layoutInfo(){return U},get wave(){return yr},get simT(){return z},stats:()=>({fps:Iu,workMs:Lu,calls:no.calls,triangles:no.triangles,firstFrameMs:Pa,quality:e,pixelRatio:s.getPixelRatio(),size:[we,w],halfFloat:o,map:u.mapSize,fpsCap:n.fps})}}const M1={waveNear:"wave-near.ogg",waveFar:"wave-far.ogg",windBirds:"wind-birds.ogg",gull:"gull.ogg",page:"page.ogg",step1:"step1.ogg",step2:"step2.ogg",step3:"step3.ogg",step4:"step4.ogg"},S1=(()=>{try{return!!document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')}catch{return!0}})();async function gd(i){if(i.startsWith("data:")){const e=atob(i.slice(i.indexOf(",")+1)),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n.buffer}const t=await fetch(i);if(!t.ok)throw new Error(t.status);return t.arrayBuffer()}function b1(i="./audio/"){const t=window.AudioContext||window.webkitAudioContext;let e=null,n=!1,s=null;const r={},o={bg:.8,sfx:.8};let a=!1,l=1,c=null,u=0;const h=()=>l>.01&&u<.3,d={},f={step:0,page:0,gull:0};let g=0,v=-1;const p=y=>new Promise((x,C)=>{const N=e.decodeAudioData(y,x,C);N&&N.then&&N.then(x,C)});async function m(){return s||(s=Promise.all(Object.entries(M1).map(async([y,x])=>{try{const C=J=>i==="./audio/"?Af("audio/"+J):i+J,N=x.replace(/\.ogg$/,".m4a"),[D,G]=S1?[x,N]:[N,x];try{r[y]=await p(await gd(C(D)))}catch{r[y]=await p(await gd(C(G)))}}catch(C){r[y]=null,console.warn("[audio] 불러오기 실패",x,C)}})),s)}function S(y,{gain:x,pan:C=0,lp:N=0,offset:D=0}){const G=r[y];if(!G)return null;const J=e.createBufferSource();J.buffer=G,J.loop=!0;const Y=e.createGain();Y.gain.value=x;let j=J.connect(Y);if(N){const k=e.createBiquadFilter();k.type="lowpass",k.frequency.value=N,j.connect(k),j=k}if(e.createStereoPanner){const k=e.createStereoPanner();k.pan.value=C,j.connect(k),j=k}return j.connect(d.bg),J.start(0,D%G.duration),Y}const M={},_={step:180,page:400,pick:250,gull:5e3},R=y=>{const x=performance.now();return x-(M[y]||-1e9)<(_[y]||0)?!0:(M[y]=x,!1)};function T(y,{gain:x=1,rate:C=1,pan:N=0,lp:D=0,bus:G="sfx"}={}){const J=r[y];if(!e||!J||!n)return;const Y=e.createBufferSource();Y.buffer=J,Y.playbackRate.value=C;const j=e.createGain();j.gain.value=x;let k=Y.connect(j);if(D){const rt=e.createBiquadFilter();rt.type="lowpass",rt.frequency.value=D,k.connect(rt),k=rt}if(e.createStereoPanner){const rt=e.createStereoPanner();rt.pan.value=N,k.connect(rt),k=rt}k.connect(d[G]),Y.start()}function b(){if(!e)return;const y=e.currentTime;d.master.gain.setTargetAtTime(a?0:1,y,.08),d.bg.gain.setTargetAtTime(o.bg*l*(1-.8*u),y,.6),d.sfx.gain.setTargetAtTime(o.sfx,y,.05)}function A(){clearTimeout(g),g=setTimeout(()=>{n&&!document.hidden&&h()&&(f.gull++,T("gull",{gain:.5,rate:.95+Math.random()*.1,pan:(Math.random()-.5)*1.4,lp:2600})),A()},3e4+Math.random()*4e4)}return{unlock(){return c||(c=this._unlock().finally(()=>{c=null}))},async _unlock(){return t?(e||(e=new t,d.master=e.createGain(),d.master.connect(e.destination),d.bg=e.createGain(),d.sfx=e.createGain(),d.bg.connect(d.master),d.sfx.connect(d.master),b()),e.state!=="running"&&await e.resume(),await m(),n||(n=!0,d.near=S("waveNear",{gain:.9,pan:-.15}),d.far=S("waveFar",{gain:.5,pan:.2,offset:7}),d.wind=S("windBirds",{gain:.45}),A()),!0):!1},setWash(y){d.near&&e&&(d.near.gain.setTargetAtTime(.55+.4*y,e.currentTime,.3),d.far.gain.setTargetAtTime(.5-.12*y,e.currentTime,.3))},step(y=1){if(R("step"))return;let x;do x=1+Math.floor(Math.random()*4);while(x===v);v=x,f.step++,T("step"+x,{gain:(.8+Math.random()*.3)*(.5+.5*y),rate:.92+Math.random()*.16,pan:(Math.random()-.5)*.2,lp:y<.5?2400+y*6e3:0})},pick(){R("pick")||(f.pick=(f.pick||0)+1,T("step3",{gain:.5,rate:1.55,pan:0}))},page(){R("page")||(f.page++,T("page",{gain:1,rate:.96+Math.random()*.08}))},gull(){h()&&(f.gull++,T("gull",{gain:.5,lp:2600}))},setNight(y){Math.abs(y-u)<.02&&y!==0&&y!==1||(u=y,b())},setBgScale(y){l=y,b()},get ctx(){return e},get out(){return d.master},get sfxBus(){return d.sfx},get ready(){return n},setVolume(y,x){o[y]=Math.min(1,Math.max(0,x)),b()},getVolume:y=>o[y],setMuted(y){a=y,b()},get muted(){return a},diag(){var y;return{supported:!!t,state:(y=e==null?void 0:e.state)!=null?y:"none",started:n,loaded:Object.fromEntries(Object.entries(r).map(([x,C])=>[x,C?+C.duration.toFixed(1):null])),bgGain:d.bg?+d.bg.gain.value.toFixed(3):null,sfxGain:d.sfx?+d.sfx.gain.value.toFixed(3):null,vol:{...o},muted:a,played:{...f}}}}}const Tc=i=>440*Math.pow(2,(i-69)/12),ri=[{title:"오후의 책장",bpm:72,seed:3,pent:[72,74,76,79,81],chords:[{b:36,n:[55,59,62,64]},{b:33,n:[52,55,60,64]},{b:41,n:[53,57,60,64]},{b:43,n:[55,59,62,65]}]},{title:"파도 사이",bpm:64,seed:8,pent:[74,76,78,81,83],chords:[{b:38,n:[57,61,64,66]},{b:35,n:[54,57,62,66]},{b:43,n:[59,62,66,69]},{b:45,n:[57,61,66,69]}]},{title:"노을 아래 한 장",bpm:78,seed:5,pent:[77,79,81,84,86],chords:[{b:41,n:[57,60,64,67]},{b:40,n:[55,59,62,67]},{b:38,n:[53,57,60,64]},{b:36,n:[55,59,64,67]}]}];function w1(i){let t=null,e=null,n=null,s=null,r=0,o=!1,a=0,l=0,c=0,u=Math.random;const h=new Set,d=()=>h.forEach(b=>b({playing:o,index:a,title:ri[a].title})),f=b=>()=>(b=b*16807%2147483647)/2147483647;let g=null;function v(){const b=e;b&&(b.gain.cancelScheduledValues(t.currentTime),b.gain.setTargetAtTime(0,t.currentTime,.08),setTimeout(()=>b.disconnect(),600)),e=t.createGain(),e.gain.value=0,e.connect(g),e.connect(n)}function p(){t=i.ctx,e=t.createGain(),e.gain.value=0;const b=t.createBiquadFilter();b.type="lowpass",b.frequency.value=3200,g=b,e.connect(b),b.connect(i.out);const A=t.sampleRate*1.8,y=t.createBuffer(2,A,t.sampleRate);for(let N=0;N<2;N++){const D=y.getChannelData(N);for(let G=0;G<A;G++)D[G]=(Math.random()*2-1)*Math.pow(1-G/A,2.6)}n=t.createConvolver(),n.buffer=y;const x=t.createGain();x.gain.value=.32,e.connect(n),n.connect(x),x.connect(b),s=t.createBuffer(1,t.sampleRate,t.sampleRate);const C=s.getChannelData(0);for(let N=0;N<C.length;N++)C[N]=Math.random()*2-1}function m(b,A,y,x){const C=t.createGain();C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(x,b+.01),C.gain.exponentialRampToValueAtTime(1e-4,b+y);const N=t.createOscillator();N.type="sine",N.frequency.value=Tc(A);const D=t.createOscillator();D.type="triangle",D.frequency.value=Tc(A)*2.003;const G=t.createGain();G.gain.value=.18,N.connect(C),D.connect(G),G.connect(C),C.connect(e),N.start(b),D.start(b),N.stop(b+y+.05),D.stop(b+y+.05)}function S(b,A,y){const x=t.createGain();x.gain.setValueAtTime(1e-4,b),x.gain.exponentialRampToValueAtTime(.2,b+.03),x.gain.exponentialRampToValueAtTime(1e-4,b+y);const C=t.createOscillator();C.type="sine",C.frequency.value=Tc(A),C.connect(x),x.connect(e),C.start(b),C.stop(b+y+.05)}function M(b,A,y=6e3,x=.05){const C=t.createBufferSource();C.buffer=s,C.playbackRate.value=.8+Math.random()*.4;const N=t.createBiquadFilter();N.type="highpass",N.frequency.value=y;const D=t.createGain();D.gain.setValueAtTime(A,b),D.gain.exponentialRampToValueAtTime(1e-4,b+x),C.connect(N),N.connect(D),D.connect(e),C.start(b,Math.random()*.8),C.stop(b+x+.02)}function _(b,A){const y=60/A.bpm,x=A.chords[c%4],C=.12*y;S(b,x.b,y*1.8),S(b+y*2.5,x.b+(c%2?7:0),y*1.3);const N=[0,2,1,3,2,1,3,2];for(let D=0;D<8;D++){const G=b+D*y*.5+(D%2?C:0);u()<.86&&m(G,x.n[N[D]],y*1.6,.05+.025*u()),D%2&&M(G,.05+.02*u())}if(u()<.7){const D=A.pent[Math.floor(u()*5)],G=b+y*(1+Math.floor(u()*3))+C;m(G,D,y*2.2,.075),u()<.5&&m(G+y*.75,A.pent[Math.floor(u()*5)],y*1.8,.06)}for(let D=0;D<4;D++)u()<.5&&M(b+u()*y*4,.05,2500,.012)}function R(){if(!o||!t)return;const b=ri[a];for(;l<t.currentTime+1.2;)if(_(l,b),l+=60/b.bpm*4,c++,c>=36){T((a+1)%ri.length);return}}function T(b){a=(b+ri.length)%ri.length,c=0,u=f(ri[a].seed*977+Math.floor(Math.random()*1e3)),l=((t==null?void 0:t.currentTime)||0)+.15,d()}return{start(){i.ctx&&(t||p(),!o&&(o=!0,v(),T(a),e.gain.setTargetAtTime(.9,t.currentTime,.5),clearInterval(r),r=setInterval(R,250),R()))},stop(){o&&(o=!1,clearInterval(r),r=0,e&&(e.gain.cancelScheduledValues(t.currentTime),e.gain.setTargetAtTime(0,t.currentTime,.12)),d())},next(){o?(v(),e.gain.setTargetAtTime(.9,t.currentTime,.3),T(a+1)):(a=(a+1)%ri.length,d())},prev(){o?(v(),e.gain.setTargetAtTime(.9,t.currentTime,.3),T(a-1)):(a=(a+ri.length-1)%ri.length,d())},onChange(b){h.add(b)},get playing(){return o},get title(){return ri[a].title}}}const vd={videos:["BxFbF8oGlic","fS-glIMAoUM","nPk1bo_9CfM","gSpQUDDPUpw","21yPAtV20cw","f4S3Hn5wHsE","5852pGvlogw","nREb6TRDqwo"],list:"PLX1dUi8qyxTg"};function E1(i,t){const e=new URLSearchParams(location.search),n=e.get("yt")?e.get("yt").split(","):vd.videos,s=n[0];let r=e.get("ytlist")||vd.list,o=0,a=null,l=!1,c=!1,u=!1,h="유튜브 음악",d=!1;const f=new Set,g=()=>f.forEach(M=>M({playing:S.playing,title:S.title,source:v()?"youtube":"built-in"})),v=()=>l&&!c;i.onChange(()=>{v()||g()});let p=!1;function m(){if(p)return;if(p=!0,!t||e.get("yt")==="off"){c=!0;return}const M=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{M==null||M();const b={autoplay:0,controls:1,playsinline:1,rel:0,modestbranding:1,loop:1};r?Object.assign(b,{listType:"playlist",list:r}):b.playlist=n.join(","),a=new window.YT.Player(t.querySelector(".yt-frame"),{width:200,height:200,...r?{}:{videoId:s},playerVars:b,events:{onReady:()=>{l=!0,setTimeout(R,1500);try{a.setVolume(70)}catch{}if(g(),d){t.hidden=!1;try{a.playVideo()}catch{}}},onStateChange:A=>{var x;const y=window.YT.PlayerState;u=A.data===y.PLAYING||A.data===y.BUFFERING,A.data===y.PLAYING&&(o=0,i.playing&&i.stop(),d||a.pauseVideo());try{const C=(x=a.getVideoData())==null?void 0:x.title;C&&(h=C)}catch{}A.data===y.ENDED&&n.length===1&&!r&&(a.seekTo(0),a.playVideo()),g()},onError:A=>{if(r&&(A.data===2||A.data===100&&o===0||o>=2)){_("error "+A.data);return}if(o++,o<n.length&&(r||n.length>1)){try{a.nextVideo()}catch{}return}c=!0,t.hidden=!0,d&&i.start(),g()}}})};function _(b){if(r){console.info("[yt] 플레이리스트 사용 불가 → 영상 목록:",b),r="",o=0;try{d?a.loadPlaylist(n):a.cuePlaylist(n),a.setLoop(!0)}catch{}}}function R(){if(!r)return;let b=0;try{b=(a.getPlaylist()||[]).length}catch{}b||_("empty")}const T=document.createElement("script");T.src="https://www.youtube.com/iframe_api",T.async=!0,T.onerror=()=>{c=!0,g()},document.head.appendChild(T),setTimeout(()=>{!l&&d&&!i.playing&&i.start(),g()},12e3)}const S={start(){if(d=!0,m(),v()){t.hidden=!1;try{a.playVideo()}catch{}g(),clearTimeout(S._chk),S._chk=setTimeout(()=>{d&&!u&&!i.playing&&(i.start(),g())},2500)}else i.start()},stop(){if(d=!1,clearTimeout(S._chk),v()){try{a.pauseVideo()}catch{}u=!1,g()}i.stop()},hide(){S.stop(),t.hidden=!0},next(){v()?r||n.length>1?a.nextVideo():a.seekTo(Math.min((a.getCurrentTime()||0)+30,(a.getDuration()||1e9)-1),!0):i.next()},prev(){v()?r||n.length>1?a.previousVideo():a.seekTo(Math.max(0,(a.getCurrentTime()||0)-30),!0):i.prev()},onChange(M){f.add(M)},get playing(){return v()&&u||i.playing},get title(){return v()&&u?h:i.playing?i.title:h},get source(){return v()&&!i.playing?"youtube":"built-in"},get single(){return!r&&n.length===1}};return setTimeout(()=>(window.requestIdleCallback||(M=>setTimeout(M,1)))(m,{timeout:4e3}),5e3),S}function T1(i){let t=null,e=null;const n=()=>i.ctx&&i.ready,s=()=>{if(!t){const c=i.ctx;t=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const u=t.getChannelData(0);let h=0;for(let d=0;d<u.length;d++)h=.6*h+.4*(Math.random()*2-1),u[d]=h}return t};function r(c,u,{type:h="bandpass",f0:d=3e3,f1:f=d,q:g=.8,gain:v=.2,attack:p=.01}={}){const m=i.ctx,S=m.createBufferSource();S.buffer=s(),S.loop=!0;const M=m.createBiquadFilter();M.type=h,M.Q.value=g,M.frequency.setValueAtTime(d,c),M.frequency.exponentialRampToValueAtTime(f,c+u);const _=m.createGain();_.gain.setValueAtTime(1e-4,c),_.gain.exponentialRampToValueAtTime(v,c+p),_.gain.exponentialRampToValueAtTime(1e-4,c+u),S.connect(M),M.connect(_),_.connect(i.sfxBus),S.start(c,Math.random()),S.stop(c+u+.05)}function o(c,u,h,d=.08,f="sine"){const g=i.ctx,v=g.createOscillator(),p=g.createGain();v.type=f,v.frequency.value=u,p.gain.setValueAtTime(d,c),p.gain.exponentialRampToValueAtTime(1e-4,c+h),v.connect(p),p.connect(i.sfxBus),v.start(c),v.stop(c+h+.02)}function a(c,u,h=.06,d=7){const f=i.ctx,g=f.createOscillator(),v=f.createOscillator(),p=f.createGain(),m=f.createBiquadFilter(),S=f.createOscillator(),M=f.createGain();g.type="triangle",v.type="sine",m.type="lowpass",m.frequency.value=2200,m.Q.value=.8,S.frequency.value=d,M.gain.value=12,S.connect(M),M.connect(g.frequency),M.connect(v.frequency),g.frequency.setValueAtTime(u[0][1],c),v.frequency.setValueAtTime(u[0][1]*2,c);for(const[T,b]of u.slice(1))g.frequency.exponentialRampToValueAtTime(b,c+T),v.frequency.exponentialRampToValueAtTime(b*2,c+T);const _=c+u[u.length-1][0];p.gain.setValueAtTime(1e-4,c),p.gain.exponentialRampToValueAtTime(h,c+.04),p.gain.setTargetAtTime(h*.7,c+.08,.1),p.gain.exponentialRampToValueAtTime(1e-4,_+.05);const R=f.createGain();R.gain.value=.18,g.connect(m),v.connect(R),R.connect(m),m.connect(p),p.connect(i.sfxBus);for(const T of[g,v,S])T.start(c),T.stop(_+.1)}const l=()=>i.ctx.currentTime+.01;return{sand(c=5){if(!n())return;let u=i.ctx.currentTime+.02;for(let h=0;h<c;h++){const d=.16+Math.random()*.18;r(u,d,{f0:2600+Math.random()*900,f1:1900+Math.random()*700,q:.7,gain:.34,attack:.03}),u+=d*.85+.05}},scratchStart(){if(!n()||e)return;const c=i.ctx,u=c.createBufferSource();u.buffer=s(),u.loop=!0;const h=c.createBiquadFilter();h.type="bandpass",h.frequency.value=2400,h.Q.value=.7;const d=c.createGain();d.gain.value=1e-4,u.connect(h),h.connect(d),d.connect(i.sfxBus),u.start(),e={s:u,f:h,g:d}},scratchMove(c){if(!e)return;const u=i.ctx,h=Math.min(1,c);e.g.gain.setTargetAtTime(.06+.4*h,u.currentTime,.03),e.f.frequency.setTargetAtTime(1900+1500*h,u.currentTime,.05),clearTimeout(e.t),e.t=setTimeout(()=>e&&e.g.gain.setTargetAtTime(1e-4,i.ctx.currentTime,.05),70)},scratchStop(){if(!e)return;const{s:c,g:u}=e;clearTimeout(e.t),e=null,u.gain.setTargetAtTime(1e-4,i.ctx.currentTime,.03),c.stop(i.ctx.currentTime+.2)},sip(){if(!n())return;const c=l();r(c,.42,{f0:700,f1:2300,q:2.2,gain:.28,attack:.08}),r(c+.5,.16,{f0:500,f1:320,q:1.5,gain:.12})},ahh(){if(!n())return;const c=l();r(c,.75,{type:"lowpass",f0:1300,f1:380,q:.6,gain:.16,attack:.14}),a(c+.02,[[0,420],[.35,360]],.025,5)},clink(){if(!n())return;const c=l();o(c,1750,.09,.05),o(c+.01,2630,.06,.03),r(c,.05,{type:"lowpass",f0:900,q:.6,gain:.12})},breeze(){if(!n())return;const c=l();r(c,2.6,{f0:320,f1:900,q:.5,gain:.13,attack:1}),r(c+.6,2.2,{type:"lowpass",f0:600,f1:1400,q:.4,gain:.08,attack:.9}),setTimeout(()=>{var u;return(u=i.gull)==null?void 0:u.call(i)},1500)},stretch(){if(!n())return;const c=l();r(c,.95,{f0:500,f1:1500,q:.7,gain:.12,attack:.5}),this.cloth(),a(c+.55,[[0,520],[.35,760],[.9,700],[1.3,620]],.05,9)},plop(){if(!n())return;const c=l(),u=i.ctx,h=u.createOscillator(),d=u.createGain();h.frequency.setValueAtTime(190,c),h.frequency.exponentialRampToValueAtTime(85,c+.16),d.gain.setValueAtTime(.22,c),d.gain.exponentialRampToValueAtTime(1e-4,c+.2),h.connect(d),d.connect(i.sfxBus),h.start(c),h.stop(c+.25),r(c+.02,.5,{type:"lowpass",f0:1200,f1:400,q:.5,gain:.18,attack:.04})},snore(){if(!n())return;const c=l();for(const u of[0,1.55]){r(c+u,1.1,{type:"lowpass",f0:380,f1:180,q:1.2,gain:.2,attack:.45});const h=i.ctx,d=h.createOscillator(),f=h.createGain(),g=h.createBiquadFilter();d.type="sawtooth",d.frequency.value=62+u*6,g.type="lowpass",g.frequency.value=260,f.gain.setValueAtTime(1e-4,c+u),f.gain.exponentialRampToValueAtTime(.04,c+u+.5),f.gain.exponentialRampToValueAtTime(1e-4,c+u+1.1),d.connect(g),g.connect(f),f.connect(i.sfxBus),d.start(c+u),d.stop(c+u+1.2)}},wake(){if(!n())return;const c=l();a(c,[[0,700],[.08,1150],[.16,980]],.07,0),this.plop()},hic(){if(!n())return;const c=l();a(c,[[0,520],[.05,980],[.1,760]],.06,0),r(c,.05,{type:"lowpass",f0:900,f1:400,q:1,gain:.12,attack:.004})},melt(){if(!n())return;const c=l();r(c,1.6,{type:"lowpass",f0:520,f1:200,q:.8,gain:.16,attack:.3}),a(c+.1,[[0,520],[.6,420],[1.2,330]],.035,4)},pat(){if(!n())return;const c=l();r(c,.08,{type:"lowpass",f0:1800,f1:600,q:.7,gain:.42,attack:.004}),o(c,230,.07,.08)},yip(){if(!n())return;const c=l();a(c,[[0,900],[.05,1350],[.11,1e3]],.05,0),a(c+.17,[[0,950],[.05,1400],[.1,1050]],.04,0)},fireOn(){if(!n()||this._fire)return;const c=i.ctx,u=c.createBufferSource();u.buffer=s(),u.loop=!0;const h=c.createBiquadFilter();h.type="lowpass",h.frequency.value=520;const d=c.createGain();d.gain.value=1e-4,d.gain.setTargetAtTime(.09,c.currentTime,1.2),u.connect(h),h.connect(d),d.connect(i.sfxBus),u.start();const f=()=>{if(!this._fire)return;const g=l(),v=1+(Math.random()*3|0);for(let p=0;p<v;p++)r(g+p*(.02+Math.random()*.05),.02+Math.random()*.04,{type:"highpass",f0:1800+Math.random()*2500,q:.7,gain:.05+Math.random()*.12,attack:.002});this._fire.timer=setTimeout(f,120+Math.random()*700)};this._fire={s:u,g:d,timer:0},f()},fireOff(){const c=this._fire;if(!c)return;this._fire=null,clearTimeout(c.timer);const u=i.ctx.currentTime;c.g.gain.setTargetAtTime(1e-4,u,.5),setTimeout(()=>{try{c.s.stop()}catch{}},2500)},sizzle(){if(!n())return;const c=l();r(c,1.6,{type:"highpass",f0:3500,f1:2600,q:.5,gain:.05,attack:.3})},nyam(){if(!n())return;const c=l();for(let u=0;u<3;u++)r(c+u*.26,.12,{type:"bandpass",f0:700,f1:420,q:1.2,gain:.12,attack:.02});a(c+.9,[[0,620],[.15,820],[.35,720]],.045)},twinkle(){if(!n())return;const c=l();[1568,2093,2637,3136].forEach((u,h)=>o(c+h*.07,u,.5,.035))},coo(){if(!n())return;const c=l();a(c,[[0,640],[.12,880],[.32,760]],.055),a(c+.38,[[0,700],[.14,920]],.045)},flap(){if(!n())return;const c=l();for(let u=0;u<3;u++)r(c+u*.26,.2,{f0:700,f1:1500,q:.8,gain:.07,attack:.05})},scratch(){this.sand(9)},tick(){if(!n())return;const c=l();o(c,1250,.035,.05,"triangle"),r(c,.03,{f0:2500,q:1.2,gain:.05})},shell(){if(!n())return;const c=l();r(c,.06,{f0:3800,q:2.5,gain:.16}),o(c+.01,2900,.12,.035),o(c+.09,3700,.1,.025),r(c+.1,.05,{f0:3200,q:2.5,gain:.1}),[1760,2350,2960].forEach((u,h)=>o(c+.2+h*.06,u,.35,.018))},shellClose(){if(!n())return;const c=l();r(c,.05,{f0:2600,q:2,gain:.16}),o(c,1900,.09,.035)},done(){if(!n())return;const c=l();[1047,1319,1568,2093].forEach((u,h)=>{o(c+h*.16,u,1.4,.045),o(c+h*.16,u*2.01,.6,.012)})},cloth(){if(!n())return;const c=i.ctx.currentTime;r(c,.28,{type:"lowpass",f0:1800,f1:700,q:.5,gain:.3,attack:.06}),r(c+.2,.22,{type:"lowpass",f0:1400,f1:600,q:.5,gain:.2,attack:.05})},click(){if(!n())return;const c=i.ctx.currentTime;o(c,1300,.04,.07),o(c+.09,900,.05,.07)},chime(){if(!n())return;const c=i.ctx.currentTime;[1320,1760,2640].forEach((u,h)=>o(c+h*.07,u,.5,.035))},whoosh(){n()&&r(i.ctx.currentTime,.7,{f0:400,f1:1500,q:.6,gain:.14,attack:.3})}}}const _d="padoseojae.journal.v1",Ac={sand:"padoseojae.sand.v1",notes:"padoseojae.shellnotes.v2",wishes:"padoseojae.wishes"},Dr=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);function A1({onFull:i}={}){var o,a,l;let t=[],e=!0;try{t=JSON.parse(localStorage.getItem(_d)||"null")}catch{t=null}if(!Array.isArray(t)){t=[];try{const c=JSON.parse(localStorage.getItem(Ac.sand)||"null");c&&(c.text||(o=c.strokes)!=null&&o.length)&&t.push({id:Dr(),kind:"sand",at:c.at||Date.now(),...s(c)})}catch{}try{const c=JSON.parse(localStorage.getItem(Ac.notes)||"{}")||{};for(const[u,h]of Object.entries(c))h&&(h.title||h.text)&&t.push({id:Dr(),kind:"shell",at:h.at||Date.now(),shell:+u,ref:h.ref||h.at,title:h.title||"",text:h.text||""})}catch{}try{const c=JSON.parse(localStorage.getItem(Ac.wishes)||"[]")||[];for(const u of c)u!=null&&u.t&&t.push({id:Dr(),kind:"wish",at:u.at||Date.now(),text:u.t})}catch{}t.sort((c,u)=>c.at-u.at),n()}try{(l=(a=navigator.storage)==null?void 0:a.persist)==null||l.call(a)}catch{}function n(){try{localStorage.setItem(_d,JSON.stringify(t)),e=!0}catch{e=!1,i==null||i()}return e}function s(c){return c.text?{text:c.text,font:c.font}:{strokes:c.strokes}}function r(c){const u={id:Dr(),at:Date.now(),...c};return t.push(u),n(),u}return{get all(){return t.slice()},get saved(){return e},addSand:c=>r({kind:"sand",...s(c)}),addWish:c=>r({kind:"wish",text:c}),addQuote(c){const u=t.find(h=>h.kind==="quote"&&h.text===c.text);return u?(c.marks&&(u.marks=c.marks,n()),null):r({kind:"quote",title:c.book,text:c.text,src:c.src,marks:c.marks||[]})},setQuoteMarks(c,u){const h=t.find(d=>d.id===c);h&&(h.marks=u,h.edited=Date.now(),n())},putShell(c,u){const h=t.find(d=>d.kind==="shell"&&d.ref===u.ref&&u.ref);return h?(h.title=u.title,h.text=u.text,h.edited=Date.now(),n(),h):r({kind:"shell",shell:c,ref:u.ref,title:u.title,text:u.text})},remove(c){t=t.filter(u=>u.id!==c),n()},exportFile(c={}){const u=new Blob([JSON.stringify({app:"padoseojae",v:1,exported:new Date().toISOString(),entries:t,...c},null,1)],{type:"application/json"}),h=document.createElement("a");h.href=URL.createObjectURL(u),h.download=`파도서재-남긴글-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(h.href),4e3)},async importFile(c,u){const h=JSON.parse(await c.text()),d=Array.isArray(h)?h:h==null?void 0:h.entries;if(!Array.isArray(d))throw new Error("파도서재 파일이 아니에요");const f=new Set(t.map(v=>v.id));let g=0;for(const v of d)!v||!["sand","shell","wish","quote"].includes(v.kind)||f.has(v.id)||(t.push({...v,id:v.id||Dr(),at:+v.at||Date.now()}),f.add(v.id),g++);return t.sort((v,p)=>v.at-p.at),n(),u==null||u(h),g}}}const Cc=[{kind:"poem",author:"윤동주",book:"하늘과 바람과 별과 시",year:1948,where:"「서시」",text:`죽는 날까지 하늘을 우러러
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
Is rounded with a sleep.`},{kind:"line",author:"한용운",book:"님의 침묵",year:1926,where:"「님의 침묵」 첫 줄",text:"님은 갔습니다. 아아, 사랑하는 나의 님은 갔습니다."}],C1={poem:"시 한 편",line:"필사하기 좋은 문장",para:"다섯 줄 문단"},xd=i=>`${i.author}, 『${i.book}』(${i.year}) ${i.where}`,Rc="padoseojae.noteIdx",yd="padoseojae.noteMarks.v1",Oo=i=>`${i.author}|${i.book}|${i.where}`,Md=i=>{const t=[...i].sort((n,s)=>n-s),e=[];for(const n of t){const s=e[e.length-1];s&&s[1]===n?s[1]++:e.push([n,n+1])}return e},Nf=i=>{const t=new Set;for(const[e,n]of i||[])for(let s=e;s<n;s++)t.add(s);return t};function Uf(i,t,e,n=!1){i.textContent="";const s=Nf(e);if(n){[...t].forEach((a,l)=>{const c=document.createElement("span");c.textContent=a,c.dataset.i=l,s.has(l)&&(c.className="hl"),i.appendChild(c)});return}let r=0;const o=[...t];for(;r<o.length;){const a=s.has(r);let l=r;for(;l<o.length&&s.has(l)===a;)l++;const c=o.slice(r,l).join("");if(a){const u=document.createElement("mark");u.textContent=c,i.appendChild(u)}else i.appendChild(document.createTextNode(c));r=l}}function R1({S:i,journal:t,audio:e,sfx:n,tip:s,soundOn:r}){const o=R=>document.getElementById(R);let a=[],l=0,c=null,u={};try{const R=JSON.parse(localStorage.getItem(Rc)||"null");R&&Array.isArray(R.order)&&R.order.length===Cc.length&&(a=R.order,l=R.at|0)}catch{}try{u=JSON.parse(localStorage.getItem(yd)||"{}")||{}}catch{u={}}if(!a.length){a=Cc.map((R,T)=>T);for(let R=a.length-1;R>0;R--){const T=Math.floor(Math.random()*(R+1));[a[R],a[T]]=[a[T],a[R]]}}const h=()=>{try{localStorage.setItem(yd,JSON.stringify(u))}catch{}},d=o("note-text");let f=new Set;function g(){d.querySelectorAll("span").forEach(R=>R.classList.toggle("hl",f.has(+R.dataset.i)))}function v(){var b;const R=Md(f);R.length?u[Oo(c)]=R:delete u[Oo(c)],h();const T=t.all.find(A=>A.kind==="quote"&&A.text===c.text);T&&((b=t.setQuoteMarks)==null||b.call(t,T.id,R))}function p(R){c=Cc[a[l%a.length]],l=(l+1)%a.length;try{localStorage.setItem(Rc,JSON.stringify({order:a,at:l}))}catch{}const T=()=>{f=Nf(u[Oo(c)]),o("note-kind").textContent=C1[c.kind],Uf(d,c.text,u[Oo(c)],!0),o("note-src").textContent="— "+xd(c),o("note-orig-box").hidden=!c.orig,o("note-orig-box").open=!1,o("note-orig").textContent=c.orig||"",o("note-hint").textContent=(c.orig?"실제 책에 있는 구절이에요. 원문을 우리말로 옮겼어요. ":"실제 책에 있는 구절이에요. ")+"마음에 닿는 곳을 옆으로 쓸면 형광펜이 칠해져요",o("note-copy").disabled=!1,o("note-copy").textContent="📒 옮겨 적기"};if(!R)return T();const b=document.querySelector(".note-page");b.classList.remove("flip"),b.offsetWidth,b.classList.add("flip"),setTimeout(T,220)}const m=(R,T)=>{const b=document.elementFromPoint(R,T);return b&&b.parentElement===d&&b.dataset.i!=null?+b.dataset.i:-1},S=R=>/\s/.test([...c.text][R]||" ");let M=null;d.addEventListener("pointerdown",R=>{var b;const T=m(R.clientX,R.clientY);T<0||(M={a:T,b:T,erase:f.has(T),base:new Set(f),moved:!1,x:R.clientX,id:R.pointerId},(b=d.setPointerCapture)==null||b.call(d,R.pointerId))}),d.addEventListener("pointermove",R=>{if(!M||R.pointerId!==M.id)return;Math.abs(R.clientX-M.x)>6&&(M.moved=!0);const T=m(R.clientX,R.clientY);if(T<0||!M.moved)return;M.b=T,f=new Set(M.base);const[b,A]=M.a<T?[M.a,T]:[T,M.a];for(let y=b;y<=A;y++)M.erase?f.delete(y):(!S(y)||y>b&&y<A)&&f.add(y);g()});const _=R=>{var T;if(!(!M||R.pointerId!==M.id)){if(!M.moved){const b=[...c.text];let A=M.a,y=M.a;if(!S(A)){for(;A>0&&!/\s/.test(b[A-1]);)A--;for(;y<b.length-1&&!/\s/.test(b[y+1]);)y++;for(let x=A;x<=y;x++)M.erase?f.delete(x):f.add(x)}g()}r()&&!M.erase&&((T=n.tick)==null||T.call(n)),M=null,v()}};d.addEventListener("pointerup",_),d.addEventListener("pointercancel",R=>{M&&R.pointerId===M.id&&(f=M.base,g(),M=null)}),i.pick.onNotebook=()=>{r()&&e.page(),p(!1),o("dlg-note").hidden=!1},o("note-next").addEventListener("click",()=>{r()&&e.page(),p(!0)}),o("note-copy").addEventListener("click",()=>{var b;if(!c)return;const R=Md(f),T=t.addQuote({book:c.book,text:c.text,src:xd(c),marks:R});(b=n.tick)==null||b.call(n),o("note-copy").disabled=!0,o("note-copy").textContent="옮겨 적었어요 ✓",s(T?"📒 남긴 글에 옮겨 적었어요"+(R.length?" (형광펜도 같이)":""):"이미 옮겨 적은 구절이에요",3e3)}),o("note-close").addEventListener("click",()=>{o("dlg-note").hidden=!0}),setTimeout(()=>{let R=!0;try{R=!!localStorage.getItem(Rc)}catch{}i.view==="seat"&&!R&&s("모래 위에 누군가 두고 간 노트가 있어요. 눌러 보세요 📓",5e3)},24e3)}const P1=4/3;function I1(i,t,{onFirstWide:e}={}){const n=i.renderer,s=n.getPixelRatio();let r=0,o=0,a=1,l=1;const c=()=>{const A=Math.max(.5,s*a*l);Math.abs(n.getPixelRatio()-A)>.01&&n.setPixelRatio(A)};let u=0,h=0;setInterval(()=>{if(document.visibilityState!=="visible")return;const A=i.stats(),y=A.fpsCap||30,x=A.fps;x&&x<y*.75?(h=0,++u>=3&&l>.55&&(l=Math.max(.55,l*.85),u=0,c(),dispatchEvent(new Event("resize")))):x>=y*.95?(u=0,++h>=10&&l<1&&(l=Math.min(1,l/.9),h=0,c(),dispatchEvent(new Event("resize")))):(u=0,h=0)},2e3);let d=!1,f=0,g=0,v=null,p=0,m=0,S=!1;const M=A=>Math.max(-g,Math.min(g,A)),_=()=>{t.style.transform=d?`translateX(calc(-50% + ${f.toFixed(1)}px))`:""};function R(){const A=t.parentElement,y=A.clientWidth||innerWidth,x=A.clientHeight||innerHeight;y!==r||Math.abs(x-o)>x*.2?(r=y,o=x):o=Math.max(o,x);const C=y/x<1&&i.view==="seat",N=C?Math.round(o*P1):0,D=t.style.width;d=C,g=C?Math.max(0,(N-y)/2):0,f=M(f),t.style.width=C?N+"px":"",_(),a=C?Math.sqrt(y/N):1,c(),t.style.width!==D&&(dispatchEvent(new Event("resize")),C&&!S&&(S=!0,e==null||e()))}const T=()=>{p*=.92,f=M(f+p),_(),Math.abs(p)>.3&&Math.abs(f)<g&&(m=requestAnimationFrame(T))};t.addEventListener("pointerdown",A=>{d&&(cancelAnimationFrame(m),v={id:A.pointerId,x:A.clientX,p:f,lx:A.clientX,t:performance.now()},p=0)}),addEventListener("pointermove",A=>{if(!v||A.pointerId!==v.id)return;const y=performance.now(),x=Math.max(1,y-v.t);p=p*.6+(A.clientX-v.lx)/x*16*.4,v.lx=A.clientX,v.t=y,f=M(v.p+(A.clientX-v.x)),_()});const b=A=>{if(!v||A.pointerId!==v.id)return;const y=performance.now()-v.t;v=null,y<80&&Math.abs(p)>1&&(m=requestAnimationFrame(T))};return addEventListener("pointerup",b),addEventListener("pointercancel",b),addEventListener("resize",R),addEventListener("orientationchange",()=>setTimeout(R,200)),R(),{get adapt(){return l},size:R,get pan(){return f},set pan(A){f=M(A),_()},get max(){return g},get active(){return d}}}const Pc={url:"",anonKey:""},Sd="padoseojae.nick",bd="padoseojae.shareOn",wd="padoseojae.reported",Gs={get:(i,t="")=>{var e;try{return(e=localStorage.getItem(i))!=null?e:t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function L1({S:i,tip:t,sfx:e}){const n=v=>document.getElementById(v),r=Pc.url.replace(/\/$/,"")+"/rest/v1",o={apikey:Pc.anonKey,Authorization:`Bearer ${Pc.anonKey}`,"Content-Type":"application/json"};let a=new Set;try{a=new Set(JSON.parse(Gs.get(wd,"[]")))}catch{}let l=[];async function c(v=40){const p=await fetch(`${r}/notes?select=id,created_at,kind,nickname,title,body&order=created_at.desc&limit=${v}`,{headers:o});if(!p.ok)throw new Error("불러오기 실패 "+p.status);return(await p.json()).filter(m=>!a.has(m.id))}async function u(v){a.add(v),Gs.set(wd,JSON.stringify([...a])),await fetch(`${r}/rpc/report_note`,{method:"POST",headers:o,body:JSON.stringify({note_id:v})}).catch(()=>{})}async function h(){try{l=await c()}catch{return}const v=i.otherShells||[];l.filter(p=>p.kind==="shell").slice(0,v.length).forEach((p,m)=>Object.assign(v[m],{id:p.id,who:p.nickname,title:p.title,text:p.body,sample:!1}))}n("share-row").hidden=!0,n("share-on").checked=Gs.get(bd)==="1",n("share-nick").value=Gs.get(Sd);const d=()=>{n("share-nick").hidden=!n("share-on").checked};n("share-on").addEventListener("change",()=>{Gs.set(bd,n("share-on").checked?"1":"0"),d(),n("share-on").checked&&!n("share-nick").value&&n("share-nick").focus()}),d(),n("share-nick").addEventListener("change",()=>Gs.set(Sd,n("share-nick").value.trim()));let f=null;n("shell-report").addEventListener("click",async()=>{f!=null&&f.id&&(await u(f.id),n("dlg-shell").hidden=!0,t("신고했어요. 이 기기에서는 이제 보이지 않아요",4e3),h())}),n("jr-shared").hidden=!0;async function g(){const v=n("sh-list");v.textContent="",n("sh-count").textContent="불러오는 중…";let p=[];try{p=await c(60)}catch{n("sh-count").textContent="지금은 불러올 수 없어요. 잠시 후 다시 열어 주세요";return}n("sh-count").textContent=p.length?`최근 쪽지 ${p.length}개`:"아직 모두에게 보이는 쪽지가 없어요. 첫 쪽지를 남겨 보세요";for(const m of p){const S=document.createElement("li"),M=document.createElement("div");M.className="jr-head";const _=new Date(m.created_at);if(M.textContent=`${m.nickname} · ${_.getMonth()+1}.${_.getDate()}`,S.appendChild(M),m.title){const A=document.createElement("b");A.textContent=`『${m.title}』`,S.appendChild(A)}const R=document.createElement("p");R.textContent=m.body,S.appendChild(R);const T=document.createElement("div");T.className="jr-btns";const b=document.createElement("button");b.type="button",b.textContent="신고",b.className="jr-del",b.onclick=async()=>{await u(m.id),S.remove(),t("신고했어요. 이 기기에서는 이제 보이지 않아요",3e3)},T.appendChild(b),S.appendChild(T),v.appendChild(S)}}return n("jr-shared").addEventListener("click",()=>{n("dlg-journal").hidden=!0,n("dlg-shared").hidden=!1,g()}),n("sh-close").addEventListener("click",()=>{n("dlg-shared").hidden=!0}),n("sh-refresh").addEventListener("click",()=>{var v;(v=e.tick)==null||v.call(e),g()}),{on:!1,opened(v,p){f=p?null:v,n("share-row").hidden=!0,n("shell-report").hidden=!0},async saved({title:v,text:p}){}}}const Ff=1.75;document.documentElement.style.setProperty("--max-aspect",Ff);const H=i=>document.getElementById(i),ar=new URLSearchParams(location.search);ar.get("fill")==="1"&&document.body.classList.add("fill");const wn=b1(),Ft=y1(H("c"),wn),An=E1(w1(wn),document.getElementById("yt-box")),ue=T1(wn),ge=(i,t=3500)=>{H("tip").textContent=i,H("tip").hidden=!1,clearTimeout(ge.t),ge.t=setTimeout(()=>{H("tip").hidden=!0},t)},di=A1({onFull:()=>setTimeout(()=>ge("저장 공간이 가득 찼어요. 📒 남긴 글에서 파일로 내보내 주세요",6e3),300)});let _s=!1;async function mi(i){_s=i,i&&await wn.unlock(),wn.setMuted(!i),H("btn-sound").setAttribute("aria-pressed",String(i)),H("btn-sound").textContent=i?"소리 끄기":"소리 켜기"}H("btn-sound").addEventListener("click",()=>mi(!_s));addEventListener("pointerdown",i=>{!_s&&!i.target.closest("#btn-sound")&&mi(!0)},{once:!0});Ft.onView=(i,t)=>{qo==null||qo.size(),document.body.classList.toggle("bird",i==="bird"),document.body.classList.toggle("focus",i==="focus"),H("btn-home").hidden=i==="seat",H("btn-view").hidden=i==="bird",ue.whoosh(),i==="bird"&&ge("끌어서 해변을 둘러보세요. 자리를 누르면 가까이 볼 수 있어요",4500),i==="focus"&&ge(t.mine?"통통 뛰는 조개를 누르면 쪽지를 남기거나 읽을 수 있어요":"이 자리의 조개를 누르면 쪽지를 읽을 수 있어요",4500)};H("btn-view").addEventListener("click",()=>Ft.setView("bird"));var qo=I1(Ft,H("c"),{onFirstWide:()=>setTimeout(()=>ge("손가락으로 좌우로 밀면 해변 양옆도 볼 수 있어요 👈👉",4500),2500)});window.__wp=qo;H("btn-home").addEventListener("click",()=>Ft.setView("seat"));const Cl={motion:H("pane-motion"),dress:H("pane-dress")};function Of(i){for(const[t,e]of Object.entries(Cl)){const n=t===i&&e.hidden;e.hidden=!n,H("rail-"+t).setAttribute("aria-expanded",String(n))}ue.tick()}H("rail-motion").addEventListener("click",()=>Of("motion"));H("rail-dress").addEventListener("click",()=>Of("dress"));const Ii=()=>{for(const i in Cl)Cl[i].hidden=!0,H("rail-"+i).setAttribute("aria-expanded","false")};H("c").addEventListener("pointerdown",Ii);document.querySelectorAll("[data-motion]").forEach(i=>i.addEventListener("click",()=>{if(mi(!0),Ii(),i.dataset.motion==="tteok")return F1();Ft.act(i.dataset.motion)}));Ft.onCue=i=>{var t;i==="page"?wn.page():i==="gull"?wn.gull():(t=ue[i])==null||t.call(ue)};const Bf=["cap","blanket","headset","glasses"];function kf(){for(const i of Bf)H("act-"+i).setAttribute("aria-pressed",String(Ft.worn[i])),document.querySelectorAll(`[data-item="${i}"]`).forEach(t=>t.setAttribute("aria-pressed",String(Ft.worn[i])))}async function mu(i){const t=Ft.toggleItem(i);i==="headset"?(t?(An.start(),wn.setBgScale(gu()),mi(!0)):(An.hide(),wn.setBgScale(1)),H("np").hidden=!t):ue.cloth(),i==="headset"&&ue.click(),kf()}for(const i of Bf)H("act-"+i).addEventListener("click",()=>mu(i));document.querySelectorAll("[data-item]").forEach(i=>i.addEventListener("click",()=>mu(i.dataset.item)));An.onChange(i=>{H("np-title").textContent=i.title,H("np-src").textContent=i.source==="youtube"?"유튜브 · 헤드셋 음악":"독서 음악",H("np-prev").setAttribute("aria-label",An.source==="youtube"&&An.single?"30초 뒤로":"이전 곡"),H("np-next").setAttribute("aria-label",An.source==="youtube"&&An.single?"30초 앞으로":"다음 곡"),H("np-play").textContent=i.playing?"⏸":"▶",H("np-play").setAttribute("aria-label",i.playing?"일시정지":"다시 재생"),H("np").classList.toggle("paused",!i.playing)});H("np-play").addEventListener("click",()=>{An.playing?(An.stop(),wn.setBgScale(1)):(An.start(),wn.setBgScale(gu())),ue.click()});const zf="padoseojae.wavesWithMusic";let Gi=!0;try{Gi=localStorage.getItem(zf)!=="0"}catch{}function gu(){return Gi?.35:0}const Vf=()=>{H("np-wave").setAttribute("aria-pressed",String(Gi)),H("np-wave").title=Gi?"파도 소리 켜짐 (누르면 끔)":"파도 소리 꺼짐 (누르면 켬)"};Vf();H("np-wave").addEventListener("click",()=>{Gi=!Gi;try{localStorage.setItem(zf,Gi?"1":"0")}catch{}Vf(),An.playing&&wn.setBgScale(gu()),ue.click(),ge(Gi?"음악과 함께 파도 소리도 들려요":"음악만 들려요 (파도 소리 끔)")});H("np-prev").addEventListener("click",()=>An.prev());H("np-next").addEventListener("click",()=>An.next());kf();let Gf=0;const Ed=H("mirror").getContext("2d");H("act-mirror").addEventListener("click",()=>{Ii(),ue.chime(),H("dlg-mirror").hidden=!1,Ft.renderMirror(Ed),Gf=setInterval(()=>Ft.renderMirror(Ed),90)});H("mirror-close").addEventListener("click",()=>{H("dlg-mirror").hidden=!0,clearInterval(Gf)});const ti=H("pad"),D1=ti.getContext("2d");let qi=[],ci=null,xa="hand";const N1=()=>{Rl=0,pu(D1,ti.width,ti.height,fu(ci?[...qi,ci]:qi,"#000",ti.width,ti.height))};let Rl=0;const gr=()=>{Rl||(Rl=requestAnimationFrame(N1))},Hf=i=>{const t=ti.getBoundingClientRect();return[Math.min(1,Math.max(0,(i.clientX-t.left)/t.width)),Math.min(1,Math.max(0,(i.clientY-t.top)/t.height))]};let Pl=0,Yo=1.1;ti.addEventListener("pointerdown",i=>{ti.setPointerCapture(i.pointerId),i.preventDefault();const t=Hf(i);Pl=performance.now(),Yo=1.15,ci=[[t[0],t[1],1.15]],gr(),ue.scratchStart()});ti.addEventListener("pointermove",i=>{var e;if(!ci)return;let t=0;for(const n of((e=i.getCoalescedEvents)==null?void 0:e.call(i))||[i]){const s=Hf(n),r=ci[ci.length-1],o=Math.hypot((s[0]-r[0])*p1,s[1]-r[1]);if(o<.006)continue;const a=n.timeStamp||performance.now(),l=Math.max(4,a-Pl);Pl=a;const c=o/l*1e3;Yo=Yo*.7+Math.min(1.3,Math.max(.6,1.35-c*.16))*.3,ci.push([s[0],s[1],+Yo.toFixed(2)]),t+=o}t&&(gr(),ue.scratchMove(t*14))});const Wf=()=>{ue.scratchStop(),ci&&(qi.push(ci),ci=null,gr())};ti.addEventListener("pointerup",Wf);ti.addEventListener("pointercancel",Wf);const Il=()=>Xn.find(i=>i.id===H("sand-font").value)||Xn[0];async function ya(){const i=Il(),t=H("sand-text").value;await _a(i,t),pu(H("sand-prev").getContext("2d"),720,240,ia(t,i,"#000",720,240))}function Xf(){H("sand-font").innerHTML=Xn.map(i=>`<option value="${i.id}">${i.label}</option>`).join("")}Xf();(window.__ASSETS?Promise.resolve(!1):f1()).then(i=>{i&&(Xf(),H("sand-font").value="custom")});H("sand-text").addEventListener("input",()=>{ya(),ue.sand(1)});H("sand-font").addEventListener("change",ya);function vu(i){xa=i,H("tab-hand").setAttribute("aria-pressed",String(i==="hand")),H("tab-type").setAttribute("aria-pressed",String(i==="type")),H("pane-hand").hidden=i!=="hand",H("pane-type").hidden=i!=="type",H("sand-undo").hidden=i!=="hand",i==="type"?(ya(),H("sand-text").focus()):gr()}H("tab-hand").addEventListener("click",()=>vu("hand"));H("tab-type").addEventListener("click",()=>vu("type"));H("act-sand").addEventListener("click",()=>{Ii(),H("dlg-sand").hidden=!1,vu(xa)});H("sand-undo").addEventListener("click",()=>{qi.pop(),gr()});H("sand-clear").addEventListener("click",()=>{xa==="hand"?(qi=[],gr()):(H("sand-text").value="",ya())});H("sand-cancel").addEventListener("click",()=>{H("dlg-sand").hidden=!0});const _u="padoseojae.sand.v1";H("sand-ok").addEventListener("click",async()=>{let i;if(xa==="hand"){if(!qi.length)return ge("모래판에 먼저 글씨를 써 주세요");i={strokes:qi.map(t=>t.map(([e,n,s=1])=>[+e.toFixed(4),+n.toFixed(4),s]))}}else{const t=H("sand-text").value.trim();if(!t)return ge("남길 말을 먼저 적어 주세요");await _a(Il(),t),i={text:t,font:Il().id}}H("dlg-sand").hidden=!0,qi=[],H("sand-text").value="",Ft.view!=="seat"&&Ft.setView("seat"),mi(!0),Ft.act("write"),Ft.writeSand(i,{delay:.75});try{localStorage.setItem(_u,JSON.stringify(i))}catch{}di.addSand(i),setTimeout(()=>ge("모래에 글씨를 새겼어요. 지금까지 쓴 글은 📒 남긴 글에 모두 모여 있어요",4500),2600)});var Cd;try{const i=JSON.parse(localStorage.getItem(_u)||"null");i&&((Cd=i.strokes)!=null&&Cd.length||i.text)&&_a(Xn.find(t=>t.id===i.font)||Xn[0],i.text||"가").then(()=>Ft.writeSand(i,{instant:!0}))}catch{}const qf="padoseojae.shellnotes.v2";let Pi={},Vr=-1;try{Pi=JSON.parse(localStorage.getItem(qf)||"{}")||{}}catch{Pi={}}const xu=()=>{try{localStorage.setItem(qf,JSON.stringify(Pi))}catch{}Ft.pick.noted=new Set(Object.keys(Pi).map(Number))};xu();function Yf(i,t,e){H("shell-h").textContent=t?i?"내가 남긴 쪽지":"조개 속에 쪽지 남기기":"조개 속 쪽지",H("shell-title").value=(i==null?void 0:i.title)||"",H("shell-text").value=(i==null?void 0:i.text)||"",H("shell-who").hidden=t,H("shell-who").textContent=t?"":`${e} 님이 남긴 쪽지${(i==null?void 0:i.sample)===!1?"":" (예시)"}`,jo==null||jo.opened(i,t);for(const n of["shell-title","shell-text"])H(n).readOnly=!t;H("shell-del").hidden=!t||!i,H("shell-ok").hidden=!t,document.querySelector("#dlg-shell .hint").hidden=!t,H("dlg-shell").hidden=!1}Ft.onNightLevel=i=>wn.setNight(i);Ft.onNight=(i,t,e)=>{e||(i===1&&ge("해가 바다 뒤로 넘어가요. 곧 밤바다예요",4500),i===2&&(ue.cloth(),ge("밤이 되어 랜턴을 켜고 털담요를 둘렀어요",4500)))};const $f="padoseojae.kind",Ic=["seal","bear","bunny"];function Ll(i,t){const e=Ft.setKind(i);try{localStorage.setItem($f,i)}catch{}H("act-kind").querySelector("span").textContent=e,t||(ue.cloth(),Ft.act("hello"))}try{Ll(localStorage.getItem($f)||"seal",!0)}catch{Ll("seal",!0)}H("act-kind").addEventListener("click",()=>{const i=Ic.indexOf(Ft.kind);Ll(Ic[(i+1)%Ic.length])});function U1(){const i=Ft.night>.5,t=H("act-daynight");t.setAttribute("aria-pressed",String(i)),t.querySelector("i").textContent=i?"☀️":"🌙",t.querySelector("span").textContent=i?"낮으로":"밤으로",H("act-fire").hidden=!(Ft.night>.3),Ft.night<=.3&&Ft.fireOn&&ra(!1)}H("act-daynight").addEventListener("click",()=>{mi(!0),Ii();const i=Ft.night<.5;Ft.setNightTarget(i?1:0),ue.twinkle(),ge(i?"해가 바다 뒤로 넘어가요…":"다시 해가 떠요",3500)});setInterval(U1,400);function ra(i){const t=Ft.setFire(i);return H("act-fire").setAttribute("aria-pressed",String(t)),t?ue.fireOn():ue.fireOff(),t}H("act-fire").addEventListener("click",async()=>{await mi(!0),Ii();const i=!Ft.fireOn;if(i&&!ra(!0))return ge("모닥불은 밤에만 켤 수 있어요");i?ge("모닥불을 켰어요. 동작 메뉴에서 가래떡을 구워 보세요",4e3):ra(!1)});async function F1(){if(Ft.night<.3)return ge("밤이 되면 모닥불에 가래떡을 구울 수 있어요 (🌙 단추)",4e3);await mi(!0),Ft.fireOn?Ft.act("tteok"):(ra(!0),setTimeout(()=>Ft.act("tteok"),900))}const Dl="padoseojae.wishes";function Hs(){if(Ft.night>.6&&Ft.view==="seat"&&document.visibilityState==="visible"&&H("star-fall").hidden){const i=H("star-fall"),t=innerWidth,e=innerHeight;i.style.left=t*(.3+Math.random()*.45)+"px",i.style.top=e*(.02+Math.random()*.08)+"px",i.hidden=!1,i.style.animation="none",i.offsetWidth,i.style.animation="",clearTimeout(Hs.t),Hs.t=setTimeout(()=>{i.hidden=!0},6e3),Hs.told||(Hs.told=!0,ge("별똥별이 지나가요! 눌러서 소원을 빌어 보세요 🌠",4500))}setTimeout(Hs,18e3+Math.random()*25e3)}setTimeout(Hs,6e3);H("star-fall").addEventListener("pointerdown",()=>{if(H("star-fall").hidden)return;H("star-fall").hidden=!0,_s&&ue.twinkle(),H("dlg-wish").hidden=!1;let i=0;try{i=JSON.parse(localStorage.getItem(Dl)||"[]").length}catch{}H("wish-count").textContent=i?`지금까지 별에 보낸 소원 ${i}개`:"",H("wish-text").focus()});H("wish-close").addEventListener("click",()=>{H("dlg-wish").hidden=!0});H("wish-ok").addEventListener("click",()=>{const i=H("wish-text").value.trim();if(!i)return ge("소원을 먼저 적어 주세요");try{const t=JSON.parse(localStorage.getItem(Dl)||"[]");t.push({t:i,at:Date.now()}),localStorage.setItem(Dl,JSON.stringify(t))}catch{}di.addWish(i),H("wish-text").value="",H("dlg-wish").hidden=!0,ue.twinkle(),Ft.act("clap"),ge("소원이 별을 타고 날아갔어요 ✨",4e3)});const Bo=[["책은 한 번에 한 사람에게 말을 건다.","파도서재 메모"],["오늘 읽은 한 문장이 내일의 나를 조금 바꾼다.","파도서재 메모"],["가장 중요한 것은 눈에 보이지 않아.","생텍쥐페리, 「어린 왕자」"],["네가 네 장미에게 들인 시간 때문에 네 장미가 그토록 소중한 거야.","생텍쥐페리, 「어린 왕자」"],["행복한 가정은 모두 비슷하고, 불행한 가정은 저마다의 이유로 불행하다.","톨스토이, 「안나 카레니나」"],["내일은 또 다른 날이니까.","마거릿 미첼, 「바람과 함께 사라지다」"],["나는 생각한다, 그러므로 나는 존재한다.","데카르트, 「방법서설」"],["새는 알에서 나오려고 투쟁한다. 알은 세계이다.","헤르만 헤세, 「데미안」"],["우리가 할 수 있는 것은 주어진 시간으로 무엇을 할지 정하는 것뿐이야.","톨킨, 「반지의 제왕」"],["천천히 서두르라.","옛 라틴어 격언"],["한 권의 책을 읽은 사람은 그만큼의 바다를 건넌 사람이다.","파도서재 메모"],["우리는 모두 시궁창에 있지만, 그중 몇몇은 별을 바라보고 있다.","오스카 와일드, 「윈더미어 부인의 부채」"]],Td="padoseojae.bottleIdx";function oa(i){clearTimeout(oa.t),oa.t=setTimeout(()=>{Ft.bottleVisible||(Ft.showBottle(!0),ge("파도가 유리병을 데려왔어요. 눌러 보세요",4500))},i)}oa(45e3);Ft.pick.onBottle=()=>{_s&&ue.shell();let i=0;try{i=(+localStorage.getItem(Td)||0)%Bo.length,localStorage.setItem(Td,String(i+1))}catch{i=Math.floor(Math.random()*Bo.length)}H("bottle-quote").textContent=Bo[i][0],H("bottle-src").textContent="— "+Bo[i][1],H("dlg-bottle").hidden=!1,Ft.showBottle(!1)};H("bottle-close").addEventListener("click",()=>{H("dlg-bottle").hidden=!0,oa(15e4+Math.random()*12e4)});const jf="padoseojae.castle.v1",yu=20*60,Zs=5,cr=yu*Zs,He=(()=>{let i=null;try{i=JSON.parse(localStorage.getItem(jf)||"null")}catch{}return(!i||typeof i.sec!="number"||!Array.isArray(i.stamps))&&(i={sec:0,stamps:[]}),i.stamps=i.stamps.filter(t=>typeof t=="number"&&t>0),i.sec=Math.max(0,Math.min(cr-1,i.sec||0)),i})(),Jf=()=>{try{localStorage.setItem(jf,JSON.stringify(He))}catch{}},Ma=()=>Math.min(Zs,Math.floor(He.sec/yu)),Kf=["맨 모래","모래 더미","둥근 성벽","큰 탑","작은 탑 세 개","지붕과 깃발"];let $s=Ma(),$o=!1;Ft.setCastleLevel($s);function Mu(i){const t=He.sec;He.sec+=i;let e=0;for(;He.sec>=cr;)He.sec-=cr,e++,He.stamps.push(Date.now());if(Jf(),e){$o=!0,$s=Zs,Ft.setCastleLevel(Zs,{animate:!0}),ue.twinkle(),Ft.act("clap"),ge(`모래성을 완성했어요! 🏰 스탬프 ${He.stamps.length}개째`,6e3),setTimeout(()=>Sa(!0),1600);return}const n=Ma();n>Math.floor(t/yu)&&n>0?($o=!1,$s=n,Ft.setCastleLevel(n,{animate:!0}),ue.twinkle(),ge(`모래를 조금 더 쌓았어요. ${Kf[n]} (${n}/${Zs}단계) 🏖️`,5e3)):!$o&&$s!==n&&($s=n,Ft.setCastleLevel(n)),H("dlg-castle")&&!H("dlg-castle").hidden&&Zf()}setInterval(()=>{document.visibilityState==="visible"&&Mu(5)},5e3);const O1=i=>{const t=new Date(i);return`${String(t.getFullYear()).slice(2)}.${t.getMonth()+1}.${t.getDate()}`};function Zf(i){const t=Ma(),e=Math.ceil((cr-He.sec)/60),n=He.stamps.length;H("castle-now").textContent=$o&&t===0?"방금 완성했어요! 다음 모래성은 맨 모래부터 다시 쌓아요":`지금 ${t}/${Zs}단계 · ${Kf[t]}`,H("castle-bar").style.setProperty("--p",(He.sec/cr*100).toFixed(1)+"%"),H("castle-bar").setAttribute("aria-valuenow",String(Math.floor(He.sec/60))),H("castle-left").textContent=`완성까지 ${e}분 더 읽으면 돼요 (20분마다 한 단계)`,H("castle-count").textContent=n?`지금까지 모래성 ${n}개를 완성했어요`:"아직 완성한 모래성이 없어요. 100분을 채우면 첫 스탬프를 찍어요";const s=H("castle-stamps");s.textContent="";const r=Math.max(10,Math.ceil((n+1)/5)*5);for(let o=0;o<r;o++){const a=document.createElement("li");if(o<n){a.className="on"+(i&&o===n-1?" fresh":""),a.innerHTML='<span aria-hidden="true">🏰</span>';const l=document.createElement("small");l.textContent=O1(He.stamps[o]),a.appendChild(l),a.title=`${o+1}번째 모래성 · ${np(He.stamps[o])}`}else a.className="off",a.textContent=String(o+1);s.appendChild(a)}}function Sa(i){Ii(),Zf(i),H("dlg-castle").hidden=!1,i&&ue.shell()}Ft.pick.onCastle=()=>{ue.tick(),Sa(!1)};H("castle-close").addEventListener("click",()=>{H("dlg-castle").hidden=!0});H("jr-castle").addEventListener("click",()=>{H("dlg-journal").hidden=!0,Sa(!1)});window.__castle={add:i=>Mu(i*60),get state(){return{...He,lv:Ma(),shown:$s}},open:()=>Sa(!1)};R1({S:Ft,journal:di,audio:wn,sfx:ue,tip:ge,soundOn:()=>_s});let B1=0;const Ad=["뿅","뀨","꼬륵","챱","*.*","+••+","집게 조심!","사각사각","안녕?","...!","♪","킁"];Ft.pick.onCrab=(i,t,e)=>{var s;_s&&((s=ue.yip)==null||s.call(ue)),!e&&++B1===5&&(Ft.addCrabFriend(),setTimeout(()=>ge("꽃게 친구가 놀러 왔어요 🦀🦀",4e3),600));const n=document.createElement("div");n.className="bubble",n.textContent=Ad[Math.floor(Math.random()*Ad.length)],n.style.left=i+H("c").getBoundingClientRect().left+"px",n.style.top=t+"px",H("app").appendChild(n),setTimeout(()=>n.remove(),1700)};Ft.pick.onShell=i=>{Vr=i,ue.shell(),setTimeout(()=>Yf(Pi[i],!0),380)};Ft.pick.onOther=i=>Yf(i,!1,i.who);H("shell-cancel").addEventListener("click",()=>{H("dlg-shell").hidden=!0});H("shell-del").addEventListener("click",()=>{delete Pi[Vr],xu(),H("dlg-shell").hidden=!0,ge("조개에서 쪽지를 꺼냈어요. 📒 남긴 글에는 그대로 남아 있어요",4500)});H("shell-ok").addEventListener("click",()=>{const i=H("shell-title").value.trim(),t=H("shell-text").value.trim();if(!i&&!t)return ge("책 제목이나 남길 말을 적어 주세요");const e=Pi[Vr],n=(e==null?void 0:e.ref)||(e==null?void 0:e.at)||Date.now();Pi[Vr]={title:i,text:t,at:Date.now(),ref:n},xu(),di.putShell(Vr,{ref:n,title:i,text:t}),ue.shellClose(),H("dlg-shell").hidden=!0,ge("조개 속에 쪽지를 넣었어요. 반짝이는 조개를 누르면 다시 읽을 수 있어요"),jo.saved({title:i,text:t})});var jo=L1({S:Ft,tip:ge,sfx:ue});const Lc=["low","mid","high"];H("btn-quality").textContent=`품질: ${Ft.Q.label}`;H("btn-quality").addEventListener("click",()=>{const i=Lc[(Lc.indexOf(Ft.qName)+1)%Lc.length];let t=!1;try{sessionStorage.setItem("s5q",i),t=!0}catch{}if(t&&!ar.get("quality"))location.reload();else{const e=new URL(location.href);e.searchParams.set("quality",i),location.href=e.toString()}});function Qf(){H("btn-fill").hidden=innerWidth/innerHeight<=Ff+.01}Qf();addEventListener("resize",Qf);var Rd;{const i=matchMedia("(orientation: landscape) and (max-height: 500px)");let t=!1;const e=()=>{ar.get("fill")||(i.matches&&!document.body.classList.contains("fill")?(document.body.classList.add("fill"),t=!0):!i.matches&&t&&(document.body.classList.remove("fill"),t=!1),H("btn-fill").setAttribute("aria-pressed",String(document.body.classList.contains("fill"))),dispatchEvent(new Event("resize")))};(Rd=i.addEventListener)==null||Rd.call(i,"change",e),e()}H("btn-fill").addEventListener("click",()=>{const i=document.body.classList.toggle("fill");H("btn-fill").setAttribute("aria-pressed",String(i)),dispatchEvent(new Event("resize"))});H("hud").hidden=ar.get("hud")!=="1";setInterval(()=>{if(H("hud").hidden)return;const i=Ft.stats();H("hud").textContent=`초당 ${i.fps}장 (상한 ${i.fpsCap}) · 한 장 ${i.workMs}ms
품질 ${sa[i.quality].label} · ${i.size[0]}×${i.size[1]} ×${i.pixelRatio} · 그리기 ${i.calls}회`},500);window.__s5=Ft;window.__ui={music:An,audio:wn,sfx:ue,toggle:mu,notes:()=>Pi,journal:di};const Su="padoseojae.timer.v1";let Sn=null;const tp=i=>{const t=Math.max(0,Math.ceil(i/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function ba(){const i=!!Sn;H("btn-timer").classList.toggle("on",i),H("timer-text").textContent=i?tp(Sn.end-Date.now()):"타이머",H("timer-h").textContent=i?`${Sn.min}분 읽는 중`:"얼마나 읽을까요?",H("timer-mins").hidden=i,H("timer-stop").hidden=!i,H("timer-hint").textContent=i?"타이머를 끄고 그냥 쉴 수도 있어요":"시간이 다 되면 물범이 기지개를 켜고 알려 줘요"}function ep(i){Sn={end:Date.now()+i*6e4/(Number(ar.get("timescale"))>1&&ar.get("fasttimer")?60:1),min:i};try{localStorage.setItem(Su,JSON.stringify(Sn))}catch{}H("dlg-timer").hidden=!0,ba(),mi(!0),ue.tick(),Ft.act("page"),ge(`${i}분 동안 함께 읽어요`)}function aa(i){const t=Sn==null?void 0:Sn.min;Sn=null;try{localStorage.removeItem(Su)}catch{}ba(),i&&(ue.done(),Ft.act("stretch"),setTimeout(()=>Ft.act("clap"),3700),H("toast").textContent=`${t}분 독서 완료 ✓  오늘도 한 장 넘겼어요`,H("toast").hidden=!1,clearTimeout(aa.t),aa.t=setTimeout(()=>{H("toast").hidden=!0},12e3))}try{const i=JSON.parse(localStorage.getItem(Su)||"null");i&&i.end>Date.now()&&(Sn=i)}catch{}H("btn-timer").addEventListener("click",()=>{Ii(),ba(),H("dlg-timer").hidden=!1,ue.tick()});document.querySelectorAll("[data-min]").forEach(i=>i.addEventListener("click",()=>ep(+i.dataset.min)));H("timer-stop").addEventListener("click",()=>{aa(!1),H("dlg-timer").hidden=!0,ge("타이머를 껐어요")});H("timer-close").addEventListener("click",()=>{H("dlg-timer").hidden=!0});H("toast").addEventListener("click",()=>{H("toast").hidden=!0});setInterval(()=>{Sn&&(Date.now()>=Sn.end?aa(!0):H("timer-text").textContent=tp(Sn.end-Date.now()))},500);ba();window.__timer={start:ep,finish:()=>{Sn&&(Sn.end=Date.now()-1)}};setTimeout(()=>{Ft.view==="seat"&&ge("반짝이는 조개를 누르면 쪽지를 남길 수 있어요 · 오른쪽에서 동작을 골라 보세요",5500)},1800);const k1={sand:"✍️ 모래글씨",shell:"🐚 조개 쪽지",wish:"🌠 소원",quote:"📓 옮겨 적은 구절"};let Jo="all";const np=i=>{const t=new Date(i);return`${t.getFullYear()}.${t.getMonth()+1}.${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`};function wa(){var n;const i=di.all.reverse(),t=i.filter(s=>Jo==="all"||s.kind===Jo);H("jr-count").textContent=i.length?`모두 ${i.length}개 · 이 기기(브라우저)에 저장돼요`:"",document.querySelectorAll("[data-jf]").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.jf===Jo)));const e=H("jr-list");if(e.textContent="",!t.length){const s=document.createElement("li");s.className="empty",s.textContent=i.length?"이 종류로 남긴 글은 아직 없어요":"아직 남긴 글이 없어요. 모래글씨나 조개 쪽지를 남겨 보세요",e.appendChild(s);return}for(const s of t){const r=document.createElement("li"),o=document.createElement("div");if(o.className="jr-head",o.textContent=`${k1[s.kind]} · ${np(s.at)}`,r.appendChild(o),s.kind==="sand"&&s.strokes){const c=document.createElement("canvas");c.width=360,c.height=120,c.className="jr-sand",pu(c.getContext("2d"),360,120,fu(s.strokes,"#000",360,120)),r.appendChild(c)}else{if(s.title){const c=document.createElement("b");c.textContent=`『${s.title}』`,r.appendChild(c)}if(s.text){const c=document.createElement("p");(n=s.marks)!=null&&n.length?Uf(c,s.text,s.marks):c.textContent=s.text,r.appendChild(c)}if(s.src){const c=document.createElement("p");c.className="jr-src",c.textContent="— "+s.src,r.appendChild(c)}}const a=document.createElement("div");if(a.className="jr-btns",s.kind==="sand"){const c=document.createElement("button");c.type="button",c.textContent="다시 모래에 새기기",c.onclick=async()=>{const u=s.strokes?{strokes:s.strokes}:{text:s.text,font:s.font};await _a(Xn.find(h=>h.id===s.font)||Xn[0],s.text||"가"),H("dlg-journal").hidden=!0,Ft.view!=="seat"&&Ft.setView("seat"),mi(!0),Ft.act("write"),Ft.writeSand(u,{delay:.75});try{localStorage.setItem(_u,JSON.stringify(u))}catch{}},a.appendChild(c)}const l=document.createElement("button");l.type="button",l.textContent="지우기",l.className="jr-del",l.onclick=()=>{l.dataset.sure?(di.remove(s.id),wa()):(l.dataset.sure="1",l.textContent="정말 지울까요?",setTimeout(()=>{l.isConnected&&(delete l.dataset.sure,l.textContent="지우기")},3e3))},a.appendChild(l),r.appendChild(a),e.appendChild(r)}}function z1(i){if(!i||!Array.isArray(i.stamps))return;const t=new Set(He.stamps);for(const e of i.stamps)typeof e=="number"&&e>0&&!t.has(e)&&(He.stamps.push(e),t.add(e));He.stamps.sort((e,n)=>e-n),typeof i.sec=="number"&&i.sec>He.sec&&i.sec<cr&&(He.sec=i.sec),Jf(),Mu(0)}H("act-journal").addEventListener("click",()=>{Ii(),ue.tick(),wa(),H("dlg-journal").hidden=!1});H("jr-close").addEventListener("click",()=>{H("dlg-journal").hidden=!0});document.querySelectorAll("[data-jf]").forEach(i=>i.addEventListener("click",()=>{Jo=i.dataset.jf,wa()}));H("jr-export").addEventListener("click",()=>{if(!di.all.length&&!He.stamps.length)return ge("아직 내보낼 글이 없어요");di.exportFile({castle:He}),ge("남긴 글을 파일로 저장했어요. 다른 기기에서 불러올 수 있어요",4500)});H("jr-import").addEventListener("click",()=>H("jr-file").click());H("jr-file").addEventListener("change",async()=>{const i=H("jr-file").files[0];if(H("jr-file").value="",!!i)try{const t=await di.importFile(i,e=>z1(e==null?void 0:e.castle));wa(),ge(t?`남긴 글 ${t}개를 불러왔어요`:"새로 불러올 글이 없어요 (이미 모두 있어요)",4e3)}catch{ge("이 파일은 불러올 수 없어요. 파도서재에서 내보낸 파일인지 확인해 주세요",5e3)}});
