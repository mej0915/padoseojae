(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pu="170",l0=0,Mh=1,u0=2,_f=1,xf=2,Li=3,Bi=0,Tn=1,Ge=2,ns=0,Ts=1,jn=2,Sh=3,bh=4,yf=5,Di=100,h0=101,Mf=102,d0=103,f0=104,p0=200,pl=201,m0=202,g0=203,ml=204,gl=205,v0=206,_0=207,x0=208,y0=209,M0=210,S0=211,b0=212,w0=213,E0=214,vl=0,_l=1,xl=2,pr=3,yl=4,Ml=5,Sl=6,bl=7,Sf=0,T0=1,A0=2,is=0,C0=1,R0=2,P0=3,I0=4,L0=5,D0=6,N0=7,wh="attached",U0="detached",bf=300,mr=301,gr=302,wl=303,El=304,Fo=306,ki=1e3,ws=1001,Tl=1002,Vn=1003,F0=1004,Aa=1005,Fn=1006,gc=1007,Es=1008,ci=1009,wf=1010,Ef=1011,aa=1012,mu=1013,Cs=1014,fi=1015,br=1016,gu=1017,vu=1018,vr=1020,Tf=35902,Af=1021,Cf=1022,Kn=1023,Rf=1024,Pf=1025,hr=1026,_r=1027,_u=1028,xu=1029,If=1030,yu=1031,Mu=1033,fo=33776,po=33777,mo=33778,go=33779,Al=35840,Cl=35841,Rl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,kl=37813,zl=37814,Vl=37815,Gl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,vo=36492,$l=36494,jl=36495,Lf=36283,Jl=36284,Kl=36285,Zl=36286,Df=2200,O0=2201,B0=2202,wo=2300,Ql=2301,vc=2302,rr=2400,ar=2401,Eo=2402,Su=2500,bu=2501,k0=3200,z0=3201,Nf=0,V0=1,ts="",De="srgb",wr="srgb-linear",Oo="linear",ke="srgb",zs=7680,Eh=519,G0=512,H0=513,W0=514,Uf=515,X0=516,q0=517,Y0=518,$0=519,tu=35044,Th="300 es",Ni=2e3,To=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ah=1234567;const ta=Math.PI/180,oa=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function wu(i,t){return(i%t+t)%t}function j0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function J0(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function K0(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function Z0(i,t=1){return t-Math.abs(wu(i,t*2)-t)}function Q0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function em(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nm(i,t){return i+Math.random()*(t-i)}function im(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(Ah=i);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rm(i){return i*ta}function am(i){return i*oa}function om(i){return(i&i-1)===0&&i!==0}function cm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function um(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const tn={DEG2RAD:ta,RAD2DEG:oa,generateUUID:Zn,clamp:an,euclideanModulo:wu,mapLinear:j0,inverseLerp:J0,lerp:ea,damp:K0,pingpong:Z0,smoothstep:Q0,smootherstep:tm,randInt:em,randFloat:nm,randFloatSpread:im,seededRandom:sm,degToRad:rm,radToDeg:am,isPowerOfTwo:om,ceilPowerOfTwo:cm,floorPowerOfTwo:lm,setQuaternionFromProperEuler:um,normalize:Oe,denormalize:ai};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,s,r,a,o,l,c){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],A=s[2],E=s[5],b=s[8];return r[0]=a*v+o*x+l*A,r[3]=a*m+o*_+l*E,r[6]=a*p+o*y+l*b,r[1]=c*v+u*x+h*A,r[4]=c*m+u*_+h*E,r[7]=c*p+u*y+h*b,r[2]=d*v+f*x+g*A,r[5]=d*m+f*_+g*E,r[8]=d*p+f*y+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_c.makeScale(t,e)),this}rotate(t){return this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _c=new de;function Ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hm(){const i=ca("canvas");return i.style.display="block",i}const Ch={};function Kr(i){i in Ch||(Ch[i]=!0,console.warn(i))}function dm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function fm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ke&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ke&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ts?Oo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Rh=[.64,.33,.3,.6,.15,.06],Ph=[.2126,.7152,.0722],Ih=[.3127,.329],Lh=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[wr]:{primaries:Rh,whitePoint:Ih,transfer:Oo,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:Ph,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:Rh,whitePoint:Ih,transfer:ke,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:Ph,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});let Vs;class mm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=ca("canvas")),Vs.width=t.width,Vs.height=t.height;const n=Vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=ca("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gm=0;class Of{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?mm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vm=0;class mn extends Is{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,n=ws,s=ws,r=Fn,a=Es,o=Kn,l=ci,c=mn.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Zn(),this.name="",this.source=new Of(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=bf;mn.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(f+1)/2,A=(p+1)/2,E=(u+d)/4,b=(h+v)/4,R=(g+m)/4;return _>y&&_>A?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=b/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=b/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _m extends Is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Of(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vi extends _m{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bf extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xm extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-o;const p=l*d+c*f+u*g+h*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const A=Math.sqrt(_),E=Math.atan2(A,p*x);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}const y=o*x;if(l=l*m+d*y,c=c*m+f*y,u=u*m+g*y,h=h*m+v*y,m===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yc=new L,Nh=new mi;class as{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),Ra.subVectors(this.max,Fr),Gs.subVectors(t.a,Fr),Hs.subVectors(t.b,Fr),Ws.subVectors(t.c,Fr),qi.subVectors(Hs,Gs),Yi.subVectors(Ws,Hs),ds.subVectors(Gs,Ws);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return!Mc(e,Gs,Hs,Ws,Ra)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,Gs,Hs,Ws,Ra))?!1:(Pa.crossVectors(qi,Yi),e=[Pa.x,Pa.y,Pa.z],Mc(e,Gs,Hs,Ws,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new L,new L,new L,new L,new L,new L,new L,new L],ni=new L,Ca=new as,Gs=new L,Hs=new L,Ws=new L,qi=new L,Yi=new L,ds=new L,Fr=new L,Ra=new L,Pa=new L,fs=new L;function Mc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);const o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const ym=new as,Or=new L,Sc=new L;class Er{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);const e=Or.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Sc)),this.expandByPoint(Or.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new L,bc=new L,Ia=new L,$i=new L,wc=new L,La=new L,Ec=new L;class Bo{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bc.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),$i.copy(this.origin).sub(bc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ia),o=$i.dot(this.direction),l=-$i.dot(Ia),c=$i.lengthSq(),u=Math.abs(1-a*a);let h,d,f,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bc).addScaledVector(Ia,d),f}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);const n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){wc.subVectors(e,t),La.subVectors(n,t),Ec.crossVectors(wc,La);let a=this.direction.dot(Ec),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$i.subVectors(this.origin,t);const l=o*this.direction.dot(La.crossVectors($i,La));if(l<0)return null;const c=o*this.direction.dot(wc.cross($i));if(c<0||l+c>a)return null;const u=-o*$i.dot(Ec);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m)}set(t,e,n,s,r,a,o,l,c,u,h,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,v=c*h;e[0]=d-v*o,e[4]=-a*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*u,f=a*h,g=o*u,v=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mm,t,Sm)}lookAt(t,e,n){const s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ji.crossVectors(n,Bn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ji.crossVectors(n,Bn)),ji.normalize(),Da.crossVectors(Bn,ji),s[0]=ji.x,s[4]=Da.x,s[8]=Bn.x,s[1]=ji.y,s[5]=Da.y,s[9]=Bn.y,s[2]=ji.z,s[6]=Da.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],A=n[15],E=s[0],b=s[4],R=s[8],S=s[12],M=s[1],C=s[5],U=s[9],N=s[13],X=s[2],B=s[6],Y=s[10],k=s[14],O=s[3],tt=s[7],st=s[11],lt=s[15];return r[0]=a*E+o*M+l*X+c*O,r[4]=a*b+o*C+l*B+c*tt,r[8]=a*R+o*U+l*Y+c*st,r[12]=a*S+o*N+l*k+c*lt,r[1]=u*E+h*M+d*X+f*O,r[5]=u*b+h*C+d*B+f*tt,r[9]=u*R+h*U+d*Y+f*st,r[13]=u*S+h*N+d*k+f*lt,r[2]=g*E+v*M+m*X+p*O,r[6]=g*b+v*C+m*B+p*tt,r[10]=g*R+v*U+m*Y+p*st,r[14]=g*S+v*N+m*k+p*lt,r[3]=x*E+_*M+y*X+A*O,r[7]=x*b+_*C+y*B+A*tt,r[11]=x*R+_*U+y*Y+A*st,r[15]=x*S+_*N+y*k+A*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*o*d+n*c*d+s*o*f-n*l*f)+v*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*u-r*l*u)+m*(+e*c*h-e*o*f-r*a*h+n*a*f+r*o*u-n*c*u)+p*(-s*o*u-e*l*h+e*o*d+s*a*h-n*a*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=h*m*c-v*d*c+v*l*f-o*m*f-h*l*p+o*d*p,_=g*d*c-u*m*c-g*l*f+a*m*f+u*l*p-a*d*p,y=u*v*c-g*h*c+g*o*f-a*v*f-u*o*p+a*h*p,A=g*h*l-u*v*l-g*o*d+a*v*d+u*o*m-a*h*m,E=e*x+n*_+s*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=x*b,t[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*b,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*b,t[3]=(h*l*r-o*d*r-h*s*c+n*d*c+o*s*f-n*l*f)*b,t[4]=_*b,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*b,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*b,t[7]=(a*d*r-u*l*r+u*s*c-e*d*c-a*s*f+e*l*f)*b,t[8]=y*b,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*p-e*h*p)*b,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*b,t[11]=(u*o*r-a*h*r-u*n*c+e*h*c+a*n*f-e*o*f)*b,t[12]=A*b,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*m+e*h*m)*b,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*b,t[15]=(a*h*s-u*o*s+u*n*l-e*h*l-a*n*d+e*o*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,g=r*h,v=a*u,m=a*h,p=o*h,x=l*c,_=l*u,y=l*h,A=n.x,E=n.y,b=n.z;return s[0]=(1-(v+p))*A,s[1]=(f+y)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+_)*b,s[9]=(m-x)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Xs.set(s[0],s[1],s[2]).length();const a=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);const c=1/r,u=1/a,h=1/o;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ni){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(o===Ni)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===To)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ni){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(a-r),d=(e+t)*c,f=(n+s)*u;let g,v;if(o===Ni)g=(a+r)*h,v=-2*h;else if(o===To)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xs=new L,ii=new xe,Mm=new L(0,0,0),Sm=new L(1,1,1),ji=new L,Da=new L,Bn=new L,Uh=new xe,Fh=new mi;class _i{constructor(t=0,e=0,n=0,s=_i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_i.DEFAULT_ORDER="XYZ";class Eu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bm=0;const Oh=new L,qs=new mi,Ri=new xe,Na=new L,Br=new L,wm=new L,Em=new mi,Bh=new L(1,0,0),kh=new L(0,1,0),zh=new L(0,0,1),Vh={type:"added"},Tm={type:"removed"},Ys={type:"childadded",child:null},Tc={type:"childremoved",child:null};class Je extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Je.DEFAULT_UP.clone();const t=new L,e=new _i,n=new mi,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new de}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Bh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(zh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Na.copy(t):Na.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Br,Na,this.up):Ri.lookAt(Na,Br,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Ri),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,wm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new L,Pi=new L,Ac=new L,Ii=new L,$s=new L,js=new L,Gh=new L,Cc=new L,Rc=new L,Pc=new L,Ic=new Re,Lc=new Re,Dc=new Re;class Jn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Pi.subVectors(n,e),Ac.subVectors(t,e);const a=si.dot(si),o=si.dot(Pi),l=si.dot(Ac),c=Pi.dot(Pi),u=Pi.dot(Ac),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,n),Dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Pi.subVectors(t,e),si.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),si.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;$s.subVectors(s,n),js.subVectors(r,n),Cc.subVectors(t,n);const l=$s.dot(Cc),c=js.dot(Cc);if(l<=0&&c<=0)return e.copy(n);Rc.subVectors(t,s);const u=$s.dot(Rc),h=js.dot(Rc);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector($s,a);Pc.subVectors(t,r);const f=$s.dot(Pc),g=js.dot(Pc);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(js,o);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Gh.subVectors(r,s),o=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Gh,o);const p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector($s,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=wu(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nc(a,r,t+1/3),this.g=Nc(a,r,t),this.b=Nc(a,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Ae.fromWorkingColorSpace(bn.copy(this),t),Math.round(an(bn.r*255,0,255))*65536+Math.round(an(bn.g*255,0,255))*256+Math.round(an(bn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(bn.copy(this),e);const n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=De){Ae.fromWorkingColorSpace(bn.copy(this),t);const e=bn.r,n=bn.g,s=bn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Ua);const n=ea(Ji.h,Ua.h,e),s=ea(Ji.s,Ua.s,e),r=ea(Ji.l,Ua.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new se;se.NAMES=kf;let Am=0;class cs extends Is{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Zn(),this.name="",this.blending=Ts,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends cs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Qe=new L,Fa=new ht;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tu&&(t.usage=this.usage),t}}class Tu extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class zf extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Cm=0;const Yn=new xe,Uc=new Je,Js=new L,kn=new as,kr=new as,rn=new L;class He extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ff(t)?zf:Tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(kn.min,kr.min),kn.expandByPoint(rn),rn.addVectors(kn.max,kr.max),kn.expandByPoint(rn)):(kn.expandByPoint(kr.min),kn.expandByPoint(kr.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)rn.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),rn.add(Js)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;const c=new L,u=new L,h=new L,d=new ht,f=new ht,g=new ht,v=new L,m=new L;function p(R,S,M){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(C),o[R].add(v),o[S].add(v),o[M].add(v),l[R].add(m),l[S].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const M=x[R],C=M.start,U=M.count;for(let N=C,X=C+U;N<X;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const _=new L,y=new L,A=new L,E=new L;function b(R){A.fromBufferAttribute(s,R),E.copy(A);const S=o[R];_.copy(S),_.sub(A.multiplyScalar(A.dot(S))).normalize(),y.crossVectors(E,S);const C=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,S=x.length;R<S;++R){const M=x[R],C=M.start,U=M.count;for(let N=C,X=C+U;N<X;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new en(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new xe,ps=new Bo,Oa=new Er,Wh=new L,Ba=new L,ka=new L,za=new L,Fc=new L,Va=new L,Xh=new L,Ga=new L;class it extends Je{constructor(t=new He,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Fc.fromBufferAttribute(h,t),a?Va.addScaledVector(Fc,u):Va.addScaledVector(Fc.sub(e),u))}e.add(Va)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Oa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Oa,Wh)===null||ps.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,A=_;y<A;y+=3){const E=o.getX(y),b=o.getX(y+1),R=o.getX(y+2);s=Ha(this,p,t,n,c,u,h,E,b,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Ha(this,a,t,n,c,u,h,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,A=_;y<A;y+=3){const E=y,b=y+1,R=y+2;s=Ha(this,p,t,n,c,u,h,E,b,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,_=m+1,y=m+2;s=Ha(this,a,t,n,c,u,h,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Rm(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:i}}function Ha(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ba),i.getVertexPosition(l,ka),i.getVertexPosition(c,za);const u=Rm(i,t,e,n,Ba,ka,za,Xh);if(u){const h=new L;Jn.getBarycoord(Xh,Ba,ka,za,h),s&&(u.uv=Jn.getInterpolatedAttribute(s,o,l,c,h,new ht)),r&&(u.uv1=Jn.getInterpolatedAttribute(r,o,l,c,h,new ht)),a&&(u.normal=Jn.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};Jn.getNormal(Ba,ka,za,d.normal),u.face=d,u.barycoord=h}return u}class Ke extends He{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(h,2));function g(v,m,p,x,_,y,A,E,b,R,S){const M=y/b,C=A/R,U=y/2,N=A/2,X=E/2,B=b+1,Y=R+1;let k=0,O=0;const tt=new L;for(let st=0;st<Y;st++){const lt=st*C-N;for(let at=0;at<B;at++){const St=at*M-U;tt[v]=St*x,tt[m]=lt*_,tt[p]=X,c.push(tt.x,tt.y,tt.z),tt[v]=0,tt[m]=0,tt[p]=E>0?1:-1,u.push(tt.x,tt.y,tt.z),h.push(at/b),h.push(1-st/R),k+=1}}for(let st=0;st<R;st++)for(let lt=0;lt<b;lt++){const at=d+lt+B*st,St=d+lt+B*(st+1),G=d+(lt+1)+B*(st+1),et=d+(lt+1)+B*st;l.push(at,St,et),l.push(St,G,et),O+=6}o.addGroup(f,O,S),f+=O,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Rn(i){const t={};for(let e=0;e<i.length;e++){const n=xr(i[e]);for(const s in n)t[s]=n[s]}return t}function Pm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Im={clone:xr,merge:Rn};var Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends cs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Gf extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new L,qh=new ht,Yh=new ht;class Pn extends Gf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Yh),e.subVectors(Yh,qh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ks=-90,Zs=1;class Nm extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Pn(Ks,Zs,t,e);s.layers=this.layers,this.add(s);const r=new Pn(Ks,Zs,t,e);r.layers=this.layers,this.add(r);const a=new Pn(Ks,Zs,t,e);a.layers=this.layers,this.add(a);const o=new Pn(Ks,Zs,t,e);o.layers=this.layers,this.add(o);const l=new Pn(Ks,Zs,t,e);l.layers=this.layers,this.add(l);const c=new Pn(Ks,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hf extends mn{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Um extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ns});r.uniforms.tEquirect.value=e;const a=new it(s,r),o=e.minFilter;return e.minFilter===Es&&(e.minFilter=Fn),new Nm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Oc=new L,Fm=new L,Om=new de;class Qi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Oc.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Oc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Om.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ms=new Er,Wa=new L;class Au{constructor(t=new Qi,e=new Qi,n=new Qi,s=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+a,d+u,m+g,y+x).normalize(),n[3].setComponents(l-a,d-u,m-g,y-x).normalize(),n[4].setComponents(l-o,d-h,m-v,y-_).normalize(),e===Ni)n[5].setComponents(l+o,d+h,m+v,y+_).normalize();else if(e===To)n[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Wa.x=s.normal.x>0?t.max.x:t.min.x,Wa.y=s.normal.y>0?t.max.y:t.min.y,Wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bm(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class qe extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){const x=p*d-a;for(let _=0;_<c;_++){const y=_*h-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const _=x+c*p,y=x+c*(p+1),A=x+1+c*(p+1),E=x+1+c*p;f.push(_,y,E),f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.widthSegments,t.heightSegments)}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,Bg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ov=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`#include <common>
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
}`,Xv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Yv=`#define DISTANCE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,c_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,h_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:km,alphahash_pars_fragment:zm,alphamap_fragment:Vm,alphamap_pars_fragment:Gm,alphatest_fragment:Hm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:$m,begin_vertex:jm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:Zm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:cg,cube_uv_reflection_fragment:lg,defaultnormal_vertex:ug,displacementmap_pars_vertex:hg,displacementmap_vertex:dg,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:vg,envmap_common_pars_fragment:_g,envmap_pars_fragment:xg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:Mg,fog_vertex:Sg,fog_pars_vertex:bg,fog_fragment:wg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:zg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:$g,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:Zg,morphnormal_vertex:Qg,morphtarget_pars_vertex:tv,morphtarget_vertex:ev,normal_fragment_begin:nv,normal_fragment_maps:iv,normal_pars_fragment:sv,normal_pars_vertex:rv,normal_vertex:av,normalmap_pars_fragment:ov,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:hv,opaque_fragment:dv,packing:fv,premultiplied_alpha_fragment:pv,project_vertex:mv,dithering_fragment:gv,dithering_pars_fragment:vv,roughnessmap_fragment:_v,roughnessmap_pars_fragment:xv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:Mv,shadowmap_vertex:Sv,shadowmask_pars_fragment:bv,skinbase_vertex:wv,skinning_pars_vertex:Ev,skinning_vertex:Tv,skinnormal_vertex:Av,specularmap_fragment:Cv,specularmap_pars_fragment:Rv,tonemapping_fragment:Pv,tonemapping_pars_fragment:Iv,transmission_fragment:Lv,transmission_pars_fragment:Dv,uv_pars_fragment:Nv,uv_pars_vertex:Uv,uv_vertex:Fv,worldpos_vertex:Ov,background_vert:Bv,background_frag:kv,backgroundCube_vert:zv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Hv,depth_vert:Wv,depth_frag:Xv,distanceRGBA_vert:qv,distanceRGBA_frag:Yv,equirect_vert:$v,equirect_frag:jv,linedashed_vert:Jv,linedashed_frag:Kv,meshbasic_vert:Zv,meshbasic_frag:Qv,meshlambert_vert:t_,meshlambert_frag:e_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:c_,meshphysical_frag:l_,meshtoon_vert:u_,meshtoon_frag:h_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:v_},It={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},di={basic:{uniforms:Rn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Rn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Rn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Rn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Rn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new se(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Rn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Rn([It.points,It.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Rn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Rn([It.common,It.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Rn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Rn([It.sprite,It.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Rn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Rn([It.lights,It.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};di.physical={uniforms:Rn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const Xa={r:0,b:0,g:0},gs=new _i,__=new xe;function x_(i,t,e,n,s,r,a){const o=new se(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const y=g(_);y&&(y.isCubeTexture||y.mapping===Fo)?(u===void 0&&(u=new it(new Ke(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:xr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(gs)),u.material.toneMapped=Ae.getTransfer(y.colorSpace)!==ke,(h!==y||d!==y.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new it(new qe(2,2),new On({name:"BackgroundMaterial",uniforms:xr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ae.getTransfer(y.colorSpace)!==ke,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Xa,Vf(i)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function y_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(M,C,U,N,X){let B=!1;const Y=h(N,U,C);r!==Y&&(r=Y,c(r.object)),B=f(M,N,U,X),B&&g(M,N,U,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(M,C,U,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,U){const N=U.wireframe===!0;let X=n[M.id];X===void 0&&(X={},n[M.id]=X);let B=X[C.id];B===void 0&&(B={},X[C.id]=B);let Y=B[N];return Y===void 0&&(Y=d(l()),B[N]=Y),Y}function d(M){const C=[],U=[],N=[];for(let X=0;X<e;X++)C[X]=0,U[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,C,U,N){const X=r.attributes,B=C.attributes;let Y=0;const k=U.getAttributes();for(const O in k)if(k[O].location>=0){const st=X[O];let lt=B[O];if(lt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function g(M,C,U,N){const X={},B=C.attributes;let Y=0;const k=U.getAttributes();for(const O in k)if(k[O].location>=0){let st=B[O];st===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));const lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),X[O]=lt,Y++}r.attributes=X,r.attributesNum=Y,r.index=N}function v(){const M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const U=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;U[M]=1,N[M]===0&&(i.enableVertexAttribArray(M),N[M]=1),X[M]!==C&&(i.vertexAttribDivisor(M,C),X[M]=C)}function x(){const M=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==M[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function _(M,C,U,N,X,B,Y){Y===!0?i.vertexAttribIPointer(M,C,U,X,B):i.vertexAttribPointer(M,C,U,N,X,B)}function y(M,C,U,N){v();const X=N.attributes,B=U.getAttributes(),Y=C.defaultAttributeValues;for(const k in B){const O=B[k];if(O.location>=0){let tt=X[k];if(tt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(tt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(tt=M.instanceColor)),tt!==void 0){const st=tt.normalized,lt=tt.itemSize,at=t.get(tt);if(at===void 0)continue;const St=at.buffer,G=at.type,et=at.bytesPerElement,_t=G===i.INT||G===i.UNSIGNED_INT||tt.gpuType===mu;if(tt.isInterleavedBufferAttribute){const vt=tt.data,Ut=vt.stride,rt=tt.offset;if(vt.isInstancedInterleavedBuffer){for(let gt=0;gt<O.locationSize;gt++)p(O.location+gt,vt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let gt=0;gt<O.locationSize;gt++)m(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let gt=0;gt<O.locationSize;gt++)_(O.location+gt,lt/O.locationSize,G,st,Ut*et,(rt+lt/O.locationSize*gt)*et,_t)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<O.locationSize;vt++)p(O.location+vt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<O.locationSize;vt++)m(O.location+vt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let vt=0;vt<O.locationSize;vt++)_(O.location+vt,lt/O.locationSize,G,st,lt*et,lt/O.locationSize*vt*et,_t)}}else if(Y!==void 0){const st=Y[k];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(O.location,st);break;case 3:i.vertexAttrib3fv(O.location,st);break;case 4:i.vertexAttrib4fv(O.location,st);break;default:i.vertexAttrib1fv(O.location,st)}}}}x()}function A(){R();for(const M in n){const C=n[M];for(const U in C){const N=C[U];for(const X in N)u(N[X].object),delete N[X];delete C[U]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const U in C){const N=C[U];for(const X in N)u(N[X].object),delete N[X];delete C[U]}delete n[M.id]}function b(M){for(const C in n){const U=n[C];if(U[M.id]===void 0)continue;const N=U[M.id];for(const X in N)u(N[X].object),delete N[X];delete U[M.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function M_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function S_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Kn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const R=b===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==fi&&!R)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function b_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qi,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,_=x*4;let y=p.clippingState||null;l.value=y,y=u(g,d,_,f);for(let A=0;A!==_;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function w_(i){let t=new WeakMap;function e(a,o){return o===wl?a.mapping=mr:o===El&&(a.mapping=gr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===wl||o===El)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Um(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ko extends Gf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const or=4,$h=[.125,.215,.35,.446,.526,.582],Ss=20,Bc=new ko,jh=new se;let kc=null,zc=0,Vc=0,Gc=!1;const Ms=(1+Math.sqrt(5))/2,Qs=1/Ms,Jh=[new L(-Ms,Qs,0),new L(Ms,Qs,0),new L(-Qs,0,Ms),new L(Qs,0,Ms),new L(0,Ms,-Qs),new L(0,Ms,Qs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,zc,Vc),this._renderer.xr.enabled=Gc,t.scissorTest=!1,qa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:br,format:Kn,colorSpace:wr,depthBuffer:!1},s=Zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=T_(r,t,e)}return s}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,n,s){const o=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(jh),u.toneMapping=is,u.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new it(new Ke,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(jh),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;qa(s,x*_,p>2?_:0,_,_),u.setRenderTarget(s),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;qa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Bc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new it(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ss-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ss;m>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ss}`);const p=[];let x=0;for(let b=0;b<Ss;++b){const R=b/v,S=Math.exp(-R*R/2);p.push(S),b===0?x+=S:b<m&&(x+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const y=this._sizeLods[s],A=3*y*(s>_-or?s-_+or:0),E=4*(this._cubeSize-y);qa(e,A,E,3*y,2*y),l.setRenderTarget(e),l.render(h,Bc)}}function E_(i){const t=[],e=[],n=[];let s=i;const r=i-or+1+$h.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-or?l=$h[a-i+or-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){const b=E%3*2/3-1,R=E>2?0:-1,S=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];x.set(S,v*g*E),_.set(d,m*g*E);const M=[E,E,E,E,E,E];y.set(M,p*g*E)}const A=new He;A.setAttribute("position",new en(x,v)),A.setAttribute("uv",new en(_,m)),A.setAttribute("faceIndex",new en(y,p)),t.push(A),s>or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zh(i,t,e){const n=new vi(i,t,e);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function T_(i,t,e){const n=new Float32Array(Ss),s=new L(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Qh(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cu(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function td(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Cu(){return`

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
	`}function A_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===wl||l===El,u=l===mr||l===gr;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Kh(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new Kh(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function C_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,t,e,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,g=h.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){const A=x[_+0],E=x[_+1],b=x[_+2];d.push(A,E,E,b,b,A)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const A=_+0,E=_+1,b=_+2;d.push(A,E,E,b,b,A)}}else return;const m=new(Ff(d)?zf:Tu)(d,1);m.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function P_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function I_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L_(i,t,e){const n=new WeakMap,s=new Re;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let A=o.attributes.position.count*y,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const b=new Float32Array(A*E*4*h),R=new Bf(b,A,E,h);R.type=fi,R.needsUpdate=!0;const S=y*4;for(let C=0;C<h;C++){const U=p[C],N=x[C],X=_[C],B=A*E*4*C;for(let Y=0;Y<U.count;Y++){const k=Y*S;g===!0&&(s.fromBufferAttribute(U,Y),b[B+k+0]=s.x,b[B+k+1]=s.y,b[B+k+2]=s.z,b[B+k+3]=0),v===!0&&(s.fromBufferAttribute(N,Y),b[B+k+4]=s.x,b[B+k+5]=s.y,b[B+k+6]=s.z,b[B+k+7]=0),m===!0&&(s.fromBufferAttribute(X,Y),b[B+k+8]=s.x,b[B+k+9]=s.y,b[B+k+10]=s.z,b[B+k+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new ht(A,E)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function D_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Xf extends mn{constructor(t,e,n,s,r,a,o,l,c,u=hr){if(u!==hr&&u!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===hr&&(n=Cs),n===void 0&&u===_r&&(n=vr),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Vn,this.minFilter=l!==void 0?l:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const qf=new mn,ed=new Xf(1,1),Yf=new Bf,$f=new xm,jf=new Hf,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zo(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function F_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function O_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function B_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),sn(e,n)}}function k_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),sn(e,n)}}function z_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),sn(e,n)}}function V_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function H_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function W_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function X_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function q_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function Y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function $_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function j_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ed.compareFunction=Uf,r=ed):r=qf,e.setTexture2D(t||r,s)}function J_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$f,s)}function K_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jf,s)}function Z_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function Q_(i){switch(i){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return k_;case 35676:return z_;case 5124:case 35670:return V_;case 35667:case 35671:return G_;case 35668:case 35672:return H_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Z_}}function tx(i,t){i.uniform1fv(this.addr,t)}function ex(i,t){const e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function nx(i,t){const e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function ix(i,t){const e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function sx(i,t){const e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rx(i,t){const e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ax(i,t){const e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ox(i,t){i.uniform1iv(this.addr,t)}function cx(i,t){i.uniform2iv(this.addr,t)}function lx(i,t){i.uniform3iv(this.addr,t)}function ux(i,t){i.uniform4iv(this.addr,t)}function hx(i,t){i.uniform1uiv(this.addr,t)}function dx(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function px(i,t){i.uniform4uiv(this.addr,t)}function mx(i,t,e){const n=this.cache,s=t.length,r=zo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||qf,r[a])}function gx(i,t,e){const n=this.cache,s=t.length,r=zo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$f,r[a])}function vx(i,t,e){const n=this.cache,s=t.length,r=zo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jf,r[a])}function _x(i,t,e){const n=this.cache,s=t.length,r=zo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yf,r[a])}function xx(i){switch(i){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return ux;case 5125:return hx;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}class yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Q_(e.type)}}class Mx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xx(e.type)}}class Sx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Hc=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){const n=i.name,s=n.length;for(Hc.lastIndex=0;;){const r=Hc.exec(n),a=Hc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new yx(o,i,t):new Mx(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Sx(o),od(e,h)),e=h}}}class _o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);bx(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function cd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const wx=37297;let Ex=0;function Tx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ld=new de;function Ax(i){Ae._getMatrix(ld,Ae.workingColorSpace,i);const t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Oo:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ud(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Tx(i.getShaderSource(t),a)}else return s}function Cx(i,t){const e=Ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rx(i,t){let e;switch(t){case C0:e="Linear";break;case R0:e="Reinhard";break;case P0:e="Cineon";break;case I0:e="ACESFilmic";break;case D0:e="AgX";break;case N0:e="Neutral";break;case L0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ya=new L;function Px(){Ae.getLuminanceCoefficients(Ya);const i=Ya.x.toFixed(4),t=Ya.y.toFixed(4),e=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function Lx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zr(i){return i!==""}function hd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(Nx,Fx)}const Ux=new Map;function Fx(i,t){let e=pe[t];if(e===void 0){const n=Ux.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return eu(e)}const Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function kx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case Fo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function Gx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sf:t="ENVMAP_BLENDING_MULTIPLY";break;case T0:t="ENVMAP_BLENDING_MIX";break;case A0:t="ENVMAP_BLENDING_ADD";break}return t}function Hx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=kx(e),c=zx(e),u=Vx(e),h=Gx(e),d=Hx(e),f=Ix(e),g=Lx(r),v=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?pe.tonemapping_pars_fragment:"",e.toneMapping!==is?Rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Cx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=eu(a),a=hd(a,e),a=dd(a,e),o=eu(o),o=hd(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=x+m+a,y=x+p+o,A=cd(s,s.VERTEX_SHADER,_),E=cd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,A),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(A).trim(),X=s.getShaderInfoLog(E).trim();let B=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,E);else{const k=ud(s,A,"vertex"),O=ud(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+k+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||X==="")&&(Y=!1);Y&&(C.diagnostics={runnable:B,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(A),s.deleteShader(E),R=new _o(s,v),S=Dx(s,v)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,wx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}let Xx=0;class qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Yx(t),e.set(t,n)),n}}class Yx{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}}function $x(i,t,e,n,s,r,a){const o=new Eu,l=new qx,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,U,N){const X=U.fog,B=N.geometry,Y=S.isMeshStandardMaterial?U.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),O=k&&k.mapping===Fo?k.image.height:null,tt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,lt=st!==void 0?st.length:0;let at=0;B.morphAttributes.position!==void 0&&(at=1),B.morphAttributes.normal!==void 0&&(at=2),B.morphAttributes.color!==void 0&&(at=3);let St,G,et,_t;if(tt){const we=di[tt];St=we.vertexShader,G=we.fragmentShader}else St=S.vertexShader,G=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),_t=l.getFragmentShaderID(S);const vt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),rt=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,bt=!!S.map,K=!!S.matcap,ft=!!k,D=!!S.aoMap,zt=!!S.lightMap,yt=!!S.bumpMap,Ot=!!S.normalMap,wt=!!S.displacementMap,Zt=!!S.emissiveMap,Dt=!!S.metalnessMap,P=!!S.roughnessMap,w=S.anisotropy>0,j=S.clearcoat>0,ot=S.dispersion>0,pt=S.iridescence>0,ct=S.sheen>0,Gt=S.transmission>0,Et=w&&!!S.anisotropyMap,Bt=j&&!!S.clearcoatMap,fe=j&&!!S.clearcoatNormalMap,xt=j&&!!S.clearcoatRoughnessMap,Nt=pt&&!!S.iridescenceMap,Qt=pt&&!!S.iridescenceThicknessMap,ee=ct&&!!S.sheenColorMap,Ft=ct&&!!S.sheenRoughnessMap,Se=!!S.specularMap,le=!!S.specularColorMap,Ce=!!S.specularIntensityMap,V=Gt&&!!S.transmissionMap,Ct=Gt&&!!S.thicknessMap,nt=!!S.gradientMap,ut=!!S.alphaMap,Lt=S.alphaTest>0,Mt=!!S.alphaHash,te=!!S.extensions;let Ve=is;S.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const $e={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:St,fragmentShader:G,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:rt,instancingColor:rt&&N.instanceColor!==null,instancingMorph:rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:wr,alphaToCoverage:!!S.alphaToCoverage,map:bt,matcap:K,envMap:ft,envMapMode:ft&&k.mapping,envMapCubeUVHeight:O,aoMap:D,lightMap:zt,bumpMap:yt,normalMap:Ot,displacementMap:d&&wt,emissiveMap:Zt,normalMapObjectSpace:Ot&&S.normalMapType===V0,normalMapTangentSpace:Ot&&S.normalMapType===Nf,metalnessMap:Dt,roughnessMap:P,anisotropy:w,anisotropyMap:Et,clearcoat:j,clearcoatMap:Bt,clearcoatNormalMap:fe,clearcoatRoughnessMap:xt,dispersion:ot,iridescence:pt,iridescenceMap:Nt,iridescenceThicknessMap:Qt,sheen:ct,sheenColorMap:ee,sheenRoughnessMap:Ft,specularMap:Se,specularColorMap:le,specularIntensityMap:Ce,transmission:Gt,transmissionMap:V,thicknessMap:Ct,gradientMap:nt,opaque:S.transparent===!1&&S.blending===Ts&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:Lt,alphaHash:Mt,combine:S.combine,mapUv:bt&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:zt&&v(S.lightMap.channel),bumpMapUv:yt&&v(S.bumpMap.channel),normalMapUv:Ot&&v(S.normalMap.channel),displacementMapUv:wt&&v(S.displacementMap.channel),emissiveMapUv:Zt&&v(S.emissiveMap.channel),metalnessMapUv:Dt&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:Et&&v(S.anisotropyMap.channel),clearcoatMapUv:Bt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(S.sheenRoughnessMap.channel),specularMapUv:Se&&v(S.specularMap.channel),specularColorMapUv:le&&v(S.specularColorMap.channel),specularIntensityMapUv:Ce&&v(S.specularIntensityMap.channel),transmissionMapUv:V&&v(S.transmissionMap.channel),thicknessMapUv:Ct&&v(S.thicknessMap.channel),alphaMapUv:ut&&v(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ot||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(bt||ut),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ut,skinning:N.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:bt&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===ke,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===ke,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ge,flipSided:S.side===Tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:te&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&S.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const M=g[S.type];let C;if(M){const U=di[M];C=Im.clone(U.uniforms)}else C=S.uniforms;return C}function A(S,M){let C;for(let U=0,N=u.length;U<N;U++){const X=u[U];if(X.cacheKey===M){C=X,++C.usedTimes;break}}return C===void 0&&(C=new Wx(i,M,S,r),u.push(C)),C}function E(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:b,programs:u,dispose:R}}function jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function o(h,d,f,g,v,m){const p=a(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,v,m){const p=a(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Jx),n.length>1&&n.sort(d||md),s.length>1&&s.sort(d||md)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Kx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new se};break;case"SpotLight":e={position:new L,direction:new L,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Qx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ty=0;function ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ny(i){const t=new Zx,e=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new xe,a=new xe;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,A=0,E=0,b=0;c.sort(ey);for(let S=0,M=c.length;S<M;S++){const C=c[S],U=C.color,N=C.intensity,X=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=U.r*N,h+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],N);b++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=Y,f++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(U).multiplyScalar(N),Y.distance=X,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[v]=Y;const k=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,k.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=k.matrix,C.castShadow){const O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=B,y++}v++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(U).multiplyScalar(N),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=Y,m++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const k=C.shadow,O=e.get(C);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(N),Y.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=Y,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=b,n.version=ty++)}function l(c,u){let h=0,d=0,f=0,g=0,v=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const _=c[p];if(_.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function vd(i){const t=new ny(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function iy(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new vd(i),t.set(s,[o])):r>=a.length?(o=new vd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class sy extends cs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ry extends cs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`;function cy(i,t,e){let n=new Au;const s=new ht,r=new ht,a=new Re,o=new sy({depthPacking:z0}),l=new ry,c={},u=e.maxTextureSize,h={[Bi]:Tn,[Tn]:Bi,[Ge]:Ge},d=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new it(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let p=this.type;this.render=function(E,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ns),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==Li&&this.type===Li,X=p===Li&&this.type!==Li;for(let B=0,Y=E.length;B<Y;B++){const k=E[B],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const tt=O.getFrameExtents();if(s.multiply(tt),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,O.mapSize.y=r.y)),O.map===null||N===!0||X===!0){const lt=this.type!==Li?{minFilter:Vn,magFilter:Vn}:{};O.map!==null&&O.map.dispose(),O.map=new vi(s.x,s.y,lt),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const st=O.getViewportCount();for(let lt=0;lt<st;lt++){const at=O.getViewport(lt);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),U.viewport(a),O.updateMatrices(k,lt),n=O.getFrustum(),y(b,R,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Li&&x(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function x(E,b){const R=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,R,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,R,f,v,null)}function _(E,b,R,S){let M=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=M.uuid,N=b.uuid;let X=c[U];X===void 0&&(X={},c[U]=X);let B=X[N];B===void 0&&(B=M.clone(),X[N]=B,b.addEventListener("dispose",A)),M=B}if(M.visible=b.visible,M.wireframe=b.wireframe,S===Li?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=i.properties.get(M);U.light=R}return M}function y(E,b,R,S,M){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Li)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const N=t.update(E),X=E.material;if(Array.isArray(X)){const B=N.groups;for(let Y=0,k=B.length;Y<k;Y++){const O=B[Y],tt=X[O.materialIndex];if(tt&&tt.visible){const st=_(E,tt,S,M);E.onBeforeShadow(i,E,b,R,N,st,O),i.renderBufferDirect(R,null,N,st,E,O),E.onAfterShadow(i,E,b,R,N,st,O)}}}else if(X.visible){const B=_(E,X,S,M);E.onBeforeShadow(i,E,b,R,N,B,null),i.renderBufferDirect(R,null,N,B,E,null),E.onAfterShadow(i,E,b,R,N,B,null)}}const U=E.children;for(let N=0,X=U.length;N<X;N++)y(U[N],b,R,S,M)}function A(E){E.target.removeEventListener("dispose",A);for(const R in c){const S=c[R],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const ly={[vl]:_l,[xl]:Sl,[yl]:bl,[pr]:Ml,[_l]:vl,[Sl]:xl,[bl]:yl,[Ml]:pr};function uy(i,t){function e(){let V=!1;const Ct=new Re;let nt=null;const ut=new Re(0,0,0,0);return{setMask:function(Lt){nt!==Lt&&!V&&(i.colorMask(Lt,Lt,Lt,Lt),nt=Lt)},setLocked:function(Lt){V=Lt},setClear:function(Lt,Mt,te,Ve,$e){$e===!0&&(Lt*=Ve,Mt*=Ve,te*=Ve),Ct.set(Lt,Mt,te,Ve),ut.equals(Ct)===!1&&(i.clearColor(Lt,Mt,te,Ve),ut.copy(Ct))},reset:function(){V=!1,nt=null,ut.set(-1,0,0,0)}}}function n(){let V=!1,Ct=!1,nt=null,ut=null,Lt=null;return{setReversed:function(Mt){if(Ct!==Mt){const te=t.get("EXT_clip_control");Ct?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ve=Lt;Lt=null,this.setClear(Ve)}Ct=Mt},getReversed:function(){return Ct},setTest:function(Mt){Mt?vt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!V&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(Ct&&(Mt=ly[Mt]),ut!==Mt){switch(Mt){case vl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Mt}},setLocked:function(Mt){V=Mt},setClear:function(Mt){Lt!==Mt&&(Ct&&(Mt=1-Mt),i.clearDepth(Mt),Lt=Mt)},reset:function(){V=!1,nt=null,ut=null,Lt=null,Ct=!1}}}function s(){let V=!1,Ct=null,nt=null,ut=null,Lt=null,Mt=null,te=null,Ve=null,$e=null;return{setTest:function(we){V||(we?vt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(we){Ct!==we&&!V&&(i.stencilMask(we),Ct=we)},setFunc:function(we,_n,Gn){(nt!==we||ut!==_n||Lt!==Gn)&&(i.stencilFunc(we,_n,Gn),nt=we,ut=_n,Lt=Gn)},setOp:function(we,_n,Gn){(Mt!==we||te!==_n||Ve!==Gn)&&(i.stencilOp(we,_n,Gn),Mt=we,te=_n,Ve=Gn)},setLocked:function(we){V=we},setClear:function(we){$e!==we&&(i.clearStencil(we),$e=we)},reset:function(){V=!1,Ct=null,nt=null,ut=null,Lt=null,Mt=null,te=null,Ve=null,$e=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,A=null,E=null,b=new se(0,0,0),R=0,S=!1,M=null,C=null,U=null,N=null,X=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,k=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),Y=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),Y=k>=2);let tt=null,st={};const lt=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),St=new Re().fromArray(lt),G=new Re().fromArray(at);function et(V,Ct,nt,ut){const Lt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(V,Mt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<nt;te++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ct+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Mt}const _t={};_t[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(pr),yt(!1),Ot(Mh),vt(i.CULL_FACE),D(ns);function vt(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Ut(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function rt(V,Ct){return h[V]!==Ct?(i.bindFramebuffer(V,Ct),h[V]=Ct,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ct),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function gt(V,Ct){let nt=f,ut=!1;if(V){nt=d.get(Ct),nt===void 0&&(nt=[],d.set(Ct,nt));const Lt=V.textures;if(nt.length!==Lt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,te=Lt.length;Mt<te;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=Lt.length,ut=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ut=!0);ut&&i.drawBuffers(nt)}function bt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const K={[Di]:i.FUNC_ADD,[h0]:i.FUNC_SUBTRACT,[Mf]:i.FUNC_REVERSE_SUBTRACT};K[d0]=i.MIN,K[f0]=i.MAX;const ft={[p0]:i.ZERO,[pl]:i.ONE,[m0]:i.SRC_COLOR,[ml]:i.SRC_ALPHA,[M0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[v0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[gl]:i.ONE_MINUS_SRC_ALPHA,[y0]:i.ONE_MINUS_DST_COLOR,[_0]:i.ONE_MINUS_DST_ALPHA,[S0]:i.CONSTANT_COLOR,[b0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[E0]:i.ONE_MINUS_CONSTANT_ALPHA};function D(V,Ct,nt,ut,Lt,Mt,te,Ve,$e,we){if(V===ns){v===!0&&(Ut(i.BLEND),v=!1);return}if(v===!1&&(vt(i.BLEND),v=!0),V!==yf){if(V!==m||we!==S){if((p!==Di||y!==Di)&&(i.blendEquation(i.FUNC_ADD),p=Di,y=Di),we)switch(V){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,_=null,A=null,E=null,b.set(0,0,0),R=0,m=V,S=we}return}Lt=Lt||Ct,Mt=Mt||nt,te=te||ut,(Ct!==p||Lt!==y)&&(i.blendEquationSeparate(K[Ct],K[Lt]),p=Ct,y=Lt),(nt!==x||ut!==_||Mt!==A||te!==E)&&(i.blendFuncSeparate(ft[nt],ft[ut],ft[Mt],ft[te]),x=nt,_=ut,A=Mt,E=te),(Ve.equals(b)===!1||$e!==R)&&(i.blendColor(Ve.r,Ve.g,Ve.b,$e),b.copy(Ve),R=$e),m=V,S=!1}function zt(V,Ct){V.side===Ge?Ut(i.CULL_FACE):vt(i.CULL_FACE);let nt=V.side===Tn;Ct&&(nt=!nt),yt(nt),V.blending===Ts&&V.transparent===!1?D(ns):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const ut=V.stencilWrite;o.setTest(ut),ut&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Zt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function Ot(V){V!==l0?(vt(i.CULL_FACE),V!==C&&(V===Mh?i.cullFace(i.BACK):V===u0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),C=V}function wt(V){V!==U&&(Y&&i.lineWidth(V),U=V)}function Zt(V,Ct,nt){V?(vt(i.POLYGON_OFFSET_FILL),(N!==Ct||X!==nt)&&(i.polygonOffset(Ct,nt),N=Ct,X=nt)):Ut(i.POLYGON_OFFSET_FILL)}function Dt(V){V?vt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function P(V){V===void 0&&(V=i.TEXTURE0+B-1),tt!==V&&(i.activeTexture(V),tt=V)}function w(V,Ct,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+B-1:nt=tt);let ut=st[nt];ut===void 0&&(ut={type:void 0,texture:void 0},st[nt]=ut),(ut.type!==V||ut.texture!==Ct)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(V,Ct||_t[V]),ut.type=V,ut.texture=Ct)}function j(){const V=st[tt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Gt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(V){St.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),St.copy(V))}function Ft(V){G.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),G.copy(V))}function Se(V,Ct){let nt=c.get(Ct);nt===void 0&&(nt=new WeakMap,c.set(Ct,nt));let ut=nt.get(V);ut===void 0&&(ut=i.getUniformBlockIndex(Ct,V.name),nt.set(V,ut))}function le(V,Ct){const ut=c.get(Ct).get(V);l.get(Ct)!==ut&&(i.uniformBlockBinding(Ct,ut,V.__bindingPointIndex),l.set(Ct,ut))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},tt=null,st={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,A=null,E=null,b=new se(0,0,0),R=0,S=!1,M=null,C=null,U=null,N=null,X=null,St.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Ut,bindFramebuffer:rt,drawBuffers:gt,useProgram:bt,setBlending:D,setMaterial:zt,setFlipSided:yt,setCullFace:Ot,setLineWidth:wt,setPolygonOffset:Zt,setScissorTest:Dt,activeTexture:P,bindTexture:w,unbindTexture:j,compressedTexImage2D:ot,compressedTexImage3D:pt,texImage2D:Nt,texImage3D:Qt,updateUBOMapping:Se,uniformBlockBinding:le,texStorage2D:fe,texStorage3D:xt,texSubImage2D:ct,texSubImage3D:Gt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Bt,scissor:ee,viewport:Ft,reset:Ce}}function _d(i,t,e,n){const s=hy(n);switch(e){case Af:return i*t;case Rf:return i*t;case Pf:return i*t*2;case _u:return i*t/s.components*s.byteLength;case xu:return i*t/s.components*s.byteLength;case If:return i*t*2/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case Cf:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Mu:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vo:case $l:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lf:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hy(i){switch(i){case ci:case wf:return{byteLength:1,components:1};case aa:case Ef:case br:return{byteLength:2,components:1};case gu:case vu:return{byteLength:2,components:4};case Cs:case mu:case fi:return{byteLength:4,components:1};case Tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dy(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return f?new OffscreenCanvas(P,w):ca("canvas")}function v(P,w,j){let ot=1;const pt=Dt(P);if((pt.width>j||pt.height>j)&&(ot=j/Math.max(pt.width,pt.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){const ct=Math.floor(ot*pt.width),Gt=Math.floor(ot*pt.height);h===void 0&&(h=g(ct,Gt));const Et=w?g(ct,Gt):h;return Et.width=ct,Et.height=Gt,Et.getContext("2d").drawImage(P,0,0,ct,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ct+"x"+Gt+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,w,j,ot,pt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ct=w;if(w===i.RED&&(j===i.FLOAT&&(ct=i.R32F),j===i.HALF_FLOAT&&(ct=i.R16F),j===i.UNSIGNED_BYTE&&(ct=i.R8)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.R8UI),j===i.UNSIGNED_SHORT&&(ct=i.R16UI),j===i.UNSIGNED_INT&&(ct=i.R32UI),j===i.BYTE&&(ct=i.R8I),j===i.SHORT&&(ct=i.R16I),j===i.INT&&(ct=i.R32I)),w===i.RG&&(j===i.FLOAT&&(ct=i.RG32F),j===i.HALF_FLOAT&&(ct=i.RG16F),j===i.UNSIGNED_BYTE&&(ct=i.RG8)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RG8UI),j===i.UNSIGNED_SHORT&&(ct=i.RG16UI),j===i.UNSIGNED_INT&&(ct=i.RG32UI),j===i.BYTE&&(ct=i.RG8I),j===i.SHORT&&(ct=i.RG16I),j===i.INT&&(ct=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),j===i.UNSIGNED_INT&&(ct=i.RGB32UI),j===i.BYTE&&(ct=i.RGB8I),j===i.SHORT&&(ct=i.RGB16I),j===i.INT&&(ct=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),j===i.UNSIGNED_INT&&(ct=i.RGBA32UI),j===i.BYTE&&(ct=i.RGBA8I),j===i.SHORT&&(ct=i.RGBA16I),j===i.INT&&(ct=i.RGBA32I)),w===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),w===i.RGBA){const Gt=pt?Oo:Ae.getTransfer(ot);j===i.FLOAT&&(ct=i.RGBA32F),j===i.HALF_FLOAT&&(ct=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ct=Gt===ke?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(P,w){let j;return P?w===null||w===Cs||w===vr?j=i.DEPTH24_STENCIL8:w===fi?j=i.DEPTH32F_STENCIL8:w===aa&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Cs||w===vr?j=i.DEPTH_COMPONENT24:w===fi?j=i.DEPTH_COMPONENT32F:w===aa&&(j=i.DEPTH_COMPONENT16),j}function A(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Vn&&P.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&u.delete(w)}function b(P){const w=P.target;w.removeEventListener("dispose",b),M(w)}function R(P){const w=n.get(P);if(w.__webglInit===void 0)return;const j=P.source,ot=d.get(j);if(ot){const pt=ot[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&S(P),Object.keys(ot).length===0&&d.delete(j)}n.remove(P)}function S(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const j=P.source,ot=d.get(j);delete ot[w.__cacheKey],a.memory.textures--}function M(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(w.__webglFramebuffer[ot]))for(let pt=0;pt<w.__webglFramebuffer[ot].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[ot][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[ot]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ot])}else{if(Array.isArray(w.__webglFramebuffer))for(let ot=0;ot<w.__webglFramebuffer.length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[ot]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ot=0;ot<w.__webglColorRenderbuffer.length;ot++)w.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ot]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const j=P.textures;for(let ot=0,pt=j.length;ot<pt;ot++){const ct=n.get(j[ot]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(j[ot])}n.remove(P)}let C=0;function U(){C=0}function N(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function X(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function B(P,w){const j=n.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){const ot=P.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,P,w);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function Y(P,w){const j=n.get(P);if(P.version>0&&j.__version!==P.version){G(j,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function k(P,w){const j=n.get(P);if(P.version>0&&j.__version!==P.version){G(j,P,w);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function O(P,w){const j=n.get(P);if(P.version>0&&j.__version!==P.version){et(j,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}const tt={[ki]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},st={[Vn]:i.NEAREST,[F0]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[gc]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},lt={[G0]:i.NEVER,[$0]:i.ALWAYS,[H0]:i.LESS,[Uf]:i.LEQUAL,[W0]:i.EQUAL,[Y0]:i.GEQUAL,[X0]:i.GREATER,[q0]:i.NOTEQUAL};function at(P,w){if(w.type===fi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===gc||w.magFilter===Aa||w.magFilter===Es||w.minFilter===Fn||w.minFilter===gc||w.minFilter===Aa||w.minFilter===Es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,tt[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,tt[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,tt[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vn||w.minFilter!==Aa&&w.minFilter!==Es||w.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function St(P,w){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const ot=w.source;let pt=d.get(ot);pt===void 0&&(pt={},d.set(ot,pt));const ct=X(w);if(ct!==P.__cacheKey){pt[ct]===void 0&&(pt[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),pt[ct].usedTimes++;const Gt=pt[P.__cacheKey];Gt!==void 0&&(pt[P.__cacheKey].usedTimes--,Gt.usedTimes===0&&S(w)),P.__cacheKey=ct,P.__webglTexture=pt[ct].texture}return j}function G(P,w,j){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);const pt=St(P,w),ct=w.source;e.bindTexture(ot,P.__webglTexture,i.TEXTURE0+j);const Gt=n.get(ct);if(ct.version!==Gt.__version||pt===!0){e.activeTexture(i.TEXTURE0+j);const Et=Ae.getPrimaries(Ae.workingColorSpace),Bt=w.colorSpace===ts?null:Ae.getPrimaries(w.colorSpace),fe=w.colorSpace===ts||Et===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let xt=v(w.image,!1,s.maxTextureSize);xt=Zt(w,xt);const Nt=r.convert(w.format,w.colorSpace),Qt=r.convert(w.type);let ee=_(w.internalFormat,Nt,Qt,w.colorSpace,w.isVideoTexture);at(ot,w);let Ft;const Se=w.mipmaps,le=w.isVideoTexture!==!0,Ce=Gt.__version===void 0||pt===!0,V=ct.dataReady,Ct=A(w,xt);if(w.isDepthTexture)ee=y(w.format===_r,w.type),Ce&&(le?e.texStorage2D(i.TEXTURE_2D,1,ee,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,ee,xt.width,xt.height,0,Nt,Qt,null));else if(w.isDataTexture)if(Se.length>0){le&&Ce&&e.texStorage2D(i.TEXTURE_2D,Ct,ee,Se[0].width,Se[0].height);for(let nt=0,ut=Se.length;nt<ut;nt++)Ft=Se[nt],le?V&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ft.width,Ft.height,Nt,Qt,Ft.data):e.texImage2D(i.TEXTURE_2D,nt,ee,Ft.width,Ft.height,0,Nt,Qt,Ft.data);w.generateMipmaps=!1}else le?(Ce&&e.texStorage2D(i.TEXTURE_2D,Ct,ee,xt.width,xt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Nt,Qt,xt.data)):e.texImage2D(i.TEXTURE_2D,0,ee,xt.width,xt.height,0,Nt,Qt,xt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&Ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ee,Se[0].width,Se[0].height,xt.depth);for(let nt=0,ut=Se.length;nt<ut;nt++)if(Ft=Se[nt],w.format!==Kn)if(Nt!==null)if(le){if(V)if(w.layerUpdates.size>0){const Lt=_d(Ft.width,Ft.height,w.format,w.type);for(const Mt of w.layerUpdates){const te=Ft.data.subarray(Mt*Lt/Ft.data.BYTES_PER_ELEMENT,(Mt+1)*Lt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,Mt,Ft.width,Ft.height,1,Nt,te)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Ft.width,Ft.height,xt.depth,Nt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,ee,Ft.width,Ft.height,xt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Ft.width,Ft.height,xt.depth,Nt,Qt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,ee,Ft.width,Ft.height,xt.depth,0,Nt,Qt,Ft.data)}else{le&&Ce&&e.texStorage2D(i.TEXTURE_2D,Ct,ee,Se[0].width,Se[0].height);for(let nt=0,ut=Se.length;nt<ut;nt++)Ft=Se[nt],w.format!==Kn?Nt!==null?le?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,ee,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?V&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Ft.width,Ft.height,Nt,Qt,Ft.data):e.texImage2D(i.TEXTURE_2D,nt,ee,Ft.width,Ft.height,0,Nt,Qt,Ft.data)}else if(w.isDataArrayTexture)if(le){if(Ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ee,xt.width,xt.height,xt.depth),V)if(w.layerUpdates.size>0){const nt=_d(xt.width,xt.height,w.format,w.type);for(const ut of w.layerUpdates){const Lt=xt.data.subarray(ut*nt/xt.data.BYTES_PER_ELEMENT,(ut+1)*nt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,xt.width,xt.height,1,Nt,Qt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Nt,Qt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,xt.width,xt.height,xt.depth,0,Nt,Qt,xt.data);else if(w.isData3DTexture)le?(Ce&&e.texStorage3D(i.TEXTURE_3D,Ct,ee,xt.width,xt.height,xt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Nt,Qt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,ee,xt.width,xt.height,xt.depth,0,Nt,Qt,xt.data);else if(w.isFramebufferTexture){if(Ce)if(le)e.texStorage2D(i.TEXTURE_2D,Ct,ee,xt.width,xt.height);else{let nt=xt.width,ut=xt.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,ee,nt,ut,0,Nt,Qt,null),nt>>=1,ut>>=1}}else if(Se.length>0){if(le&&Ce){const nt=Dt(Se[0]);e.texStorage2D(i.TEXTURE_2D,Ct,ee,nt.width,nt.height)}for(let nt=0,ut=Se.length;nt<ut;nt++)Ft=Se[nt],le?V&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Nt,Qt,Ft):e.texImage2D(i.TEXTURE_2D,nt,ee,Nt,Qt,Ft);w.generateMipmaps=!1}else if(le){if(Ce){const nt=Dt(xt);e.texStorage2D(i.TEXTURE_2D,Ct,ee,nt.width,nt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Qt,xt)}else e.texImage2D(i.TEXTURE_2D,0,ee,Nt,Qt,xt);m(w)&&p(ot),Gt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function et(P,w,j){if(w.image.length!==6)return;const ot=St(P,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);const ct=n.get(pt);if(pt.version!==ct.__version||ot===!0){e.activeTexture(i.TEXTURE0+j);const Gt=Ae.getPrimaries(Ae.workingColorSpace),Et=w.colorSpace===ts?null:Ae.getPrimaries(w.colorSpace),Bt=w.colorSpace===ts||Gt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const fe=w.isCompressedTexture||w.image[0].isCompressedTexture,xt=w.image[0]&&w.image[0].isDataTexture,Nt=[];for(let ut=0;ut<6;ut++)!fe&&!xt?Nt[ut]=v(w.image[ut],!0,s.maxCubemapSize):Nt[ut]=xt?w.image[ut].image:w.image[ut],Nt[ut]=Zt(w,Nt[ut]);const Qt=Nt[0],ee=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),Se=_(w.internalFormat,ee,Ft,w.colorSpace),le=w.isVideoTexture!==!0,Ce=ct.__version===void 0||ot===!0,V=pt.dataReady;let Ct=A(w,Qt);at(i.TEXTURE_CUBE_MAP,w);let nt;if(fe){le&&Ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Se,Qt.width,Qt.height);for(let ut=0;ut<6;ut++){nt=Nt[ut].mipmaps;for(let Lt=0;Lt<nt.length;Lt++){const Mt=nt[Lt];w.format!==Kn?ee!==null?le?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt,0,0,Mt.width,Mt.height,ee,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt,Se,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt,0,0,Mt.width,Mt.height,ee,Ft,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt,Se,Mt.width,Mt.height,0,ee,Ft,Mt.data)}}}else{if(nt=w.mipmaps,le&&Ce){nt.length>0&&Ct++;const ut=Dt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,Se,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Nt[ut].width,Nt[ut].height,ee,Ft,Nt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Se,Nt[ut].width,Nt[ut].height,0,ee,Ft,Nt[ut].data);for(let Lt=0;Lt<nt.length;Lt++){const te=nt[Lt].image[ut].image;le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt+1,0,0,te.width,te.height,ee,Ft,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt+1,Se,te.width,te.height,0,ee,Ft,te.data)}}else{le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ee,Ft,Nt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Se,ee,Ft,Nt[ut]);for(let Lt=0;Lt<nt.length;Lt++){const Mt=nt[Lt];le?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt+1,0,0,ee,Ft,Mt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Lt+1,Se,ee,Ft,Mt.image[ut])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ct.__version=pt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function _t(P,w,j,ot,pt,ct){const Gt=r.convert(j.format,j.colorSpace),Et=r.convert(j.type),Bt=_(j.internalFormat,Gt,Et,j.colorSpace),fe=n.get(w),xt=n.get(j);if(xt.__renderTarget=w,!fe.__hasExternalTextures){const Nt=Math.max(1,w.width>>ct),Qt=Math.max(1,w.height>>ct);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ct,Bt,Nt,Qt,w.depth,0,Gt,Et,null):e.texImage2D(pt,ct,Bt,Nt,Qt,0,Gt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,pt,xt.__webglTexture,0,yt(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,pt,xt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const ot=w.depthTexture,pt=ot&&ot.isDepthTexture?ot.type:null,ct=y(w.stencilBuffer,pt),Gt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=yt(w);Ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ct,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,P)}else{const ot=w.textures;for(let pt=0;pt<ot.length;pt++){const ct=ot[pt],Gt=r.convert(ct.format,ct.colorSpace),Et=r.convert(ct.type),Bt=_(ct.internalFormat,Gt,Et,ct.colorSpace),fe=yt(w);j&&Ot(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Bt,w.width,w.height):Ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,Bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=n.get(w.depthTexture);ot.__renderTarget=w,(!ot.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const pt=ot.__webglTexture,ct=yt(w);if(w.depthTexture.format===hr)Ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(w.depthTexture.format===_r)Ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function rt(P){const w=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const ot=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){const pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",pt)};ot.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=ot}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Ut(w.__webglFramebuffer,P)}else if(j){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),vt(w.__webglDepthbuffer[ot],P,!1);else{const pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),vt(w.__webglDepthbuffer,P,!1);else{const ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(P,w,j){const ot=n.get(P);w!==void 0&&_t(ot.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&rt(P)}function bt(P){const w=P.texture,j=n.get(P),ot=n.get(w);P.addEventListener("dispose",b);const pt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,Gt=pt.length>1;if(Gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,a.memory.textures++),ct){j.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[Et]=[];for(let Bt=0;Bt<w.mipmaps.length;Bt++)j.__webglFramebuffer[Et][Bt]=i.createFramebuffer()}else j.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let Et=0;Et<w.mipmaps.length;Et++)j.__webglFramebuffer[Et]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let Et=0,Bt=pt.length;Et<Bt;Et++){const fe=n.get(pt[Et]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Ot(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Et=0;Et<pt.length;Et++){const Bt=pt[Et];j.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Et]);const fe=r.convert(Bt.format,Bt.colorSpace),xt=r.convert(Bt.type),Nt=_(Bt.internalFormat,fe,xt,Bt.colorSpace,P.isXRRenderTarget===!0),Qt=yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,Nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,j.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),at(i.TEXTURE_CUBE_MAP,w);for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0)for(let Bt=0;Bt<w.mipmaps.length;Bt++)_t(j.__webglFramebuffer[Et][Bt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Bt);else _t(j.__webglFramebuffer[Et],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let Et=0,Bt=pt.length;Et<Bt;Et++){const fe=pt[Et],xt=n.get(fe);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),at(i.TEXTURE_2D,fe),_t(j.__webglFramebuffer,P,fe,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),m(fe)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ot.__webglTexture),at(Et,w),w.mipmaps&&w.mipmaps.length>0)for(let Bt=0;Bt<w.mipmaps.length;Bt++)_t(j.__webglFramebuffer[Bt],P,w,i.COLOR_ATTACHMENT0,Et,Bt);else _t(j.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Et,0);m(w)&&p(Et),e.unbindTexture()}P.depthBuffer&&rt(P)}function K(P){const w=P.textures;for(let j=0,ot=w.length;j<ot;j++){const pt=w[j];if(m(pt)){const ct=x(P),Gt=n.get(pt).__webglTexture;e.bindTexture(ct,Gt),p(ct),e.unbindTexture()}}}const ft=[],D=[];function zt(P){if(P.samples>0){if(Ot(P)===!1){const w=P.textures,j=P.width,ot=P.height;let pt=i.COLOR_BUFFER_BIT;const ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(P),Et=w.length>1;if(Et)for(let Bt=0;Bt<w.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Bt=0;Bt<w.length;Bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Bt]);const fe=n.get(w[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,j,ot,0,0,j,ot,pt,i.NEAREST),l===!0&&(ft.length=0,D.length=0,ft.push(i.COLOR_ATTACHMENT0+Bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(ct),D.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Bt=0;Bt<w.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Bt]);const fe=n.get(w[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function Ot(P){const w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(P){const w=a.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Zt(P,w){const j=P.colorSpace,ot=P.format,pt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==wr&&j!==ts&&(Ae.getTransfer(j)===ke?(ot!==Kn||pt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function Dt(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=gt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Ot}function fy(i,t){function e(n,s=ts){let r;const a=Ae.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wf)return i.BYTE;if(n===Ef)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===Af)return i.ALPHA;if(n===Cf)return i.RGB;if(n===Kn)return i.RGBA;if(n===Rf)return i.LUMINANCE;if(n===Pf)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===_u)return i.RED;if(n===xu)return i.RED_INTEGER;if(n===If)return i.RG;if(n===yu)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Cl||n===Rl||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===$l||n===jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lf||n===Jl||n===Kl||n===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class py extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Wt extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const my={type:"move"};class Wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(my)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vy=`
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

}`;class _y{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:gy,fragmentShader:vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xy extends Is{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const v=new _y,m=e.getContextAttributes();let p=null,x=null;const _=[],y=[],A=new ht;let E=null;const b=new Pn;b.viewport=new Re;const R=new Pn;R.viewport=new Re;const S=[b,R],M=new py;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let et=_[G];return et===void 0&&(et=new Wc,_[G]=et),et.getTargetRaySpace()},this.getControllerGrip=function(G){let et=_[G];return et===void 0&&(et=new Wc,_[G]=et),et.getGripSpace()},this.getHand=function(G){let et=_[G];return et===void 0&&(et=new Wc,_[G]=et),et.getHandSpace()};function N(G){const et=y.indexOf(G.inputSource);if(et===-1)return;const _t=_[et];_t!==void 0&&(_t.update(G.inputSource,G.frame,c||a),_t.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",B);for(let G=0;G<_.length;G++){const et=y[G];et!==null&&(y[G]=null,_[G].disconnect(et))}C=null,U=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,x=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",X),s.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new vi(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,_t=null,vt=null;m.depth&&(vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?_r:hr,_t=m.stencil?vr:Cs);const Ut={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new vi(d.textureWidth,d.textureHeight,{format:Kn,type:ci,depthTexture:new Xf(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(G){for(let et=0;et<G.removed.length;et++){const _t=G.removed[et],vt=y.indexOf(_t);vt>=0&&(y[vt]=null,_[vt].disconnect(_t))}for(let et=0;et<G.added.length;et++){const _t=G.added[et];let vt=y.indexOf(_t);if(vt===-1){for(let rt=0;rt<_.length;rt++)if(rt>=y.length){y.push(_t),vt=rt;break}else if(y[rt]===null){y[rt]=_t,vt=rt;break}if(vt===-1)break}const Ut=_[vt];Ut&&Ut.connect(_t)}}const Y=new L,k=new L;function O(G,et,_t){Y.setFromMatrixPosition(et.matrixWorld),k.setFromMatrixPosition(_t.matrixWorld);const vt=Y.distanceTo(k),Ut=et.projectionMatrix.elements,rt=_t.projectionMatrix.elements,gt=Ut[14]/(Ut[10]-1),bt=Ut[14]/(Ut[10]+1),K=(Ut[9]+1)/Ut[5],ft=(Ut[9]-1)/Ut[5],D=(Ut[8]-1)/Ut[0],zt=(rt[8]+1)/rt[0],yt=gt*D,Ot=gt*zt,wt=vt/(-D+zt),Zt=wt*-D;if(et.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Zt),G.translateZ(wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ut[10]===-1)G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Dt=gt+wt,P=bt+wt,w=yt-Zt,j=Ot+(vt-Zt),ot=K*bt/P*Dt,pt=ft*bt/P*Dt;G.projectionMatrix.makePerspective(w,j,ot,pt,Dt,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function tt(G,et){et===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(et.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let et=G.near,_t=G.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),M.near=R.near=b.near=et,M.far=R.far=b.far=_t,(C!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,U=M.far),b.layers.mask=G.layers.mask|2,R.layers.mask=G.layers.mask|4,M.layers.mask=b.layers.mask|R.layers.mask;const vt=G.parent,Ut=M.cameras;tt(M,vt);for(let rt=0;rt<Ut.length;rt++)tt(Ut[rt],vt);Ut.length===2?O(M,b,R):M.projectionMatrix.copy(b.projectionMatrix),st(G,M,vt)};function st(G,et,_t){_t===null?G.matrix.copy(et.matrixWorld):(G.matrix.copy(_t.matrixWorld),G.matrix.invert(),G.matrix.multiply(et.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=oa*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let lt=null;function at(G,et){if(u=et.getViewerPose(c||a),g=et,u!==null){const _t=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let vt=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let rt=0;rt<_t.length;rt++){const gt=_t[rt];let bt=null;if(f!==null)bt=f.getViewport(gt);else{const ft=h.getViewSubImage(d,gt);bt=ft.viewport,rt===0&&(t.setRenderTargetTextures(x,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(x))}let K=S[rt];K===void 0&&(K=new Pn,K.layers.enable(rt),K.viewport=new Re,S[rt]=K),K.matrix.fromArray(gt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(gt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(bt.x,bt.y,bt.width,bt.height),rt===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(K)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const rt=h.getDepthInformation(_t[0]);rt&&rt.isValid&&rt.texture&&v.init(t,rt,s.renderState)}}for(let _t=0;_t<_.length;_t++){const vt=y[_t],Ut=_[_t];vt!==null&&Ut!==void 0&&Ut.update(vt,et,c||a)}lt&&lt(G,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const St=new Wf;St.setAnimationLoop(at),this.setAnimationLoop=function(G){lt=G},this.dispose=function(){}}}const vs=new _i,yy=new xe;function My(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(vs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",m));const A=_.program;n.updateUBOMapping(x,A);const E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function u(x){const _=h();x.__bindingPointIndex=_;const y=i.createBuffer(),A=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,b=y.length;E<b;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,M=R.length;S<M;S++){const C=R[S];if(f(C,E,S,A)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let B=0;B<N.length;B++){const Y=N[B],k=v(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,U+X,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,X),X+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,y,A){const E=x.value,b=_+"_"+y;if(A[b]===void 0)return typeof E=="number"||typeof E=="boolean"?A[b]=E:A[b]=E.clone(),!0;{const R=A[b];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[b]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(x){const _=x.uniforms;let y=0;const A=16;for(let b=0,R=_.length;b<R;b++){const S=Array.isArray(_[b])?_[b]:[_[b]];for(let M=0,C=S.length;M<C;M++){const U=S[M],N=Array.isArray(U.value)?U.value:[U.value];for(let X=0,B=N.length;X<B;X++){const Y=N[X],k=v(Y),O=y%A,tt=O%k.boundary,st=O+tt;y+=tt,st!==0&&A-st<k.storage&&(y+=A-st),U.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=k.storage}}}const E=y%A;return E>0&&(y+=A-E),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){const _=x.target;_.removeEventListener("dispose",m);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class by{constructor(t={}){const{canvas:e=hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=is,this.toneMappingExposure=1;const y=this;let A=!1,E=0,b=0,R=null,S=-1,M=null;const C=new Re,U=new Re;let N=null;const X=new se(0);let B=0,Y=e.width,k=e.height,O=1,tt=null,st=null;const lt=new Re(0,0,Y,k),at=new Re(0,0,Y,k);let St=!1;const G=new Au;let et=!1,_t=!1;const vt=new xe,Ut=new xe,rt=new L,gt=new Re,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function ft(){return R===null?O:1}let D=n;function zt(T,W){return e.getContext(T,W)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pu}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),D===null){const W="webgl2";if(D=zt(W,T),D===null)throw zt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let yt,Ot,wt,Zt,Dt,P,w,j,ot,pt,ct,Gt,Et,Bt,fe,xt,Nt,Qt,ee,Ft,Se,le,Ce,V;function Ct(){yt=new C_(D),yt.init(),le=new fy(D,yt),Ot=new S_(D,yt,t,le),wt=new uy(D,yt),Ot.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Zt=new I_(D),Dt=new jx,P=new dy(D,yt,wt,Dt,Ot,le,Zt),w=new w_(y),j=new A_(y),ot=new Bm(D),Ce=new y_(D,ot),pt=new R_(D,ot,Zt,Ce),ct=new D_(D,pt,ot,Zt),ee=new L_(D,Ot,P),xt=new b_(Dt),Gt=new $x(y,w,j,yt,Ot,Ce,xt),Et=new My(y,Dt),Bt=new Kx,fe=new iy(yt),Qt=new x_(y,w,j,wt,ct,f,l),Nt=new cy(y,ct,Ot),V=new Sy(D,Zt,Ot,wt),Ft=new M_(D,yt,Zt),Se=new P_(D,yt,Zt),Zt.programs=Gt.programs,y.capabilities=Ot,y.extensions=yt,y.properties=Dt,y.renderLists=Bt,y.shadowMap=Nt,y.state=wt,y.info=Zt}Ct();const nt=new xy(y,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(Y,k,!1))},this.getSize=function(T){return T.set(Y,k)},this.setSize=function(T,W,J=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,k=W,e.width=Math.floor(T*O),e.height=Math.floor(W*O),J===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Y*O,k*O).floor()},this.setDrawingBufferSize=function(T,W,J){Y=T,k=W,O=J,e.width=Math.floor(T*J),e.height=Math.floor(W*J),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,W,J,Z){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,W,J,Z),wt.viewport(C.copy(lt).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(at)},this.setScissor=function(T,W,J,Z){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,W,J,Z),wt.scissor(U.copy(at).multiplyScalar(O).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(T){wt.setScissorTest(St=T)},this.setOpaqueSort=function(T){tt=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(T=!0,W=!0,J=!0){let Z=0;if(T){let H=!1;if(R!==null){const mt=R.texture.format;H=mt===Mu||mt===yu||mt===xu}if(H){const mt=R.texture.type,Rt=mt===ci||mt===Cs||mt===aa||mt===vr||mt===gu||mt===vu,Ht=Qt.getClearColor(),kt=Qt.getClearAlpha(),ae=Ht.r,jt=Ht.g,Pt=Ht.b;Rt?(g[0]=ae,g[1]=jt,g[2]=Pt,g[3]=kt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=ae,v[1]=jt,v[2]=Pt,v[3]=kt,D.clearBufferiv(D.COLOR,0,v))}else Z|=D.COLOR_BUFFER_BIT}W&&(Z|=D.DEPTH_BUFFER_BIT),J&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Bt.dispose(),fe.dispose(),Dt.dispose(),w.dispose(),j.dispose(),ct.dispose(),Ce.dispose(),V.dispose(),Gt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ir),nt.removeEventListener("sessionend",Lr),ui.stop()};function ut(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Zt.autoReset,W=Nt.enabled,J=Nt.autoUpdate,Z=Nt.needsUpdate,H=Nt.type;Ct(),Zt.autoReset=T,Nt.enabled=W,Nt.autoUpdate=J,Nt.needsUpdate=Z,Nt.type=H}function Mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){const W=T.target;W.removeEventListener("dispose",te),Ve(W)}function Ve(T){$e(T),Dt.remove(T)}function $e(T){const W=Dt.get(T).programs;W!==void 0&&(W.forEach(function(J){Gt.releaseProgram(J)}),T.isShaderMaterial&&Gt.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,J,Z,H,mt){W===null&&(W=bt);const Rt=H.isMesh&&H.matrixWorld.determinant()<0,Ht=Dr(T,W,J,Z,H);wt.setMaterial(Z,Rt);let kt=J.index,ae=1;if(Z.wireframe===!0){if(kt=pt.getWireframeAttribute(J),kt===void 0)return;ae=2}const jt=J.drawRange,Pt=J.attributes.position;let Vt=jt.start*ae,Pe=(jt.start+jt.count)*ae;mt!==null&&(Vt=Math.max(Vt,mt.start*ae),Pe=Math.min(Pe,(mt.start+mt.count)*ae)),kt!==null?(Vt=Math.max(Vt,0),Pe=Math.min(Pe,kt.count)):Pt!=null&&(Vt=Math.max(Vt,0),Pe=Math.min(Pe,Pt.count));const ne=Pe-Vt;if(ne<0||ne===1/0)return;Ce.setup(H,Z,Ht,J,kt);let ln,Te=Ft;if(kt!==null&&(ln=ot.get(kt),Te=Se,Te.setIndex(ln)),H.isMesh)Z.wireframe===!0?(wt.setLineWidth(Z.wireframeLinewidth*ft()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(H.isLine){let $t=Z.linewidth;$t===void 0&&($t=1),wt.setLineWidth($t*ft()),H.isLineSegments?Te.setMode(D.LINES):H.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else H.isPoints?Te.setMode(D.POINTS):H.isSprite&&Te.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const $t=H._multiDrawStarts,ye=H._multiDrawCounts,qt=H._multiDrawCount,ie=kt?ot.get(kt).bytesPerElement:1,ue=Dt.get(Z).currentProgram.getUniforms();for(let oe=0;oe<qt;oe++)ue.setValue(D,"_gl_DrawID",oe),Te.render($t[oe]/ie,ye[oe])}else if(H.isInstancedMesh)Te.renderInstances(Vt,ne,H.count);else if(J.isInstancedBufferGeometry){const $t=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ye=Math.min(J.instanceCount,$t);Te.renderInstances(Vt,ne,ye)}else Te.render(Vt,ne)};function we(T,W,J){T.transparent===!0&&T.side===Ge&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,Ds(T,W,J),T.side=Bi,T.needsUpdate=!0,Ds(T,W,J),T.side=Ge):Ds(T,W,J)}this.compile=function(T,W,J=null){J===null&&(J=T),p=fe.get(J),p.init(W),_.push(p),J.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==J&&T.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const mt=H.material;if(mt)if(Array.isArray(mt))for(let Rt=0;Rt<mt.length;Rt++){const Ht=mt[Rt];we(Ht,J,H),Z.add(Ht)}else we(mt,J,H),Z.add(mt)}),_.pop(),p=null,Z},this.compileAsync=function(T,W,J=null){const Z=this.compile(T,W,J);return new Promise(H=>{function mt(){if(Z.forEach(function(Rt){Dt.get(Rt).currentProgram.isReady()&&Z.delete(Rt)}),Z.size===0){H(T);return}setTimeout(mt,10)}yt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let _n=null;function Gn(T){_n&&_n(T)}function Ir(){ui.stop()}function Lr(){ui.start()}const ui=new Wf;ui.setAnimationLoop(Gn),typeof self!="undefined"&&ui.setContext(self),this.setAnimationLoop=function(T){_n=T,nt.setAnimationLoop(T),T===null?ui.stop():ui.start()},nt.addEventListener("sessionstart",Ir),nt.addEventListener("sessionend",Lr),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(W),W=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,W,R),p=fe.get(T,_.length),p.init(W),_.push(p),Ut.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G.setFromProjectionMatrix(Ut),_t=this.localClippingEnabled,et=xt.init(this.clippingPlanes,_t),m=Bt.get(T,x.length),m.init(),x.push(m),nt.enabled===!0&&nt.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&Gi(mt,W,-1/0,y.sortObjects)}Gi(T,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(tt,st),K=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,K&&Qt.addToRenderList(m,T),this.info.render.frame++,et===!0&&xt.beginShadows();const J=p.state.shadowsArray;Nt.render(J,T,W),et===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,H=m.transmissive;if(p.setupLights(),W.isArrayCamera){const mt=W.cameras;if(H.length>0)for(let Rt=0,Ht=mt.length;Rt<Ht;Rt++){const kt=mt[Rt];xa(Z,H,T,kt)}K&&Qt.render(T);for(let Rt=0,Ht=mt.length;Rt<Ht;Rt++){const kt=mt[Rt];_a(m,T,kt,kt.viewport)}}else H.length>0&&xa(Z,H,T,W),K&&Qt.render(T),_a(m,T,W);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,W),Ce.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&xt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Gi(T,W,J,Z){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){Z&&gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ut);const Rt=ct.update(T),Ht=T.material;Ht.visible&&m.push(T,Rt,Ht,J,gt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){const Rt=ct.update(T),Ht=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),gt.copy(T.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),gt.copy(Rt.boundingSphere.center)),gt.applyMatrix4(T.matrixWorld).applyMatrix4(Ut)),Array.isArray(Ht)){const kt=Rt.groups;for(let ae=0,jt=kt.length;ae<jt;ae++){const Pt=kt[ae],Vt=Ht[Pt.materialIndex];Vt&&Vt.visible&&m.push(T,Rt,Vt,J,gt.z,Pt)}}else Ht.visible&&m.push(T,Rt,Ht,J,gt.z,null)}}const mt=T.children;for(let Rt=0,Ht=mt.length;Rt<Ht;Rt++)Gi(mt[Rt],W,J,Z)}function _a(T,W,J,Z){const H=T.opaque,mt=T.transmissive,Rt=T.transparent;p.setupLightsView(J),et===!0&&xt.setGlobalState(y.clippingPlanes,J),Z&&wt.viewport(C.copy(Z)),H.length>0&&bi(H,W,J),mt.length>0&&bi(mt,W,J),Rt.length>0&&bi(Rt,W,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function xa(T,W,J,Z){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new vi(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?br:ci,minFilter:Es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const mt=p.state.transmissionRenderTarget[Z.id],Rt=Z.viewport||C;mt.setSize(Rt.z,Rt.w);const Ht=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(X),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),K&&Qt.render(J);const kt=y.toneMapping;y.toneMapping=is;const ae=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),et===!0&&xt.setGlobalState(y.clippingPlanes,Z),bi(T,J,Z),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Pt=0,Vt=W.length;Pt<Vt;Pt++){const Pe=W[Pt],ne=Pe.object,ln=Pe.geometry,Te=Pe.material,$t=Pe.group;if(Te.side===Ge&&ne.layers.test(Z.layers)){const ye=Te.side;Te.side=Tn,Te.needsUpdate=!0,Hn(ne,J,Z,ln,Te,$t),Te.side=ye,Te.needsUpdate=!0,jt=!0}}jt===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt))}y.setRenderTarget(Ht),y.setClearColor(X,B),ae!==void 0&&(Z.viewport=ae),y.toneMapping=kt}function bi(T,W,J){const Z=W.isScene===!0?W.overrideMaterial:null;for(let H=0,mt=T.length;H<mt;H++){const Rt=T[H],Ht=Rt.object,kt=Rt.geometry,ae=Z===null?Rt.material:Z,jt=Rt.group;Ht.layers.test(J.layers)&&Hn(Ht,W,J,kt,ae,jt)}}function Hn(T,W,J,Z,H,mt){T.onBeforeRender(y,W,J,Z,H,mt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(y,W,J,Z,T,mt),H.transparent===!0&&H.side===Ge&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,y.renderBufferDirect(J,W,Z,H,T,mt),H.side=Bi,H.needsUpdate=!0,y.renderBufferDirect(J,W,Z,H,T,mt),H.side=Ge):y.renderBufferDirect(J,W,Z,H,T,mt),T.onAfterRender(y,W,J,Z,H,mt)}function Ds(T,W,J){W.isScene!==!0&&(W=bt);const Z=Dt.get(T),H=p.state.lights,mt=p.state.shadowsArray,Rt=H.state.version,Ht=Gt.getParameters(T,H.state,mt,W,J),kt=Gt.getProgramCacheKey(Ht);let ae=Z.programs;Z.environment=T.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(T.isMeshStandardMaterial?j:w).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,ae===void 0&&(T.addEventListener("dispose",te),ae=new Map,Z.programs=ae);let jt=ae.get(kt);if(jt!==void 0){if(Z.currentProgram===jt&&Z.lightsStateVersion===Rt)return Dn(T,Ht),jt}else Ht.uniforms=Gt.getUniforms(T),T.onBeforeCompile(Ht,y),jt=Gt.acquireProgram(Ht,kt),ae.set(kt,jt),Z.uniforms=Ht.uniforms;const Pt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pt.clippingPlanes=xt.uniform),Dn(T,Ht),Z.needsLights=Ns(T),Z.lightsStateVersion=Rt,Z.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.lightProbe.value=H.state.probe,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.directionalShadowMap.value=H.state.directionalShadowMap,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotShadowMap.value=H.state.spotShadowMap,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMap.value=H.state.pointShadowMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=jt,Z.uniformsList=null,jt}function ya(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=_o.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Dn(T,W){const J=Dt.get(T);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Dr(T,W,J,Z,H){W.isScene!==!0&&(W=bt),P.resetTextureUnits();const mt=W.fog,Rt=Z.isMeshStandardMaterial?W.environment:null,Ht=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wr,kt=(Z.isMeshStandardMaterial?j:w).get(Z.envMap||Rt),ae=Z.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,jt=!!J.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pt=!!J.morphAttributes.position,Vt=!!J.morphAttributes.normal,Pe=!!J.morphAttributes.color;let ne=is;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ne=y.toneMapping);const ln=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Te=ln!==void 0?ln.length:0,$t=Dt.get(Z),ye=p.state.lights;if(et===!0&&(_t===!0||T!==M)){const xn=T===M&&Z.id===S;xt.setState(Z,T,xn)}let qt=!1;Z.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ye.state.version||$t.outputColorSpace!==Ht||H.isBatchedMesh&&$t.batching===!1||!H.isBatchedMesh&&$t.batching===!0||H.isBatchedMesh&&$t.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&$t.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&$t.instancing===!1||!H.isInstancedMesh&&$t.instancing===!0||H.isSkinnedMesh&&$t.skinning===!1||!H.isSkinnedMesh&&$t.skinning===!0||H.isInstancedMesh&&$t.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&$t.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&$t.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&$t.instancingMorph===!1&&H.morphTexture!==null||$t.envMap!==kt||Z.fog===!0&&$t.fog!==mt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==xt.numPlanes||$t.numIntersection!==xt.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==jt||$t.morphTargets!==Pt||$t.morphNormals!==Vt||$t.morphColors!==Pe||$t.toneMapping!==ne||$t.morphTargetsCount!==Te)&&(qt=!0):(qt=!0,$t.__version=Z.version);let ie=$t.currentProgram;qt===!0&&(ie=Ds(Z,W,H));let ue=!1,oe=!1,wi=!1;const ve=ie.getUniforms(),ze=$t.uniforms;if(wt.useProgram(ie.program)&&(ue=!0,oe=!0,wi=!0),Z.id!==S&&(S=Z.id,oe=!0),ue||M!==T){wt.buffers.depth.getReversed()?(vt.copy(T.projectionMatrix),fm(vt),pm(vt),ve.setValue(D,"projectionMatrix",vt)):ve.setValue(D,"projectionMatrix",T.projectionMatrix),ve.setValue(D,"viewMatrix",T.matrixWorldInverse);const ti=ve.map.cameraPosition;ti!==void 0&&ti.setValue(D,rt.setFromMatrixPosition(T.matrixWorld)),Ot.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ve.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,oe=!0,wi=!0)}if(H.isSkinnedMesh){ve.setOptional(D,H,"bindMatrix"),ve.setOptional(D,H,"bindMatrixInverse");const xn=H.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ve.setValue(D,"boneTexture",xn.boneTexture,P))}H.isBatchedMesh&&(ve.setOptional(D,H,"batchingTexture"),ve.setValue(D,"batchingTexture",H._matricesTexture,P),ve.setOptional(D,H,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",H._indirectTexture,P),ve.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",H._colorsTexture,P));const Le=J.morphAttributes;if((Le.position!==void 0||Le.normal!==void 0||Le.color!==void 0)&&ee.update(H,J,ie),(oe||$t.receiveShadow!==H.receiveShadow)&&($t.receiveShadow=H.receiveShadow,ve.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ze.envMap.value=kt,ze.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&W.environment!==null&&(ze.envMapIntensity.value=W.environmentIntensity),oe&&(ve.setValue(D,"toneMappingExposure",y.toneMappingExposure),$t.needsLights&&ls(ze,wi),mt&&Z.fog===!0&&Et.refreshFogUniforms(ze,mt),Et.refreshMaterialUniforms(ze,Z,O,k,p.state.transmissionRenderTarget[T.id]),_o.upload(D,ya($t),ze,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(_o.upload(D,ya($t),ze,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ve.setValue(D,"center",H.center),ve.setValue(D,"modelViewMatrix",H.modelViewMatrix),ve.setValue(D,"normalMatrix",H.normalMatrix),ve.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const xn=Z.uniformsGroups;for(let ti=0,ei=xn.length;ti<ei;ti++){const Hi=xn[ti];V.update(Hi,ie),V.bind(Hi,ie)}}return ie}function ls(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function Ns(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,W,J){Dt.get(T.texture).__webglTexture=W,Dt.get(T.depthTexture).__webglTexture=J;const Z=Dt.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=J===void 0,Z.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,W){const J=Dt.get(T);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,J=0){R=T,E=W,b=J;let Z=!0,H=null,mt=!1,Rt=!1;if(T){const kt=Dt.get(T);if(kt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(kt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(kt.__hasExternalTextures)P.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Pt=T.depthTexture;if(kt.__boundDepthTexture!==Pt){if(Pt!==null&&Dt.has(Pt)&&(T.width!==Pt.image.width||T.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const ae=T.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Rt=!0);const jt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[W])?H=jt[W][J]:H=jt[W],mt=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?H=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?H=jt[J]:H=jt,C.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else C.copy(lt).multiplyScalar(O).floor(),U.copy(at).multiplyScalar(O).floor(),N=St;if(wt.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&wt.drawBuffers(T,H),wt.viewport(C),wt.scissor(U),wt.setScissorTest(N),mt){const kt=Dt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,kt.__webglTexture,J)}else if(Rt){const kt=Dt.get(T.texture),ae=W||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,J||0,ae)}S=-1},this.readRenderTargetPixels=function(T,W,J,Z,H,mt,Rt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ht=Ht[Rt]),Ht){wt.bindFramebuffer(D.FRAMEBUFFER,Ht);try{const kt=T.texture,ae=kt.format,jt=kt.type;if(!Ot.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Z&&J>=0&&J<=T.height-H&&D.readPixels(W,J,Z,H,le.convert(ae),le.convert(jt),mt)}finally{const kt=R!==null?Dt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(T,W,J,Z,H,mt,Rt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ht=Ht[Rt]),Ht){const kt=T.texture,ae=kt.format,jt=kt.type;if(!Ot.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=T.width-Z&&J>=0&&J<=T.height-H){wt.bindFramebuffer(D.FRAMEBUFFER,Ht);const Pt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(W,J,Z,H,le.convert(ae),le.convert(jt),0);const Vt=R!==null?Dt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Vt);const Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dm(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.deleteBuffer(Pt),D.deleteSync(Pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,J=0){T.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1]);const Z=Math.pow(2,-J),H=Math.floor(T.image.width*Z),mt=Math.floor(T.image.height*Z),Rt=W!==null?W.x:0,Ht=W!==null?W.y:0;P.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Rt,Ht,H,mt),wt.unbindTexture()},this.copyTextureToTexture=function(T,W,J=null,Z=null,H=0){T.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],W=arguments[2],H=arguments[3]||0,J=null);let mt,Rt,Ht,kt,ae,jt,Pt,Vt,Pe;const ne=T.isCompressedTexture?T.mipmaps[H]:T.image;J!==null?(mt=J.max.x-J.min.x,Rt=J.max.y-J.min.y,Ht=J.isBox3?J.max.z-J.min.z:1,kt=J.min.x,ae=J.min.y,jt=J.isBox3?J.min.z:0):(mt=ne.width,Rt=ne.height,Ht=ne.depth||1,kt=0,ae=0,jt=0),Z!==null?(Pt=Z.x,Vt=Z.y,Pe=Z.z):(Pt=0,Vt=0,Pe=0);const ln=le.convert(W.format),Te=le.convert(W.type);let $t;W.isData3DTexture?(P.setTexture3D(W,0),$t=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),$t=D.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),$t=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);const ye=D.getParameter(D.UNPACK_ROW_LENGTH),qt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ie=D.getParameter(D.UNPACK_SKIP_PIXELS),ue=D.getParameter(D.UNPACK_SKIP_ROWS),oe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ae),D.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);const wi=T.isDataArrayTexture||T.isData3DTexture,ve=W.isDataArrayTexture||W.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ze=Dt.get(T),Le=Dt.get(W),xn=Dt.get(ze.__renderTarget),ti=Dt.get(Le.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,xn.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Ht;ei++)wi&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,H,jt+ei),T.isDepthTexture?(ve&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(W).__webglTexture,H,Pe+ei),D.blitFramebuffer(kt,ae,mt,Rt,Pt,Vt,mt,Rt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ve?D.copyTexSubImage3D($t,H,Pt,Vt,Pe+ei,kt,ae,mt,Rt):D.copyTexSubImage2D($t,H,Pt,Vt,Pe+ei,kt,ae,mt,Rt);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?T.isDataTexture||T.isData3DTexture?D.texSubImage3D($t,H,Pt,Vt,Pe,mt,Rt,Ht,ln,Te,ne.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D($t,H,Pt,Vt,Pe,mt,Rt,Ht,ln,ne.data):D.texSubImage3D($t,H,Pt,Vt,Pe,mt,Rt,Ht,ln,Te,ne):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,H,Pt,Vt,mt,Rt,ln,Te,ne.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,H,Pt,Vt,ne.width,ne.height,ln,ne.data):D.texSubImage2D(D.TEXTURE_2D,H,Pt,Vt,mt,Rt,ln,Te,ne);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ie),D.pixelStorei(D.UNPACK_SKIP_ROWS,ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,oe),H===0&&W.generateMipmaps&&D.generateMipmap($t),wt.unbindTexture()},this.copyTextureToTexture3D=function(T,W,J=null,Z=null,H=0){return T.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],W=arguments[3],H=arguments[4]||0),Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,W,J,Z,H)},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){E=0,b=0,R=null,wt.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class na extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new L;class Ao{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ao(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qr extends cs{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let tr;const zr=new L,er=new L,nr=new L,ir=new ht,Vr=new ht,Jf=new xe,$a=new L,Gr=new L,ja=new L,xd=new ht,Xc=new ht,yd=new ht;class Ja extends Je{constructor(t=new Qr){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new He;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wy(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Ao(n,3,0,!1)),tr.setAttribute("uv",new Ao(n,2,3,!1))}this.geometry=tr,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),Jf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ka($a.set(-.5,-.5,0),nr,a,er,s,r),Ka(Gr.set(.5,-.5,0),nr,a,er,s,r),Ka(ja.set(.5,.5,0),nr,a,er,s,r),xd.set(0,0),Xc.set(1,0),yd.set(1,1);let o=t.ray.intersectTriangle($a,Gr,ja,!1,zr);if(o===null&&(Ka(Gr.set(-.5,.5,0),nr,a,er,s,r),Xc.set(0,1),o=t.ray.intersectTriangle($a,ja,Gr,!1,zr),o===null))return;const l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Jn.getInterpolation(zr,$a,Gr,ja,xd,Xc,yd,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ka(i,t,e,n,s,r){ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*ir.x-s*ir.y,Vr.y=s*ir.x+r*ir.y):Vr.copy(ir),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(Jf)}const Md=new L,Sd=new Re,bd=new Re,Ey=new L,wd=new xe,Za=new L,qc=new Er,Ed=new xe,Yc=new Bo;class Td extends it{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new as),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Er),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(s),t.ray.intersectsSphere(qc)!==!1&&(Ed.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&Yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===U0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,t),bd.fromBufferAttribute(s.attributes.skinWeight,t),Md.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=bd.getComponent(r);if(a!==0){const o=Sd.getComponent(r);wd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ey.copy(Md).applyMatrix4(wd),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Kf extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zf extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Vn,u=Vn,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ad=new xe,Ty=new xe;class Ru{constructor(t=[],e=[]){this.uuid=Zn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new xe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:Ty;Ad.multiplyMatrices(o,e[r]),Ad.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ru(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Zf(e,t,t,Kn,fi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Kf),this.bones.push(a),this.boneInverses.push(new xe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class Vo extends cs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Cd=new xe,nu=new Bo,Qa=new Er,to=new L;class Go extends Je{constructor(t=new He,e=new Vo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;Cd.copy(s).invert(),nu.copy(t.ray).applyMatrix4(Cd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);to.fromBufferAttribute(h,m),Rd(to,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=d,v=f;g<v;g++)to.fromBufferAttribute(h,g),Rd(to,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rd(i,t,e,n,s,r,a){const o=nu.distanceSqToPoint(i);if(o<e){const l=new L;nu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class pn extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],a=[],o=new L,l=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(an(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(an(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Pu extends yi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ay extends Pu{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Iu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const eo=new L,$c=new Iu,jc=new Iu,Jc=new Iu;class Ho extends yi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),c=eo);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=eo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$c.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),jc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),Jc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),jc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Jc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set($c.calc(l),jc.calc(l),Jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Pd(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cy(i,t){const e=1-i;return e*e*t}function Ry(i,t){return 2*(1-i)*i*t}function Py(i,t){return i*i*t}function ia(i,t,e,n){return Cy(i,t)+Ry(i,e)+Py(i,n)}function Iy(i,t){const e=1-i;return e*e*e*t}function Ly(i,t){const e=1-i;return 3*e*e*i*t}function Dy(i,t){return 3*(1-i)*i*i*t}function Ny(i,t){return i*i*i*t}function sa(i,t,e,n,s){return Iy(i,t)+Ly(i,e)+Dy(i,n)+Ny(i,s)}class Qf extends yi{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uy extends yi{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,s.x,r.x,a.x,o.x),sa(t,s.y,r.y,a.y,o.y),sa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tp extends yi{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fy extends yi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ep extends yi{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class np extends yi{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,s.x,r.x,a.x),ia(t,s.y,r.y,a.y),ia(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lu extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Pd(o,l.x,c.x,u.x,h.x),Pd(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var Co=Object.freeze({__proto__:null,ArcCurve:Ay,CatmullRomCurve3:Ho,CubicBezierCurve:Qf,CubicBezierCurve3:Uy,EllipseCurve:Pu,LineCurve:tp,LineCurve3:Fy,QuadraticBezierCurve:ep,QuadraticBezierCurve3:np,SplineCurve:Lu});class Oy extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Co[s.type]().fromJSON(s))}return this}}class iu extends Oy{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tp(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ep(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Qf(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Pu(t,e,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Mi extends He{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/e,h=new L,d=new ht,f=new L,g=new L,v=new L;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const _=n+x*u*s,y=Math.sin(_),A=Math.cos(_);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*y,h.y=t[E].y,h.z=t[E].x*A,a.push(h.x,h.y,h.z),d.x=x/e,d.y=E/(t.length-1),o.push(d.x,d.y);const b=l[3*E+0]*y,R=l[3*E+1],S=l[3*E+0]*A;c.push(b,R,S)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const y=_+x*t.length,A=y,E=y+t.length,b=y+t.length+1,R=y+1;r.push(A,E,R),r.push(b,R,E)}this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.points,t.segments,t.phiStart,t.phiLength)}}class Fi extends Mi{constructor(t=1,e=1,n=4,s=8){const r=new iu;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Fi(t.radius,t.length,t.capSegments,t.radialSegments)}}class En extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,u=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ee extends He{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function x(){const y=new L,A=new L;let E=0;const b=(e-t)/n;for(let R=0;R<=r;R++){const S=[],M=R/r,C=M*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,X=N*l+o,B=Math.sin(X),Y=Math.cos(X);A.x=C*B,A.y=-M*n+m,A.z=C*Y,h.push(A.x,A.y,A.z),y.set(B,b,Y).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-M),S.push(g++)}v.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const M=v[S][R],C=v[S+1][R],U=v[S+1][R+1],N=v[S][R+1];(t>0||S!==0)&&(u.push(M,C,N),E+=3),(e>0||S!==r-1)&&(u.push(C,U,N),E+=3)}c.addGroup(p,E,0),p+=E}function _(y){const A=g,E=new ht,b=new L;let R=0;const S=y===!0?t:e,M=y===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const X=U/s*l+o,B=Math.cos(X),Y=Math.sin(X);b.x=S*Y,b.y=m*M,b.z=S*B,h.push(b.x,b.y,b.z),d.push(0,M,0),E.x=B*.5+.5,E.y=Y*.5*M+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){const N=A+U,X=C+U;y===!0?u.push(X,X+1,N):u.push(X+1,X,N),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qn extends Ee{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Qn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wo extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new L,y=new L,A=new L;for(let E=0;E<e.length;E+=3)f(e[E+0],_),f(e[E+1],y),f(e[E+2],A),l(_,y,A,x)}function l(x,_,y,A){const E=A+1,b=[];for(let R=0;R<=E;R++){b[R]=[];const S=x.clone().lerp(y,R/E),M=_.clone().lerp(y,R/E),C=E-R;for(let U=0;U<=C;U++)U===0&&R===E?b[R][U]=S:b[R][U]=S.clone().lerp(M,U/C)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){const M=Math.floor(S/2);S%2===0?(d(b[R][M+1]),d(b[R+1][M]),d(b[R][M])):(d(b[R][M+1]),d(b[R+1][M+1]),d(b[R+1][M]))}}function c(x){const _=new L;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){const x=new L;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(y,1-A)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){const _=a[x+0],y=a[x+2],A=a[x+4],E=Math.max(_,y,A),b=Math.min(_,y,A);E>.9&&b<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){const y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){const x=new L,_=new L,y=new L,A=new L,E=new ht,b=new ht,R=new ht;for(let S=0,M=0;S<r.length;S+=9,M+=6){x.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),E.set(a[M+0],a[M+1]),b.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),A.copy(x).add(_).add(y).divideScalar(3);const C=m(A);v(E,M+0,x,C),v(b,M+2,_,C),v(R,M+4,y,C)}}function v(x,_,y,A){A<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.vertices,t.indices,t.radius,t.details)}}class Du extends Wo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Du(t.radius,t.detail)}}class os extends iu{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new iu().fromJSON(s))}return this}}const By={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ip(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,d,f;if(n&&(r=Hy(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return la(r,a,e,o,l,f,0),a}};function ip(i,t,e,n,s){let r,a;if(s===t1(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Id(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Id(r,i[r],i[r+1],a);return a&&Xo(a,a.next)&&(ha(a),a=a.next),a}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$y(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zy(i,n,s,r):ky(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ha(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Vy(Rs(i),t,e),la(i,t,e,n,s,r,2)):a===2&&Gy(i,t,e,n,s,r):la(Rs(i),t,e,n,s,r,1);break}}}function ky(i){const t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&cr(s,o,r,l,a,c,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zy(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=o>l?o>c?o:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=su(f,g,t,e,n),x=su(v,m,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&cr(o,u,l,h,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&cr(o,u,l,h,c,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&cr(o,u,l,h,c,d,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&cr(o,u,l,h,c,d,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vy(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Xo(s,r)&&sp(s,n,n.next,r)&&ua(s,r)&&ua(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ha(n),ha(n.next),n=i=r),n=n.next}while(n!==i);return Rs(n)}function Gy(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ky(a,o)){let l=rp(a,o);a=Rs(a,a.next),l=Rs(l,l.next),la(a,t,e,n,s,r,0),la(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hy(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ip(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Jy(c));for(s.sort(Wy),r=0;r<s.length;r++)e=Xy(s[r],e);return e}function Wy(i,t){return i.x-t.x}function Xy(i,t){const e=qy(i,t);if(!e)return t;const n=rp(e,i);return Rs(n,n.next),Rs(e,e.next)}function qy(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&cr(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(h=Math.abs(a-e.y)/(r-e.x),ua(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&Yy(s,e)))&&(s=e,u=h)),e=e.next;while(e!==o);return s}function Yy(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function $y(i,t,e,n){let s=i;do s.z===0&&(s.z=su(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jy(s)}function jy(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function su(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cr(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ky(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zy(i,t)&&(ua(i,t)&&ua(t,i)&&Qy(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Xo(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xo(i,t){return i.x===t.x&&i.y===t.y}function sp(i,t,e,n){const s=io(Ye(i,t,e)),r=io(Ye(i,t,n)),a=io(Ye(e,n,i)),o=io(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&no(i,e,t)||r===0&&no(i,n,t)||a===0&&no(e,i,n)||o===0&&no(e,t,n))}function no(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function io(i){return i>0?1:i<0?-1:0}function Zy(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ua(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function Qy(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rp(i,t){const e=new ru(i.i,i.x,i.y),n=new ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Id(i,t,e,n){const s=new ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ru(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function t1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ss{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ss.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ld(t),Dd(n,t);let a=t.length;e.forEach(Ld);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Dd(n,e[l]);const o=By.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ld(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qo extends He{constructor(t=new os([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:e1;let _,y=!1,A,E,b,R;p&&(_=p.getSpacedPoints(u),y=!0,d=!1,A=p.computeFrenetFrames(u,!1),E=new L,b=new L,R=new L),d||(m=0,f=0,g=0,v=0);const S=o.extractPoints(c);let M=S.shape;const C=S.holes;if(!ss.isClockWise(M)){M=M.reverse();for(let K=0,ft=C.length;K<ft;K++){const D=C[K];ss.isClockWise(D)&&(C[K]=D.reverse())}}const N=ss.triangulateShape(M,C),X=M;for(let K=0,ft=C.length;K<ft;K++){const D=C[K];M=M.concat(D)}function B(K,ft,D){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ft,D)}const Y=M.length,k=N.length;function O(K,ft,D){let zt,yt,Ot;const wt=K.x-ft.x,Zt=K.y-ft.y,Dt=D.x-K.x,P=D.y-K.y,w=wt*wt+Zt*Zt,j=wt*P-Zt*Dt;if(Math.abs(j)>Number.EPSILON){const ot=Math.sqrt(w),pt=Math.sqrt(Dt*Dt+P*P),ct=ft.x-Zt/ot,Gt=ft.y+wt/ot,Et=D.x-P/pt,Bt=D.y+Dt/pt,fe=((Et-ct)*P-(Bt-Gt)*Dt)/(wt*P-Zt*Dt);zt=ct+wt*fe-K.x,yt=Gt+Zt*fe-K.y;const xt=zt*zt+yt*yt;if(xt<=2)return new ht(zt,yt);Ot=Math.sqrt(xt/2)}else{let ot=!1;wt>Number.EPSILON?Dt>Number.EPSILON&&(ot=!0):wt<-Number.EPSILON?Dt<-Number.EPSILON&&(ot=!0):Math.sign(Zt)===Math.sign(P)&&(ot=!0),ot?(zt=-Zt,yt=wt,Ot=Math.sqrt(w)):(zt=wt,yt=Zt,Ot=Math.sqrt(w/2))}return new ht(zt/Ot,yt/Ot)}const tt=[];for(let K=0,ft=X.length,D=ft-1,zt=K+1;K<ft;K++,D++,zt++)D===ft&&(D=0),zt===ft&&(zt=0),tt[K]=O(X[K],X[D],X[zt]);const st=[];let lt,at=tt.concat();for(let K=0,ft=C.length;K<ft;K++){const D=C[K];lt=[];for(let zt=0,yt=D.length,Ot=yt-1,wt=zt+1;zt<yt;zt++,Ot++,wt++)Ot===yt&&(Ot=0),wt===yt&&(wt=0),lt[zt]=O(D[zt],D[Ot],D[wt]);st.push(lt),at=at.concat(lt)}for(let K=0;K<m;K++){const ft=K/m,D=f*Math.cos(ft*Math.PI/2),zt=g*Math.sin(ft*Math.PI/2)+v;for(let yt=0,Ot=X.length;yt<Ot;yt++){const wt=B(X[yt],tt[yt],zt);vt(wt.x,wt.y,-D)}for(let yt=0,Ot=C.length;yt<Ot;yt++){const wt=C[yt];lt=st[yt];for(let Zt=0,Dt=wt.length;Zt<Dt;Zt++){const P=B(wt[Zt],lt[Zt],zt);vt(P.x,P.y,-D)}}}const St=g+v;for(let K=0;K<Y;K++){const ft=d?B(M[K],at[K],St):M[K];y?(b.copy(A.normals[0]).multiplyScalar(ft.x),E.copy(A.binormals[0]).multiplyScalar(ft.y),R.copy(_[0]).add(b).add(E),vt(R.x,R.y,R.z)):vt(ft.x,ft.y,0)}for(let K=1;K<=u;K++)for(let ft=0;ft<Y;ft++){const D=d?B(M[ft],at[ft],St):M[ft];y?(b.copy(A.normals[K]).multiplyScalar(D.x),E.copy(A.binormals[K]).multiplyScalar(D.y),R.copy(_[K]).add(b).add(E),vt(R.x,R.y,R.z)):vt(D.x,D.y,h/u*K)}for(let K=m-1;K>=0;K--){const ft=K/m,D=f*Math.cos(ft*Math.PI/2),zt=g*Math.sin(ft*Math.PI/2)+v;for(let yt=0,Ot=X.length;yt<Ot;yt++){const wt=B(X[yt],tt[yt],zt);vt(wt.x,wt.y,h+D)}for(let yt=0,Ot=C.length;yt<Ot;yt++){const wt=C[yt];lt=st[yt];for(let Zt=0,Dt=wt.length;Zt<Dt;Zt++){const P=B(wt[Zt],lt[Zt],zt);y?vt(P.x,P.y+_[u-1].y,_[u-1].x+D):vt(P.x,P.y,h+D)}}}G(),et();function G(){const K=s.length/3;if(d){let ft=0,D=Y*ft;for(let zt=0;zt<k;zt++){const yt=N[zt];Ut(yt[2]+D,yt[1]+D,yt[0]+D)}ft=u+m*2,D=Y*ft;for(let zt=0;zt<k;zt++){const yt=N[zt];Ut(yt[0]+D,yt[1]+D,yt[2]+D)}}else{for(let ft=0;ft<k;ft++){const D=N[ft];Ut(D[2],D[1],D[0])}for(let ft=0;ft<k;ft++){const D=N[ft];Ut(D[0]+Y*u,D[1]+Y*u,D[2]+Y*u)}}n.addGroup(K,s.length/3-K,0)}function et(){const K=s.length/3;let ft=0;_t(X,ft),ft+=X.length;for(let D=0,zt=C.length;D<zt;D++){const yt=C[D];_t(yt,ft),ft+=yt.length}n.addGroup(K,s.length/3-K,1)}function _t(K,ft){let D=K.length;for(;--D>=0;){const zt=D;let yt=D-1;yt<0&&(yt=K.length-1);for(let Ot=0,wt=u+m*2;Ot<wt;Ot++){const Zt=Y*Ot,Dt=Y*(Ot+1),P=ft+zt+Zt,w=ft+yt+Zt,j=ft+yt+Dt,ot=ft+zt+Dt;rt(P,w,j,ot)}}}function vt(K,ft,D){l.push(K),l.push(ft),l.push(D)}function Ut(K,ft,D){gt(K),gt(ft),gt(D);const zt=s.length/3,yt=x.generateTopUV(n,s,zt-3,zt-2,zt-1);bt(yt[0]),bt(yt[1]),bt(yt[2])}function rt(K,ft,D,zt){gt(K),gt(ft),gt(zt),gt(ft),gt(D),gt(zt);const yt=s.length/3,Ot=x.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);bt(Ot[0]),bt(Ot[1]),bt(Ot[3]),bt(Ot[1]),bt(Ot[2]),bt(Ot[3])}function gt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function bt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Co[s.type]().fromJSON(s)),new qo(n,t.options)}}const e1={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-h),new ht(d,1-g),new ht(v,1-p)]:[new ht(o,1-l),new ht(u,1-h),new ht(f,1-g),new ht(m,1-p)]}};function n1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ar extends Wo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ar(t.radius,t.detail)}}class Yo extends He{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new L,g=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const x=p+m,_=x,y=x+n+1,A=x+n+2,E=x+1;o.push(_,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yr extends He{constructor(t=new os([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(r,3)),this.setAttribute("uv",new Me(a,2));function c(u){const h=s.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;ss.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];ss.isClockWise(x)===!0&&(g[m]=x.reverse())}const v=ss.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){const x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=v.length;m<p;m++){const x=v[m],_=x[0]+h,y=x[1]+h,A=x[2]+h;n.push(_,y,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return i1(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new yr(n,t.curveSegments)}}function i1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class _e extends He{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],_=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){const E=A/e;h.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),h.y=t*Math.cos(a+_*o),h.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(E+y,1-_),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const _=u[p][x+1],y=u[p][x],A=u[p+1][x],E=u[p+1][x+1];(p!==0||a>0)&&f.push(_,y,E),(p!==n-1||l<Math.PI)&&f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vn extends He{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(v),h.y=(t+e*Math.cos(m))*Math.sin(v),h.z=e*Math.sin(m),o.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;a.push(v,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ma extends He{constructor(t=new np(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new ht;let u=new L;const h=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(f,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),p()}function m(_){u=t.getPointAt(_/e,u);const y=a.normals[_],A=a.binormals[_];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,R=Math.sin(b),S=-Math.cos(b);l.x=S*y.x+R*A.x,l.y=S*y.y+R*A.y,l.z=S*y.z+R*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const A=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),b=(s+1)*_+y,R=(s+1)*(_-1)+y;g.push(A,E,R),g.push(E,b,R)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ma(new Co[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class s1 extends cs{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new se(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Nu extends cs{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new se(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}function so(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function r1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function a1(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Nd(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=i[o+l]}return s}function ap(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=i[s++];while(r!==void 0)}class $o{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class o1 extends $o{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rr,endingEnd:rr}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ar:r=t,o=2*e-n;break;case Eo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ar:a=t,l=2*n-e;break;case Eo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}const c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+x*a[c+A]+_*a[l+A]+y*a[h+A];return r}}class op extends $o{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class c1 extends $o{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Si{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=so(e,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:so(t.times,Array),values:so(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new c1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new op(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new o1(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case vc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return vc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&r1(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{const h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const v=e[h+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Ql;class Cr extends Si{constructor(t,e,n){super(t,e,n)}}Cr.prototype.ValueTypeName="bool";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=wo;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class cp extends Si{}cp.prototype.ValueTypeName="color";class Ro extends Si{}Ro.prototype.ValueTypeName="number";class l1 extends $o{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e);let c=t*o;for(let u=c+o;c!==u;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ga extends Si{InterpolantFactoryMethodLinear(t){return new l1(this.times,this.values,this.getValueSize(),t)}}ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;class Rr extends Si{constructor(t,e,n){super(t,e,n)}}Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=wo;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;class da extends Si{}da.prototype.ValueTypeName="vector";class au{constructor(t="",e=-1,n=[],s=Su){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(h1(n[a]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Si.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=a1(l);l=Nd(l,1,u),c=Nd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ro(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,v){if(f.length!==0){const m=[],p=[];ap(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},s=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let x=0;x!==d[g].morphTargets.length;++x){const _=d[g];m.push(_.time),p.push(_.morphTarget===v?1:0)}s.push(new Ro(".morphTargetInfluence["+v+"]",m,p))}l=f.length*a}else{const f=".bones["+e[h].name+"]";n(da,f+".position",d,"pos",s),n(ga,f+".quaternion",d,"rot",s),n(da,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function u1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ro;case"vector":case"vector2":case"vector3":case"vector4":return da;case"color":return cp;case"quaternion":return ga;case"bool":case"boolean":return Cr;case"string":return Rr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function h1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=u1(i.type);if(i.times===void 0){const e=[],n=[];ap(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Ud={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class d1{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const f1=new d1;class Uu{constructor(t){this.manager=t!==void 0?t:f1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Uu.DEFAULT_MATERIAL_NAME="__DEFAULT";class p1 extends Uu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ud.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=ca("img");function l(){u(),Ud.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class m1 extends Uu{constructor(t){super(t)}load(t,e,n,s){const r=new mn,a=new p1(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Fu extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class g1 extends Fu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kc=new xe,Fd=new L,Od=new L;class lp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Au,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bd=new xe,Hr=new L,Zc=new L;class v1 extends lp{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hr),Zc.copy(n.position),Zc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zc),n.updateMatrixWorld(),s.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd)}}class _1 extends Fu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new v1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class x1 extends lp{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kd extends Fu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new x1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class y1{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,a;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,a=s;r!==a;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,s){mi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const a=this._workIndex*r;mi.multiplyQuaternionsFlat(t,a,t,e,t,n),mi.slerpFlat(t,e,t,e,t,a,s)}_lerp(t,e,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*s}}_lerpAdditive(t,e,n,s,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*s}}}const Ou="\\[\\]\\.:\\/",M1=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",S1="[^"+Ou.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",Bu),w1=/(WCOD+)?/.source.replace("WCOD",S1),E1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),T1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),A1=new RegExp("^"+b1+w1+E1+T1+"$"),C1=["material","materials","bones","map"];class R1{constructor(t,e,n){const s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Be{constructor(t,e,n){this.path=e,this.parsedPath=n||Be.parseTrackName(e),this.node=Be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Be.Composite(t,e,n):new Be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(t){const e=A1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);C1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[s];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Be.Composite=R1;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class P1{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,a=r.length,o=new Array(a),l={endingStart:rr,endingEnd:rr};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=O0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,r=t._clip.duration,a=r/s,o=s/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bu:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case Su:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const a=n===B0;if(t===0)return r===-1?s:a&&(r&1)===1?e-s:s;if(n===Df){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=e||s<0){const o=Math.floor(s/e);s-=e*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=ar,s.endingEnd=ar):(t?s.endingStart=this.zeroSlopeAtStart?ar:rr:s.endingStart=Eo,e?s.endingEnd=this.zeroSlopeAtEnd?ar:rr:s.endingEnd=Eo)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}}const I1=new Float32Array(1);class L1 extends Is{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){const d=s[h],f=d.name;let g=u[f];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=e&&e._propertyBindings[h].binding.parsedPath;g=new y1(Be.create(n,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;const h=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[e];a===void 0&&(a={},s[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new op(new Float32Array(2),new Float32Array(2),1,I1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let a=typeof t=="string"?au.findByName(s,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Su),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new P1(this,a,e,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?au.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const zd=new xe;class Vd{constructor(t,e,n=0,s=1/0){this.ray=new Bo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Eu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(t,e=!0,n=[]){return ou(t,this,n,e),n.sort(Gd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ou(t[s],this,n,e);return n.sort(Gd),n}}function Gd(i,t){return i.distance-t.distance}function ou(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ou(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pu);const va=`
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
`;let _s=null;function D1(){return _s||(_s=new Zf(new Uint8Array([120,160,205,238,255]),5,1,_u),_s.minFilter=_s.magFilter=Fn,_s.needsUpdate=!0,_s)}function Yt(i,{map:t=null,grain:e=6,grainAmt:n=.12,tint:s="#9a86c4",rim:r=0,form:a=0,side:o=Bi,transparent:l=!1,opacity:c=1}={}){const u=new Nu({color:i,map:t,gradientMap:D1(),side:o,transparent:l,opacity:c});return u.onBeforeCompile=h=>{Object.assign(h.uniforms,{uTint:{value:new se(s)},uGrain:{value:e},uGrainAmt:{value:n},uRim:{value:r},uRimCol:{value:new se("#ffb98a")},uForm:{value:a}}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; uniform vec3 uTint; uniform float uGrain; uniform float uGrainAmt; uniform float uRim; uniform vec3 uRimCol; uniform float uForm;
${va}`).replace("#include <dithering_fragment>",`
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
}`)},u}const Qc=new Map;function up(i="#7a5646",t=.008,e=12){const n=`${i}|${t}|${e}`;if(Qc.has(n))return Qc.get(n);const s=new Ne({color:i,side:Tn});return s.onBeforeCompile=r=>{r.uniforms.uThick={value:t},r.uniforms.uFreq={value:e},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick; uniform float uFreq;
${va}`).replace("#include <begin_vertex>",`
#include <begin_vertex>
float wob = vnoise(position * uFreq);
transformed += normal * uThick * (0.4 + 1.2 * wob);`)},Qc.set(n,s),s}function Ze(i,t,e,n){const s=new it(i.geometry,up(t,e,n));return s.name=`${i.name||"mesh"}-outline`,i.add(s),i}function N1(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(110,70,90,0.5)"),e.addColorStop(1,"rgba(110,70,90,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new pn(i);return n.colorSpace=De,n}function hp(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#e9e2f0",t.fillRect(0,0,256,256);let e=11;const n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<4;r++)t.fillStyle="rgba(126, 168, 196, 0.38)",t.fillRect(r*64+14,0,26,256),t.fillStyle="rgba(240, 160, 140, 0.34)",t.fillRect(0,r*64+14,256,26);for(let r=0;r<1600;r++)t.fillStyle=`rgba(110, 80, 90, ${n()*.05})`,t.fillRect(n()*256,n()*256,1+n()*2,1);const s=new pn(i);return s.colorSpace=De,s.wrapS=s.wrapT=ki,s.anisotropy=4,s}function U1(i=20261115){let t=i>>>0;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=l=>({t0:l,d:6.5+e()*3,s:.42+.58*Math.pow(e(),.8),seed:1+e()*40});let s=n(.5),r=n(s.t0+s.d*(.75+e()*.2));const a=l=>(l=Math.min(1,Math.max(0,l)),Math.pow(Math.sin(Math.PI*Math.pow(l,.7)),1.3));let o=0;return{at(l){for(;(l-s.t0)/s.d>1.12;)s=r,r=n(s.t0+s.d*(.75+e()*.2)),o++;const c=(l-s.t0)/s.d,u=(l-r.t0)/r.d;return{a:[c,s.s,s.seed],b:[u,r.s,r.seed],wash:Math.max(s.s*a(c),r.s*a(u)),count:o,period:s.d,strength:s.s}}}}const dp=`
uniform vec3 uWA, uWB; uniform float uTime;
float wshape(float p){ p = clamp(p, 0.0, 1.0); return pow(sin(3.14159265 * pow(p, 0.7)), 1.3); }
float wreach(vec3 w, float x, float lag){
  float n = vnoise(vec3(x * 0.0045, w.z, 2.0)) - 0.5;          // 해안선을 따라 도착 시간·높이가 조금씩 다름
  return w.y * wshape(w.x - lag - n * 0.14) * (50.0 + 44.0 * n);
}
float restLine(float x){ return 690.0 + (vnoise(vec3(x * 0.006, 1.0, 0.0)) - 0.5) * 24.0 + sin(x * 0.013 + uTime * 0.4) * 4.0; }
float frontY(float x, float lag){ return restLine(x) + max(wreach(uWA, x, lag), wreach(uWB, x, lag)); }   // 최대 약 778 (마른 모래 기준선 800 미만)
`,fp=i=>typeof window!="undefined"&&window.__ASSETS&&window.__ASSETS[i]||"./"+i,dn={w:1536,h:1024,horizon:355,focusX:768},F1=800,We={x0:-256,w:2048,y0:640,h:512},pp=`
${va}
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
`,O1=`
uniform sampler2D tSky; uniform vec2 uRes; uniform vec4 uView; uniform float uS, uDpr, uTime; uniform vec3 uSky;
${pp}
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
}`,B1=`
uniform sampler2D tSky, tSea, tWaves, tSand, tMap;
uniform vec2 uRes; uniform vec4 uView; uniform float uS, uDpr; uniform vec3 uSky; uniform mat4 uRefVP; uniform vec2 uMapPx;
varying vec3 vWP;
${pp}
${dp}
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
  vec2 muv = vec2((P.x - ${We.x0.toFixed(1)}) / ${We.w.toFixed(1)}, (P.y - ${We.y0.toFixed(1)}) / ${We.h.toFixed(1)});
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
}`,k1=`
uniform sampler2D tPrev; uniform float uDt; varying vec2 vUv;
${va}
${dp}
void main(){
  vec2 P = vec2(${We.x0.toFixed(1)} + vUv.x * ${We.w.toFixed(1)}, ${We.y0.toFixed(1)} + vUv.y * ${We.h.toFixed(1)});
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
}`;function z1(i,{mapW:t=1024}={}){const e=new m1;let n=4;const s={done:!1},r=k=>{const O=e.load(fp(`bg/${k}.webp`),()=>{--n===0&&(s.done=!0)});return O.colorSpace=De,O.minFilter=Fn,O.generateMipmaps=!1,O},a=t/4,o=()=>new vi(t,a,{type:ci,depthBuffer:!1,minFilter:Fn,magFilter:Fn});let l=o(),c=o();const u={uRes:{value:new ht(1,1)},uView:{value:new Re(1,1,0,0)},uS:{value:1},uDpr:{value:1},uSky:{value:new L(0,1,0)},uTime:{value:0},uWA:{value:new L(-1,0,1)},uWB:{value:new L(-1,0,2)}},h={value:r("sky")},d=new it(new qe(2,2),new On({uniforms:{tSky:h,...u},depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:O1}));d.frustumCulled=!1,d.renderOrder=-100;const f={tSky:h,tSea:{value:r("sea")},tWaves:{value:r("waves")},tSand:{value:r("sand")},tMap:{value:l.texture},uRefVP:{value:new xe},uMapPx:{value:new ht(1/t,1/a)},...u},g=new He,v=400,m=-900,p=40;g.setAttribute("position",new en(new Float32Array([-v,0,m,v,0,m,-v,0,p,v,0,p]),3)),g.setIndex([0,2,1,1,2,3]);const x=new it(g,new On({uniforms:f,vertexShader:"varying vec3 vWP; void main(){ vWP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vWP, 1.0); }",fragmentShader:B1}));x.frustumCulled=!1,x.renderOrder=-50;const _=new na,y=new ko(-1,1,1,-1,0,1),A={tPrev:{value:null},uDt:{value:.1},uTime:u.uTime,uWA:u.uWA,uWB:u.uWB},E=new it(new qe(2,2),new On({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:k1}));E.frustumCulled=!1,_.add(E);const b=new na,R=new On({uniforms:{tStamp:{value:null},uAmt:{value:1}},depthTest:!1,depthWrite:!1,transparent:!0,side:Ge,blending:yf,blendEquation:Di,blendSrc:pl,blendDst:pl,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4((modelMatrix * vec4(position, 1.0)).xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D tStamp; uniform float uAmt; varying vec2 vUv; void main(){ gl_FragColor = vec4(0.0, texture2D(tStamp, vUv).a * uAmt, 0.0, 0.0); }"}),S=new it(new qe(1,1),R);S.frustumCulled=!1,b.add(S);let M=!1,C=0;function U(k){const O=i.getRenderTarget(),tt=i.autoClear;if(!M){for(const st of[l,c])i.setRenderTarget(st),i.setClearColor(0,1),i.clear();M=!0}A.tPrev.value=l.texture,A.uDt.value=k,i.setRenderTarget(c),i.render(_,y),[l,c]=[c,l],f.tMap.value=l.texture,i.setRenderTarget(O),i.autoClear=tt}function N(k,O,tt,st,lt,at=1,St=!1){R.blendEquation=St?Mf:Di;const G=new pn(k);G.flipY=!0,R.uniforms.tStamp.value=G,R.uniforms.uAmt.value=at;const et=(O-We.x0)/We.w,_t=(tt-We.y0)/We.h;S.position.set(et*2-1,_t*2-1,0),S.scale.set(st/We.w*2,-(lt/We.h)*2,1);const vt=i.getRenderTarget(),Ut=i.autoClear;i.autoClear=!1,i.setRenderTarget(l),i.render(b,y),i.setRenderTarget(vt),i.autoClear=Ut,G.dispose()}function X(k=We.x0,O=We.y0,tt=We.w,st=We.h){const lt=Math.max(0,Math.floor((k-We.x0)/We.w*t)),at=Math.max(0,Math.floor((O-We.y0)/We.h*a)),St=Math.max(1,Math.min(t-lt,Math.round(tt/We.w*t))),G=Math.max(1,Math.min(a-at,Math.round(st/We.h*a))),et=new Uint8Array(St*G*4);i.readRenderTargetPixels(l,lt,at,St,G,et);let _t=0,vt=0;for(let rt=0;rt<et.length;rt+=4)_t+=et[rt],vt+=et[rt+1];const Ut=St*G*255;return[_t/Ut,vt/Ut]}function B(k,O,tt){const st=k/O<1;let lt,at,St,G=0;if(st)lt=O/dn.h,at=k/2-dn.focusX*lt,St=0;else{lt=Math.max(k/dn.w,O/dn.h);const et=O/lt,_t=Math.max(0,F1-.93*et),vt=Math.min(dn.h-et,200,dn.horizon-.12*et);G=Math.min(dn.h-et,Math.max(_t,Math.min(vt,dn.horizon-.2*et))),at=(k-dn.w*lt)/2,St=-G*lt}return u.uRes.value.set(Math.round(k*tt),Math.round(O*tt)),u.uView.value.set(k,O,at,St),u.uS.value=lt,u.uDpr.value=tt,{portrait:st,scale:lt,tx:at,ty:St,horizonFrac:(St+dn.horizon*lt)/O,w:k,h:O,stageTop:-St/lt,stageBottom:(O-St)/lt}}function Y(k,O,tt,st=1){u.uTime.value=k,u.uWA.value.fromArray(tt.a),u.uWB.value.fromArray(tt.b),C+=O;let lt=0;for(;C>=.1&&lt<3*st;)U(.1),C-=.1,lt++;C>.3*st&&(C=0)}return{sky:d,ground:x,layout:B,update:Y,stamp:N,readMap:X,ready:s,shared:u,setRef:k=>f.uRefVP.value.copy(k),setSky:(k,O)=>{u.uSky.value.x=k,u.uSky.value.y=O},setOffset:k=>{u.uSky.value.z=k},mapSize:[t,a]}}const Hd="#7a5646",mp={strawHat:{slot:"head",label:"밀짚모자",build(){const i=new Wt;i.name="item:strawHat";const t=Yt("#ecd096",{grain:30,grainAmt:.22,tint:"#b49ac0",rim:.35}),e=new it(new Ee(.25,.27,.02,40),t);e.position.y=-.035,e.castShadow=!0,Ze(e,Hd,.006,20);const n=e.geometry.attributes.position;for(let a=0;a<n.count;a++){const o=Math.hypot(n.getX(a),n.getZ(a));o>.2&&n.setY(a,n.getY(a)-(o-.2)*.35)}e.geometry.computeVertexNormals();const s=new it(new _e(.15,32,16,0,Math.PI*2,0,Math.PI/2),t);s.scale.set(1,.72,.95),s.position.y=-.03,s.castShadow=!0,Ze(s,Hd,.006,20);const r=new it(new Ee(.152,.152,.032,40,1,!0),Yt("#ec8f7c",{grain:12,side:Ge}));return r.position.y=-.012,r.scale.z=.95,i.add(e,s,r),i.rotation.z=.12,i.scale.setScalar(1.35),i}},glasses:{slot:"face",label:"안경",build(){const i=new Wt;i.name="item:glasses";const t=Yt("#8a5a46",{grain:8,rim:.2}),e=new Ne({color:"#cfe6ee",transparent:!0,opacity:.22,depthWrite:!1});for(const s of[-1,1]){const r=new it(new vn(.052,.008,10,36),t);r.position.set(s*.092,0,-.012),r.scale.y=.92,i.add(r);const a=new it(new En(.052,28),e);a.position.set(s*.092,0,-.012),a.rotation.y=Math.PI,i.add(a);const o=new it(new Ee(.005,.005,.17,6),t);o.rotation.x=Math.PI/2,o.position.set(s*.146,0,.07),i.add(o)}const n=new it(new Ee(.0055,.0055,.06,6),t);return n.rotation.z=Math.PI/2,n.position.set(0,.012,-.014),i.add(n),i}}},V1="#f6db8c",ku="#7c573f",G1=[[0,0],[.17,.01],[.27,.05],[.325,.14],[.34,.26],[.33,.38],[.3,.49],[.272,.58],[.262,.65],[.266,.73],[.258,.81],[.232,.89],[.18,.96],[.1,1.01],[0,1.03]];function H1(){const t=new Lu(G1.map(([o,l])=>new ht(o,l))).getPoints(48).map(o=>new ht(Math.max(0,o.x),o.y));t[0].x=0,t[t.length-1].x=0;const e=new Mi(t,48);e.scale(1,1,.9);const n=e.attributes.position,s=[],r=[],a=(o,l,c)=>{const u=Math.min(1,Math.max(0,(c-o)/(l-o)));return u*u*(3-2*u)};for(let o=0;o<n.count;o++){const l=n.getY(o),c=a(.58,.74,l),u=a(.28,.5,l),h=u-c,d=1-u;s.push(0,1,2,0),r.push(d,h,c,0)}return e.setAttribute("skinIndex",new Tu(s,4)),e.setAttribute("skinWeight",new Me(r,4)),e}function Nn(i,t,e,{outline:n=!0,shadow:s=!0}={}){const r=new it(i,t);return r.name=e,r.castShadow=s,n&&Ze(r,ku,.006,16),r}function W1(){const n=[[.338,.29],[.355,.26],[.358,.2],[.362,.13],[.385,.06],[.44,.022],[.52,.01],[.585,.008]],s=l=>{const c=l*(n.length-1),u=Math.min(n.length-2,Math.floor(c)),h=c-u;return[n[u][0]+(n[u+1][0]-n[u][0])*h,n[u][1]+(n[u+1][1]-n[u][1])*h]},r=new qe(1,1,40,18),a=r.attributes.position,o=r.attributes.uv;for(let l=0;l<a.count;l++){const c=o.getX(l),u=1-o.getY(l),h=(c-.5)*2*2,d=Math.abs(c-.5)*2;let[f,g]=s(u);const v=.036*Math.pow(u,1.2)*(Math.sin(h*6+.7)+.45*Math.sin(h*11+2.1));f+=v+.012*Math.sin(h*3.1),u<.12&&(f+=.018*(1-u/.12)),g+=(d*d*.02+(c-.5)*.07)*(1-u),u>.8&&(g=Math.max(.006,g+.006*Math.sin(h*9))),a.setXYZ(l,Math.sin(h)*f,g,-Math.cos(h)*f*.9)}return r.computeVertexNormals(),r}function X1(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#efe2cf",t.fillRect(0,0,256,256);let e=3;const n=()=>(e=e*16807%2147483647)/2147483647;for(let r=0;r<1400;r++){const a=n()*256,o=n()*256,l=2+n()*4,c=t.createRadialGradient(a-1,o-1,0,a,o,l);c.addColorStop(0,"rgba(255,250,240,.9)"),c.addColorStop(.7,"rgba(236,220,198,.5)"),c.addColorStop(1,"rgba(180,150,120,0)"),t.fillStyle=c,t.beginPath(),t.arc(a,o,l,0,6.3),t.fill()}for(let r=0;r<6;r++)t.fillStyle="rgba(176,120,96,.10)",t.fillRect(0,r*44+10,256,12),t.fillRect(r*44+10,0,12,256);const s=new pn(i);return s.colorSpace=De,s.wrapS=s.wrapT=ki,s.repeat.set(3,2),s}function q1(i=null){const t=new Wt;t.name="shawl";const e=Yt("#ffffff",{map:i||X1(),grain:30,grainAmt:.18,tint:"#a08ac8",rim:.35,side:Ge}),n=[[.27,.225],[.33,.175],[.385,.09],[.41,-.02],[.425,-.14],[.43,-.26]],s=g=>{const v=g*(n.length-1),m=Math.min(n.length-2,Math.floor(v)),p=v-m;return[n[m][0]+(n[m+1][0]-n[m][0])*p,n[m][1]+(n[m+1][1]-n[m][1])*p]},r=2,a=(g,v)=>{const m=(g-.5)*2*r;let[p,x]=s(v);p+=.012*Math.sin(m*7)*v*v+.01+.028*Math.pow(Math.sin(m*3.2),2)*Math.pow(Math.sin(v*Math.PI*2.2+.4),2);const _=Math.abs(g-.5)*2;return x-=_*_*.05*v,new L(Math.sin(m)*p,x,Math.cos(m)*p*.9)},o=48,l=16,c=new qe(1,1,o,l),u=c.attributes.position,h=c.attributes.uv;for(let g=0;g<u.count;g++){const v=a(h.getX(g),1-h.getY(g));u.setXYZ(g,v.x,v.y,v.z)}c.computeVertexNormals();const d=new it(c,e);d.castShadow=!0,t.add(d);const f=(g,v)=>{const m=new it(new ma(new Ho(g),g.length*6,v,8,!1),e);m.castShadow=!0,Ze(m,ku,.005,14),t.add(m)};f(Array.from({length:13},(g,v)=>a(v/12,0).add(new L(0,.015,0))),.058);for(const g of[0,1])f(Array.from({length:8},(v,m)=>a(g,m/7)),.038);return f(Array.from({length:13},(g,v)=>a(v/12,1)),.036),t}function Y1({shawlMap:i=null}={}){const t=new Wt;t.name="seal";const e=Yt(V1,{grain:6,grainAmt:.22,tint:"#c4a0b0",rim:.45,form:1}),n=Yt("#fbecc4",{grain:9,grainAmt:.1,tint:"#c4a0b0",rim:.3,form:.6}),s=new Ne({color:"#3d2c25"}),r=(rt,gt,bt,K,ft)=>{const D=new Kf;return D.name=rt,D.position.set(gt,bt,K),ft&&ft.add(D),D},a=r("root",0,0,0),o=r("spine",0,.42,0,a),l=r("head",0,.24,0,o),c=r("armL",-.255,.05,-.05,o),u=r("armR",.255,.05,-.05,o),h=r("footL",-.12,.07,-.22,a),d=r("footR",.12,.07,-.22,a),f=r("book",0,.03,-.37,o);f.scale.setScalar(1.75),l.rotation.x=-.26,f.rotation.x=-1.05;const g=H1(),v=new Td(g,e);v.name="body",v.castShadow=!0,v.add(a);const m=new Ru([a,o,l,c,u,h,d,f]);v.bind(m);const p=new Td(g,up(ku,.0045,14));p.name="body-outline",v.add(p),p.bind(m,v.bindMatrix),t.add(v);const x=new _e(.021,14,10);for(const rt of[-1,1]){const gt=new it(x,s);gt.name=rt<0?"eyeL":"eyeR",gt.position.set(rt*.092,.17,-.212),gt.scale.set(1,1.15,.6),l.add(gt);const bt=new it(new En(.034,18),new Ne({color:"#f2a0a0",transparent:!0,opacity:.45,depthWrite:!1}));bt.position.set(rt*.15,.11,-.195),bt.rotation.y=Math.PI+rt*-.62,bt.scale.y=.7,bt.name=rt<0?"blushL":"blushR",l.add(bt);const K=Nn(new _e(.048,18,12),n,rt<0?"muzzleL":"muzzleR",{outline:!1});K.position.set(rt*.038,.095,-.222),K.scale.set(1,.85,.7),l.add(K)}const _=new it(new _e(.02,12,8),s);_.name="nose",_.position.set(0,.125,-.252),_.scale.set(1.3,.85,.8),l.add(_);const y=Nn(new _e(.2,24,16),n,"belly",{outline:!1});y.position.set(0,-.12,-.215),y.scale.set(1.05,1.3,.35),o.add(y);const A=new _e(.07,18,12);for(const[rt,gt]of[[c,-1],[u,1]]){const bt=Nn(A,e,`${rt.name}-flipper`);bt.scale.set(.8,1.7,.62),bt.position.set(0,-.09,0),rt.add(bt),rt.rotation.set(1.45,0,gt*.3)}const E=new _e(.07,18,12);for(const[rt,gt]of[[h,-1],[d,1]]){const bt=Nn(E,e,`${rt.name}-flipper`);bt.scale.set(.9,.55,1.5),bt.position.set(0,0,-.06),rt.add(bt),rt.rotation.set(.15,gt*.25,0)}const b=Yt("#f8efdc",{grain:14,tint:"#b6a6cf",rim:.2}),R=Yt("#6286a8",{grain:10});for(const rt of[-1,1]){const gt=new Wt,bt=Nn(new Ke(.15,.2,.024),b,"pages");bt.position.x=rt*.08;const K=new it(new Ke(.16,.21,.007),R);K.position.set(rt*.082,0,-.016),K.castShadow=!0,gt.add(bt,K),gt.rotation.y=rt*-.4,f.add(gt)}const S=(rt,gt,bt,K,ft,D=0)=>{const zt=new Je;return zt.name=`slot:${rt}`,zt.position.set(bt,K,ft),zt.rotation.x=D,gt.add(zt),zt},M={head:S("head",l,0,.345,0,.08),face:S("face",l,0,.17,-.22),neck:S("neck",o,0,.2,0),back:S("back",o,0,0,.27),hand:S("hand",f,0,0,0)},C=new vn(.024,.0062,6,16,Math.PI),U=[-1,1].map(rt=>{const gt=new it(C,s);return gt.name=rt<0?"lidL":"lidR",gt.position.set(rt*.092,.162,-.216),gt.rotation.y=Math.PI,gt.visible=!1,l.add(gt),gt}),N=new Wt;N.name="mug";{const rt=Nn(new Ee(.05,.043,.095,18),Yt("#fbf3e6",{grain:30}),"mug-cup");N.add(rt);const gt=new it(new Ee(.0515,.048,.026,18,1,!0),Yt("#6fb0c6",{grain:20}));N.add(gt);const bt=Nn(new vn(.026,.008,6,12,Math.PI),Yt("#fbf3e6"),"mug-handle");bt.position.x=.05,bt.rotation.z=-Math.PI/2,N.add(bt);const K=new it(new En(.045,16),new Ne({color:"#9a6240"}));K.rotation.x=-Math.PI/2,K.position.y=.042,N.add(K)}N.position.set(0,-.2,-.04),N.rotation.set(-2.3,0,0),N.visible=!1,u.add(N);const X=new Wt;X.name="wine";{const rt=new Nu({color:"#eef8fa",transparent:!0,opacity:.45,depthWrite:!1}),gt=new it(new _e(.048,18,12,0,Math.PI*2,Math.PI*.32,Math.PI*.68),rt);gt.position.y=.045,gt.scale.set(1,1.15,1),X.add(gt);const bt=new it(new _e(.044,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),new Ne({color:"#9b2340"}));bt.renderOrder=3,bt.position.y=.045,bt.scale.set(1,1.1,1),X.add(bt);const K=new it(new En(.043,16),new Ne({color:"#a8294a"}));K.rotation.x=-Math.PI/2,K.position.y=.045,K.renderOrder=3,X.add(K);const ft=Nn(new Ee(.006,.007,.075,8),rt,"wine-stem",{outline:!1});ft.position.y=-.03,X.add(ft);const D=Nn(new Ee(.032,.034,.006,16),rt,"wine-foot",{outline:!1});D.position.y=-.068,X.add(D)}X.position.set(0,-.21,-.05),X.rotation.set(-2.3,0,0),X.scale.setScalar(1.45),X.visible=!1,u.add(X);const B=new Wt;B.name="leaf",B.rotation.y=-.4,f.add(B);{const rt=Nn(new Ke(.145,.195,.004),b,"leaf-page");rt.position.set(.078,0,.015),B.add(rt)}B.visible=!1;const Y=hp();Y.repeat.set(2.2,1.4);const k=new it(W1(),Yt("#ffffff",{map:Y,grain:5,tint:"#a08ac8",rim:.2,side:Ge}));k.name="blanket",k.castShadow=!0,k.receiveShadow=!0,k.visible=!1,a.add(k);const O=mp.glasses.build();O.visible=!1,M.face.add(O);const tt=[l.getObjectByName("eyeL"),l.getObjectByName("eyeR")],st=q1(i);st.visible=!1,o.add(st);const lt=new Wt;lt.name="skewer";{const rt=Nn(new Ee(.008,.01,.62,6),Yt("#b98a5a"),"stick");rt.position.y=-.26,lt.add(rt);const gt=Nn(new Fi(.045,.2,6,12),Yt("#fff8ea",{grain:20}),"tteok");gt.position.y=-.5,lt.add(gt);for(let bt=0;bt<6;bt++){const K=new it(new En(.012,8),new Ne({color:"#c9874a",transparent:!0,opacity:0})),ft=bt*1.7;K.position.set(Math.cos(ft)*.046,-.43-bt%3*.06,Math.sin(ft)*.046),K.lookAt(K.position.clone().multiplyScalar(2).setY(K.position.y)),K.name="toast",lt.add(K)}}lt.position.set(0,-.17,-.03),lt.rotation.set(-1.05,0,.55),lt.visible=!1,u.add(lt);const at=new Wt,St=new Wt;l.add(at,St);const G=Yt("#f6b8b4",{grain:10,rim:.2});for(const rt of[-1,1]){const gt=Nn(new _e(.075,18,12),e,"earBear");gt.scale.set(1,1,.55),gt.position.set(rt*.235,.285,.02),gt.rotation.z=rt*-.75,gt.scale.multiplyScalar(1.1),at.add(gt);const bt=new it(new En(.045,16),G);bt.position.set(rt*.235,.285,-.025),bt.rotation.set(0,Math.PI,rt*.75),at.add(bt);const K=Nn(new Fi(.05,.2,6,14),e,"earBunny");K.scale.set(1,1,.5),K.position.set(rt*.085,.47,.03),K.rotation.z=rt*-.22,K.rotation.x=.12,St.add(K);const ft=new it(new Fi(.028,.15,4,10),G);ft.scale.set(1,1,.3),ft.position.set(rt*.085,.47,.006),ft.rotation.z=rt*-.22,ft.rotation.x=.12,St.add(ft)}at.visible=St.visible=!1;const et=new it(new Qn(.03,.13,10),Yt("#f08a3c",{grain:10,rim:.3}));et.rotation.x=-Math.PI/2,et.position.set(0,.125,-.3),et.visible=!1,l.add(et);const _t={seal:{name:"노란 물범",fur:"#f6db8c",cream:"#fbecc4"},bear:{name:"곰돌이",fur:"#c99670",cream:"#f3dcc0"},bunny:{name:"하얀 토끼",fur:"#fbf4ea",cream:"#ffffff"},snowman:{name:"눈사람",fur:"#fdfcfa",cream:"#ffffff"}};let vt="seal";function Ut(rt){_t[rt]||(rt="seal"),vt=rt;const gt=_t[rt];e.color.set(gt.fur),n.color.set(gt.cream),at.visible=rt==="bear",St.visible=rt==="bunny",et.visible=rt==="snowman";const bt=l.getObjectByName("nose");return bt&&(bt.visible=rt!=="snowman"),gt.name}return{group:t,body:v,skeleton:m,bones:{root:a,spine:o,head:l,armL:c,armR:u,footL:h,footR:d,book:f},slots:M,extras:{lids:U,eyes:tt,mug:N,wine:X,blushes:[l.getObjectByName("blushL"),l.getObjectByName("blushR")],leaf:B,blanket:k,glasses:O,shawl:st,skewer:lt},setKind:Ut,get kind(){return vt},KINDS:_t}}const Wd=30,gp=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),wn=(i,t,e)=>gp((i-t)/(e-t)),he=(i,t,e,n,s)=>wn(i,t,e)*(1-wn(i,n,s)),ro=(i,t,e=9,n=5)=>i<t?0:Math.exp(-(i-t)*n)*Math.sin((i-t)*e),ri=(i,t,e)=>Math.exp(-(((i-t)/e)**2)),Wr=new mi,$1=new _i;function $n(i,t,e){const n=Math.round(t*Wd)+1,s=Array.from({length:n},(o,l)=>l/Wd),r=[];for(const[o,l]of Object.entries(e)){const c=o.split(".").pop(),u=[];for(const h of s){const d=l(h);c==="quaternion"?(Wr.setFromEuler($1.set(d[0]||0,d[1]||0,d[2]||0)),u.push(Wr.x,Wr.y,Wr.z,Wr.w)):u.push(d[0]||0,d[1]||0,d[2]||0)}r.push(c==="quaternion"?new ga(o,s,u):new da(o,s,u))}const a=new au(i,t,r);return a.blendMode=bu,a}const xs=i=>({"book.position":t=>[0,-.11*i(t),.1*i(t)],"book.quaternion":t=>[-.45*i(t),0,.12*i(t)]}),tl={read:{loop:!0,clip:()=>{const t=e=>.5-.5*Math.cos(e*2*Math.PI/3.6);return $n("read",7.2,{"spine.scale":e=>[.008*t(e),.02*t(e),.012*t(e)],"head.quaternion":e=>[.03*Math.sin(e*2*Math.PI/7.2),.05*Math.sin(e*2*Math.PI/7.2+1.2),.02*Math.sin(e*2*Math.PI/7.2+.4)],"book.position":e=>[0,.005*t(e),0]})}},page:{D:1.9,show:{leaf:[.35,1.45]},cues:[[.45,"page"]],clip:()=>{const t=n=>he(n,.05,.4,1.25,1.75),e=n=>wn(n,.4,1.2);return $n("page",1.9,{"armR.quaternion":n=>[.25*t(n),0,-.15*t(n)-.55*e(n)*t(n)],"leaf.quaternion":n=>[0,-2.3*wn(n,.42,1.25)-.08*ro(n,1.25,14,7),0],"head.quaternion":n=>[.03*t(n),(-.1+.22*e(n))*t(n),.04*Math.sin(Math.PI*e(n))],"spine.quaternion":n=>[0,.05*Math.sin(Math.PI*e(n)),0],"book.quaternion":n=>[.05*ri(n,.5,.15),0,0]})}},coffee:{D:3.8,eyes:i=>he(i,1.15,1.35,2.5,2.75),show:{mug:[.2,3.45]},cues:[[1.25,"sip"],[2.6,"ahh"],[3.35,"clink"]],clip:()=>{const t=s=>he(s,0,.5,3.1,3.7),e=s=>he(s,.35,1.1,2.7,3.4),n=s=>he(s,1.05,1.35,2.3,2.7);return $n("coffee",3.8,{...xs(t),"armR.quaternion":s=>[.95*e(s)+.15*n(s),0,-.5*e(s)],"armL.quaternion":s=>[-.25*t(s),0,0],"head.quaternion":s=>[.34*e(s)+.12*n(s)-.05*ri(s,1.6,.1),-.06*e(s),.05*n(s)],"spine.quaternion":s=>[.06*n(s),0,0],"spine.scale":s=>[.02*ri(s,2.65,.2),-.035*ri(s,2.65,.2),.02*ri(s,2.65,.2)]})}},sea:{D:6.4,sleepy:!0,eyes:i=>.55*he(i,2.4,2.8,3.7,4.1),cues:[[.3,"breeze"]],clip:()=>{const t=e=>he(e,.25,1.9,4.6,6.2);return $n("sea",6.4,{"head.quaternion":e=>[.42*t(e)+.03*Math.sin(e*1.3)*t(e),.95*t(e),-.06*t(e)],"spine.quaternion":e=>[.04*t(e),.45*t(e),0],"root.quaternion":e=>[0,.12*t(e),0],"spine.scale":e=>[0,.03*ri(e,3.2,.5),0],...xs(e=>.6*t(e))})}},stretch:{D:3.9,eyes:i=>he(i,.5,.8,2.6,2.9),cues:[[.5,"stretch"],[2.55,"plop"]],clip:()=>{const t=s=>he(s,.45,1.15,2.4,2.75),e=s=>he(s,0,.4,.45,.75),n=s=>he(s,1.15,1.35,2.2,2.4)*Math.sin(s*38);return $n("stretch",3.9,{...xs(s=>he(s,.1,.55,2.9,3.6)),"spine.scale":s=>[-.03*t(s)+.03*e(s)+.04*ro(s,2.6,16,6),.09*t(s)-.04*e(s)-.05*ro(s,2.6,16,6),0],"root.position":s=>[0,.02*t(s)+.025*Math.max(0,ro(s,2.6,13,6)),0],"armL.quaternion":s=>[1.3*t(s)+.05*n(s),0,-1.2*t(s)],"armR.quaternion":s=>[1.3*t(s)-.05*n(s),0,1.2*t(s)],"head.quaternion":s=>[.4*t(s)-.08*e(s),0,.03*n(s)],"footL.quaternion":s=>[-.35*t(s),0,0],"footR.quaternion":s=>[-.35*t(s),0,0]})}},doze:{D:6.6,sleepy:!0,eyes:i=>wn(i,.4,1.3)*(1-wn(i,4.15,4.25)),cues:[[1,"snore"],[4.15,"wake"]],clip:()=>{const t=s=>.22*he(s,1,1.9,2,2.4)+.36*he(s,2.6,3.6,4.1,4.3)+.06*he(s,.3,.9,3.8,4.2),e=s=>s<4.12?0:Math.exp(-(s-4.12)*3.5)*Math.cos((s-4.12)*9)*(1-wn(s,5.4,6.2)),n=s=>he(s,4.5,4.7,5.3,5.6)*Math.sin((s-4.5)*17);return $n("doze",6.6,{"head.quaternion":s=>[-t(s)+.14*Math.max(0,e(s)),.22*n(s),.06*he(s,1,2,3.8,4.2)],"spine.quaternion":s=>[-.35*t(s),0,0],"book.position":s=>[0,-.06*t(s)/.36*(s<4.2?1:0),0],"book.quaternion":s=>[.4*t(s),0,0],"root.position":s=>[0,.05*Math.max(0,e(s)),0],"spine.scale":s=>[0,.05*Math.max(0,e(s)),0],"armL.quaternion":s=>[-.25*t(s)+.3*Math.max(0,e(s)),0,-.25*Math.max(0,e(s))],"armR.quaternion":s=>[-.25*t(s)+.3*Math.max(0,e(s)),0,.25*Math.max(0,e(s))],"eyeL.scale":s=>[.25*Math.max(0,e(s)),.45*Math.max(0,e(s)),0],"eyeR.scale":s=>[.25*Math.max(0,e(s)),.45*Math.max(0,e(s)),0]})}},clap:{D:3,eyes:i=>he(i,.45,.6,2.3,2.5),cues:[[.62,"pat"],[.98,"pat"],[1.34,"pat"],[1.7,"pat"],[.55,"coo"]],clip:()=>{const t=n=>he(n,.1,.5,2.1,2.7),e=n=>n>.45&&n<1.9?.5-.5*Math.cos((n-.45)*Math.PI*2/.36):0;return $n("clap",3,{...xs(t),"armL.quaternion":n=>[.3*t(n),0,(.7+.8*e(n))*t(n)],"armR.quaternion":n=>[.3*t(n),0,-(.7+.8*e(n))*t(n)],"root.position":n=>[0,.018*e(n)*t(n),0],"spine.scale":n=>[.015*e(n)*t(n),-.02*e(n)*t(n),0],"head.quaternion":n=>[.22*t(n),-.5*t(n),.1*Math.sin(n*5)*t(n)]})}},hello:{D:3,eyes:i=>he(i,.9,1,2,2.1),cues:[[.35,"coo"],[.5,"flap"]],clip:()=>{const t=n=>he(n,.1,.55,2.3,2.85),e=n=>he(n,0,.45,2.4,2.95);return $n("hello",3,{"armR.quaternion":n=>[1.5*t(n),0,.85*t(n)+.4*t(n)*Math.sin(Math.max(0,n-.5)*12)],"head.quaternion":n=>[.2*e(n),-.85*e(n),.14*e(n)*Math.sin(Math.max(0,n-.3)*4.5)],"spine.quaternion":n=>[0,-.25*e(n),.05*t(n)],"spine.scale":n=>[0,.02*t(n),0]})}},write:{D:3.2,cues:[[.6,"scratch"]],clip:()=>{const t=n=>he(n,.1,.65,2.5,3.1),e=n=>he(n,.6,.75,2.3,2.5);return $n("write",3.2,{...xs(t),"root.quaternion":n=>[-.28*t(n),-.35*t(n),0],"spine.quaternion":n=>[-.25*t(n),0,0],"head.quaternion":n=>[-.2*t(n),0,.05*Math.sin(n*7)*e(n)],"armR.quaternion":n=>[-.55*t(n)+.12*Math.sin(n*15)*e(n),0,-.2*t(n)+.25*Math.sin(n*9.5)*e(n)]})}},tteok:{D:7.6,eyes:i=>he(i,4.6,4.8,6.4,6.7),show:{skewer:[.25,7]},cues:[[1,"sizzle"],[2.4,"sizzle"],[4.1,"ahh"],[4.7,"nyam"]],clip:()=>{const t=r=>he(r,0,.5,6.9,7.5),e=r=>he(r,.3,1,3.3,4),n=r=>he(r,3.5,4.3,6.6,7.2),s=r=>Math.sin(r*5)*e(r);return $n("tteok",7.6,{...xs(t),"armR.quaternion":r=>[.55*e(r)+.95*n(r),.15*s(r),-.9*e(r)-.45*n(r)],"armL.quaternion":r=>[-.25*t(r),0,0],"head.quaternion":r=>[.1*e(r)+.3*n(r)+.06*Math.sin(r*9)*he(r,4.7,4.9,6.2,6.6),-.35*e(r),.06*e(r)],"spine.quaternion":r=>[.05*e(r),-.18*e(r),0],"spine.scale":r=>[.02*ri(r,4.7,.2),-.03*ri(r,4.7,.2),.02*ri(r,4.7,.2)]})}},wine:{D:12.6,show:{wine:[.25,3.35]},sleepy:i=>i>3.6&&i<8.95,eyes:i=>i<3.6?he(i,1.25,1.4,2.5,2.7):wn(i,3.9,4.6)*(1-wn(i,8.9,8.98)),blush:i=>wn(i,2.4,3.8)*(1-wn(i,10.8,12.4)),cues:[[.75,"clink"],[1.3,"sip"],[2,"sip"],[2.65,"ahh"],[3.6,"hic"],[4.7,"snore"],[7.1,"melt"],[8.9,"wake"],[9.35,"flap"],[11.9,"plop"]],clip:()=>{const t=h=>he(h,0,.5,11.2,12.2),e=h=>he(h,.3,1.1,2.75,3.3),n=h=>he(h,1.2,1.45,1.7,1.85)+he(h,1.9,2.15,2.4,2.6),s=h=>he(h,3.2,3.8,8.6,8.9)*Math.sin((h-3.2)*2.1),r=h=>.18*he(h,4.3,4.9,5,5.35)+.32*he(h,5.6,6.4,6.6,6.9)+.1*he(h,4,4.6,8.7,8.95),a=h=>he(h,6.9,8.2,8.88,8.96),o=h=>h<8.9?0:Math.exp(-(h-8.9)*3.2)*Math.cos((h-8.9)*10)*(1-wn(h,10,10.6)),l=h=>he(h,9.2,9.8,10.9,11.8),c=h=>he(h,10,10.2,10.8,11)*Math.sin((h-10)*17),u=h=>ri(h,3.62,.06);return $n("wine",12.6,{...xs(t),"armR.quaternion":h=>[.95*e(h)+.18*n(h)-.35*a(h)+.6*l(h),0,-.5*e(h)+.45*a(h)+.9*l(h)],"armL.quaternion":h=>[-.25*t(h)-.35*a(h)+.6*l(h),0,-.45*a(h)-.9*l(h)],"head.quaternion":h=>[.32*e(h)+.14*n(h)-r(h)-.12*a(h)+.14*Math.max(0,o(h))+.12*l(h),-.06*e(h)+.22*c(h),.08*s(h)+.28*a(h)],"spine.quaternion":h=>[.05*n(h)-.3*r(h)-.1*a(h),0,.05*s(h)+.12*a(h)],"spine.scale":h=>[.1*a(h)-.03*l(h)+.02*ri(h,2.7,.2),-.13*a(h)+.07*Math.max(0,o(h))+.1*l(h)+.05*u(h),.08*a(h)],"root.position":h=>[0,-.035*a(h)+.05*Math.max(0,o(h))+.11*l(h)+.02*u(h),0],"footL.quaternion":h=>[.25*a(h)-.5*l(h),0,.2*a(h)],"footR.quaternion":h=>[.25*a(h)-.5*l(h),0,-.2*a(h)],"eyeL.scale":h=>[.3*Math.max(0,o(h)),.5*Math.max(0,o(h)),0],"eyeR.scale":h=>[.3*Math.max(0,o(h)),.5*Math.max(0,o(h)),0]})}},startle:{D:2.2,cues:[],clip:()=>{const i=e=>e<.12?gp(e/.12):Math.exp(-(e-.12)*3.2)*Math.cos((e-.12)*11)*(1-wn(e,1.6,2.2)),t=e=>wn(e,0,.1)*(1-wn(e,.9,1.9));return $n("startle",2.2,{"root.position":e=>[0,.045*Math.max(0,i(e)),0],"spine.scale":e=>[-.02*t(e),.045*Math.max(0,i(e)),0],"head.quaternion":e=>[.16*t(e),0,.08*Math.sin(e*9)*(1-wn(e,.4,1.4))*t(e)],"eyeL.scale":e=>[.3*t(e),.45*t(e),0],"eyeR.scale":e=>[.3*t(e),.45*t(e),0]})}}};function j1(i,{onCue:t}={}){const e=new L1(i),n={};for(const[c,u]of Object.entries(tl)){const h=e.clipAction(u.clip());h.blendMode=bu,u.loop||(h.setLoop(Df,1),h.clampWhenFinished=!1),n[c]=h}n.read.play();let s=null,r=0,a=0,o=1;const l={eyes:0,show:{}};return{mixer:e,actions:n,state:l,play(c){const u=tl[c];if(!u||u.loop)return!1;s&&s!==c&&n[s].fadeOut(.35);const h=n[c];return h.reset(),h.setEffectiveWeight(1),h.fadeIn(s&&s!==c?.3:.12),h.play(),s=c,r=0,a=0,!0},get current(){return s},get time(){return r},isPlaying:c=>s===c,update(c){if(s){const u=tl[s];r+=c;const h=u.cues||[];for(;a<h.length&&h[a][0]<=r;)t==null||t(h[a][1],s),a++;l.eyes=u.eyes?u.eyes(r):0,l.sleepy=typeof u.sleepy=="function"?u.sleepy(r):!!u.sleepy,l.blush=u.blush?u.blush(r):0,l.show={};for(const[d,[f,g]]of Object.entries(u.show||{}))l.show[d]=r>=f&&r<=g;r>=u.D&&(s=null,l.eyes=0,l.show={},l.sleepy=!1,l.blush=0)}o+=((s?.35:1)-o)*Math.min(1,c*3),n.read.setEffectiveWeight(o),e.update(c)}}}const zu="#8a6250",be=(i,t,e={},n=.006)=>{const s=new it(i,Yt(t,{grain:14,grainAmt:.16,rim:.25,...e}));return s.castShadow=!0,n&&Ze(s,e.line||zu,n,16),s};let Xd=11;const fn=()=>(Xd=Xd*16807%2147483647)/2147483647;function el(i="#ee8f78",t="#fbeeda",e=null){const n=new Wt;n.name="parasol";const s=be(new Ee(.022,.026,2.35,10),"#e9dcc6",{grain:20});s.position.y=1.17,n.add(s);const r=new Wt;r.position.y=2.2,n.add(r);const a=10,o=1.32,l=.46;for(let u=0;u<a;u++){const h=new it(new Qn(o,l,5,1,!0,u/a*Math.PI*2,Math.PI*2/a),Yt(u%2?t:e&&u%4===2?e:i,{grain:6,grainAmt:.14,side:Ge,tint:"#a08ac8",rim:.2}));h.castShadow=!0,r.add(h);const d=be(new _e(.035,8,6),u%2?i:t,{},0),f=(u+.5)/a*Math.PI*2;d.position.set(Math.sin(f)*o*.99,-l/2-.02,Math.cos(f)*o*.99),d.userData.tip=!0,r.add(d)}const c=be(new _e(.05,10,8),"#c99662");return c.position.y=l/2+.03,r.add(c),n.userData.top=r,n.rotation.z=.1,n.rotation.x=.06,n}function J1(){const i=new Wt;i.name="table";const t={grain:9,grainAmt:.2,tint:"#8a6a9c"},e=be(new Ee(.3,.3,.035,24),"#d2a06c",t);e.position.y=.44,i.add(e);for(let h=0;h<3;h++){const d=h/3*Math.PI*2+.4,f=be(new Ee(.018,.022,.46,8),"#c08d5c",t,.004);f.position.set(Math.cos(d)*.2,.22,Math.sin(d)*.2),f.rotation.set(Math.sin(d)*.16,0,-Math.cos(d)*.16),i.add(f)}const n=new Wt;n.position.set(-.1,.46,.06);const s=be(new Ee(.058,.05,.11,20),"#fbf3e6",{grain:30});s.position.y=.055,n.add(s);const r=new it(new Ee(.0595,.056,.03,20,1,!0),Yt("#7fb6c9",{grain:20}));r.position.y=.05,n.add(r);const a=be(new vn(.032,.01,8,14,Math.PI),"#fbf3e6",{},.004);a.position.set(.058,.055,0),a.rotation.z=-Math.PI/2,n.add(a);const o=new it(new En(.052,18),new Ne({color:"#b97a4e"}));o.rotation.x=-Math.PI/2,o.position.y=.105,n.add(o);const l=[],c=new Ne({color:"#fff6ea",transparent:!0,opacity:.35,depthWrite:!1});for(let h=0;h<4;h++){const d=new it(new _e(.022,8,6),c.clone());d.userData.ph=h/4,n.add(d),l.push(d)}return i.add(n),["#e58f7a","#7fb0bf","#f0cf86"].forEach((h,d)=>{const f=be(new Ke(.2,.034,.145),h,{grain:22},.004);f.position.set(.09,.475+d*.036,-.06),f.rotation.y=.25-d*.22,i.add(f);const g=new it(new Ke(.19,.024,.14),Yt("#fbf3e0",{grain:30}));g.position.copy(f.position),g.position.x+=.006,g.rotation.y=f.rotation.y,i.add(g)}),i.userData.update=h=>l.forEach(d=>{const f=(h*.22+d.userData.ph)%1;d.position.set(Math.sin(f*6+d.userData.ph*9)*.02,.12+f*.26,0),d.scale.setScalar(.6+f*1.6),d.material.opacity=.36*Math.sin(Math.PI*f)}),i}function qd(){const i=new Wt;i.name="lantern";const t="#6e5a58",e=be(new Ee(.07,.08,.03,14),t,{},.004);e.position.y=.015,i.add(e);const n=be(new Qn(.085,.07,14),t,{},.004);n.position.y=.245,i.add(n);for(let c=0;c<4;c++){const u=c/4*Math.PI*2+.78,h=new it(new Ee(.006,.006,.19,6),Yt(t));h.position.set(Math.cos(u)*.062,.12,Math.sin(u)*.062),i.add(h)}const s=new it(new _e(.045,12,10),new Ne({color:"#ffd98a"}));s.position.y=.12,i.add(s);const r=new it(new _e(.16,14,10),new Ne({color:"#ffc36a",transparent:!0,opacity:.2,depthWrite:!1,blending:jn}));r.position.y=.12,i.add(r);const a=new it(new vn(.035,.006,6,14),Yt(t));a.position.y=.3,i.add(a);const o=new _1("#ffb866",.3,2.2,2);o.position.y=.14,i.add(o);let l=1;return i.userData.setOn=c=>{l=c,s.material.color.set("#7a6658").lerp(new se("#ffd98a"),c)},i.userData.glowAt=s,i.userData.update=c=>{const u=.85+.15*Math.sin(c*7.3)*Math.sin(c*2.9+1);o.intensity=1*u*l,r.material.opacity=(.16+.07*u)*l,r.scale.setScalar(.95+.1*u)},i}function nl(i=!1){const t=new Wt;t.name="mat";const e=new qe(1.5,.95,12,8),n=e.attributes.position;for(let l=0;l<n.count;l++)n.setZ(l,.012*Math.sin(n.getX(l)*7)*Math.cos(n.getY(l)*6)+.006*fn());e.computeVertexNormals();const s=hp();s.repeat.set(3,2);const r=new it(e,Yt("#ffffff",{map:s,grain:5,tint:"#a08ac8"}));if(r.rotation.x=-Math.PI/2,r.position.y=.012,r.receiveShadow=!0,t.add(r),i)return t;const a=mp.strawHat.build();a.scale.setScalar(1.25),a.position.set(-.38,.1,-.1),a.rotation.set(.06,.6,.05),t.add(a);for(const l of[-1,1]){const c=be(new Fi(.045,.13,4,10),"#ee8f78",{grain:24},.004);c.rotation.set(Math.PI/2,0,.25*l+.3),c.scale.z=.3,c.position.set(.42+l*.07,.03,.22+l*.02),t.add(c);const u=new it(new vn(.04,.008,6,12,Math.PI),Yt("#fbf3e6"));u.position.copy(c.position),u.position.y+=.012,u.position.z-=.03,u.rotation.y=.25*l+.3,t.add(u)}const o=new Wt;o.position.set(.1,.03,-.15),o.rotation.y=-.4;for(const l of[-1,1]){const c=be(new Ke(.14,.012,.2),"#7fb0bf",{grain:22},.004);c.position.set(l*.068,.025,0),c.rotation.z=l*.38,o.add(c)}return t.add(o),t}function il(){const i=new Wt;i.name="castle";const t={grain:40,grainAmt:.3,tint:"#b98a8a",rim:.15},e="#efc58d",n="#e2b27c",s=new it(new En(.42,28),Yt("#e9bd88",{...t,transparent:!0,opacity:.55}));s.rotation.x=-Math.PI/2,s.position.y=.004,i.add(s);for(const[M,C,U]of[[-.18,.2,.035],[.12,.26,.03],[.24,-.1,.028]]){const N=new it(new En(U,12),Yt("#cf9f6e",{transparent:!0,opacity:.45}));N.rotation.x=-Math.PI/2,N.position.set(M,.006,C),N.scale.y=1.4,i.add(N)}const r=[1,2,3,4,5].map(()=>{const M=new Wt;return i.add(M),M}),a=be(new _e(.3,20,10,0,Math.PI*2,0,Math.PI/2),n,t,.005);a.scale.set(1.1,.42,1.1),r[0].add(a);const o=new Wt;r[0].add(o);for(const[M,C]of[[.3,.12],[-.28,.18],[.05,.34]]){const U=be(new _e(.07,10,6,0,Math.PI*2,0,Math.PI/2),n,t,.004);U.scale.y=.6,U.position.set(M,0,C),o.add(U)}const l=be(new Ee(.3,.36,.16,20),e,t,.005);l.position.y=.08,r[1].add(l);const c=(M,C,U,N,X)=>{const B=be(new Ee(N*.9,N,X,14),e,t,.005);B.position.set(C,X/2,U),M.add(B)},u=(M,C,U,N,X)=>{const B=be(new Qn(N*1.05,N*1.3,14),"#f3d09c",t,.005);B.position.set(C,X+N*.62,U),M.add(B);for(let Y=0;Y<6;Y++){const k=Y/6*Math.PI*2,O=new it(new Ke(N*.3,N*.3,N*.3),Yt(e,t));O.position.set(C+Math.cos(k)*N*.82,X+N*.08,U+Math.sin(k)*N*.82),O.castShadow=!0,M.add(O)}};c(r[2],0,0,.13,.42);const h=new it(new En(.045,12,0,Math.PI),new Ne({color:"#b98c62"}));h.position.set(0,.03,.372),r[2].add(h);const d=[[-.27,.12,.085,.27],[.27,.1,.085,.25],[.02,.3,.07,.2]];for(const M of d)c(r[3],...M);for(const M of[[0,0,.13,.42],...d])u(r[4],...M);const f=be(new Ee(.006,.006,.22,6),"#c99662",{},0);f.position.set(0,.42+.17+.11,0),r[4].add(f);const g=new qe(.13,.08,6,1);g.translate(.065,0,0);const v=new it(g,Yt("#ee8f78",{side:Ge,grain:20}));v.position.set(0,.42+.17+.17,0),v.castShadow=!0,r[4].add(v);const m=be(new Ee(.105,.08,.16,18,1,!0),"#74b9c4",{grain:22,side:Ge});m.position.set(.55,.08,.28),i.add(m);const p=new it(new En(.098,16),Yt(e,t));p.rotation.x=-Math.PI/2,p.position.set(.55,.14,.28),i.add(p);const x=new it(new vn(.105,.007,6,18,Math.PI),Yt("#fbf3e6"));x.position.set(.55,.16,.28),x.rotation.x=-.5,i.add(x);const _=new Wt;_.position.set(.36,.02,.52),_.rotation.set(0,.9,0);const y=be(new Ee(.012,.012,.22,8),"#f2c35f",{},.004);y.rotation.z=Math.PI/2,_.add(y);const A=be(new Ke(.1,.012,.075),"#f2c35f",{},.004);A.position.x=.15,_.add(A),i.add(_);let E=5,b=null;i.userData.setLevel=(M,{animate:C=!1}={})=>{M=Math.max(0,Math.min(5,M|0));const U=E;E=M,r.forEach((N,X)=>{N.visible=X<M,N.scale.set(1,1,1)}),r[0].visible=M===1,o.visible=M===1,b=C&&M>U&&M>=1?{s:r[M-1],t:0}:null,b&&b.s.scale.set(1,.01,1),s.material.opacity=M===0?.7:.4},i.userData.getLevel=()=>E;const R=g.attributes.position,S=Float32Array.from(R.array);return i.userData.update=(M,C=.016)=>{if(b){b.t=Math.min(1,b.t+Math.min(.1,C)/1.4);const U=1-Math.pow(1-b.t,3);b.s.scale.set(1,Math.max(.01,U*(1+.12*Math.sin(b.t*Math.PI))),1),b.t>=1&&(b.s.scale.set(1,1,1),b=null)}if(!(E<5)){for(let U=0;U<R.count;U++){const N=S[U*3];R.setZ(U,Math.sin(N*40-M*5)*.012*(N/.13))}R.needsUpdate=!0}},i}function K1(){const i=document.createElement("canvas");i.width=256,i.height=64;const t=i.getContext("2d");["#ee8f78","#fbf3e6","#74b9c4","#fbf3e6","#f2c35f","#fbf3e6"].forEach((s,r)=>{t.fillStyle=s,t.fillRect(r*256/6,0,256/6+1,64)});const e=new pn(i);e.colorSpace=De;const n=new it(new _e(.2,28,18),Yt("#ffffff",{map:e,grain:8,rim:.3,form:1}));return n.castShadow=!0,Ze(n,zu,.006,12),n.rotation.set(.5,.4,.3),n.name="ball",n}function Z1(){const i=new Wt;return i.name="rocks",[[0,0,.32,.62],[.42,.12,.2,.6],[-.36,.2,.17,.55],[.15,.36,.12,.5],[-.62,-.05,.1,.6]].forEach(([t,e,n,s],r)=>{const a=new Ar(n,1),o=a.attributes.position;for(let c=0;c<o.count;c++){const u=1+.16*Math.sin(o.getX(c)*23+r)*Math.cos(o.getZ(c)*19+o.getY(c)*13);o.setXYZ(c,o.getX(c)*u,o.getY(c)*u,o.getZ(c)*u)}a.computeVertexNormals();const l=be(a,r%2?"#a99aa6":"#b9a79f",{grain:16,grainAmt:.3,tint:"#7d6f9c",rim:.35,form:1},.008);l.scale.y=s,l.position.set(t,n*s*.55,e),l.rotation.y=r*1.3,i.add(l)}),i}function Yd(i="#f08f6f"){const t=new os,e=5;for(let a=0;a<e*2;a++){const o=a/(e*2)*Math.PI*2,l=a%2?.045:.13,c=Math.cos(o)*l,u=Math.sin(o)*l;a===0?t.moveTo(c,u):t.lineTo(c,u)}t.closePath();const n=new qo(t,{depth:.025,bevelEnabled:!0,bevelThickness:.015,bevelSize:.018,bevelSegments:3,curveSegments:4}),s=be(n,i,{grain:50,grainAmt:.3,rim:.4},.005);s.rotation.x=-Math.PI/2,s.name="starfish";const r=new Wt;return r.add(s),r}function ao(i="#f2a9a0"){const t=new Wt;t.name="shell";const e=new _e(.15,36,14,0,Math.PI*2,0,Math.PI/2),n=e.attributes.position;for(let r=0;r<n.count;r++){const a=n.getX(r),o=n.getZ(r),l=Math.hypot(a,o)||1,c=Math.atan2(o,a),u=1+.11*Math.cos(c*11)*Math.min(1,l/.1);n.setX(r,a*u),n.setZ(r,o*u)}e.computeVertexNormals();const s=be(e,i,{grain:28,grainAmt:.25,tint:"#b07ab0",rim:.35,line:"#a4645a"});return s.scale.set(1,.55,.9),t.add(s),t.rotation.set(.12,.5,-.1),t}function sl(i="#f6dcc4"){const t=[];for(let s=0;s<=14;s++){const r=s/14;t.push(new ht(.075*Math.sin(Math.PI*Math.pow(r,.75))*(1+.12*Math.sin(r*30)),r*.24))}const e=be(new Mi(t,20),i,{grain:30,grainAmt:.25,tint:"#b07ab0",rim:.4,line:"#a4645a"},.005);e.rotation.set(Math.PI/2-.15,0,.4),e.position.y=.06;const n=new Wt;return n.add(e),n.name="conch",n}function $d(i=16,t=.7){const e=new Wt;e.name="grass";const n=[],s=["#9db77a","#b7c486","#86a76f","#c9cf93"];for(let r=0;r<i;r++){const a=t*(.55+fn()*.6),o=new qe(.035,a,1,5);o.translate(0,a/2,0);const l=o.attributes.position;for(let f=0;f<l.count;f++){const g=l.getY(f)/a;l.setX(f,l.getX(f)*(1-g*.92)),l.setZ(f,g*g*.22*a)}o.computeVertexNormals();const c=new it(o,Yt(s[r%4],{grain:20,grainAmt:.2,side:Ge,rim:.45,tint:"#6f8a9c"}));c.castShadow=!0;const u=new Wt,h=fn()*Math.PI*2,d=fn()*.16;u.position.set(Math.cos(h)*d,0,Math.sin(h)*d),u.rotation.y=fn()*Math.PI*2,u.rotation.x=(fn()-.3)*.5,u.add(c),e.add(u),n.push([u,u.rotation.x,fn()*6])}for(let r=0;r<3;r++){const a=new it(new _e(.028,8,6),Yt(r%2?"#f6b3c2":"#fbe9a6",{rim:.4}));a.position.set((fn()-.5)*.3,t*(.45+fn()*.3),(fn()-.5)*.3),e.add(a)}return e.userData.update=r=>n.forEach(([a,o,l])=>{a.rotation.x=o+Math.sin(r*1.3+l)*.07+Math.sin(r*.37+l*2)*.05}),e}function Q1(i=.045,t="#b3a092"){const e=be(new _e(i,12,8),t,{grain:30,grainAmt:.2},0);return e.scale.set(1.2,.55,.9),e.position.y=i*.2,e}function jd(){const i=new Wt;i.name="campfire";for(let u=0;u<9;u++){const h=u/9*Math.PI*2,d=be(new Du(.06+fn()*.02,0),u%2?"#9c8d86":"#b3a39a",{grain:30},.004);d.scale.y=.65,d.position.set(Math.cos(h)*.24,.03,Math.sin(h)*.24),d.rotation.set(fn(),fn()*3,fn()),i.add(d)}const t=new it(new En(.2,20),new Ne({color:"#5b4a44"}));t.rotation.x=-Math.PI/2,t.position.y=.006,i.add(t);for(let u=0;u<4;u++){const h=be(new Ee(.03,.035,.36,8),u%2?"#8a5a3c":"#9b6a48",{grain:26},.004);h.rotation.set(Math.PI/2-.35,u/4*Math.PI*2+.3,0),h.position.y=.07,i.add(h)}const e=(u,h,d)=>new Ne({color:u,transparent:!0,opacity:h,depthWrite:!1,toneMapped:!1,blending:d?jn:Ts}),n=[["#f2541b",.88,.13,.36],["#ff9a2e",.9,.09,.28],["#fff1b0",.9,.05,.17]].map(([u,h,d,f],g)=>{const v=new Qn(d,f,10,4,!0),m=v.attributes.position;for(let x=0;x<m.count;x++){const _=m.getY(x);m.setX(x,m.getX(x)*(1+.25*Math.sin(_*18+g)))}const p=new it(v,e(u,h,g===2));return p.renderOrder=4+g,p.position.y=.08+f/2,p.userData.h=f,i.add(p),p}),s=Array.from({length:14},()=>({t:fn()*2,x:0,z:0})),r=new He;r.setAttribute("position",new en(new Float32Array(42),3)),r.setAttribute("color",new en(new Float32Array(42),3));const a=new Go(r,new Vo({size:.024,vertexColors:!0,transparent:!0,depthWrite:!1,blending:jn}));a.frustumCulled=!1,i.add(a);const o=new se("#ffcf6a"),l=new Je;l.position.y=.2,i.add(l);let c=0;return i.userData.on=0,i.userData.setOn=u=>{c=u,i.userData.on=u},i.userData.glowAt=l,i.userData.update=(u,h)=>{if(n.forEach((d,f)=>{d.visible=c>.02,d.scale.set(c*(.9+.12*Math.sin(u*(11+f*3)+f)),c*(.85+.25*Math.sin(u*(7+f*2)+f*2)),c*(.9+.1*Math.cos(u*9+f))),d.rotation.y=u*(.8+f*.5),d.position.y=.08+d.userData.h/2*d.scale.y}),a.visible=c>.3,a.visible){const d=r.attributes.position.array,f=r.attributes.color.array;s.forEach((g,v)=>{g.t+=(h||.016)*.7,g.t>1&&(g.t=0,g.x=(fn()-.5)*.12,g.z=(fn()-.5)*.12),d[v*3]=g.x+Math.sin(g.t*8+g.x*50)*.04*g.t,d[v*3+1]=.15+g.t*.7,d[v*3+2]=g.z;const m=(1-Math.min(1,g.t))*c;f[v*3]=o.r*m,f[v*3+1]=o.g*m,f[v*3+2]=o.b*m}),r.attributes.position.needsUpdate=!0,r.attributes.color.needsUpdate=!0}},i}function tM(){const i=new Wt;i.name="bottle";const t=new it(new Fi(.05,.13,6,14),new Nu({color:"#9fd6c2",transparent:!0,opacity:.6}));t.rotation.z=Math.PI/2,t.position.y=.05,i.add(t),Ze(t,"#4f7f74",.004,12);const e=new it(new Ee(.02,.03,.05,10),t.material);e.rotation.z=Math.PI/2,e.position.set(.12,.05,0),i.add(e);const n=be(new Ee(.019,.017,.035,10),"#b98a5a",{},.003);n.rotation.z=Math.PI/2,n.position.set(.155,.05,0),i.add(n);const s=be(new Ee(.025,.025,.12,10),"#fbf0d8",{},0);s.rotation.z=Math.PI/2,s.position.y=.05,i.add(s);const r=be(new vn(.026,.004,6,14),"#e07a5f",{},0);return r.rotation.y=Math.PI/2,r.position.y=.05,i.add(r),i.userData.update=a=>{i.rotation.z=Math.sin(a*1.6)*.06,i.position.y=(i.userData.y0||0)+Math.abs(Math.sin(a*1.6))*.01},i}function eM(){const i=new Wt;i.name="notebook";const t=.15,e=.2,n=be(new Ke(t*2+.02,.012,e+.02),"#7d9bb8",{grain:18},.004);n.position.y=.006,i.add(n);const s=Yt("#fbf3e1",{grain:10,grainAmt:.1,rim:.15}),r=new Ne({color:"#b9c9d8"});for(const h of[-1,1]){const d=new it(new Ke(t-.008,.01,e-.01),s);d.position.set(h*(t/2+.002),.016,0),d.rotation.z=-h*.04,i.add(d),Ze(d,zu,.003,12);for(let f=0;f<6;f++){const g=new it(new qe(t-.04,.0035),r);g.rotation.x=-Math.PI/2,g.position.set(h*(t/2+.002),.0222,-e/2+.04+f*.025),i.add(g)}}const a=new Wt;a.position.set(0,.022,0),i.add(a);const o=new it(new qe(t-.01,e-.014),Yt("#fffaf0",{grain:8,grainAmt:.08,rim:.1,side:Ge}));o.rotation.x=-Math.PI/2,o.position.x=(t-.01)/2,a.add(o);const l=be(new Ke(.008,.002,.09),"#e07a5f",{},0);l.position.set(.01,.024,e/2+.03),l.rotation.y=.25,i.add(l);const c=be(new Ee(.006,.006,.16,6),"#f2c14e",{},.003);c.rotation.z=Math.PI/2,c.rotation.y=.5,c.position.set(.06,.03,e/2+.015),i.add(c);const u=be(new Qn(.006,.02,6),"#e8c9a0",{},0);return u.rotation.z=-Math.PI/2,u.position.set(.09,0,0),c.add(u),u.position.set(0,.09,0),u.rotation.z=0,i.userData.update=h=>{const d=Math.max(0,Math.sin(h*.7)*Math.sin(h*1.9+1));a.rotation.z=d*.9+Math.sin(h*3.1)*.03},i}const nM="#6a4a44",Jd=(i,t,e={},n=0)=>{const s=new it(i,Yt(t,{grain:16,grainAmt:.12,rim:.35,...e}));return s.castShadow=!0,n&&Ze(s,e.line||nM,n,18),s};function iM(i=.285){const t=new Wt,e="#fbf3e6",n="#7fc8c0",s=Jd(new vn(i,.02,8,28,Math.PI),e);t.add(s);for(const r of[-1,1]){const a=Jd(new Ee(i*.32,i*.32,.07,20),n,{},.006);a.rotation.z=Math.PI/2,a.position.set(r*(i+.01),-.01,0),t.add(a)}return t}const Xr=[[.266,.07],[.258,.15],[.232,.23],[.18,.3],[.1,.35],[0,.37]],As="#7c573f";function bs(i){if(i<=Xr[0][1])return Xr[0][0];for(let t=1;t<Xr.length;t++){const[e,n]=Xr[t],[s,r]=Xr[t-1];if(i<=n){const a=(i-r)/(n-r);return s+(e-s)*a}}return 0}function vp(i,t,e=.03,n=18){const s=[];for(let r=0;r<=n;r++){const a=r/n,o=i+(.37-i)*a,l=Math.max(0,bs(o)+t*(1-a*a*.4));s.push(new ht(r===n?0:l,o+e*Math.pow(a,3)))}return new Mi(s,40)}function Vu(i,t=256,e=256,n=[1,1]){const s=document.createElement("canvas");s.width=t,s.height=e,i(s.getContext("2d"),t,e);const r=new pn(s);return r.colorSpace=De,r.wrapS=r.wrapT=ki,r.repeat.set(...n),r.anisotropy=4,r}const Gu=i=>()=>(i=i*16807%2147483647)/2147483647;function Po(i,t,e){return Vu((n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);const a=16,o=s/a,l=Gu(3);for(let c=0;c<a;c++){n.fillStyle=t,n.fillRect(c*o,0,o*.22,r),n.fillStyle=e,n.fillRect(c*o+o*.45,0,o*.22,r);for(let u=0;u<22;u++)n.fillStyle="rgba(0,0,0,.07)",n.beginPath(),n.ellipse(c*o+o*.5,u*r/22+4,o*.32,r/44,0,0,6.3),n.fill()}for(let c=0;c<900;c++)n.fillStyle=l()<.5?"rgba(255,255,255,.08)":"rgba(0,0,0,.08)",n.fillRect(l()*s,l()*r,1.5,1.5)},256,256,[4,1])}function sM(){const i=new Wt;i.name="beanie";const t=new it(vp(.2,.045,.05),Yt("#ffffff",{map:Po("#d96a5c","rgba(110,30,30,.35)","rgba(255,200,180,.25)"),grain:10,tint:"#9a6a9a",rim:.25,side:Ge}));t.castShadow=!0,Ze(t,As,.006,16),i.add(t);const e=.195,n=.26,s=[];for(let u=0;u<=8;u++){const h=u/8,d=e+(n-e)*h;s.push(new ht(bs(d)+.058+Math.sin(h*Math.PI)*.014,d))}const r=new it(new Mi(s,40),Yt("#ffffff",{map:Po("#f3e6cf","rgba(120,90,60,.3)","rgba(255,255,255,.35)"),grain:10,tint:"#9a86c4",rim:.2,side:Ge}));r.castShadow=!0,Ze(r,As,.006,16),i.add(r);const a=new Ar(.068,3),o=a.attributes.position,l=Gu(8);for(let u=0;u<o.count;u++){const h=new L().fromBufferAttribute(o,u);h.multiplyScalar(1+(l()-.5)*.18),o.setXYZ(u,h.x,h.y,h.z)}a.computeVertexNormals();const c=new it(a,Yt("#f3e6cf",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3}));return c.position.set(0,.46,.02),c.scale.setScalar(1.25),c.castShadow=!0,Ze(c,As,.005,12),i.add(c),i.rotation.x=.06,i.scale.setScalar(1.08),i.scale.z=.98,i}function rM(){const i=new Wt;i.name="sunhat";const t=Vu((c,u,h)=>{c.fillStyle="#ead29a",c.fillRect(0,0,u,h);const d=Gu(5);for(let f=0;f<h;f+=6)c.fillStyle=f%12?"rgba(160,110,50,.18)":"rgba(255,245,215,.35)",c.fillRect(0,f,u,3);for(let f=0;f<1200;f++)c.fillStyle=d()<.5?"rgba(130,90,40,.15)":"rgba(255,250,230,.25)",c.fillRect(d()*u,d()*h,3,1)},256,256,[6,3]),e=Yt("#ffffff",{map:t,grain:10,tint:"#a08ac8",rim:.25,side:Ge}),n=new it(vp(.19,.024,.02),e);n.castShadow=!0,Ze(n,As,.006,16),i.add(n);const s=new Yo(bs(.19)+.02,bs(.19)+.15,48,4),r=s.attributes.position;for(let c=0;c<r.count;c++){const u=r.getX(c),h=r.getY(c),d=Math.hypot(u,h),f=(d-bs(.19)-.02)/.13,g=Math.atan2(h,u);r.setXYZ(c,u,.19-f*f*.06+Math.sin(g*5)*.006*f,h)}s.computeVertexNormals();const a=new it(s,e);a.castShadow=!0,Ze(a,As,.005,16),i.add(a);const o=[new ht(bs(.2)+.027,.195),new ht(bs(.24)+.027,.24)],l=new it(new Mi(o,40),Yt("#6fa8b8",{grain:20,side:Ge}));return i.add(l),i.rotation.x=.1,i.scale.z=.9,i}function aM(i=new Date){const t=new URLSearchParams(location.search).get("season");if(t==="winter")return!0;if(t==="summer")return!1;const e=i.getMonth()+1;return e>=11||e<=2}function oM(){return aM()?sM():rM()}function cM(i=!1){const t=new Wt;t.name="scarf";const e=i?Po("#3f8a63","rgba(20,60,40,.35)","rgba(200,255,220,.2)"):Po("#d96a5c","rgba(110,30,30,.35)","rgba(255,200,180,.25)"),n=Vu((c,u,h)=>{c.drawImage(e.image,0,0,u,h),c.fillStyle="rgba(246,236,220,.95)",c.fillRect(0,h*.2,u,h*.09),c.fillRect(0,h*.7,u,h*.09),i&&(c.fillStyle="#d8463f",c.fillRect(0,h*.42,u,h*.12))},256,256,[6,1]),s=Yt("#ffffff",{map:n,grain:12,tint:"#9a86c4",rim:.25,side:Ge}),r=(c,u,h,d)=>{const f=new it(new vn(u,h,12,40),s);return f.rotation.x=Math.PI/2+d,f.position.y=c,f.scale.set(1,1,1),f.castShadow=!0,Ze(f,As,.006,14),t.add(f),f};r(.12,.3,.05,.08),r(.185,.285,.045,-.06);const a=new Ke(.11,.24,.035,2,8,1),o=a.attributes.position;for(let c=0;c<o.count;c++){const u=o.getY(c),h=(.12-u)/.24;o.setZ(c,o.getZ(c)-h*h*.05),o.setX(c,o.getX(c)*(1+h*.15))}a.computeVertexNormals();const l=new it(a,s);l.position.set(.17,.01,-.24),l.rotation.set(.15,.55,.12),l.castShadow=!0,Ze(l,As,.005,14),t.add(l);{const c=new it(new Ke(.118,.035,.04),Yt("#f3e6cf",{grain:12}));c.position.set(0,-.09,0),l.add(c)}for(let c=0;c<5;c++){const u=new it(new Ee(.006,.004,.04,5),Yt("#f6ecdc"));u.position.set(-.044+c*.022,-.14,0),l.add(u)}return t.scale.z=.9,t}const Hu="#7c573f",In=(i,t,e={},n=.005)=>{const s=new it(i,Yt(t,{grain:14,grainAmt:.16,rim:.25,...e}));return s.castShadow=!0,n&&Ze(s,e.line||Hu,n,16),s},Ls=i=>()=>(i=i*16807%2147483647)/2147483647,lr=["#ff6b5e","#ffd36a","#7fd6ff","#9df0a6","#ffa8d8"],qr=[[.266,.07],[.258,.15],[.232,.23],[.18,.3],[.1,.35],[0,.37]];function oo(i){if(i<=qr[0][1])return qr[0][0];for(let t=1;t<qr.length;t++){const[e,n]=qr[t],[s,r]=qr[t-1];if(i<=n){const a=(i-r)/(n-r);return s+(e-s)*a}}return 0}function _p(){const i=new Wt;i.name="santa";const t=.2,e=.78,n=.3,s=(m,p,x)=>{if(p<=n)return[m,p,x];const _=(p-n)/(e-n);return[m+_*_*.05,p-_*_*.2,x+_*_*.3]},r=[];for(let m=0;m<=24;m++){const p=m/24,x=t+(e-t)*p,_=x<.37?Math.max(oo(x)+.045,(oo(t)+.045)*(1-p)*1.02):(oo(.32)+.045)*Math.pow(1-(x-.37)/(e-.37),1.15)*.95+.004;r.push(new ht(m===24?0:_,x))}const a=new Mi(r,40),o=a.attributes.position;for(let m=0;m<o.count;m++){const[p,x,_]=s(o.getX(m),o.getY(m),o.getZ(m));o.setXYZ(m,p,x,_)}a.computeVertexNormals();const l=In(a,"#d8463f",{grain:10,tint:"#9a6a9a",side:Ge},.006);i.add(l);const c=new vn(oo(.22)+.06,.042,12,48),u=c.attributes.position,h=Ls(4);for(let m=0;m<u.count;m++){const p=new L().fromBufferAttribute(u,m);p.multiplyScalar(1+(h()-.5)*.04),u.setXYZ(m,p.x,p.y,p.z)}c.computeVertexNormals();const d=In(c,"#fbf4ea",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3},.005);d.rotation.x=Math.PI/2,d.position.y=.225,i.add(d);const f=new Ar(.06,3),g=f.attributes.position;for(let m=0;m<g.count;m++){const p=new L().fromBufferAttribute(g,m);p.multiplyScalar(1+(h()-.5)*.2),g.setXYZ(m,p.x,p.y,p.z)}f.computeVertexNormals();const v=In(f,"#fbf4ea",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3},.004);return v.position.set(...s(0,e,0)),i.add(v),i.rotation.x=.06,i.scale.setScalar(1.06),i.scale.z=.98,i}function lM(){const i=new Wt;i.name="xmas-tree";const t=In(new Ee(.05,.065,.22,8),"#8a5a3c");t.position.y=.11,i.add(t);const e=[[.42,.5,.36],[.33,.42,.66],[.22,.36,.93]],n=[],s=Ls(21);e.forEach(([l,c,u],h)=>{const d=new Qn(l,c,14,3),f=d.attributes.position;for(let p=0;p<f.count;p++){const x=f.getY(p);if(x<-c/2+.001){const _=Math.atan2(f.getZ(p),f.getX(p)),y=1+.08*Math.sin(_*7);f.setX(p,f.getX(p)*y),f.setZ(p,f.getZ(p)*y),f.setY(p,x-.03*Math.abs(Math.sin(_*7)))}}d.computeVertexNormals();const g=In(d,h===1?"#3f8a63":"#357a58",{grain:18,grainAmt:.22},.006);g.position.y=u,i.add(g);const v=new it(new Qn(l*.38,c*.36,14),Yt("#fbf6ef",{grain:30,grainAmt:.2}));v.position.y=u+c/2-c*.18+.002,i.add(v);const m=7-h*2;for(let p=0;p<m;p++){const x=p/m*Math.PI*2+h*.7,_=u-c*.28+s()*.05,y=l*.72,A=In(new _e(.035,10,8),["#e34b44","#f2c14e","#5aa8e0","#f5f0e6"][(p+h)%4],{rim:.5},.003);A.position.set(Math.cos(x)*y,_,Math.sin(x)*y),i.add(A);const E=new it(new _e(.018,8,6),Yt(lr[(p+h*2)%lr.length],{grain:4})),b=x+Math.PI/m;E.position.set(Math.cos(b)*l*.62,u-c*.05,Math.sin(b)*l*.62),E.userData.col=lr[(p+h*2)%lr.length],i.add(E),n.push(E)}});const r=new os;for(let l=0;l<10;l++){const c=l/10*Math.PI*2+Math.PI/2,u=l%2?.045:.1;l?r.lineTo(Math.cos(c)*u,Math.sin(c)*u):r.moveTo(Math.cos(c)*u,Math.sin(c)*u)}const a=In(new qo(r,{depth:.03,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1}),"#ffd04a",{rim:.5},.004);a.position.set(0,1.2,-.015),i.add(a),n.push(a),a.userData.col="#ffe07a";const o=(l,c,u,h,d,f,g,v)=>{const m=In(new Ke(l,c,u),h,{},.005);m.position.set(f,c/2,g),m.rotation.y=v;const p=new it(new Ke(l*1.02,c*1.02,u*.18),Yt(d));m.add(p);const x=new it(new Ke(l*.18,c*1.02,u*1.02),Yt(d));m.add(x);for(const _ of[-1,1]){const y=new it(new vn(.03,.012,6,12),Yt(d));y.position.set(_*.03,c/2+.02,0),y.rotation.y=Math.PI/2,y.rotation.x=_*.5,m.add(y)}i.add(m)};return o(.2,.15,.18,"#e9615a","#fbe7b0",.36,-.12,.3),o(.15,.12,.15,"#6fb7c9","#fbf4ea",.3,.14,-.4),i.userData.bulbs=n,i}function uM(){const i=new Wt;i.name="snowman";const t="#fbf7f0",e=In(new _e(.2,18,14),t,{grain:30,grainAmt:.2,rim:.35},.006);e.position.y=.17,e.scale.y=.9,i.add(e);const n=In(new _e(.14,18,14),t,{grain:30,grainAmt:.2,rim:.35},.006);n.position.y=.44,i.add(n);for(const o of[-1,1]){const l=new it(new _e(.016,8,6),Yt("#3b2d2a"));l.position.set(o*.045,.48,-.125),i.add(l)}const s=In(new Qn(.022,.11,8),"#f08a3c",{},.003);s.rotation.x=-Math.PI/2,s.position.set(0,.44,-.18),i.add(s);for(const o of[-1,1]){const l=In(new Ee(.008,.01,.26,5),"#7a5238",{},.003);l.position.set(o*.24,.32,0),l.rotation.z=o*-1,i.add(l)}for(let o=0;o<2;o++){const l=new it(new _e(.018,8,6),Yt("#3b2d2a"));l.position.set(0,.2+o*.08,-.19+o*.012),i.add(l)}const r=In(new vn(.12,.03,8,24),"#5aa8a0",{},.004);r.rotation.x=Math.PI/2,r.position.y=.335,i.add(r);const a=_p();return a.scale.setScalar(.5),a.position.y=.43,a.rotation.x=0,i.add(a),i}function hM(i){const t=i.userData.top,e=[];t.traverse(o=>{o.userData.tip&&e.push(o.position.clone())});const n=new Wt;n.name="parasol-lights",t.add(n);const s=[],r=[];for(let o=0;o<e.length;o++){const l=e[o],c=e[(o+1)%e.length];for(let u=0;u<6;u++){const h=u/6,d=l.clone().lerp(c,h);if(d.y-=Math.sin(h*Math.PI)*.16+.01,d.multiplyScalar(1),r.push(d.clone()),u%2===1){const f=lr[(o*3+u)%lr.length],g=new it(new _e(.03,8,6),Yt(f,{grain:4}));g.scale.y=1.3,g.position.copy(d).y-=.03,g.userData.col=f,n.add(g),s.push(g)}}}r.push(r[0].clone());const a=new it(new ma(new Ho(r),200,.006,4,!0),Yt("#3e5b45"));return n.add(a),n.userData.bulbs=s,n}function Kd(i,t=600){const e=document.createElement("canvas");e.width=e.height=32;const n=e.getContext("2d"),s=n.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.45,"rgba(255,255,255,.9)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,32,32);const r=new pn(e),a=new He,o=new Float32Array(t*3),l=[],c=Ls(77),u=9,h=5,d=-6,f=4;for(let m=0;m<t;m++)l.push({x:(c()-.5)*u*2,y:c()*h,z:d+c()*(f-d),sp:.25+c()*.35,ph:c()*10,sw:.1+c()*.2});a.setAttribute("position",new en(o,3));const g=new Vo({map:r,size:.13,transparent:!0,depthWrite:!1,opacity:.95,color:"#ffffff",sizeAttenuation:!0}),v=new Go(a,g);return v.frustumCulled=!1,v.position.copy(i),v.userData.update=m=>{for(let p=0;p<t;p++){const x=l[p];let _=x.y-m*x.sp;_=(_%h+h)%h,o[p*3]=x.x+Math.sin(m*.7+x.ph)*x.sw,o[p*3+1]=_,o[p*3+2]=x.z+Math.cos(m*.5+x.ph)*x.sw*.6}a.attributes.position.needsUpdate=!0},v}const xp="padoseojae.edition";function yp(i=new Date){return i.getMonth()===11}function dM(){const i=new URLSearchParams(location.search).get("xmas");if(i)return i!=="off"&&i!=="0";let t=null;try{t=localStorage.getItem(xp)}catch{}return t==="classic"?!1:t==="xmas"?!0:yp()}function fM(i){try{localStorage.setItem(xp,i?"xmas":"classic")}catch{}const t=new URL(location.href);t.searchParams.delete("xmas"),location.replace(t.toString())}function pM(){if(!dM())return null;const i=new URLSearchParams(location.search).get("xmas"),t=["snow","tree","lights","parasol","mat","beard"];return!i||i==="1"||i==="all"||i==="on"?new Set(t):new Set(i.split(","))}function mM(){const i=new Wt;i.name="beard";const t=Yt("#ffffff",{grain:40,grainAmt:.12,tint:"#b8a8d8",rim:.5}),e=Ls(31),n=(r,a,o,l)=>{const c=new Ar(l,2),u=c.attributes.position;for(let d=0;d<u.count;d++){const f=new L().fromBufferAttribute(u,d);f.multiplyScalar(1+(e()-.5)*.22),u.setXYZ(d,f.x,f.y,f.z)}c.computeVertexNormals();const h=new it(c,t);return h.position.set(r,a,o),h.castShadow=!0,i.add(h),h},s=[[.07,6,.19,.055],[.01,5,.155,.06],[-.05,4,.115,.058],[-.11,3,.07,.052],[-.16,1,0,.045]];for(const[r,a,o,l]of s)for(let c=0;c<a;c++){const u=a===1?0:c/(a-1)-.5,h=u*2*o,d=Math.asin(Math.max(-.95,Math.min(.95,h/.27))),f=r>.05?.255:.25-(.05-r)*.25;n(h,r,-Math.cos(d)*f,l*(.9+e()*.25))}for(const r of[-1,1])n(r*.045,.095,-.262,.036).scale.set(1.5,.8,.8),n(r*.1,.105,-.24,.03).scale.set(1.3,.8,.8);return i}function gM(){const i=new Wt;i.name="mat";const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#f2e7d6",e.fillRect(0,0,256,256);const n=Ls(9);for(let p=0;p<2600;p++){const x=n()*256,_=n()*256,y=1.5+n()*3.5,A=e.createRadialGradient(x-1,_-1,0,x,_,y);A.addColorStop(0,"rgba(255,252,246,.95)"),A.addColorStop(.7,"rgba(232,218,198,.5)"),A.addColorStop(1,"rgba(170,140,115,0)"),e.fillStyle=A,e.beginPath(),e.arc(x,_,y,0,6.3),e.fill()}const s=new pn(t);s.colorSpace=De,s.wrapS=s.wrapT=ki,s.repeat.set(3,2);const r=new os;r.absellipse(0,0,.8,.52,0,Math.PI*2);const a=new yr(r,48),o=a.attributes.position,l=a.attributes.uv;for(let p=0;p<o.count;p++){const x=Math.hypot(o.getX(p)/.8,o.getY(p)/.52);o.setZ(p,.022*(1-x*x)+.004*n()),l.setXY(p,o.getX(p)+.8,o.getY(p)+.52)}a.computeVertexNormals();const c=new it(a,Yt("#ffffff",{map:s,grain:30,grainAmt:.2,tint:"#a08ac8",rim:.2}));c.rotation.x=-Math.PI/2,c.position.y=.006,c.receiveShadow=!0,i.add(c);const u=64,h=[];for(let p=0;p<u;p++){const x=p/u*Math.PI*2;h.push(new L(Math.cos(x)*.8,.02+.006*Math.sin(x*9),Math.sin(x)*.52))}const d=new Ho(h,!0),f=document.createElement("canvas");f.width=256,f.height=16;const g=f.getContext("2d");for(let p=0;p<16;p++)g.fillStyle=p%2?"#3f8a63":"#d8463f",g.fillRect(p*16,0,16,16),g.fillStyle="#fbf4ea",g.fillRect(p*16+6,5,4,6);const v=new pn(f);v.colorSpace=De,v.wrapS=ki,v.repeat.set(4,1);const m=new it(new ma(d,160,.03,8,!0),Yt("#ffffff",{map:v,grain:20,tint:"#a08ac8",rim:.25}));return m.castShadow=!0,m.receiveShadow=!0,Ze(m,Hu,.004,14),i.add(m),i}function vM(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#c9433d",t.fillRect(0,0,256,256);const e=Ls(5);for(let r=0;r<1300;r++){const a=e()*256,o=e()*256,l=2+e()*4,c=t.createRadialGradient(a-1,o-1,0,a,o,l);c.addColorStop(0,"rgba(240,120,110,.55)"),c.addColorStop(1,"rgba(120,30,30,0)"),t.fillStyle=c,t.beginPath(),t.arc(a,o,l,0,6.3),t.fill()}for(const r of[18,200]){t.fillStyle="#f6eee2",t.fillRect(0,r,256,6),t.fillRect(0,r+32,256,6),t.fillStyle="#2f7a55",t.fillRect(0,r+8,256,22),t.fillStyle="#f6eee2";for(let a=0;a<16;a++){const o=a*16+8;t.beginPath(),t.moveTo(o,r+11),t.lineTo(o+6,r+19),t.lineTo(o,r+27),t.lineTo(o-6,r+19),t.closePath(),t.fill()}}const n=(r,a,o)=>{t.strokeStyle="#f6eee2",t.lineWidth=2.2,t.lineCap="round";for(let l=0;l<3;l++){const c=l*Math.PI/3;t.beginPath(),t.moveTo(r-Math.cos(c)*o,a-Math.sin(c)*o),t.lineTo(r+Math.cos(c)*o,a+Math.sin(c)*o),t.stroke()}};for(const[r,a]of[[40,100],[128,130],[216,100],[84,160],[172,160]])n(r,a,11);const s=new pn(i);return s.colorSpace=De,s.wrapS=s.wrapT=ki,s.repeat.set(2,1),s}function _M(i=.285){const t=new Wt;t.name="earmuffs";const e=In(new vn(i+.03,.018,8,28,Math.PI),"#d8463f",{},.004);t.add(e);const n=Yt("#fbf4ea",{grain:40,grainAmt:.3,tint:"#9a86c4",rim:.3}),s=Ls(17),r=i*.36;for(const a of[-1,1]){const o=new Wt;o.position.set(a*(i+.03),-.01,0),o.rotation.y=a*Math.PI/2,t.add(o);const l=In(new _e(r,24,14,0,Math.PI*2,0,Math.PI/2),"#3f8a63",{grain:12,rim:.4},.005);l.rotation.x=Math.PI/2,l.scale.set(1,.55,1),o.add(l);const c=new vn(r,.03,10,36),u=c.attributes.position;for(let d=0;d<u.count;d++){const f=new L().fromBufferAttribute(u,d);f.multiplyScalar(1+(s()-.5)*.05),u.setXYZ(d,f.x,f.y,f.z)}c.computeVertexNormals();const h=new it(c,n);h.castShadow=!0,Ze(h,Hu,.004,12),o.add(h)}return t}const on=[{id:"pen",label:"손글씨 펜",css:'"Nanum Pen Script", "Gaegu", "Segoe Script", cursive',k:1.12},{id:"gaegu",label:"또박 손글씨",css:'"Gaegu", "Nanum Pen Script", cursive',k:1}];async function xM(){for(const i of["woff2","otf","ttf"])try{const t=new FontFace("SandCustom",`url(./fonts/custom.${i})`);return await t.load(),document.fonts.add(t),on.push({id:"custom",label:"내 서체",css:'"SandCustom", "Nanum Pen Script", cursive',k:1}),!0}catch{}return!1}const yM=3,Io=i=>()=>(i=i*16807%2147483647)/2147483647;async function Mr(i,t){try{await document.fonts.load(`48px ${i.css}`,t||"가")}catch{}}function fa(i,t,e="#000",n=768,s=256){const r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=String(i).split(`
`).slice(0,2).map(u=>u.slice(0,14));if(!o.join(""))return r;const l=Io(o.join("|").length*131+17),c=Math.min(s/o.length*.82,n*.92/Math.max(...o.map(u=>u.length),3)/.92)*t.k;return a.textBaseline="middle",a.textAlign="center",a.fillStyle=e,a.strokeStyle=e,a.lineJoin="round",a.lineWidth=c*.012,a.font=`${c}px ${t.css}`,o.forEach((u,h)=>{const d=a.measureText("가").width*.86,f=[...u].reduce((m,p)=>m+(/\s/.test(p)?d*.5:/[ -~]/.test(p)?d*.62:d),0);let g=n/2-f/2;const v=s/o.length*(h+.5);for(const m of u){const p=/\s/.test(m)?d*.5:/[ -~]/.test(m)?d*.62:d;if(!/\s/.test(m)){a.save(),a.translate(g+p/2,v+(l()-.5)*c*.14),a.rotate((l()-.5)*.22-.03);const x=.93+l()*.14;a.scale(x,x),a.fillText(m,0,0),a.strokeText(m,0,0),a.restore()}g+=p}}),r}function Zd(i){var e,n;if(i.length<3)return i;const t=[i[0]];for(let s=0;s<i.length-1;s++){const r=i[s],a=i[s+1],o=(e=r[2])!=null?e:1,l=(n=a[2])!=null?n:1;t.push([r[0]*.75+a[0]*.25,r[1]*.75+a[1]*.25,o*.75+l*.25],[r[0]*.25+a[0]*.75,r[1]*.25+a[1]*.75,o*.25+l*.75])}return t.push(i[i.length-1]),t}function jo(i,t="#000",e=768,n=256){var o,l,c;const s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");r.strokeStyle=t,r.fillStyle=t,r.lineCap="round",r.lineJoin="round";const a=n*.058;for(const u of i){if(!u.length)continue;if(u.length===1){r.beginPath(),r.arc(u[0][0]*e,u[0][1]*n,a*.5*((o=u[0][2])!=null?o:1.1),0,6.3),r.fill();continue}const h=Zd(Zd(u)),d=h.length;for(let f=1;f<d;f++){const g=h[f-1],v=h[f],m=Math.min(1,.45+.55*Math.min(f,d-f)/Math.min(6,d/2));r.lineWidth=a*(((l=g[2])!=null?l:1)+((c=v[2])!=null?c:1))/2*m,r.beginPath(),r.moveTo(g[0]*e,g[1]*n),r.lineTo(v[0]*e,v[1]*n),r.stroke()}}return s}const rl=new Map;function Qd(i,t){const e=i+"x"+t;if(rl.has(e))return rl.get(e);const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d"),r=Io(77),a=s.createLinearGradient(0,0,i*.3,t);a.addColorStop(0,"#f1d3a4"),a.addColorStop(.55,"#e9c48f"),a.addColorStop(1,"#ddb27c"),s.fillStyle=a,s.fillRect(0,0,i,t);for(let l=0;l<26;l++){const c=r()*i,u=r()*t,h=30+r()*110,d=s.createRadialGradient(c,u,0,c,u,h),f=r()<.5;d.addColorStop(0,f?"rgba(170,118,70,.13)":"rgba(255,240,212,.16)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(c-h,u-h,h*2,h*2)}for(let l=0;l<15;l++){const c=(l+r()*.6)/15*t*1.25-t*.12,u=3+r()*4,h=r()*6.3,d=.012+r()*.008;for(const[f,g]of[[0,"rgba(160,108,62,.14)"],[2.2,"rgba(255,244,222,.22)"]]){s.beginPath();for(let v=-10;v<=i+10;v+=8){const m=c+f+Math.sin(v*d+h)*u+v*.06;v<0?s.moveTo(v,m):s.lineTo(v,m)}s.strokeStyle=g,s.lineWidth=2.4,s.stroke()}}const o=["rgba(255,247,230,.55)","rgba(140,95,60,.35)","rgba(205,140,80,.35)","rgba(90,70,60,.3)","rgba(255,255,255,.5)"];for(let l=0;l<i*t/55;l++){s.fillStyle=o[r()*o.length|0];const c=r()<.92?1+r()*1.2:1.8+r()*1.8;s.fillRect(r()*i,r()*t,c,c*(.7+r()*.6))}for(let l=0;l<7;l++)s.save(),s.translate(r()*i,r()*t),s.rotate(r()*6.3),s.fillStyle=r()<.5?"rgba(255,236,226,.8)":"rgba(240,214,190,.85)",s.beginPath(),s.ellipse(0,0,2.5+r()*3,1.5+r()*2,0,0,6.3),s.fill(),s.fillStyle="rgba(150,100,70,.35)",s.fillRect(-1,1,3,1),s.restore();return rl.set(e,n),n}const al={};function Mp(i,t,e){const n=al[i]||(al[i]=document.createElement("canvas"));(n.width!==t||n.height!==e)&&(n.width=t,n.height=e);const s=n.getContext("2d");return s.clearRect(0,0,t,e),s.globalCompositeOperation="source-over",[n,s]}function Yr(i,t,e,n,s){const[r,a]=Mp(i,n,s);return a.drawImage(t,0,0,n,s),a.globalCompositeOperation="source-in",a.fillStyle=e,a.fillRect(0,0,n,s),r}function Jo(i,t,e,n){i.drawImage(Qd(t,e),0,0);const s=t/720;i.save(),i.filter=`blur(${3*s}px)`,i.globalAlpha=.7,i.drawImage(Yr("a",n,"#fff2d6",t,e),0,5*s),i.drawImage(Yr("a",n,"#fbe6c0",t,e),0,-5*s),i.restore(),i.save(),i.filter=`blur(${1.2*s}px)`,i.drawImage(Yr("a",n,"#fff0d4",t,e),0,2.5*s),i.drawImage(Yr("a",n,"#6b4029",t,e),0,-2.5*s),i.restore(),i.save(),i.filter=`blur(${.8*s}px)`,i.drawImage(Yr("a",n,"#b07f54",t,e),0,0),i.restore();const[r,a]=Mp("b",t,e);a.drawImage(n,0,0,t,e),a.globalCompositeOperation="source-in",a.drawImage(Qd(t,e),0,0),i.save(),i.globalAlpha=.5,i.globalCompositeOperation="multiply",i.drawImage(r,0,0),i.restore()}function $r(i,t){const e=document.createElement("canvas");e.width=i.width,e.height=i.height;const n=e.getContext("2d");return n.drawImage(i,0,0),n.globalCompositeOperation="source-in",n.fillStyle=t,n.fillRect(0,0,e.width,e.height),e}function Sp(i,t=1,e=1024,n=342){if(i.strokes){const o=i.strokes.reduce((h,d)=>h+Math.max(1,d.length),0);let l=Math.ceil(o*t);const c=[];for(const h of i.strokes){if(l<=0)break;c.push(h.slice(0,Math.max(1,l))),l-=Math.max(1,h.length)}return jo(c,"#000",e,n)}const s=on.find(o=>o.id===i.font)||on[0],r=fa(i.text||"",s,"#000",e,n),a=document.createElement("canvas");a.width=e,a.height=n;{const o=a.getContext("2d");for(const[l,c]of[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,-2],[2,-2],[-2,2]])o.drawImage(r,l,c)}if(t<1){const o=a.getContext("2d");o.globalCompositeOperation="destination-in";const l=o.createLinearGradient(0,0,e,0),c=t*1.08*e;l.addColorStop(0,"#000"),l.addColorStop(Math.max(0,Math.min(1,(c-40)/e)),"#000"),l.addColorStop(Math.max(0,Math.min(1,c/e)),"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,e,n)}return a}function MM(i,t,e=1){const n=i.width,s=i.height,r=i.getContext("2d");r.clearRect(0,0,n,s);const a=Sp(t,e,n,s),o=(t.strokes,1);r.save(),r.filter="blur(3px)",r.globalAlpha=.55,r.drawImage($r(a,"#fff1d8"),0,5*o),r.restore(),r.save(),r.filter="blur(2px)",r.globalAlpha=.5,r.drawImage($r(a,"#e9c79a"),0,-6*o),r.restore(),r.globalAlpha=.95,r.drawImage($r(a,"#fbe7c6"),0,3),r.globalAlpha=.95,r.drawImage($r(a,"#5d3726"),0,-3),r.globalAlpha=1,r.drawImage($r(a,"#8d5c3e"),0,0);const l=document.createElement("canvas");l.width=n,l.height=s;const c=l.getContext("2d");c.drawImage(a,0,0),c.globalCompositeOperation="source-in";const u=Io(9);for(let f=0;f<900;f++)c.fillStyle=u()<.5?"rgba(60,32,20,.35)":"rgba(190,140,95,.35)",c.fillRect(u()*n,u()*s,2.5,2.5);r.globalAlpha=.8,r.drawImage(l,0,0);const h=a.getContext("2d").getImageData(0,0,n,s).data,d=Io(21);r.globalAlpha=1;for(let f=0;f<2600;f++){const g=Math.floor(d()*n),v=Math.floor(d()*s);if(h[(v*n+g)*4+3]>10){const p=(d()-.5)*22,x=6+d()*12,_=Math.min(n-1,Math.max(0,Math.round(g+p))),y=Math.min(s-1,Math.round(v+x));h[(y*n+_)*4+3]<10&&(r.fillStyle=d()<.7?"rgba(255,238,206,.85)":"rgba(150,100,66,.6)",r.fillRect(_,y,2+d()*2,2+d()*1.5))}}r.globalAlpha=1}const tf=200;function SM(i,t){if(i.length<3)return i;const e=new Uint8Array(i.length);e[0]=e[i.length-1]=1;const n=[[0,i.length-1]];for(;n.length;){const[s,r]=n.pop(),a=i[s][0]*3,o=i[s][1],l=i[r][0]*3,c=i[r][1],u=Math.hypot(l-a,c-o);let h=0,d=-1;for(let f=s+1;f<r;f++){const g=i[f][0]*3,v=i[f][1],m=u<1e-6?Math.hypot(g-a,v-o):Math.abs((l-a)*(o-v)-(a-g)*(c-o))/u;m>h&&(h=m,d=f)}h>t&&d>0&&(e[d]=1,n.push([s,d],[d,r]))}return i.filter((s,r)=>e[r])}const ef=(i,t)=>Math.max(0,Math.min(t-1,Math.round(i*(t-1))));function bM(i){if(i.text)return`t|${i.font||"pen"}|${i.text}`.slice(0,tf);for(let t=.003;t<.2;t*=1.35){const n="h|"+i.strokes.map(s=>{let r="",a=-1;for(const o of SM(s,t)){const l=ef(o[0],128)*64+ef(o[1],64);l!==a&&(r+=String.fromCharCode(44032+l)),a=l}return r}).filter(Boolean).join(" ");if(n.length<=tf)return n}return null}function nf(i){if(typeof i!="string")return null;if(i.startsWith("t|")){const[,t,...e]=i.split("|"),n=e.join("|");return n?{text:n,font:t}:null}if(i.startsWith("h|")){const t=i.slice(2).split(" ").filter(Boolean).map(e=>[...e].map(n=>{const s=n.charCodeAt(0)-44032;return[Math.floor(s/64)/127,s%64/63,1]}));return t.length?{strokes:t}:null}return null}const Un=(i,t={})=>new Ne({color:i,side:Ge,...t}),pa=i=>{const t=new He;return t.setAttribute("position",new en(new Float32Array(i.flat()),3)),t.computeVertexNormals(),t};function sf(i=7,t="#b06c74",e="#fff4e4"){const n=new Wt,s=new Wt;n.add(s);const r=new os;r.moveTo(-.5,.16),r.lineTo(.55,.16),r.lineTo(.4,0),r.lineTo(-.38,0),r.closePath(),s.add(new it(new yr(r),Un(t)));const a=new it(new qe(.02,.95),Un("#8c6a66"));a.position.set(.02,.62,0),s.add(a),s.add(new it(pa([[.05,.22,0],[.05,1.08,0],[.5,.22,0]]),Un(e))),s.add(new it(pa([[-.02,.24,0],[-.02,.92,0],[-.36,.24,0]]),Un("#ffd9c2")));const o=new it(new qe(.9,.22),Un("#fff0e0",{transparent:!0,opacity:.28}));return o.position.y=-.1,s.add(o),s.scale.setScalar(i),n.userData.update=l=>{s.rotation.z=Math.sin(l*.9+i)*.035,s.position.y=Math.sin(l*1.1+i)*.05*i*.2},n}function wM(){const i=new Wt,t=new os;t.moveTo(-30,0),t.bezierCurveTo(-22,9,-10,13,0,11),t.bezierCurveTo(10,15,24,8,34,0),t.closePath(),i.add(new it(new yr(t,16),Un("#b99ab8")));const e=new os;e.moveTo(10,0),e.bezierCurveTo(22,6,40,7,58,0),e.closePath();const n=new it(new yr(e,12),Un("#cfb4c6"));n.position.z=-2,i.add(n);const s=new it(new qe(2.6,14),Un("#fff1e6"));s.position.set(-6,18,.5),i.add(s);const r=new it(new qe(2.6,3),Un("#e58a7c"));r.position.set(-6,17,.6),i.add(r);const a=new it(pa([[-8,25,.6],[-4,25,.6],[-6,28.5,.6]]),Un("#c9706a"));i.add(a);const o=new it(new En(3.2,20),Un("#fff3b8",{transparent:!0,opacity:.8,blending:jn,depthWrite:!1}));return o.position.set(-6,24,.8),i.add(o),i.userData.update=l=>{const c=.5+.5*Math.sin(l*1.3);o.material.opacity=.25+.6*c*c,o.scale.setScalar(.7+.8*c)},i}function ol({cx:i=0,cy:t=6,cz:e=-30,rx:n=14,rz:s=6,speed:r=.22,ph:a=0,size:o=1}={}){const l=new Wt,c=Un("#fffaf2"),u=Un("#8b7a88"),h=new it(new _e(.16,8,6),c);h.scale.set(.7,.6,2),l.add(h);const d=new it(new Qn(.035,.14,6),Un("#f0a45c"));d.rotation.x=-Math.PI/2,d.position.z=-.38,l.add(d);const f=[-1,1].map(g=>{const v=new Wt,m=new Wt;v.add(m),m.scale.x=g,m.add(new it(pa([[0,0,-.16],[0,0,.14],[.62,0,-.1],[0,0,.14],[.62,0,.06],[.62,0,-.1]]),c));const p=new Wt;return p.position.x=.62,m.add(p),p.add(new it(pa([[0,0,-.1],[0,0,.06],[.55,0,.1]]),u)),l.add(v),{piv:v,outer:p,s:g}});return l.scale.setScalar(o),l.userData.update=g=>{const v=g*r+a,m=i+Math.sin(v)*n,p=e+Math.cos(v)*s,x=Math.cos(v)*n,_=-Math.sin(v)*s;l.position.set(m,t+Math.sin(g*.5+a)*.5,p),l.rotation.set(0,Math.atan2(-x,-_),0),l.rotateZ(-.25);const y=Math.sin(g*.33+a*2)>.55?.25:1,A=Math.sin(g*5.2+a*3)*.55*y+.12;for(const E of f)E.piv.rotation.z=A*E.s,E.outer.rotation.z=A*.7-.15},l}function rf(i="#ea7458",t=.6,e=0){const n=new Wt,s=new Wt;n.add(s);const r=Yt(i,{grain:26,grainAmt:.22,rim:.4,tint:"#b0527a"}),a=new it(new _e(.1,16,10),r);a.scale.set(1.25,.55,.9),a.position.y=.075,a.castShadow=!0,Ze(a,"#9a4a48",.006,20),s.add(a);const o=[-1,1].map(k=>{const O=new Wt;O.position.set(k*.045,.11,-.06);const tt=new it(new Ee(.008,.008,.06,6),r);tt.position.y=.03,O.add(tt);const st=new it(new _e(.02,8,6),new Ne({color:"#3a2a34"}));st.position.y=.065,O.add(st);const lt=new it(new _e(.007,6,4),new Ne({color:"#ffffff"}));return lt.position.set(.006,.073,-.014),O.add(lt),s.add(O),O}),l=[-1,1].map(k=>{const O=new Wt;O.position.set(k*.11,.07,-.05);const tt=new it(new Fi(.014,.06,3,6),r);tt.rotation.z=k*-1.1,tt.position.set(k*.03,.015,0),O.add(tt);const st=new it(new _e(.036,10,8),r);return st.scale.set(1.25,.8,.7),st.position.set(k*.075,.04,-.01),st.castShadow=!0,Ze(st,"#9a4a48",.005,20),O.add(st),s.add(O),{p:O,s:k}}),c=[];for(const k of[-1,1])for(let O=0;O<3;O++){const tt=new Wt;tt.position.set(k*.1,.06,-.02+O*.04);const st=new it(new Fi(.008,.09,3,5),r);st.rotation.z=k*.95,st.position.set(k*.045,-.025,0),tt.add(st),s.add(tt),c.push({p:tt,s:k,i:O})}const u=(()=>{const k=[];for(let tt=0;tt<=18;tt++){const st=tt/18*Math.PI;k.push(new ht(Math.max(1e-4,.026*Math.sin(st)*Math.pow(1-st/Math.PI,.55)*1.25),-.026*Math.cos(st)*1.5))}return new Mi(k,14)})(),h=new Ne({color:"#b8e6ff",transparent:!0,opacity:0,toneMapped:!1}),d=new Ne({color:"#3f8fd0",side:Tn,transparent:!0,opacity:0,toneMapped:!1}),f=new Ne({color:"#ffffff",transparent:!0,opacity:0,toneMapped:!1}),g=[[-.085,.16,-.05,0,-1],[.09,.15,-.04,.5,1],[.035,.2,-.02,.25,1]].map(([k,O,tt,st,lt])=>{const at=new Wt,St=new it(u,h);at.add(St);const G=new it(u,d);G.scale.setScalar(1.18),G.position.y=-.002,at.add(G);const et=new it(new _e(.007,6,4),f);return et.position.set(-.008,.004,.02),at.add(et),at.rotation.z=lt*.45,at.position.set(k,O,tt),at.userData.p=[k,O,tt,st,lt],s.add(at),at}),v=new Ne({color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1}),m=[0,1,2].map(()=>{const k=new it(new _e(.045,10,8),v.clone());return k.visible=!1,s.add(k),k});let p=0,x=0,_=0,y=0,A=1+e,E=0,b=0,R=Math.random,S=0,M=0,C=0,U=0;n.userData.heat=null;const N=(k,O,tt=1)=>{const st=n.userData.heat;return!!st&&Math.hypot(k-st.x,O-st.z)<st.r*tt};let X=0,B=-99;const Y=()=>{const k=n.userData.heat;if(k&&X-B>20&&R()<.35){const tt=R()*Math.PI*2;_=k.x+Math.cos(tt)*k.r*.6,y=k.z+Math.sin(tt)*k.r*.6;return}for(let tt=0;tt<8;tt++){const st=R()*Math.PI*2,lt=t*Math.sqrt(R());if(_=Math.cos(st)*lt,y=Math.sin(st)*lt*.7,!N(_,y,1.5))return}const O=n.userData.heat;if(O){const tt=Math.atan2(x-O.z,p-O.x);_=O.x+Math.cos(tt)*O.r*1.8,y=O.z+Math.sin(tt)*O.r*1.8}};return n.userData.state=()=>({flee:M,sigh:C,sweat:U,x:p,z:x}),n.userData.setPos=(k,O)=>{p=k,x=O,_=k,y=O,A=.3},n.userData.poke=()=>{E=1,S=.35,A=Math.max(A,.6)},n.userData.worldPos=k=>(k.set(p,.08,x),s.parent.localToWorld(k)),n.userData.update=(k,O)=>{const tt=Math.min(O,.1);if(X+=tt,S=Math.max(0,S-tt),!M&&N(p,x)){const at=n.userData.heat,St=Math.atan2(x-at.z,p-at.x)+(R()-.5)*.5;M=1,B=X,C=0,S=.35,E=1,U=1,A=.35,_=at.x+Math.cos(St)*at.r*1.9,y=at.z+Math.sin(St)*at.r*1.9}if(A>0)A-=tt,A<=0&&!M&&Y();else{const at=_-p,St=y-x,G=Math.hypot(at,St);if(G<.02)M?(M=0,C=1.8,A=2.4+R()):(A=.8+2.6*R(),R()<.5&&(E=1));else{const et=(M?.95:.32)*tt;p+=at/G*Math.min(et,G),x+=St/G*Math.min(et,G);let _t=Math.atan2(St,-at)*0+Math.atan2(-St,at);Math.abs(Math.atan2(Math.sin(_t-b),Math.cos(_t-b)))>Math.PI/2&&(_t+=Math.PI),b+=Math.atan2(Math.sin(_t-b),Math.cos(_t-b))*Math.min(1,tt*5)}}const st=A<=0?1:0;s.position.set(p,st*Math.abs(Math.sin(k*14))*.006+Math.sin(Math.PI*Math.min(1,S/.35))*.05,x),s.rotation.set(0,b,st*Math.sin(k*14)*.05);for(const at of c)at.p.rotation.z=st*Math.sin(k*16+at.i*2.1+(at.s>0?0:1.5))*.35;E=Math.max(0,E-tt*.45);const lt=Math.sin(Math.PI*Math.min(1,E*1.4))*.9;for(const at of l)at.p.rotation.z=at.s*(lt*.9+Math.sin(k*2+at.s)*.06),at.p.position.y=.07+lt*.03;for(const at of o)at.rotation.x=Math.sin(k*1.7+e)*.12+S*1.2;U=M?1:Math.max(0,U-tt*.5);{const at=Math.min(1,U*1.4);h.opacity=at*.95,d.opacity=at*.9,f.opacity=at}for(const at of g){at.visible=U>.02;const[St,G,et,_t,vt]=at.userData.p,Ut=(k*1.1+_t)%1,rt=Math.min(1,Ut/.18),gt=Math.max(0,(Ut-.25)/.75);at.position.set(St+vt*(.015*rt+.03*gt),G+.015*rt-.09*gt*gt,et),at.scale.setScalar((.4+.6*rt)*(1-.35*gt))}if(M){for(const at of c)at.p.rotation.z*=1.5;s.rotation.z+=Math.sin(k*30)*.04}if(C>0){C=Math.max(0,C-tt);const at=1-C/1.8,St=Math.sin(Math.PI*Math.min(1,at*1.2));s.scale.set(1+St*.06,1-St*.12,1+St*.06);for(const G of l)G.p.rotation.z=G.s*-.35*St,G.p.position.y=.07-.02*St;for(const G of o)G.rotation.x=.5*St;m.forEach((G,et)=>{const _t=(at-.25-et*.12)/.6;G.visible=_t>0&&_t<1,G.visible&&(G.position.set(.02*et,.1+_t*.12,-.12-_t*.1),G.scale.setScalar(.6+_t*1.2),G.material.opacity=.75*Math.sin(Math.PI*_t))})}else{s.scale.set(1,1,1);for(const at of m)at.visible=!1}},n}function EM(i=46){const t=document.createElement("canvas");t.width=t.height=32;const e=t.getContext("2d"),n=e.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.4,"rgba(255,240,200,0.5)"),n.addColorStop(1,"rgba(255,230,180,0)"),e.fillStyle=n,e.fillRect(0,0,32,32);const s=new Float32Array(i*3),r=[];for(let l=0;l<i;l++)r.push([Math.random()*7-3.5,.25+Math.random()*2.3,-3.2+Math.random()*5.6,Math.random()*6.28,.4+Math.random()]);const a=new He;a.setAttribute("position",new en(s,3));const o=new Go(a,new Vo({map:new pn(t),size:.07,transparent:!0,opacity:.6,depthWrite:!1,blending:jn,color:"#ffe6b0",sizeAttenuation:!0}));return o.frustumCulled=!1,o.userData.update=l=>{for(let c=0;c<i;c++){const u=r[c];s[c*3]=u[0]+Math.sin(l*.21*u[4]+u[3])*.5+l*.05*u[4]%1*.6,s[c*3+1]=u[1]+Math.sin(l*.33*u[4]+u[3]*2)*.22,s[c*3+2]=u[2]+Math.cos(l*.17*u[4]+u[3])*.4}a.attributes.position.needsUpdate=!0,o.material.opacity=.5+.12*Math.sin(l*.8)},o}const Lo={low:{label:"낮음",pixelRatio:1,shadow:1024,fps:30,map:512,msaa:0,finish:!1},mid:{label:"보통",pixelRatio:1.5,shadow:1024,fps:30,map:2048,msaa:0,finish:!0},high:{label:"높음",pixelRatio:2,shadow:2048,fps:60,map:2048,msaa:4,finish:!0}};function TM(){const i=new URLSearchParams(location.search).get("quality");if(Lo[i])return i;try{const e=sessionStorage.getItem("s5q");if(Lo[e])return e}catch{}return(matchMedia==null?void 0:matchMedia("(pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")?"mid":"high"}const AM=`
uniform sampler2D tScene; uniform vec2 uRes, uSun; uniform float uDpr, uPaper, uDof, uFocus, uDusk, uHor, uSkyK, uNight, uSink, uTime, uSunR; uniform vec3 uLamp0, uLamp1, uLamp2, uLamp3; uniform vec2 uSunD; uniform float uOX, uMoonX, uXDark, uBird;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
${va}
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
    float p3 = uLamp3.z > 0.001 ? exp(-pow(length((uv - uLamp3.xy) * asp) / uLamp3.z, 2.0)) : 0.0;   /* 둘러보기: 다른 사람 자리에 켠 랜턴 */
    float p0 = exp(-pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z, 1e-3), 2.0)), p1 = exp(-pow(length((uv - uLamp1.xy) * asp) / max(uLamp1.z, 1e-3), 2.0));
    o.rgb = mix(o.rgb, day * vec3(1.05, 0.78, 0.52), clamp(p0 * 0.5 + p1 * 0.34 + p2 * 0.66 + p3 * 0.55, 0.0, 1.0) * uNight);
    /* S12: 밤에는 불빛(랜턴·모닥불·물범 둘레)에서 먼 바다와 하늘을 더 어둡게 */
    /* 밝은 둘레는 좁게, 어둠은 바깥에서 안쪽으로 부드럽게 (가우스 대신 완만한 꼬리로 그라데이션) */
    float halo = 1.0 / (1.0 + pow(length((uv - uLamp0.xy) * asp) / max(uLamp0.z * 1.0, 1e-3), 2.6));
    float keep = clamp(p0 * 1.0 + p1 * 0.35 + p2 * 1.0 + p3 * 1.0 + halo * 0.7, 0.0, 1.0);
    o.rgb *= 1.0 - uNight * 0.8 * (1.0 - keep) * (1.0 - 0.5 * uBird);   /* 둘러보기(위에서 보기)에서는 다른 자리도 보이게 덜 어둡게 */
    o.rgb = mix(o.rgb, o.rgb * vec3(0.82, 0.86, 1.08), uNight * (1.0 - keep) * 0.6);
    o.rgb *= 1.0 - uXDark * uNight * (1.0 - keep * 0.7) * (1.0 - 0.6 * uBird);   /* 크리스마스: 밤을 더 어둡게 (눈이 잘 보이게) */
    /* 밤하늘은 깜깜하게: 하늘은 불빛과 상관없이 많이 어둡게, 먼 바다도 한 번 더 (별·달은 이 뒤에 더해져서 그대로 밝음) */
    { float skyM = smoothstep(uHor - 0.02, uHor + 0.05, uv.y) * uSkyK;
      o.rgb *= 1.0 - uNight * skyM * 0.75;
      o.rgb *= 1.0 - uNight * (1.0 - skyM) * 0.3 * (1.0 - keep) * (1.0 - uBird); }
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
}`,Zi=new L(0,0,-.8);function CM(i,t=null){var xh,yh;const e=TM(),n=Lo[e],s=new by({canvas:i,antialias:!1,powerPreference:"default"});s.setPixelRatio(Math.min(devicePixelRatio||1,n.pixelRatio)),s.shadowMap.enabled=!0,s.shadowMap.type=xf,s.outputColorSpace=De,s.info.autoReset=!1;const r=s.getContext(),a=s.capabilities.isWebGL2&&(s.extensions.has("EXT_color_buffer_half_float")||s.extensions.has("EXT_color_buffer_float")),o=new na,l=new Pn(40,1,.05,2e3);l.rotation.order="YXZ";const c=new Pn(40,1,.05,2e3),u=z1(s,{mapW:n.map});o.add(u.sky,u.ground);const h=U1(Number(new URLSearchParams(location.search).get("seed"))||20261115),d=new g1("#efd2dc","#d9b08e",.9);o.add(d);const f=new kd("#ffd6a8",1.35);f.position.set(1.6,4,-7.8),f.target.position.set(0,0,-.3),o.add(f.target),f.castShadow=!0,f.shadow.mapSize.set(n.shadow*2,n.shadow*2),Object.assign(f.shadow.camera,{left:-10,right:10,top:7,bottom:-7,near:1,far:22}),f.shadow.bias=-8e-4,f.shadow.normalBias=.02,f.shadow.radius=5,o.add(f);const g=new kd("#fff0dc",1.3);g.position.set(-2.4,3.6,3.2),o.add(g);const v=new it(new qe(24,16),new s1({color:"#5e2f4c",opacity:.58}));v.rotation.x=-Math.PI/2,v.position.set(0,.002,1),v.receiveShadow=!0,o.add(v);const m=new L(Zi.x+.05,0,Zi.z+.1),p=-2.25,x=pM(),_=!!x,y=I=>!!x&&x.has(I),A=y("mat")?gM():nl(!0);A.scale.setScalar(1.12),A.position.set(m.x+.08,0,m.z+.08),A.rotation.y=.1,o.add(A);const E=new it(new qe(1.3,1.1),new Ne({map:N1(),transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.set(m.x,.03,m.z+.05),o.add(E);const b=Y1(_?{shawlMap:vM()}:{});o.add(b.group);let R=null;const S=j1(b.group,{onCue:(I,z)=>R==null?void 0:R(I,z)});b.group.rotation.order="YXZ",b.group.position.set(m.x,.03,m.z),b.group.rotation.set(0,p,0);const M=_?_p():oM();b.bones.head.add(M);const C=_?_M(.265):iM(.265);C.position.set(0,.13,0),C.visible=!1,b.bones.head.add(C);const U=b.extras,N=cM(_);N.visible=!1,b.bones.spine.add(N);const X=mM();b.bones.head.add(X);const B={cap:!0,blanket:!1,headset:!1,glasses:!1,beard:y("beard")},Y=()=>{M.visible=B.cap,C.visible=B.headset,U.blanket.visible=!1,N.visible=B.blanket,U.glasses.visible=B.glasses,X.visible=B.beard};Y();let k=2.2;const O={group:b.group,head:b.bones.head,front:-1,update(I,z){S.update(z),k-=z,k<-.13&&(k=2.4+Math.random()*3.4+(Math.random()<.2?-2.1:0));const F=S.state.eyes>.5||k<0,dt=S.state.eyes<=.5||S.state.sleepy;for(const $ of U.lids)$.visible=F,$.rotation.z=dt?Math.PI:0,$.position.y=dt?.178:.162;for(const $ of U.eyes)$.visible=!F;U.mug.visible=!!S.state.show.mug,U.wine.visible=!!S.state.show.wine;{const $=S.state.blush||0;for(const Q of U.blushes)Q.material.opacity=.45+.5*$,Q.material.color.setRGB(.95,.63-.3*$,.63-.3*$),Q.scale.set(1+.45*$,.7+.35*$,1)}U.leaf.visible=!!S.state.show.leaf,U.skewer.visible=!!S.state.show.skewer}},tt=[O],st=0;function lt(I){return B[I]=!B[I],Y(),B[I]}const at=I=>S.play(I),St=[],G=[],et=(I,z,F,dt,$,Q=1,Tt=null)=>(Tt!==null&&(I.rotation.y=Tt),o.add(I),St.push({o:I,dxL:z,syL:F,dxP:dt,syP:$,sP:Q,s0:I.scale.x,y0:I.position.y}),I.userData.update&&G.push(I),I),_t=y("parasol")?el("#d8463f","#fbf4ea","#3f8a63"):el();_t.scale.setScalar(.86),o.add(_t);const vt=[];_t.traverse(I=>{I.userData.tip&&vt.push(I)});const Ut=qd();Ut.position.set(m.x+.5,.03,m.z+.22),Ut.scale.setScalar(1.25),o.add(Ut),G.push(Ut);const rt=jd();rt.position.set(m.x+.38,.02,m.z+.95),rt.scale.setScalar(.95),o.add(rt),G.push(rt);let gt=0,bt=0;const K=new na,ft=(()=>{const I=document.createElement("canvas");I.width=I.height=64;const z=I.getContext("2d"),F=z.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"rgba(255,240,200,1)"),F.addColorStop(.2,"rgba(255,200,120,.75)"),F.addColorStop(.5,"rgba(255,170,90,.22)"),F.addColorStop(1,"rgba(255,150,80,0)"),z.fillStyle=F,z.fillRect(0,0,64,64);const dt=new pn(I);return dt.colorSpace=De,dt})(),D=I=>{const z=new Ja(new Qr({map:ft,transparent:!0,depthWrite:!1,depthTest:!1,blending:jn,opacity:0}));return z.scale.setScalar(I),K.add(z),z},zt=vt.map(()=>D(.3)),yt=D(.75),Ot=D(1.6),wt=(I,z,F)=>{const dt=new He;dt.setAttribute("position",new en(new Float32Array(I*3),3)),dt.setAttribute("aA",new en(new Float32Array(I),1));const $=new On({uniforms:{map:{value:ft},uC:{value:new se(F)},uS:{value:z},uH:{value:400}},transparent:!0,depthWrite:!1,depthTest:!1,blending:jn,vertexShader:"attribute float aA; varying float vA; uniform float uS, uH; void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aA > 0.003 ? uS * projectionMatrix[1][1] * uH / -mv.z : 0.0; }",fragmentShader:`uniform sampler2D map; uniform vec3 uC; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(t.rgb * uC, t.a * vA); 
#include <colorspace_fragment>
}`}),Q=new Go(dt,$);return Q.frustumCulled=!1,K.add(Q),Q},Zt=wt(22,.12,"#e4ff9c"),Dt=wt(46,.32,"#6fe6ff");_&&(Zt.visible=Dt.visible=!1);const P=Array.from({length:22},()=>({x:-3+Math.random()*6,y:.25+Math.random()*1.1,z:m.z-.8+Math.random()*2.6,ph:Math.random()*20,sp:.3+Math.random()*.5})),w=Array.from({length:46},(I,z)=>({i:z,ph:Math.random()*10,base:new L}));function j(){if(!ue)return;const I=ye/ue.scale/2;w.forEach((z,F)=>{const dt=dn.focusX-I*1.1+F/(w.length-1)*I*2.2,$=748+26*Math.sin(F*1.7)*Math.random();z.base.copy(ic(dt,$)).setY(.03)})}const ot=new se("#ffc874");et(J1(),255,812,150,828,.85);const pt=et(il(),545,880,168,985,.72,-.3);et(Z1(),-600,776,-250,760,.35),et(Yd("#ef8466"),-470,935,-232,940,.85,.4);const ct=[[-345,875,-190,870],[-330,992,-165,1e3],[250,975,160,1003],[395,890,205,885]],Gt=["#f4a99c","#f6e3cf","#e5c3ea","#f7c9a8"],Et=ct.map(([I,z,F,dt],$)=>et($===2?sl(Gt[$]):ao(Gt[$]),I,z,F,dt,.9,.6+$*1.7));Et.forEach((I,z)=>{I.scale.setScalar(.9),St[St.length-Et.length+z].s0=.9});const Bt=[[-560,870],[470,820],[-120,1e3],[600,960],[130,905]].map(([I,z],F)=>et(Q1(.032+F%3*.01,F%2?"#a99486":"#bba59e"),I,z,I*.32,z+F%3*8,1,F));et($d(16,.75),-735,1006,-232,1012,.7),et($d(12,.6),748,1010,236,1016,.7,1.2);const fe=et(rf("#e8694c",4,0),415,820,-150,806,.6),xt=et(rf("#f2a06a",3.5,2.3),300,860,-60,850,.42);xt.visible=!1;const Nt=et(tM(),-260,792,-120,786,1.1,.5);Nt.visible=!1,Nt.userData.y0=0;const Qt=et(eM(),-110,945,-40,952,1.5,.35);let ee=null,Ft=null;if(_){const I=[];if(y("snow")&&(ee=Kd(new L(m.x,0,m.z)),o.add(ee),G.push(ee),Ft=Kd(new L(m.x,0,m.z)),Ft.material.depthTest=!0,Ft.material.opacity=0,K.add(Ft),G.push(Ft)),y("snowman")&&et(uM(),-215,935,-215,935,.85,-.25),y("tree")){const dt=et(lM(),-235,850,-235,850,.85,.2);I.push(...dt.userData.bulbs)}if(y("lights")){const dt=hM(_t);I.push(...dt.userData.bulbs)}const z=I.map(dt=>{const $=D(.22);return $.material.color.set(dt.userData.col),$.material.depthTest=!0,$}),F=new L;G.push({userData:{update:dt=>{const $=Ue.night;ee&&(ee.material.opacity=.95*(1-$),ee.visible=$<.98,Ft.material.opacity=.9*$),I.forEach((Q,Tt)=>{var ce;const Jt=.7+.3*Math.sin(dt*2.1+Tt*1.7);(ce=Q.material.emissive)==null||ce.set(Q.userData.col).multiplyScalar(.25+.75*$*Jt),Q.getWorldPosition(F),z[Tt].position.copy(F),z[Tt].material.opacity=$*Jt})}}})}const Se=(()=>{const I=document.createElement("canvas");I.width=I.height=64;const z=I.getContext("2d");z.translate(32,32);const F=z.createRadialGradient(0,0,0,0,0,30);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.25,"rgba(255,246,214,0.55)"),F.addColorStop(1,"rgba(255,230,180,0)"),z.fillStyle=F,z.fillRect(-32,-32,64,64),z.fillStyle="rgba(255,255,255,0.95)";for(const $ of[0,Math.PI/2])z.save(),z.rotate($),z.beginPath(),z.moveTo(-30,0),z.quadraticCurveTo(0,2.5,30,0),z.quadraticCurveTo(0,-2.5,-30,0),z.fill(),z.restore();const dt=new pn(I);return dt.colorSpace=De,dt})(),le=Et.map(()=>{const I=new Ja(new Qr({map:Se,transparent:!0,depthWrite:!1,blending:jn,opacity:0}));return I.scale.setScalar(.2),o.add(I),I}),Ce=Et.map(()=>0),V=sf(7.5);V.position.set(-22,0,-125),o.add(V),G.push(V);const Ct=sf(9,"#8f7aa6","#ffe9d6");Ct.position.set(30,0,-300),o.add(Ct),G.push(Ct);const nt=wM();nt.position.set(-58,0,-560),nt.scale.setScalar(1.35),o.add(nt),G.push(nt);const ut=[ol({cx:-6,cy:7,cz:-34,rx:15,rz:6,speed:.2,ph:0}),ol({cx:6,cy:8.5,cz:-44,rx:18,rz:8,speed:-.16,ph:2.2,size:1.1}),ol({cx:-2,cy:4.2,cz:-17,rx:7,rz:3,speed:.27,ph:4.1,size:.8})];for(const I of ut)o.add(I),G.push(I);const Lt=EM(n.finish?46:24);o.add(Lt),G.push(Lt);const Mt=new Wt;Mt.visible=!1,o.add(Mt);const te=(I,z,F,dt=0,$=1)=>(I.position.x=z,I.position.z=F,I.rotation.y=dt,I.scale.setScalar($),Mt.add(I),I.userData.update&&G.push(I),I),Ve=(I,z="rgba(255,248,236,0.92)",F="#5a4034")=>{const[dt,$]=String(I).split(`
`),Q=document.createElement("canvas");Q.width=512,Q.height=$?210:112;const Tt=Q.getContext("2d"),Jt='"Gaegu", "Nanum Pen Script", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';Tt.font=`600 44px ${Jt}`;let ce=Tt.measureText(dt).width;$&&(Tt.font=`400 40px ${Jt}`,ce=Math.max(ce,Tt.measureText($).width)),ce=Math.min(496,ce+56),Tt.fillStyle=z,Tt.beginPath(),Tt.roundRect(256-ce/2,14,ce,Q.height-28,42),Tt.fill(),Tt.fillStyle=F,Tt.textAlign="center",Tt.textBaseline="middle",Tt.font=`600 44px ${Jt}`,Tt.fillText(dt,256,$?60:58,450),$&&(Tt.font=`400 40px ${Jt}`,Tt.fillStyle="#7a6052",Tt.fillText($,256,142,450));const Xt=new pn(Q);return Xt.colorSpace=De,Xt},$e=[],we=[{x:m.x,z:m.z,mine:!0,seat:-1}],_n=[],Gn=[["바다의 뚜껑","파도 소리 들으면서 읽으니까 문장이 더 천천히 들어온다"],["작은 것들의 신","오늘은 스무 쪽. 내일 또 올게"],["어린 왕자","길들인다는 건 시간을 쓰는 일"],["달러구트 꿈 백화점","졸리지만 한 장만 더"],["모모","시간은 삶이고 삶은 마음속에 있다"],["긴긴밤","노을이 예뻐서 책을 잠깐 덮었다"]],Ir=(I,z,F,dt=.6,$)=>{const Q=new Ja(new Qr({map:Ve(I,$),transparent:!0,depthTest:!1,depthWrite:!1}));return Q.scale.set(3.7,String(I).includes(`
`)?1.52:.81,1),Q.position.set(z,dt,F),Q.renderOrder=50,Q.userData.text=I,Q.userData.bg=$,Mt.add(Q),$e.push(Q),Q},Lr=[],ui=[],Gi=(I,z,F,dt,$=2.6)=>{const Q=new Ne({transparent:!0,depthWrite:!1,opacity:.85}),Tt=new it(new qe($,$/3),Q);Tt.rotation.set(-Math.PI/2,0,dt),Tt.position.set(z,.006,F),Tt.renderOrder=2,Mt.add(Tt);const Jt=()=>{var re;const ce=document.createElement("canvas");ce.width=768,ce.height=256;const Xt=ce.getContext("2d");Xt.globalAlpha=.7,Xt.drawImage(fa(I,on[0],"#fff0d8"),2,3),Xt.globalAlpha=1,Xt.drawImage(fa(I,on[0],"#8a5644"),0,0),(re=Q.map)==null||re.dispose(),Q.map=new pn(ce),Q.map.colorSpace=De,Q.needsUpdate=!0};Jt(),Lr.push(Jt),ui.push(Tt)},_a=new Ne({color:"#7a4a3c",transparent:!0,opacity:.3,depthWrite:!1}),xa=new En(.07,10),bi=(I,z,F,dt)=>{const $=Math.round(Math.hypot(F-I,dt-z)/.32),Q=Math.atan2(F-I,dt-z);for(let Tt=0;Tt<=$;Tt++){const Jt=Tt/$,ce=Tt%2?1:-1,Xt=new it(xa,_a);Xt.rotation.set(-Math.PI/2,0,Q),Xt.scale.set(.7,1.25,1),Xt.position.set(I+(F-I)*Jt+Math.cos(Q)*.09*ce+Math.sin(Jt*9)*.05,.005,z+(dt-z)*Jt-Math.sin(Q)*.09*ce),Xt.renderOrder=2,Mt.add(Xt)}},Hn=[],Ds=[[.35,1.5],[-.4,1.3],[.35,1.45],[.35,1.45],[.1,1.5],[.35,1.45]];[[-5.4,1.2,"#6fa8c9",.3,"소미 · 읽는 중"],[4.9,.4,"#f2c14e",-.4,"바다곰 · 읽는 중"],[-2.9,4,"#b98ad0",.8,null],[3.2,3.6,"#7cc4a0",-.2,"달빛 · 쉬는 중"],[8.2,2.6,"#ee8f78",.5,null]].forEach(([I,z,F,dt,$],Q)=>{const Tt=te(el(F,"#fbeeda"),I,z,dt,.86);Tt.rotation.z=.08*(Q%2?1:-1),te(nl(),I+.9,z+.6,dt+.4,.9);const ce={o:te(Q%2?sl():ao(Gt[Q%6]),I-.5,z+1,Q,1),who:$?$.split(" ")[0]:"누군가",title:Gn[Q][0],text:Gn[Q][1]};_n.push(ce),we.push({x:I+.3,z:z+.4,mine:!1,seat:Q}),Q%3===0&&te(K1(),I+1.7,z-.3,0,.9);const Xt=Ir($||"",I,z-1.5,.6);Xt.visible=!!$;const re=[];Tt.userData.top.traverse(Fe=>{var yn;Fe.isMesh&&((yn=Fe.material)!=null&&yn.emissive)&&!Fe.userData.isOutline&&re.push(Fe.material)}),Hn.push({pMats:re,x:I,z,ry:dt,name:$,entry:ce,label:Xt,sample:{...ce},sand:null,at:Ds[Q]})});const ya=(()=>{const I=document.createElement("canvas");I.width=I.height=64;const z=I.getContext("2d"),F=z.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"rgba(255,170,90,1)"),F.addColorStop(.25,"rgba(240,90,40,.6)"),F.addColorStop(1,"rgba(200,60,30,0)"),z.fillStyle=F,z.fillRect(0,0,64,64);const dt=new pn(I);return dt.colorSpace=De,dt})();Hn.forEach((I,z)=>{I.ember=te(jd(),I.x-1,I.z+.55,z*1.1,.62),I.emberGlow=new Ja(new Qr({map:ya,transparent:!0,depthWrite:!1,depthTest:!1,blending:jn,opacity:0})),I.emberGlow.scale.setScalar(.95),I.emberGlow.position.set(I.x-1,.1,I.z+.55),K.add(I.emberGlow)});const Dn=qd();Dn.scale.setScalar(1.25),Dn.visible=!1,o.add(Dn),G.push(Dn);const Dr=D(.8);let ls=0,Ns=-1,T=!1;te(il(),-6.6,4.4,.5,.9),te(il(),6.3,4.6,-.8,.75),te(nl(),5.6,-.4+2.6,-.3,.9),te(ao("#f7c9b6"),6.5,2.9,1,.9),te(sl(),5,3,2,.8),we.push({x:5.7,z:2.6,mine:!1,seat:-1}),bi(6.2,2.9,10.5,5.6),bi(-5,1.9,-3.4,-.9),bi(3,3.2,1.6,5.8),bi(-8,4,-10.5,2),Gi("오늘도 수고했어",-3.3,1.9,.12),Gi("소미 다녀감",2.6,1.5,-.1,2),Gi("또 올게 바다야",-6.6,2.5,.2,2.4),Gi("한 장만 더",7.2,1,-.15,2);const W=(I,z)=>{var F;I.userData.text=z,(F=I.material.map)==null||F.dispose(),I.material.map=Ve(z,I.userData.bg),I.scale.y=z.includes(`
`)?1.52:.81,I.visible=!!z},J=(I,z)=>{const F=[...String(I||"").replace(/\s+/g," ").trim()];return F.length>z?F.slice(0,z).join("")+"…":F.join("")};function Z(I=[]){const z=I.length>0;ui.forEach(F=>{F.visible=!z}),Hn.forEach((F,dt)=>{const $=I[dt];if(F.person=$||null,F.sand&&(F.sand.visible=!1),!$){Object.assign(F.entry,F.sample),F.entry.o.visible=!0,W(F.label,z?"":F.name||"");return}const Q=$.shell;if(W(F.label,Q?`${J($.nick,12)}
${Q.title?"『"+J(Q.title,10)+"』 ":""}${J(Q.text||Q.title,Q.title?8:14)}`:J($.nick,12)),Q&&Object.assign(F.entry,{id:Q.id,who:$.nick,title:Q.title,text:Q.text,sample:!1}),F.entry.o.visible=!!Q,$.sand){if(!F.sand){const Tt=new Ne({transparent:!0,depthWrite:!1});F.sand=new it(new qe(2.3,2.3/3),Tt),F.sand.rotation.set(-Math.PI/2,0,F.ry*.2),F.sand.position.set(F.x+F.at[0],.007,F.z+F.at[1]),F.sand.renderOrder=2,Mt.add(F.sand),F.sandCv=document.createElement("canvas"),F.sandCv.width=768,F.sandCv.height=256,Tt.map=new pn(F.sandCv),Tt.map.colorSpace=De}MM(F.sandCv,$.sand),F.sand.material.map.needsUpdate=!0,F.sand.visible=!0}})}[[-1.8,2.6],[1.4,4.3],[-4.2,3.1],[6.9,3.9],[-7.3,1.5],[9.2,4.4],[.6,5.4],[-9.4,4.9]].forEach(([I,z],F)=>te(F%3?ao(Gt[F%6]):Yd(F%2?"#f6b56a":"#e88aa0"),I,z,F*1.3,.85));const H=new it(new Yo(1.25,1.36,48),new Ne({color:"#fff3c8",transparent:!0,opacity:.8,depthWrite:!1,blending:jn}));H.rotation.x=-Math.PI/2,H.position.set(Zi.x,.012,Zi.z+.1),Mt.add(H),Ir("내 자리",Zi.x,Zi.z-1.7,.6,"rgba(255,255,255,0.96)"),(yh=(xh=document.fonts)==null?void 0:xh.ready)==null||yh.then(()=>setTimeout(()=>{Lr.forEach(I=>I()),$e.forEach(I=>{I.material.map.dispose(),I.material.map=Ve(I.userData.text,I.userData.bg)})},300));let mt="seat",Rt=null;const Ht={k:0,b:0},kt={x:m.x,z:m.z,mine:!0};function ae(I,z=null){mt=I,I==="focus"&&Object.assign(kt,z||we[0]),I!=="bird"&&(Le.tx=0,Le.ty=0),I!=="focus"&&(Vt.on=!1),Rt==null||Rt(I,kt)}const jt={pos:new L,pitch:0,fov:40,init:!1},Pt={pos:new L,pitch:0,fov:40},Vt={on:!1,onShell:null,onOther:null,noted:new Set,hover:-1},Pe=new vi(1,1,{type:a?br:ci,samples:n.msaa});a||(Pe.texture.colorSpace=De);const ne={uOX:{value:0},uMoonX:{value:.2},tScene:{value:Pe.texture},uRes:{value:new ht},uDpr:{value:1},uPaper:{value:n.finish?1:0},uSun:{value:new ht(.7,.75)},uDof:{value:1},uFocus:{value:.35},uDusk:{value:0},uHor:{value:.6},uSkyK:{value:1},uNight:{value:0},uSink:{value:0},uTime:{value:0},uSunR:{value:.04},uLamp0:{value:new L},uLamp1:{value:new L},uSunD:{value:new ht(.65,.7)},uLamp2:{value:new L},uLamp3:{value:new L},uXDark:{value:_?.5:0},uBird:{value:0}},ln=new na,Te=new it(new qe(2,2),new On({uniforms:ne,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:AM}));Te.frustumCulled=!1,ln.add(Te);const $t=new ko;let ye=1,qt=1,ie=1,ue=null,oe=0,wi=0,ve=0;const ze={pos:new L,pitch:0,fov:40,f:1,d:5},Le={on:!1,x:0,y:0,tx:0,ty:0,k:0},xn=new Qi(new L(0,1,0),0),ti=new Vd,ei=new ht,Hi=new L,Us=new L;function ic(I,z){const F=ue.tx+I*ue.scale,dt=ue.ty+z*ue.scale;return ei.set(F/ye*2-1,-(dt/ie)*2+1),ti.setFromCamera(ei,c),ti.ray.intersectPlane(xn,Hi)?Hi.clone():new L}function Wn(I){return Us.copy(I).project(l),[(Us.x+1)/2*qt,(1-Us.y)/2*ie]}function qp(I){return Us.copy(I).project(c),[((Us.x+1)/2*ye-ue.tx)/ue.scale,((1-Us.y)/2*ie-ue.ty)/ue.scale]}function sc(){qt=i.clientWidth||innerWidth,ie=i.clientHeight||innerHeight,ye=Math.max(qt,wi||0),ve=Math.max(0,Math.min(ye-qt,ve)),s.setSize(qt,ie,!1);const I=s.getPixelRatio();Pe.setSize(Math.round(qt*I),Math.round(ie*I)),ne.uRes.value.set(Math.round(qt*I),Math.round(ie*I)),ne.uDpr.value=I,ue=u.layout(ye,ie,I);const z=ue.scale,F=ie/2,dt=ue.portrait?178:205,$=.3,Q=ue.horizonFrac*ie;ne.uHor.value=1-ue.horizonFrac;const Tt=Math.min(805,ue.stageBottom-.2*(ue.stageBottom-ue.stageTop)),Jt=ue.ty+Tt*z,ce=F-Q,Xt=(Jt-F)/ce,re=(-(Xt+1)+Math.sqrt((Xt+1)**2+4*Xt*$*$))/(2*Xt*$),Fe=ce/re,yn=Fe/(dt*z),Kt=$*yn;ze.pitch=Math.atan(re),ze.f=Fe,ze.d=yn,ze.fov=tn.radToDeg(2*Math.atan(ie/2/Fe)),ze.pos.set(0,Kt,yn+Zi.z-.36),c.fov=ze.fov,c.aspect=ye/ie,c.position.copy(ze.pos),c.rotation.order="YXZ",c.rotation.set(-ze.pitch,0,0),c.updateProjectionMatrix(),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),u.setRef(new xe().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),ue.feetStage=Tt,ue.camY=Kt,ue.camDist=yn;const Xe=ye/z/2,An=ue.stageBottom,hn=dn.focusX,Mn=tn.clamp((Xe-237)/360,0,1),ks=tn.lerp;for(const Ie of St){const qn=ic(hn+ks(Ie.dxP,Ie.dxL,Mn),Math.min(ks(Ie.syP,Ie.syL,Mn),An+4));Ie.o.position.set(qn.x,Ie.y0,qn.z),Ie.o.scale.setScalar(Ie.s0*ks(Ie.sP,1,Mn)),Ie.o.userData.s0=Ie.o.scale.x}_t.position.set(ks(-.5,-.92,Mn),0,Zi.z-.42),Qu(),th(!0),j==null||j()}function Qu(){if(!ue)return;const I=ue.scale;u.setOffset(ve),ne.uOX.value=ve,ne.uMoonX.value=((ye-qt)/2+.2*qt-ve)/qt,ne.uSun.value.set((ue.tx+1e3*I-ve)/qt,1-(ue.ty+232*I)/ie),ne.uSunR.value=30*I/ie,ne.uSunD.value.set((ue.tx+1e3*I-ve)/qt,1-(ue.ty+338*I)/ie)}let Fs=0;function th(I){var yn;const z=Le.k,F=Le.x*z,dt=Le.y*z,$=(1-z)*(ue.portrait?.035:.07),Q=F*.95+Math.sin(oe*.21)*$,Tt=(dt<0?-dt*1:-dt*.45)+.25*z+(Math.sin(oe*.13+1)*.5+.5)*$,Jt=Math.atan2(Q,ze.d)*.18,ce=1+.08*z,Xt=ye/ie>1?1:0,re=tn.radToDeg(2*Math.atan(Math.tan(tn.degToRad(ze.fov)/2)/ce));if(mt==="bird")Pt.pos.set(Le.x*eh[Xt],Xt?13.5:15,3.4+Le.y*nh),Pt.pitch=-1.32,Pt.fov=Xt?52:64;else if(mt==="focus"){const Kt=qt/ie<.8,Xe=Kt?6.4:Xt?4.3:5.6,An=Kt?4.2:Xt?3.3:3.6;Pt.fov=Kt?52:Xt?44:54,Pt.pitch=-.93;const hn=ye>qt+.5?(ve+qt/2)/ye*2-1:0,Mn=hn*Math.tan(tn.degToRad(Pt.fov)/2)*(ye/ie)*Math.hypot(Xe,An+.4);Pt.pos.set(kt.x-Mn,Xe,kt.z+An)}else Pt.pos.set(ze.pos.x+Q,ze.pos.y-.1*Math.max(0,Tt),ze.pos.z-Tt),Pt.pitch=-ze.pitch,Pt.fov=re;if(!jt.init||I===!0)jt.pos.copy(Pt.pos),jt.pitch=Pt.pitch,jt.fov=Pt.fov,jt.init=!0;else{const Kt=Math.min(1,Fs*3.2);jt.pos.lerp(Pt.pos,Kt),jt.pitch+=(Pt.pitch-jt.pitch)*Kt,jt.fov+=(Pt.fov-jt.fov)*Kt}l.fov=jt.fov,l.aspect=ye/ie,l.position.copy(jt.pos);const Fe=tn.clamp((-jt.pitch-ze.pitch)/.5,0,1);l.rotation.set(jt.pitch,Jt*(1-Fe),0),ye>qt+.5?l.setViewOffset(ye,ie,ve,0,qt,ie):(yn=l.view)!=null&&yn.enabled&&l.clearViewOffset(),l.updateProjectionMatrix(),l.updateMatrixWorld(),Ht.k=Fe,ne.uBird.value=Fe,Ht.b=tn.clamp((-jt.pitch-1)/.3,0,1),u.setSky(-(ze.f*Math.tan(Jt))/ue.scale,ce)}addEventListener("resize",sc),sc();let Wi=null,Ma=null;const eh=[6.5,4.5],nh=4,rc=new L,ac=new L,Sa=new Vd,ba=new ht;i.addEventListener("pointerup",I=>{var $;if(!Ma||Math.hypot(I.clientX-Ma.x,I.clientY-Ma.y)>8)return;const z=i.getBoundingClientRect();ba.set((I.clientX-z.left)/z.width*2-1,-((I.clientY-z.top)/z.height)*2+1),Sa.setFromCamera(ba,l);const F=I.clientX-z.left,dt=I.clientY-z.top;if(mt==="bird"){if(!Sa.ray.intersectPlane(xn,Hi))return;let Q=null,Tt=2.6;for(const Jt of we){const ce=Math.hypot(Hi.x-Jt.x,Hi.z-Jt.z);ce<Tt&&(Tt=ce,Q=Jt)}Q&&ae(Q.mine?"seat":"focus",Q);return}if(mt==="seat"){const Q=sh(F,dt);($=Vt.onTap)==null||$.call(Vt,F,dt,!!Q),Q&&Q.fire();return}if(mt==="focus"){let Q=null,Tt=56;Et.forEach((Jt,ce)=>{const[Xt,re]=Wn(Jt.position),Fe=Math.hypot(Xt-F,re-dt);Fe<Tt&&(Tt=Fe,Q=()=>{var yn;return(yn=Vt.onShell)==null?void 0:yn.call(Vt,ce)})}),_n.forEach(Jt=>{if(!Jt.o.visible)return;const[ce,Xt]=Wn(Jt.o.position),re=Math.hypot(ce-F,Xt-dt);re<Tt&&(Tt=re,Q=()=>{var Fe;return(Fe=Vt.onOther)==null?void 0:Fe.call(Vt,Jt)})}),Q==null||Q()}});const Ei=new as,ih=new as,oc=new L;function Yp(I,z=46){Ei.makeEmpty(),I.updateWorldMatrix(!0,!0);const F=Xt=>{if(!(!Xt.visible||Xt.userData.noHit)){Xt.isMesh&&Xt.geometry&&(Xt.geometry.boundingBox||Xt.geometry.computeBoundingBox(),ih.copy(Xt.geometry.boundingBox).applyMatrix4(Xt.matrixWorld),Ei.union(ih));for(const re of Xt.children)F(re)}};F(I);let dt=1/0,$=1/0,Q=-1/0,Tt=-1/0;if(Ei.isEmpty()){const[Xt,re]=Wn(oc.setFromMatrixPosition(I.matrixWorld));dt=Q=Xt,$=Tt=re}else for(let Xt=0;Xt<8;Xt++){oc.set(Xt&1?Ei.max.x:Ei.min.x,Xt&2?Ei.max.y:Ei.min.y,Xt&4?Ei.max.z:Ei.min.z);const[re,Fe]=Wn(oc);dt=Math.min(dt,re),Q=Math.max(Q,re),$=Math.min($,Fe),Tt=Math.max(Tt,Fe)}const Jt=Math.max(6,(z-(Q-dt))/2),ce=Math.max(6,(z-(Tt-$))/2);return{x0:dt,y0:$,x1:Q,y1:Tt,px:Jt,py:ce,area:Math.max(1,(Q-dt)*(Tt-$)),cx:(dt+Q)/2,cy:($+Tt)/2}}function $p(){const I=[],z=(F,dt,$={})=>I.push({...Yp(F),fire:dt,...$});Et.forEach((F,dt)=>z(F,()=>{var $;Ce[dt]=1,($=Vt.onShell)==null||$.call(Vt,dt)},{shell:dt}));for(const F of[fe,xt])F.visible&&z(F,()=>{var Q;const[dt,$]=Wn(F.userData.worldPos(un));F.userData.poke(),(Q=Vt.onCrab)==null||Q.call(Vt,dt,$,F===xt)});return Qt.visible&&z(Qt,()=>{var F;return(F=Vt.onNotebook)==null?void 0:F.call(Vt)}),Nt.visible&&z(Nt,()=>{var F;return(F=Vt.onBottle)==null?void 0:F.call(Vt)}),Vt.onCastle&&z(pt,()=>{var F;return(F=Vt.onCastle)==null?void 0:F.call(Vt)}),I}function sh(I,z){let F=null,dt=1/0;for(const $ of $p()){const Q=I>=$.x0&&I<=$.x1&&z>=$.y0&&z<=$.y1;if(!(I>=$.x0-$.px&&I<=$.x1+$.px&&z>=$.y0-$.py&&z<=$.y1+$.py))continue;const Jt=(Q?0:1e9)+(Q?$.area:Math.hypot(I-$.cx,z-$.cy));Jt<dt&&(dt=Jt,F=$)}return F}i.addEventListener("pointermove",I=>{if(I.pointerType!=="mouse"||mt!=="seat"){Vt.hover=-1;return}const z=i.getBoundingClientRect(),F=sh(I.clientX-z.left,I.clientY-z.top);Vt.hover=F&&F.shell!=null?F.shell:-1,i.style.cursor=F?"pointer":""}),i.addEventListener("pointerdown",I=>{var z;Ma={x:I.clientX,y:I.clientY},mt==="bird"&&(Wi={x:I.clientX,y:I.clientY,tx:Le.tx,ty:Le.ty},(z=i.setPointerCapture)==null||z.call(i,I.pointerId))}),i.addEventListener("pointermove",I=>{if(!Wi)return;const z=i.getBoundingClientRect(),F=($,Q,Tt)=>(ba.set(($-z.left)/z.width*2-1,-((Q-z.top)/z.height)*2+1),Sa.setFromCamera(ba,l),Sa.ray.intersectPlane(xn,Tt));if(!F(Wi.x,Wi.y,rc)||!F(I.clientX,I.clientY,ac))return;const dt=ye/ie>1?1:0;Le.tx=tn.clamp(Wi.tx+(rc.x-ac.x)/eh[dt],-1,1),Le.ty=tn.clamp(Wi.ty+(rc.z-ac.z)/nh,-1,1)});const rh=()=>{Wi=null};i.addEventListener("pointerup",rh),i.addEventListener("pointercancel",rh);function jp(I){Le.on=I,I||(Le.tx=0,Le.ty=0)}let Xn=null;const ah=1.6;function Jp(){const I=ye/ue.scale/2,z=tn.clamp((I-237)/360,0,1),F=tn.lerp(300,400,z);return{cx:dn.focusX+tn.lerp(-5,-40,z),cy:tn.lerp(950,946,z),w:F,h:F/3*ah}}const oh=(I,z)=>Sp(I,z,768,256*ah|0);function Kp(I,{instant:z=!1,delay:F=.7}={}){Xn&&Xn.drawn>0&&(Xn.erasing={mask:oh(Xn.spec,1),box:Xn.box,left:4});const dt=Jp(),$=Xn==null?void 0:Xn.erasing;return Xn={spec:I,box:dt,p:z?1:0,wait:z?oe<1?1-oe:0:F,dur:I.strokes?2:1.7,drawn:0,erasing:$,instant:z},Xn}function Zp(I){const z=Xn;if(!(!z||!uc)){if(z.erasing&&z.erasing.left>0){const F=z.erasing;u.stamp(F.mask,F.box.cx,F.box.cy,F.box.w,F.box.h,.3,!0),F.left--;return}if(z.wait>0){z.wait-=I;return}z.drawn>=1||(z.p=z.instant?1:Math.min(1,z.p+I/z.dur),(z.p-z.drawn>.035||z.p>=1)&&(u.stamp(oh(z.spec,z.p),z.box.cx,z.box.cy,z.box.w,z.box.h,1),z.drawn=z.p))}}const cc=new vi(256,256);cc.texture.colorSpace=De;const lc=new Pn(24,1,.1,30),ch=new Uint8Array(256*256*4),Qp=new se("#cfe7ea"),us=new L;function t0(I){const z=tt[st],F=z.group.rotation.y,dt=z.front,$=Math.sin(F)*dt,Q=Math.cos(F)*dt,Tt=z===O;z.head.getWorldPosition(us),lc.position.set(us.x+$*2.6+Q*.2,us.y+(Tt?.22:.02),us.z+Q*2.6-$*.2),lc.lookAt(us.x,us.y+(Tt?.16:-.06),us.z);const Jt=o.children.map(re=>re.visible);o.children.forEach(re=>{!re.isLight&&re!==tt[st].group&&(re.visible=!1)});const ce=o.background;o.background=Qp,s.setRenderTarget(cc),s.render(o,lc),s.setRenderTarget(null),o.background=ce,o.children.forEach((re,Fe)=>{re.visible=Jt[Fe]}),s.readRenderTargetPixels(cc,0,0,256,256,ch);const Xt=I.createImageData(256,256);for(let re=0;re<256;re++)Xt.data.set(ch.subarray((255-re)*1024,(256-re)*1024),re*1024);I.putImageData(Xt,0,0)}function e0(I="파도서재"){const z=document.createElement("canvas");z.width=512,z.height=128;const F=z.getContext("2d");F.clearRect(0,0,512,128),F.font='700 84px "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',F.textAlign="center",F.textBaseline="middle",F.lineJoin="round",F.lineWidth=9,F.strokeStyle="rgba(0,0,0,0.55)",F.strokeText(I,256,68),F.fillStyle="#000",F.fillText(I,256,68);const dt=ye/ue.scale/2,$=dt<420,Q=$?dt*.55:360,Tt=$?dn.focusX-dt+Q/2+14:dn.focusX-330,Jt=735;return u.stamp(z,Tt,Jt,Q,Q/4,1),{cx:Tt,cy:Jt,w:Q,h:Q/4}}let uc=!1,lh=14,uh=0,Os=1,hh=1;const un=new L,n0=new L,i0=new L;function s0(){const I=document.createElement("canvas");I.width=512,I.height=256;const z=I.getContext("2d");z.fillStyle="rgba(0,0,0,0.85)";for(let Tt=0;Tt<15;Tt++){const Jt=Tt/14,ce=480-Jt*400-Math.sin(Jt*3)*30,Xt=236-Jt*190+Math.sin(Jt*5)*6,re=Tt%2?1:-1;z.save(),z.translate(ce+re*5,Xt+re*6),z.rotate(-.6-Jt*.3+re*.25),z.beginPath(),z.ellipse(0,0,9,5,0,0,6.3),z.fill(),z.restore()}const F=ye/ue.scale/2,dt=tn.clamp((F-237)/360,0,1);u.stamp(I,dn.focusX+tn.lerp(120,390,dt),915,tn.lerp(260,520,dt),tn.lerp(180,230,dt),.8);const $=document.createElement("canvas");$.width=$.height=128;const Q=$.getContext("2d");Q.strokeStyle="rgba(0,0,0,0.95)",Q.lineWidth=9,Q.lineCap="round",Q.lineJoin="round",Q.beginPath(),Q.moveTo(64,108),Q.bezierCurveTo(8,66,20,18,64,44),Q.bezierCurveTo(108,18,120,66,64,108),Q.stroke(),u.stamp($,dn.focusX+tn.lerp(-120,-250,dt),792,84,52,1)}const Ti=Number(new URLSearchParams(location.search).get("timescale"))||1,dh=Number(new URLSearchParams(location.search).get("dusk")),fh=Number(new URLSearchParams(location.search).get("night")),Ue={start:performance.now(),minutes:10,forced:Number.isFinite(dh)&&new URLSearchParams(location.search).has("dusk")?dh:null,v:0,night:0,sink:0,nightForced:Number.isFinite(fh)&&new URLSearchParams(location.search).has("night")?fh:null};let hs=null,hc=-1,Nr=0;const Xi={sun:new se("#ffd6a8"),sunD:new se("#ff9a5c"),fill:new se("#fff0dc"),fillD:new se("#e9b2b8"),sky:new se("#efd2dc"),skyD:new se("#d9a0b8"),night:new se("#8fa2d8")},Bs=new L;function r0(){var Xt,re,Fe,yn;const I=(performance.now()-Ue.start)/6e4,z=Kt=>(Kt=Math.min(1,Math.max(0,Kt)),Kt*Kt*(3-2*Kt));if(Ue.to!==void 0){const Kt=(Xt=Ue.nightForced)!=null?Xt:Ue.night,Xe=Fs/7,An=Kt+Math.max(-Xe,Math.min(Xe,Ue.to-Kt));Ue.nightForced=An,An===Ue.to&&(Ue.to=void 0)}let F=(re=Ue.nightForced)!=null?re:z((I-11)/8),dt=Ue.nightForced!==null?Math.min(1,Ue.nightForced*3):z((I-10)/4);const $=F>0?1:(Fe=Ue.forced)!=null?Fe:Math.min(1,I/Ue.minutes),Q=$*$*(3-2*$);Ue.v=Q,Ue.night=F,Ue.sink=dt,ne.uDusk.value=Q*(1-F*.6),ne.uNight.value=F,ne.uSink.value=dt,ne.uTime.value=oe;const Tt=F;for(let Kt=0;Kt<vt.length;Kt++)vt[Kt].material.emissive.copy(ot).multiplyScalar(Tt*.9),vt[Kt].getWorldPosition(un),zt[Kt].position.copy(un),zt[Kt].material.opacity=Tt*(.75+.25*Math.sin(oe*2.3+Kt));Ut.userData.setOn(z((F-.15)/.3)),Ut.userData.glowAt.getWorldPosition(un),yt.position.copy(un),yt.material.opacity=z((F-.15)/.3)*(.85+.15*Math.sin(oe*7.3));{const[Kt,Xe]=Wn(un);ne.uLamp0.value.set(Kt/qt,1-Xe/ie,.32*Math.min(1,ie/ye*1.6,qt/ie*1.15))}{un.set(_t.position.x,1.3,_t.position.z);const[Kt,Xe]=Wn(un);ne.uLamp1.value.set(Kt/qt,1-Xe/ie,.42*Math.min(1,ie/ye*1.6,qt/ie*1.15))}F<.25&&(gt=0),bt+=(gt-bt)*Math.min(1,Fs*1.5),rt.userData.setOn(bt);{const Kt=z((F-.3)/.4)*(Mt.visible?1:0);if(Math.abs(Kt-((yn=Hn.lit)!=null?yn:-1))>.01){Hn.lit=Kt;for(const hn of Hn)for(const Mn of hn.pMats)Mn.emissive.copy(Mn.color).multiplyScalar(.55*Kt)}Hn.forEach((hn,Mn)=>{hn.emberGlow.visible=Kt>.01,hn.emberGlow.material.opacity=Kt*(.42+.14*Math.sin(oe*2.1+Mn*1.7)*Math.sin(oe*.9+Mn))});const Xe=mt==="focus"&&kt.seat>=0?1:0;if(Xe&&kt.seat!==Ns){Ns=kt.seat,ls=0;const hn=Hn[Ns];Dn.position.set(hn.x-.05,.03,hn.z+1.2)}ls+=(Xe-ls)*Math.min(1,Fs*1.6);const An=ls*z((F-.15)/.3);if(Dn.visible=ls>.02&&Ns>=0,Dn.userData.setOn(An),Dn.visible){Dn.userData.glowAt.getWorldPosition(un),Dr.position.copy(un),Dr.material.opacity=An*(.85+.15*Math.sin(oe*7.3));const[hn,Mn]=Wn(un.set(Dn.position.x+.1,.1,Dn.position.z+.05));ne.uLamp3.value.set(hn/qt,1-Mn/ie,.36*Math.min(1,ie/ye*1.6,qt/ie*1.6)*An)}else Dr.material.opacity=0,ne.uLamp3.value.z=0}for(const Kt of[fe,xt])if(bt>.3){Kt.updateWorldMatrix(!0,!1);const Xe=Kt.worldToLocal(n0.copy(rt.position)),An=Kt.getWorldScale(i0).x||1;Kt.userData.heat={x:Xe.x,z:Xe.z,r:.7/An}}else Kt.userData.heat=null;rt.userData.glowAt.getWorldPosition(un),Ot.position.copy(un),Ot.material.opacity=bt*(.36+.1*Math.sin(oe*9.1)*Math.sin(oe*3.7));{const[Kt,Xe]=Wn(un);ne.uLamp2.value.set(Kt/qt,1-Xe/ie,.5*Math.min(1,ie/ye*1.6,qt/ie*1.15)*bt)}{const Kt=Zt.geometry.attributes.position.array,Xe=Zt.geometry.attributes.aA.array,An=z((F-.5)/.4);P.forEach((Ie,qn)=>{Kt[qn*3]=Ie.x+Math.sin(oe*Ie.sp+Ie.ph)*.5,Kt[qn*3+1]=Ie.y+Math.sin(oe*Ie.sp*1.7+Ie.ph*2)*.2,Kt[qn*3+2]=Ie.z+Math.cos(oe*Ie.sp*.8+Ie.ph)*.4,Xe[qn]=An*Math.max(0,Math.sin(oe*1.3+Ie.ph*3))**2});const hn=Dt.geometry.attributes.position.array,Mn=Dt.geometry.attributes.aA.array,ks=z((F-.4)/.4)*(.25+.75*(Ur.wash||0));w.forEach((Ie,qn)=>{hn[qn*3]=Ie.base.x,hn[qn*3+1]=Ie.base.y,hn[qn*3+2]=Ie.base.z,Mn[qn]=ks*(.5+.5*Math.sin(oe*3+Ie.ph))});for(const Ie of[Zt,Dt])Ie.geometry.attributes.position.needsUpdate=!0,Ie.geometry.attributes.aA.needsUpdate=!0,Ie.material.uniforms.uH.value=s.domElement.height*.5}Nr+=((F>.4?1:0)-Nr)*Math.min(1,Fs*2.5),U.shawl.visible=Nr>.02,U.shawl.scale.setScalar(.85+.15*Nr),U.shawl.position.y=(1-Nr)*.12;const Jt=F>.4?2:F>.02?1:0;if(Jt!==hc){const Kt=hc;hc=Jt,Kt>=0?hs==null||hs(Jt,F):hs==null||hs(Jt,F,!0)}wa==null||wa(F);{const Kt=F<.3;V.visible=Ct.visible=Kt;for(const Xe of ut)Xe.visible=Kt}if(f.color.copy(Xi.sun).lerp(Xi.sunD,Q),f.intensity=(1.35-.25*Q)*(1-.85*F),g.color.copy(Xi.fill).lerp(Xi.fillD,Q).lerp(Xi.night,F),g.intensity=(1.3-.45*Q)*(1-.5*F),d.color.copy(Xi.sky).lerp(Xi.skyD,Q).lerp(Xi.night,F),d.intensity=(.9-.2*Q)*(1-.45*F),l.getWorldDirection(Bs),Bs.y=0,Bs.lengthSq()<1e-6){ne.uHor.value=9;return}Bs.normalize(),un.set(l.position.x+Bs.x*1500,0,l.position.z+Bs.z*1500);const[,ce]=Wn(un);ne.uHor.value=1-ce/ie}const a0=I=>{Ue.forced=I},o0=I=>{Ue.nightForced=I};let wa=null;const ph={paused:!1};let dc=performance.now(),mh=0,fc=null,Ea=0,pc=dc,gh=0,vh=0,mc=0,Ur=h.at(0);const Ta={calls:0,triangles:0};function _h(I){if(requestAnimationFrame(_h),I-mh<1e3/n.fps-2)return;const z=performance.now(),F=ph.paused?0:Math.min(.1,(I-dc)/1e3)*Ti;dc=I,mh=I,oe+=F;{const $=Math.min(1,F/Ti*(Wi?14:4.5));Le.x+=(Le.tx-Le.x)*$,Le.y+=(Le.ty-Le.y)*$}Le.k+=((Le.on?1:0)-Le.k)*Math.min(1,F/Ti*3.5),Fs=F/Ti,th(),Ur=h.at(oe),tt[st].update(oe,F),oe>lh&&mt==="seat"&&!S.current&&(lh=oe+22+Math.random()*20,at(Math.random()<.8?"page":"sea"));for(const $ of G)$.userData.update(oe,F);_t.userData.top.rotation.z=Math.sin(oe*.7)*.012,_t.userData.top.rotation.x=Math.sin(oe*.53+1)*.01,!uc&&oe>.6&&(uc=!0,s0()),Mt.visible=Ht.k>.03;{const $=Ue.night>.3;if($!==T){T=$;for(const Q of $e)($?K:Mt).add(Q)}}for(const $ of $e)$.visible=!!$.userData.text&&(!T||Mt.visible);if(Mt.visible){for(const $ of $e)$.material.opacity=Ht.b;H.material.opacity=(.55+.3*Math.sin(oe*2.4))*Ht.b,H.scale.setScalar(1+.04*Math.sin(oe*2.4))}const dt=mt==="focus"?1:0;Os+=((mt==="focus"&&kt.mine?.28:1)-Os)*Math.min(1,F/Ti*3),Math.abs(Os-hh)>.005&&(hh=Os,_t.userData.top.traverse($=>{$.material&&!$.userData.isOutline&&($.material.transparent=Os<.99,$.material.opacity=Os)})),_n.forEach(($,Q)=>{$.o.position.y=dt*Math.abs(Math.sin(oe*3+Q*1.7))*.04}),ne.uDof.value+=((mt==="seat"?1:mt==="focus"?.35:0)-ne.uDof.value)*Math.min(1,F/Ti*3);{const[,$]=Wn(un.set(m.x,.55,m.z));ne.uFocus.value=1-$/ie}if(Et.forEach(($,Q)=>{var Fe;const Tt=(Fe=$.userData.y0)!=null?Fe:$.userData.y0=$.position.y;Ce[Q]=Math.max(0,Ce[Q]-F/Ti*1.6);const Jt=Ce[Q]>0?Math.sin(Math.PI*(1-Ce[Q])):0;$.position.y=Tt+Jt*.12,$.rotation.z=Jt*.35;const ce=(oe*.42+Q*.29)%1,Xt=Math.max(0,Math.sin(Math.PI*Math.min(1,ce/.22))),re=le[Q];re.position.set($.position.x+.06,$.position.y+.14*$.scale.x/.9,$.position.z),re.material.opacity=mt==="bird"?0:(ce<.22?Xt:0)*(Vt.noted.has(Q)?1:.85)+(Vt.hover===Q?.6:0),re.scale.setScalar(.16+.12*Xt+(Vt.hover===Q?.08:0)),re.material.rotation=oe*.6+Q,$.scale.setScalar($.userData.s0),Vt.hover===Q&&$.scale.multiplyScalar(1.12)}),Zp(F/Ti),r0(),t!=null&&t.ready&&(uh+=F)>.2&&(uh=0,t.setWash(Ur.wash)),s.info.reset(),u.update(oe,F,Ur,Ti),s.setRenderTarget(Pe),s.render(o,l),s.setRenderTarget(null),s.render(ln,$t),Ue.night>.01){const $=s.autoClear;s.autoClear=!1,s.render(K,l),s.autoClear=$}Ta.calls=s.info.render.calls,Ta.triangles=s.info.render.triangles,r.flush(),mc+=performance.now()-z,Ea++,fc===null&&u.ready.done&&(fc=Math.round(I),setTimeout(c0,2500)),I-pc>=1e3&&(gh=Math.round(Ea*1e3/(I-pc)),vh=+(mc/Ea).toFixed(1),Ea=0,mc=0,pc=I)}function c0(){var I;try{const z=[];o.traverse(dt=>{dt.visible||(z.push(dt),dt.visible=!0)});const F=s.compileAsync?s.compileAsync(o,l):(s.compile(o,l),null);s.compile(K,l);for(const dt of z)dt.visible=!1;(I=F==null?void 0:F.catch)==null||I.call(F,()=>{})}catch{}}return requestAnimationFrame(_h),{setVirtual(I){Math.round(I)!==Math.round(wi)&&(wi=I,ve=(Math.max(qt,I)-qt)/2,sc())},setOffsetX(I){ve=Math.max(0,Math.min(ye-qt,I)),Qu()},get offsetX(){return ve},get virtualSize(){return[ye,qt,ie]},setView:ae,get view(){return mt},set onView(I){Rt=I},pick:Vt,writeSand:Kp,renderMirror:t0,toggleItem:lt,worn:B,act:at,motion:S,ctl:ph,set onCue(I){R=I},get sandWriting(){return Xn},setDusk:a0,get dusk(){return Ue.v},setNight:o0,get night(){return Ue.night},set onNight(I){hs=I},set onNightLevel(I){wa=I},setKind:I=>b.setKind(I),get kind(){return b.kind},objects2:{lantern:Ut,tips:vt,fire:rt,bottle:Nt,castle:pt,crab2:xt},setNightTarget:I=>{Ue.to=I,Ue.nightForced===null&&(Ue.nightForced=Ue.night),I===0&&(Ue.forced=0)},setFire:I=>(gt=I&&Ue.night>.25?1:0,gt===1),get fireOn(){return gt===1},showBottle:I=>{Nt.visible=I},get bottleVisible(){return Nt.visible},showNotebook:I=>{Qt.visible=I},get notebook(){return Qt},otherShells:_n,setPeople:Z,seatPerson:I=>{var z;return((z=Hn[I])==null?void 0:z.person)||null},setCastleLevel:(I,z)=>pt.userData.setLevel(I,z),addCrabFriend:()=>{xt.visible=!0},Q:n,qName:e,renderer:s,camera:l,refCam:c,beach:u,look:Le,setLook:jp,stampTest:e0,groundFromStage:ic,screenOf:Wn,stageOf:qp,objects:{crab:fe,shells:Et,pebbles:Bt,parasol:_t,seal:b},xmas:_,motion:S,get layoutInfo(){return ue},get wave(){return Ur},get simT(){return oe},stats:()=>({fps:gh,workMs:vh,calls:Ta.calls,triangles:Ta.triangles,firstFrameMs:fc,quality:e,pixelRatio:s.getPixelRatio(),size:[ye,ie],halfFloat:a,map:u.mapSize,fpsCap:n.fps})}}const jr={waveNear:"wave-near.ogg",waveFar:"wave-far.ogg",windBirds:"wind-birds.ogg",gull:"gull.ogg",page:"page.ogg",step1:"step1.ogg",step2:"step2.ogg",step3:"step3.ogg",step4:"step4.ogg"},RM=(()=>{try{return!!document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"')}catch{return!0}})();async function af(i){if(i.startsWith("data:")){const e=atob(i.slice(i.indexOf(",")+1)),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n.buffer}const t=await fetch(i);if(!t.ok)throw new Error(t.status);return t.arrayBuffer()}function PM(i="./audio/"){const t=window.AudioContext||window.webkitAudioContext;let e=null,n=!1,s=null;const r={},a={bg:.8,sfx:.8};let o=!1,l=1,c=null,u=0;const h=()=>l>.01&&u<.3,d={},f={step:0,page:0,gull:0};let g=0,v=-1;const m=B=>new Promise((Y,k)=>{const O=e.decodeAudioData(B,Y,k);O&&O.then&&O.then(Y,k)}),p=B=>i==="./audio/"?fp("audio/"+B):i+B,x=B=>{const Y=B.replace(/\.ogg$/,".m4a");return RM?[B,Y]:[Y,B]},_={},y=B=>_[B]||(_[B]=af(p(x(jr[B])[0])).catch(()=>null));function A(){for(const B of Object.keys(jr))y(B)}const E=[];async function b(){return s||(s=Promise.all(Object.keys(jr).map(async B=>{const[,Y]=x(jr[B]);try{const k=await y(B);try{if(!k)throw 0;r[B]=await m(k.slice(0))}catch{r[B]=await m(await af(p(Y)))}}catch(k){r[B]=null,console.warn("[audio] 불러오기 실패",jr[B],k)}E.forEach(k=>k(B))})),s)}function R(B,{gain:Y,pan:k=0,lp:O=0,offset:tt=0}){const st=r[B];if(!st)return null;const lt=e.createBufferSource();lt.buffer=st,lt.loop=!0;const at=e.createGain();at.gain.value=Y;let St=lt.connect(at);if(O){const G=e.createBiquadFilter();G.type="lowpass",G.frequency.value=O,St.connect(G),St=G}if(e.createStereoPanner){const G=e.createStereoPanner();G.pan.value=k,St.connect(G),St=G}return St.connect(d.bg),lt.start(0,tt%st.duration),at}const S={},M={step:180,page:400,pick:250,gull:5e3},C=B=>{const Y=performance.now();return Y-(S[B]||-1e9)<(M[B]||0)?!0:(S[B]=Y,!1)};function U(B,{gain:Y=1,rate:k=1,pan:O=0,lp:tt=0,bus:st="sfx"}={}){const lt=r[B];if(!e||!lt||!n)return;const at=e.createBufferSource();at.buffer=lt,at.playbackRate.value=k;const St=e.createGain();St.gain.value=Y;let G=at.connect(St);if(tt){const et=e.createBiquadFilter();et.type="lowpass",et.frequency.value=tt,G.connect(et),G=et}if(e.createStereoPanner){const et=e.createStereoPanner();et.pan.value=O,G.connect(et),G=et}G.connect(d[st]),at.start()}function N(){if(!e)return;const B=e.currentTime;d.master.gain.setTargetAtTime(o?0:1,B,.08),d.bg.gain.setTargetAtTime(a.bg*l*(1-.8*u),B,.6),d.sfx.gain.setTargetAtTime(a.sfx,B,.05)}function X(){clearTimeout(g),g=setTimeout(()=>{n&&!document.hidden&&h()&&(f.gull++,U("gull",{gain:.5,rate:.95+Math.random()*.1,pan:(Math.random()-.5)*1.4,lp:2600})),X()},3e4+Math.random()*4e4)}return{unlock(){return c||(c=this._unlock().finally(()=>{c=null}))},async _unlock(){if(!t)return!1;e||(e=new t,d.master=e.createGain(),d.master.connect(e.destination),d.bg=e.createGain(),d.sfx=e.createGain(),d.bg.connect(d.master),d.sfx.connect(d.master),N());try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}if(e.state!=="running"&&await Promise.race([e.resume().catch(()=>{}),new Promise(B=>setTimeout(B,1500))]),!n){n=!0;const B=Y=>{Y==="waveNear"&&!d.near&&(d.near=R("waveNear",{gain:.9,pan:-.15})),Y==="waveFar"&&!d.far&&(d.far=R("waveFar",{gain:.5,pan:.2,offset:7})),Y==="windBirds"&&!d.wind&&(d.wind=R("windBirds",{gain:.45}))};E.push(B),Object.keys(r).forEach(Y=>r[Y]&&B(Y)),X()}return b(),e.state==="running"},prefetch:A,setWash(B){var Y;d.near&&e&&(d.near.gain.setTargetAtTime(.55+.4*B,e.currentTime,.3),(Y=d.far)==null||Y.gain.setTargetAtTime(.5-.12*B,e.currentTime,.3))},step(B=1){if(C("step"))return;let Y;do Y=1+Math.floor(Math.random()*4);while(Y===v);v=Y,f.step++,U("step"+Y,{gain:(.8+Math.random()*.3)*(.5+.5*B),rate:.92+Math.random()*.16,pan:(Math.random()-.5)*.2,lp:B<.5?2400+B*6e3:0})},pick(){C("pick")||(f.pick=(f.pick||0)+1,U("step3",{gain:.5,rate:1.55,pan:0}))},page(){C("page")||(f.page++,U("page",{gain:1,rate:.96+Math.random()*.08}))},gull(){h()&&(f.gull++,U("gull",{gain:.5,lp:2600}))},setNight(B){Math.abs(B-u)<.02&&B!==0&&B!==1||(u=B,N())},setBgScale(B){l=B,N()},get ctx(){return e},get out(){return d.master},get sfxBus(){return d.sfx},get ready(){return n},setVolume(B,Y){a[B]=Math.min(1,Math.max(0,Y)),N()},getVolume:B=>a[B],setMuted(B){o=B,N()},get muted(){return o},diag(){var B;return{supported:!!t,state:(B=e==null?void 0:e.state)!=null?B:"none",started:n,loaded:Object.fromEntries(Object.entries(r).map(([Y,k])=>[Y,k?+k.duration.toFixed(1):null])),bgGain:d.bg?+d.bg.gain.value.toFixed(3):null,sfxGain:d.sfx?+d.sfx.gain.value.toFixed(3):null,vol:{...a},muted:o,played:{...f}}}}}const cl=i=>440*Math.pow(2,(i-69)/12),hi=[{title:"오후의 책장",bpm:72,seed:3,pent:[72,74,76,79,81],chords:[{b:36,n:[55,59,62,64]},{b:33,n:[52,55,60,64]},{b:41,n:[53,57,60,64]},{b:43,n:[55,59,62,65]}]},{title:"파도 사이",bpm:64,seed:8,pent:[74,76,78,81,83],chords:[{b:38,n:[57,61,64,66]},{b:35,n:[54,57,62,66]},{b:43,n:[59,62,66,69]},{b:45,n:[57,61,66,69]}]},{title:"노을 아래 한 장",bpm:78,seed:5,pent:[77,79,81,84,86],chords:[{b:41,n:[57,60,64,67]},{b:40,n:[55,59,62,67]},{b:38,n:[53,57,60,64]},{b:36,n:[55,59,64,67]}]}];function IM(i){let t=null,e=null,n=null,s=null,r=0,a=!1,o=0,l=0,c=0,u=Math.random;const h=new Set,d=()=>h.forEach(b=>b({playing:a,index:o,title:hi[o].title})),f=b=>()=>(b=b*16807%2147483647)/2147483647;let g=null;function v(){const b=e;b&&(b.gain.cancelScheduledValues(t.currentTime),b.gain.setTargetAtTime(0,t.currentTime,.08),setTimeout(()=>b.disconnect(),600)),e=t.createGain(),e.gain.value=0,e.connect(g),e.connect(n)}function m(){t=i.ctx,e=t.createGain(),e.gain.value=0;const b=t.createBiquadFilter();b.type="lowpass",b.frequency.value=3200,g=b,e.connect(b),b.connect(i.out);const R=t.sampleRate*1.8,S=t.createBuffer(2,R,t.sampleRate);for(let U=0;U<2;U++){const N=S.getChannelData(U);for(let X=0;X<R;X++)N[X]=(Math.random()*2-1)*Math.pow(1-X/R,2.6)}n=t.createConvolver(),n.buffer=S;const M=t.createGain();M.gain.value=.32,e.connect(n),n.connect(M),M.connect(b),s=t.createBuffer(1,t.sampleRate,t.sampleRate);const C=s.getChannelData(0);for(let U=0;U<C.length;U++)C[U]=Math.random()*2-1}function p(b,R,S,M){const C=t.createGain();C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(M,b+.01),C.gain.exponentialRampToValueAtTime(1e-4,b+S);const U=t.createOscillator();U.type="sine",U.frequency.value=cl(R);const N=t.createOscillator();N.type="triangle",N.frequency.value=cl(R)*2.003;const X=t.createGain();X.gain.value=.18,U.connect(C),N.connect(X),X.connect(C),C.connect(e),U.start(b),N.start(b),U.stop(b+S+.05),N.stop(b+S+.05)}function x(b,R,S){const M=t.createGain();M.gain.setValueAtTime(1e-4,b),M.gain.exponentialRampToValueAtTime(.2,b+.03),M.gain.exponentialRampToValueAtTime(1e-4,b+S);const C=t.createOscillator();C.type="sine",C.frequency.value=cl(R),C.connect(M),M.connect(e),C.start(b),C.stop(b+S+.05)}function _(b,R,S=6e3,M=.05){const C=t.createBufferSource();C.buffer=s,C.playbackRate.value=.8+Math.random()*.4;const U=t.createBiquadFilter();U.type="highpass",U.frequency.value=S;const N=t.createGain();N.gain.setValueAtTime(R,b),N.gain.exponentialRampToValueAtTime(1e-4,b+M),C.connect(U),U.connect(N),N.connect(e),C.start(b,Math.random()*.8),C.stop(b+M+.02)}function y(b,R){const S=60/R.bpm,M=R.chords[c%4],C=.12*S;x(b,M.b,S*1.8),x(b+S*2.5,M.b+(c%2?7:0),S*1.3);const U=[0,2,1,3,2,1,3,2];for(let N=0;N<8;N++){const X=b+N*S*.5+(N%2?C:0);u()<.86&&p(X,M.n[U[N]],S*1.6,.05+.025*u()),N%2&&_(X,.05+.02*u())}if(u()<.7){const N=R.pent[Math.floor(u()*5)],X=b+S*(1+Math.floor(u()*3))+C;p(X,N,S*2.2,.075),u()<.5&&p(X+S*.75,R.pent[Math.floor(u()*5)],S*1.8,.06)}for(let N=0;N<4;N++)u()<.5&&_(b+u()*S*4,.05,2500,.012)}function A(){if(!a||!t)return;const b=hi[o];for(;l<t.currentTime+1.2;)if(y(l,b),l+=60/b.bpm*4,c++,c>=36){E((o+1)%hi.length);return}}function E(b){o=(b+hi.length)%hi.length,c=0,u=f(hi[o].seed*977+Math.floor(Math.random()*1e3)),l=((t==null?void 0:t.currentTime)||0)+.15,d()}return{start(){i.ctx&&(t||m(),!a&&(a=!0,v(),E(o),e.gain.setTargetAtTime(.9,t.currentTime,.5),clearInterval(r),r=setInterval(A,250),A()))},stop(){a&&(a=!1,clearInterval(r),r=0,e&&(e.gain.cancelScheduledValues(t.currentTime),e.gain.setTargetAtTime(0,t.currentTime,.12)),d())},next(){a?(v(),e.gain.setTargetAtTime(.9,t.currentTime,.3),E(o+1)):(o=(o+1)%hi.length,d())},prev(){a?(v(),e.gain.setTargetAtTime(.9,t.currentTime,.3),E(o-1)):(o=(o+hi.length-1)%hi.length,d())},onChange(b){h.add(b)},get playing(){return a},get title(){return hi[o].title}}}const ll={videos:["BxFbF8oGlic","fS-glIMAoUM","nPk1bo_9CfM","gSpQUDDPUpw","21yPAtV20cw","f4S3Hn5wHsE","5852pGvlogw","nREb6TRDqwo"],list:"PLX1dUi8qyxTg"},LM={list:"PLY6a13clJ44o"};function DM(i,t){const e=new URLSearchParams(location.search),n=e.get("yt")?e.get("yt").split(","):ll.videos,s=n[0];let r=e.get("ytlist")||ll.list,a=0,o=null,l=!1,c=!1,u=!1,h="유튜브 음악",d=!1;const f=new Set,g=()=>f.forEach(_=>_({playing:x.playing,title:x.title,source:v()?"youtube":"built-in"})),v=()=>l&&!c;i.onChange(()=>{v()||g()});let m=!1;function p(){if(m)return;if(m=!0,!t||e.get("yt")==="off"){c=!0;return}const _=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{_==null||_();const b={autoplay:0,controls:1,playsinline:1,rel:0,modestbranding:1,loop:1};r?Object.assign(b,{listType:"playlist",list:r}):b.playlist=n.join(","),o=new window.YT.Player(t.querySelector(".yt-frame"),{width:200,height:200,...r?{}:{videoId:s},playerVars:b,events:{onReady:()=>{l=!0,setTimeout(A,1500);try{o.setVolume(70)}catch{}if(g(),d){t.hidden=!1;try{o.playVideo()}catch{}}},onStateChange:R=>{var M;const S=window.YT.PlayerState;u=R.data===S.PLAYING||R.data===S.BUFFERING,R.data===S.PLAYING&&(a=0,i.playing&&i.stop(),d||o.pauseVideo());try{const C=(M=o.getVideoData())==null?void 0:M.title;C&&(h=C)}catch{}R.data===S.ENDED&&n.length===1&&!r&&(o.seekTo(0),o.playVideo()),g()},onError:R=>{if(r&&(R.data===2||R.data===100&&a===0||a>=2)){y("error "+R.data);return}if(a++,a<n.length&&(r||n.length>1)){try{o.nextVideo()}catch{}return}c=!0,t.hidden=!0,d&&i.start(),g()}}})};function y(b){if(r){console.info("[yt] 플레이리스트 사용 불가 → 영상 목록:",b),r="",a=0;try{d?o.loadPlaylist(n):o.cuePlaylist(n),o.setLoop(!0)}catch{}}}function A(){if(!r)return;let b=0;try{b=(o.getPlaylist()||[]).length}catch{}b||y("empty")}const E=document.createElement("script");E.src="https://www.youtube.com/iframe_api",E.async=!0,E.onerror=()=>{c=!0,g()},document.head.appendChild(E),setTimeout(()=>{!l&&d&&!i.playing&&i.start(),g()},12e3)}const x={start(){if(d=!0,p(),v()){t.hidden=!1;try{o.playVideo()}catch{}g(),clearTimeout(x._chk),x._chk=setTimeout(()=>{d&&!u&&!i.playing&&(i.start(),g())},2500)}else i.start()},stop(){if(d=!1,clearTimeout(x._chk),v()){try{o.pauseVideo()}catch{}u=!1,g()}i.stop()},hide(){x.stop(),t.hidden=!0},next(){v()?r||n.length>1?o.nextVideo():o.seekTo(Math.min((o.getCurrentTime()||0)+30,(o.getDuration()||1e9)-1),!0):i.next()},prev(){v()?r||n.length>1?o.previousVideo():o.seekTo(Math.max(0,(o.getCurrentTime()||0)-30),!0):i.prev()},onChange(_){f.add(_)},get playing(){return v()&&u||i.playing},get title(){return v()&&u?h:i.playing?i.title:h},get source(){return v()&&!i.playing?"youtube":"built-in"},get single(){return!r&&n.length===1},setList(_){const y=_==="xmas"?e.get("ytxmas")||LM.list:e.get("ytlist")||ll.list;if(_===x.listKind&&r===y)return!0;if(x.listKind=_,r=y,a=0,v()&&r){const A=(()=>{try{return(o.getPlaylist()||[]).join(",")}catch{return""}})(),E=()=>{try{const S={list:r,listType:"playlist",index:0};d?o.loadPlaylist(S):o.cuePlaylist(S),o.setLoop(!0)}catch{}};E();const b=r;clearTimeout(x._sw);const R=S=>{x._sw=setTimeout(()=>{if(r!==b)return;let M="";try{M=(o.getPlaylist()||[]).join(",")}catch{}(!M||M===A)&&(E(),S<3&&R(S+1))},900)};R(0)}return!0},listKind:"book"};return setTimeout(()=>(window.requestIdleCallback||(_=>setTimeout(_,1)))(p,{timeout:4e3}),2e4),x}function NM(i){let t=null,e=null;const n=()=>i.ctx&&i.ready,s=()=>{if(!t){const c=i.ctx;t=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const u=t.getChannelData(0);let h=0;for(let d=0;d<u.length;d++)h=.6*h+.4*(Math.random()*2-1),u[d]=h}return t};function r(c,u,{type:h="bandpass",f0:d=3e3,f1:f=d,q:g=.8,gain:v=.2,attack:m=.01}={}){const p=i.ctx,x=p.createBufferSource();x.buffer=s(),x.loop=!0;const _=p.createBiquadFilter();_.type=h,_.Q.value=g,_.frequency.setValueAtTime(d,c),_.frequency.exponentialRampToValueAtTime(f,c+u);const y=p.createGain();y.gain.setValueAtTime(1e-4,c),y.gain.exponentialRampToValueAtTime(v,c+m),y.gain.exponentialRampToValueAtTime(1e-4,c+u),x.connect(_),_.connect(y),y.connect(i.sfxBus),x.start(c,Math.random()),x.stop(c+u+.05)}function a(c,u,h,d=.08,f="sine"){const g=i.ctx,v=g.createOscillator(),m=g.createGain();v.type=f,v.frequency.value=u,m.gain.setValueAtTime(d,c),m.gain.exponentialRampToValueAtTime(1e-4,c+h),v.connect(m),m.connect(i.sfxBus),v.start(c),v.stop(c+h+.02)}function o(c,u,h=.06,d=7){const f=i.ctx,g=f.createOscillator(),v=f.createOscillator(),m=f.createGain(),p=f.createBiquadFilter(),x=f.createOscillator(),_=f.createGain();g.type="triangle",v.type="sine",p.type="lowpass",p.frequency.value=2200,p.Q.value=.8,x.frequency.value=d,_.gain.value=12,x.connect(_),_.connect(g.frequency),_.connect(v.frequency),g.frequency.setValueAtTime(u[0][1],c),v.frequency.setValueAtTime(u[0][1]*2,c);for(const[E,b]of u.slice(1))g.frequency.exponentialRampToValueAtTime(b,c+E),v.frequency.exponentialRampToValueAtTime(b*2,c+E);const y=c+u[u.length-1][0];m.gain.setValueAtTime(1e-4,c),m.gain.exponentialRampToValueAtTime(h,c+.04),m.gain.setTargetAtTime(h*.7,c+.08,.1),m.gain.exponentialRampToValueAtTime(1e-4,y+.05);const A=f.createGain();A.gain.value=.18,g.connect(p),v.connect(A),A.connect(p),p.connect(m),m.connect(i.sfxBus);for(const E of[g,v,x])E.start(c),E.stop(y+.1)}const l=()=>i.ctx.currentTime+.01;return{sand(c=5){if(!n())return;let u=i.ctx.currentTime+.02;for(let h=0;h<c;h++){const d=.16+Math.random()*.18;r(u,d,{f0:2600+Math.random()*900,f1:1900+Math.random()*700,q:.7,gain:.34,attack:.03}),u+=d*.85+.05}},scratchStart(){if(!n()||e)return;const c=i.ctx,u=c.createBufferSource();u.buffer=s(),u.loop=!0;const h=c.createBiquadFilter();h.type="bandpass",h.frequency.value=2400,h.Q.value=.7;const d=c.createGain();d.gain.value=1e-4,u.connect(h),h.connect(d),d.connect(i.sfxBus),u.start(),e={s:u,f:h,g:d}},scratchMove(c){if(!e)return;const u=i.ctx,h=Math.min(1,c);e.g.gain.setTargetAtTime(.06+.4*h,u.currentTime,.03),e.f.frequency.setTargetAtTime(1900+1500*h,u.currentTime,.05),clearTimeout(e.t),e.t=setTimeout(()=>e&&e.g.gain.setTargetAtTime(1e-4,i.ctx.currentTime,.05),70)},scratchStop(){if(!e)return;const{s:c,g:u}=e;clearTimeout(e.t),e=null,u.gain.setTargetAtTime(1e-4,i.ctx.currentTime,.03),c.stop(i.ctx.currentTime+.2)},sip(){if(!n())return;const c=l();r(c,.42,{f0:700,f1:2300,q:2.2,gain:.28,attack:.08}),r(c+.5,.16,{f0:500,f1:320,q:1.5,gain:.12})},ahh(){if(!n())return;const c=l();r(c,.75,{type:"lowpass",f0:1300,f1:380,q:.6,gain:.16,attack:.14}),o(c+.02,[[0,420],[.35,360]],.025,5)},clink(){if(!n())return;const c=l();a(c,1750,.09,.05),a(c+.01,2630,.06,.03),r(c,.05,{type:"lowpass",f0:900,q:.6,gain:.12})},breeze(){if(!n())return;const c=l();r(c,2.6,{f0:320,f1:900,q:.5,gain:.13,attack:1}),r(c+.6,2.2,{type:"lowpass",f0:600,f1:1400,q:.4,gain:.08,attack:.9}),setTimeout(()=>{var u;return(u=i.gull)==null?void 0:u.call(i)},1500)},stretch(){if(!n())return;const c=l();r(c,.95,{f0:500,f1:1500,q:.7,gain:.12,attack:.5}),this.cloth(),o(c+.55,[[0,520],[.35,760],[.9,700],[1.3,620]],.05,9)},plop(){if(!n())return;const c=l(),u=i.ctx,h=u.createOscillator(),d=u.createGain();h.frequency.setValueAtTime(190,c),h.frequency.exponentialRampToValueAtTime(85,c+.16),d.gain.setValueAtTime(.22,c),d.gain.exponentialRampToValueAtTime(1e-4,c+.2),h.connect(d),d.connect(i.sfxBus),h.start(c),h.stop(c+.25),r(c+.02,.5,{type:"lowpass",f0:1200,f1:400,q:.5,gain:.18,attack:.04})},snore(){if(!n())return;const c=l();for(const u of[0,1.55]){r(c+u,1.1,{type:"lowpass",f0:380,f1:180,q:1.2,gain:.2,attack:.45});const h=i.ctx,d=h.createOscillator(),f=h.createGain(),g=h.createBiquadFilter();d.type="sawtooth",d.frequency.value=62+u*6,g.type="lowpass",g.frequency.value=260,f.gain.setValueAtTime(1e-4,c+u),f.gain.exponentialRampToValueAtTime(.04,c+u+.5),f.gain.exponentialRampToValueAtTime(1e-4,c+u+1.1),d.connect(g),g.connect(f),f.connect(i.sfxBus),d.start(c+u),d.stop(c+u+1.2)}},wake(){if(!n())return;const c=l();o(c,[[0,700],[.08,1150],[.16,980]],.07,0),this.plop()},hic(){if(!n())return;const c=l();o(c,[[0,520],[.05,980],[.1,760]],.06,0),r(c,.05,{type:"lowpass",f0:900,f1:400,q:1,gain:.12,attack:.004})},melt(){if(!n())return;const c=l();r(c,1.6,{type:"lowpass",f0:520,f1:200,q:.8,gain:.16,attack:.3}),o(c+.1,[[0,520],[.6,420],[1.2,330]],.035,4)},pat(){if(!n())return;const c=l();r(c,.08,{type:"lowpass",f0:1800,f1:600,q:.7,gain:.42,attack:.004}),a(c,230,.07,.08)},yip(){if(!n())return;const c=l();o(c,[[0,900],[.05,1350],[.11,1e3]],.05,0),o(c+.17,[[0,950],[.05,1400],[.1,1050]],.04,0)},fireOn(){if(!n()||this._fire)return;const c=i.ctx,u=c.createBufferSource();u.buffer=s(),u.loop=!0;const h=c.createBiquadFilter();h.type="lowpass",h.frequency.value=520;const d=c.createGain();d.gain.value=1e-4,d.gain.setTargetAtTime(.09,c.currentTime,1.2),u.connect(h),h.connect(d),d.connect(i.sfxBus),u.start();const f=()=>{if(!this._fire)return;const g=l(),v=1+(Math.random()*3|0);for(let m=0;m<v;m++)r(g+m*(.02+Math.random()*.05),.02+Math.random()*.04,{type:"highpass",f0:1800+Math.random()*2500,q:.7,gain:.05+Math.random()*.12,attack:.002});this._fire.timer=setTimeout(f,120+Math.random()*700)};this._fire={s:u,g:d,timer:0},f()},fireOff(){const c=this._fire;if(!c)return;this._fire=null,clearTimeout(c.timer);const u=i.ctx.currentTime;c.g.gain.setTargetAtTime(1e-4,u,.5),setTimeout(()=>{try{c.s.stop()}catch{}},2500)},sizzle(){if(!n())return;const c=l();r(c,1.6,{type:"highpass",f0:3500,f1:2600,q:.5,gain:.05,attack:.3})},nyam(){if(!n())return;const c=l();for(let u=0;u<3;u++)r(c+u*.26,.12,{type:"bandpass",f0:700,f1:420,q:1.2,gain:.12,attack:.02});o(c+.9,[[0,620],[.15,820],[.35,720]],.045)},twinkle(){if(!n())return;const c=l();[1568,2093,2637,3136].forEach((u,h)=>a(c+h*.07,u,.5,.035))},coo(){if(!n())return;const c=l();o(c,[[0,640],[.12,880],[.32,760]],.055),o(c+.38,[[0,700],[.14,920]],.045)},flap(){if(!n())return;const c=l();for(let u=0;u<3;u++)r(c+u*.26,.2,{f0:700,f1:1500,q:.8,gain:.07,attack:.05})},scratch(){this.sand(9)},tick(){if(!n())return;const c=l();a(c,1250,.035,.05,"triangle"),r(c,.03,{f0:2500,q:1.2,gain:.05})},shell(){if(!n())return;const c=l();r(c,.06,{f0:3800,q:2.5,gain:.16}),a(c+.01,2900,.12,.035),a(c+.09,3700,.1,.025),r(c+.1,.05,{f0:3200,q:2.5,gain:.1}),[1760,2350,2960].forEach((u,h)=>a(c+.2+h*.06,u,.35,.018))},shellClose(){if(!n())return;const c=l();r(c,.05,{f0:2600,q:2,gain:.16}),a(c,1900,.09,.035)},done(){if(!n())return;const c=l();[1047,1319,1568,2093].forEach((u,h)=>{a(c+h*.16,u,1.4,.045),a(c+h*.16,u*2.01,.6,.012)})},cloth(){if(!n())return;const c=i.ctx.currentTime;r(c,.28,{type:"lowpass",f0:1800,f1:700,q:.5,gain:.3,attack:.06}),r(c+.2,.22,{type:"lowpass",f0:1400,f1:600,q:.5,gain:.2,attack:.05})},click(){if(!n())return;const c=i.ctx.currentTime;a(c,1300,.04,.07),a(c+.09,900,.05,.07)},chime(){if(!n())return;const c=i.ctx.currentTime;[1320,1760,2640].forEach((u,h)=>a(c+h*.07,u,.5,.035))},whoosh(){n()&&r(i.ctx.currentTime,.7,{f0:400,f1:1500,q:.6,gain:.14,attack:.3})}}}const of="padoseojae.journal.v1",ul={sand:"padoseojae.sand.v1",notes:"padoseojae.shellnotes.v2",wishes:"padoseojae.wishes"},Jr=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);function UM({onFull:i}={}){var a,o,l;let t=[],e=!0;try{t=JSON.parse(localStorage.getItem(of)||"null")}catch{t=null}if(!Array.isArray(t)){t=[];try{const c=JSON.parse(localStorage.getItem(ul.sand)||"null");c&&(c.text||(a=c.strokes)!=null&&a.length)&&t.push({id:Jr(),kind:"sand",at:c.at||Date.now(),...s(c)})}catch{}try{const c=JSON.parse(localStorage.getItem(ul.notes)||"{}")||{};for(const[u,h]of Object.entries(c))h&&(h.title||h.text)&&t.push({id:Jr(),kind:"shell",at:h.at||Date.now(),shell:+u,ref:h.ref||h.at,title:h.title||"",text:h.text||""})}catch{}try{const c=JSON.parse(localStorage.getItem(ul.wishes)||"[]")||[];for(const u of c)u!=null&&u.t&&t.push({id:Jr(),kind:"wish",at:u.at||Date.now(),text:u.t})}catch{}t.sort((c,u)=>c.at-u.at),n()}try{(l=(o=navigator.storage)==null?void 0:o.persist)==null||l.call(o)}catch{}function n(){try{localStorage.setItem(of,JSON.stringify(t)),e=!0}catch{e=!1,i==null||i()}return e}function s(c){return c.text?{text:c.text,font:c.font}:{strokes:c.strokes}}function r(c){const u={id:Jr(),at:Date.now(),...c};return t.push(u),n(),u}return{get all(){return t.slice()},get saved(){return e},addSand:c=>r({kind:"sand",...s(c)}),addWish:c=>r({kind:"wish",text:c}),addQuote(c){const u=t.find(h=>h.kind==="quote"&&h.text===c.text);return u?(c.marks&&(u.marks=c.marks,n()),null):r({kind:"quote",title:c.book,text:c.text,src:c.src,marks:c.marks||[]})},setQuoteMarks(c,u){const h=t.find(d=>d.id===c);h&&(h.marks=u,h.edited=Date.now(),n())},putShell(c,u){const h=t.find(d=>d.kind==="shell"&&d.ref===u.ref&&u.ref);return h?(h.title=u.title,h.text=u.text,h.edited=Date.now(),n(),h):r({kind:"shell",shell:c,ref:u.ref,title:u.title,text:u.text})},remove(c){t=t.filter(u=>u.id!==c),n()},exportFile(c={}){const u=new Blob([JSON.stringify({app:"padoseojae",v:1,exported:new Date().toISOString(),entries:t,...c},null,1)],{type:"application/json"}),h=document.createElement("a");h.href=URL.createObjectURL(u),h.download=`파도서재-남긴글-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(h.href),4e3)},async importFile(c,u){const h=JSON.parse(await c.text()),d=Array.isArray(h)?h:h==null?void 0:h.entries;if(!Array.isArray(d))throw new Error("파도서재 파일이 아니에요");const f=new Set(t.map(v=>v.id));let g=0;for(const v of d)!v||!["sand","shell","wish","quote"].includes(v.kind)||f.has(v.id)||(t.push({...v,id:v.id||Jr(),at:+v.at||Date.now()}),f.add(v.id),g++);return t.sort((v,m)=>v.at-m.at),n(),u==null||u(h),g}}}const hl=[{kind:"poem",author:"윤동주",book:"하늘과 바람과 별과 시",year:1948,where:"「서시」",text:`죽는 날까지 하늘을 우러러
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
Is rounded with a sleep.`},{kind:"line",author:"한용운",book:"님의 침묵",year:1926,where:"「님의 침묵」 첫 줄",text:"님은 갔습니다. 아아, 사랑하는 나의 님은 갔습니다."}],FM={poem:"시 한 편",line:"필사하기 좋은 문장",para:"다섯 줄 문단"},cf=i=>`${i.author}, 『${i.book}』(${i.year}) ${i.where}`,dl="padoseojae.noteIdx",lf="padoseojae.noteMarks.v1",co=i=>`${i.author}|${i.book}|${i.where}`,uf=i=>{const t=[...i].sort((n,s)=>n-s),e=[];for(const n of t){const s=e[e.length-1];s&&s[1]===n?s[1]++:e.push([n,n+1])}return e},bp=i=>{const t=new Set;for(const[e,n]of i||[])for(let s=e;s<n;s++)t.add(s);return t};function wp(i,t,e,n=!1){i.textContent="";const s=bp(e);if(n){[...t].forEach((o,l)=>{const c=document.createElement("span");c.textContent=o,c.dataset.i=l,s.has(l)&&(c.className="hl"),i.appendChild(c)});return}let r=0;const a=[...t];for(;r<a.length;){const o=s.has(r);let l=r;for(;l<a.length&&s.has(l)===o;)l++;const c=a.slice(r,l).join("");if(o){const u=document.createElement("mark");u.textContent=c,i.appendChild(u)}else i.appendChild(document.createTextNode(c));r=l}}function OM({S:i,journal:t,audio:e,sfx:n,tip:s,soundOn:r}){const a=A=>document.getElementById(A);let o=[],l=0,c=null,u={};try{const A=JSON.parse(localStorage.getItem(dl)||"null");A&&Array.isArray(A.order)&&A.order.length===hl.length&&(o=A.order,l=A.at|0)}catch{}try{u=JSON.parse(localStorage.getItem(lf)||"{}")||{}}catch{u={}}if(!o.length){o=hl.map((A,E)=>E);for(let A=o.length-1;A>0;A--){const E=Math.floor(Math.random()*(A+1));[o[A],o[E]]=[o[E],o[A]]}}const h=()=>{try{localStorage.setItem(lf,JSON.stringify(u))}catch{}},d=a("note-text");let f=new Set;function g(){d.querySelectorAll("span").forEach(A=>A.classList.toggle("hl",f.has(+A.dataset.i)))}function v(){var b;const A=uf(f);A.length?u[co(c)]=A:delete u[co(c)],h();const E=t.all.find(R=>R.kind==="quote"&&R.text===c.text);E&&((b=t.setQuoteMarks)==null||b.call(t,E.id,A))}function m(A){c=hl[o[l%o.length]],l=(l+1)%o.length;try{localStorage.setItem(dl,JSON.stringify({order:o,at:l}))}catch{}const E=()=>{f=bp(u[co(c)]),a("note-kind").textContent=FM[c.kind],wp(d,c.text,u[co(c)],!0),a("note-src").textContent="— "+cf(c),a("note-orig-box").hidden=!c.orig,a("note-orig-box").open=!1,a("note-orig").textContent=c.orig||"",a("note-hint").textContent=(c.orig?"실제 책에 있는 구절이에요. 원문을 우리말로 옮겼어요. ":"실제 책에 있는 구절이에요. ")+"마음에 닿는 곳을 옆으로 쓸면 형광펜이 칠해져요",a("note-copy").disabled=!1,a("note-copy").textContent="📒 옮겨 적기"};if(!A)return E();const b=document.querySelector(".note-page");b.classList.remove("flip"),b.offsetWidth,b.classList.add("flip"),setTimeout(E,220)}const p=(A,E)=>{const b=document.elementFromPoint(A,E);return b&&b.parentElement===d&&b.dataset.i!=null?+b.dataset.i:-1},x=A=>/\s/.test([...c.text][A]||" ");let _=null;d.addEventListener("pointerdown",A=>{var b;const E=p(A.clientX,A.clientY);E<0||(_={a:E,b:E,erase:f.has(E),base:new Set(f),moved:!1,x:A.clientX,id:A.pointerId},(b=d.setPointerCapture)==null||b.call(d,A.pointerId))}),d.addEventListener("pointermove",A=>{if(!_||A.pointerId!==_.id)return;Math.abs(A.clientX-_.x)>6&&(_.moved=!0);const E=p(A.clientX,A.clientY);if(E<0||!_.moved)return;_.b=E,f=new Set(_.base);const[b,R]=_.a<E?[_.a,E]:[E,_.a];for(let S=b;S<=R;S++)_.erase?f.delete(S):(!x(S)||S>b&&S<R)&&f.add(S);g()});const y=A=>{var E;if(!(!_||A.pointerId!==_.id)){if(!_.moved){const b=[...c.text];let R=_.a,S=_.a;if(!x(R)){for(;R>0&&!/\s/.test(b[R-1]);)R--;for(;S<b.length-1&&!/\s/.test(b[S+1]);)S++;for(let M=R;M<=S;M++)_.erase?f.delete(M):f.add(M)}g()}r()&&!_.erase&&((E=n.tick)==null||E.call(n)),_=null,v()}};d.addEventListener("pointerup",y),d.addEventListener("pointercancel",A=>{_&&A.pointerId===_.id&&(f=_.base,g(),_=null)}),i.pick.onNotebook=()=>{r()&&e.page(),m(!1),a("dlg-note").hidden=!1},a("note-next").addEventListener("click",()=>{r()&&e.page(),m(!0)}),a("note-copy").addEventListener("click",()=>{var b;if(!c)return;const A=uf(f),E=t.addQuote({book:c.book,text:c.text,src:cf(c),marks:A});(b=n.tick)==null||b.call(n),a("note-copy").disabled=!0,a("note-copy").textContent="옮겨 적었어요 ✓",s(E?"📒 남긴 글에 옮겨 적었어요"+(A.length?" (형광펜도 같이)":""):"이미 옮겨 적은 구절이에요",3e3)}),a("note-close").addEventListener("click",()=>{a("dlg-note").hidden=!0}),setTimeout(()=>{let A=!0;try{A=!!localStorage.getItem(dl)}catch{}i.view==="seat"&&!A&&s("모래 위에 누군가 두고 간 노트가 있어요. 눌러 보세요 📓",5e3)},24e3)}const BM=4/3,hf=10;function kM(i,t,{onFirstWide:e}={}){const n=i.renderer,s=n.getPixelRatio();let r=1;const a=()=>{const M=Math.max(.5,s*r);return Math.abs(n.getPixelRatio()-M)>.01?(n.setPixelRatio(M),!0):!1};let o=0,l=0;const c=performance.now();setInterval(()=>{if(document.visibilityState!=="visible"||performance.now()-c<1e4)return;const M=i.stats(),C=M.fpsCap||30,U=M.fps;U&&U<C*.75?(l=0,++o>=3&&r>.6&&(r=Math.max(.6,r*.85),o=0,a()&&dispatchEvent(new Event("resize")))):U>=C*.95?(o=0,++l>=15&&r<1&&(r=Math.min(1,r/.9),l=0,a()&&dispatchEvent(new Event("resize")))):(o=0,l=0)},2e3);let u=0,h=0,d=!1,f=0,g=0,v=null,m=0,p=0,x=!1;const _=M=>Math.max(-g,Math.min(g,M)),y=()=>{d&&i.setOffsetX(g-f)},A=()=>d&&i.view!=="bird";function E(){const M=t.parentElement,C=M.clientWidth||innerWidth,U=M.clientHeight||innerHeight;C!==u?(u=C,h=U):h=Math.max(h,U);const N=C/h<1,X=N?Math.round(h*BM):0;d=N,g=N?Math.max(0,(X-C)/2):0,f=_(f),i.setVirtual(X),i.view==="bird"&&f?b():y(),N&&!x&&(x=!0,e==null||e())}function b(){cancelAnimationFrame(p);const M=f,C=performance.now(),U=()=>{const N=Math.min(1,(performance.now()-C)/500),X=N*N*(3-2*N);f=M*(1-X),y(),N<1&&(p=requestAnimationFrame(U))};p=requestAnimationFrame(U)}const R=()=>{m*=.92,f=_(f+m),y(),Math.abs(m)>.3&&Math.abs(f)<g&&(p=requestAnimationFrame(R))};t.addEventListener("pointerdown",M=>{A()&&(cancelAnimationFrame(p),v={id:M.pointerId,x:M.clientX,p:f,lx:M.clientX,t:performance.now(),on:!1},m=0)}),addEventListener("pointermove",M=>{if(!v||M.pointerId!==v.id)return;const C=M.clientX-v.x;if(!v.on){if(Math.abs(C)<hf)return;v.on=!0,v.x+=Math.sign(C)*hf}const U=performance.now(),N=Math.max(1,U-v.t);m=m*.6+(M.clientX-v.lx)/N*16*.4,v.lx=M.clientX,v.t=U,f=_(v.p+(M.clientX-v.x)),y()});const S=M=>{if(!v||M.pointerId!==v.id)return;const C=performance.now()-v.t,U=v.on;v=null,U&&C<80&&Math.abs(m)>1&&(p=requestAnimationFrame(R))};return addEventListener("pointerup",S),addEventListener("pointercancel",S),addEventListener("resize",E),addEventListener("orientationchange",()=>setTimeout(E,200)),E(),{get adapt(){return r},size:E,get pan(){return f},set pan(M){f=_(M),y()},get max(){return g},get active(){return d}}}const lo={url:"https://isflaifkfqyvsdynmzow.supabase.co",anonKey:"sb_publishable__S34HdsTyRarqEhKiF5OWw_Y42ttV4T"},ys="padoseojae.nick",uo="padoseojae.shareOn",df="padoseojae.reported",zn={get:(i,t="")=>{var e;try{return(e=localStorage.getItem(i))!=null?e:t}catch{return t}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}};function zM({S:i,tip:t,sfx:e}){const n=p=>document.getElementById(p),r=lo.url.replace(/\/$/,"")+"/rest/v1",a={apikey:lo.anonKey,"Content-Type":"application/json",...lo.anonKey.startsWith("eyJ")?{Authorization:`Bearer ${lo.anonKey}`}:{}};let o=new Set;try{o=new Set(JSON.parse(zn.get(df,"[]")))}catch{}let l=[];async function c(p=40,x=""){const _=await fetch(`${r}/notes?select=id,created_at,kind,nickname,title,body${x?"&kind=eq."+x:""}&order=created_at.desc&limit=${p}`,{headers:a});if(!_.ok)throw new Error("불러오기 실패 "+_.status);return(await _.json()).filter(y=>!o.has(y.id))}async function u(p){const x=await fetch(`${r}/notes`,{method:"POST",headers:{...a,Prefer:"return=minimal"},body:JSON.stringify(p)});if(!x.ok)throw new Error(await x.text().catch(()=>"")||"올리기 실패 "+x.status)}async function h(p){o.add(p),zn.set(df,JSON.stringify([...o])),await fetch(`${r}/rpc/report_note`,{method:"POST",headers:a,body:JSON.stringify({note_id:p})}).catch(()=>{})}async function d(){var y;try{l=await c(120)}catch{return}const p=zn.get(ys).trim(),x=new Map;for(const A of l){const E=(A.nickname||"").trim();if(!E||E===p)continue;if(!x.has(E)){if(x.size>=5)continue;x.set(E,{nick:E,shell:null,sand:null})}const b=x.get(E);if(A.kind==="shell"&&!b.shell&&(b.shell={id:A.id,title:A.title,text:A.body}),A.kind==="sand"&&!b.sand){const R=nf(A.body);R&&(b.sand=R,b.sandId=A.id)}}const _=[...x.values()];await Promise.all(_.filter(A=>{var E;return(E=A.sand)==null?void 0:E.text}).map(A=>Mr(on.find(E=>E.id===A.sand.font)||on[0],A.sand.text))),(y=i.setPeople)==null||y.call(i,_)}n("share-row").hidden=!1,n("share-on").checked=zn.get(uo)==="1",n("share-nick").value=zn.get(ys);const f=()=>{n("share-nick").hidden=!n("share-on").checked};n("share-on").addEventListener("change",()=>{zn.set(uo,n("share-on").checked?"1":"0"),f(),n("share-on").checked&&!n("share-nick").value&&n("share-nick").focus()}),f(),n("share-nick").addEventListener("change",()=>zn.set(ys,n("share-nick").value.trim())),n("share-row-sand").hidden=!1;const g=()=>{n("share-on-sand").checked=zn.get(uo)==="1",n("share-nick-sand").value=zn.get(ys),n("share-nick-sand").hidden=!n("share-on-sand").checked};n("share-on-sand").addEventListener("change",()=>{zn.set(uo,n("share-on-sand").checked?"1":"0"),n("share-on").checked=n("share-on-sand").checked,f(),n("share-nick-sand").hidden=!n("share-on-sand").checked,n("share-on-sand").checked&&!n("share-nick-sand").value&&n("share-nick-sand").focus()}),n("share-nick-sand").addEventListener("change",()=>{zn.set(ys,n("share-nick-sand").value.trim()),n("share-nick").value=n("share-nick-sand").value.trim()}),g();let v=null;n("shell-report").addEventListener("click",async()=>{v!=null&&v.id&&(await h(v.id),n("dlg-shell").hidden=!0,t("신고했어요. 이 기기에서는 이제 보이지 않아요",4e3),d())}),n("jr-shared").hidden=!1;async function m(){const p=n("sh-list");p.textContent="",n("sh-count").textContent="불러오는 중…";let x=[];try{x=await c(60)}catch{n("sh-count").textContent="지금은 불러올 수 없어요. 잠시 후 다시 열어 주세요";return}n("sh-count").textContent=x.length?`최근 쪽지 ${x.length}개`:"아직 모두에게 보이는 쪽지가 없어요. 첫 쪽지를 남겨 보세요";for(const _ of x){const y=document.createElement("li"),A=document.createElement("div");A.className="jr-head";const E=new Date(_.created_at);if(A.textContent=`${_.nickname} · ${E.getMonth()+1}.${E.getDate()}`,y.appendChild(A),_.kind==="sand"){const S=nf(_.body);if(!S)continue;A.textContent+=" · ✍️ 모래글씨";const M=document.createElement("canvas");M.width=360,M.height=120,M.className="jr-sand",y.appendChild(M);const C=()=>Jo(M.getContext("2d"),360,120,S.strokes?jo(S.strokes,"#000",360,120):fa(S.text,on.find(U=>U.id===S.font)||on[0],"#000",360,120));S.text?Mr(on.find(U=>U.id===S.font)||on[0],S.text).then(C):C()}else{if(_.title){const M=document.createElement("b");M.textContent=`『${_.title}』`,y.appendChild(M)}const S=document.createElement("p");S.textContent=_.body,y.appendChild(S)}const b=document.createElement("div");b.className="jr-btns";const R=document.createElement("button");R.type="button",R.textContent="신고",R.className="jr-del",R.onclick=async()=>{await h(_.id),y.remove(),t("신고했어요. 이 기기에서는 이제 보이지 않아요",3e3)},b.appendChild(R),y.appendChild(b),p.appendChild(y)}}return n("jr-shared").addEventListener("click",()=>{n("dlg-journal").hidden=!0,n("dlg-shared").hidden=!1,m()}),n("sh-close").addEventListener("click",()=>{n("dlg-shared").hidden=!0}),n("sh-refresh").addEventListener("click",()=>{var p;(p=e.tick)==null||p.call(e),m()}),d(),setInterval(()=>{document.visibilityState==="visible"&&d()},12e4),{on:!0,opened(p,x){v=x?null:p,x&&(document.querySelector("#dlg-shell .hint").textContent="'모두에게도 보이기'를 켜지 않으면 이 기기에만 저장돼요"),n("share-row").hidden=!x,n("shell-report").hidden=x||!(p!=null&&p.id)},sandOpened(){g()},async sandSaved(p){if(!n("share-on-sand").checked)return;const x=n("share-nick-sand").value.trim().slice(0,12);if(!x){t("모두에게 보이려면 별명을 적어 주세요. 글씨는 이 기기에 남겼어요",5e3);return}zn.set(ys,x),n("share-nick").value=x;const _=bM(p);if(!_){t("글씨가 너무 길어서 모두에게는 올리지 못했어요",5e3);return}try{await u({kind:"sand",nickname:x,title:"",body:_}),setTimeout(()=>t("모두의 쪽지에도 모래글씨를 남겼어요 🌊",3500),4200),d()}catch{t("모두에게 올리지 못했어요. 글씨는 이 기기에 남겼어요",5e3)}},async saved({title:p,text:x}){if(!n("share-on").checked)return;const _=n("share-nick").value.trim().slice(0,12);if(!_){t("모두에게 보이려면 별명을 적어 주세요. 쪽지는 이 기기에 저장했어요",5e3);return}zn.set(ys,_);try{await u({kind:"shell",nickname:_,title:p.slice(0,40),body:(x||p).slice(0,200)}),t("모두의 쪽지에도 남겼어요 🌊",3500),d()}catch{t("모두에게 올리지 못했어요. 쪽지는 이 기기에 저장했어요",5e3)}}}}const Ep=1.75;document.documentElement.style.setProperty("--max-aspect",Ep);const q=i=>document.getElementById(i),Ps=new URLSearchParams(location.search);Ps.get("fill")==="1"&&document.body.classList.add("fill");const gn=PM(),At=CM(q("c"),gn),cn=DM(IM(gn),document.getElementById("yt-box")),me=NM(gn),ge=(i,t=3500)=>{q("tip").textContent=i,q("tip").hidden=!1,clearTimeout(ge.t),ge.t=setTimeout(()=>{q("tip").hidden=!0},t)},xi=UM({onFull:()=>setTimeout(()=>ge("저장 공간이 가득 찼어요. 📒 남긴 글에서 파일로 내보내 주세요",6e3),300)});let Oi=!1;async function li(i){Oi=i,gn.setMuted(!i);const t=q("btn-sound");if(t.setAttribute("aria-pressed",String(i)),t.textContent=i?gn.ready?"소리 끄기":"소리 켜는 중…":"소리 켜기",!i)return;const e=await gn.unlock();Oi&&(t.textContent="소리 끄기"),!e&&Oi&&ge("소리가 안 들리면 폰 옆의 무음 스위치와 볼륨을 확인해 주세요",5e3)}q("btn-sound").addEventListener("click",()=>li(!Oi));addEventListener("pointerdown",i=>{!Oi&&!i.target.closest("#btn-sound")&&li(!0)},{once:!0});setTimeout(()=>gn.prefetch(),3e3);At.onView=(i,t)=>{var e;if(xo==null||xo.size(),document.body.classList.toggle("bird",i==="bird"),document.body.classList.toggle("focus",i==="focus"),q("btn-home").hidden=i==="seat",q("btn-view").hidden=i==="bird",me.whoosh(),i==="bird"&&ge("끌어서 해변을 둘러보세요. 자리를 누르면 가까이 볼 수 있어요",4500),i==="focus"){const n=t.mine?null:(e=At.seatPerson)==null?void 0:e.call(At,t.seat);ge(t.mine?"통통 뛰는 조개를 누르면 쪽지를 남기거나 읽을 수 있어요":n?`${n.nick} 님 자리예요${n.shell?" · 조개를 누르면 쪽지를 읽을 수 있어요":""}${n.sand?" · 앞에 모래글씨도 남겼어요":""}`:"이 자리의 조개를 누르면 쪽지를 읽을 수 있어요",5e3)}};q("btn-view").addEventListener("click",()=>At.setView("bird"));var xo=kM(At,q("c"),{onFirstWide:()=>setTimeout(()=>ge("손가락으로 좌우로 밀면 해변 양옆도 볼 수 있어요 👈👉",4500),2500)});window.__wp=xo;q("btn-home").addEventListener("click",()=>At.setView("seat"));const cu={motion:q("pane-motion"),dress:q("pane-dress")};function Tp(i){for(const[t,e]of Object.entries(cu)){const n=t===i&&e.hidden;e.hidden=!n,q("rail-"+t).setAttribute("aria-expanded",String(n))}me.tick()}q("rail-motion").addEventListener("click",()=>Tp("motion"));q("rail-dress").addEventListener("click",()=>Tp("dress"));const Vi=()=>{for(const i in cu)cu[i].hidden=!0,q("rail-"+i).setAttribute("aria-expanded","false")};q("c").addEventListener("pointerdown",Vi);document.querySelectorAll("[data-motion]").forEach(i=>i.addEventListener("click",()=>{if(li(!0),Vi(),i.dataset.motion==="tteok")return WM();At.act(i.dataset.motion)}));At.onCue=i=>{var t;i==="page"?gn.page():i==="gull"?gn.gull():(t=me[i])==null||t.call(me)};const Ap=["cap","blanket","headset","glasses","beard"];At.xmas&&(q("act-beard").hidden=!1,document.querySelectorAll('[data-item="beard"]').forEach(i=>{i.hidden=!1}));if(At.xmas||yp()){const i=q("act-edition");i.hidden=!1,i.querySelector("i").textContent=At.xmas?"🏖️":"🎄",i.querySelector("span").textContent=At.xmas?"기존 버전으로":"크리스마스 버전으로",i.addEventListener("click",()=>fM(!At.xmas))}function Cp(){for(const i of Ap)q("act-"+i).setAttribute("aria-pressed",String(At.worn[i])),document.querySelectorAll(`[data-item="${i}"]`).forEach(t=>t.setAttribute("aria-pressed",String(At.worn[i])))}async function Wu(i){const t=At.toggleItem(i);i==="headset"?(t?(cn.start(),gn.setBgScale(Xu()),li(!0)):(cn.hide(),gn.setBgScale(1)),q("np").hidden=!t):me.cloth(),i==="headset"&&me.click(),Cp()}for(const i of Ap)q("act-"+i).addEventListener("click",()=>Wu(i));document.querySelectorAll("[data-item]").forEach(i=>i.addEventListener("click",()=>Wu(i.dataset.item)));cn.onChange(i=>{q("np-title").textContent=i.title,q("np-src").textContent=i.source==="youtube"?"유튜브 · 헤드셋 음악":"독서 음악",q("np-prev").setAttribute("aria-label",cn.source==="youtube"&&cn.single?"30초 뒤로":"이전 곡"),q("np-next").setAttribute("aria-label",cn.source==="youtube"&&cn.single?"30초 앞으로":"다음 곡"),q("np-play").textContent=i.playing?"⏸":"▶",q("np-play").setAttribute("aria-label",i.playing?"일시정지":"다시 재생"),q("np").classList.toggle("paused",!i.playing)});q("np-play").addEventListener("click",()=>{cn.playing?(cn.stop(),gn.setBgScale(1)):(cn.start(),gn.setBgScale(Xu())),me.click()});const Rp="padoseojae.wavesWithMusic";let es=!0;try{es=localStorage.getItem(Rp)!=="0"}catch{}function Xu(){return es?.35:0}const Pp=()=>{q("np-wave").setAttribute("aria-pressed",String(es)),q("np-wave").title=es?"파도 소리 켜짐 (누르면 끔)":"파도 소리 꺼짐 (누르면 켬)"};Pp();q("np-wave").addEventListener("click",()=>{es=!es;try{localStorage.setItem(Rp,es?"1":"0")}catch{}Pp(),cn.playing&&gn.setBgScale(Xu()),me.click(),ge(es?"음악과 함께 파도 소리도 들려요":"음악만 들려요 (파도 소리 끔)")});const Ip=()=>{q("np-list-book").setAttribute("aria-pressed",String(cn.listKind!=="xmas")),q("np-list-xmas").setAttribute("aria-pressed",String(cn.listKind==="xmas"))};q("np-list-book").addEventListener("click",()=>{cn.setList("book"),Ip(),me.click(),ge("📚 책 bgm을 들려줄게요")});q("np-list-xmas").addEventListener("click",()=>{me.click(),cn.setList("xmas")?(Ip(),ge("🎄 크리스마스 노래만 들려줄게요")):ge("🎄 크리스마스 플레이리스트는 곧 준비돼요")});q("np-prev").addEventListener("click",()=>cn.prev());q("np-next").addEventListener("click",()=>cn.next());Cp();let Lp=0;const ff=q("mirror").getContext("2d");q("act-mirror").addEventListener("click",()=>{Vi(),me.chime(),q("dlg-mirror").hidden=!1,At.renderMirror(ff),Lp=setInterval(()=>At.renderMirror(ff),90)});q("mirror-close").addEventListener("click",()=>{q("dlg-mirror").hidden=!0,clearInterval(Lp)});const oi=q("pad"),VM=oi.getContext("2d");let rs=[],pi=null,Ko="hand";const GM=()=>{lu=0,Jo(VM,oi.width,oi.height,jo(pi?[...rs,pi]:rs,"#000",oi.width,oi.height))};let lu=0;const Pr=()=>{lu||(lu=requestAnimationFrame(GM))},Dp=i=>{const t=oi.getBoundingClientRect();return[Math.min(1,Math.max(0,(i.clientX-t.left)/t.width)),Math.min(1,Math.max(0,(i.clientY-t.top)/t.height))]};let uu=0,yo=1.1;oi.addEventListener("pointerdown",i=>{var e;oi.setPointerCapture(i.pointerId),i.preventDefault();try{(e=getSelection())==null||e.removeAllRanges()}catch{}const t=Dp(i);uu=performance.now(),yo=1.15,pi=[[t[0],t[1],1.15]],Pr(),me.scratchStart()});oi.addEventListener("pointermove",i=>{var e;if(!pi)return;let t=0;for(const n of((e=i.getCoalescedEvents)==null?void 0:e.call(i))||[i]){const s=Dp(n),r=pi[pi.length-1],a=Math.hypot((s[0]-r[0])*yM,s[1]-r[1]);if(a<.006)continue;const o=n.timeStamp||performance.now(),l=Math.max(4,o-uu);uu=o;const c=a/l*1e3;yo=yo*.7+Math.min(1.3,Math.max(.6,1.35-c*.16))*.3,pi.push([s[0],s[1],+yo.toFixed(2)]),t+=a}t&&(Pr(),me.scratchMove(t*14))});const Np=()=>{me.scratchStop(),pi&&(rs.push(pi),pi=null,Pr())};oi.addEventListener("pointerup",Np);oi.addEventListener("pointercancel",Np);const hu=()=>on.find(i=>i.id===q("sand-font").value)||on[0];async function Zo(){const i=hu(),t=q("sand-text").value;await Mr(i,t),Jo(q("sand-prev").getContext("2d"),720,240,fa(t,i,"#000",720,240))}function Up(){q("sand-font").innerHTML=on.map(i=>`<option value="${i.id}">${i.label}</option>`).join("")}Up();(window.__ASSETS?Promise.resolve(!1):xM()).then(i=>{i&&(Up(),q("sand-font").value="custom")});q("sand-text").addEventListener("input",()=>{Zo(),me.sand(1)});q("sand-font").addEventListener("change",Zo);function qu(i){Ko=i,q("tab-hand").setAttribute("aria-pressed",String(i==="hand")),q("tab-type").setAttribute("aria-pressed",String(i==="type")),q("pane-hand").hidden=i!=="hand",q("pane-type").hidden=i!=="type",q("sand-undo").hidden=i!=="hand",i==="type"?(Zo(),q("sand-text").focus()):Pr()}q("tab-hand").addEventListener("click",()=>qu("hand"));q("tab-type").addEventListener("click",()=>qu("type"));q("act-sand").addEventListener("click",()=>{Vi(),q("dlg-sand").hidden=!1,qu(Ko),gi==null||gi.sandOpened()});q("sand-undo").addEventListener("click",()=>{rs.pop(),Pr()});q("sand-clear").addEventListener("click",()=>{Ko==="hand"?(rs=[],Pr()):(q("sand-text").value="",Zo())});q("sand-cancel").addEventListener("click",()=>{q("dlg-sand").hidden=!0});const Yu="padoseojae.sand.v1";q("sand-ok").addEventListener("click",async()=>{let i;if(Ko==="hand"){if(!rs.length)return ge("모래판에 먼저 글씨를 써 주세요");i={strokes:rs.map(t=>t.map(([e,n,s=1])=>[+e.toFixed(4),+n.toFixed(4),s]))}}else{const t=q("sand-text").value.trim();if(!t)return ge("남길 말을 먼저 적어 주세요");await Mr(hu(),t),i={text:t,font:hu().id}}q("dlg-sand").hidden=!0,rs=[],q("sand-text").value="",At.view!=="seat"&&At.setView("seat"),li(!0),At.act("write"),At.writeSand(i,{delay:.75});try{localStorage.setItem(Yu,JSON.stringify(i))}catch{}xi.addSand(i),gi==null||gi.sandSaved(i),setTimeout(()=>ge("모래에 글씨를 새겼어요. 지금까지 쓴 글은 📒 남긴 글에 모두 모여 있어요",4500),2600)});var gf;try{const i=JSON.parse(localStorage.getItem(Yu)||"null");i&&((gf=i.strokes)!=null&&gf.length||i.text)&&Mr(on.find(t=>t.id===i.font)||on[0],i.text||"가").then(()=>At.writeSand(i,{instant:!0}))}catch{}const Fp="padoseojae.shellnotes.v2";let zi={},ra=-1;try{zi=JSON.parse(localStorage.getItem(Fp)||"{}")||{}}catch{zi={}}const $u=()=>{try{localStorage.setItem(Fp,JSON.stringify(zi))}catch{}At.pick.noted=new Set(Object.keys(zi).map(Number))};$u();function Op(i,t,e){q("shell-h").textContent=t?i?"내가 남긴 쪽지":"조개 속에 쪽지 남기기":"조개 속 쪽지",q("shell-title").value=(i==null?void 0:i.title)||"",q("shell-text").value=(i==null?void 0:i.text)||"",q("shell-who").hidden=t,q("shell-who").textContent=t?"":`${e} 님이 남긴 쪽지${(i==null?void 0:i.sample)===!1?"":" (예시)"}`,gi==null||gi.opened(i,t);for(const n of["shell-title","shell-text"])q(n).readOnly=!t;q("shell-del").hidden=!t||!i,q("shell-ok").hidden=!t,document.querySelector("#dlg-shell .hint").hidden=!t,q("dlg-shell").hidden=!1}At.onNightLevel=i=>gn.setNight(i);At.onNight=(i,t,e)=>{e||(i===1&&ge("해가 바다 뒤로 넘어가요. 곧 밤바다예요",4500),i===2&&(me.cloth(),ge("밤이 되어 랜턴을 켜고 털담요를 둘렀어요",4500)))};const Bp="padoseojae.kind",Mo=At.xmas?["seal","bear","bunny","snowman"]:["seal","bear","bunny"];function du(i,t){const e=At.setKind(i);try{localStorage.setItem(Bp,i)}catch{}q("act-kind").querySelector("span").textContent=e,t||(me.cloth(),At.act("hello"))}try{const i=localStorage.getItem(Bp)||"seal";du(Mo.includes(i)?i:"seal",!0)}catch{du("seal",!0)}q("act-kind").addEventListener("click",()=>{const i=Mo.indexOf(At.kind);du(Mo[(i+1)%Mo.length])});function HM(){const i=At.night>.5,t=q("act-daynight");t.setAttribute("aria-pressed",String(i)),t.querySelector("i").textContent=i?"☀️":"🌙",t.querySelector("span").textContent=i?"낮으로":"밤으로",q("act-fire").hidden=!(At.night>.3),At.night<=.3&&At.fireOn&&Do(!1)}q("act-daynight").addEventListener("click",()=>{li(!0),Vi();const i=At.night<.5;At.setNightTarget(i?1:0),me.twinkle(),ge(i?"해가 바다 뒤로 넘어가요…":"다시 해가 떠요",3500)});setInterval(HM,400);function Do(i){const t=At.setFire(i);return q("act-fire").setAttribute("aria-pressed",String(t)),t?me.fireOn():me.fireOff(),t}q("act-fire").addEventListener("click",async()=>{await li(!0),Vi();const i=!At.fireOn;if(i&&!Do(!0))return ge("모닥불은 밤에만 켤 수 있어요");i?ge("모닥불을 켰어요. 동작 메뉴에서 가래떡을 구워 보세요",4e3):Do(!1)});async function WM(){if(At.night<.3)return ge("밤이 되면 모닥불에 가래떡을 구울 수 있어요 (🌙 단추)",4e3);await li(!0),At.fireOn?At.act("tteok"):(Do(!0),setTimeout(()=>At.act("tteok"),900))}const fu="padoseojae.wishes";function sr(){if(At.night>.6&&At.view==="seat"&&document.visibilityState==="visible"&&q("star-fall").hidden){const i=q("star-fall"),t=innerWidth,e=innerHeight;i.style.left=t*(.3+Math.random()*.45)+"px",i.style.top=e*(.02+Math.random()*.08)+"px",i.hidden=!1,i.style.animation="none",i.offsetWidth,i.style.animation="",clearTimeout(sr.t),sr.t=setTimeout(()=>{i.hidden=!0},6e3),sr.told||(sr.told=!0,ge("별똥별이 지나가요! 눌러서 소원을 빌어 보세요 🌠",4500))}setTimeout(sr,18e3+Math.random()*25e3)}setTimeout(sr,6e3);q("star-fall").addEventListener("pointerdown",()=>{if(q("star-fall").hidden)return;q("star-fall").hidden=!0,Oi&&me.twinkle(),q("dlg-wish").hidden=!1;let i=0;try{i=JSON.parse(localStorage.getItem(fu)||"[]").length}catch{}q("wish-count").textContent=i?`지금까지 별에 보낸 소원 ${i}개`:"",q("wish-text").focus()});q("wish-close").addEventListener("click",()=>{q("dlg-wish").hidden=!0});q("wish-ok").addEventListener("click",()=>{const i=q("wish-text").value.trim();if(!i)return ge("소원을 먼저 적어 주세요");try{const t=JSON.parse(localStorage.getItem(fu)||"[]");t.push({t:i,at:Date.now()}),localStorage.setItem(fu,JSON.stringify(t))}catch{}xi.addWish(i),q("wish-text").value="",q("dlg-wish").hidden=!0,me.twinkle(),At.act("clap"),ge("소원이 별을 타고 날아갔어요 ✨",4e3)});const ho=[["책은 한 번에 한 사람에게 말을 건다.","파도서재 메모"],["오늘 읽은 한 문장이 내일의 나를 조금 바꾼다.","파도서재 메모"],["가장 중요한 것은 눈에 보이지 않아.","생텍쥐페리, 「어린 왕자」"],["네가 네 장미에게 들인 시간 때문에 네 장미가 그토록 소중한 거야.","생텍쥐페리, 「어린 왕자」"],["행복한 가정은 모두 비슷하고, 불행한 가정은 저마다의 이유로 불행하다.","톨스토이, 「안나 카레니나」"],["내일은 또 다른 날이니까.","마거릿 미첼, 「바람과 함께 사라지다」"],["나는 생각한다, 그러므로 나는 존재한다.","데카르트, 「방법서설」"],["새는 알에서 나오려고 투쟁한다. 알은 세계이다.","헤르만 헤세, 「데미안」"],["우리가 할 수 있는 것은 주어진 시간으로 무엇을 할지 정하는 것뿐이야.","톨킨, 「반지의 제왕」"],["천천히 서두르라.","옛 라틴어 격언"],["한 권의 책을 읽은 사람은 그만큼의 바다를 건넌 사람이다.","파도서재 메모"],["우리는 모두 시궁창에 있지만, 그중 몇몇은 별을 바라보고 있다.","오스카 와일드, 「윈더미어 부인의 부채」"]],pf="padoseojae.bottleIdx";function No(i){clearTimeout(No.t),No.t=setTimeout(()=>{At.bottleVisible||(At.showBottle(!0),ge("파도가 유리병을 데려왔어요. 눌러 보세요",4500))},i)}No(45e3);At.pick.onBottle=()=>{Oi&&me.shell();let i=0;try{i=(+localStorage.getItem(pf)||0)%ho.length,localStorage.setItem(pf,String(i+1))}catch{i=Math.floor(Math.random()*ho.length)}q("bottle-quote").textContent=ho[i][0],q("bottle-src").textContent="— "+ho[i][1],q("dlg-bottle").hidden=!1,At.showBottle(!1)};q("bottle-close").addEventListener("click",()=>{q("dlg-bottle").hidden=!0,No(15e4+Math.random()*12e4)});const kp="padoseojae.castle.v1",ju=20*60,fr=5,Sr=ju*fr,je=(()=>{let i=null;try{i=JSON.parse(localStorage.getItem(kp)||"null")}catch{}return(!i||typeof i.sec!="number"||!Array.isArray(i.stamps))&&(i={sec:0,stamps:[]}),i.stamps=i.stamps.filter(t=>typeof t=="number"&&t>0),i.sec=Math.max(0,Math.min(Sr-1,i.sec||0)),i})(),zp=()=>{try{localStorage.setItem(kp,JSON.stringify(je))}catch{}},Qo=()=>Math.min(fr,Math.floor(je.sec/ju)),Vp=["맨 모래","모래 더미","둥근 성벽","큰 탑","작은 탑 세 개","지붕과 깃발"];let ur=Qo(),So=!1;At.setCastleLevel(ur);function Ju(i){const t=je.sec;je.sec+=i;let e=0;for(;je.sec>=Sr;)je.sec-=Sr,e++,je.stamps.push(Date.now());if(zp(),e){So=!0,ur=fr,At.setCastleLevel(fr,{animate:!0}),me.twinkle(),At.act("clap"),ge(`모래성을 완성했어요! 🏰 스탬프 ${je.stamps.length}개째`,6e3),setTimeout(()=>tc(!0),1600);return}const n=Qo();n>Math.floor(t/ju)&&n>0?(So=!1,ur=n,At.setCastleLevel(n,{animate:!0}),me.twinkle(),ge(`모래를 조금 더 쌓았어요. ${Vp[n]} (${n}/${fr}단계) 🏖️`,5e3)):!So&&ur!==n&&(ur=n,At.setCastleLevel(n)),q("dlg-castle")&&!q("dlg-castle").hidden&&Gp()}setInterval(()=>{document.visibilityState==="visible"&&Ju(5)},5e3);const XM=i=>{const t=new Date(i);return`${String(t.getFullYear()).slice(2)}.${t.getMonth()+1}.${t.getDate()}`};function Gp(i){const t=Qo(),e=Math.ceil((Sr-je.sec)/60),n=je.stamps.length;q("castle-now").textContent=So&&t===0?"방금 완성했어요! 다음 모래성은 맨 모래부터 다시 쌓아요":`지금 ${t}/${fr}단계 · ${Vp[t]}`,q("castle-bar").style.setProperty("--p",(je.sec/Sr*100).toFixed(1)+"%"),q("castle-bar").setAttribute("aria-valuenow",String(Math.floor(je.sec/60))),q("castle-left").textContent=`완성까지 ${e}분 더 읽으면 돼요 (20분마다 한 단계)`,q("castle-count").textContent=n?`지금까지 모래성 ${n}개를 완성했어요`:"아직 완성한 모래성이 없어요. 100분을 채우면 첫 스탬프를 찍어요";const s=q("castle-stamps");s.textContent="";const r=Math.max(10,Math.ceil((n+1)/5)*5);for(let a=0;a<r;a++){const o=document.createElement("li");if(a<n){o.className="on"+(i&&a===n-1?" fresh":""),o.innerHTML='<span aria-hidden="true">🏰</span>';const l=document.createElement("small");l.textContent=XM(je.stamps[a]),o.appendChild(l),o.title=`${a+1}번째 모래성 · ${Xp(je.stamps[a])}`}else o.className="off",o.textContent=String(a+1);s.appendChild(o)}}function tc(i){Vi(),Gp(i),q("dlg-castle").hidden=!1,i&&me.shell()}At.pick.onCastle=()=>{me.tick(),tc(!1)};q("castle-close").addEventListener("click",()=>{q("dlg-castle").hidden=!0});q("jr-castle").addEventListener("click",()=>{q("dlg-journal").hidden=!0,tc(!1)});window.__castle={add:i=>Ju(i*60),get state(){return{...je,lv:Qo(),shown:ur}},open:()=>tc(!1)};OM({S:At,journal:xi,audio:gn,sfx:me,tip:ge,soundOn:()=>Oi});let qM=0;const mf=["뿅","뀨","꼬륵","챱","*.*","+••+","집게 조심!","사각사각","안녕?","...!","♪","킁"];At.pick.onCrab=(i,t,e)=>{var s;Oi&&((s=me.yip)==null||s.call(me)),!e&&++qM===5&&(At.addCrabFriend(),setTimeout(()=>ge("꽃게 친구가 놀러 왔어요 🦀🦀",4e3),600));const n=document.createElement("div");n.className="bubble",n.textContent=mf[Math.floor(Math.random()*mf.length)],n.style.left=i+q("c").getBoundingClientRect().left+"px",n.style.top=t+"px",q("app").appendChild(n),setTimeout(()=>n.remove(),1700)};At.pick.onShell=i=>{ra=i,me.shell(),setTimeout(()=>Op(zi[i],!0),380)};At.pick.onOther=i=>Op(i,!1,i.who);q("shell-cancel").addEventListener("click",()=>{q("dlg-shell").hidden=!0});q("shell-del").addEventListener("click",()=>{delete zi[ra],$u(),q("dlg-shell").hidden=!0,ge("조개에서 쪽지를 꺼냈어요. 📒 남긴 글에는 그대로 남아 있어요",4500)});q("shell-ok").addEventListener("click",()=>{const i=q("shell-title").value.trim(),t=q("shell-text").value.trim();if(!i&&!t)return ge("책 제목이나 남길 말을 적어 주세요");const e=zi[ra],n=(e==null?void 0:e.ref)||(e==null?void 0:e.at)||Date.now();zi[ra]={title:i,text:t,at:Date.now(),ref:n},$u(),xi.putShell(ra,{ref:n,title:i,text:t}),me.shellClose(),q("dlg-shell").hidden=!0,ge("조개 속에 쪽지를 넣었어요. 반짝이는 조개를 누르면 다시 읽을 수 있어요"),gi.saved({title:i,text:t})});At.pick.onTap=(i,t,e)=>{const n=q("c").getBoundingClientRect(),s=document.createElement("div");s.className="tap-ring"+(e?" hit":""),s.style.left=i+n.left+"px",s.style.top=t+n.top+"px",q("app").appendChild(s),setTimeout(()=>s.remove(),700)};var gi=zM({S:At,tip:ge,sfx:me});const fl=["low","mid","high"];q("btn-quality").textContent=`품질: ${At.Q.label}`;q("btn-quality").addEventListener("click",()=>{const i=fl[(fl.indexOf(At.qName)+1)%fl.length];let t=!1;try{sessionStorage.setItem("s5q",i),t=!0}catch{}if(t&&!Ps.get("quality"))location.reload();else{const e=new URL(location.href);e.searchParams.set("quality",i),location.href=e.toString()}});function Hp(){q("btn-fill").hidden=innerWidth/innerHeight<=Ep+.01}Hp();addEventListener("resize",Hp);var vf;{const i=matchMedia("(orientation: landscape) and (max-height: 500px)");let t=!1;const e=()=>{Ps.get("fill")||(i.matches&&!document.body.classList.contains("fill")?(document.body.classList.add("fill"),t=!0):!i.matches&&t&&(document.body.classList.remove("fill"),t=!1),q("btn-fill").setAttribute("aria-pressed",String(document.body.classList.contains("fill"))),dispatchEvent(new Event("resize")))};(vf=i.addEventListener)==null||vf.call(i,"change",e),e()}q("btn-fill").addEventListener("click",()=>{const i=document.body.classList.toggle("fill");q("btn-fill").setAttribute("aria-pressed",String(i)),dispatchEvent(new Event("resize"))});q("hud").hidden=Ps.get("hud")!=="1";setInterval(()=>{if(q("hud").hidden)return;const i=At.stats();q("hud").textContent=`초당 ${i.fps}장 (상한 ${i.fpsCap}) · 한 장 ${i.workMs}ms
품질 ${Lo[i.quality].label} · ${i.size[0]}×${i.size[1]} ×${i.pixelRatio} · 그리기 ${i.calls}회`},500);window.__s5=At;window.__ui={music:cn,audio:gn,sfx:me,toggle:Wu,notes:()=>zi,journal:xi};const Ku="padoseojae.timer.v1";let Ln=null;const Wp=i=>{const t=Math.max(0,Math.ceil(i/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`};function ec(){const i=!!Ln;q("btn-timer").classList.toggle("on",i),q("timer-text").textContent=i?Wp(Ln.end-Date.now()):"타이머",q("timer-h").textContent=i?`${Ln.min}분 읽는 중`:"얼마나 읽을까요?",q("timer-mins").hidden=i,q("timer-stop").hidden=!i,q("timer-hint").textContent=i?"타이머를 끄고 그냥 쉴 수도 있어요":"시간이 다 되면 물범이 기지개를 켜고 알려 줘요"}function Zu(i){Ln={end:Date.now()+i*6e4/(Number(Ps.get("timescale"))>1&&Ps.get("fasttimer")?60:1),min:i};try{localStorage.setItem(Ku,JSON.stringify(Ln))}catch{}q("dlg-timer").hidden=!0,ec(),li(!0),me.tick(),At.act("page"),ge(`${i}분 동안 함께 읽어요`)}function Uo(i){const t=Ln==null?void 0:Ln.min;Ln=null;try{localStorage.removeItem(Ku)}catch{}ec(),i&&(me.done(),At.act("stretch"),setTimeout(()=>At.act("clap"),3700),q("toast").textContent=`${t}분 독서 완료 ✓  오늘도 한 장 넘겼어요`,q("toast").hidden=!1,clearTimeout(Uo.t),Uo.t=setTimeout(()=>{q("toast").hidden=!0},12e3))}try{const i=JSON.parse(localStorage.getItem(Ku)||"null");i&&i.end>Date.now()&&(Ln=i)}catch{}q("btn-timer").addEventListener("click",()=>{Vi(),ec(),q("dlg-timer").hidden=!1,me.tick()});document.querySelectorAll("[data-min]").forEach(i=>i.addEventListener("click",()=>Zu(+i.dataset.min)));q("timer-stop").addEventListener("click",()=>{Uo(!1),q("dlg-timer").hidden=!0,ge("타이머를 껐어요")});q("timer-close").addEventListener("click",()=>{q("dlg-timer").hidden=!0});q("toast").addEventListener("click",()=>{q("toast").hidden=!0});setInterval(()=>{Ln&&(Date.now()>=Ln.end?Uo(!0):q("timer-text").textContent=Wp(Ln.end-Date.now()))},500);ec();window.__timer={start:Zu,finish:()=>{Ln&&(Ln.end=Date.now()-1)}};setTimeout(()=>{At.view==="seat"&&ge("반짝이는 조개를 누르면 쪽지를 남길 수 있어요 · 오른쪽에서 동작을 골라 보세요",5500)},1800);const YM={sand:"✍️ 모래글씨",shell:"🐚 조개 쪽지",wish:"🌠 소원",quote:"📓 옮겨 적은 구절"};let bo="all";const Xp=i=>{const t=new Date(i);return`${t.getFullYear()}.${t.getMonth()+1}.${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`};function nc(){var n;const i=xi.all.reverse(),t=i.filter(s=>bo==="all"||s.kind===bo);q("jr-count").textContent=i.length?`모두 ${i.length}개 · 이 기기(브라우저)에 저장돼요`:"",document.querySelectorAll("[data-jf]").forEach(s=>s.setAttribute("aria-pressed",String(s.dataset.jf===bo)));const e=q("jr-list");if(e.textContent="",!t.length){const s=document.createElement("li");s.className="empty",s.textContent=i.length?"이 종류로 남긴 글은 아직 없어요":"아직 남긴 글이 없어요. 모래글씨나 조개 쪽지를 남겨 보세요",e.appendChild(s);return}for(const s of t){const r=document.createElement("li"),a=document.createElement("div");if(a.className="jr-head",a.textContent=`${YM[s.kind]} · ${Xp(s.at)}`,r.appendChild(a),s.kind==="sand"&&s.strokes){const c=document.createElement("canvas");c.width=360,c.height=120,c.className="jr-sand",Jo(c.getContext("2d"),360,120,jo(s.strokes,"#000",360,120)),r.appendChild(c)}else{if(s.title){const c=document.createElement("b");c.textContent=`『${s.title}』`,r.appendChild(c)}if(s.text){const c=document.createElement("p");(n=s.marks)!=null&&n.length?wp(c,s.text,s.marks):c.textContent=s.text,r.appendChild(c)}if(s.src){const c=document.createElement("p");c.className="jr-src",c.textContent="— "+s.src,r.appendChild(c)}}const o=document.createElement("div");if(o.className="jr-btns",s.kind==="sand"){const c=document.createElement("button");c.type="button",c.textContent="다시 모래에 새기기",c.onclick=async()=>{const u=s.strokes?{strokes:s.strokes}:{text:s.text,font:s.font};await Mr(on.find(h=>h.id===s.font)||on[0],s.text||"가"),q("dlg-journal").hidden=!0,At.view!=="seat"&&At.setView("seat"),li(!0),At.act("write"),At.writeSand(u,{delay:.75});try{localStorage.setItem(Yu,JSON.stringify(u))}catch{}},o.appendChild(c)}const l=document.createElement("button");l.type="button",l.textContent="지우기",l.className="jr-del",l.onclick=()=>{l.dataset.sure?(xi.remove(s.id),nc()):(l.dataset.sure="1",l.textContent="정말 지울까요?",setTimeout(()=>{l.isConnected&&(delete l.dataset.sure,l.textContent="지우기")},3e3))},o.appendChild(l),r.appendChild(o),e.appendChild(r)}}function $M(i){if(!i||!Array.isArray(i.stamps))return;const t=new Set(je.stamps);for(const e of i.stamps)typeof e=="number"&&e>0&&!t.has(e)&&(je.stamps.push(e),t.add(e));je.stamps.sort((e,n)=>e-n),typeof i.sec=="number"&&i.sec>je.sec&&i.sec<Sr&&(je.sec=i.sec),zp(),Ju(0)}q("act-journal").addEventListener("click",()=>{Vi(),me.tick(),nc(),q("dlg-journal").hidden=!1});q("jr-close").addEventListener("click",()=>{q("dlg-journal").hidden=!0});document.querySelectorAll("[data-jf]").forEach(i=>i.addEventListener("click",()=>{bo=i.dataset.jf,nc()}));q("jr-export").addEventListener("click",()=>{if(!xi.all.length&&!je.stamps.length)return ge("아직 내보낼 글이 없어요");xi.exportFile({castle:je}),ge("남긴 글을 파일로 저장했어요. 다른 기기에서 불러올 수 있어요",4500)});q("jr-import").addEventListener("click",()=>q("jr-file").click());q("jr-file").addEventListener("change",async()=>{const i=q("jr-file").files[0];if(q("jr-file").value="",!!i)try{const t=await xi.importFile(i,e=>$M(e==null?void 0:e.castle));nc(),ge(t?`남긴 글 ${t}개를 불러왔어요`:"새로 불러올 글이 없어요 (이미 모두 있어요)",4e3)}catch{ge("이 파일은 불러올 수 없어요. 파도서재에서 내보낸 파일인지 확인해 주세요",5e3)}});q("dlg-sand").addEventListener("selectstart",i=>{/^(INPUT|TEXTAREA)$/.test(i.target.tagName)||i.preventDefault()});(()=>{var s,r,a;const i=(a=(r=(s=document.querySelector('script[type="module"][src*="assets/index-"]'))==null?void 0:s.getAttribute("src"))==null?void 0:r.match(/index-[\w-]+\.js/))==null?void 0:a[0];if(!i)return;let t=!1;const e=()=>[...document.querySelectorAll(".dlg")].some(o=>!o.hidden);async function n(o){var l;if(!t){t=!0;try{const u=(l=(await(await fetch(`./index.html?check=${Date.now()}`,{cache:"no-store"})).text()).match(/index-[\w-]+\.js/))==null?void 0:l[0];if(u&&u!==i){const h=()=>{const f=new URLSearchParams(location.search);f.set("v",u.slice(6,-3)),location.replace(`${location.pathname}?${f}`)};let d="";try{d=sessionStorage.getItem("padoseojae.upd")||"",sessionStorage.setItem("padoseojae.upd",u)}catch{}o&&!e()&&d!==u?h():ge("새 버전이 나왔어요. 앱을 다시 열면 바뀌어요",6e3)}}catch{}t=!1}}n(!0),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&n(!0)}),addEventListener("pageshow",o=>{o.persisted&&n(!0)})})();"serviceWorker"in navigator&&location.protocol!=="file:"&&addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(i=>{document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i.update().catch(()=>{})})}).catch(()=>{})});if(new URLSearchParams(location.search).has("record")){const i=document.createElement("style");i.textContent=`body.rec > *:not(#app):not(#rec-start), body.rec #app > *:not(#c) { display: none !important; } body.rec, body.rec * { cursor: none !important; }
    #rec-start { position: fixed; inset: 0; z-index: 99; display: grid; place-items: center; background: rgba(40, 28, 22, .45); }
    #rec-start button { font: 600 20px/1.4 inherit; padding: 18px 28px; border: 0; border-radius: 18px; background: #fff6e8; color: #4a3626; box-shadow: 0 8px 28px rgba(0,0,0,.25); }
    #rec-start small { display: block; font-weight: 400; font-size: 14px; opacity: .75; margin-top: 4px; }`,document.head.appendChild(i),document.body.classList.add("rec");const t=document.createElement("div");t.id="rec-start",t.innerHTML='<button type="button">녹화 시작<small>누르면 소리가 켜지고 화면의 버튼이 모두 사라져요</small></button>',document.body.appendChild(t);const e=["page","page","page","coffee","sea","sea","doze","stretch"];let n="";const s=()=>{let r=e[Math.floor(Math.random()*e.length)];r===n&&r!=="page"&&(r="page"),n=r,At.view!=="seat"&&At.setView("seat"),At.motion.current||At.act(r),setTimeout(s,(50+Math.random()*60)*1e3)};t.querySelector("button").addEventListener("click",async r=>{r.stopPropagation(),t.remove(),await li(!0);const a=Number(Ps.get("timer"));a>0&&Zu(a),setTimeout(s,8e3)})}
