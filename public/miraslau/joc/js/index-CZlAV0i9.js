(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const r of n.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(a){if(a.ep)return;a.ep=!0;const n=e(a);fetch(a.href,n)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const no="172",vl=0,Do=1,xl=2,lh=1,dh=2,Ci=3,mi=0,De=1,xe=2,Bi=0,Da=1,dr=2,Lo=3,Bo=4,Ml=5,ca=100,_l=101,yl=102,Sl=103,Tl=104,El=200,wl=201,Al=202,Rl=203,ur=204,fr=205,Cl=206,Pl=207,Nl=208,Dl=209,Ll=210,Bl=211,Il=212,Ul=213,kl=214,pr=0,mr=1,br=2,Ua=3,gr=4,vr=5,xr=6,Mr=7,uh=0,Fl=1,Ol=2,qi=0,fh=1,ph=2,mh=3,so=4,zl=5,bh=6,gh=7,Io="attached",Hl="detached",vh=300,ka=301,Fa=302,_r=303,yr=304,bs=306,fi=1e3,ke=1001,ds=1002,ze=1003,xh=1004,fn=1005,Xe=1006,ns=1007,Di=1008,Ui=1009,Mh=1010,_h=1011,vn=1012,ro=1013,la=1014,ui=1015,gi=1016,oo=1017,co=1018,Oa=1020,yh=35902,Sh=1021,Th=1022,ei=1023,Eh=1024,wh=1025,La=1026,za=1027,ho=1028,lo=1029,Ah=1030,uo=1031,fo=1033,ss=33776,rs=33777,os=33778,cs=33779,Sr=35840,Tr=35841,Er=35842,wr=35843,Ar=36196,Rr=37492,Cr=37496,Pr=37808,Nr=37809,Dr=37810,Lr=37811,Br=37812,Ir=37813,Ur=37814,kr=37815,Fr=37816,Or=37817,zr=37818,Hr=37819,jr=37820,Gr=37821,hs=36492,Vr=36494,Wr=36495,Rh=36283,Xr=36284,Yr=36285,qr=36286,xn=2300,Mn=2301,ys=2302,Uo=2400,ko=2401,Fo=2402,jl=2500,Gl=0,Ch=1,Kr=2,Vl=3200,Ph=3201,Nh=0,Wl=1,Ni="",be="srgb",Ht="srgb-linear",us="linear",ae="srgb",ua=7680,Oo=519,Xl=512,Yl=513,ql=514,Dh=515,Kl=516,Ql=517,Jl=518,Zl=519,Qr=35044,zo="300 es",Li=2e3,fs=2001;class Ya{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const n=a.indexOf(e);n!==-1&&a.splice(n,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let n=0,r=a.length;n<r;n++)a[n].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ho=1234567;const mn=Math.PI/180,Ha=180/Math.PI;function pi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pe[s&255]+Pe[s>>8&255]+Pe[s>>16&255]+Pe[s>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]).toLowerCase()}function Gt(s,t,e){return Math.max(t,Math.min(e,s))}function po(s,t){return(s%t+t)%t}function $l(s,t,e,i,a){return i+(s-t)*(a-i)/(e-t)}function td(s,t,e){return s!==t?(e-s)/(t-s):0}function bn(s,t,e){return(1-e)*s+e*t}function ed(s,t,e,i){return bn(s,t,1-Math.exp(-e*i))}function id(s,t=1){return t-Math.abs(po(s,t*2)-t)}function ad(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function nd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function sd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function rd(s,t){return s+Math.random()*(t-s)}function od(s){return s*(.5-Math.random())}function cd(s){s!==void 0&&(Ho=s);let t=Ho+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hd(s){return s*mn}function ld(s){return s*Ha}function dd(s){return(s&s-1)===0&&s!==0}function ud(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pd(s,t,e,i,a){const n=Math.cos,r=Math.sin,o=n(e/2),c=r(e/2),h=n((t+i)/2),l=r((t+i)/2),d=n((t-i)/2),f=r((t-i)/2),p=n((i-t)/2),m=r((i-t)/2);switch(a){case"XYX":s.set(o*l,c*d,c*f,o*h);break;case"YZY":s.set(c*f,o*l,c*d,o*h);break;case"ZXZ":s.set(c*d,c*f,o*l,o*h);break;case"XZX":s.set(o*l,c*m,c*p,o*h);break;case"YXY":s.set(c*p,o*l,c*m,o*h);break;case"ZYZ":s.set(c*m,c*p,o*l,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function li(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const md={DEG2RAD:mn,RAD2DEG:Ha,generateUUID:pi,clamp:Gt,euclideanModulo:po,mapLinear:$l,inverseLerp:td,lerp:bn,damp:ed,pingpong:id,smoothstep:ad,smootherstep:nd,randInt:sd,randFloat:rd,randFloatSpread:od,seededRandom:cd,degToRad:hd,radToDeg:ld,isPowerOfTwo:dd,ceilPowerOfTwo:ud,floorPowerOfTwo:fd,setQuaternionFromProperEuler:pd,normalize:ne,denormalize:li};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6],this.y=a[1]*e+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),a=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*a+t.x,this.y=n*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(t,e,i,a,n,r,o,c,h){Ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,a,n,r,o,c,h)}set(t,e,i,a,n,r,o,c,h){const l=this.elements;return l[0]=t,l[1]=a,l[2]=o,l[3]=e,l[4]=n,l[5]=c,l[6]=i,l[7]=r,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,n=this.elements,r=i[0],o=i[3],c=i[6],h=i[1],l=i[4],d=i[7],f=i[2],p=i[5],m=i[8],g=a[0],b=a[3],u=a[6],M=a[1],v=a[4],x=a[7],y=a[2],w=a[5],A=a[8];return n[0]=r*g+o*M+c*y,n[3]=r*b+o*v+c*w,n[6]=r*u+o*x+c*A,n[1]=h*g+l*M+d*y,n[4]=h*b+l*v+d*w,n[7]=h*u+l*x+d*A,n[2]=f*g+p*M+m*y,n[5]=f*b+p*v+m*w,n[8]=f*u+p*x+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],a=t[2],n=t[3],r=t[4],o=t[5],c=t[6],h=t[7],l=t[8];return e*r*l-e*o*h-i*n*l+i*o*c+a*n*h-a*r*c}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],n=t[3],r=t[4],o=t[5],c=t[6],h=t[7],l=t[8],d=l*r-o*h,f=o*c-l*n,p=h*n-r*c,m=e*d+i*f+a*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return t[0]=d*g,t[1]=(a*h-l*i)*g,t[2]=(o*i-a*r)*g,t[3]=f*g,t[4]=(l*e-a*c)*g,t[5]=(a*n-o*e)*g,t[6]=p*g,t[7]=(i*c-h*e)*g,t[8]=(r*e-i*n)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,a,n,r,o){const c=Math.cos(n),h=Math.sin(n);return this.set(i*c,i*h,-i*(c*r+h*o)+r+t,-a*h,a*c,-a*(-h*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ss.makeScale(t,e)),this}rotate(t){return this.premultiply(Ss.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ss.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<9;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ss=new Ft;function Lh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _n(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bd(){const s=_n("canvas");return s.style.display="block",s}const jo={};function Ca(s){s in jo||(jo[s]=!0,console.warn(s))}function gd(s,t,e){return new Promise(function(i,a){function n(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(n,e);break;default:i()}}setTimeout(n,e)})}function vd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Go=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vo=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){const s={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(a,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===ae&&(a.r=Ii(a.r),a.g=Ii(a.g),a.b=Ii(a.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ae&&(a.r=Ba(a.r),a.g=Ba(a.g),a.b=Ba(a.b))),a},fromWorkingColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},toWorkingColorSpace:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ni?us:this.spaces[a].transfer},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,r){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ht]:{primaries:t,whitePoint:i,transfer:us,toXYZ:Go,fromXYZ:Vo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:Go,fromXYZ:Vo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const Wt=Md();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ba(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fa;class _d{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fa===void 0&&(fa=_n("canvas")),fa.width=t.width,fa.height=t.height;const i=fa.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fa}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_n("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),n=a.data;for(let r=0;r<n.length;r++)n[r]=Ii(n[r]/255)*255;return i.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yd=0;class Bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let n;if(Array.isArray(a)){n=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?n.push(Ts(a[r].image)):n.push(Ts(a[r]))}else n=Ts(a);i.url=n}return e||(t.images[this.uuid]=i),i}}function Ts(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_d.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sd=0;class ye extends Ya{constructor(t=ye.DEFAULT_IMAGE,e=ye.DEFAULT_MAPPING,i=ke,a=ke,n=Xe,r=Di,o=ei,c=Ui,h=ye.DEFAULT_ANISOTROPY,l=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=pi(),this.name="",this.source=new Bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=n,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case ke:t.x=t.x<0?0:1;break;case ds:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case ke:t.y=t.y<0?0:1;break;case ds:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ye.DEFAULT_IMAGE=null;ye.DEFAULT_MAPPING=vh;ye.DEFAULT_ANISOTROPY=1;class Ut{constructor(t=0,e=0,i=0,a=1){Ut.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,a){return this.x=t,this.y=e,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*a+r[12]*n,this.y=r[1]*e+r[5]*i+r[9]*a+r[13]*n,this.z=r[2]*e+r[6]*i+r[10]*a+r[14]*n,this.w=r[3]*e+r[7]*i+r[11]*a+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,a,n;const c=t.elements,h=c[0],l=c[4],d=c[8],f=c[1],p=c[5],m=c[9],g=c[2],b=c[6],u=c[10];if(Math.abs(l-f)<.01&&Math.abs(d-g)<.01&&Math.abs(m-b)<.01){if(Math.abs(l+f)<.1&&Math.abs(d+g)<.1&&Math.abs(m+b)<.1&&Math.abs(h+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(h+1)/2,x=(p+1)/2,y=(u+1)/2,w=(l+f)/4,A=(d+g)/4,C=(m+b)/4;return v>x&&v>y?v<.01?(i=0,a=.707106781,n=.707106781):(i=Math.sqrt(v),a=w/i,n=A/i):x>y?x<.01?(i=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),i=w/a,n=C/a):y<.01?(i=.707106781,a=.707106781,n=0):(n=Math.sqrt(y),i=A/n,a=C/n),this.set(i,a,n,e),this}let M=Math.sqrt((b-m)*(b-m)+(d-g)*(d-g)+(f-l)*(f-l));return Math.abs(M)<.001&&(M=1),this.x=(b-m)/M,this.y=(d-g)/M,this.z=(f-l)/M,this.w=Math.acos((h+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Td extends Ya{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ut(0,0,t,e),this.scissorTest=!1,this.viewport=new Ut(0,0,t,e);const a={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const n=new ye(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);n.flipY=!1,n.generateMipmaps=i.generateMipmaps,n.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=n.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,a=t.textures.length;i<a;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Bh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Td{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ih extends ye{constructor(t=null,e=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=ze,this.minFilter=ze,this.wrapR=ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends ye{constructor(t=null,e=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=ze,this.minFilter=ze,this.wrapR=ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=0,e=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=a}static slerpFlat(t,e,i,a,n,r,o){let c=i[a+0],h=i[a+1],l=i[a+2],d=i[a+3];const f=n[r+0],p=n[r+1],m=n[r+2],g=n[r+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=m,t[e+3]=g;return}if(d!==g||c!==f||h!==p||l!==m){let b=1-o;const u=c*f+h*p+l*m+d*g,M=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){const y=Math.sqrt(v),w=Math.atan2(y,u*M);b=Math.sin(b*w)/y,o=Math.sin(o*w)/y}const x=o*M;if(c=c*b+f*x,h=h*b+p*x,l=l*b+m*x,d=d*b+g*x,b===1-o){const y=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=y,h*=y,l*=y,d*=y}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,a,n,r){const o=i[a],c=i[a+1],h=i[a+2],l=i[a+3],d=n[r],f=n[r+1],p=n[r+2],m=n[r+3];return t[e]=o*m+l*d+c*p-h*f,t[e+1]=c*m+l*f+h*d-o*p,t[e+2]=h*m+l*p+o*f-c*d,t[e+3]=l*m-o*d-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,a){return this._x=t,this._y=e,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,a=t._y,n=t._z,r=t._order,o=Math.cos,c=Math.sin,h=o(i/2),l=o(a/2),d=o(n/2),f=c(i/2),p=c(a/2),m=c(n/2);switch(r){case"XYZ":this._x=f*l*d+h*p*m,this._y=h*p*d-f*l*m,this._z=h*l*m+f*p*d,this._w=h*l*d-f*p*m;break;case"YXZ":this._x=f*l*d+h*p*m,this._y=h*p*d-f*l*m,this._z=h*l*m-f*p*d,this._w=h*l*d+f*p*m;break;case"ZXY":this._x=f*l*d-h*p*m,this._y=h*p*d+f*l*m,this._z=h*l*m+f*p*d,this._w=h*l*d-f*p*m;break;case"ZYX":this._x=f*l*d-h*p*m,this._y=h*p*d+f*l*m,this._z=h*l*m-f*p*d,this._w=h*l*d+f*p*m;break;case"YZX":this._x=f*l*d+h*p*m,this._y=h*p*d+f*l*m,this._z=h*l*m-f*p*d,this._w=h*l*d-f*p*m;break;case"XZY":this._x=f*l*d-h*p*m,this._y=h*p*d-f*l*m,this._z=h*l*m+f*p*d,this._w=h*l*d+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],a=e[4],n=e[8],r=e[1],o=e[5],c=e[9],h=e[2],l=e[6],d=e[10],f=i+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(n-h)*p,this._z=(r-a)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(l-c)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(n+h)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(n-h)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(c+l)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-a)/p,this._x=(n+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,e/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,a=t._y,n=t._z,r=t._w,o=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+r*o+a*h-n*c,this._y=a*l+r*c+n*o-i*h,this._z=n*l+r*h+i*c-a*o,this._w=r*l-i*o-a*c-n*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,a=this._y,n=this._z,r=this._w;let o=r*t._w+i*t._x+a*t._y+n*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=a,this._z=n,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*a+e*this._y,this._z=p*n+e*this._z,this.normalize(),this}const h=Math.sqrt(c),l=Math.atan2(h,o),d=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=a*d+this._y*f,this._z=n*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*a,this.y=n[1]*e+n[4]*i+n[7]*a,this.z=n[2]*e+n[5]*i+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*a+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*a+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*a+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*a+n[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,a=this.z,n=t.x,r=t.y,o=t.z,c=t.w,h=2*(r*a-o*i),l=2*(o*e-n*a),d=2*(n*i-r*e);return this.x=e+c*h+r*d-o*l,this.y=i+c*l+o*h-n*d,this.z=a+c*d+n*l-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,a=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*a,this.y=n[1]*e+n[5]*i+n[9]*a,this.z=n[2]*e+n[6]*i+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,a=t.y,n=t.z,r=e.x,o=e.y,c=e.z;return this.x=a*c-n*o,this.y=n*r-i*c,this.z=i*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Es.copy(this).projectOnVector(t),this.sub(Es)}reflect(t){return this.sub(Es.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return e*e+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const a=Math.sin(e)*t;return this.x=a*Math.sin(i),this.y=Math.cos(e)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Es=new D,Wo=new Ki;class ki{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=n.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,oi):oi.fromBufferAttribute(n,r),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cn.copy(i.boundingBox)),Cn.applyMatrix4(t.matrixWorld),this.union(Cn)}const a=t.children;for(let n=0,r=a.length;n<r;n++)this.expandByObject(a[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tn),Pn.subVectors(this.max,tn),pa.subVectors(t.a,tn),ma.subVectors(t.b,tn),ba.subVectors(t.c,tn),Fi.subVectors(ma,pa),Oi.subVectors(ba,ma),Zi.subVectors(pa,ba);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-Zi.z,Zi.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,Zi.z,0,-Zi.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-Zi.y,Zi.x,0];return!ws(e,pa,ma,ba,Pn)||(e=[1,0,0,0,1,0,0,0,1],!ws(e,pa,ma,ba,Pn))?!1:(Nn.crossVectors(Fi,Oi),e=[Nn.x,Nn.y,Nn.z],ws(e,pa,ma,ba,Pn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new D,new D,new D,new D,new D,new D,new D,new D],oi=new D,Cn=new ki,pa=new D,ma=new D,ba=new D,Fi=new D,Oi=new D,Zi=new D,tn=new D,Pn=new D,Nn=new D,$i=new D;function ws(s,t,e,i,a){for(let n=0,r=s.length-3;n<=r;n+=3){$i.fromArray(s,n);const o=a.x*Math.abs($i.x)+a.y*Math.abs($i.y)+a.z*Math.abs($i.z),c=t.dot($i),h=e.dot($i),l=i.dot($i);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}const wd=new ki,en=new D,As=new D;class Mi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):wd.setFromPoints(t).getCenter(i);let a=0;for(let n=0,r=t.length;n<r;n++)a=Math.max(a,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;en.subVectors(t,this.center);const e=en.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),a=(i-this.radius)*.5;this.center.addScaledVector(en,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(As.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(en.copy(t.center).add(As)),this.expandByPoint(en.copy(t.center).sub(As))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ti=new D,Rs=new D,Dn=new D,zi=new D,Cs=new D,Ln=new D,Ps=new D;class gs{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,a){Rs.copy(t).add(e).multiplyScalar(.5),Dn.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Rs);const n=t.distanceTo(e)*.5,r=-this.direction.dot(Dn),o=zi.dot(this.direction),c=-zi.dot(Dn),h=zi.lengthSq(),l=Math.abs(1-r*r);let d,f,p,m;if(l>0)if(d=r*c-o,f=r*o-c,m=n*l,d>=0)if(f>=-m)if(f<=m){const g=1/l;d*=g,f*=g,p=d*(d+r*f+2*o)+f*(r*d+f+2*c)+h}else f=n,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+h;else f=-n,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+h;else f<=-m?(d=Math.max(0,-(-r*n+o)),f=d>0?-n:Math.min(Math.max(-n,-c),n),p=-d*d+f*(f+2*c)+h):f<=m?(d=0,f=Math.min(Math.max(-n,-c),n),p=f*(f+2*c)+h):(d=Math.max(0,-(r*n+o)),f=d>0?n:Math.min(Math.max(-n,-c),n),p=-d*d+f*(f+2*c)+h);else f=r>0?-n:n,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Rs).addScaledVector(Dn,f),p}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);const i=Ti.dot(this.direction),a=Ti.dot(Ti)-i*i,n=t.radius*t.radius;if(a>n)return null;const r=Math.sqrt(n-a),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,a,n,r,o,c;const h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,a=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,a=(t.min.x-f.x)*h),l>=0?(n=(t.min.y-f.y)*l,r=(t.max.y-f.y)*l):(n=(t.max.y-f.y)*l,r=(t.min.y-f.y)*l),i>r||n>a||((n>i||isNaN(i))&&(i=n),(r<a||isNaN(a))&&(a=r),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>a)||((o>i||i!==i)&&(i=o),(c<a||a!==a)&&(a=c),a<0)?null:this.at(i>=0?i:a,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,a,n){Cs.subVectors(e,t),Ln.subVectors(i,t),Ps.crossVectors(Cs,Ln);let r=this.direction.dot(Ps),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zi.subVectors(this.origin,t);const c=o*this.direction.dot(Ln.crossVectors(zi,Ln));if(c<0)return null;const h=o*this.direction.dot(Cs.cross(zi));if(h<0||c+h>r)return null;const l=-o*zi.dot(Ps);return l<0?null:this.at(l/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(t,e,i,a,n,r,o,c,h,l,d,f,p,m,g,b){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,a,n,r,o,c,h,l,d,f,p,m,g,b)}set(t,e,i,a,n,r,o,c,h,l,d,f,p,m,g,b){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=a,u[1]=n,u[5]=r,u[9]=o,u[13]=c,u[2]=h,u[6]=l,u[10]=d,u[14]=f,u[3]=p,u[7]=m,u[11]=g,u[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,a=1/ga.setFromMatrixColumn(t,0).length(),n=1/ga.setFromMatrixColumn(t,1).length(),r=1/ga.setFromMatrixColumn(t,2).length();return e[0]=i[0]*a,e[1]=i[1]*a,e[2]=i[2]*a,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,a=t.y,n=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(a),h=Math.sin(a),l=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){const f=r*l,p=r*d,m=o*l,g=o*d;e[0]=c*l,e[4]=-c*d,e[8]=h,e[1]=p+m*h,e[5]=f-g*h,e[9]=-o*c,e[2]=g-f*h,e[6]=m+p*h,e[10]=r*c}else if(t.order==="YXZ"){const f=c*l,p=c*d,m=h*l,g=h*d;e[0]=f+g*o,e[4]=m*o-p,e[8]=r*h,e[1]=r*d,e[5]=r*l,e[9]=-o,e[2]=p*o-m,e[6]=g+f*o,e[10]=r*c}else if(t.order==="ZXY"){const f=c*l,p=c*d,m=h*l,g=h*d;e[0]=f-g*o,e[4]=-r*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=r*l,e[9]=g-f*o,e[2]=-r*h,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const f=r*l,p=r*d,m=o*l,g=o*d;e[0]=c*l,e[4]=m*h-p,e[8]=f*h+g,e[1]=c*d,e[5]=g*h+f,e[9]=p*h-m,e[2]=-h,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,p=r*h,m=o*c,g=o*h;e[0]=c*l,e[4]=g-f*d,e[8]=m*d+p,e[1]=d,e[5]=r*l,e[9]=-o*l,e[2]=-h*l,e[6]=p*d+m,e[10]=f-g*d}else if(t.order==="XZY"){const f=r*c,p=r*h,m=o*c,g=o*h;e[0]=c*l,e[4]=-d,e[8]=h*l,e[1]=f*d+g,e[5]=r*l,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*l,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Rd)}lookAt(t,e,i){const a=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Hi.crossVectors(i,Ve),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Hi.crossVectors(i,Ve)),Hi.normalize(),Bn.crossVectors(Ve,Hi),a[0]=Hi.x,a[4]=Bn.x,a[8]=Ve.x,a[1]=Hi.y,a[5]=Bn.y,a[9]=Ve.y,a[2]=Hi.z,a[6]=Bn.z,a[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,n=this.elements,r=i[0],o=i[4],c=i[8],h=i[12],l=i[1],d=i[5],f=i[9],p=i[13],m=i[2],g=i[6],b=i[10],u=i[14],M=i[3],v=i[7],x=i[11],y=i[15],w=a[0],A=a[4],C=a[8],S=a[12],_=a[1],R=a[5],k=a[9],U=a[13],X=a[2],G=a[6],H=a[10],J=a[14],j=a[3],W=a[7],it=a[11],ut=a[15];return n[0]=r*w+o*_+c*X+h*j,n[4]=r*A+o*R+c*G+h*W,n[8]=r*C+o*k+c*H+h*it,n[12]=r*S+o*U+c*J+h*ut,n[1]=l*w+d*_+f*X+p*j,n[5]=l*A+d*R+f*G+p*W,n[9]=l*C+d*k+f*H+p*it,n[13]=l*S+d*U+f*J+p*ut,n[2]=m*w+g*_+b*X+u*j,n[6]=m*A+g*R+b*G+u*W,n[10]=m*C+g*k+b*H+u*it,n[14]=m*S+g*U+b*J+u*ut,n[3]=M*w+v*_+x*X+y*j,n[7]=M*A+v*R+x*G+y*W,n[11]=M*C+v*k+x*H+y*it,n[15]=M*S+v*U+x*J+y*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],a=t[8],n=t[12],r=t[1],o=t[5],c=t[9],h=t[13],l=t[2],d=t[6],f=t[10],p=t[14],m=t[3],g=t[7],b=t[11],u=t[15];return m*(+n*c*d-a*h*d-n*o*f+i*h*f+a*o*p-i*c*p)+g*(+e*c*p-e*h*f+n*r*f-a*r*p+a*h*l-n*c*l)+b*(+e*h*d-e*o*p-n*r*d+i*r*p+n*o*l-i*h*l)+u*(-a*o*l-e*c*d+e*o*f+a*r*d-i*r*f+i*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],n=t[3],r=t[4],o=t[5],c=t[6],h=t[7],l=t[8],d=t[9],f=t[10],p=t[11],m=t[12],g=t[13],b=t[14],u=t[15],M=d*b*h-g*f*h+g*c*p-o*b*p-d*c*u+o*f*u,v=m*f*h-l*b*h-m*c*p+r*b*p+l*c*u-r*f*u,x=l*g*h-m*d*h+m*o*p-r*g*p-l*o*u+r*d*u,y=m*d*c-l*g*c-m*o*f+r*g*f+l*o*b-r*d*b,w=e*M+i*v+a*x+n*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=M*A,t[1]=(g*f*n-d*b*n-g*a*p+i*b*p+d*a*u-i*f*u)*A,t[2]=(o*b*n-g*c*n+g*a*h-i*b*h-o*a*u+i*c*u)*A,t[3]=(d*c*n-o*f*n-d*a*h+i*f*h+o*a*p-i*c*p)*A,t[4]=v*A,t[5]=(l*b*n-m*f*n+m*a*p-e*b*p-l*a*u+e*f*u)*A,t[6]=(m*c*n-r*b*n-m*a*h+e*b*h+r*a*u-e*c*u)*A,t[7]=(r*f*n-l*c*n+l*a*h-e*f*h-r*a*p+e*c*p)*A,t[8]=x*A,t[9]=(m*d*n-l*g*n-m*i*p+e*g*p+l*i*u-e*d*u)*A,t[10]=(r*g*n-m*o*n+m*i*h-e*g*h-r*i*u+e*o*u)*A,t[11]=(l*o*n-r*d*n-l*i*h+e*d*h+r*i*p-e*o*p)*A,t[12]=y*A,t[13]=(l*g*a-m*d*a+m*i*f-e*g*f-l*i*b+e*d*b)*A,t[14]=(m*o*a-r*g*a-m*i*c+e*g*c+r*i*b-e*o*b)*A,t[15]=(r*d*a-l*o*a+l*i*c-e*d*c-r*i*f+e*o*f)*A,this}scale(t){const e=this.elements,i=t.x,a=t.y,n=t.z;return e[0]*=i,e[4]*=a,e[8]*=n,e[1]*=i,e[5]*=a,e[9]*=n,e[2]*=i,e[6]*=a,e[10]*=n,e[3]*=i,e[7]*=a,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,a))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),a=Math.sin(e),n=1-i,r=t.x,o=t.y,c=t.z,h=n*r,l=n*o;return this.set(h*r+i,h*o-a*c,h*c+a*o,0,h*o+a*c,l*o+i,l*c-a*r,0,h*c-a*o,l*c+a*r,n*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,a,n,r){return this.set(1,i,n,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,i){const a=this.elements,n=e._x,r=e._y,o=e._z,c=e._w,h=n+n,l=r+r,d=o+o,f=n*h,p=n*l,m=n*d,g=r*l,b=r*d,u=o*d,M=c*h,v=c*l,x=c*d,y=i.x,w=i.y,A=i.z;return a[0]=(1-(g+u))*y,a[1]=(p+x)*y,a[2]=(m-v)*y,a[3]=0,a[4]=(p-x)*w,a[5]=(1-(f+u))*w,a[6]=(b+M)*w,a[7]=0,a[8]=(m+v)*A,a[9]=(b-M)*A,a[10]=(1-(f+g))*A,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,i){const a=this.elements;let n=ga.set(a[0],a[1],a[2]).length();const r=ga.set(a[4],a[5],a[6]).length(),o=ga.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],ci.copy(this);const h=1/n,l=1/r,d=1/o;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=l,ci.elements[5]*=l,ci.elements[6]*=l,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),i.x=n,i.y=r,i.z=o,this}makePerspective(t,e,i,a,n,r,o=Li){const c=this.elements,h=2*n/(e-t),l=2*n/(i-a),d=(e+t)/(e-t),f=(i+a)/(i-a);let p,m;if(o===Li)p=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===fs)p=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,a,n,r,o=Li){const c=this.elements,h=1/(e-t),l=1/(i-a),d=1/(r-n),f=(e+t)*h,p=(i+a)*l;let m,g;if(o===Li)m=(r+n)*d,g=-2*d;else if(o===fs)m=n*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<16;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ga=new D,ci=new It,Ad=new D(0,0,0),Rd=new D(1,1,1),Hi=new D,Bn=new D,Ve=new D,Xo=new It,Yo=new Ki;class xi{constructor(t=0,e=0,i=0,a=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,a=this._order){return this._x=t,this._y=e,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const a=t.elements,n=a[0],r=a[4],o=a[8],c=a[1],h=a[5],l=a[9],d=a[2],f=a[6],p=a[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yo.setFromEuler(this),this.setFromQuaternion(Yo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cd=0;const qo=new D,va=new Ki,Ei=new It,In=new D,an=new D,Pd=new D,Nd=new Ki,Ko=new D(1,0,0),Qo=new D(0,1,0),Jo=new D(0,0,1),Zo={type:"added"},Dd={type:"removed"},xa={type:"childadded",child:null},Ns={type:"childremoved",child:null};class re extends Ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=re.DEFAULT_UP.clone();const t=new D,e=new xi,i=new Ki,a=new D(1,1,1);function n(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new It},normalMatrix:{value:new Ft}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.multiply(va),this}rotateOnWorldAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.premultiply(va),this}rotateX(t){return this.rotateOnAxis(Ko,t)}rotateY(t){return this.rotateOnAxis(Qo,t)}rotateZ(t){return this.rotateOnAxis(Jo,t)}translateOnAxis(t,e){return qo.copy(t).applyQuaternion(this.quaternion),this.position.add(qo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ko,t)}translateY(t){return this.translateOnAxis(Qo,t)}translateZ(t){return this.translateOnAxis(Jo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?In.copy(t):In.set(t,e,i);const a=this.parent;this.updateWorldMatrix(!0,!1),an.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(an,In,this.up):Ei.lookAt(In,an,this.up),this.quaternion.setFromRotationMatrix(Ei),a&&(Ei.extractRotation(a.matrixWorld),va.setFromRotationMatrix(Ei),this.quaternion.premultiply(va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zo),xa.child=t,this.dispatchEvent(xa),xa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zo),xa.child=t,this.dispatchEvent(xa),xa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const a=this.children;for(let n=0,r=a.length;n<r;n++)a[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(an,Nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let n=0,r=a.length;n<r;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function n(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const d=c[h];n(t.shapes,d)}else n(t.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(n(t.materials,this.material[c]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];a.animations.push(n(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),h=r(t.textures),l=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=a,i;function r(o){const c=[];for(const h in o){const l=o[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}re.DEFAULT_UP=new D(0,1,0);re.DEFAULT_MATRIX_AUTO_UPDATE=!0;re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new D,wi=new D,Ds=new D,Ai=new D,Ma=new D,_a=new D,$o=new D,Ls=new D,Bs=new D,Is=new D,Us=new Ut,ks=new Ut,Fs=new Ut;class di{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,a){a.subVectors(i,e),hi.subVectors(t,e),a.cross(hi);const n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,e,i,a,n){hi.subVectors(a,e),wi.subVectors(i,e),Ds.subVectors(t,e);const r=hi.dot(hi),o=hi.dot(wi),c=hi.dot(Ds),h=wi.dot(wi),l=wi.dot(Ds),d=r*h-o*o;if(d===0)return n.set(0,0,0),null;const f=1/d,p=(h*c-o*l)*f,m=(r*l-o*c)*f;return n.set(1-p-m,m,p)}static containsPoint(t,e,i,a){return this.getBarycoord(t,e,i,a,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,a,n,r,o,c){return this.getBarycoord(t,e,i,a,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,Ai.x),c.addScaledVector(r,Ai.y),c.addScaledVector(o,Ai.z),c)}static getInterpolatedAttribute(t,e,i,a,n,r){return Us.setScalar(0),ks.setScalar(0),Fs.setScalar(0),Us.fromBufferAttribute(t,e),ks.fromBufferAttribute(t,i),Fs.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Us,n.x),r.addScaledVector(ks,n.y),r.addScaledVector(Fs,n.z),r}static isFrontFacing(t,e,i,a){return hi.subVectors(i,e),wi.subVectors(t,e),hi.cross(wi).dot(a)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,a){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,i,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),hi.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return di.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,a,n){return di.getInterpolation(t,this.a,this.b,this.c,e,i,a,n)}containsPoint(t){return di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,a=this.b,n=this.c;let r,o;Ma.subVectors(a,i),_a.subVectors(n,i),Ls.subVectors(t,i);const c=Ma.dot(Ls),h=_a.dot(Ls);if(c<=0&&h<=0)return e.copy(i);Bs.subVectors(t,a);const l=Ma.dot(Bs),d=_a.dot(Bs);if(l>=0&&d<=l)return e.copy(a);const f=c*d-l*h;if(f<=0&&c>=0&&l<=0)return r=c/(c-l),e.copy(i).addScaledVector(Ma,r);Is.subVectors(t,n);const p=Ma.dot(Is),m=_a.dot(Is);if(m>=0&&p<=m)return e.copy(n);const g=p*h-c*m;if(g<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(_a,o);const b=l*m-p*d;if(b<=0&&d-l>=0&&p-m>=0)return $o.subVectors(n,a),o=(d-l)/(d-l+(p-m)),e.copy(a).addScaledVector($o,o);const u=1/(b+g+f);return r=g*u,o=f*u,e.copy(i).addScaledVector(Ma,r).addScaledVector(_a,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Un={h:0,s:0,l:0};function Os(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,a=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.toWorkingColorSpace(this,a),this}setHSL(t,e,i,a=Wt.workingColorSpace){if(t=po(t,1),e=Gt(e,0,1),i=Gt(i,0,1),e===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+e):i+e-i*e,r=2*i-n;this.r=Os(r,n,t+1/3),this.g=Os(r,n,t),this.b=Os(r,n,t-1/3)}return Wt.toWorkingColorSpace(this,a),this}setStyle(t,e=be){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let n;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=a[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const i=kh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Ba(t.r),this.g=Ba(t.g),this.b=Ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Wt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Gt(Ne.r*255,0,255))*65536+Math.round(Gt(Ne.g*255,0,255))*256+Math.round(Gt(Ne.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Ne.copy(this),e);const i=Ne.r,a=Ne.g,n=Ne.b,r=Math.max(i,a,n),o=Math.min(i,a,n);let c,h;const l=(o+r)/2;if(o===r)c=0,h=0;else{const d=r-o;switch(h=l<=.5?d/(r+o):d/(2-r-o),r){case i:c=(a-n)/d+(a<n?6:0);break;case a:c=(n-i)/d+2;break;case n:c=(i-a)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=be){Wt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,a=Ne.b;return t!==be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Un);const i=bn(ji.h,Un.h,e),a=bn(ji.s,Un.s,e),n=bn(ji.l,Un.l,e);return this.setHSL(i,a,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,a=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*a,this.g=n[1]*e+n[4]*i+n[7]*a,this.b=n[2]*e+n[5]*i+n[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new dt;dt.NAMES=kh;let Ld=0;class vi extends Ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Da,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ur,this.blendDst=fr,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(i.blending=this.blending),this.side!==mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ur&&(i.blendSrc=this.blendSrc),this.blendDst!==fr&&(i.blendDst=this.blendDst),this.blendEquation!==ca&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ua&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ua&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ua&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ua&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(n){const r=[];for(const o in n){const c=n[o];delete c.metadata,r.push(c)}return r}if(e){const n=a(t.textures),r=a(t.images);n.length>0&&(i.textures=n),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const a=e.length;i=new Array(a);for(let n=0;n!==a;++n)i[n]=e[n].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oe extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new D,kn=new Ct;class we{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qr,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let a=0,n=this.itemSize;a<n;a++)this.array[t+a]=e.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXY(e,kn.x,kn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,a){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),a=ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,e,i,a,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),a=ne(a,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qr&&(t.usage=this.usage),t}}class Fh extends we{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Oh extends we{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class je extends we{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Bd=0;const Qe=new It,zs=new re,ya=new D,We=new ki,nn=new ki,Ee=new D;class ni extends Ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?Oh:Fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Ft().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,i){return Qe.makeTranslation(t,e,i),this.applyMatrix4(Qe),this}scale(t,e,i){return Qe.makeScale(t,e,i),this.applyMatrix4(Qe),this}lookAt(t){return zs.lookAt(t),zs.updateMatrix(),this.applyMatrix4(zs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let a=0,n=t.length;a<n;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new je(i,3))}else{const i=Math.min(t.length,e.count);for(let a=0;a<i;a++){const n=t[a];e.setXYZ(a,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const n=e[i];We.setFromBufferAttribute(n),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const o=e[n];nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(We.min,nn.min),We.expandByPoint(Ee),Ee.addVectors(We.max,nn.max),We.expandByPoint(Ee)):(We.expandByPoint(nn.min),We.expandByPoint(nn.max))}We.getCenter(i);let a=0;for(let n=0,r=t.count;n<r;n++)Ee.fromBufferAttribute(t,n),a=Math.max(a,i.distanceToSquared(Ee));if(e)for(let n=0,r=e.length;n<r;n++){const o=e[n],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Ee.fromBufferAttribute(o,h),c&&(ya.fromBufferAttribute(t,h),Ee.add(ya)),a=Math.max(a,i.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,a=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new D,c[C]=new D;const h=new D,l=new D,d=new D,f=new Ct,p=new Ct,m=new Ct,g=new D,b=new D;function u(C,S,_){h.fromBufferAttribute(i,C),l.fromBufferAttribute(i,S),d.fromBufferAttribute(i,_),f.fromBufferAttribute(n,C),p.fromBufferAttribute(n,S),m.fromBufferAttribute(n,_),l.sub(h),d.sub(h),p.sub(f),m.sub(f);const R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(g.copy(l).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),b.copy(d).multiplyScalar(p.x).addScaledVector(l,-m.x).multiplyScalar(R),o[C].add(g),o[S].add(g),o[_].add(g),c[C].add(b),c[S].add(b),c[_].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const _=M[C],R=_.start,k=_.count;for(let U=R,X=R+k;U<X;U+=3)u(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new D,x=new D,y=new D,w=new D;function A(C){y.fromBufferAttribute(a,C),w.copy(y);const S=o[C];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),x.crossVectors(w,S);const R=x.dot(c[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,R)}for(let C=0,S=M.length;C<S;++C){const _=M[C],R=_.start,k=_.count;for(let U=R,X=R+k;U<X;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const a=new D,n=new D,r=new D,o=new D,c=new D,h=new D,l=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){const m=t.getX(f+0),g=t.getX(f+1),b=t.getX(f+2);a.fromBufferAttribute(e,m),n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),l.subVectors(r,n),d.subVectors(a,n),l.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),h.fromBufferAttribute(i,b),o.add(l),c.add(l),h.add(l),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(b,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)a.fromBufferAttribute(e,f+0),n.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),l.subVectors(r,n),d.subVectors(a,n),l.cross(d),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,c){const h=o.array,l=o.itemSize,d=o.normalized,f=new h.constructor(c.length*l);let p=0,m=0;for(let g=0,b=c.length;g<b;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*l;for(let u=0;u<l;u++)f[m++]=h[p++]}return new we(f,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ni,i=this.index.array,a=this.attributes;for(const o in a){const c=a[o],h=t(c,i);e.setAttribute(o,h)}const n=this.morphAttributes;for(const o in n){const c=[],h=n[o];for(let l=0,d=h.length;l<d;l++){const f=h[l],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const h=i[c];t.data.attributes[c]=h.toJSON(t.data)}const a={};let n=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let d=0,f=h.length;d<f;d++){const p=h[d];l.push(p.toJSON(t.data))}l.length>0&&(a[c]=l,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const a=t.attributes;for(const h in a){const l=a[h];this.setAttribute(h,l.clone(e))}const n=t.morphAttributes;for(const h in n){const l=[],d=n[h];for(let f=0,p=d.length;f<p;f++)l.push(d[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,l=r.length;h<l;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tc=new It,ta=new gs,Fn=new Mi,ec=new D,On=new D,zn=new D,Hn=new D,Hs=new D,jn=new D,ic=new D,Gn=new D;class le extends re{constructor(t=new ni,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=a.length;n<r;n++){const o=a[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){const i=this.geometry,a=i.attributes.position,n=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(n&&o){jn.set(0,0,0);for(let c=0,h=n.length;c<h;c++){const l=o[c],d=n[c];l!==0&&(Hs.fromBufferAttribute(d,t),r?jn.addScaledVector(Hs,l):jn.addScaledVector(Hs.sub(e),l))}e.add(jn)}return e}raycast(t,e){const i=this.geometry,a=this.material,n=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fn.copy(i.boundingSphere),Fn.applyMatrix4(n),ta.copy(t.ray).recast(t.near),!(Fn.containsPoint(ta.origin)===!1&&(ta.intersectSphere(Fn,ec)===null||ta.origin.distanceToSquared(ec)>(t.far-t.near)**2))&&(tc.copy(n).invert(),ta.copy(t.ray).applyMatrix4(tc),!(i.boundingBox!==null&&ta.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ta)))}_computeIntersections(t,e,i){let a;const n=this.geometry,r=this.material,o=n.index,c=n.attributes.position,h=n.attributes.uv,l=n.attributes.uv1,d=n.attributes.normal,f=n.groups,p=n.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const b=f[m],u=r[b.materialIndex],M=Math.max(b.start,p.start),v=Math.min(o.count,Math.min(b.start+b.count,p.start+p.count));for(let x=M,y=v;x<y;x+=3){const w=o.getX(x),A=o.getX(x+1),C=o.getX(x+2);a=Vn(this,u,t,i,h,l,d,w,A,C),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=b.materialIndex,e.push(a))}}else{const m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let b=m,u=g;b<u;b+=3){const M=o.getX(b),v=o.getX(b+1),x=o.getX(b+2);a=Vn(this,r,t,i,h,l,d,M,v,x),a&&(a.faceIndex=Math.floor(b/3),e.push(a))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){const b=f[m],u=r[b.materialIndex],M=Math.max(b.start,p.start),v=Math.min(c.count,Math.min(b.start+b.count,p.start+p.count));for(let x=M,y=v;x<y;x+=3){const w=x,A=x+1,C=x+2;a=Vn(this,u,t,i,h,l,d,w,A,C),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=b.materialIndex,e.push(a))}}else{const m=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let b=m,u=g;b<u;b+=3){const M=b,v=b+1,x=b+2;a=Vn(this,r,t,i,h,l,d,M,v,x),a&&(a.faceIndex=Math.floor(b/3),e.push(a))}}}}function Id(s,t,e,i,a,n,r,o){let c;if(t.side===De?c=i.intersectTriangle(r,n,a,!0,o):c=i.intersectTriangle(a,n,r,t.side===mi,o),c===null)return null;Gn.copy(o),Gn.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Gn);return h<e.near||h>e.far?null:{distance:h,point:Gn.clone(),object:s}}function Vn(s,t,e,i,a,n,r,o,c,h){s.getVertexPosition(o,On),s.getVertexPosition(c,zn),s.getVertexPosition(h,Hn);const l=Id(s,t,e,i,On,zn,Hn,ic);if(l){const d=new D;di.getBarycoord(ic,On,zn,Hn,d),a&&(l.uv=di.getInterpolatedAttribute(a,o,c,h,d,new Ct)),n&&(l.uv1=di.getInterpolatedAttribute(n,o,c,h,d,new Ct)),r&&(l.normal=di.getInterpolatedAttribute(r,o,c,h,d,new D),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const f={a:o,b:c,c:h,normal:new D,materialIndex:0};di.getNormal(On,zn,Hn,f.normal),l.face=f,l.barycoord=d}return l}class Sn extends ni{constructor(t=1,e=1,i=1,a=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:a,heightSegments:n,depthSegments:r};const o=this;a=Math.floor(a),n=Math.floor(n),r=Math.floor(r);const c=[],h=[],l=[],d=[];let f=0,p=0;m("z","y","x",-1,-1,i,e,t,r,n,0),m("z","y","x",1,-1,i,e,-t,r,n,1),m("x","z","y",1,1,t,i,e,a,r,2),m("x","z","y",1,-1,t,i,-e,a,r,3),m("x","y","z",1,-1,t,e,i,a,n,4),m("x","y","z",-1,-1,t,e,-i,a,n,5),this.setIndex(c),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(d,2));function m(g,b,u,M,v,x,y,w,A,C,S){const _=x/A,R=y/C,k=x/2,U=y/2,X=w/2,G=A+1,H=C+1;let J=0,j=0;const W=new D;for(let it=0;it<H;it++){const ut=it*R-U;for(let wt=0;wt<G;wt++){const $t=wt*_-k;W[g]=$t*M,W[b]=ut*v,W[u]=X,h.push(W.x,W.y,W.z),W[g]=0,W[b]=0,W[u]=w>0?1:-1,l.push(W.x,W.y,W.z),d.push(wt/A),d.push(1-it/C),J+=1}}for(let it=0;it<C;it++)for(let ut=0;ut<A;ut++){const wt=f+ut+G*it,$t=f+ut+G*(it+1),Y=f+(ut+1)+G*(it+1),at=f+(ut+1)+G*it;c.push(wt,$t,at),c.push($t,Y,at),j+=6}o.addGroup(p,j,S),p+=j,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ja(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const a=s[e][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=a.clone():Array.isArray(a)?t[e][i]=a.slice():t[e][i]=a}}return t}function Ue(s){const t={};for(let e=0;e<s.length;e++){const i=ja(s[e]);for(const a in i)t[a]=i[a]}return t}function Ud(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}const yn={clone:ja,merge:Ue};var kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _e extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ja(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hh extends re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new D,ac=new Ct,nc=new Ct;class Fe extends Hh{constructor(t=50,e=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,ac,nc),e.subVectors(nc,ac)}setViewOffset(t,e,i,a,n,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mn*.5*this.fov)/this.zoom,i=2*e,a=this.aspect*i,n=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,h=r.fullHeight;n+=r.offsetX*a/c,e-=r.offsetY*i/h,a*=r.width/c,i*=r.height/h}const o=this.filmOffset;o!==0&&(n+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+a,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Sa=-90,Ta=1;class Od extends re{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Fe(Sa,Ta,t,e);a.layers=this.layers,this.add(a);const n=new Fe(Sa,Ta,t,e);n.layers=this.layers,this.add(n);const r=new Fe(Sa,Ta,t,e);r.layers=this.layers,this.add(r);const o=new Fe(Sa,Ta,t,e);o.layers=this.layers,this.add(o);const c=new Fe(Sa,Ta,t,e);c.layers=this.layers,this.add(c);const h=new Fe(Sa,Ta,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,a,n,r,o,c]=e;for(const h of e)this.remove(h);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fs)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[n,r,o,c,h,l]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,a),t.render(e,n),t.setRenderTarget(i,1,a),t.render(e,r),t.setRenderTarget(i,2,a),t.render(e,o),t.setRenderTarget(i,3,a),t.render(e,c),t.setRenderTarget(i,4,a),t.render(e,h),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,a),t.render(e,l),t.setRenderTarget(d,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class jh extends ye{constructor(t,e,i,a,n,r,o,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:ka,super(t,e,i,a,n,r,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zd extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new jh(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Sn(5,5,5),n=new _e({name:"CubemapFromEquirect",uniforms:ja(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:Bi});n.uniforms.tEquirect.value=e;const r=new le(a,n),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Xe),new Od(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,a){const n=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,a);t.setRenderTarget(n)}}class mo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new dt(t),this.density=e}clone(){return new mo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sc extends re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qr,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let a=0,n=this.stride;a<n;a++)this.array[t+a]=e.array[i+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new D;class bo{constructor(t,e,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),a=ne(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,e,i,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),a=ne(a,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)e.push(this.data.array[a+n])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)e.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const rc=new D,oc=new Ut,cc=new Ut,jd=new D,hc=new It,Wn=new D,js=new Mi,lc=new It,Gs=new gs;class Gd extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Io,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ki),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wn),this.boundingBox.expandByPoint(Wn)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wn),this.boundingSphere.expandByPoint(Wn)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,a=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(a),t.ray.intersectsSphere(js)!==!1&&(lc.copy(a).invert(),Gs.copy(t.ray).applyMatrix4(lc),!(this.boundingBox!==null&&Gs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ut,e=this.geometry.attributes.skinWeight;for(let i=0,a=e.count;i<a;i++){t.fromBufferAttribute(e,i);const n=1/t.manhattanLength();n!==1/0?t.multiplyScalar(n):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Io?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hl?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,a=this.geometry;oc.fromBufferAttribute(a.attributes.skinIndex,t),cc.fromBufferAttribute(a.attributes.skinWeight,t),rc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let n=0;n<4;n++){const r=cc.getComponent(n);if(r!==0){const o=oc.getComponent(n);hc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(jd.copy(rc).applyMatrix4(hc),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Gh extends re{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Vh extends ye{constructor(t=null,e=1,i=1,a,n,r,o,c,h=ze,l=ze,d,f){super(null,r,o,c,h,l,a,n,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dc=new It,Vd=new It;class go{constructor(t=[],e=[]){this.uuid=pi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,a=this.bones.length;i<a;i++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new It;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,a=this.boneTexture;for(let n=0,r=t.length;n<r;n++){const o=t[n]?t[n].matrixWorld:Vd;dc.multiplyMatrices(o,e[n]),dc.toArray(i,n*16)}a!==null&&(a.needsUpdate=!0)}clone(){return new go(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Vh(e,t,t,ei,ui);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const a=this.bones[e];if(a.name===t)return a}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,a=t.bones.length;i<a;i++){const n=t.bones[i];let r=e[n];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),r=new Gh),this.bones.push(r),this.boneInverses.push(new It().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let a=0,n=e.length;a<n;a++){const r=e[a];t.bones.push(r.uuid);const o=i[a];t.boneInverses.push(o.toArray())}return t}}class Jr extends we{constructor(t,e,i,a=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ea=new It,uc=new It,Xn=[],fc=new ki,Wd=new It,sn=new le,rn=new Mi;class Zr extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,Wd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ea),fc.copy(t.boundingBox).applyMatrix4(Ea),this.boundingBox.union(fc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ea),rn.copy(t.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(rn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,a=this.morphTexture.source.data.data,n=i.length+1,r=t*n+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(t,e){const i=this.matrixWorld,a=this.count;if(sn.geometry=this.geometry,sn.material=this.material,sn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rn.copy(this.boundingSphere),rn.applyMatrix4(i),t.ray.intersectsSphere(rn)!==!1))for(let n=0;n<a;n++){this.getMatrixAt(n,Ea),uc.multiplyMatrices(i,Ea),sn.matrixWorld=uc,sn.raycast(t,Xn);for(let r=0,o=Xn.length;r<o;r++){const c=Xn[r];c.instanceId=n,c.object=this,e.push(c)}Xn.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vh(new Float32Array(a*this.count),a,this.count,ho,ui));const n=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,c=a*t;n[c]=o,n.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Vs=new D,Xd=new D,Yd=new Ft;class ra{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,a){return this.normal.set(t,e,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const a=Vs.subVectors(i,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Vs),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const n=-(t.start.dot(this.normal)+this.constant)/a;return n<0||n>1?null:e.copy(t.start).addScaledVector(i,n)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Yd.getNormalMatrix(t),a=this.coplanarPoint(Vs).applyMatrix4(t),n=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ea=new Mi,Yn=new D;class vo{constructor(t=new ra,e=new ra,i=new ra,a=new ra,n=new ra,r=new ra){this.planes=[t,e,i,a,n,r]}set(t,e,i,a,n,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(a),o[4].copy(n),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li){const i=this.planes,a=t.elements,n=a[0],r=a[1],o=a[2],c=a[3],h=a[4],l=a[5],d=a[6],f=a[7],p=a[8],m=a[9],g=a[10],b=a[11],u=a[12],M=a[13],v=a[14],x=a[15];if(i[0].setComponents(c-n,f-h,b-p,x-u).normalize(),i[1].setComponents(c+n,f+h,b+p,x+u).normalize(),i[2].setComponents(c+r,f+l,b+m,x+M).normalize(),i[3].setComponents(c-r,f-l,b-m,x-M).normalize(),i[4].setComponents(c-o,f-d,b-g,x-v).normalize(),e===Li)i[5].setComponents(c+o,f+d,b+g,x+v).normalize();else if(e===fs)i[5].setComponents(o,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ea.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ea.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ea)}intersectsSprite(t){return ea.center.set(0,0,0),ea.radius=.7071067811865476,ea.applyMatrix4(t.matrixWorld),this.intersectsSphere(ea)}intersectsSphere(t){const e=this.planes,i=t.center,a=-t.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const a=e[i];if(Yn.x=a.normal.x>0?t.max.x:t.min.x,Yn.y=a.normal.y>0?t.max.y:t.min.y,Yn.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Yn)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wh extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ps=new D,ms=new D,pc=new It,on=new gs,qn=new Mi,Ws=new D,mc=new D;class xo extends re{constructor(t=new ni,e=new Wh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let a=1,n=e.count;a<n;a++)ps.fromBufferAttribute(e,a-1),ms.fromBufferAttribute(e,a),i[a]=i[a-1],i[a]+=ps.distanceTo(ms);t.setAttribute("lineDistance",new je(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,n=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qn.copy(i.boundingSphere),qn.applyMatrix4(a),qn.radius+=n,t.ray.intersectsSphere(qn)===!1)return;pc.copy(a).invert(),on.copy(t.ray).applyMatrix4(pc);const o=n/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=this.isLineSegments?2:1,l=i.index,f=i.attributes.position;if(l!==null){const p=Math.max(0,r.start),m=Math.min(l.count,r.start+r.count);for(let g=p,b=m-1;g<b;g+=h){const u=l.getX(g),M=l.getX(g+1),v=Kn(this,t,on,c,u,M);v&&e.push(v)}if(this.isLineLoop){const g=l.getX(m-1),b=l.getX(p),u=Kn(this,t,on,c,g,b);u&&e.push(u)}}else{const p=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let g=p,b=m-1;g<b;g+=h){const u=Kn(this,t,on,c,g,g+1);u&&e.push(u)}if(this.isLineLoop){const g=Kn(this,t,on,c,m-1,p);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=a.length;n<r;n++){const o=a[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function Kn(s,t,e,i,a,n){const r=s.geometry.attributes.position;if(ps.fromBufferAttribute(r,a),ms.fromBufferAttribute(r,n),e.distanceSqToSegment(ps,ms,Ws,mc)>i)return;Ws.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ws);if(!(c<t.near||c>t.far))return{distance:c,point:mc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const bc=new D,gc=new D;class qd extends xo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let a=0,n=e.count;a<n;a+=2)bc.fromBufferAttribute(e,a),gc.fromBufferAttribute(e,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+bc.distanceTo(gc);t.setAttribute("lineDistance",new je(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kd extends xo{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Xh extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const vc=new It,$r=new gs,Qn=new Mi,Jn=new D;class Qd extends re{constructor(t=new ni,e=new Xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,n=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qn.copy(i.boundingSphere),Qn.applyMatrix4(a),Qn.radius+=n,t.ray.intersectsSphere(Qn)===!1)return;vc.copy(a).invert(),$r.copy(t.ray).applyMatrix4(vc);const o=n/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=f,g=p;m<g;m++){const b=h.getX(m);Jn.fromBufferAttribute(d,b),xc(Jn,b,c,a,t,e,this)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let m=f,g=p;m<g;m++)Jn.fromBufferAttribute(d,m),xc(Jn,m,c,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=a.length;n<r;n++){const o=a[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function xc(s,t,e,i,a,n,r){const o=$r.distanceSqToPoint(s);if(o<e){const c=new D;$r.closestPointToPoint(s,c),c.applyMatrix4(i);const h=a.ray.origin.distanceTo(c);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Mt extends re{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Yh extends ye{constructor(t,e,i,a,n,r,o,c,h){super(t,e,i,a,n,r,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qh extends ye{constructor(t,e,i,a,n,r,o,c,h,l=La){if(l!==La&&l!==za)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===La&&(i=la),i===void 0&&l===za&&(i=Oa),super(null,a,n,r,o,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ze,this.minFilter=c!==void 0?c:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tn extends ni{constructor(t=1,e=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:a};const n=t/2,r=e/2,o=Math.floor(i),c=Math.floor(a),h=o+1,l=c+1,d=t/o,f=e/c,p=[],m=[],g=[],b=[];for(let u=0;u<l;u++){const M=u*f-r;for(let v=0;v<h;v++){const x=v*d-n;m.push(x,-M,0),g.push(0,0,1),b.push(v/o),b.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<o;M++){const v=M+h*u,x=M+h*(u+1),y=M+1+h*(u+1),w=M+1+h*u;p.push(v,x,w),p.push(x,y,w)}this.setIndex(p),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pa extends ni{constructor(t=1,e=32,i=16,a=0,n=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:a,phiLength:n,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let h=0;const l=[],d=new D,f=new D,p=[],m=[],g=[],b=[];for(let u=0;u<=i;u++){const M=[],v=u/i;let x=0;u===0&&r===0?x=.5/e:u===i&&c===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){const w=y/e;d.x=-t*Math.cos(a+w*n)*Math.sin(r+v*o),d.y=t*Math.cos(r+v*o),d.z=t*Math.sin(a+w*n)*Math.sin(r+v*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),b.push(w+x,1-v),M.push(h++)}l.push(M)}for(let u=0;u<i;u++)for(let M=0;M<e;M++){const v=l[u][M+1],x=l[u][M],y=l[u+1][M],w=l[u+1][M+1];(u!==0||r>0)&&p.push(v,x,w),(u!==i-1||c<Math.PI)&&p.push(x,y,w)}this.setIndex(p),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jd extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Me extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ai extends Me{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Kh extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zd extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Zn(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $d(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tu(s){function t(a,n){return s[a]-s[n]}const e=s.length,i=new Array(e);for(let a=0;a!==e;++a)i[a]=a;return i.sort(t),i}function Mc(s,t,e){const i=s.length,a=new s.constructor(i);for(let n=0,r=0;r!==i;++n){const o=e[n]*t;for(let c=0;c!==t;++c)a[r++]=s[o+c]}return a}function Qh(s,t,e,i){let a=1,n=s[0];for(;n!==void 0&&n[i]===void 0;)n=s[a++];if(n===void 0)return;let r=n[i];if(r!==void 0)if(Array.isArray(r))do r=n[i],r!==void 0&&(t.push(n.time),e.push.apply(e,r)),n=s[a++];while(n!==void 0);else if(r.toArray!==void 0)do r=n[i],r!==void 0&&(t.push(n.time),r.toArray(e,e.length)),n=s[a++];while(n!==void 0);else do r=n[i],r!==void 0&&(t.push(n.time),e.push(r)),n=s[a++];while(n!==void 0)}class En{constructor(t,e,i,a){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,a=e[i],n=e[i-1];i:{t:{let r;e:{a:if(!(t<a)){for(let o=i+2;;){if(a===void 0){if(t<n)break a;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=a,a=e[++i],t<a)break t}r=e.length;break e}if(!(t>=n)){const o=e[1];t<o&&(i=2,n=o);for(let c=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(a=n,n=e[--i-1],t>=n)break t}r=i,i=0;break e}break i}for(;i<r;){const o=i+r>>>1;t<e[o]?r=o:i=o+1}if(a=e[i],n=e[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,a)}return this.interpolate_(i,n,t,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,a=this.valueSize,n=t*a;for(let r=0;r!==a;++r)e[r]=i[n+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class eu extends En{constructor(t,e,i,a){super(t,e,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uo,endingEnd:Uo}}intervalChanged_(t,e,i){const a=this.parameterPositions;let n=t-2,r=t+1,o=a[n],c=a[r];if(o===void 0)switch(this.getSettings_().endingStart){case ko:n=t,o=2*e-i;break;case Fo:n=a.length-2,o=e+a[n]-a[n+1];break;default:n=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ko:r=t,c=2*i-e;break;case Fo:r=1,c=i+a[1]-a[0];break;default:r=t-1,c=e}const h=(i-e)*.5,l=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-i),this._offsetPrev=n*l,this._offsetNext=r*l}interpolate_(t,e,i,a){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(a-e),g=m*m,b=g*m,u=-f*b+2*f*g-f*m,M=(1+f)*b+(-1.5-2*f)*g+(-.5+f)*m+1,v=(-1-p)*b+(1.5+p)*g+.5*m,x=p*b-p*g;for(let y=0;y!==o;++y)n[y]=u*r[l+y]+M*r[h+y]+v*r[c+y]+x*r[d+y];return n}}class iu extends En{constructor(t,e,i,a){super(t,e,i,a)}interpolate_(t,e,i,a){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=(i-e)/(a-e),d=1-l;for(let f=0;f!==o;++f)n[f]=r[h+f]*d+r[c+f]*l;return n}}class au extends En{constructor(t,e,i,a){super(t,e,i,a)}interpolate_(t){return this.copySampleValue_(t-1)}}class _i{constructor(t,e,i,a){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zn(e,this.TimeBufferType),this.values=Zn(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zn(t.times,Array),values:Zn(t.values,Array)};const a=t.getInterpolation();a!==t.DefaultInterpolation&&(i.interpolation=a)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new au(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new eu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xn:e=this.InterpolantFactoryMethodDiscrete;break;case Mn:e=this.InterpolantFactoryMethodLinear;break;case ys:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xn;case this.InterpolantFactoryMethodLinear:return Mn;case this.InterpolantFactoryMethodSmooth:return ys}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,a=e.length;i!==a;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,a=e.length;i!==a;++i)e[i]*=t}return this}trim(t,e){const i=this.times,a=i.length;let n=0,r=a-1;for(;n!==a&&i[n]<t;)++n;for(;r!==-1&&i[r]>e;)--r;if(++r,n!==0||r!==a){n>=r&&(r=Math.max(r,1),n=r-1);const o=this.getValueSize();this.times=i.slice(n,r),this.values=this.values.slice(n*o,r*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,a=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==n;o++){const c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),t=!1;break}r=c}if(a!==void 0&&$d(a))for(let o=0,c=a.length;o!==c;++o){const h=a[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===ys,n=t.length-1;let r=1;for(let o=1;o<n;++o){let c=!1;const h=t[o],l=t[o+1];if(h!==l&&(o!==1||h!==t[0]))if(a)c=!0;else{const d=o*i,f=d-i,p=d+i;for(let m=0;m!==i;++m){const g=e[d+m];if(g!==e[f+m]||g!==e[p+m]){c=!0;break}}}if(c){if(o!==r){t[r]=t[o];const d=o*i,f=r*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++r}}if(n>0){t[r]=t[n];for(let o=n*i,c=r*i,h=0;h!==i;++h)e[c+h]=e[o+h];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,a=new i(this.name,t,e);return a.createInterpolant=this.createInterpolant,a}}_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Mn;class qa extends _i{constructor(t,e,i){super(t,e,i)}}qa.prototype.ValueTypeName="bool";qa.prototype.ValueBufferType=Array;qa.prototype.DefaultInterpolation=xn;qa.prototype.InterpolantFactoryMethodLinear=void 0;qa.prototype.InterpolantFactoryMethodSmooth=void 0;class Jh extends _i{}Jh.prototype.ValueTypeName="color";class Ga extends _i{}Ga.prototype.ValueTypeName="number";class nu extends En{constructor(t,e,i,a){super(t,e,i,a)}interpolate_(t,e,i,a){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(i-e)/(a-e);let h=t*o;for(let l=h+o;h!==l;h+=4)Ki.slerpFlat(n,0,r,h-o,r,h,c);return n}}class Va extends _i{InterpolantFactoryMethodLinear(t){return new nu(this.times,this.values,this.getValueSize(),t)}}Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;class Ka extends _i{constructor(t,e,i){super(t,e,i)}}Ka.prototype.ValueTypeName="string";Ka.prototype.ValueBufferType=Array;Ka.prototype.DefaultInterpolation=xn;Ka.prototype.InterpolantFactoryMethodLinear=void 0;Ka.prototype.InterpolantFactoryMethodSmooth=void 0;class Wa extends _i{}Wa.prototype.ValueTypeName="vector";class su{constructor(t="",e=-1,i=[],a=jl){this.name=t,this.tracks=i,this.duration=e,this.blendMode=a,this.uuid=pi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,a=1/(t.fps||1);for(let r=0,o=i.length;r!==o;++r)e.push(ou(i[r]).scale(a));const n=new this(t.name,t.duration,e,t.blendMode);return n.uuid=t.uuid,n}static toJSON(t){const e=[],i=t.tracks,a={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let n=0,r=i.length;n!==r;++n)e.push(_i.toJSON(i[n]));return a}static CreateFromMorphTargetSequence(t,e,i,a){const n=e.length,r=[];for(let o=0;o<n;o++){let c=[],h=[];c.push((o+n-1)%n,o,(o+1)%n),h.push(0,1,0);const l=tu(c);c=Mc(c,1,l),h=Mc(h,1,l),!a&&c[0]===0&&(c.push(n),h.push(h[0])),r.push(new Ga(".morphTargetInfluences["+e[o].name+"]",c,h).scale(1/i))}return new this(t,-1,r)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const a=t;i=a.geometry&&a.geometry.animations||a.animations}for(let a=0;a<i.length;a++)if(i[a].name===e)return i[a];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const a={},n=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const h=t[o],l=h.name.match(n);if(l&&l.length>1){const d=l[1];let f=a[d];f||(a[d]=f=[]),f.push(h)}}const r=[];for(const o in a)r.push(this.CreateFromMorphTargetSequence(o,a[o],e,i));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(d,f,p,m,g){if(p.length!==0){const b=[],u=[];Qh(p,b,u,m),b.length!==0&&g.push(new d(f,b,u))}},a=[],n=t.name||"default",r=t.fps||30,o=t.blendMode;let c=t.length||-1;const h=t.hierarchy||[];for(let d=0;d<h.length;d++){const f=h[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)p[f[m].morphTargets[g]]=-1;for(const g in p){const b=[],u=[];for(let M=0;M!==f[m].morphTargets.length;++M){const v=f[m];b.push(v.time),u.push(v.morphTarget===g?1:0)}a.push(new Ga(".morphTargetInfluence["+g+"]",b,u))}c=p.length*r}else{const p=".bones["+e[d].name+"]";i(Wa,p+".position",f,"pos",a),i(Va,p+".quaternion",f,"rot",a),i(Wa,p+".scale",f,"scl",a)}}return a.length===0?null:new this(n,c,a,o)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,a=t.length;i!==a;++i){const n=this.tracks[i];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function ru(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ga;case"vector":case"vector2":case"vector3":case"vector4":return Wa;case"color":return Jh;case"quaternion":return Va;case"bool":case"boolean":return qa;case"string":return Ka}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ou(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=ru(s.type);if(s.times===void 0){const e=[],i=[];Qh(s.keys,e,i,"value"),s.times=e,s.values=i}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Yi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class cu{constructor(t,e,i){const a=this;let n=!1,r=0,o=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){o++,n===!1&&a.onStart!==void 0&&a.onStart(l,r,o),n=!0},this.itemEnd=function(l){r++,a.onProgress!==void 0&&a.onProgress(l,r,o),r===o&&(n=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(l){a.onError!==void 0&&a.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return h.push(l,d),this},this.removeHandler=function(l){const d=h.indexOf(l);return d!==-1&&h.splice(d,2),this},this.getHandler=function(l){for(let d=0,f=h.length;d<f;d+=2){const p=h[d],m=h[d+1];if(p.global&&(p.lastIndex=0),p.test(l))return m}return null}}}const hu=new cu;class Qa{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(a,n){i.load(t,a,e,n)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri={};class lu extends Error{constructor(t,e){super(t),this.response=e}}class Zh extends Qa{constructor(t){super(t)}load(t,e,i,a){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const n=Yi.get(t);if(n!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(n),this.manager.itemEnd(t)},0),n;if(Ri[t]!==void 0){Ri[t].push({onLoad:e,onProgress:i,onError:a});return}Ri[t]=[],Ri[t].push({onLoad:e,onProgress:i,onError:a});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(r).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const l=Ri[t],d=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0;let g=0;const b=new ReadableStream({start(u){M();function M(){d.read().then(({done:v,value:x})=>{if(v)u.close();else{g+=x.byteLength;const y=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let w=0,A=l.length;w<A;w++){const C=l[w];C.onProgress&&C.onProgress(y)}u.enqueue(x),M()}},v=>{u.error(v)})}}});return new Response(b)}else throw new lu(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,o));case"json":return h.json();default:if(o===void 0)return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return h.arrayBuffer().then(m=>p.decode(m))}}}).then(h=>{Yi.add(t,h);const l=Ri[t];delete Ri[t];for(let d=0,f=l.length;d<f;d++){const p=l[d];p.onLoad&&p.onLoad(h)}}).catch(h=>{const l=Ri[t];if(l===void 0)throw this.manager.itemError(t),h;delete Ri[t];for(let d=0,f=l.length;d<f;d++){const p=l[d];p.onError&&p.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class du extends Qa{constructor(t){super(t)}load(t,e,i,a){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const n=this,r=Yi.get(t);if(r!==void 0)return n.manager.itemStart(t),setTimeout(function(){e&&e(r),n.manager.itemEnd(t)},0),r;const o=_n("img");function c(){l(),Yi.add(t,this),e&&e(this),n.manager.itemEnd(t)}function h(d){l(),a&&a(d),n.manager.itemError(t),n.manager.itemEnd(t)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),n.manager.itemStart(t),o.src=t,o}}class $h extends Qa{constructor(t){super(t)}load(t,e,i,a){const n=new ye,r=new du(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){n.image=o,n.needsUpdate=!0,e!==void 0&&e(n)},i,a),n}}class wn extends re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uu extends wn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xs=new It,_c=new D,yc=new D;class Mo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Xs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xs),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class fu extends Mo{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Ha*2*t.angle*this.focus,a=this.mapSize.width/this.mapSize.height,n=t.distance||e.far;(i!==e.fov||a!==e.aspect||n!==e.far)&&(e.fov=i,e.aspect=a,e.far=n,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class tl extends wn{constructor(t,e,i=0,a=Math.PI/3,n=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.distance=i,this.angle=a,this.penumbra=n,this.decay=r,this.map=null,this.shadow=new fu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sc=new It,cn=new D,Ys=new D;class pu extends Mo{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,a=this.matrix,n=t.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),cn.setFromMatrixPosition(t.matrixWorld),i.position.copy(cn),Ys.copy(i.position),Ys.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ys),i.updateMatrixWorld(),a.makeTranslation(-cn.x,-cn.y,-cn.z),Sc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc)}}class Xi extends wn{constructor(t,e,i=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vs extends Hh{constructor(t=-1,e=1,i=1,a=-1,n=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=a,this.near=n,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,a,n,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let n=i-t,r=i+t,o=a+e,c=a-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=h*this.view.offsetX,r=n+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(n,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mu extends Mo{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class el extends wn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(re.DEFAULT_UP),this.updateMatrix(),this.target=new re,this.shadow=new mu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bu extends wn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gn{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let i=0,a=t.length;i<a;i++)e+=String.fromCharCode(t[i]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class gu extends Qa{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,a){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const n=this,r=Yi.get(t);if(r!==void 0){if(n.manager.itemStart(t),r.then){r.then(h=>{e&&e(h),n.manager.itemEnd(t)}).catch(h=>{a&&a(h)});return}return setTimeout(function(){e&&e(r),n.manager.itemEnd(t)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(n.options,{colorSpaceConversion:"none"}))}).then(function(h){return Yi.add(t,h),e&&e(h),n.manager.itemEnd(t),h}).catch(function(h){a&&a(h),Yi.remove(t),n.manager.itemError(t),n.manager.itemEnd(t)});Yi.add(t,c),n.manager.itemStart(t)}}class vu extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Tc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Tc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Tc(){return performance.now()}const _o="\\[\\]\\.:\\/",Mu=new RegExp("["+_o+"]","g"),yo="[^"+_o+"]",_u="[^"+_o.replace("\\.","")+"]",yu=/((?:WC+[\/:])*)/.source.replace("WC",yo),Su=/(WCOD+)?/.source.replace("WCOD",_u),Tu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo),Eu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo),wu=new RegExp("^"+yu+Su+Tu+Eu+"$"),Au=["material","materials","bones","map"];class Ru{constructor(t,e,i){const a=i||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,a)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=i.length;a!==n;++a)i[a].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class se{constructor(t,e,i){this.path=e,this.parsedPath=i||se.parseTrackName(e),this.node=se.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new se.Composite(t,e,i):new se(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mu,"")}static parseTrackName(t){const e=wu.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){const n=i.nodeName.substring(a+1);Au.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(n){for(let r=0;r<n.length;r++){const o=n[r];if(o.name===e||o.uuid===e)return o;const c=i(o.children);if(c)return c}return null},a=i(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)t[e++]=i[a]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let a=0,n=i.length;a!==n;++a)i[a]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,a=e.propertyName;let n=e.propertyIndex;if(t||(t=se.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}const r=t[a];if(r===void 0){const h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=n}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=Ru;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ec(s,t,e,i){const a=Cu(i);switch(e){case Sh:return s*t;case Eh:return s*t;case wh:return s*t*2;case ho:return s*t/a.components*a.byteLength;case lo:return s*t/a.components*a.byteLength;case Ah:return s*t*2/a.components*a.byteLength;case uo:return s*t*2/a.components*a.byteLength;case Th:return s*t*3/a.components*a.byteLength;case ei:return s*t*4/a.components*a.byteLength;case fo:return s*t*4/a.components*a.byteLength;case ss:case rs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case os:case cs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Tr:case wr:return Math.max(s,16)*Math.max(t,8)/4;case Sr:case Er:return Math.max(s,8)*Math.max(t,8)/2;case Ar:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Dr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Br:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ir:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case kr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Or:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hs:case Vr:case Wr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rh:case Xr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yr:case qr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cu(s){switch(s){case Ui:case Mh:return{byteLength:1,components:1};case vn:case _h:case gi:return{byteLength:2,components:1};case oo:case co:return{byteLength:2,components:4};case la:case ro:case ui:return{byteLength:4,components:1};case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:no}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=no);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function il(){let s=null,t=!1,e=null,i=null;function a(n,r){e(n,r),i=s.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(a),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(n){e=n},setContext:function(n){s=n}}}function Pu(s){const t=new WeakMap;function e(o,c){const h=o.array,l=o.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,l),o.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,h){const l=c.array,d=c.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,l);else{d.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<d.length;p++){const m=d[f],g=d[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,m=d.length;p<m;p++){const g=d[p];s.bufferSubData(h,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:a,remove:n,update:r}}var Nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ku=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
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
#endif`,zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vu=`#ifdef USE_IRIDESCENCE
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
#endif`,Wu=`#ifdef USE_BUMPMAP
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
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sf=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,_p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,Op=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,qp=`#define LAMBERT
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
}`,Kp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,Zp=`#define NORMAL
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
}`,$p=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,am=`#define TOON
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
}`,nm=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,cm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Nu,alphahash_pars_fragment:Du,alphamap_fragment:Lu,alphamap_pars_fragment:Bu,alphatest_fragment:Iu,alphatest_pars_fragment:Uu,aomap_fragment:ku,aomap_pars_fragment:Fu,batching_pars_vertex:Ou,batching_vertex:zu,begin_vertex:Hu,beginnormal_vertex:ju,bsdfs:Gu,iridescence_fragment:Vu,bumpmap_pars_fragment:Wu,clipping_planes_fragment:Xu,clipping_planes_pars_fragment:Yu,clipping_planes_pars_vertex:qu,clipping_planes_vertex:Ku,color_fragment:Qu,color_pars_fragment:Ju,color_pars_vertex:Zu,color_vertex:$u,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:af,displacementmap_pars_vertex:nf,displacementmap_vertex:sf,emissivemap_fragment:rf,emissivemap_pars_fragment:of,colorspace_fragment:cf,colorspace_pars_fragment:hf,envmap_fragment:lf,envmap_common_pars_fragment:df,envmap_pars_fragment:uf,envmap_pars_vertex:ff,envmap_physical_pars_fragment:Tf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:bf,fog_fragment:gf,fog_pars_fragment:vf,gradientmap_pars_fragment:xf,lightmap_pars_fragment:Mf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:yf,lights_pars_begin:Sf,lights_toon_fragment:Ef,lights_toon_pars_fragment:wf,lights_phong_fragment:Af,lights_phong_pars_fragment:Rf,lights_physical_fragment:Cf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Nf,lights_fragment_maps:Df,lights_fragment_end:Lf,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:kf,map_fragment:Ff,map_pars_fragment:Of,map_particle_fragment:zf,map_particle_pars_fragment:Hf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Vf,morphcolor_vertex:Wf,morphnormal_vertex:Xf,morphtarget_pars_vertex:Yf,morphtarget_vertex:qf,normal_fragment_begin:Kf,normal_fragment_maps:Qf,normal_pars_fragment:Jf,normal_pars_vertex:Zf,normal_vertex:$f,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:ap,iridescence_pars_fragment:np,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:op,project_vertex:cp,dithering_fragment:hp,dithering_pars_fragment:lp,roughnessmap_fragment:dp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:bp,skinbase_vertex:gp,skinning_pars_vertex:vp,skinning_vertex:xp,skinnormal_vertex:Mp,specularmap_fragment:_p,specularmap_pars_fragment:yp,tonemapping_fragment:Sp,tonemapping_pars_fragment:Tp,transmission_fragment:Ep,transmission_pars_fragment:wp,uv_pars_fragment:Ap,uv_pars_vertex:Rp,uv_vertex:Cp,worldpos_vertex:Pp,background_vert:Np,background_frag:Dp,backgroundCube_vert:Lp,backgroundCube_frag:Bp,cube_vert:Ip,cube_frag:Up,depth_vert:kp,depth_frag:Fp,distanceRGBA_vert:Op,distanceRGBA_frag:zp,equirect_vert:Hp,equirect_frag:jp,linedashed_vert:Gp,linedashed_frag:Vp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:Yp,meshlambert_frag:qp,meshmatcap_vert:Kp,meshmatcap_frag:Qp,meshnormal_vert:Jp,meshnormal_frag:Zp,meshphong_vert:$p,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:im,meshtoon_vert:am,meshtoon_frag:nm,points_vert:sm,points_frag:rm,shadow_vert:om,shadow_frag:cm,sprite_vert:hm,sprite_frag:lm},nt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},bi={basic:{uniforms:Ue([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ue([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new dt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ue([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ue([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ue([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new dt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ue([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ue([nt.points,nt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ue([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ue([nt.common,nt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ue([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ue([nt.sprite,nt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ue([nt.common,nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ue([nt.lights,nt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};bi.physical={uniforms:Ue([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const $n={r:0,b:0,g:0},ia=new xi,dm=new It;function um(s,t,e,i,a,n,r){const o=new dt(0);let c=n===!0?0:1,h,l,d=null,f=0,p=null;function m(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function g(v){let x=!1;const y=m(v);y===null?u(o,c):y&&y.isColor&&(u(y,1),x=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(v,x){const y=m(x);y&&(y.isCubeTexture||y.mapping===bs)?(l===void 0&&(l=new le(new Sn(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:ja(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(l)),ia.copy(x.backgroundRotation),ia.x*=-1,ia.y*=-1,ia.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ia.y*=-1,ia.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(ia)),l.material.toneMapped=Wt.getTransfer(y.colorSpace)!==ae,(d!==y||f!==y.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=y,f=y.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new le(new Tn(2,2),new _e({name:"BackgroundMaterial",uniforms:ja(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Wt.getTransfer(y.colorSpace)!==ae,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,p=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function u(v,x){v.getRGB($n,zh(s)),i.buffers.color.setClear($n.r,$n.g,$n.b,x,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),c=x,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(o,c)},render:g,addToRenderList:b,dispose:M}}function fm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},a=f(null);let n=a,r=!1;function o(_,R,k,U,X){let G=!1;const H=d(U,k,R);n!==H&&(n=H,h(n.object)),G=p(_,U,k,X),G&&m(_,U,k,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,x(_,R,k,U),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return s.createVertexArray()}function h(_){return s.bindVertexArray(_)}function l(_){return s.deleteVertexArray(_)}function d(_,R,k){const U=k.wireframe===!0;let X=i[_.id];X===void 0&&(X={},i[_.id]=X);let G=X[R.id];G===void 0&&(G={},X[R.id]=G);let H=G[U];return H===void 0&&(H=f(c()),G[U]=H),H}function f(_){const R=[],k=[],U=[];for(let X=0;X<e;X++)R[X]=0,k[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:U,object:_,attributes:{},index:null}}function p(_,R,k,U){const X=n.attributes,G=R.attributes;let H=0;const J=k.getAttributes();for(const j in J)if(J[j].location>=0){const it=X[j];let ut=G[j];if(ut===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;H++}return n.attributesNum!==H||n.index!==U}function m(_,R,k,U){const X={},G=R.attributes;let H=0;const J=k.getAttributes();for(const j in J)if(J[j].location>=0){let it=G[j];it===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(it=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(it=_.instanceColor));const ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),X[j]=ut,H++}n.attributes=X,n.attributesNum=H,n.index=U}function g(){const _=n.newAttributes;for(let R=0,k=_.length;R<k;R++)_[R]=0}function b(_){u(_,0)}function u(_,R){const k=n.newAttributes,U=n.enabledAttributes,X=n.attributeDivisors;k[_]=1,U[_]===0&&(s.enableVertexAttribArray(_),U[_]=1),X[_]!==R&&(s.vertexAttribDivisor(_,R),X[_]=R)}function M(){const _=n.newAttributes,R=n.enabledAttributes;for(let k=0,U=R.length;k<U;k++)R[k]!==_[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function v(_,R,k,U,X,G,H){H===!0?s.vertexAttribIPointer(_,R,k,X,G):s.vertexAttribPointer(_,R,k,U,X,G)}function x(_,R,k,U){g();const X=U.attributes,G=k.getAttributes(),H=R.defaultAttributeValues;for(const J in G){const j=G[J];if(j.location>=0){let W=X[J];if(W===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),W!==void 0){const it=W.normalized,ut=W.itemSize,wt=t.get(W);if(wt===void 0)continue;const $t=wt.buffer,Y=wt.type,at=wt.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||W.gpuType===ro;if(W.isInterleavedBufferAttribute){const ot=W.data,Rt=ot.stride,Lt=W.offset;if(ot.isInstancedInterleavedBuffer){for(let jt=0;jt<j.locationSize;jt++)u(j.location+jt,ot.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let jt=0;jt<j.locationSize;jt++)b(j.location+jt);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let jt=0;jt<j.locationSize;jt++)v(j.location+jt,ut/j.locationSize,Y,it,Rt*at,(Lt+ut/j.locationSize*jt)*at,vt)}else{if(W.isInstancedBufferAttribute){for(let ot=0;ot<j.locationSize;ot++)u(j.location+ot,W.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ot=0;ot<j.locationSize;ot++)b(j.location+ot);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let ot=0;ot<j.locationSize;ot++)v(j.location+ot,ut/j.locationSize,Y,it,ut*at,ut/j.locationSize*ot*at,vt)}}else if(H!==void 0){const it=H[J];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(j.location,it);break;case 3:s.vertexAttrib3fv(j.location,it);break;case 4:s.vertexAttrib4fv(j.location,it);break;default:s.vertexAttrib1fv(j.location,it)}}}}M()}function y(){C();for(const _ in i){const R=i[_];for(const k in R){const U=R[k];for(const X in U)l(U[X].object),delete U[X];delete R[k]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const R=i[_.id];for(const k in R){const U=R[k];for(const X in U)l(U[X].object),delete U[X];delete R[k]}delete i[_.id]}function A(_){for(const R in i){const k=i[R];if(k[_.id]===void 0)continue;const U=k[_.id];for(const X in U)l(U[X].object),delete U[X];delete k[_.id]}}function C(){S(),r=!0,n!==a&&(n=a,h(n.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:b,disableUnusedAttributes:M}}function pm(s,t,e){let i;function a(h){i=h}function n(h,l){s.drawArrays(i,h,l),e.update(l,i,1)}function r(h,l,d){d!==0&&(s.drawArraysInstanced(i,h,l,d),e.update(l,i,d))}function o(h,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,d);let p=0;for(let m=0;m<d;m++)p+=l[m];e.update(p,i,1)}function c(h,l,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)r(h[m],l[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,d);let m=0;for(let g=0;g<d;g++)m+=l[g]*f[g];e.update(m,i,1)}}this.setMode=a,this.render=n,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mm(s,t,e,i){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");a=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(A){return!(A!==ei&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ui&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ui&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),b=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:b,maxAttributes:u,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:y,maxSamples:w}}function bm(s){const t=this;let e=null,i=0,a=!1,n=!1;const r=new ra,o=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||a;return a=f,i=d.length,p},this.beginShadows=function(){n=!0,l(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,f){e=l(d,f,0)},this.setState=function(d,f,p){const m=d.clippingPlanes,g=d.clipIntersection,b=d.clipShadows,u=s.get(d);if(!a||m===null||m.length===0||n&&!b)n?l(null):h();else{const M=n?0:i,v=M*4;let x=u.clippingState||null;c.value=x,x=l(m,f,v,p);for(let y=0;y!==v;++y)x[y]=e[y];u.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(d,f,p,m){const g=d!==null?d.length:0;let b=null;if(g!==0){if(b=c.value,m!==!0||b===null){const u=p+g*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(b===null||b.length<u)&&(b=new Float32Array(u));for(let v=0,x=p;v!==g;++v,x+=4)r.copy(d[v]).applyMatrix4(M,o),r.normal.toArray(b,x),b[x+3]=r.constant}c.value=b,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,b}}function gm(s){let t=new WeakMap;function e(r,o){return o===_r?r.mapping=ka:o===yr&&(r.mapping=Fa),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===_r||o===yr)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const h=new zd(c.height);return h.fromEquirectangularTexture(s,r),t.set(r,h),r.addEventListener("dispose",a),e(h.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function n(){t=new WeakMap}return{get:i,dispose:n}}const Na=4,wc=[.125,.215,.35,.446,.526,.582],ha=20,qs=new vs,Ac=new dt;let Ks=null,Qs=0,Js=0,Zs=!1;const oa=(1+Math.sqrt(5))/2,wa=1/oa,Rc=[new D(-oa,wa,0),new D(oa,wa,0),new D(-wa,0,oa),new D(wa,0,oa),new D(0,oa,-wa),new D(0,oa,wa),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class to{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,a=100){Ks=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),Js=this._renderer.getActiveMipmapLevel(),Zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const n=this._allocateTargets();return n.depthBuffer=!0,this._sceneToCubeUV(t,i,a,n),e>0&&this._blur(n,0,0,e),this._applyPMREM(n),this._cleanup(n),n}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ks,Qs,Js),this._renderer.xr.enabled=Zs,t.scissorTest=!1,ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ka||t.mapping===Fa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ks=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),Js=this._renderer.getActiveMipmapLevel(),Zs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:gi,format:ei,colorSpace:Ht,depthBuffer:!1},a=Cc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cc(t,e,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(n)),this._blurMaterial=xm(n,t,e)}return a}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,qs)}_sceneToCubeUV(t,e,i,a){const o=new Fe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,f=l.toneMapping;l.getClearColor(Ac),l.toneMapping=qi,l.autoClear=!1;const p=new Oe({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),m=new le(new Sn,p);let g=!1;const b=t.background;b?b.isColor&&(p.color.copy(b),t.background=null,g=!0):(p.color.copy(Ac),g=!0);for(let u=0;u<6;u++){const M=u%3;M===0?(o.up.set(0,c[u],0),o.lookAt(h[u],0,0)):M===1?(o.up.set(0,0,c[u]),o.lookAt(0,h[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,h[u]));const v=this._cubeSize;ts(a,M*v,u>2?v:0,v,v),l.setRenderTarget(a),g&&l.render(m,o),l.render(t,o)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=f,l.autoClear=d,t.background=b}_textureToCubeUV(t,e){const i=this._renderer,a=t.mapping===ka||t.mapping===Fa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const n=a?this._cubemapMaterial:this._equirectMaterial,r=new le(this._lodPlanes[0],n),o=n.uniforms;o.envMap.value=t;const c=this._cubeSize;ts(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(r,qs)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let n=1;n<a;n++){const r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),o=Rc[(a-n-1)%Rc.length];this._blur(t,n-1,n,r,o)}e.autoClear=i}_blur(t,e,i,a,n){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,a,"latitudinal",n),this._halfBlur(r,t,i,i,a,"longitudinal",n)}_halfBlur(t,e,i,a,n,r,o){const c=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new le(this._lodPlanes[a],h),f=h.uniforms,p=this._sizeLods[i]-1,m=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*ha-1),g=n/m,b=isFinite(n)?1+Math.floor(l*g):ha;b>ha&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${ha}`);const u=[];let M=0;for(let A=0;A<ha;++A){const C=A/g,S=Math.exp(-C*C/2);u.push(S),A===0?M+=S:A<b&&(M+=2*S)}for(let A=0;A<u.length;A++)u[A]=u[A]/M;f.envMap.value=t.texture,f.samples.value=b,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;const x=this._sizeLods[a],y=3*x*(a>v-Na?a-v+Na:0),w=4*(this._cubeSize-x);ts(e,y,w,3*x,2*x),c.setRenderTarget(e),c.render(d,qs)}}function vm(s){const t=[],e=[],i=[];let a=s;const n=s-Na+1+wc.length;for(let r=0;r<n;r++){const o=Math.pow(2,a);e.push(o);let c=1/o;r>s-Na?c=wc[r-s+Na-1]:r===0&&(c=0),i.push(c);const h=1/(o-2),l=-h,d=1+h,f=[l,l,d,l,d,d,l,l,d,d,l,d],p=6,m=6,g=3,b=2,u=1,M=new Float32Array(g*m*p),v=new Float32Array(b*m*p),x=new Float32Array(u*m*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,C=w>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];M.set(S,g*m*w),v.set(f,b*m*w);const _=[w,w,w,w,w,w];x.set(_,u*m*w)}const y=new ni;y.setAttribute("position",new we(M,g)),y.setAttribute("uv",new we(v,b)),y.setAttribute("faceIndex",new we(x,u)),t.push(y),a>Na&&a--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Cc(s,t,e){const i=new ii(s,t,e);return i.texture.mapping=bs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ts(s,t,e,i,a){s.viewport.set(t,e,i,a),s.scissor.set(t,e,i,a)}function xm(s,t,e){const i=new Float32Array(ha),a=new D(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:ha,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:So(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Pc(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:So(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Nc(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:So(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function So(){return`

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
	`}function Mm(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,h=c===_r||c===yr,l=c===ka||c===Fa;if(h||l){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new to(s)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return h&&p&&p.height>0||l&&p&&a(p)?(e===null&&(e=new to(s)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",n),d.texture):null}}}return o}function a(o){let c=0;const h=6;for(let l=0;l<h;l++)o[l]!==void 0&&c++;return c===h}function n(o){const c=o.target;c.removeEventListener("dispose",n);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function _m(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(i)}return t[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const a=e(i);return a===null&&Ca("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function ym(s,t,e,i){const a={},n=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete a[f.id];const p=n.get(f);p&&(t.remove(p),n.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return a[f.id]===!0||(f.addEventListener("dispose",r),a[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function h(d){const f=[],p=d.index,m=d.attributes.position;let g=0;if(p!==null){const M=p.array;g=p.version;for(let v=0,x=M.length;v<x;v+=3){const y=M[v+0],w=M[v+1],A=M[v+2];f.push(y,w,w,A,A,y)}}else if(m!==void 0){const M=m.array;g=m.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const y=v+0,w=v+1,A=v+2;f.push(y,w,w,A,A,y)}}else return;const b=new(Lh(f)?Oh:Fh)(f,1);b.version=g;const u=n.get(d);u&&t.remove(u),n.set(d,b)}function l(d){const f=n.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&h(d)}else h(d);return n.get(d)}return{get:o,update:c,getWireframeAttribute:l}}function Sm(s,t,e){let i;function a(f){i=f}let n,r;function o(f){n=f.type,r=f.bytesPerElement}function c(f,p){s.drawElements(i,p,n,f*r),e.update(p,i,1)}function h(f,p,m){m!==0&&(s.drawElementsInstanced(i,p,n,f*r,m),e.update(p,i,m))}function l(f,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,n,f,0,m);let b=0;for(let u=0;u<m;u++)b+=p[u];e.update(b,i,1)}function d(f,p,m,g){if(m===0)return;const b=t.get("WEBGL_multi_draw");if(b===null)for(let u=0;u<f.length;u++)h(f[u]/r,p[u],g[u]);else{b.multiDrawElementsInstancedWEBGL(i,p,0,n,f,0,g,0,m);let u=0;for(let M=0;M<m;M++)u+=p[M]*g[M];e.update(u,i,1)}}this.setMode=a,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function Tm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(n/3);break;case s.LINES:e.lines+=o*(n/2);break;case s.LINE_STRIP:e.lines+=o*(n-1);break;case s.LINE_LOOP:e.lines+=o*n;break;case s.POINTS:e.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:i}}function Em(s,t,e){const i=new WeakMap,a=new Ut;function n(r,o,c){const h=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let _=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",_)};var p=_;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let y=o.attributes.position.count*x,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*w*4*d),C=new Ih(A,y,w,d);C.type=ui,C.needsUpdate=!0;const S=x*4;for(let R=0;R<d;R++){const k=u[R],U=M[R],X=v[R],G=y*w*4*R;for(let H=0;H<k.count;H++){const J=H*S;m===!0&&(a.fromBufferAttribute(k,H),A[G+J+0]=a.x,A[G+J+1]=a.y,A[G+J+2]=a.z,A[G+J+3]=0),g===!0&&(a.fromBufferAttribute(U,H),A[G+J+4]=a.x,A[G+J+5]=a.y,A[G+J+6]=a.z,A[G+J+7]=0),b===!0&&(a.fromBufferAttribute(X,H),A[G+J+8]=a.x,A[G+J+9]=a.y,A[G+J+10]=a.z,A[G+J+11]=X.itemSize===4?a.w:1)}}f={count:d,texture:C,size:new Ct(y,w)},i.set(o,f),o.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];const g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:n}}function wm(s,t,e,i){let a=new WeakMap;function n(c){const h=i.render.frame,l=c.geometry,d=t.get(c,l);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function r(){a=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:n,dispose:r}}const al=new ye,Dc=new qh(1,1),nl=new Ih,sl=new Ed,rl=new jh,Lc=[],Bc=[],Ic=new Float32Array(16),Uc=new Float32Array(9),kc=new Float32Array(4);function Ja(s,t,e){const i=s[0];if(i<=0||i>0)return s;const a=t*e;let n=Lc[a];if(n===void 0&&(n=new Float32Array(a),Lc[a]=n),t!==0){i.toArray(n,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(n,o)}return n}function Se(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function xs(s,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function Nm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Se(e,i))return;kc.set(i),s.uniformMatrix2fv(this.addr,!1,kc),Te(e,i)}}function Dm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Se(e,i))return;Uc.set(i),s.uniformMatrix3fv(this.addr,!1,Uc),Te(e,i)}}function Lm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Se(e,i))return;Ic.set(i),s.uniformMatrix4fv(this.addr,!1,Ic),Te(e,i)}}function Bm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function Fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function jm(s,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a);let n;this.type===s.SAMPLER_2D_SHADOW?(Dc.compareFunction=Dh,n=Dc):n=al,e.setTexture2D(t||n,a)}function Gm(s,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(t||sl,a)}function Vm(s,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),e.setTextureCube(t||rl,a)}function Wm(s,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(s.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(t||nl,a)}function Xm(s){switch(s){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Nm;case 35675:return Dm;case 35676:return Lm;case 5124:case 35670:return Bm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return km;case 5125:return Fm;case 36294:return Om;case 36295:return zm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}function Ym(s,t){s.uniform1fv(this.addr,t)}function qm(s,t){const e=Ja(t,this.size,2);s.uniform2fv(this.addr,e)}function Km(s,t){const e=Ja(t,this.size,3);s.uniform3fv(this.addr,e)}function Qm(s,t){const e=Ja(t,this.size,4);s.uniform4fv(this.addr,e)}function Jm(s,t){const e=Ja(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zm(s,t){const e=Ja(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function $m(s,t){const e=Ja(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tb(s,t){s.uniform1iv(this.addr,t)}function eb(s,t){s.uniform2iv(this.addr,t)}function ib(s,t){s.uniform3iv(this.addr,t)}function ab(s,t){s.uniform4iv(this.addr,t)}function nb(s,t){s.uniform1uiv(this.addr,t)}function sb(s,t){s.uniform2uiv(this.addr,t)}function rb(s,t){s.uniform3uiv(this.addr,t)}function ob(s,t){s.uniform4uiv(this.addr,t)}function cb(s,t,e){const i=this.cache,a=t.length,n=xs(e,a);Se(i,n)||(s.uniform1iv(this.addr,n),Te(i,n));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||al,n[r])}function hb(s,t,e){const i=this.cache,a=t.length,n=xs(e,a);Se(i,n)||(s.uniform1iv(this.addr,n),Te(i,n));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||sl,n[r])}function lb(s,t,e){const i=this.cache,a=t.length,n=xs(e,a);Se(i,n)||(s.uniform1iv(this.addr,n),Te(i,n));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||rl,n[r])}function db(s,t,e){const i=this.cache,a=t.length,n=xs(e,a);Se(i,n)||(s.uniform1iv(this.addr,n),Te(i,n));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||nl,n[r])}function ub(s){switch(s){case 5126:return Ym;case 35664:return qm;case 35665:return Km;case 35666:return Qm;case 35674:return Jm;case 35675:return Zm;case 35676:return $m;case 5124:case 35670:return tb;case 35667:case 35671:return eb;case 35668:case 35672:return ib;case 35669:case 35673:return ab;case 5125:return nb;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return db}}class fb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}}class pb{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ub(e.type)}}class mb{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const a=this.seq;for(let n=0,r=a.length;n!==r;++n){const o=a[n];o.setValue(t,e[o.id],i)}}}const $s=/(\w+)(\])?(\[|\.)?/g;function Fc(s,t){s.seq.push(t),s.map[t.id]=t}function bb(s,t,e){const i=s.name,a=i.length;for($s.lastIndex=0;;){const n=$s.exec(i),r=$s.lastIndex;let o=n[1];const c=n[2]==="]",h=n[3];if(c&&(o=o|0),h===void 0||h==="["&&r+2===a){Fc(e,h===void 0?new fb(o,s,t):new pb(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new mb(o),Fc(e,d)),e=d}}}class ls{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const n=t.getActiveUniform(e,a),r=t.getUniformLocation(e,n.name);bb(n,r,this)}}setValue(t,e,i,a){const n=this.map[e];n!==void 0&&n.setValue(t,i,a)}setOptional(t,e,i){const a=e[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,e,i,a){for(let n=0,r=e.length;n!==r;++n){const o=e[n],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,a)}}static seqWithValue(t,e){const i=[];for(let a=0,n=t.length;a!==n;++a){const r=t[a];r.id in e&&i.push(r)}return i}}function Oc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const gb=37297;let vb=0;function xb(s,t){const e=s.split(`
`),i=[],a=Math.max(t-6,0),n=Math.min(t+6,e.length);for(let r=a;r<n;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const zc=new Ft;function Mb(s){Wt._getMatrix(zc,Wt.workingColorSpace,s);const t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case us:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=s.getShaderInfoLog(t).trim();if(i&&a==="")return"";const n=/ERROR: 0:(\d+)/.exec(a);if(n){const r=parseInt(n[1]);return e.toUpperCase()+`

`+a+`

`+xb(s.getShaderSource(t),r)}else return a}function _b(s,t){const e=Mb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yb(s,t){let e;switch(t){case fh:e="Linear";break;case ph:e="Reinhard";break;case mh:e="Cineon";break;case so:e="ACESFilmic";break;case bh:e="AgX";break;case gh:e="Neutral";break;case zl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const es=new D;function Sb(){Wt.getLuminanceCoefficients(es);const s=es.x.toFixed(4),t=es.y.toFixed(4),e=es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pn).join(`
`)}function Eb(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function wb(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const n=s.getActiveAttrib(t,a),r=n.name;let o=1;n.type===s.FLOAT_MAT2&&(o=2),n.type===s.FLOAT_MAT3&&(o=3),n.type===s.FLOAT_MAT4&&(o=4),e[r]={type:n.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function pn(s){return s!==""}function jc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function eo(s){return s.replace(Ab,Cb)}const Rb=new Map;function Cb(s,t){let e=zt[t];if(e===void 0){const i=Rb.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return eo(e)}const Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(s){return s.replace(Pb,Nb)}function Nb(s,t,e,i){let a="";for(let n=parseInt(t);n<parseInt(e);n++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Wc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Db(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function Lb(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ka:case Fa:t="ENVMAP_TYPE_CUBE";break;case bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bb(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Fa:t="ENVMAP_MODE_REFRACTION";break}return t}function Ib(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case uh:t="ENVMAP_BLENDING_MULTIPLY";break;case Fl:t="ENVMAP_BLENDING_MIX";break;case Ol:t="ENVMAP_BLENDING_ADD";break}return t}function Ub(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function kb(s,t,e,i){const a=s.getContext(),n=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Db(e),h=Lb(e),l=Bb(e),d=Ib(e),f=Ub(e),p=Tb(e),m=Eb(n),g=a.createProgram();let b,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pn).join(`
`),b.length>0&&(b+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pn).join(`
`),u.length>0&&(u+=`
`)):(b=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pn).join(`
`),u=[Wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?zt.tonemapping_pars_fragment:"",e.toneMapping!==qi?yb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,_b("linearToOutputTexel",e.outputColorSpace),Sb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pn).join(`
`)),r=eo(r),r=jc(r,e),r=Gc(r,e),o=eo(o),o=jc(o,e),o=Gc(o,e),r=Vc(r),o=Vc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,u=["#define varying in",e.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const v=M+b+r,x=M+u+o,y=Oc(a,a.VERTEX_SHADER,v),w=Oc(a,a.FRAGMENT_SHADER,x);a.attachShader(g,y),a.attachShader(g,w),e.index0AttributeName!==void 0?a.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function A(R){if(s.debug.checkShaderErrors){const k=a.getProgramInfoLog(g).trim(),U=a.getShaderInfoLog(y).trim(),X=a.getShaderInfoLog(w).trim();let G=!0,H=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,g,y,w);else{const J=Hc(a,y,"vertex"),j=Hc(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+J+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||X==="")&&(H=!1);H&&(R.diagnostics={runnable:G,programLog:k,vertexShader:{log:U,prefix:b},fragmentShader:{log:X,prefix:u}})}a.deleteShader(y),a.deleteShader(w),C=new ls(a,g),S=wb(a,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=a.getProgramParameter(g,gb)),_},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let Fb=0;class Ob{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(e),n=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new zb(t),e.set(t,i)),i}}class zb{constructor(t){this.id=Fb++,this.code=t,this.usedTimes=0}}function Hb(s,t,e,i,a,n,r){const o=new Uh,c=new Ob,h=new Set,l=[],d=a.logarithmicDepthBuffer,f=a.vertexTextures;let p=a.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return h.add(S),S===0?"uv":`uv${S}`}function b(S,_,R,k,U){const X=k.fog,G=U.geometry,H=S.isMeshStandardMaterial?k.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),j=J&&J.mapping===bs?J.image.height:null,W=m[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const it=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ut=it!==void 0?it.length:0;let wt=0;G.morphAttributes.position!==void 0&&(wt=1),G.morphAttributes.normal!==void 0&&(wt=2),G.morphAttributes.color!==void 0&&(wt=3);let $t,Y,at,vt;if(W){const ie=bi[W];$t=ie.vertexShader,Y=ie.fragmentShader}else $t=S.vertexShader,Y=S.fragmentShader,c.update(S),at=c.getVertexShaderID(S),vt=c.getFragmentShaderID(S);const ot=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),Lt=U.isInstancedMesh===!0,jt=U.isBatchedMesh===!0,de=!!S.map,Kt=!!S.matcap,pe=!!J,N=!!S.aoMap,Ye=!!S.lightMap,Xt=!!S.bumpMap,Yt=!!S.normalMap,yt=!!S.displacementMap,ce=!!S.emissiveMap,_t=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,F=S.clearcoat>0,K=S.dispersion>0,Z=S.iridescence>0,q=S.sheen>0,xt=S.transmission>0,ct=T&&!!S.anisotropyMap,pt=F&&!!S.clearcoatMap,Qt=F&&!!S.clearcoatNormalMap,et=F&&!!S.clearcoatRoughnessMap,mt=Z&&!!S.iridescenceMap,At=Z&&!!S.iridescenceThicknessMap,Nt=q&&!!S.sheenColorMap,bt=q&&!!S.sheenRoughnessMap,qt=!!S.specularMap,Ot=!!S.specularColorMap,oe=!!S.specularIntensityMap,L=xt&&!!S.transmissionMap,st=xt&&!!S.thicknessMap,V=!!S.gradientMap,Q=!!S.alphaMap,lt=S.alphaTest>0,ht=!!S.alphaHash,kt=!!S.extensions;let ue=qi;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ue=s.toneMapping);const Ce={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:Y,defines:S.defines,customVertexShaderID:at,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:jt,batchingColor:jt&&U._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&U.instanceColor!==null,instancingMorph:Lt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ht,alphaToCoverage:!!S.alphaToCoverage,map:de,matcap:Kt,envMap:pe,envMapMode:pe&&J.mapping,envMapCubeUVHeight:j,aoMap:N,lightMap:Ye,bumpMap:Xt,normalMap:Yt,displacementMap:f&&yt,emissiveMap:ce,normalMapObjectSpace:Yt&&S.normalMapType===Wl,normalMapTangentSpace:Yt&&S.normalMapType===Nh,metalnessMap:_t,roughnessMap:P,anisotropy:T,anisotropyMap:ct,clearcoat:F,clearcoatMap:pt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:et,dispersion:K,iridescence:Z,iridescenceMap:mt,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Nt,sheenRoughnessMap:bt,specularMap:qt,specularColorMap:Ot,specularIntensityMap:oe,transmission:xt,transmissionMap:L,thicknessMap:st,gradientMap:V,opaque:S.transparent===!1&&S.blending===Da&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:lt,alphaHash:ht,combine:S.combine,mapUv:de&&g(S.map.channel),aoMapUv:N&&g(S.aoMap.channel),lightMapUv:Ye&&g(S.lightMap.channel),bumpMapUv:Xt&&g(S.bumpMap.channel),normalMapUv:Yt&&g(S.normalMap.channel),displacementMapUv:yt&&g(S.displacementMap.channel),emissiveMapUv:ce&&g(S.emissiveMap.channel),metalnessMapUv:_t&&g(S.metalnessMap.channel),roughnessMapUv:P&&g(S.roughnessMap.channel),anisotropyMapUv:ct&&g(S.anisotropyMap.channel),clearcoatMapUv:pt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:bt&&g(S.sheenRoughnessMap.channel),specularMapUv:qt&&g(S.specularMap.channel),specularColorMapUv:Ot&&g(S.specularColorMap.channel),specularIntensityMapUv:oe&&g(S.specularIntensityMap.channel),transmissionMapUv:L&&g(S.transmissionMap.channel),thicknessMapUv:st&&g(S.thicknessMap.channel),alphaMapUv:Q&&g(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Yt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(de||Q),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:de&&S.map.isVideoTexture===!0&&Wt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:ce&&S.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===xe,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ce.vertexUv1s=h.has(1),Ce.vertexUv2s=h.has(2),Ce.vertexUv3s=h.has(3),h.clear(),Ce}function u(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)_.push(R),_.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(_,S),v(_,S),_.push(s.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function M(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function v(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const _=m[S.type];let R;if(_){const k=bi[_];R=yn.clone(k.uniforms)}else R=S.uniforms;return R}function y(S,_){let R;for(let k=0,U=l.length;k<U;k++){const X=l[k];if(X.cacheKey===_){R=X,++R.usedTimes;break}}return R===void 0&&(R=new kb(s,_,S,n),l.push(R)),R}function w(S){if(--S.usedTimes===0){const _=l.indexOf(S);l[_]=l[l.length-1],l.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:b,getProgramCacheKey:u,getUniforms:x,acquireProgram:y,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:C}}function jb(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function a(r,o,c){s.get(r)[o]=c}function n(){s=new WeakMap}return{has:t,get:e,remove:i,update:a,dispose:n}}function Gb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yc(){const s=[];let t=0;const e=[],i=[],a=[];function n(){t=0,e.length=0,i.length=0,a.length=0}function r(d,f,p,m,g,b){let u=s[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:m,renderOrder:d.renderOrder,z:g,group:b},s[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=m,u.renderOrder=d.renderOrder,u.z=g,u.group=b),t++,u}function o(d,f,p,m,g,b){const u=r(d,f,p,m,g,b);p.transmission>0?i.push(u):p.transparent===!0?a.push(u):e.push(u)}function c(d,f,p,m,g,b){const u=r(d,f,p,m,g,b);p.transmission>0?i.unshift(u):p.transparent===!0?a.unshift(u):e.unshift(u)}function h(d,f){e.length>1&&e.sort(d||Gb),i.length>1&&i.sort(f||Xc),a.length>1&&a.sort(f||Xc)}function l(){for(let d=t,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:a,init:n,push:o,unshift:c,finish:l,sort:h}}function Vb(){let s=new WeakMap;function t(i,a){const n=s.get(i);let r;return n===void 0?(r=new Yc,s.set(i,[r])):a>=n.length?(r=new Yc,n.push(r)):r=n[a],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wb(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new dt};break;case"SpotLight":e={position:new D,direction:new D,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Xb(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Yb=0;function qb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kb(s){const t=new Wb,e=Xb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);const a=new D,n=new It,r=new It;function o(h){let l=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,g=0,b=0,u=0,M=0,v=0,x=0,y=0,w=0,A=0;h.sort(qb);for(let S=0,_=h.length;S<_;S++){const R=h[S],k=R.color,U=R.intensity,X=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=k.r*U,d+=k.g*U,f+=k.b*U;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],U);A++}else if(R.isDirectionalLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,j=e.get(R);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=H,p++}else if(R.isSpotLight){const H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(k).multiplyScalar(U),H.distance=X,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[g]=H;const J=R.shadow;if(R.map&&(i.spotLightMap[y]=R.map,y++,J.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[g]=J.matrix,R.castShadow){const j=e.get(R);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,i.spotShadow[g]=j,i.spotShadowMap[g]=G,x++}g++}else if(R.isRectAreaLight){const H=t.get(R);H.color.copy(k).multiplyScalar(U),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[b]=H,b++}else if(R.isPointLight){const H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const J=R.shadow,j=e.get(R);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=R.shadow.matrix,v++}i.point[m]=H,m++}else if(R.isHemisphereLight){const H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(U),H.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[u]=H,u++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=nt.LTC_FLOAT_1,i.rectAreaLTC2=nt.LTC_FLOAT_2):(i.rectAreaLTC1=nt.LTC_HALF_1,i.rectAreaLTC2=nt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=d,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==p||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==b||C.hemiLength!==u||C.numDirectionalShadows!==M||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==y||C.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=b,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+y-w,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,C.directionalLength=p,C.pointLength=m,C.spotLength=g,C.rectAreaLength=b,C.hemiLength=u,C.numDirectionalShadows=M,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=A,i.version=Yb++)}function c(h,l){let d=0,f=0,p=0,m=0,g=0;const b=l.matrixWorldInverse;for(let u=0,M=h.length;u<M;u++){const v=h[u];if(v.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(b),d++}else if(v.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(b),x.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(b),p++}else if(v.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(b),r.identity(),n.copy(v.matrixWorld),n.premultiply(b),r.extractRotation(n),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(b),f++}else if(v.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(b),g++}}}return{setup:o,setupView:c,state:i}}function qc(s){const t=new Kb(s),e=[],i=[];function a(l){h.camera=l,e.length=0,i.length=0}function n(l){e.push(l)}function r(l){i.push(l)}function o(){t.setup(e)}function c(l){t.setupView(e,l)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:c,pushLight:n,pushShadow:r}}function Qb(s){let t=new WeakMap;function e(a,n=0){const r=t.get(a);let o;return r===void 0?(o=new qc(s),t.set(a,[o])):n>=r.length?(o=new qc(s),r.push(o)):o=r[n],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`;function $b(s,t,e){let i=new vo;const a=new Ct,n=new Ct,r=new Ut,o=new Kh({depthPacking:Ph}),c=new Zd,h={},l=e.maxTextureSize,d={[mi]:De,[De]:mi,[xe]:xe},f=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Jb,fragmentShader:Zb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const m=new ni;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new le(m,f),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let u=this.type;this.render=function(w,A,C){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||w.length===0)return;const S=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Bi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=u!==Ci&&this.type===Ci,X=u===Ci&&this.type!==Ci;for(let G=0,H=w.length;G<H;G++){const J=w[G],j=J.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;a.copy(j.mapSize);const W=j.getFrameExtents();if(a.multiply(W),n.copy(j.mapSize),(a.x>l||a.y>l)&&(a.x>l&&(n.x=Math.floor(l/W.x),a.x=n.x*W.x,j.mapSize.x=n.x),a.y>l&&(n.y=Math.floor(l/W.y),a.y=n.y*W.y,j.mapSize.y=n.y)),j.map===null||U===!0||X===!0){const ut=this.type!==Ci?{minFilter:ze,magFilter:ze}:{};j.map!==null&&j.map.dispose(),j.map=new ii(a.x,a.y,ut),j.map.texture.name=J.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const it=j.getViewportCount();for(let ut=0;ut<it;ut++){const wt=j.getViewport(ut);r.set(n.x*wt.x,n.y*wt.y,n.x*wt.z,n.y*wt.w),k.viewport(r),j.updateMatrices(J,ut),i=j.getFrustum(),x(A,C,j.camera,J,this.type)}j.isPointLightShadow!==!0&&this.type===Ci&&M(j,C),j.needsUpdate=!1}u=this.type,b.needsUpdate=!1,s.setRenderTarget(S,_,R)};function M(w,A){const C=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ii(a.x,a.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(A,null,C,f,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(A,null,C,p,g,null)}function v(w,A,C,S){let _=null;const R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)_=R;else if(_=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=_.uuid,U=A.uuid;let X=h[k];X===void 0&&(X={},h[k]=X);let G=X[U];G===void 0&&(G=_.clone(),X[U]=G,A.addEventListener("dispose",y)),_=G}if(_.visible=A.visible,_.wireframe=A.wireframe,S===Ci?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:d[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const k=s.properties.get(_);k.light=C}return _}function x(w,A,C,S,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Ci)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const U=t.update(w),X=w.material;if(Array.isArray(X)){const G=U.groups;for(let H=0,J=G.length;H<J;H++){const j=G[H],W=X[j.materialIndex];if(W&&W.visible){const it=v(w,W,S,_);w.onBeforeShadow(s,w,A,C,U,it,j),s.renderBufferDirect(C,null,U,it,w,j),w.onAfterShadow(s,w,A,C,U,it,j)}}}else if(X.visible){const G=v(w,X,S,_);w.onBeforeShadow(s,w,A,C,U,G,null),s.renderBufferDirect(C,null,U,G,w,null),w.onAfterShadow(s,w,A,C,U,G,null)}}const k=w.children;for(let U=0,X=k.length;U<X;U++)x(k[U],A,C,S,_)}function y(w){w.target.removeEventListener("dispose",y);for(const C in h){const S=h[C],_=w.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const t0={[pr]:mr,[br]:xr,[gr]:Mr,[Ua]:vr,[mr]:pr,[xr]:br,[Mr]:gr,[vr]:Ua};function e0(s,t){function e(){let L=!1;const st=new Ut;let V=null;const Q=new Ut(0,0,0,0);return{setMask:function(lt){V!==lt&&!L&&(s.colorMask(lt,lt,lt,lt),V=lt)},setLocked:function(lt){L=lt},setClear:function(lt,ht,kt,ue,Ce){Ce===!0&&(lt*=ue,ht*=ue,kt*=ue),st.set(lt,ht,kt,ue),Q.equals(st)===!1&&(s.clearColor(lt,ht,kt,ue),Q.copy(st))},reset:function(){L=!1,V=null,Q.set(-1,0,0,0)}}}function i(){let L=!1,st=!1,V=null,Q=null,lt=null;return{setReversed:function(ht){if(st!==ht){const kt=t.get("EXT_clip_control");st?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const ue=lt;lt=null,this.setClear(ue)}st=ht},getReversed:function(){return st},setTest:function(ht){ht?ot(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(ht){V!==ht&&!L&&(s.depthMask(ht),V=ht)},setFunc:function(ht){if(st&&(ht=t0[ht]),Q!==ht){switch(ht){case pr:s.depthFunc(s.NEVER);break;case mr:s.depthFunc(s.ALWAYS);break;case br:s.depthFunc(s.LESS);break;case Ua:s.depthFunc(s.LEQUAL);break;case gr:s.depthFunc(s.EQUAL);break;case vr:s.depthFunc(s.GEQUAL);break;case xr:s.depthFunc(s.GREATER);break;case Mr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ht}},setLocked:function(ht){L=ht},setClear:function(ht){lt!==ht&&(st&&(ht=1-ht),s.clearDepth(ht),lt=ht)},reset:function(){L=!1,V=null,Q=null,lt=null,st=!1}}}function a(){let L=!1,st=null,V=null,Q=null,lt=null,ht=null,kt=null,ue=null,Ce=null;return{setTest:function(ie){L||(ie?ot(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(ie){st!==ie&&!L&&(s.stencilMask(ie),st=ie)},setFunc:function(ie,si,yi){(V!==ie||Q!==si||lt!==yi)&&(s.stencilFunc(ie,si,yi),V=ie,Q=si,lt=yi)},setOp:function(ie,si,yi){(ht!==ie||kt!==si||ue!==yi)&&(s.stencilOp(ie,si,yi),ht=ie,kt=si,ue=yi)},setLocked:function(ie){L=ie},setClear:function(ie){Ce!==ie&&(s.clearStencil(ie),Ce=ie)},reset:function(){L=!1,st=null,V=null,Q=null,lt=null,ht=null,kt=null,ue=null,Ce=null}}}const n=new e,r=new i,o=new a,c=new WeakMap,h=new WeakMap;let l={},d={},f=new WeakMap,p=[],m=null,g=!1,b=null,u=null,M=null,v=null,x=null,y=null,w=null,A=new dt(0,0,0),C=0,S=!1,_=null,R=null,k=null,U=null,X=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,J=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=J>=2);let W=null,it={};const ut=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),$t=new Ut().fromArray(ut),Y=new Ut().fromArray(wt);function at(L,st,V,Q){const lt=new Uint8Array(4),ht=s.createTexture();s.bindTexture(L,ht),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<V;kt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(st+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return ht}const vt={};vt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(Ua),Xt(!1),Yt(Do),ot(s.CULL_FACE),N(Bi);function ot(L){l[L]!==!0&&(s.enable(L),l[L]=!0)}function Rt(L){l[L]!==!1&&(s.disable(L),l[L]=!1)}function Lt(L,st){return d[L]!==st?(s.bindFramebuffer(L,st),d[L]=st,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=st),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=st),!0):!1}function jt(L,st){let V=p,Q=!1;if(L){V=f.get(st),V===void 0&&(V=[],f.set(st,V));const lt=L.textures;if(V.length!==lt.length||V[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,kt=lt.length;ht<kt;ht++)V[ht]=s.COLOR_ATTACHMENT0+ht;V.length=lt.length,Q=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,Q=!0);Q&&s.drawBuffers(V)}function de(L){return m!==L?(s.useProgram(L),m=L,!0):!1}const Kt={[ca]:s.FUNC_ADD,[_l]:s.FUNC_SUBTRACT,[yl]:s.FUNC_REVERSE_SUBTRACT};Kt[Sl]=s.MIN,Kt[Tl]=s.MAX;const pe={[El]:s.ZERO,[wl]:s.ONE,[Al]:s.SRC_COLOR,[ur]:s.SRC_ALPHA,[Ll]:s.SRC_ALPHA_SATURATE,[Nl]:s.DST_COLOR,[Cl]:s.DST_ALPHA,[Rl]:s.ONE_MINUS_SRC_COLOR,[fr]:s.ONE_MINUS_SRC_ALPHA,[Dl]:s.ONE_MINUS_DST_COLOR,[Pl]:s.ONE_MINUS_DST_ALPHA,[Bl]:s.CONSTANT_COLOR,[Il]:s.ONE_MINUS_CONSTANT_COLOR,[Ul]:s.CONSTANT_ALPHA,[kl]:s.ONE_MINUS_CONSTANT_ALPHA};function N(L,st,V,Q,lt,ht,kt,ue,Ce,ie){if(L===Bi){g===!0&&(Rt(s.BLEND),g=!1);return}if(g===!1&&(ot(s.BLEND),g=!0),L!==Ml){if(L!==b||ie!==S){if((u!==ca||x!==ca)&&(s.blendEquation(s.FUNC_ADD),u=ca,x=ca),ie)switch(L){case Da:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dr:s.blendFunc(s.ONE,s.ONE);break;case Lo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Da:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case dr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,v=null,y=null,w=null,A.set(0,0,0),C=0,b=L,S=ie}return}lt=lt||st,ht=ht||V,kt=kt||Q,(st!==u||lt!==x)&&(s.blendEquationSeparate(Kt[st],Kt[lt]),u=st,x=lt),(V!==M||Q!==v||ht!==y||kt!==w)&&(s.blendFuncSeparate(pe[V],pe[Q],pe[ht],pe[kt]),M=V,v=Q,y=ht,w=kt),(ue.equals(A)===!1||Ce!==C)&&(s.blendColor(ue.r,ue.g,ue.b,Ce),A.copy(ue),C=Ce),b=L,S=!1}function Ye(L,st){L.side===xe?Rt(s.CULL_FACE):ot(s.CULL_FACE);let V=L.side===De;st&&(V=!V),Xt(V),L.blending===Da&&L.transparent===!1?N(Bi):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),n.setMask(L.colorWrite);const Q=L.stencilWrite;o.setTest(Q),Q&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(L){_!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),_=L)}function Yt(L){L!==vl?(ot(s.CULL_FACE),L!==R&&(L===Do?s.cullFace(s.BACK):L===xl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),R=L}function yt(L){L!==k&&(H&&s.lineWidth(L),k=L)}function ce(L,st,V){L?(ot(s.POLYGON_OFFSET_FILL),(U!==st||X!==V)&&(s.polygonOffset(st,V),U=st,X=V)):Rt(s.POLYGON_OFFSET_FILL)}function _t(L){L?ot(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function P(L){L===void 0&&(L=s.TEXTURE0+G-1),W!==L&&(s.activeTexture(L),W=L)}function T(L,st,V){V===void 0&&(W===null?V=s.TEXTURE0+G-1:V=W);let Q=it[V];Q===void 0&&(Q={type:void 0,texture:void 0},it[V]=Q),(Q.type!==L||Q.texture!==st)&&(W!==V&&(s.activeTexture(V),W=V),s.bindTexture(L,st||vt[L]),Q.type=L,Q.texture=st)}function F(){const L=it[W];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Nt(L){$t.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),$t.copy(L))}function bt(L){Y.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function qt(L,st){let V=h.get(st);V===void 0&&(V=new WeakMap,h.set(st,V));let Q=V.get(L);Q===void 0&&(Q=s.getUniformBlockIndex(st,L.name),V.set(L,Q))}function Ot(L,st){const Q=h.get(st).get(L);c.get(st)!==Q&&(s.uniformBlockBinding(st,Q,L.__bindingPointIndex),c.set(st,Q))}function oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},W=null,it={},d={},f=new WeakMap,p=[],m=null,g=!1,b=null,u=null,M=null,v=null,x=null,y=null,w=null,A=new dt(0,0,0),C=0,S=!1,_=null,R=null,k=null,U=null,X=null,$t.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),n.reset(),r.reset(),o.reset()}return{buffers:{color:n,depth:r,stencil:o},enable:ot,disable:Rt,bindFramebuffer:Lt,drawBuffers:jt,useProgram:de,setBlending:N,setMaterial:Ye,setFlipSided:Xt,setCullFace:Yt,setLineWidth:yt,setPolygonOffset:ce,setScissorTest:_t,activeTexture:P,bindTexture:T,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:mt,texImage3D:At,updateUBOMapping:qt,uniformBlockBinding:Ot,texStorage2D:Qt,texStorage3D:et,texSubImage2D:q,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:Nt,viewport:bt,reset:oe}}function i0(s,t,e,i,a,n,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ct,l=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return p?new OffscreenCanvas(P,T):_n("canvas")}function g(P,T,F){let K=1;const Z=_t(P);if((Z.width>F||Z.height>F)&&(K=F/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(K*Z.width),xt=Math.floor(K*Z.height);d===void 0&&(d=m(q,xt));const ct=T?m(q,xt):d;return ct.width=q,ct.height=xt,ct.getContext("2d").drawImage(P,0,0,q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+xt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function b(P){return P.generateMipmaps}function u(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,T,F,K,Z=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=T;if(T===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),T===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),T===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),T===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),T===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),T===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),T===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),T===s.RGBA){const xt=Z?us:Wt.getTransfer(K);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=xt===ae?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(P,T){let F;return P?T===null||T===la||T===Oa?F=s.DEPTH24_STENCIL8:T===ui?F=s.DEPTH32F_STENCIL8:T===vn&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===la||T===Oa?F=s.DEPTH_COMPONENT24:T===ui?F=s.DEPTH_COMPONENT32F:T===vn&&(F=s.DEPTH_COMPONENT16),F}function y(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==ze&&P.minFilter!==Xe?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function w(P){const T=P.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&l.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),_(T)}function C(P){const T=i.get(P);if(T.__webglInit===void 0)return;const F=P.source,K=f.get(F);if(K){const Z=K[T.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(P),Object.keys(K).length===0&&f.delete(F)}i.remove(P)}function S(P){const T=i.get(P);s.deleteTexture(T.__webglTexture);const F=P.source,K=f.get(F);delete K[T.__cacheKey],r.memory.textures--}function _(P){const T=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let Z=0;Z<T.__webglFramebuffer[K].length;Z++)s.deleteFramebuffer(T.__webglFramebuffer[K][Z]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const F=P.textures;for(let K=0,Z=F.length;K<Z;K++){const q=i.get(F[K]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(F[K])}i.remove(P)}let R=0;function k(){R=0}function U(){const P=R;return P>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+a.maxTextures),R+=1,P}function X(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function G(P,T){const F=i.get(P);if(P.isVideoTexture&&yt(P),P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,P,T);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+T)}function H(P,T){const F=i.get(P);if(P.version>0&&F.__version!==P.version){Y(F,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+T)}function J(P,T){const F=i.get(P);if(P.version>0&&F.__version!==P.version){Y(F,P,T);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+T)}function j(P,T){const F=i.get(P);if(P.version>0&&F.__version!==P.version){at(F,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+T)}const W={[fi]:s.REPEAT,[ke]:s.CLAMP_TO_EDGE,[ds]:s.MIRRORED_REPEAT},it={[ze]:s.NEAREST,[xh]:s.NEAREST_MIPMAP_NEAREST,[fn]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[ns]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},ut={[Xl]:s.NEVER,[Zl]:s.ALWAYS,[Yl]:s.LESS,[Dh]:s.LEQUAL,[ql]:s.EQUAL,[Jl]:s.GEQUAL,[Kl]:s.GREATER,[Ql]:s.NOTEQUAL};function wt(P,T){if(T.type===ui&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Xe||T.magFilter===ns||T.magFilter===fn||T.magFilter===Di||T.minFilter===Xe||T.minFilter===ns||T.minFilter===fn||T.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,W[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,W[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,W[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,it[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==fn&&T.minFilter!==Di||T.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $t(P,T){let F=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",w));const K=T.source;let Z=f.get(K);Z===void 0&&(Z={},f.set(K,Z));const q=X(T);if(q!==P.__cacheKey){Z[q]===void 0&&(Z[q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,F=!0),Z[q].usedTimes++;const xt=Z[P.__cacheKey];xt!==void 0&&(Z[P.__cacheKey].usedTimes--,xt.usedTimes===0&&S(T)),P.__cacheKey=q,P.__webglTexture=Z[q].texture}return F}function Y(P,T,F){let K=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=s.TEXTURE_3D);const Z=$t(P,T),q=T.source;e.bindTexture(K,P.__webglTexture,s.TEXTURE0+F);const xt=i.get(q);if(q.version!==xt.__version||Z===!0){e.activeTexture(s.TEXTURE0+F);const ct=Wt.getPrimaries(Wt.workingColorSpace),pt=T.colorSpace===Ni?null:Wt.getPrimaries(T.colorSpace),Qt=T.colorSpace===Ni||ct===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let et=g(T.image,!1,a.maxTextureSize);et=ce(T,et);const mt=n.convert(T.format,T.colorSpace),At=n.convert(T.type);let Nt=v(T.internalFormat,mt,At,T.colorSpace,T.isVideoTexture);wt(K,T);let bt;const qt=T.mipmaps,Ot=T.isVideoTexture!==!0,oe=xt.__version===void 0||Z===!0,L=q.dataReady,st=y(T,et);if(T.isDepthTexture)Nt=x(T.format===za,T.type),oe&&(Ot?e.texStorage2D(s.TEXTURE_2D,1,Nt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Nt,et.width,et.height,0,mt,At,null));else if(T.isDataTexture)if(qt.length>0){Ot&&oe&&e.texStorage2D(s.TEXTURE_2D,st,Nt,qt[0].width,qt[0].height);for(let V=0,Q=qt.length;V<Q;V++)bt=qt[V],Ot?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,bt.width,bt.height,mt,At,bt.data):e.texImage2D(s.TEXTURE_2D,V,Nt,bt.width,bt.height,0,mt,At,bt.data);T.generateMipmaps=!1}else Ot?(oe&&e.texStorage2D(s.TEXTURE_2D,st,Nt,et.width,et.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,mt,At,et.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,et.width,et.height,0,mt,At,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ot&&oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Nt,qt[0].width,qt[0].height,et.depth);for(let V=0,Q=qt.length;V<Q;V++)if(bt=qt[V],T.format!==ei)if(mt!==null)if(Ot){if(L)if(T.layerUpdates.size>0){const lt=Ec(bt.width,bt.height,T.format,T.type);for(const ht of T.layerUpdates){const kt=bt.data.subarray(ht*lt/bt.data.BYTES_PER_ELEMENT,(ht+1)*lt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,ht,bt.width,bt.height,1,mt,kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,bt.width,bt.height,et.depth,mt,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Nt,bt.width,bt.height,et.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,bt.width,bt.height,et.depth,mt,At,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Nt,bt.width,bt.height,et.depth,0,mt,At,bt.data)}else{Ot&&oe&&e.texStorage2D(s.TEXTURE_2D,st,Nt,qt[0].width,qt[0].height);for(let V=0,Q=qt.length;V<Q;V++)bt=qt[V],T.format!==ei?mt!==null?Ot?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,bt.width,bt.height,mt,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Nt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,bt.width,bt.height,mt,At,bt.data):e.texImage2D(s.TEXTURE_2D,V,Nt,bt.width,bt.height,0,mt,At,bt.data)}else if(T.isDataArrayTexture)if(Ot){if(oe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,Nt,et.width,et.height,et.depth),L)if(T.layerUpdates.size>0){const V=Ec(et.width,et.height,T.format,T.type);for(const Q of T.layerUpdates){const lt=et.data.subarray(Q*V/et.data.BYTES_PER_ELEMENT,(Q+1)*V/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,et.width,et.height,1,mt,At,lt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,At,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,et.width,et.height,et.depth,0,mt,At,et.data);else if(T.isData3DTexture)Ot?(oe&&e.texStorage3D(s.TEXTURE_3D,st,Nt,et.width,et.height,et.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,At,et.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,et.width,et.height,et.depth,0,mt,At,et.data);else if(T.isFramebufferTexture){if(oe)if(Ot)e.texStorage2D(s.TEXTURE_2D,st,Nt,et.width,et.height);else{let V=et.width,Q=et.height;for(let lt=0;lt<st;lt++)e.texImage2D(s.TEXTURE_2D,lt,Nt,V,Q,0,mt,At,null),V>>=1,Q>>=1}}else if(qt.length>0){if(Ot&&oe){const V=_t(qt[0]);e.texStorage2D(s.TEXTURE_2D,st,Nt,V.width,V.height)}for(let V=0,Q=qt.length;V<Q;V++)bt=qt[V],Ot?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,mt,At,bt):e.texImage2D(s.TEXTURE_2D,V,Nt,mt,At,bt);T.generateMipmaps=!1}else if(Ot){if(oe){const V=_t(et);e.texStorage2D(s.TEXTURE_2D,st,Nt,V.width,V.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,At,et)}else e.texImage2D(s.TEXTURE_2D,0,Nt,mt,At,et);b(T)&&u(K),xt.__version=q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function at(P,T,F){if(T.image.length!==6)return;const K=$t(P,T),Z=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+F);const q=i.get(Z);if(Z.version!==q.__version||K===!0){e.activeTexture(s.TEXTURE0+F);const xt=Wt.getPrimaries(Wt.workingColorSpace),ct=T.colorSpace===Ni?null:Wt.getPrimaries(T.colorSpace),pt=T.colorSpace===Ni||xt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Qt=T.isCompressedTexture||T.image[0].isCompressedTexture,et=T.image[0]&&T.image[0].isDataTexture,mt=[];for(let Q=0;Q<6;Q++)!Qt&&!et?mt[Q]=g(T.image[Q],!0,a.maxCubemapSize):mt[Q]=et?T.image[Q].image:T.image[Q],mt[Q]=ce(T,mt[Q]);const At=mt[0],Nt=n.convert(T.format,T.colorSpace),bt=n.convert(T.type),qt=v(T.internalFormat,Nt,bt,T.colorSpace),Ot=T.isVideoTexture!==!0,oe=q.__version===void 0||K===!0,L=Z.dataReady;let st=y(T,At);wt(s.TEXTURE_CUBE_MAP,T);let V;if(Qt){Ot&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,qt,At.width,At.height);for(let Q=0;Q<6;Q++){V=mt[Q].mipmaps;for(let lt=0;lt<V.length;lt++){const ht=V[lt];T.format!==ei?Nt!==null?Ot?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,ht.width,ht.height,Nt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,qt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,0,0,ht.width,ht.height,Nt,bt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt,qt,ht.width,ht.height,0,Nt,bt,ht.data)}}}else{if(V=T.mipmaps,Ot&&oe){V.length>0&&st++;const Q=_t(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(et){Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,mt[Q].width,mt[Q].height,Nt,bt,mt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,mt[Q].width,mt[Q].height,0,Nt,bt,mt[Q].data);for(let lt=0;lt<V.length;lt++){const kt=V[lt].image[Q].image;Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,kt.width,kt.height,Nt,bt,kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,qt,kt.width,kt.height,0,Nt,bt,kt.data)}}else{Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,bt,mt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,qt,Nt,bt,mt[Q]);for(let lt=0;lt<V.length;lt++){const ht=V[lt];Ot?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,0,0,Nt,bt,ht.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,lt+1,qt,Nt,bt,ht.image[Q])}}}b(T)&&u(s.TEXTURE_CUBE_MAP),q.__version=Z.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function vt(P,T,F,K,Z,q){const xt=n.convert(F.format,F.colorSpace),ct=n.convert(F.type),pt=v(F.internalFormat,xt,ct,F.colorSpace),Qt=i.get(T),et=i.get(F);if(et.__renderTarget=T,!Qt.__hasExternalTextures){const mt=Math.max(1,T.width>>q),At=Math.max(1,T.height>>q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,pt,mt,At,T.depth,0,xt,ct,null):e.texImage2D(Z,q,pt,mt,At,0,xt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Yt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Z,et.__webglTexture,0,Xt(T)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Z,et.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(P,T,F){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const K=T.depthTexture,Z=K&&K.isDepthTexture?K.type:null,q=x(T.stencilBuffer,Z),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Xt(T);Yt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,q,T.width,T.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,q,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,P)}else{const K=T.textures;for(let Z=0;Z<K.length;Z++){const q=K[Z],xt=n.convert(q.format,q.colorSpace),ct=n.convert(q.type),pt=v(q.internalFormat,xt,ct,q.colorSpace),Qt=Xt(T);F&&Yt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,pt,T.width,T.height):Yt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,pt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);const Z=K.__webglTexture,q=Xt(T);if(T.depthTexture.format===La)Yt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(T.depthTexture.format===za)Yt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Lt(P){const T=i.get(P),F=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){const Z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),T.__depthDisposeCallback=Z}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Rt(T.__webglFramebuffer,P)}else if(F){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=s.createRenderbuffer(),ot(T.__webglDepthbuffer[K],P,!1);else{const Z=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ot(T.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function jt(P,T,F){const K=i.get(P);T!==void 0&&vt(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Lt(P)}function de(P){const T=P.texture,F=i.get(P),K=i.get(T);P.addEventListener("dispose",A);const Z=P.textures,q=P.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=T.version,r.memory.textures++),q){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let pt=0;pt<T.mipmaps.length;pt++)F.__webglFramebuffer[ct][pt]=s.createFramebuffer()}else F.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)F.__webglFramebuffer[ct]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(xt)for(let ct=0,pt=Z.length;ct<pt;ct++){const Qt=i.get(Z[ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&Yt(P)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<Z.length;ct++){const pt=Z[ct];F.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);const Qt=n.convert(pt.format,pt.colorSpace),et=n.convert(pt.type),mt=v(pt.internalFormat,Qt,et,pt.colorSpace,P.isXRRenderTarget===!0),At=Xt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,At,mt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(F.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),wt(s.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)vt(F.__webglFramebuffer[ct][pt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else vt(F.__webglFramebuffer[ct],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);b(T)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let ct=0,pt=Z.length;ct<pt;ct++){const Qt=Z[ct],et=i.get(Qt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),wt(s.TEXTURE_2D,Qt),vt(F.__webglFramebuffer,P,Qt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),b(Qt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),wt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)vt(F.__webglFramebuffer[pt],P,T,s.COLOR_ATTACHMENT0,ct,pt);else vt(F.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,ct,0);b(T)&&u(ct),e.unbindTexture()}P.depthBuffer&&Lt(P)}function Kt(P){const T=P.textures;for(let F=0,K=T.length;F<K;F++){const Z=T[F];if(b(Z)){const q=M(P),xt=i.get(Z).__webglTexture;e.bindTexture(q,xt),u(q),e.unbindTexture()}}}const pe=[],N=[];function Ye(P){if(P.samples>0){if(Yt(P)===!1){const T=P.textures,F=P.width,K=P.height;let Z=s.COLOR_BUFFER_BIT;const q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(P),ct=T.length>1;if(ct)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);const Qt=i.get(T[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,F,K,0,0,F,K,Z,s.NEAREST),c===!0&&(pe.length=0,N.length=0,pe.push(s.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pe.push(q),N.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);const Qt=i.get(T[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Xt(P){return Math.min(a.maxSamples,P.samples)}function Yt(P){const T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function yt(P){const T=r.render.frame;l.get(P)!==T&&(l.set(P,T),P.update())}function ce(P,T){const F=P.colorSpace,K=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||F!==Ht&&F!==Ni&&(Wt.getTransfer(F)===ae?(K!==ei||Z!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),T}function _t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=J,this.setTextureCube=j,this.rebindTextures=jt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Yt}function a0(s,t){function e(i,a=Ni){let n;const r=Wt.getTransfer(a);if(i===Ui)return s.UNSIGNED_BYTE;if(i===oo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===co)return s.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Mh)return s.BYTE;if(i===_h)return s.SHORT;if(i===vn)return s.UNSIGNED_SHORT;if(i===ro)return s.INT;if(i===la)return s.UNSIGNED_INT;if(i===ui)return s.FLOAT;if(i===gi)return s.HALF_FLOAT;if(i===Sh)return s.ALPHA;if(i===Th)return s.RGB;if(i===ei)return s.RGBA;if(i===Eh)return s.LUMINANCE;if(i===wh)return s.LUMINANCE_ALPHA;if(i===La)return s.DEPTH_COMPONENT;if(i===za)return s.DEPTH_STENCIL;if(i===ho)return s.RED;if(i===lo)return s.RED_INTEGER;if(i===Ah)return s.RG;if(i===uo)return s.RG_INTEGER;if(i===fo)return s.RGBA_INTEGER;if(i===ss||i===rs||i===os||i===cs)if(r===ae)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===ss)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===os)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===ss)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===os)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sr||i===Tr||i===Er||i===wr)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Sr)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tr)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Er)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wr)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ar||i===Rr||i===Cr)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Ar||i===Rr)return r===ae?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Cr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pr||i===Nr||i===Dr||i===Lr||i===Br||i===Ir||i===Ur||i===kr||i===Fr||i===Or||i===zr||i===Hr||i===jr||i===Gr)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Pr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Br)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ir)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ur)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Or)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gr)return r===ae?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hs||i===Vr||i===Wr)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(i===hs)return r===ae?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vr)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wr)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Xr||i===Yr||i===qr)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(i===hs)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Xr)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yr)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qr)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oa?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const n0={type:"move"};class tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let a=null,n=null,r=null;const o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const g of t.hand.values()){const b=e.getJointPose(g,i),u=this._getHandJoint(h,g);b!==null&&(u.matrix.fromArray(b.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=b.radius),u.visible=b!==null}const l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=l.position.distanceTo(d.position),p=.02,m=.005;h.inputState.pinching&&f>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(n=e.getPose(t.gripSpace,i),n!==null&&(c.matrix.fromArray(n.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,n.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(n.linearVelocity)):c.hasLinearVelocity=!1,n.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(n.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,i),a===null&&n!==null&&(a=n),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return o!==null&&(o.visible=a!==null),c!==null&&(c.visible=n!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`;class o0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const a=new ye,n=t.properties.get(a);n.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new _e({vertexShader:s0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c0 extends Ya{constructor(t,e){super();const i=this;let a=null,n=1,r=null,o="local-floor",c=1,h=null,l=null,d=null,f=null,p=null,m=null;const g=new o0,b=e.getContextAttributes();let u=null,M=null;const v=[],x=[],y=new Ct;let w=null;const A=new Fe;A.viewport=new Ut;const C=new Fe;C.viewport=new Ut;const S=[A,C],_=new vu;let R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=v[Y];return at===void 0&&(at=new tr,v[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=v[Y];return at===void 0&&(at=new tr,v[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=v[Y];return at===void 0&&(at=new tr,v[Y]=at),at.getHandSpace()};function U(Y){const at=x.indexOf(Y.inputSource);if(at===-1)return;const vt=v[at];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,h||r),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){a.removeEventListener("select",U),a.removeEventListener("selectstart",U),a.removeEventListener("selectend",U),a.removeEventListener("squeeze",U),a.removeEventListener("squeezestart",U),a.removeEventListener("squeezeend",U),a.removeEventListener("end",X),a.removeEventListener("inputsourceschange",G);for(let Y=0;Y<v.length;Y++){const at=x[Y];at!==null&&(x[Y]=null,v[Y].disconnect(at))}R=null,k=null,g.reset(),t.setRenderTarget(u),p=null,f=null,d=null,a=null,M=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){n=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(u=t.getRenderTarget(),a.addEventListener("select",U),a.addEventListener("selectstart",U),a.addEventListener("selectend",U),a.addEventListener("squeeze",U),a.addEventListener("squeezestart",U),a.addEventListener("squeezeend",U),a.addEventListener("end",X),a.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),a.enabledFeatures!==void 0&&a.enabledFeatures.includes("layers")){let vt=null,ot=null,Rt=null;b.depth&&(Rt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?za:La,ot=b.stencil?Oa:la);const Lt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:n};d=new XRWebGLBinding(a,e),f=d.createProjectionLayer(Lt),a.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new ii(f.textureWidth,f.textureHeight,{format:ei,type:Ui,depthTexture:new qh(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(a,e,vt),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ii(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,r=await a.requestReferenceSpace(o),$t.setContext(a),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(Y){for(let at=0;at<Y.removed.length;at++){const vt=Y.removed[at],ot=x.indexOf(vt);ot>=0&&(x[ot]=null,v[ot].disconnect(vt))}for(let at=0;at<Y.added.length;at++){const vt=Y.added[at];let ot=x.indexOf(vt);if(ot===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=x.length){x.push(vt),ot=Lt;break}else if(x[Lt]===null){x[Lt]=vt,ot=Lt;break}if(ot===-1)break}const Rt=v[ot];Rt&&Rt.connect(vt)}}const H=new D,J=new D;function j(Y,at,vt){H.setFromMatrixPosition(at.matrixWorld),J.setFromMatrixPosition(vt.matrixWorld);const ot=H.distanceTo(J),Rt=at.projectionMatrix.elements,Lt=vt.projectionMatrix.elements,jt=Rt[14]/(Rt[10]-1),de=Rt[14]/(Rt[10]+1),Kt=(Rt[9]+1)/Rt[5],pe=(Rt[9]-1)/Rt[5],N=(Rt[8]-1)/Rt[0],Ye=(Lt[8]+1)/Lt[0],Xt=jt*N,Yt=jt*Ye,yt=ot/(-N+Ye),ce=yt*-N;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ce),Y.translateZ(yt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const _t=jt+yt,P=de+yt,T=Xt-ce,F=Yt+(ot-ce),K=Kt*de/P*_t,Z=pe*de/P*_t;Y.projectionMatrix.makePerspective(T,F,K,Z,_t,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function W(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let at=Y.near,vt=Y.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),_.near=C.near=A.near=at,_.far=C.far=A.far=vt,(R!==_.near||k!==_.far)&&(a.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,k=_.far),A.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,_.layers.mask=A.layers.mask|C.layers.mask;const ot=Y.parent,Rt=_.cameras;W(_,ot);for(let Lt=0;Lt<Rt.length;Lt++)W(Rt[Lt],ot);Rt.length===2?j(_,A,C):_.projectionMatrix.copy(A.projectionMatrix),it(Y,_,ot)};function it(Y,at,vt){vt===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ha*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(_)};let ut=null;function wt(Y,at){if(l=at.getViewerPose(h||r),m=at,l!==null){const vt=l.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let ot=!1;vt.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let Lt=0;Lt<vt.length;Lt++){const jt=vt[Lt];let de=null;if(p!==null)de=p.getViewport(jt);else{const pe=d.getViewSubImage(f,jt);de=pe.viewport,Lt===0&&(t.setRenderTargetTextures(M,pe.colorTexture,f.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(M))}let Kt=S[Lt];Kt===void 0&&(Kt=new Fe,Kt.layers.enable(Lt),Kt.viewport=new Ut,S[Lt]=Kt),Kt.matrix.fromArray(jt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(jt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(de.x,de.y,de.width,de.height),Lt===0&&(_.matrix.copy(Kt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(Kt)}const Rt=a.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Lt=d.getDepthInformation(vt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(t,Lt,a.renderState)}}for(let vt=0;vt<v.length;vt++){const ot=x[vt],Rt=v[vt];ot!==null&&Rt!==void 0&&Rt.update(ot,at,h||r)}ut&&ut(Y,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),m=null}const $t=new il;$t.setAnimationLoop(wt),this.setAnimationLoop=function(Y){ut=Y},this.dispose=function(){}}}const aa=new xi,h0=new It;function l0(s,t){function e(b,u){b.matrixAutoUpdate===!0&&b.updateMatrix(),u.value.copy(b.matrix)}function i(b,u){u.color.getRGB(b.fogColor.value,zh(s)),u.isFog?(b.fogNear.value=u.near,b.fogFar.value=u.far):u.isFogExp2&&(b.fogDensity.value=u.density)}function a(b,u,M,v,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?n(b,u):u.isMeshToonMaterial?(n(b,u),d(b,u)):u.isMeshPhongMaterial?(n(b,u),l(b,u)):u.isMeshStandardMaterial?(n(b,u),f(b,u),u.isMeshPhysicalMaterial&&p(b,u,x)):u.isMeshMatcapMaterial?(n(b,u),m(b,u)):u.isMeshDepthMaterial?n(b,u):u.isMeshDistanceMaterial?(n(b,u),g(b,u)):u.isMeshNormalMaterial?n(b,u):u.isLineBasicMaterial?(r(b,u),u.isLineDashedMaterial&&o(b,u)):u.isPointsMaterial?c(b,u,M,v):u.isSpriteMaterial?h(b,u):u.isShadowMaterial?(b.color.value.copy(u.color),b.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function n(b,u){b.opacity.value=u.opacity,u.color&&b.diffuse.value.copy(u.color),u.emissive&&b.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(b.map.value=u.map,e(u.map,b.mapTransform)),u.alphaMap&&(b.alphaMap.value=u.alphaMap,e(u.alphaMap,b.alphaMapTransform)),u.bumpMap&&(b.bumpMap.value=u.bumpMap,e(u.bumpMap,b.bumpMapTransform),b.bumpScale.value=u.bumpScale,u.side===De&&(b.bumpScale.value*=-1)),u.normalMap&&(b.normalMap.value=u.normalMap,e(u.normalMap,b.normalMapTransform),b.normalScale.value.copy(u.normalScale),u.side===De&&b.normalScale.value.negate()),u.displacementMap&&(b.displacementMap.value=u.displacementMap,e(u.displacementMap,b.displacementMapTransform),b.displacementScale.value=u.displacementScale,b.displacementBias.value=u.displacementBias),u.emissiveMap&&(b.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,b.emissiveMapTransform)),u.specularMap&&(b.specularMap.value=u.specularMap,e(u.specularMap,b.specularMapTransform)),u.alphaTest>0&&(b.alphaTest.value=u.alphaTest);const M=t.get(u),v=M.envMap,x=M.envMapRotation;v&&(b.envMap.value=v,aa.copy(x),aa.x*=-1,aa.y*=-1,aa.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(aa.y*=-1,aa.z*=-1),b.envMapRotation.value.setFromMatrix4(h0.makeRotationFromEuler(aa)),b.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=u.reflectivity,b.ior.value=u.ior,b.refractionRatio.value=u.refractionRatio),u.lightMap&&(b.lightMap.value=u.lightMap,b.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,b.lightMapTransform)),u.aoMap&&(b.aoMap.value=u.aoMap,b.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,b.aoMapTransform))}function r(b,u){b.diffuse.value.copy(u.color),b.opacity.value=u.opacity,u.map&&(b.map.value=u.map,e(u.map,b.mapTransform))}function o(b,u){b.dashSize.value=u.dashSize,b.totalSize.value=u.dashSize+u.gapSize,b.scale.value=u.scale}function c(b,u,M,v){b.diffuse.value.copy(u.color),b.opacity.value=u.opacity,b.size.value=u.size*M,b.scale.value=v*.5,u.map&&(b.map.value=u.map,e(u.map,b.uvTransform)),u.alphaMap&&(b.alphaMap.value=u.alphaMap,e(u.alphaMap,b.alphaMapTransform)),u.alphaTest>0&&(b.alphaTest.value=u.alphaTest)}function h(b,u){b.diffuse.value.copy(u.color),b.opacity.value=u.opacity,b.rotation.value=u.rotation,u.map&&(b.map.value=u.map,e(u.map,b.mapTransform)),u.alphaMap&&(b.alphaMap.value=u.alphaMap,e(u.alphaMap,b.alphaMapTransform)),u.alphaTest>0&&(b.alphaTest.value=u.alphaTest)}function l(b,u){b.specular.value.copy(u.specular),b.shininess.value=Math.max(u.shininess,1e-4)}function d(b,u){u.gradientMap&&(b.gradientMap.value=u.gradientMap)}function f(b,u){b.metalness.value=u.metalness,u.metalnessMap&&(b.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,b.metalnessMapTransform)),b.roughness.value=u.roughness,u.roughnessMap&&(b.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,b.roughnessMapTransform)),u.envMap&&(b.envMapIntensity.value=u.envMapIntensity)}function p(b,u,M){b.ior.value=u.ior,u.sheen>0&&(b.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),b.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(b.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,b.sheenColorMapTransform)),u.sheenRoughnessMap&&(b.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,b.sheenRoughnessMapTransform))),u.clearcoat>0&&(b.clearcoat.value=u.clearcoat,b.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(b.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,b.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(b.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===De&&b.clearcoatNormalScale.value.negate())),u.dispersion>0&&(b.dispersion.value=u.dispersion),u.iridescence>0&&(b.iridescence.value=u.iridescence,b.iridescenceIOR.value=u.iridescenceIOR,b.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(b.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,b.iridescenceMapTransform)),u.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),u.transmission>0&&(b.transmission.value=u.transmission,b.transmissionSamplerMap.value=M.texture,b.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(b.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,b.transmissionMapTransform)),b.thickness.value=u.thickness,u.thicknessMap&&(b.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=u.attenuationDistance,b.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(b.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(b.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=u.specularIntensity,b.specularColor.value.copy(u.specularColor),u.specularColorMap&&(b.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,b.specularColorMapTransform)),u.specularIntensityMap&&(b.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,b.specularIntensityMapTransform))}function m(b,u){u.matcap&&(b.matcap.value=u.matcap)}function g(b,u){const M=t.get(u).light;b.referencePosition.value.setFromMatrixPosition(M.matrixWorld),b.nearDistance.value=M.shadow.camera.near,b.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function d0(s,t,e,i){let a={},n={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const x=v.program;i.uniformBlockBinding(M,x)}function h(M,v){let x=a[M.id];x===void 0&&(m(M),x=l(M),a[M.id]=x,M.addEventListener("dispose",b));const y=v.program;i.updateUBOMapping(M,y);const w=t.render.frame;n[M.id]!==w&&(f(M),n[M.id]=w)}function l(M){const v=d();M.__bindingPointIndex=v;const x=s.createBuffer(),y=M.__size,w=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function d(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const v=a[M.id],x=M.uniforms,y=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,A=x.length;w<A;w++){const C=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,_=C.length;S<_;S++){const R=C[S];if(p(R,w,S,y)===!0){const k=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let G=0;G<U.length;G++){const H=U[G],J=g(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,k+X,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,v,x,y){const w=M.value,A=v+"_"+x;if(y[A]===void 0)return typeof w=="number"||typeof w=="boolean"?y[A]=w:y[A]=w.clone(),!0;{const C=y[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return y[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function m(M){const v=M.uniforms;let x=0;const y=16;for(let A=0,C=v.length;A<C;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,R=S.length;_<R;_++){const k=S[_],U=Array.isArray(k.value)?k.value:[k.value];for(let X=0,G=U.length;X<G;X++){const H=U[X],J=g(H),j=x%y,W=j%J.boundary,it=j+W;x+=W,it!==0&&y-it<J.storage&&(x+=y-it),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=J.storage}}}const w=x%y;return w>0&&(x+=y-w),M.__size=x,M.__cache={},this}function g(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function b(M){const v=M.target;v.removeEventListener("dispose",b);const x=r.indexOf(v.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(a[v.id]),delete a[v.id],delete n[v.id]}function u(){for(const M in a)s.deleteBuffer(a[M]);r=[],a={},n={}}return{bind:c,update:h,dispose:u}}class u0{constructor(t={}){const{canvas:e=bd(),context:i=null,depth:a=!0,stencil:n=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),g=new Int32Array(4);let b=null,u=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=qi,this.toneMappingExposure=1;const x=this;let y=!1,w=0,A=0,C=null,S=-1,_=null;const R=new Ut,k=new Ut;let U=null;const X=new dt(0);let G=0,H=e.width,J=e.height,j=1,W=null,it=null;const ut=new Ut(0,0,H,J),wt=new Ut(0,0,H,J);let $t=!1;const Y=new vo;let at=!1,vt=!1;this.transmissionResolutionScale=1;const ot=new It,Rt=new It,Lt=new D,jt=new Ut,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function pe(){return C===null?j:1}let N=i;function Ye(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:a,stencil:n,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${no}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),N===null){const B="webgl2";if(N=Ye(B,E),N===null)throw Ye(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xt,Yt,yt,ce,_t,P,T,F,K,Z,q,xt,ct,pt,Qt,et,mt,At,Nt,bt,qt,Ot,oe,L;function st(){Xt=new _m(N),Xt.init(),Ot=new a0(N,Xt),Yt=new mm(N,Xt,t,Ot),yt=new e0(N,Xt),Yt.reverseDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),ce=new Tm(N),_t=new jb,P=new i0(N,Xt,yt,_t,Yt,Ot,ce),T=new gm(x),F=new Mm(x),K=new Pu(N),oe=new fm(N,K),Z=new ym(N,K,ce,oe),q=new wm(N,Z,K,ce),Nt=new Em(N,Yt,P),et=new bm(_t),xt=new Hb(x,T,F,Xt,Yt,oe,et),ct=new l0(x,_t),pt=new Vb,Qt=new Qb(Xt),At=new um(x,T,F,yt,q,p,c),mt=new $b(x,q,Yt),L=new d0(N,ce,Yt,yt),bt=new pm(N,Xt,ce),qt=new Sm(N,Xt,ce),ce.programs=xt.programs,x.capabilities=Yt,x.extensions=Xt,x.properties=_t,x.renderLists=pt,x.shadowMap=mt,x.state=yt,x.info=ce}st();const V=new c0(x,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E!==void 0&&(j=E,this.setSize(H,J,!1))},this.getSize=function(E){return E.set(H,J)},this.setSize=function(E,B,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,J=B,e.width=Math.floor(E*j),e.height=Math.floor(B*j),O===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(H*j,J*j).floor()},this.setDrawingBufferSize=function(E,B,O){H=E,J=B,j=O,e.width=Math.floor(E*O),e.height=Math.floor(B*O),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,B,O,z){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,B,O,z),yt.viewport(R.copy(ut).multiplyScalar(j).round())},this.getScissor=function(E){return E.copy(wt)},this.setScissor=function(E,B,O,z){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,B,O,z),yt.scissor(k.copy(wt).multiplyScalar(j).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){yt.setScissorTest($t=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(E=!0,B=!0,O=!0){let z=0;if(E){let I=!1;if(C!==null){const tt=C.texture.format;I=tt===fo||tt===uo||tt===lo}if(I){const tt=C.texture.type,rt=tt===Ui||tt===la||tt===vn||tt===Oa||tt===oo||tt===co,ft=At.getClearColor(),gt=At.getClearAlpha(),Dt=ft.r,Bt=ft.g,Tt=ft.b;rt?(m[0]=Dt,m[1]=Bt,m[2]=Tt,m[3]=gt,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Dt,g[1]=Bt,g[2]=Tt,g[3]=gt,N.clearBufferiv(N.COLOR,0,g))}else z|=N.COLOR_BUFFER_BIT}B&&(z|=N.DEPTH_BUFFER_BIT),O&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),At.dispose(),pt.dispose(),Qt.dispose(),_t.dispose(),T.dispose(),F.dispose(),q.dispose(),oe.dispose(),L.dispose(),xt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Eo),V.removeEventListener("sessionend",wo),Qi.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const E=ce.autoReset,B=mt.enabled,O=mt.autoUpdate,z=mt.needsUpdate,I=mt.type;st(),ce.autoReset=E,mt.enabled=B,mt.autoUpdate=O,mt.needsUpdate=z,mt.type=I}function ht(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){const B=E.target;B.removeEventListener("dispose",kt),ue(B)}function ue(E){Ce(E),_t.remove(E)}function Ce(E){const B=_t.get(E).programs;B!==void 0&&(B.forEach(function(O){xt.releaseProgram(O)}),E.isShaderMaterial&&xt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,O,z,I,tt){B===null&&(B=de);const rt=I.isMesh&&I.matrixWorld.determinant()<0,ft=ul(E,B,O,z,I);yt.setMaterial(z,rt);let gt=O.index,Dt=1;if(z.wireframe===!0){if(gt=Z.getWireframeAttribute(O),gt===void 0)return;Dt=2}const Bt=O.drawRange,Tt=O.attributes.position;let Jt=Bt.start*Dt,te=(Bt.start+Bt.count)*Dt;tt!==null&&(Jt=Math.max(Jt,tt.start*Dt),te=Math.min(te,(tt.start+tt.count)*Dt)),gt!==null?(Jt=Math.max(Jt,0),te=Math.min(te,gt.count)):Tt!=null&&(Jt=Math.max(Jt,0),te=Math.min(te,Tt.count));const ge=te-Jt;if(ge<0||ge===1/0)return;oe.setup(I,z,ft,O,gt);let fe,Zt=bt;if(gt!==null&&(fe=K.get(gt),Zt=qt,Zt.setIndex(fe)),I.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*pe()),Zt.setMode(N.LINES)):Zt.setMode(N.TRIANGLES);else if(I.isLine){let Et=z.linewidth;Et===void 0&&(Et=1),yt.setLineWidth(Et*pe()),I.isLineSegments?Zt.setMode(N.LINES):I.isLineLoop?Zt.setMode(N.LINE_LOOP):Zt.setMode(N.LINE_STRIP)}else I.isPoints?Zt.setMode(N.POINTS):I.isSprite&&Zt.setMode(N.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Zt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Et=I._multiDrawStarts,Ae=I._multiDrawCounts,ee=I._multiDrawCount,ri=gt?K.get(gt).bytesPerElement:1,da=_t.get(z).currentProgram.getUniforms();for(let Ge=0;Ge<ee;Ge++)da.setValue(N,"_gl_DrawID",Ge),Zt.render(Et[Ge]/ri,Ae[Ge])}else if(I.isInstancedMesh)Zt.renderInstances(Jt,ge,I.count);else if(O.isInstancedBufferGeometry){const Et=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ae=Math.min(O.instanceCount,Et);Zt.renderInstances(Jt,ge,Ae)}else Zt.render(Jt,ge)};function ie(E,B,O){E.transparent===!0&&E.side===xe&&E.forceSinglePass===!1?(E.side=De,E.needsUpdate=!0,Rn(E,B,O),E.side=mi,E.needsUpdate=!0,Rn(E,B,O),E.side=xe):Rn(E,B,O)}this.compile=function(E,B,O=null){O===null&&(O=E),u=Qt.get(O),u.init(B),v.push(u),O.traverseVisible(function(I){I.isLight&&I.layers.test(B.layers)&&(u.pushLight(I),I.castShadow&&u.pushShadow(I))}),E!==O&&E.traverseVisible(function(I){I.isLight&&I.layers.test(B.layers)&&(u.pushLight(I),I.castShadow&&u.pushShadow(I))}),u.setupLights();const z=new Set;return E.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const tt=I.material;if(tt)if(Array.isArray(tt))for(let rt=0;rt<tt.length;rt++){const ft=tt[rt];ie(ft,O,I),z.add(ft)}else ie(tt,O,I),z.add(tt)}),v.pop(),u=null,z},this.compileAsync=function(E,B,O=null){const z=this.compile(E,B,O);return new Promise(I=>{function tt(){if(z.forEach(function(rt){_t.get(rt).currentProgram.isReady()&&z.delete(rt)}),z.size===0){I(E);return}setTimeout(tt,10)}Xt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let si=null;function yi(E){si&&si(E)}function Eo(){Qi.stop()}function wo(){Qi.start()}const Qi=new il;Qi.setAnimationLoop(yi),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(E){si=E,V.setAnimationLoop(E),E===null?Qi.stop():Qi.start()},V.addEventListener("sessionstart",Eo),V.addEventListener("sessionend",wo),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(B),B=V.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,C),u=Qt.get(E,v.length),u.init(B),v.push(u),Rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),vt=this.localClippingEnabled,at=et.init(this.clippingPlanes,vt),b=pt.get(E,M.length),b.init(),M.push(b),V.enabled===!0&&V.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Ms(tt,B,-1/0,x.sortObjects)}Ms(E,B,0,x.sortObjects),b.finish(),x.sortObjects===!0&&b.sort(W,it),Kt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Kt&&At.addToRenderList(b,E),this.info.render.frame++,at===!0&&et.beginShadows();const O=u.state.shadowsArray;mt.render(O,E,B),at===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=b.opaque,I=b.transmissive;if(u.setupLights(),B.isArrayCamera){const tt=B.cameras;if(I.length>0)for(let rt=0,ft=tt.length;rt<ft;rt++){const gt=tt[rt];Ro(z,I,E,gt)}Kt&&At.render(E);for(let rt=0,ft=tt.length;rt<ft;rt++){const gt=tt[rt];Ao(b,E,gt,gt.viewport)}}else I.length>0&&Ro(z,I,E,B),Kt&&At.render(E),Ao(b,E,B);C!==null&&A===0&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,B),oe.resetDefaultState(),S=-1,_=null,v.pop(),v.length>0?(u=v[v.length-1],at===!0&&et.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?b=M[M.length-1]:b=null};function Ms(E,B,O,z){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)O=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){z&&jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Rt);const rt=q.update(E),ft=E.material;ft.visible&&b.push(E,rt,ft,O,jt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const rt=q.update(E),ft=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),jt.copy(E.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),jt.copy(rt.boundingSphere.center)),jt.applyMatrix4(E.matrixWorld).applyMatrix4(Rt)),Array.isArray(ft)){const gt=rt.groups;for(let Dt=0,Bt=gt.length;Dt<Bt;Dt++){const Tt=gt[Dt],Jt=ft[Tt.materialIndex];Jt&&Jt.visible&&b.push(E,rt,Jt,O,jt.z,Tt)}}else ft.visible&&b.push(E,rt,ft,O,jt.z,null)}}const tt=E.children;for(let rt=0,ft=tt.length;rt<ft;rt++)Ms(tt[rt],B,O,z)}function Ao(E,B,O,z){const I=E.opaque,tt=E.transmissive,rt=E.transparent;u.setupLightsView(O),at===!0&&et.setGlobalState(x.clippingPlanes,O),z&&yt.viewport(R.copy(z)),I.length>0&&An(I,B,O),tt.length>0&&An(tt,B,O),rt.length>0&&An(rt,B,O),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ro(E,B,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[z.id]===void 0&&(u.state.transmissionRenderTarget[z.id]=new ii(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?gi:Ui,minFilter:Di,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const tt=u.state.transmissionRenderTarget[z.id],rt=z.viewport||R;tt.setSize(rt.z*x.transmissionResolutionScale,rt.w*x.transmissionResolutionScale);const ft=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(X),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&At.render(O);const gt=x.toneMapping;x.toneMapping=qi;const Dt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),u.setupLightsView(z),at===!0&&et.setGlobalState(x.clippingPlanes,z),An(E,O,z),P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Tt=0,Jt=B.length;Tt<Jt;Tt++){const te=B[Tt],ge=te.object,fe=te.geometry,Zt=te.material,Et=te.group;if(Zt.side===xe&&ge.layers.test(z.layers)){const Ae=Zt.side;Zt.side=De,Zt.needsUpdate=!0,Co(ge,O,z,fe,Zt,Et),Zt.side=Ae,Zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt))}x.setRenderTarget(ft),x.setClearColor(X,G),Dt!==void 0&&(z.viewport=Dt),x.toneMapping=gt}function An(E,B,O){const z=B.isScene===!0?B.overrideMaterial:null;for(let I=0,tt=E.length;I<tt;I++){const rt=E[I],ft=rt.object,gt=rt.geometry,Dt=z===null?rt.material:z,Bt=rt.group;ft.layers.test(O.layers)&&Co(ft,B,O,gt,Dt,Bt)}}function Co(E,B,O,z,I,tt){E.onBeforeRender(x,B,O,z,I,tt),E.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),I.onBeforeRender(x,B,O,z,E,tt),I.transparent===!0&&I.side===xe&&I.forceSinglePass===!1?(I.side=De,I.needsUpdate=!0,x.renderBufferDirect(O,B,z,I,E,tt),I.side=mi,I.needsUpdate=!0,x.renderBufferDirect(O,B,z,I,E,tt),I.side=xe):x.renderBufferDirect(O,B,z,I,E,tt),E.onAfterRender(x,B,O,z,I,tt)}function Rn(E,B,O){B.isScene!==!0&&(B=de);const z=_t.get(E),I=u.state.lights,tt=u.state.shadowsArray,rt=I.state.version,ft=xt.getParameters(E,I.state,tt,B,O),gt=xt.getProgramCacheKey(ft);let Dt=z.programs;z.environment=E.isMeshStandardMaterial?B.environment:null,z.fog=B.fog,z.envMap=(E.isMeshStandardMaterial?F:T).get(E.envMap||z.environment),z.envMapRotation=z.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",kt),Dt=new Map,z.programs=Dt);let Bt=Dt.get(gt);if(Bt!==void 0){if(z.currentProgram===Bt&&z.lightsStateVersion===rt)return No(E,ft),Bt}else ft.uniforms=xt.getUniforms(E),E.onBeforeCompile(ft,x),Bt=xt.acquireProgram(ft,gt),Dt.set(gt,Bt),z.uniforms=ft.uniforms;const Tt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=et.uniform),No(E,ft),z.needsLights=pl(E),z.lightsStateVersion=rt,z.needsLights&&(Tt.ambientLightColor.value=I.state.ambient,Tt.lightProbe.value=I.state.probe,Tt.directionalLights.value=I.state.directional,Tt.directionalLightShadows.value=I.state.directionalShadow,Tt.spotLights.value=I.state.spot,Tt.spotLightShadows.value=I.state.spotShadow,Tt.rectAreaLights.value=I.state.rectArea,Tt.ltc_1.value=I.state.rectAreaLTC1,Tt.ltc_2.value=I.state.rectAreaLTC2,Tt.pointLights.value=I.state.point,Tt.pointLightShadows.value=I.state.pointShadow,Tt.hemisphereLights.value=I.state.hemi,Tt.directionalShadowMap.value=I.state.directionalShadowMap,Tt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Tt.spotShadowMap.value=I.state.spotShadowMap,Tt.spotLightMatrix.value=I.state.spotLightMatrix,Tt.spotLightMap.value=I.state.spotLightMap,Tt.pointShadowMap.value=I.state.pointShadowMap,Tt.pointShadowMatrix.value=I.state.pointShadowMatrix),z.currentProgram=Bt,z.uniformsList=null,Bt}function Po(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ls.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function No(E,B){const O=_t.get(E);O.outputColorSpace=B.outputColorSpace,O.batching=B.batching,O.batchingColor=B.batchingColor,O.instancing=B.instancing,O.instancingColor=B.instancingColor,O.instancingMorph=B.instancingMorph,O.skinning=B.skinning,O.morphTargets=B.morphTargets,O.morphNormals=B.morphNormals,O.morphColors=B.morphColors,O.morphTargetsCount=B.morphTargetsCount,O.numClippingPlanes=B.numClippingPlanes,O.numIntersection=B.numClipIntersection,O.vertexAlphas=B.vertexAlphas,O.vertexTangents=B.vertexTangents,O.toneMapping=B.toneMapping}function ul(E,B,O,z,I){B.isScene!==!0&&(B=de),P.resetTextureUnits();const tt=B.fog,rt=z.isMeshStandardMaterial?B.environment:null,ft=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ht,gt=(z.isMeshStandardMaterial?F:T).get(z.envMap||rt),Dt=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Bt=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!O.morphAttributes.position,Jt=!!O.morphAttributes.normal,te=!!O.morphAttributes.color;let ge=qi;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ge=x.toneMapping);const fe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Zt=fe!==void 0?fe.length:0,Et=_t.get(z),Ae=u.state.lights;if(at===!0&&(vt===!0||E!==_)){const Le=E===_&&z.id===S;et.setState(z,E,Le)}let ee=!1;z.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Ae.state.version||Et.outputColorSpace!==ft||I.isBatchedMesh&&Et.batching===!1||!I.isBatchedMesh&&Et.batching===!0||I.isBatchedMesh&&Et.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Et.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Et.instancing===!1||!I.isInstancedMesh&&Et.instancing===!0||I.isSkinnedMesh&&Et.skinning===!1||!I.isSkinnedMesh&&Et.skinning===!0||I.isInstancedMesh&&Et.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Et.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Et.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Et.instancingMorph===!1&&I.morphTexture!==null||Et.envMap!==gt||z.fog===!0&&Et.fog!==tt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==et.numPlanes||Et.numIntersection!==et.numIntersection)||Et.vertexAlphas!==Dt||Et.vertexTangents!==Bt||Et.morphTargets!==Tt||Et.morphNormals!==Jt||Et.morphColors!==te||Et.toneMapping!==ge||Et.morphTargetsCount!==Zt)&&(ee=!0):(ee=!0,Et.__version=z.version);let ri=Et.currentProgram;ee===!0&&(ri=Rn(z,B,I));let da=!1,Ge=!1,$a=!1;const he=ri.getUniforms(),qe=Et.uniforms;if(yt.useProgram(ri.program)&&(da=!0,Ge=!0,$a=!0),z.id!==S&&(S=z.id,Ge=!0),da||_!==E){yt.buffers.depth.getReversed()?(ot.copy(E.projectionMatrix),vd(ot),xd(ot),he.setValue(N,"projectionMatrix",ot)):he.setValue(N,"projectionMatrix",E.projectionMatrix),he.setValue(N,"viewMatrix",E.matrixWorldInverse);const He=he.map.cameraPosition;He!==void 0&&He.setValue(N,Lt.setFromMatrixPosition(E.matrixWorld)),Yt.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&he.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Ge=!0,$a=!0)}if(I.isSkinnedMesh){he.setOptional(N,I,"bindMatrix"),he.setOptional(N,I,"bindMatrixInverse");const Le=I.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue(N,"boneTexture",Le.boneTexture,P))}I.isBatchedMesh&&(he.setOptional(N,I,"batchingTexture"),he.setValue(N,"batchingTexture",I._matricesTexture,P),he.setOptional(N,I,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",I._indirectTexture,P),he.setOptional(N,I,"batchingColorTexture"),I._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",I._colorsTexture,P));const Ke=O.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&Nt.update(I,O,ri),(Ge||Et.receiveShadow!==I.receiveShadow)&&(Et.receiveShadow=I.receiveShadow,he.setValue(N,"receiveShadow",I.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(qe.envMap.value=gt,qe.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&B.environment!==null&&(qe.envMapIntensity.value=B.environmentIntensity),Ge&&(he.setValue(N,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&fl(qe,$a),tt&&z.fog===!0&&ct.refreshFogUniforms(qe,tt),ct.refreshMaterialUniforms(qe,z,j,J,u.state.transmissionRenderTarget[E.id]),ls.upload(N,Po(Et),qe,P)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ls.upload(N,Po(Et),qe,P),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&he.setValue(N,"center",I.center),he.setValue(N,"modelViewMatrix",I.modelViewMatrix),he.setValue(N,"normalMatrix",I.normalMatrix),he.setValue(N,"modelMatrix",I.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Le=z.uniformsGroups;for(let He=0,_s=Le.length;He<_s;He++){const Ji=Le[He];L.update(Ji,ri),L.bind(Ji,ri)}}return ri}function fl(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function pl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,B,O){_t.get(E.texture).__webglTexture=B,_t.get(E.depthTexture).__webglTexture=O;const z=_t.get(E);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const O=_t.get(E);O.__webglFramebuffer=B,O.__useDefaultFramebuffer=B===void 0};const ml=N.createFramebuffer();this.setRenderTarget=function(E,B=0,O=0){C=E,w=B,A=O;let z=!0,I=null,tt=!1,rt=!1;if(E){const gt=_t.get(E);if(gt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(gt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(gt.__hasExternalTextures)P.rebindTextures(E,_t.get(E.texture).__webglTexture,_t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Tt=E.depthTexture;if(gt.__boundDepthTexture!==Tt){if(Tt!==null&&_t.has(Tt)&&(E.width!==Tt.image.width||E.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(rt=!0);const Bt=_t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?I=Bt[B][O]:I=Bt[B],tt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?I=_t.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?I=Bt[O]:I=Bt,R.copy(E.viewport),k.copy(E.scissor),U=E.scissorTest}else R.copy(ut).multiplyScalar(j).floor(),k.copy(wt).multiplyScalar(j).floor(),U=$t;if(O!==0&&(I=ml),yt.bindFramebuffer(N.FRAMEBUFFER,I)&&z&&yt.drawBuffers(E,I),yt.viewport(R),yt.scissor(k),yt.setScissorTest(U),tt){const gt=_t.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,gt.__webglTexture,O)}else if(rt){const gt=_t.get(E.texture),Dt=B;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,O,Dt)}else if(E!==null&&O!==0){const gt=_t.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(E,B,O,z,I,tt,rt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&rt!==void 0&&(ft=ft[rt]),ft){yt.bindFramebuffer(N.FRAMEBUFFER,ft);try{const gt=E.texture,Dt=gt.format,Bt=gt.type;if(!Yt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-z&&O>=0&&O<=E.height-I&&N.readPixels(B,O,z,I,Ot.convert(Dt),Ot.convert(Bt),tt)}finally{const gt=C!==null?_t.get(C).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(E,B,O,z,I,tt,rt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=_t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&rt!==void 0&&(ft=ft[rt]),ft){const gt=E.texture,Dt=gt.format,Bt=gt.type;if(!Yt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-z&&O>=0&&O<=E.height-I){yt.bindFramebuffer(N.FRAMEBUFFER,ft);const Tt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.bufferData(N.PIXEL_PACK_BUFFER,tt.byteLength,N.STREAM_READ),N.readPixels(B,O,z,I,Ot.convert(Dt),Ot.convert(Bt),0);const Jt=C!==null?_t.get(C).__webglFramebuffer:null;yt.bindFramebuffer(N.FRAMEBUFFER,Jt);const te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gd(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Tt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,tt),N.deleteBuffer(Tt),N.deleteSync(te),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,O=0){E.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const z=Math.pow(2,-O),I=Math.floor(E.image.width*z),tt=Math.floor(E.image.height*z),rt=B!==null?B.x:0,ft=B!==null?B.y:0;P.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,rt,ft,I,tt),yt.unbindTexture()};const bl=N.createFramebuffer(),gl=N.createFramebuffer();this.copyTextureToTexture=function(E,B,O=null,z=null,I=0,tt=null){E.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1],B=arguments[2],tt=arguments[3]||0,O=null),tt===null&&(I!==0?(Ca("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=I,I=0):tt=0);let rt,ft,gt,Dt,Bt,Tt,Jt,te,ge;const fe=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(O!==null)rt=O.max.x-O.min.x,ft=O.max.y-O.min.y,gt=O.isBox3?O.max.z-O.min.z:1,Dt=O.min.x,Bt=O.min.y,Tt=O.isBox3?O.min.z:0;else{const Ke=Math.pow(2,-I);rt=Math.floor(fe.width*Ke),ft=Math.floor(fe.height*Ke),E.isDataArrayTexture?gt=fe.depth:E.isData3DTexture?gt=Math.floor(fe.depth*Ke):gt=1,Dt=0,Bt=0,Tt=0}z!==null?(Jt=z.x,te=z.y,ge=z.z):(Jt=0,te=0,ge=0);const Zt=Ot.convert(B.format),Et=Ot.convert(B.type);let Ae;B.isData3DTexture?(P.setTexture3D(B,0),Ae=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ae=N.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ae=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const ee=N.getParameter(N.UNPACK_ROW_LENGTH),ri=N.getParameter(N.UNPACK_IMAGE_HEIGHT),da=N.getParameter(N.UNPACK_SKIP_PIXELS),Ge=N.getParameter(N.UNPACK_SKIP_ROWS),$a=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,fe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Dt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Tt);const he=E.isDataArrayTexture||E.isData3DTexture,qe=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const Ke=_t.get(E),Le=_t.get(B),He=_t.get(Ke.__renderTarget),_s=_t.get(Le.__renderTarget);yt.bindFramebuffer(N.READ_FRAMEBUFFER,He.__webglFramebuffer),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let Ji=0;Ji<gt;Ji++)he&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(E).__webglTexture,I,Tt+Ji),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.get(B).__webglTexture,tt,ge+Ji)),N.blitFramebuffer(Dt,Bt,rt,ft,Jt,te,rt,ft,N.DEPTH_BUFFER_BIT,N.NEAREST);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(I!==0||E.isRenderTargetTexture||_t.has(E)){const Ke=_t.get(E),Le=_t.get(B);yt.bindFramebuffer(N.READ_FRAMEBUFFER,bl),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,gl);for(let He=0;He<gt;He++)he?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,I,Tt+He):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,I),qe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Le.__webglTexture,tt,ge+He):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Le.__webglTexture,tt),I!==0?N.blitFramebuffer(Dt,Bt,rt,ft,Jt,te,rt,ft,N.COLOR_BUFFER_BIT,N.NEAREST):qe?N.copyTexSubImage3D(Ae,tt,Jt,te,ge+He,Dt,Bt,rt,ft):N.copyTexSubImage2D(Ae,tt,Jt,te,Dt,Bt,rt,ft);yt.bindFramebuffer(N.READ_FRAMEBUFFER,null),yt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else qe?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ae,tt,Jt,te,ge,rt,ft,gt,Zt,Et,fe.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,tt,Jt,te,ge,rt,ft,gt,Zt,fe.data):N.texSubImage3D(Ae,tt,Jt,te,ge,rt,ft,gt,Zt,Et,fe):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,tt,Jt,te,rt,ft,Zt,Et,fe.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,tt,Jt,te,fe.width,fe.height,Zt,fe.data):N.texSubImage2D(N.TEXTURE_2D,tt,Jt,te,rt,ft,Zt,Et,fe);N.pixelStorei(N.UNPACK_ROW_LENGTH,ee),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ri),N.pixelStorei(N.UNPACK_SKIP_PIXELS,da),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$a),tt===0&&B.generateMipmaps&&N.generateMipmap(Ae),yt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,O=null,z=null,I=0){return E.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,E=arguments[2],B=arguments[3],I=arguments[4]||0),Ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,O,z,I)},this.initRenderTarget=function(E){_t.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,yt.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}class f0{width;height;x0;y0;step;data;constructor(t,e){this.width=e.width,this.height=e.height,this.x0=e.x0,this.y0=e.y0,this.step=e.step,this.data=new Int16Array(t)}bedElevation(t,e){let i=(t-this.x0)/this.step-.5,a=(e-this.y0)/this.step-.5;i<0?i=0:i>this.width-1.001&&(i=this.width-1.001),a<0?a=0:a>this.height-1.001&&(a=this.height-1.001);const n=Math.floor(i),r=Math.floor(a),o=i-n,c=a-r,h=r*this.width,l=h+this.width,d=this.data[h+n],f=this.data[h+n+1],p=this.data[l+n],m=this.data[l+n+1],g=d+(f-d)*o,b=p+(m-p)*o;return(g+(b-g)*c)*.01}waterDepth(t,e){return Math.max(0,-this.bedElevation(t,e))}hitsAbove(t,e,i){return this.bedElevation(t,e)>=i}}const p0={1:"Mirăslău, Mirăslău, aici dispeceratul Giurgiu. Confirmați poziția, vă rog.",2:"Recepționat, Mirăslău. Aveți liber pe sub pod. Atenție la curent, lângă picior trage lateral.",3:"Către toate navele din zona podului Giurgiu-Ruse: reduceți viteza și păstrați ascultarea pe canal.",4:"Mirăslău, aici convoiul care urcă. Vă văd. Ne întâlnim babord la babord, da?",5:"Bine, am înțeles. Eu țin malul românesc. Drum bun, Mirăslău!",6:"Giurgiu, aici remorcherul din port. Am terminat manevra la dană, rămân la mal. Terminat.",7:"Mirăslău, ai grijă, vii prea aproape de picior! Dă-o mai la mijloc!",8:"Mirăslău, aici motonava Amadeus Nova. Trec pe la babordul vostru, am pasageri la bord. Drum bun!",9:"Mirăslău, dispeceratul Giurgiu. Aveți liber la plecare de la dană. Drum bun!",10:"Mirăslău, dispeceratul Giurgiu. V-am notat la dană, convoiul e legat. Bun venit!",11:"Mirăslău, ați trecut podul în siguranță. Continuați pe mijlocul șenalului.",12:"Mirăslău, aveți viteză prea mare lângă port. Reduceți, faceți val la navele legate.",13:"Mirăslău, ați ieșit din șenal. E apă puțină acolo, reveniți între geamanduri.",14:"Mirăslău, ați pus pe uscat? Dați încet înapoi. Dacă nu iese, vă trimitem un remorcher.",15:"Mirăslău, vii drept peste mine! Schimbă de drum, acum!",16:"Mirăslău, ne-am atins! Oprește motoarele! Anunț dispeceratul.",17:"Mirăslău, vin din urma ta și te depășesc. Ține-ți drumul, te rog. Mulțumesc!",18:"Aici Mirăslău. Recepționat, mulțumesc.",19:"[în bulgară] Portul Ruse, aici motonava Balkan. Urc mai departe pe fluviu, la bord totul e în regulă.",20:"[în bulgară] Bună ziua tuturor navelor. Vizibilitatea e bună, vântul e slab. Drum bun!",21:"[în sârbo-croată] Bună ziua, aici motonava Sava. Urcăm mai departe, la bord totul e în regulă. Drum bun!",22:"[în sârbo-croată] Am înțeles, mulțumesc frumos. Rămân pe recepție.",23:"[în ucraineană] Bună ziua. Aici motonava Izmail. Coborâm pe fluviu, la bord totul e bine. Drum bun!",24:"[în ucraineană] Recepționat, mulțumesc. Rămân pe fir.",25:"[în engleză] Bună ziua tuturor stațiilor. Aici motonava Danube Star, urcăm pe fluviu. Cart ușor!",26:"[în engleză] Recepționat, mulțumesc, căpitane. Rămân pe canalul zece.",27:"[în germană] Bună ziua tuturor. Aici motonava Passau, urcăm pe fluviu, la bord totul e în regulă. Drum bun!",28:"[în germană] Am înțeles, mulțumesc frumos. Rămân pe recepție.",29:"[în maghiară] Bună ziua tuturor. Aici motonava Visegrád, urcăm pe fluviu, la bord totul e în regulă. Drum bun!",30:"[în maghiară] Recepționat, mulțumesc frumos. Rămân pe recepție.",31:"[în cehă] Bună ziua tuturor. Aici motonava Vltava, urcăm pe fluviu, la bord totul e în regulă. Drum bun!",32:"[în cehă] Am înțeles, mulțumesc. Rămân pe recepție.",33:"[în rusă] Bună ziua tuturor navelor. Aici motonava Volga, coborâm pe fluviu, la bord totul e în regulă. Drum bun!",34:"[în rusă] Am înțeles, mulțumesc. Rămân pe fir.",35:"[în engleză] Mirăslău, aici nava de pasageri Amadeus Nova. Vă văd în față. Rămân pe partea mea. Cart ușor!",36:"[în engleză] Mirăslău, aici împingătorul Mercur 204, cu convoi. Vă văd. Rămân pe partea mea. Cart ușor, căpitane.",37:"[în engleză] Mirăslău, aici Mercur 308, cu patru barje. Trec încet pe lângă voi. Mulțumesc, căpitane.",38:"[în engleză] Mirăslău, aici împingătorul Vasil Petleshkov. Vă văd în față. Rămân pe partea mea. Cart ușor.",39:"[în engleză] Mirăslău, aici Wien, cu patru barje. Vă văd. Rămân pe partea mea. Mulțumesc, căpitane.",40:"[în engleză] Mirăslău, aici cargoul Călărași. Vă văd în față. Trecem la distanță sigură. Cart ușor.",41:"[în engleză] Mirăslău, aici Rubiships VI. Vă văd. Vă rog țineți-vă drumul, eu îl țin pe al meu. Mulțumesc, căpitane.",42:"[în engleză] Mirăslău, aici tancul Sulina, am marfă periculoasă la bord. Vă rog păstrați distanța. Mulțumesc, căpitane.",43:"[în engleză] Mirăslău, aici Rovinari, cu două barje. Vă văd. Rămân pe partea mea. Totul e bine la bord.",44:"[în engleză] Mirăslău, aici împingătorul Körös, cu două barje. Vă văd. Rămân pe partea mea. Cart ușor, căpitane.",45:"[în engleză] Mirăslău, aici Toro IV, cu două barje. Vă văd în față. Rămân pe partea mea. Cart ușor.",46:"[în engleză] Mirăslău, aici Mercur 208, cu două barje. Trecem acum. Drum bun, căpitane.",47:"[în engleză] Mirăslău, aici remorcherul Zimnicea. Eu sunt mic, vă ocolesc. Nicio problemă. Cart ușor!",48:"[în engleză] Mirăslău, aici Kalocsa. Vă văd. Stau la distanță de voi. Mulțumesc, cart ușor.",49:"[în engleză] Mirăslău, aici un convoi mare, șase barje. Am nevoie de mult loc. Vă rog țineți-vă partea. Mulțumesc.",50:"[în engleză] Mirăslău, veniți drept spre mine! Schimbați de drum, acum!",51:"[în engleză] Mirăslău, m-ați lovit! Opriți motoarele! Anunț portul acum!",52:"[în engleză] Mirăslău, sunt în spatele vostru. Vă depășesc acum. Vă rog țineți-vă drumul. Mulțumesc!",53:"[în engleză] Aici Mirăslău. Vă văd și eu. Mulțumesc, căpitane, cart ușor.",54:"[în engleză] Recepționat, aici Mirăslău. Rămân pe partea mea. Mulțumesc."},Je=Math.PI,er=57.29578,ir=.0174533;function $(s,t,e){return s<t?t:s>e?e:s}function Vi(s,t,e){return s+(t-s)*e}function me(s,t,e,i){const a=i*e,n=t-s;return n>a?s+a:n<-a?s-a:t}function Kc(s,t,e,i){return s+(t-s)*Math.min(e*i,1)}function Pt(s){return Math.trunc(s)}function Ie(s){return Math.round(s)}class m0{data;depth;cb;Dt=.016;Dts=.016;Ceas=0;RealTime=0;Timp=1;Meniu=!0;InPauza=!1;OraZ=1;Ajutor=!0;Harta=!0;RadV=!0;SonV=!0;ConV=!0;RazaR=1200;Pilot=!1;FotT=0;FotF=0;Bt=0;BtH=0;BtT=0;BtC=0;BtCt=0;BtF=0;Ung=0;Priv=!1;TasT=!1;Cam=1;CamQ=1;StrP=0;OrbY=38;OrbP=-17;Dist=10;CabY=0;CabP=-4;CamYaw=0;LcC=0;LcE=0;Zom=0;ZoE=0;CdtV=!1;PortP=2;NrB=4;NrF=-1;Inc=1;ReF=!0;Nl=4;Lf=169.5;Bl=11.4;Yl=0;CamY=0;Sus=0;Masa=779e4;Kr=15300;Pesc=2.3;Xm=75;Iz=37e9;Dz=145e7;RwA=[-5.7,-5.7,-5.7];RwB=[5.7,5.7,5.7];RwM=0;BuA=0;AncN=0;AncF=0;DanF=!1;Impar=!1;NrT=0;NrTv=0;Xc=-950;Yc=0;Psi=.06;U=2.6;Vl=0;R=0;Vx=2.6;Vy=0;Vfund=2.6;VpF=2.6;CrF=0;Cx=0;Cy=0;Ax=0;PanC=0;Cur=1;CurA=0;Adap=1;DrX=0;DrY=0;TrB=2;TrT=2;OrdB=.6667;OrdT=.6667;PwB=.6;PwT=.6;MerB=1;MerT=1;RudO=0;Rud=0;ManB=0;ManT=0;ManK=0;ManU=0;InT=0;AncS=!1;AmF=0;AmV=-1;ArF=0;TinA=0;UgA=0;Stare=0;StV=0;Leg=!0;Legat=!1;DanN=1;DanL=0;NrDana=-1;DanSx=0;DanSy=0;DupaL=0;NumeD="la Giurgiu";Geam=0;UltG=-1;Esuat=!1;LaMal=!1;Pericol=!1;MalX=0;MalY=0;MalH=0;LegH=0;FundX=0;FundY=0;Lovit=0;TimpPod=0;NrLov=0;NrLovV=0;LovV=0;LovB=!1;PenM=0;PenB=0;PenV=0;Mesaj="";MesajT=0;MisS=!1;MisF=1;MisP=0;MisQ=0;MisN=0;MisT=0;MisL=0;MisR=!1;MisXa=-9999;MisText="";FumB=.55;FumR=.55;FumT=0;FB=[.55,.55,.55,.55];FT=[.55,.55,.55,.55];HistT=0;HB=[.6,.6,.6,.6,.6,.6,.6];HT=[.6,.6,.6,.6,.6,.6,.6];RadarSpin=0;Balr=0;TurR=0;PrX=0;PrY=0;RaX=0;RaY=0;AdM=5;AdA=5;IstN=!0;IstT=0;IstC=0;IX=new Array(15).fill(0);IY=new Array(15).fill(0);Alarm=0;BipT=0;PinT=0;EcoT=0;PinV=0;RadNr=0;RadT=0;RadP=5;RadText="";Rasp=0;PauR=0;RzA=0;RzB=0;RzC=0;RzD=0;RzE=0;RzF=0;RzG=0;RzH=0;EsT=0;AfT=0;PoT=0;ZisA=!0;ZisP=!1;ZisT=!1;ZisS=!1;ZisL=!1;FlvI=0;IntA=0;RdVu=-1;GlLeg=!0;GlOn=!1;GlLoc=!1;GlCs=!1;GlSt=0;GlTitlu="-";GlVol=1;GlVu=-1;GlLum=0;CoLum=0;CabL=1;soundState={motIVol:0,motIPitch:1,motJVol:0,motJPitch:1,motTVol:0,motTPitch:1,motoareVol:0,motoarePitch:1,apaVol:.1,podVol:.001,fundalVol:1,radVol:1,navVol:[0,0,0,0],portVol:.001,maneaVol:.7,muzPVol:.5,vociPVol:.4,trenVol:0,sanVol:1};NavD;NavC;NavL;NavB;NavZ;NavM;NavP;NavG;NavI;NavX;NavY;NavO;NavT;NavV;NavW;NavH;NavS;NavU;NavZs;NavOf;NavR;ItN;FaN;FaL;FaB;FaM;FaP;FaE;FlvL;FlvP;BgL;BgA;BgN;BgQ;BgE;BgF;BgG;BgH;BgX;BgY;BgU;BgV;BgW;BgR;BgS;BgM;BgK;BgD;BgC;BgJ;BgI;BgOx;BgOy;BgOu;BgLt;PcX=0;PcY=0;PcL=93.4;MijPD=0;MijPS=0;Laturi=0;Nd0=5e3;Nd1=5e3;Nd2=5e3;Nd3=5e3;RiscV=0;Depas=!1;NavF=0;NavMx=4;NavAs=60;NavUr=1;KbN=0;QaX=0;QaY=0;QaU=0;QaL=0;QaB=0;QbX=0;QbY=0;QbU=0;QbL=0;QbB=0;QPen=0;QHx=0;QHy=0;QKx=0;QKy=0;Dx=0;Dy=0;BaC=1;BaS=0;BaM=1825e3;NumB="";Ts=0;TrD=1;TrS=0;TrY=-672;Ast=6;Fluier=!1;craneAngles=[];grabs;Gu=[0,0];Gm=[.3,.3];buoys=[];bridgeVehS=[];bridgeVehZ=[];bridgeVehPitch=[];cupVis=[!1,!1,!1,!1,!1];cupPos=[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]];lashVis=[!1,!1,!1,!1,!1,!1];constructor(t,e,i={}){this.data=t,this.depth=e,this.cb=i,this.initArrays(),this.grabs=[{yaw:-135.3,ropeLen:14,ropeSwing:0,grabX:22.614,grabY:0,grabZ:7.584,jawAngle:46,loadVis:!1,dumpVis:!1,dumpZ:1.8,dustVis:!1,dustAge:0,motorVol:0},{yaw:124.75,ropeLen:14,ropeSwing:0,grabX:22.614,grabY:0,grabZ:7.584,jawAngle:46,loadVis:!1,dumpVis:!1,dumpZ:1.8,dustVis:!1,dustAge:0,motorVol:0}],this.craneAngles=[...t.trafic.MacA],this.bridgeVehS=new Array(t.trafic.LinS.length).fill(0),this.bridgeVehZ=new Array(t.trafic.LinS.length).fill(34.51),this.bridgeVehPitch=new Array(t.trafic.LinS.length).fill(0),this.buoys=t.GeaX.map(()=>({x:0,y:0,z:0,w:0,p:0,q:0,a:0,b:0,s:0,c:0})),this.PortP=2,this.Convoi(),this.Reia()}initArrays(){const t=this.data.FLOTA,e=this.data.BARJE;this.NavD=[...t.NavD],this.NavC=[...t.NavC],this.NavL=[...t.NavL],this.NavB=[...t.NavB],this.NavZ=[...t.NavZ],this.NavM=[...t.NavM],this.NavP=[...t.NavP],this.NavG=[...t.NavG],this.NavI=[...t.NavI],this.NavX=[...t.NavX],this.NavY=[...t.NavY],this.NavO=[...t.NavO],this.NavT=[...t.NavT],this.NavV=[...t.NavV],this.NavW=[...t.NavW],this.NavH=[...t.NavH],this.NavS=[...t.NavS],this.NavU=[...t.NavU],this.NavZs=[...t.NavZs],this.NavOf=[...t.NavOf],this.NavR=[...t.NavR],this.ItN=[...t.ItN],this.FaN=[...t.FaN],this.FaL=[...t.FaL],this.FaB=[...t.FaB],this.FaM=[...t.FaM],this.FaP=[...t.FaP],this.FaE=[...t.FaE],this.FlvL=[...t.FlvL],this.FlvP=[...t.FlvP],this.BgL=[...e.BgL],this.BgA=[...e.BgA],this.BgN=[...e.BgN],this.BgQ=[...e.BgQ],this.BgE=[...e.BgE],this.BgF=[...e.BgF],this.BgG=[...e.BgG],this.BgH=[...e.BgH],this.BgX=[...e.BgX],this.BgY=[...e.BgY],this.BgU=[...e.BgU],this.BgV=[...e.BgV],this.BgW=[...e.BgW],this.BgR=[...e.BgR],this.BgS=[...e.BgS],this.BgM=[...e.BgM],this.BgK=[...e.BgK],this.BgD=[...e.BgD],this.BgC=[...e.BgC],this.BgJ=[...e.BgJ],this.BgI=[...e.BgI],this.BgOx=[...e.BgOx],this.BgOy=[...e.BgOy],this.BgOu=[...e.BgOu],this.BgLt=[...e.BgLt]}pereche(t,e){let i=0;for(let a=0;a<8;a++)this.BgL[a]>.5&&Math.abs(this.BgN[a]-t)<.1&&Math.abs(Math.abs(this.BgQ[a]-e)-5.56)<.3&&i++;return i>1.5}locOccupied(t,e){for(let i=0;i<8;i++)if(this.BgL[i]>.5&&Math.abs(this.BgN[i]-t)<.1&&Math.abs(this.BgQ[i]-e)<.3)return!0;return!1}Formatie(){this.ReF=!1,this.DanF=!1,this.Impar=!1,this.NrF=this.NrB,this.NrTv=0,this.AncF=0;const t=this.NrB>4.5?11.12:5.56;for(let e=0;e<8;e++)this.BgL[e]=e+.5<this.NrB?1:0,this.BgA[e]=0,this.BgE[e]=0,this.BgF[e]=0,this.BgG[e]=0,this.BgH[e]=0,this.BgV[e]=0,this.BgW[e]=0,this.BgR[e]=0,this.BgS[e]=0,this.BgC[e]=0,this.BgK[e]=-1,this.BgX[e]=9e5,this.BgN[e]=e>5?2:e===2||e===3||e===5?1:0,this.BgQ[e]=e===4||e===5?0:(e>5?5.56:t)*(e===0||e===2||e===6?1:-1)}Convoi(){(this.ReF||Math.abs(this.NrB-this.NrF)>.5)&&this.Formatie();const t=this.Xm;let e=0,i=17.3,a=-5.7,n=5.7,r=0;for(let m=0;m<3;m++)this.RwA[m]=99,this.RwB[m]=-99;let o=0;for(let m=0;m<8;m++)if(this.BgM[m]=1,this.BgL[m]>.5){e+=1,r+=this.BgA[m];const g=Pt(this.BgN[m]+.1);this.RwA[g]=Math.min(this.RwA[g],this.BgQ[m]-5.84),this.RwB[g]=Math.max(this.RwB[g],this.BgQ[m]+5.84),a=Math.min(a,this.BgQ[m]-5.84),n=Math.max(n,this.BgQ[m]+5.84),92.7+76.8*this.BgN[m]>i&&(i=92.7+76.8*this.BgN[m],o=g)}e<.5&&(o=0,this.RwA[0]=-5.7,this.RwB[0]=5.7),this.Nl=e,this.Lf=i,this.RwM=o,this.AncN=r,this.Bl=(n-a)*.5,this.Yl=(n+a)*.5,this.CamY=(this.RwA[o]+this.RwB[o])*.5,this.Sus=this.NrB>.5?(1-this.Inc)*1.6:0,this.Masa=49e4,this.Kr=4750,e>.5&&(this.Masa=49e4+e*(3e5+1525e3*this.Inc),this.Kr=2600+(2.8+(e-2)*.6)*(1200+1975*this.Inc)),this.Pesc=e>.5?Math.max(2,.7+1.6*this.Inc):2,this.IstN=!0,this.Xm=e<.5?0:(i-19.5)*.5;const c=(i+17.3)/186.8;this.Iz=37e9*(this.Masa/77e5)*c*c,this.Dz=145e7*c*c*Math.sqrt(c),e>.5&&(this.Dz*=.4+.6*this.Inc),this.Xc+=(this.Xm-t)*Math.cos(this.Psi),this.Yc+=(this.Xm-t)*Math.sin(this.Psi);const h=o>0?o-1:0;this.BuA=this.RwB[h]-this.RwA[h]>this.RwB[o]-this.RwA[o]+1||Math.abs(this.RwB[h]+this.RwA[h]-this.RwB[o]-this.RwA[o])>1?1:0;for(let m=0;m<5;m++)this.cupVis[m]=!1;let l=!1,d=!1;for(let m=0;m<3;m++){const g=5.56*m-5.56,b=5.56*m-5.56;this.pereche(0,g)&&(l?(this.cupVis[2]=!0,this.cupPos[2]=[0,b,this.Sus]):(this.cupVis[0]=!0,this.cupPos[0]=[0,b,this.Sus],l=!0),this.pereche(1,g)&&(d?(this.cupVis[3]=!0,this.cupPos[3]=[0,b,this.Sus]):(this.cupVis[1]=!0,this.cupPos[1]=[0,b,this.Sus],d=!0))),this.pereche(1,g)&&this.pereche(2,g)&&(this.cupVis[4]=!0,this.cupPos[4]=[76.8,b,this.Sus])}const f=this.pereche(0,0),p=this.locOccupied(0,0);for(let m=0;m<6;m++){const g=m%3===0?this.Inc>.8:m%3===1?this.Inc>.2&&this.Inc<.8:this.Inc<.2;this.lashVis[m]=(m<3?f:p)&&g}}Reia(){if(this.AncS=!1,this.AmF=0,this.AmV=-1,this.ArF=0,this.TinA=0,this.MisQ=0,this.MisN=0,this.MisS&&this.MisF===2&&(this.Inc=1),this.MisS&&this.MisF===3&&(this.Inc=0,this.NrB=1,this.ConV=!0),this.ReF=!0,this.Convoi(),this.MisS&&this.MisF===3&&(this.BgL[0]=0,this.BgA[0]=1,this.BgX[0]=-3330,this.BgY[0]=-640,this.BgU[0]=2.404,this.BgOx[0]=-3330,this.BgOy[0]=-640,this.BgOu[0]=2.404,this.Convoi()),this.Xc=-950,this.Yc=this.data.Banda[139],this.Psi=.06,this.U=2.6,this.Vl=0,this.R=0,this.TrB=2,this.TrT=2,this.OrdB=.6667,this.OrdT=.6667,this.PwB=.6,this.PwT=.6,this.RudO=0,this.Rud=0,this.Stare=0,this.Geam=0,this.Esuat=!1,this.LaMal=!1,this.MesajT=0,this.Ceas=0,this.OrbY=38,this.OrbP=-17,this.Dist=10,this.CabY=0,this.CabP=-4,this.CamYaw=-2,this.UltG=-1,this.Mesaj="",this.RadP=5,this.RadT=0,this.RzA=0,this.RzB=0,this.RzC=0,this.RzD=0,this.RzE=0,this.RzF=0,this.RzG=0,this.RzH=0,this.EsT=0,this.AfT=0,this.PoT=0,this.ZisA=!0,this.ZisP=!1,this.ZisT=!1,this.ZisS=!1,this.ZisL=!1,this.NrLovV=this.NrLov,this.MisL=this.NrLov,this.MisP=0,this.MisT=0,this.MisR=!1,this.Rasp=0,this.HistT=0,this.IstN=!0,this.FumT=0,this.FB=[.55,.55,.55,.55],this.FT=[.55,.55,.55,.55],this.MerB=1,this.MerT=1,this.HB=[.6,.6,.6,.6,.6,.6,.6],this.HT=[.6,.6,.6,.6,.6,.6,.6],this.Xc=this.Xc+this.Xm-75,this.Pilot=!1,this.Leg=!0,this.Legat=!1,this.DupaL=0,this.PortP>0){const t=this.PortP-1;this.DanN=t,this.NumeD=t===0?"la Ruse Est":t===1?"la Giurgiu":"la Ruse Vest",this.Psi=this.data.DanU[t]+(t===0?Je:0),this.DanL=0,this.NrB>6.5&&t>0&&(this.DanL=t===1?-19:32);const e=this.data.DanU[t],i=this.data.DanS[t];this.Xc=this.data.DanX[t]+this.DanL*Math.cos(e)-i*Math.sin(e)*(this.Bl+1)-(this.Lf-17.3-2*this.Xm)*.5*Math.cos(this.Psi),this.Yc=this.data.DanY[t]+this.DanL*Math.sin(e)+i*Math.cos(e)*(this.Bl+1)-(this.Lf-17.3-2*this.Xm)*.5*Math.sin(this.Psi),this.U=0,this.TrB=0,this.TrT=0,this.OrdB=0,this.OrdT=0,this.PwB=0,this.PwT=0,this.MerB=0,this.MerT=0,this.FB=[-.16,-.16,-.16,-.16],this.FT=[-.16,-.16,-.16,-.16],this.Stare=3,this.StV=0,this.CamYaw=this.Psi*er}this.Adap=1,this.NavF=0,this.NavMx=4,this.NavAs=60,this.NavUr=1;for(let t=0;t<9;t++){this.SchimbaNava(t),this.NavX[t]=this.Xc+this.NavI[t],this.NavMx<8.5&&!(t===0||t===2||t===4||t===6)&&(this.NavX[t]=9e4),(this.NavX[t]<-7650||this.NavX[t]>5850)&&(this.NavX[t]=9e4),this.NavO[t]=this.NavZ[t],this.NavT[t]=this.NavZ[t],this.NavV[t]=this.NavC[t],this.NavW[t]=this.NavC[t],this.NavH[t]=0,this.NavS[t]=0,this.NavU[t]=this.NavD[t]>0?0:Je;const e=$((this.NavX[t]+7900)/50,0,279.9),i=Pt(e),a=e-i,n=this.NavD[t]>0?Vi(this.data.MijD[i],this.data.MijD[i+1],a):Vi(this.data.MijS[i],this.data.MijS[i+1],a);this.NavY[t]=n+this.NavO[t]}this.updateBargeWorldPositions()}SchimbaNava(t){this.NavR[t]=this.NavR[t]+1<this.FaN[t]-.5?this.NavR[t]+1:0;const e=Pt(t*4+this.NavR[t]+.1);this.NavL[t]=this.FaL[e],this.NavB[t]=this.FaB[e],this.NavM[t]=this.FaM[e],this.NavP[t]=this.FaP[e],this.NavOf[t]=this.FaE[e]}tick(t,e){this.Dt=Math.min(t,.1),this.RealTime+=this.Dt,this.Soarece(e),this.Fotografie(e),!this.Meniu&&(e.justPressed.has("Tab")||this.Bt===21)&&(this.InPauza=!this.InPauza),this.InPauza?((e.justPressed.has("Escape")||this.Bt===24)&&this.cb.onQuit?.(),this.Camere(e),this.Priveste(e),this.updateCameraDerived()):this.Joaca(e)}Fotografie(t){this.FotF=Math.max(this.FotF-this.Dt*3,0),this.FotT>0?(this.FotT-=1,this.FotT===2&&this.cb.onScreenshot?.(),this.FotT===0&&(this.FotF=1,this.Mesaj="Poză salvată în descărcări (Miraslau.png).",this.MesajT=5)):(t.justPressed.has("F12")||this.Bt===28)&&(this.FotT=5)}Joaca(t){this.Meniu?(this.Pornire(t),this.Priveste(t)):this.Comenzi(t),this.Fizica(),this.Lovituri(),this.Acostare(t),this.Nave(),this.Legate(),this.Libere(),this.MisS&&!this.Meniu&&(this.MisF===1?this.Misiune():this.MisF===2?this.MisDoi():this.MisTrei()),this.Aseaza(),this.CuRadio(),this.updateCameraDerived(),this.Ecrane_(),this.Meniu||this.Radio(),this.Sunete(),this.PodTick()}Soarece(t){this.Bt=0,this.BtF=Math.max(this.BtF-this.Dt,0),this.BtCt-=this.Dt;const e=Math.max(t.viewportW,1),i=Math.max(t.viewportH,1),a=Math.min(i/1080,e/1960),n=(t.mouseX-e*.5)/a,r=(t.mouseY-i)/a+113,o=t.mouseLeftJustPressed,c=t.mouseLeftDown;let h=0;const l=n-(n>0?852:-852);if(Math.abs(l)<88&&Math.abs(r)<98.9?h=Pt(1.01+(l>0?1:0)+(n>0?12:0)+2*Pt((r+99)/33)):Math.abs(n+852)<88&&Math.abs(r+136)<16.5?h=n<-852?25:26:Math.abs(n+852)<88&&Math.abs(r+169)<16.5?h=n<-852?27:48:Math.abs(n+718.5)<44&&Math.abs(r+152.5)<33?h=r>-152.5?49:50:Math.abs(n-852)<44&&Math.abs(r+127)<16.5?h=28:r>96?h=0:Math.hypot(n+400,r)<97?h=31:Math.hypot(n,r)<97?h=32:Math.hypot(n-400,r)<97?h=33:Math.abs(n+621)<100&&r>56?h=70:Math.abs(n+621)<100&&r>-18?h=10:Math.abs(n-621)<120&&Math.abs(r+28)<32?h=n<621?18:44:Math.abs(n-621)<120&&Math.abs(r-52)<32&&(h=n<621?45:17),this.RadV&&n>e*.5/a-386&&n<e*.5/a-34&&r>-425&&r<-161&&(h=46),this.ConV&&this.NrB>.5){const d=n+e*.5/a-14,f=r+642;if(d>0&&d<420&&f>0&&f<180){h=69;for(let p=0;p<8;p++)if(p+.5<this.NrB){this.BgL[p]>.5&&Math.abs(d-90-76*this.BgN[p])<36&&Math.abs(f-62-2.5*this.BgQ[p])<13&&(h=71+p);const m=Pt(p*.25+.01),g=d-12-99*(p-4*m),b=f-112-31*m;g>0&&g<95&&b>0&&b<28&&(h=g>66?81+p:71+p)}}}if(this.Meniu){h=0;const d=r+255;for(const[f,[,p,m,g,b]]of Object.entries(this.data.MEN))if(Math.abs(n-p)<g*.5&&Math.abs(d+m)<b*.5){h=Number(f);break}}if(this.BtH=h,o?(this.BtT=h,this.Bt=h,this.BtF=.18):c||(this.BtT=0),this.BtT>30&&this.BtT<34){const d=n-400*this.BtT+12800;this.Ung=er*Math.atan2(d,-r),Math.hypot(d,r)<14&&(this.Ung=0)}this.Priv=c&&this.BtT===0||t.mouseRightDown,this.Bt>21&&this.Bt<25?this.BtC!==this.Bt||this.BtCt<0?(this.BtC=this.Bt,this.BtCt=4,this.Mesaj=this.Bt===23?"Mai apasă o dată ca să începi de la capăt.":this.Bt===22?"Mai apasă o dată ca să alegi alt loc de plecare.":"Mai apasă o dată ca să ieși din joc.",this.MesajT=4,this.Bt=0):this.BtC=0:this.Bt>0&&(this.BtC=0)}Pornire(t){const e=this.Bt;e===103&&(this.MisS=!1),(e===104||e===105||e===106)&&(this.MisS=!0,this.MisF=e-103),(e>50&&e<61||e===63||e===64||e>102&&e<107)&&(e===51&&(this.PortP=2),e===52&&(this.PortP=1),e===53&&(this.PortP=3),e===54&&(this.PortP=0),e>54&&e<58&&(this.NrB=2*e-110),(e===63||e===64)&&(this.NrB=2*e-120),e>57&&e<61&&(this.Inc=.5*e-29),this.MisS?(this.PortP=this.MisF===1?0:2,this.NrB=this.MisF===3?1:Math.max(this.NrB,this.MisF===1?6:2)):this.NrB>.5&&this.NrB<1.5&&(this.NrB=2),this.Convoi(),this.Reia()),(e===66||e===68)&&(this.OraZ=e-65),(e===61||t.justPressed.has("Enter"))&&(this.Meniu=!1,this.BtT=0,this.Dist=10,this.Mesaj=this.Stare===3?"Convoiul e legat la chei. Apasă PARÂME (L) ca să îl dezlegi, apoi manetele.":"Drum bun! Manetele cu W și S, cârma cu A și D sau cu mouse-ul pe cadrane.",this.MesajT=12,this.MisS&&(this.Mesaj=this.MisF===1?"Misiune: treci convoiul pe sub pod, cel mult 4 barje o dată. Pașii sunt scriși sus.":this.MisF===2?"Misiune: du barjele la Ruse Est și adu-le înapoi încărcate. Pașii sunt scriși sus.":"Misiune: adu barja goală din Bazinul Veriga la cheul Giurgiu. Pașii sunt scriși sus.")),(e===62||t.justPressed.has("Escape"))&&this.cb.onQuit?.()}ApasaGloria(){this.GlOn=!this.GlOn||this.GlLoc!==(this.Cam===9),this.GlLoc=this.Cam===9,this.GlOn?(this.GlLoc&&(this.GlCs=!this.GlCs,this.Mesaj=this.GlCs?"Cântă combina Palladium.":"Cântă casetofonul de pe pat.",this.MesajT=4),this.cb.onSpotify?.("porneste"),this.GlVu=-1):(this.cb.onSpotify?.("opreste"),this.GlSt=0)}CuRadio(){let t=this.CamQ===0?1:this.CamQ>2?.45:.3;this.CamQ>4&&(t=this.CamQ===5?.12:.02),this.GlLoc&&(t*=.2),this.RadT>0&&(t*=.45),this.Cam===9&&(t=1),this.GlVol=t,this.CabL=this.Cam===9&&this.GlOn?.35:1,this.GlOn&&Math.abs(t-this.GlVu)>.01&&(this.GlVu=t,this.cb.onSpotify?.(`volum ${t.toFixed(3)}`)),this.GlLum=me(this.GlLum,this.GlOn&&!this.GlLoc?1:0,this.Dt,2.5),this.CoLum=me(this.CoLum,this.GlOn&&this.GlLoc&&this.GlCs?1:0,this.Dt,2.5)}Spune(){if(this.MesajT=6,this.NrB<=.5)this.Mesaj="Doar împingătorul, fără barje. Pornește și se oprește repede.";else{const t=this.Inc>.8?"pline":this.Inc>.2?"pe jumătate pline":"goale",e=this.Masa>35e5?": greu de pornit, greu de oprit.":": mai ușor decât un convoi plin.";this.Mesaj=`${Pt(this.NrB+.1)} barje ${t}${e}`}}ClicBarje(){if(this.Bt===70&&(this.ConV=!this.ConV),this.Bt>70&&this.Bt<79&&this.Stare!==2){const t=this.Bt-71;this.NumB=`Barja ${t+1}`,this.MesajT=9,this.BgL[t]>.5?this.Dezleaga(t):this.BgK[t]>-.5?this.Leaga(t):this.BgK[t]<-1.5?this.Mesaj=`${this.NumB} stă prea oblic față de convoi. Vino în linie cu ea.`:this.Mesaj=`${this.NumB} e prea departe ca să o legi. Vino încet cu prova la ea, sub 13 metri.`}if(this.Bt>80&&this.Bt<89&&this.Stare!==2){const t=this.Bt-81,e=`barjei ${t+1}`;this.MesajT=9,this.BgA[t]>.5?(this.BgA[t]=0,this.Mesaj=`Ancora ${e}${this.BgL[t]>.5?" e ridicată.":" e ridicată. Acum o duce curentul."}`):this.Vfund>2.5&&this.BgL[t]>.5?this.Mesaj="Prea repede pentru ancoră. Încetinește sub 9 km/h.":(this.BgA[t]=1,this.cb.onSfx?.("lant",this.CamQ===0?.25:.5,.9),this.Mesaj=`Ancora ${e}${this.BgL[t]>.5?" e la fund și ține tot convoiul pe loc.":" e la fund. Barja stă pe loc."}`),this.Convoi()}}Dezleaga(t){let e=!0,i=!1,a=!1,n=0,r=!1;for(let o=0;o<8;o++)if(this.BgL[o]>.5&&o!==t&&(Math.abs(this.BgN[o]-this.BgN[t]-1)<.1&&Math.abs(this.BgQ[o]-this.BgQ[t])<10&&(e=!1),Math.abs(this.BgN[o]-this.BgN[t])<.1)){n++,this.BgQ[o]>this.BgQ[t]?i=!0:a=!0,this.BgN[o]<.5&&Math.abs(this.BgQ[o])<6&&(r=!0);for(let c=0;c<8;c++)this.BgL[c]>.5&&Math.abs(this.BgN[o]-this.BgN[c]-1)<.1&&Math.abs(this.BgQ[o]-this.BgQ[c])<6&&(r=!0)}Math.abs(this.U)>1.5?this.Mesaj="Prea repede ca să dezlegi o barjă. Oprește întâi convoiul.":e?i&&a?this.Mesaj=`${this.NumB} e prinsă la mijloc. Dezleagă întâi una de pe margine.`:n>.5&&!r?this.Mesaj=`${this.NumB} o ține pe cea de lângă ea. Dezleagă întâi barja de pe margine.`:(this.BgL[t]=0,this.BgV[t]=this.Vx-this.R*(this.BgY[t]-this.Yc),this.BgW[t]=this.Vy+this.R*(this.BgX[t]-this.Xc),this.BgR[t]=this.R,this.BgS[t]=0,this.BgK[t]=-1,this.BgOx[t]=this.BgX[t],this.BgOy[t]=this.BgY[t],this.BgOu[t]=this.BgU[t],this.BgC[t]=6,this.Impar=!0,this.Mesaj=this.BgA[t]>.5?`${this.NumB} e dezlegată și stă la ancoră.`:`${this.NumB} e dezlegată și o duce curentul. Apasă pe ancora ei ca să stea pe loc.`,this.Stare===3&&(this.DanF=!0,this.BgA[t]=2,this.Mesaj=`${this.NumB} e dezlegată de convoi și rămâne legată la chei.`),this.Convoi()):this.Mesaj=`${this.NumB} are altă barjă în față. Dezleag-o întâi pe aceea.`}Leaga(t){if(Math.hypot(this.Vx-this.BgV[t],this.Vy-this.BgW[t])>1.8&&this.Stare!==3)this.Mesaj=`Vii prea repede ca să legi barja ${t+1}. Încetinește lângă ea.`;else{this.BgN[t]=Pt(this.BgK[t]*.1+.01),this.BgQ[t]=5.56*(this.BgK[t]-10*this.BgN[t]-2),this.BgH[t]=Ie((this.BgU[t]-this.Psi)/Je),this.BgG[t]=this.BgU[t]-this.Psi-Je*this.BgH[t];const e=Math.cos(this.Psi),i=Math.sin(this.Psi);this.BgE[t]=(this.BgX[t]-this.Xc)*e+(this.BgY[t]-this.Yc)*i+this.Xm-55.55-76.8*this.BgN[t],this.BgF[t]=(this.BgY[t]-this.Yc)*e-(this.BgX[t]-this.Xc)*i-this.BgQ[t];const a=3e5+1525e3*this.Inc;this.Stare<2&&(this.U+=((this.BgV[t]-this.Vx)*e+(this.BgW[t]-this.Vy)*i)*a/(a+this.Masa),this.Vl+=((this.BgW[t]-this.Vy)*e-(this.BgV[t]-this.Vx)*i)*a/(a+this.Masa)),this.BgL[t]=1,this.BgA[t]=0,this.BgS[t]=0,this.BgK[t]=-1,this.Stare===3&&(this.DanF=!0),this.Convoi(),this.Mesaj=this.Nl>this.NrB-.5?`${this.NumB} e legată. Convoiul e din nou întreg.`:`${this.NumB} e legată. Vinciurile o strâng la loc.`}}Comenzi(t){const e=t.justPressed,i=t.held,a=this.Bt;(e.has("KeyG")||a===17)&&this.ApasaGloria(),(a===19||a===20)&&!this.GlOn&&(this.Mesaj="Pornește întâi radioul.",this.MesajT=4),this.GlOn&&(e.has("KeyJ")||a===19)&&this.cb.onSpotify?.("dinainte"),this.GlOn&&(e.has("KeyK")||a===20)&&this.cb.onSpotify?.("urmatoarea"),(e.has("F1")||a===16)&&(this.Ajutor=!this.Ajutor),(e.has("KeyM")||a===15)&&(this.Harta=!this.Harta),(e.has("KeyF")||a===13)&&(this.RadV=!this.RadV),(e.has("KeyV")||a===14)&&(this.SonV=!this.SonV),(e.has("KeyZ")||a===46)&&(this.RazaR=this.RazaR<600?800:this.RazaR<900?1200:this.RazaR<1300?1600:this.RazaR<1700?2e3:500),(e.has("KeyR")||a===23)&&this.Reia(),(e.has("Escape")||a===24)&&this.cb.onQuit?.(),(e.has("KeyH")||a===12)&&this.cb.onSfx?.("sirena",.9,1),a===48&&(this.MesajT=8,this.AncS?(this.AncS=!1,this.Mesaj="Se ridică ancorele lui Mirăslău."):this.Vfund>2.5?this.Mesaj="Prea repede pentru ancoră. Încetinește sub 9 km/h.":(this.AncS=!0,this.Mesaj="Ancorele lui Mirăslău coboară. Țin nava când ajung la fund."),(this.AncS||this.Vfund<2.5)&&this.cb.onSfx?.("lant",this.CamQ===0?.35:.9,this.AncS?1:.75)),e.has("KeyT")&&(this.Timp=this.Timp>3.5?1:this.Timp*2),a===44&&(this.Timp=Math.abs(this.Timp-2)<.5?1:2),a===45&&(this.Timp=this.Timp>3.5?1:4),this.Camere(t),(e.has("KeyP")||a===18)&&(this.Pilot=!this.Pilot),this.ClicBarje();const n=e.has("KeyB")||a===9,r=e.has("KeyN")||a===10;if(this.MisS&&(n||r)?(this.Mesaj="În misiune, barjele și încărcătura rămân cum le-ai ales la pornire.",this.MesajT=7):this.NrB>this.Nl+.5&&(n||r)?(this.Mesaj="Ai barje dezlegate. Leagă-le la loc sau apasă R ca să o iei de la capăt.",this.MesajT=7):this.Stare!==2&&n?(this.NrB=this.NrB>7.5?0:this.NrB+2,this.Convoi(),this.Spune()):this.Stare!==2&&r&&(this.NrB>.5&&(this.Inc=this.Inc>.8?0:this.Inc+.5,this.Convoi()),this.Spune()),(e.has("KeyO")||a===22)&&(this.Meniu=!0,this.Cam=1,this.OrbY=38,this.OrbP=-17,this.Pilot=!1,this.Timp=1,this.Reia()),this.Stare<2){e.has("KeyW")&&(this.TrB=this.TrB<-.5?0:Math.min(this.TrB+1,3),this.TrT=this.TrT<-.5?0:Math.min(this.TrT+1,3)),e.has("KeyS")&&(this.TrB=$(this.TrB-1,-3,3),this.TrT=$(this.TrT-1,-3,3)),e.has("KeyE")&&(this.TrB=$(this.TrB+1,-3,3),this.TrT=$(this.TrT-1,-3,3)),e.has("KeyQ")&&(this.TrB=$(this.TrB-1,-3,3),this.TrT=$(this.TrT+1,-3,3)),e.has("Numpad7")&&(this.TrB=$(this.TrB+1,-3,3)),e.has("Numpad4")&&(this.TrB=$(this.TrB-1,-3,3)),e.has("Numpad9")&&(this.TrT=$(this.TrT+1,-3,3)),e.has("Numpad6")&&(this.TrT=$(this.TrT-1,-3,3)),this.BtT>30&&this.BtT<34&&(Math.abs(this.TrB-this.ManK)>.1||Math.abs(this.TrT-this.ManU)>.1||i.has("KeyD")||i.has("KeyA")||i.has("Space")||i.has("KeyX"))&&(this.BtT=99),this.BtT===31&&Math.abs(this.Ung)<150&&(this.TrB=$(Ie(this.Ung/40),-3,3)),this.BtT===33&&Math.abs(this.Ung)<150&&(this.TrT=$(Ie(this.Ung/40),-3,3)),this.BtT===32&&Math.abs(this.Ung)<150&&(this.Pilot=!1,this.RudO=Math.abs(this.Ung)<4?0:$(this.Ung/3,-35,35));let o=0;if(i.has("KeyD")&&(o+=1),i.has("KeyA")&&(o-=1),o!==0&&(this.Pilot=!1),this.RudO=$(this.RudO+o*this.Dt*16,-35,35),i.has("Space")&&(this.RudO=0),(e.has("KeyX")||a===8)&&(this.TrB=0,this.TrT=0),this.Pilot){const c=$((this.Xc+7900)/50,0,279.9),h=Pt(Math.min(c+5,226)),l=Math.cos(this.Psi)>0?this.data.Banda[h]:this.data.BandS[h],d=this.PanC+$((l-this.Yc)*.0045,-.16,.16);this.RudO=$((d-this.Psi)*260-this.R*9e3,-30,30)}}else this.TrB=0,this.TrT=0,this.RudO=0;this.OrdB=this.TrB/3,this.OrdT=this.TrT/3,this.ManK=this.TrB,this.ManU=this.TrT,this.Priveste(t)}Camere(t){const e=t.justPressed,i=this.Bt;let a=-1;e.has("KeyC")&&(this.Cam===1?a=0:this.Cam===0?a=3:this.Cam===3?a=4:this.Cam===4?a=2:this.Cam===2?a=5:this.Cam===5?a=6:this.Cam===6?a=7:this.Cam===7?a=8:this.Cam===8?a=9:this.Cam===9?a=10:this.Cam===10&&this.StrP<.5?(a=10,this.StrP=1):this.Cam===10?(a=11,this.StrP=0):this.Cam===11&&this.StrP<1.5?(a=11,this.StrP+=1):a=1),(e.has("Digit1")||i===1)&&(a=1),(e.has("Digit2")||i===2)&&(a=0),(e.has("Digit3")||i===3)&&(a=3),(e.has("Digit4")||i===4)&&(a=4),(e.has("Digit5")||i===5)&&(a=2),(e.has("Digit6")||i===6)&&(a=5),(e.has("Digit7")||i===7)&&(a=6),(e.has("Digit8")||i===25)&&(a=7),(e.has("Digit9")||i===26)&&(a=8),i===27&&(a=9),i===49&&(this.StrP=this.Cam===10&&this.StrP<.5?1:0,a=10),i===50&&(this.StrP=this.Cam===11&&this.StrP<1.5?this.StrP+1:0,a=11),a>=0&&(this.Cam=a,this.OrbY=a===2?0:38,this.OrbP=a===2?-26:-17,this.Dist=a===2?380:10,this.CabY=0,this.CabP=a===4||a===5?-9:a===6||a===11?4:a===10?1:a===7?-5:a===9?-9:-4,this.LcC=0,this.LcE=0,this.Zom=0,this.ZoE=0),this.CamQ=this.Cam===9?0:this.Cam>9?6:this.Cam}Priveste(t){const e=this.Priv?t.mouseDeltaX*.14:0,i=this.Priv?-t.mouseDeltaY*.14:0;this.Cam===0||this.Cam>2?(this.CabY=$(this.CabY+e*1.5/(1+this.ZoE),-170,170),this.CabP=$(this.CabP+i*1.5/(1+this.ZoE),-60,30),t.wheelDelta>0&&(this.Cam!==9||this.LcC>1.5)&&(this.Zom=Math.min(this.Zom*1.18+.18,4)),t.wheelDelta<0&&(this.Zom=Math.max((this.Zom-.18)/1.18,0))):(this.OrbY+=e*2,this.OrbP=$(this.OrbP+i*1.5,-80,-1.5)),this.Cam===9&&t.wheelDelta>0&&(this.LcC=Math.min(this.LcC+1,2)),this.Cam===9&&t.wheelDelta<0&&this.ZoE<.1&&(this.LcC=Math.max(this.LcC-1,0)),t.wheelDelta>0&&(this.Dist=Math.max(this.Dist*.9,this.Cam===2?100:4)),t.wheelDelta<0&&(this.Dist=Math.min(this.Dist*1.1,this.Cam===2?900:90))}Fizica(){const t=this.Dt*(this.Meniu&&this.Stare!==3?0:this.Timp);this.Dts=t,this.Ceas+=t,this.MerB=me(this.MerB,Math.abs(this.TrB)>.5?1:0,t,Math.abs(this.TrB)>.5?1.2:.28),this.MerT=me(this.MerT,Math.abs(this.TrT)>.5?1:0,t,Math.abs(this.TrT)>.5?1.2:.28),this.PwB=me(this.PwB,this.OrdB,t,Math.abs(this.TrB)>.5?.09:.2),this.PwT=me(this.PwT,this.OrdT,t,Math.abs(this.TrT)>.5?.09:.2),this.Rud=me(this.Rud,this.RudO,t,4.5);const e=$((this.Xc+7900)/50,0,279.9),i=Pt(e),a=e-i;this.Ax=Vi(this.data.Axa[i],this.data.Axa[i+1],a),this.PanC=Math.atan2(this.data.Axa[i+1]-this.data.Axa[i],50);const n=$(Math.abs(this.Yc-this.Ax)/400,0,1);if(this.Cur=1.05*(1-.6*n*n*n)*this.Adap,this.Cx=this.Cur*Math.cos(this.PanC)+this.DrX,this.Cy=this.Cur*Math.sin(this.PanC)+this.DrY,this.AncF=me(this.AncF,this.AncN>.5?1:0,t,.12),this.AncF>0&&(this.Cx*=1-this.AncF,this.Cy*=1-this.AncF,this.U*=Math.max(1-t*this.AncF*(Math.abs(this.U)>.3?.25:2),0),this.R*=Math.max(1-t*this.AncF*.5,0),(Math.abs(this.TrB)>.5||Math.abs(this.TrT)>.5)&&this.MesajT<.1&&this.AncF>.9&&this.Stare<2&&(this.Mesaj="Convoiul stă la ancoră. Ridică ancora din desenul convoiului.",this.MesajT=4)),this.AmF=me(this.AmF,this.AncS?1:0,this.Dt,this.AncS?.2:.11),this.ArF=me(this.ArF,this.AmF>.97?1:0,t,.15),this.TinA=0,this.CurA=this.Cur*Math.cos(this.PanC-this.Psi),this.ArF>0&&this.Stare<2){const u=this.Cx*Math.cos(this.Psi)+this.Cy*Math.sin(this.Psi),M=this.Cy*Math.cos(this.Psi)-this.Cx*Math.sin(this.Psi),v=this.Kr*u*u+550*this.Pesc*(this.Lf+17.3)*M*M;this.TinA=this.ArF*Math.min(Math.sqrt(9e4/Math.max(v,1)),1),this.R+=t*this.ArF*Math.min(v,9e4)*(this.Xm+17.3)*Math.sin(this.PanC-this.Psi)/this.Iz,this.Cx*=1-this.TinA,this.Cy*=1-this.TinA,this.U*=Math.max(1-t*this.TinA*(Math.abs(this.U)>.3?.25:1),0),this.R*=Math.max(1-t*this.TinA*.05,0),this.MesajT<.1&&this.ArF>.95&&(Math.abs(this.TrB)>.5||Math.abs(this.TrT)>.5?(this.Mesaj="Ancorele sunt la fund. Apasă ANCORE ca să le ridici.",this.MesajT=4):this.TinA<.85&&(this.Mesaj="Ancorele alunecă pe fund: curentul împinge prea tare convoiul.",this.MesajT=4))}const r=Math.min(1.2*Math.abs(this.PwB),.1+.9*Math.abs(this.PwB)),o=Math.min(1.2*Math.abs(this.PwT),.1+.9*Math.abs(this.PwT)),c=this.U/Math.max(r,.05),h=this.U/Math.max(o,.05),l=r*r*(this.PwB>0?$(1-.0653*c,-.3,1.15):-.7*$(1+(this.U>0?.05:.13)*c,.3,1.2)),d=o*o*(this.PwT>0?$(1-.0653*h,-.3,1.15):-.7*$(1+(this.U>0?.05:.13)*h,.3,1.2));this.U+=t*(115e3*(l+d)-this.Kr*(this.U>0?1:1.3)*this.U*Math.abs(this.U))/this.Masa;const p=(33800*(Math.max(this.U*Math.abs(this.U)*.6,-4)+2.3*(r*r*(this.PwB>0?1:0)+o*o*(this.PwT>0?1:0)))*Math.sin(this.Rud*ir)+(l-d)*46e3)*(this.Xm+15);let m=0;if(this.Stare<2){const u=this.Xm+17.3;let M=0;for(let v=0;v<2;v++){const x=v===0?1:-1,y=$((this.Xc+x*u*Math.cos(this.Psi)+7900)/50,0,279.9),w=Pt(y),A=y-w,C=$(Math.abs(this.Yc+x*u*Math.sin(this.Psi)-Vi(this.data.Axa[w],this.data.Axa[w+1],A))/400,0,1),S=Math.atan2(this.data.Axa[w+1]-this.data.Axa[w],50);M+=x*1.05*(1-.6*C*C*C)*Math.sin(S-this.Psi)}m=M*this.Adap*(1-Math.max(this.AncF,this.TinA))/(2*u)}if(this.R+=t*(p-this.Dz*((Math.abs(this.U)+.5)*(this.R-m)))/this.Iz,this.Vl+=(-.322*(this.Xm+15)*this.R*this.U-this.Vl)*Math.min(t/(3+12*this.Masa/77e5),1),this.TinA>0&&(this.Vl+=(this.R*(this.Xm+17.3)-this.Vl)*Math.min(t*this.TinA,1)),this.Stare===2&&(this.U*=Math.max(1-t*1.5,0),this.R*=Math.max(1-t*1.5,0),this.Vl=0,this.Cx=0,this.Cy=0),this.Stare===3&&(this.U=0,this.R=0,this.Vl=0,this.Cx=0,this.Cy=0),this.Esuat){const u=this.LaMal?0:Math.abs(this.U)>.5?.25:.08;this.U*=Math.max(1-t*u,0),this.R*=Math.max(1-t*u,0),this.Cx*=.1,this.Cy*=.1}const g=Math.cos(this.Psi),b=Math.sin(this.Psi);if(this.Vx=this.U*g-this.Vl*b+this.Cx,this.Vy=this.U*b+this.Vl*g+this.Cy,this.Psi+=this.R*t,this.Xc=$(this.Xc+this.Vx*t,-7560,5600),this.Yc+=this.Vy*t,this.Vfund=Math.hypot(this.Vx,this.Vy),this.VpF=this.Vx*Math.cos(this.Psi)+this.Vy*Math.sin(this.Psi),this.CrF=this.Cx*Math.cos(this.Psi)+this.Cy*Math.sin(this.Psi),this.InT=this.TrB<-.5&&this.TrT<-.5&&this.VpF>.15&&this.Stare<2&&!this.Esuat?this.InT+this.Dt:0,this.InT>5&&this.MesajT<.2&&!this.Meniu){const u=Pt(this.VpF*36+.5),M=Pt(Math.max(this.CrF,0)*36+.5),v=`${Pt(u*.1+.01)},${u-10*Pt(u*.1+.01)}`,x=`${Pt(M*.1+.01)},${M-10*Pt(M*.1+.01)}`;this.U<.3?this.Mesaj=`Motoarele dau înapoi, dar curentul te duce la vale cu ${x} km/h.`:this.TrB>-2.5||this.TrT>-2.5?this.Mesaj=`Motoarele dau înapoi, dar convoiul încă merge înainte cu ${v} km/h. S: mai tare.`:this.Mesaj=`Motoarele dau înapoi, dar convoiul încă merge înainte cu ${v} km/h.`,this.MesajT=1}}Lovituri(){if(this.MesajT-=this.Dt,this.Pericol=!1,this.Stare<2){const t=Math.cos(this.Psi),e=Math.sin(this.Psi);for(let i=0;i<18;i++){const a=this.data.PilX[i]-this.Xc,n=this.data.PilY[i]-this.Yc,r=a*t+n*e+this.Xm,o=n*t-a*e,c=Math.max(Math.max(-17.3-r,r-this.Lf),0),h=Pt($((Math.min(r,this.Lf-1)-17.3)/76.8,0,2.9)),l=r>17.3?this.RwA[h]:-5.7,d=r>17.3?this.RwB[h]:5.7,f=Math.max(Math.max(l-o,o-d),0);r>this.Lf&&r<this.Lf+310&&Math.abs(o-this.Yl)<this.Bl+6.6&&(this.Pericol=!0),c*c+f*f<12.96&&(this.Stare=2,this.Lovit=this.Vfund,this.Mesaj="Convoiul a lovit piciorul podului. Apasă R ca să o iei de la capăt.",this.MesajT=1e5)}for(let i=0;i<this.data.GeaX.length;i++){const a=this.data.GeaX[i]-this.Xc,n=this.data.GeaY[i]-this.Yc,r=a*t+n*e+this.Xm,o=n*t-a*e,c=Pt($((Math.min(r,this.Lf-1)-17.3)/76.8,0,2.9)),h=r>17.3?this.RwA[c]:-5.7,l=r>17.3?this.RwB[c]:5.7;r>-18&&r<this.Lf+1.5&&o>h-.9&&o<l+.9&&i!==this.UltG&&(this.UltG=i,this.Geam+=1,this.Mesaj="Ai lovit o geamandură. Ține convoiul între roșu și verde.",this.MesajT=7)}if(this.Esuat=!1,this.LaMal=!1,this.MalH-=this.Dt,this.depth)for(let i=0;i<16;i++){let a=Math.min(this.data.VerX[i],16.3)-this.Xm,n=this.data.VerY[i];if(this.Nl<.5)n=this.data.VerY[i]*(this.data.VerX[i]<0?1:.5);else if(this.data.VerX[i]>0){a=19+(this.data.VerX[i]-19)*(this.Lf-20)/149.5-this.Xm;const c=Pt($((a+this.Xm-17.3)/76.8,0,2.9));n=this.data.VerY[i]>0?this.RwB[c]-.3:this.RwA[c]+.3}const r=this.Xc+a*t-n*e,o=this.Yc+a*e+n*t;this.depth.hitsAbove(r,o,-this.Pesc)&&(this.Esuat=!0,this.FundX=r,this.FundY=o,this.depth.hitsAbove(r,o,.4)&&(this.LaMal=!0,this.MalX=r,this.MalY=o,this.Zid(a,n)))}this.Esuat&&(!this.LaMal||this.Adap>.6)&&(this.Mesaj=this.LaMal?"Ai atins malul. Dă înapoi cu S și îndepărtează-te.":"Ai atins fundul. Dă înapoi cu S și scoate convoiul la adânc.",this.MesajT=1),this.Stare===0&&this.Xc-(this.Xm+17.3)*Math.cos(this.Psi)>14&&(this.Stare=1,this.TimpPod=this.Ceas,this.Mesaj="Ai trecut podul fără să atingi picioarele! Poți merge mai departe.",this.MesajT=14),this.Xc>5500&&(this.Mesaj="Aici se termină proba. Apasă R ca să o iei de la capăt.",this.MesajT=1)}}Zid(t,e){let i=0,a=0;if(this.depth)for(let p=0;p<8;p++){const m=p*.7853982;this.depth.hitsAbove(this.MalX+5*Math.cos(m),this.MalY+5*Math.sin(m),.4)&&(i+=Math.cos(m),a+=Math.sin(m))}let n=Math.hypot(i,a);n<.5&&(i=0,a=this.PcY>(this.MijPD+this.MijPS)*.5?1:-1,n=1);const r=Math.cos(this.Psi),o=Math.sin(this.Psi),c=(i*r+a*o)/n,h=(a*r-i*o)/n,l=(this.U+this.Cx*r+this.Cy*o-this.R*e)*c+(this.Vl+this.Cy*r-this.Cx*o+this.R*t)*h,d=t*h-e*c;if(l>0){const p=1.05*l/(1/this.Masa+d*d/this.Iz);this.U-=p*c/this.Masa,this.Vl-=p*h/this.Masa,this.R-=p*d/this.Iz,l>.4&&this.MalH<0&&(this.NrLov+=1,this.LovV=l*3.6,this.LovB=!1,l>2.2&&(this.TrB=0,this.TrT=0))}this.MalH=3;const f=Math.max(l*this.Dts*1.3,.03);this.Xc-=i/n*f,this.Yc-=a/n*f}Acostare(t){const e=t.justPressed.has("KeyL")||this.TasT||this.Bt===11;this.TasT=!1,this.NrDana=-1;let i=1;this.DrX=0,this.DrY=0;const a=Math.cos(this.Psi),n=Math.sin(this.Psi);for(let r=0;r<3;r++){const o=this.Xc+(this.Lf-17.3-2*this.Xm)*.5*a-this.Yl*n-this.data.DanX[r],c=this.Yc+(this.Lf-17.3-2*this.Xm)*.5*n+this.Yl*a-this.data.DanY[r],h=this.data.DanU[r],l=this.data.DanS[r],d=o*Math.cos(h)+c*Math.sin(h),f=(c*Math.cos(h)-o*Math.sin(h))*l;Math.abs(d)<200&&f<100&&f>-20&&(i=Math.min(i,.14+.86*$(Math.max((f-this.Bl-3)/45,(Math.abs(d)-130)/70),0,1)),this.DupaL>150&&(this.DrX=-.05*l*Math.sin(h)*(1-i)*Math.min((240-this.DupaL)*.12,1),this.DrY=.05*l*Math.cos(h)*(1-i)*Math.min((240-this.DupaL)*.12,1))),Math.abs(d)<130&&Math.abs(f)<85&&(this.NrDana=r,this.DanSx=d,this.DanSy=f-this.Bl)}if(this.NrDana>=0&&(this.NumeD=this.NrDana===0?"la Ruse Est":this.NrDana===1?"la Giurgiu":"la Ruse Vest",this.Stare<2&&this.Vfund<3&&this.MesajT<.5&&this.DupaL<0&&(this.Mesaj=`Loc liber la chei ${this.NumeD}. Vino încet lângă el, apoi apasă L ca să legi convoiul.`,this.MesajT=1),this.Stare<2&&e?this.Vfund>1?(this.Mesaj="Prea repede pentru acostare. Încetinește sub 3,5 km/h.",this.MesajT=5):this.DanSy>25||Math.abs(this.DanSx)>70?(this.Mesaj="Parâmele nu ajung până la chei. Vino la mai puțin de 25 de metri de el.",this.MesajT=5):Math.abs(Math.sin(this.Psi-this.data.DanU[this.NrDana]))>.26?(this.Mesaj="Convoiul stă prea oblic. Întoarce-l de-a lungul cheiului.",this.MesajT=5):(this.StV=this.Stare,this.Stare=3,this.Leg=!0,this.Legat=!1,this.DanF=!1,this.DanN=this.NrDana,this.DanL=$(this.DanSx,-10,40)):this.Stare===3&&e&&(this.Leg=!1,this.Legat=!1,this.Stare=this.StV,this.DupaL=240,this.Mesaj=this.data.DanS[this.DanN]*Math.cos(this.Psi-this.data.DanU[this.DanN])>0?"Ești dezlegat. Q desprinde pupa, X oprește, apoi S, încet înapoi.":"Ești dezlegat. Q întoarce prova, X oprește, apoi W, încet înainte.",this.MesajT=16)),this.Xc>-3600&&this.Xc<-2950&&this.Yc<-300&&this.Yc>-800&&(i=Math.min(i,$((this.Yc+400)*.01,0,1))),this.DupaL-=this.Dt,this.Adap=i<.99?me(this.Adap,i,this.Dts,.02):1,this.Stare===3){this.Adap=0,this.Legat&&(t.justPressed.has("KeyW")||t.justPressed.has("KeyS")||t.justPressed.has("KeyQ")||t.justPressed.has("KeyE")||this.Bt>30&&this.Bt<34)&&(this.Mesaj="Convoiul e legat la chei. Apasă L ca să dezlegi parâmele.",this.MesajT=5),this.TrB=0,this.TrT=0,this.RudO=0,this.Esuat=!1,this.Pericol=!1,this.Pilot=!1;const r=this.data.DanU[this.DanN],o=this.data.DanS[this.DanN],c=r+Je*Ie((this.Psi-r)/Je);this.Nl>6.5&&this.DanN===1&&(this.DanL=-19),this.Nl>6.5&&this.DanN===2&&(this.DanL=Math.max(this.DanL,32));const h=this.Bl+1;let l=this.data.DanX[this.DanN]+this.DanL*Math.cos(r)-o*Math.sin(r)*h-(this.Lf-17.3-2*this.Xm)*.5*Math.cos(c)+this.Yl*Math.sin(c),d=this.data.DanY[this.DanN]+this.DanL*Math.sin(r)+o*Math.cos(r)*h-(this.Lf-17.3-2*this.Xm)*.5*Math.sin(c)-this.Yl*Math.cos(c);this.DanF&&(l=this.Xc,d=this.Yc);const f=l-this.Xc,p=d-this.Yc,m=Math.hypot(f,p),g=this.Legat?9999:Math.min(.5,.08+m*.1);if(this.Vfund=0,m>.05){this.Vfund=this.Legat?0:g;const b=Math.min(g*this.Dts/m,1);this.Xc+=f*b,this.Yc+=p*b}this.Psi=me(this.Psi,c,this.Dts,.012),this.Legat||(this.Mesaj="Parâmele sunt prinse, vinciurile strâng convoiul la chei...",this.MesajT=1),m<.3&&Math.abs(this.Psi-c)<.004&&!this.Legat&&(this.Legat=!0,this.Mesaj=`Convoiul e legat ${this.NumeD}. L dezleagă parâmele, B și N schimbă barjele.`,this.MesajT=9)}}Nave(){const t=Math.cos(this.Psi),e=Math.sin(this.Psi);this.PcX=this.Xc+((this.Lf-17.3)*.5-this.Xm)*t-this.Yl*e,this.PcY=this.Yc+((this.Lf-17.3)*.5-this.Xm)*e+this.Yl*t,this.PcL=(this.Lf+17.3)*.5;const i=$((this.PcX+7900)/50,0,279.9),a=Pt(i),n=i-a;this.NavX[9]=this.PcX;const r=t>0?1:-1;this.MijPD=Vi(this.data.MijD[a],this.data.MijD[a+1],n),this.MijPS=Vi(this.data.MijS[a],this.data.MijS[a+1],n),this.NavO[9]=this.PcY-(r>0?this.MijPD:this.MijPS),this.Laturi=Math.max(this.MijPS-135-this.PcY,this.PcY-this.MijPD-135),this.NavL[9]=this.PcL*Math.abs(t)+this.Bl*Math.abs(e),this.NavB[9]=this.PcL*Math.abs(e)+this.Bl*Math.abs(t),this.NavV[9]=this.Vx,this.Alege(),this.NavO[9]=this.PcY-(r>0?this.MijPD:this.MijPS),this.Nd0=5e3,this.Nd1=5e3,this.Nd2=5e3,this.Nd3=5e3,this.RiscV=0,this.Depas=!1;for(let o=0;o<9;o++)this.NavX[o]<5e4&&(this.Misca(o),this.Atinge(o))}Alege(){this.NavAs-=this.Dts,this.NavF+=1,this.NavF>8.5&&(this.NavF=0);const t=Pt(this.NavF),e=this.NavD[t];if(this.NavO[9]=this.PcY-(e>0?this.MijPD:this.MijPS),this.NavX[t]>5e4){const i=this.Xc-e*2600;let a=i>-7650&&i<5850&&this.NavAs<0&&Math.abs(this.NavUr-t)<.5,n=0;for(let r=0;r<9;r++)this.NavX[r]<5e4&&n++;n>this.NavMx-.5&&(a=!1);for(let r=0;r<9;r++)Math.abs(this.NavX[r]-i)<this.NavL[r]+this.NavL[t]+(this.NavMx<8.5?700:260)&&this.NavD[r]*e>0&&(a=!1);this.NavAs<0&&Math.abs(this.NavUr-t)<.5&&(this.NavUr=this.NavUr<6.5?this.NavUr+2:this.NavUr-7),a&&(this.NavAs=50+25*(t-3*Pt(t/3+.01)),this.SchimbaNava(t),this.NavX[t]=i,this.NavO[t]=this.NavZ[t],this.NavT[t]=this.NavZ[t],this.NavV[t]=this.NavC[t],this.NavW[t]=this.NavC[t],this.NavH[t]=0,this.NavS[t]=0,this.NavU[t]=e>0?0:Je)}else{for(let c=0;c<8;c++)this.NavO[10+c]=e>0?this.BgJ[c]:this.BgI[c];let i=this.NavZ[t],a=this.NavC[t],n=this.NavO[t],r=e>0?62:-135,o=e>0?135:-62;this.NavB[t]<2&&(r-=12,o+=12);for(let c=0;c<18;c++){const h=(this.NavX[c]-this.NavX[t])*e,l=Math.abs(h)-this.NavL[c]-this.NavL[t];if(c!==t&&h>0&&l<480){const d=this.NavV[c]*this.NavD[c]*e,f=this.NavB[c]+this.NavB[t]+(c===9?24:10)+.05*(this.NavL[c]+this.NavL[t]);if(l<$(80+(this.NavV[t]-d)*60,80,480)){if(Math.abs(this.NavO[c]-i)<f){const p=this.NavO[c]+f,m=this.NavO[c]-f,g=p>r-.1&&p<o+.1,b=m>r-.1&&m<o+.1;g&&b?i=Math.abs(p-n)<Math.abs(m-n)?p:m:g?i=p:b&&(i=m)}Math.abs(this.NavO[c]-n)<f-3&&(a=Math.min(a,Math.max(d,0)+Math.max(l-25,0)*.045),l<25&&(a=Math.min(a,Math.max(d,0)*.7),this.NavV[t]=Math.min(this.NavV[t],Math.max(d,0)*.9)))}}}for(let c=0;c<18;c++){const h=(this.NavX[c]-this.NavX[t])*e,l=Math.abs(h)-this.NavL[c]-this.NavL[t],d=this.NavB[c]+this.NavB[t]+7+.05*(this.NavL[c]+this.NavL[t]);c!==t&&l<22&&(this.NavO[c]-n)*(i-n)>0&&Math.abs(this.NavO[c]-i)<d+4&&(i=this.NavO[c]-(this.NavO[c]>n?d+3:-d-3),(this.NavO[c]-n)*(i-n)>0&&(i=n)),c!==t&&c<9&&l<0&&Math.abs(this.NavO[c]-n)<d-6&&(n+=this.NavO[c]>n?-.8:.8,this.NavO[t]=n,this.NavH[t]=h>0?2:0)}this.NavT[t]=$(i,r,o),this.NavW[t]=a}}Misca(t){const e=this.NavD[t];this.NavH[t]=Math.max(this.NavH[t]-this.Dts,0),this.NavV[t]=me(this.NavV[t],this.NavH[t]>0?0:this.NavW[t],this.Dts,this.NavH[t]>0||this.NavW[t]<this.NavV[t]-.6?.3:.1),this.NavS[t]*=Math.max(1-this.Dts*.35,0);const i=this.NavO[t],a=this.NavH[t]>0?0:$((this.NavT[t]-i)*.06,-.2-.14*Math.abs(this.NavV[t]),.2+.14*Math.abs(this.NavV[t]));this.NavO[t]=i+(a+this.NavS[t])*this.Dts,this.NavX[t]+=this.NavV[t]*e*this.Dts;const n=this.NavX[t],r=e>0?this.data.MijD:this.data.MijS,o=$((n+38.5+7900)/50,0,279.9),c=Pt(o),h=Vi(r[c],r[c+1],o-c),l=$((n-38.5+7900)/50,0,279.9),d=Pt(l),f=Vi(r[d],r[d+1],l-d);this.NavY[t]=(f+h)*.5+this.NavO[t];const p=Math.atan2(h-f,77)+e*Math.atan2(a,Math.max(Math.abs(this.NavV[t]),1.2));this.NavU[t]=me(this.NavU[t],p+(e>0?0:Je),this.Dts,.012+.6/this.NavL[t]),((n-this.Xc)*e>2620||n<-7700||n>5900)&&(this.NavX[t]=9e4)}Atinge(t){const e=this.NavX[t]-this.PcX,i=this.NavY[t]-this.PcY,a=this.NavU[t]-this.Psi,n=Math.cos(a),r=Math.sin(a),o=Math.cos(this.Psi),c=Math.sin(this.Psi),h=e*o+i*c,l=i*o-e*c,d=Math.hypot(e,i);this.NavG[t]<.5?this.Nd0=Math.min(this.Nd0,d):this.NavG[t]<1.5?this.Nd1=Math.min(this.Nd1,d):this.NavG[t]<2.5?this.Nd2=d:this.Nd3=d;const f=this.NavL[t]-1.5,p=this.NavB[t]-.2;if(d<this.PcL+this.NavL[t]+500&&this.Stare<2&&this.NavG[t]<1.5){const m=this.NavV[t]*Math.cos(this.NavU[t])-this.Vx,g=this.NavV[t]*Math.sin(this.NavU[t])-this.Vy,b=m*m+g*g;if(b>.8){const u=(-e*m-i*g)/b;u>0&&u<70&&Math.abs(e*g-i*m)/Math.sqrt(b)<this.Bl+p+6&&(this.RiscV=1)}h<-this.PcL&&Math.abs(l)<90&&d<this.PcL+this.NavL[t]+220&&this.NavV[t]*Math.cos(a)>this.U*.6+1.6&&n>.7&&(this.Depas=!0)}if(d<this.PcL+this.NavL[t]+25&&this.Stare!==3){const m=this.PcL+f*Math.abs(n)+p*Math.abs(r)-Math.abs(h),g=this.Bl+f*Math.abs(r)+p*Math.abs(n)-Math.abs(l),b=h*n+l*r,u=l*n-h*r,M=f+this.PcL*Math.abs(n)+this.Bl*Math.abs(r)-Math.abs(b),v=p+this.PcL*Math.abs(r)+this.Bl*Math.abs(n)-Math.abs(u),x=Math.min(Math.min(m,g),Math.min(M,v));if(x>0){this.PenM=Math.max(this.PenM,x);let y=0,w=l>0?1:-1;m<x+1e-4?(y=h>0?1:-1,w=0):M<x+1e-4?(y=b>0?n:-n,w=b>0?r:-r):v<x+1e-4&&(y=u>0?-r:r,w=u>0?n:-n);let A=f*Math.abs(n)+p*Math.abs(r),C=(Math.max(-this.PcL,h-A)+Math.min(this.PcL,h+A))*.5;A=f*Math.abs(r)+p*Math.abs(n);let S=(Math.max(-this.Bl,l-A)+Math.min(this.Bl,l+A))*.5;C+=(this.Lf-17.3)*.5-this.Xm,S+=this.Yl;const _=this.NavM[t],R=(this.Vx*o+this.Vy*c-this.R*S-this.NavV[t]*n)*y+(this.Vy*o-this.Vx*c+this.R*C-this.NavV[t]*r)*w,k=C*w-S*y;if(R>0){const H=1.12*R/(1/this.Masa+1/_+k*k/this.Iz);this.U-=H*y/this.Masa,this.Vl-=H*w/this.Masa,this.R-=H*k/this.Iz,this.NavV[t]=$(this.NavV[t]+H*(y*n+w*r)/_,-1.5,7),this.NavS[t]=$(this.NavS[t]+H*(y*c+w*o)/_,-1.6,1.6)}const U=y*o-w*c,X=y*c+w*o,G=x*_/(_+this.Masa);if(this.Xc-=U*G,this.Yc-=X*G,this.NavX[t]+=U*(x-G),this.NavO[t]+=X*(x-G),(this.NavH[t]<.05||R>.8&&this.NavH[t]<22)&&this.Stare<2){this.NrLov+=1,this.LovV=R*3.6,this.LovB=this.NavG[t]<1.5;const H=this.NavG[t]<.5?"o navă":this.NavG[t]<1.5?"un convoi de șlepuri":"o șalupă";R>2.2?(this.TrB=0,this.TrT=0,this.Mesaj=`Ai lovit ${H}! Dă înapoi cu S și ocolește.`,this.MesajT=14):(this.Mesaj=`Te-ai atins de ${H}. Îndepărtează-te încet, cu motoarele la minim.`,this.MesajT=8)}this.NavH[t]=25}}}Legate(){if(this.Stare===3)return;this.LegH-=this.Dt;const t=Math.cos(this.Psi),e=Math.sin(this.Psi),i=this.Xc+((this.Lf-17.3)*.5-this.Xm)*t-this.Yl*e,a=this.Yc+((this.Lf-17.3)*.5-this.Xm)*e+this.Yl*t,n=this.data.LegX.length;for(let r=0;r<2&&!(r===1&&this.LegH<=5.9);r++)for(let o=0;o<n;o++){this.Dx=this.data.LegX[o]-i,this.Dy=this.data.LegY[o]-a;const c=this.PcL+this.data.LegL[o]+20;this.Dx*this.Dx+this.Dy*this.Dy<c*c&&this.Vas(o)}}Vas(t){const e=this.data.LegU[t]-this.Psi,i=Math.cos(e),a=Math.sin(e),n=Math.cos(this.Psi),r=Math.sin(this.Psi),o=this.Dx*n+this.Dy*r,c=this.Dy*n-this.Dx*r,h=this.data.LegL[t],l=this.data.LegB[t],d=this.PcL+h*Math.abs(i)+l*Math.abs(a)-Math.abs(o),f=this.Bl+h*Math.abs(a)+l*Math.abs(i)-Math.abs(c),p=o*i+c*a,m=c*i-o*a,g=h+this.PcL*Math.abs(i)+this.Bl*Math.abs(a)-Math.abs(p),b=l+this.PcL*Math.abs(a)+this.Bl*Math.abs(i)-Math.abs(m),u=Math.min(Math.min(d,f),Math.min(g,b));if(u>0){this.PenM=Math.max(this.PenM,u);let M=0,v=c>0?1:-1;d<u+1e-4?(M=o>0?1:-1,v=0):g<u+1e-4?(M=p>0?i:-i,v=p>0?a:-a):b<u+1e-4&&(M=m>0?-a:a,v=m>0?i:-i);let x=h*Math.abs(i)+l*Math.abs(a),y=(Math.max(-this.PcL,o-x)+Math.min(this.PcL,o+x))*.5;x=h*Math.abs(a)+l*Math.abs(i);let w=(Math.max(-this.Bl,c-x)+Math.min(this.Bl,c+x))*.5;y+=(this.Lf-17.3)*.5-this.Xm,w+=this.Yl;const A=(this.U+this.Cx*n+this.Cy*r-this.R*w)*M+(this.Vl+this.Cy*n-this.Cx*r+this.R*y)*v,C=y*v-w*M;if(A>0){const S=1.1*A/(1/this.Masa+C*C/this.Iz);this.U-=S*M/this.Masa,this.Vl-=S*v/this.Masa,this.R-=S*C/this.Iz}if(this.Xc-=(M*n-v*r)*u,this.Yc-=(M*r+v*n)*u,this.Stare<2&&(this.LegH<0||A>.8)){this.NrLov+=1,this.LovV=A*3.6,this.LovB=!1;const S=this.Xc<-2985&&this.Yc<-1640;A>2.2?(this.TrB=0,this.TrT=0,this.Mesaj=S?"Ai lovit Podul Bizetz! E prea jos pentru Mirăslău. Dă înapoi cu S.":"Coliziune cu o navă legată la mal! Dă înapoi cu S și ocolește.",this.MesajT=14):(this.Mesaj=S?"Podul Bizetz e prea jos pentru Mirăslău. Dă înapoi cu S.":"Te-ai atins de o navă legată la mal. Dă înapoi cu S și îndepărtează-te încet.",this.MesajT=8)}this.LegH=6}}Cutii(){const t=Math.cos(this.QaU),e=Math.sin(this.QaU),i=(this.QbX-this.QaX)*t+(this.QbY-this.QaY)*e,a=(this.QbY-this.QaY)*t-(this.QbX-this.QaX)*e,n=Math.cos(this.QbU-this.QaU),r=Math.sin(this.QbU-this.QaU),o=this.QaL+this.QbL*Math.abs(n)+this.QbB*Math.abs(r)-Math.abs(i),c=this.QaB+this.QbL*Math.abs(r)+this.QbB*Math.abs(n)-Math.abs(a),h=i*n+a*r,l=a*n-i*r,d=this.QbL+this.QaL*Math.abs(n)+this.QaB*Math.abs(r)-Math.abs(h),f=this.QbB+this.QaL*Math.abs(r)+this.QaB*Math.abs(n)-Math.abs(l);if(this.QPen=Math.min(Math.min(o,c),Math.min(d,f)),this.QPen>0){let p=0,m=a>0?1:-1;o<this.QPen+1e-4?(p=i>0?1:-1,m=0):d<this.QPen+1e-4?(p=h>0?n:-n,m=h>0?r:-r):f<this.QPen+1e-4&&(p=l>0?-r:r,m=l>0?n:-n),this.QHx=p*t-m*e,this.QHy=p*e+m*t;let g=this.QbL*Math.abs(n)+this.QbB*Math.abs(r);p=(Math.max(-this.QaL,i-g)+Math.min(this.QaL,i+g))*.5,g=this.QbL*Math.abs(r)+this.QbB*Math.abs(n),m=(Math.max(-this.QaB,a-g)+Math.min(this.QaB,a+g))*.5,this.QKx=this.QaX+p*t-m*e,this.QKy=this.QaY+p*e+m*t}}Libere(){this.BaC=Math.cos(this.Psi),this.BaS=Math.sin(this.Psi),this.BaM=3e5+1525e3*this.Inc,this.KbN=this.KbN>7.5?0:this.KbN+1;const t=Pt(this.KbN+.1)%8;if(this.NrT=0,this.NrB>this.Nl+.5){for(let e=0;e<8;e++)this.BgL[e]<.5&&e+.5<this.NrB&&this.Plutire(e);this.BgL[t]<.5&&t+.5<this.NrB&&(this.Vecini(t),this.Locuri(t))}this.updateBargeWorldPositions(),this.Impar&&this.NrT>this.NrTv+.5&&this.Xc-(this.Xm+17.3)*this.BaC>20&&this.MesajT<9&&(this.NrTv=this.NrT,this.MesajT=14,this.Mesaj=this.NrT>this.NrB-.5?"Toate barjele au trecut podul! Refă convoiul și mergi mai departe.":`${Ie(this.NrT)} din ${Ie(this.NrB)} barje au trecut podul. Lasă-le la ancoră și întoarce-te după celelalte.`)}updateBargeWorldPositions(){const t=Math.cos(this.Psi),e=Math.sin(this.Psi);this.NrT=0;for(let i=0;i<8;i++){if(i+.5>this.NrB)this.BgX[i]=9e5;else if(this.BgL[i]>.5){this.BgM[i]>.5&&(this.BgE[i]=me(this.BgE[i],0,this.Dts,.3),this.BgF[i]=me(this.BgF[i],0,this.Dts,.3),this.BgG[i]=me(this.BgG[i],0,this.Dts,.012));const a=55.55+76.8*this.BgN[i]+this.BgE[i]-this.Xm,n=this.BgQ[i]+this.BgF[i];this.BgX[i]=this.Xc+a*t-n*e,this.BgY[i]=this.Yc+a*e+n*t,this.BgU[i]=this.Psi+Je*this.BgH[i]+this.BgG[i]}(this.BgL[i]>.5||i+.5>this.NrB)&&(this.NavX[10+i]=9e4),this.BgX[i]>60&&i+.5<this.NrB&&(this.NrT+=1)}}Plutire(t){this.BgC[t]-=this.Dt;const e=Pt($((this.BgX[t]+7900)/50,0,279));if(this.BgA[t]>.5||this.BgS[t]>.5){const a=Math.max(1-this.Dts/6,0);this.BgV[t]*=a,this.BgW[t]*=a,this.BgR[t]*=a}else{const a=Math.atan2(this.data.Axa[e+1]-this.data.Axa[e],50);let n=$(Math.abs(this.BgY[t]-this.data.Axa[e])/400,0,1);n=1.05*(1-.6*n*n*n),this.BgX[t]>-3600&&this.BgX[t]<-2950&&this.BgY[t]<-300&&this.BgY[t]>-800&&(n*=$((this.BgY[t]+400)*.01,0,1)),this.BgV[t]+=(n*Math.cos(a)-this.BgV[t])*Math.min(this.Dts/60,1),this.BgW[t]+=(n*Math.sin(a)-this.BgW[t])*Math.min(this.Dts/40,1),this.BgR[t]*=Math.max(1-this.Dts/45,0)}if(this.BgX[t]=$(this.BgX[t]+this.BgV[t]*this.Dts,-7800,5900),this.BgY[t]+=this.BgW[t]*this.Dts,this.BgU[t]+=this.BgR[t]*this.Dts,(this.BgX[t]-this.PcX)**2+(this.BgY[t]-this.PcY)**2<(this.PcL+60)**2){for(let a=0;a<4;a++)if(a===0||this.Lf>76.8*a){let n=0,r=0;this.QaL=17.3,this.QaB=5.6,a>0&&(n=55.55+76.8*(a-1),r=(this.RwA[a-1]+this.RwB[a-1])*.5,this.QaL=37.9,this.QaB=(this.RwB[a-1]-this.RwA[a-1])*.5-.2),this.QaX=this.Xc+(n-this.Xm)*this.BaC-r*this.BaS,this.QaY=this.Yc+(n-this.Xm)*this.BaS+r*this.BaC,this.QaU=this.Psi,this.QbX=this.BgX[t],this.QbY=this.BgY[t],this.QbU=this.BgU[t],this.QbL=37.6,this.QbB=5.4,this.Cutii(),this.QPen>0&&this.Izbire(t)}}this.NavX[10+t]=this.BgX[t],this.NavL[10+t]=37.6*Math.abs(Math.cos(this.BgU[t]))+5.4*Math.abs(Math.sin(this.BgU[t])),this.NavB[10+t]=37.6*Math.abs(Math.sin(this.BgU[t]))+5.4*Math.abs(Math.cos(this.BgU[t])),this.NavV[10+t]=this.BgV[t],this.BgJ[t]=this.BgY[t]-this.data.MijD[e],this.BgI[t]=this.BgY[t]-this.data.MijS[e]}Izbire(t){const e=this.Stare>1?0:1e6/this.Masa,i=this.BgS[t]>.5?0:(this.BgA[t]>.5?15e4:1e6)/this.BaM,a=(this.QKx-this.Xc)*this.QHy-(this.QKy-this.Yc)*this.QHx,n=(this.QKx-this.BgX[t])*this.QHy-(this.QKy-this.BgY[t])*this.QHx,r=(this.Vx-this.R*(this.QKy-this.Yc)-this.BgV[t]+this.BgR[t]*(this.QKy-this.BgY[t]))*this.QHx+(this.Vy+this.R*(this.QKx-this.Xc)-this.BgW[t]-this.BgR[t]*(this.QKx-this.BgX[t]))*this.QHy;if(r>0){const c=1.03*r/(e*(1+a*a*this.Masa/this.Iz)+i*(1+n*n/500)+1e-4);this.U-=c*e*(this.QHx*this.BaC+this.QHy*this.BaS),this.Vl-=c*e*(this.QHy*this.BaC-this.QHx*this.BaS),this.R-=c*e*a*this.Masa/this.Iz,this.Vx-=c*e*this.QHx,this.Vy-=c*e*this.QHy,this.BgV[t]+=c*i*this.QHx,this.BgW[t]+=c*i*this.QHy,this.BgR[t]+=c*i*n/500,this.BgC[t]<0&&r>.12&&(this.NrLov+=1,this.LovV=r*3.6,this.LovB=!1,r>.6&&(this.Mesaj=`Ai lovit barja ${t+1}. Vino mai încet lângă ea.`,this.MesajT=7)),this.BgC[t]=6}const o=e/(e+i+1e-4);this.PenB=Math.max(this.PenB,this.QPen),this.Xc-=this.QHx*this.QPen*o,this.Yc-=this.QHy*this.QPen*o,i>0&&(this.BgX[t]+=this.QHx*this.QPen*(1-o),this.BgY[t]+=this.QHy*this.QPen*(1-o))}Vecini(t){this.QaX=this.BgX[t],this.QaY=this.BgY[t],this.QaU=this.BgU[t],this.QaL=37.6,this.QaB=5.4;for(let i=0;i<8;i++)if(i!==t&&this.BgL[i]<.5&&i+.5<this.NrB&&Math.abs(this.BgX[i]-this.QaX)+Math.abs(this.BgY[i]-this.QaY)<110&&(this.QbX=this.BgX[i],this.QbY=this.BgY[i],this.QbU=this.BgU[i],this.QbL=37.6,this.QbB=5.4,this.Cutii(),this.QPen>0)){const a=this.BgS[t]>.5?0:this.BgA[t]>.5?.2:1,n=this.BgS[i]>.5?0:this.BgA[i]>.5?.2:1,r=a/(a+n+1e-4),o=(this.BgV[t]-this.BgV[i])*this.QHx+(this.BgW[t]-this.BgW[i])*this.QHy;o>0&&(this.BgV[t]-=this.QHx*o*r,this.BgW[t]-=this.QHy*o*r,this.BgV[i]+=this.QHx*o*(1-r),this.BgW[i]+=this.QHy*o*(1-r)),this.BgX[t]-=this.QHx*this.QPen*r,this.BgY[t]-=this.QHy*this.QPen*r,this.BgX[i]+=this.QHx*this.QPen*(1-r),this.BgY[i]+=this.QHy*this.QPen*(1-r),this.QaX=this.BgX[t],this.QaY=this.BgY[t]}for(let i=0;i<9;i++)if(this.NavX[i]<5e4&&Math.abs(this.NavX[i]-this.QaX)<60+this.NavL[i]&&Math.abs(this.NavY[i]-this.QaY)<60+this.NavB[i]&&(this.QbX=this.NavX[i],this.QbY=this.NavY[i],this.QbU=this.NavU[i],this.QbL=this.NavL[i]-1,this.QbB=this.NavB[i],this.Cutii(),this.QPen>0))if(this.PenV=Math.max(this.PenV,this.QPen),this.NavV[i]*=.7,this.BgS[t]>.5||this.NavM[i]<1e5)this.NavX[i]+=this.QHx*this.QPen,this.NavO[i]+=this.QHy*this.QPen,this.NavV[i]=0;else{this.BgX[t]-=this.QHx*(this.QPen+.03),this.BgY[t]-=this.QHy*(this.QPen+.03);const a=(this.BgV[t]-this.NavV[i]*Math.cos(this.NavU[i]))*this.QHx+(this.BgW[t]-this.NavV[i]*Math.sin(this.NavU[i]))*this.QHy;a>0&&(this.BgV[t]-=this.QHx*a,this.BgW[t]-=this.QHy*a),this.QaX=this.BgX[t],this.QaY=this.BgY[t]}for(let i=0;i<this.data.LegX.length;i++)Math.abs(this.data.LegX[i]-this.QaX)<45+this.data.LegL[i]&&Math.abs(this.data.LegY[i]-this.QaY)<45+this.data.LegL[i]&&(this.QbX=this.data.LegX[i],this.QbY=this.data.LegY[i],this.QbU=this.data.LegU[i],this.QbL=this.data.LegL[i],this.QbB=this.data.LegB[i],this.Oprire(t));if(Math.abs(this.QaX)<60)for(let i=0;i<6;i++)this.QbX=this.data.PilX[3*i+1],this.QbY=this.data.PilY[3*i+1],this.QbU=0,this.QbL=7.6,this.QbB=3.6,this.Oprire(t);let e=!1;if(this.depth){const i=Math.cos(this.BgU[t]),a=Math.sin(this.BgU[t]),n=-(.7+1.6*this.Inc);for(let r=0;r<4;r++){const o=r<2?36.5:-36.5,c=r===0||r===2?4.9:-4.9;this.depth.hitsAbove(this.BgX[t]+o*i-c*a,this.BgY[t]+o*a+c*i,n)&&(e=!0)}}e?(this.BgX[t]=this.BgOx[t],this.BgY[t]=this.BgOy[t],this.BgU[t]=this.BgOu[t],this.BgV[t]=0,this.BgW[t]=0,this.BgR[t]=0,this.BgS[t]<.5&&this.BgA[t]<.5&&this.MesajT<1&&(this.Mesaj=`Barja ${t+1} a ajuns la mal. Du-te după ea și leag-o.`,this.MesajT=8),this.BgS[t]=1):(this.BgS[t]=0,this.BgOx[t]=this.BgX[t],this.BgOy[t]=this.BgY[t],this.BgOu[t]=this.BgU[t])}Oprire(t){if(this.Cutii(),this.QPen>0){this.BgX[t]-=this.QHx*this.QPen,this.BgY[t]-=this.QHy*this.QPen;const e=this.BgV[t]*this.QHx+this.BgW[t]*this.QHy;e>0&&(this.BgV[t]-=this.QHx*e,this.BgW[t]-=this.QHy*e,this.BgR[t]*=.8),this.QaX=this.BgX[t],this.QaY=this.BgY[t]}}Locuri(t){const e=(this.BgX[t]-this.Xc)*this.BaC+(this.BgY[t]-this.Yc)*this.BaS+this.Xm,i=(this.BgY[t]-this.Yc)*this.BaC-(this.BgX[t]-this.Xc)*this.BaS,a=Math.max(Math.abs(e-(this.Lf-17.3)*.5)-this.PcL-37.6,0),n=Math.max(Math.abs(i-this.Yl)-this.Bl-5.4,0);if(this.BgD[t]=Math.hypot(a,n),this.BgK[t]=-1,this.BgD[t]<14){let r=13;for(let c=0;c<15;c++){const h=Pt(c*.2+.01),l=5.56*(c-5*h-2),d=Math.hypot(e-55.55-76.8*h,i-l);if(d<r){let f=h<.5&&Math.abs(l)<6,p=!1,m=!0,g=0;for(let b=0;b<8;b++)this.BgL[b]>.5&&(Math.abs(this.BgN[b]-h)<.1&&(g++,Math.abs(this.BgQ[b]-l)<10&&(m=!1),Math.abs(this.BgQ[b]-l)<12&&(p=!0)),Math.abs(this.BgN[b]-h+1)<.1&&Math.abs(this.BgQ[b]-l)<6&&(f=!0));m&&(g>.5&&p||g<.5&&f)&&(r=d,this.BgK[t]=h*10+c-5*h)}}const o=(this.BgU[t]-this.Psi)/Je;this.BgK[t]>-.5&&Math.abs(o-Ie(o))>.1&&(this.BgK[t]=-2)}}Misiune(){const t=this.MisP;this.MisP<5.5&&(this.MisT+=this.Dts,this.Nl>4.5&&this.Xc>-20&&this.MisXa<60&&this.Xc-this.MisXa>-5&&!this.MisR&&(this.MisR=!0,this.Mesaj="Prea multe barje sub pod! Regula misiunii este de cel mult 4 o dată. Apasă RELUARE (R).",this.MesajT=14),this.NrT>this.NrB-.5?this.MisP=this.MisR?this.MisP:this.Nl>this.NrB-.5?6:5:this.Nl<.5?this.MisP=4:this.Xc>60?this.MisP=3:this.MisP=this.Nl>4.5?1:2),this.MisXa=this.Xc;const e=Pt(this.MisT/60),i=Pt(this.MisT)-60*e,a=`${e} min ${i} s`,n=`${Ie(this.NrT)} din ${Ie(this.NrB)} trecute`;this.MisP<1.5?this.MisText="Pasul 1: oprește înainte de pod și lasă barje la ancoră, până rămân legate cel mult 4.":this.MisP<2.5?this.MisText=`Pasul 2: treci pe sub pod cu ${this.Nl<1.5?"barja legată.":`${Ie(this.Nl)} barje legate.`}`:this.MisP<3.5?this.MisText="Pasul 3: ai trecut. Oprește, pune barjele la ancoră și dezleagă-le.":this.MisP<4.5?this.MisText=`Pasul 4: întoarce-te și leagă barjele rămase, ${Ie(this.NrB-this.NrT)} cu totul.`:this.MisP<5.5?this.MisText="Pasul 5: toate au trecut. Refă convoiul, leagă toate barjele.":(this.MisText=`Misiune îndeplinită în ${a}. Loviri: ${Ie(this.NrLov-this.MisL)}, geamanduri atinse: ${this.Geam}${this.MisR?". Ai trecut și cu prea multe barje.":". Bravo, comandante!"}`,t<5.5&&(this.Mesaj="Misiune îndeplinită! Poți naviga mai departe sau apasă MENIU pentru alta.",this.MesajT=14)),this.MisP<5.5&&(this.MisText=`${this.MisText}  |  ${n}  |  ${a}`,this.Stare===2&&(this.MisText="Convoiul s-a oprit în pod. Apasă RELUARE (R) ca să începi misiunea din nou."),this.MisR&&(this.MisText="Ai trecut cu prea multe barje. Apasă RELUARE (R) ca să începi misiunea din nou."))}MisDoi(){const t=this.Stare===3&&this.Legat,e=this.MisQ<3?0:1,i=this.Xc+(this.Lf-17.3-2*this.Xm)*.5*Math.cos(this.Psi)-this.data.DanX[e],a=this.Yc+(this.Lf-17.3-2*this.Xm)*.5*Math.sin(this.Psi)-this.data.DanY[e],n=Math.hypot(i,a)*.001,r=Pt(this.MisT/60),o=Pt(this.MisT)-60*r,c=`${r} min ${o} s`,h=Pt(n*10+.5),l=` Mai sunt ${Pt(h*.1+.01)},${h-10*Pt(h*.1+.01)} km.`;if(this.MisQ<4&&(this.MisT+=this.Dts,this.MisP=this.MisQ+1),this.MisQ===0)this.MisText=`Pasul 2 din 5: coboară pe Dunăre până la Ruse Est, pe malul bulgăresc, înainte de pod.${l}`,n<.6&&(this.MisText="Pasul 2 din 5: ai ajuns la Ruse Est. Încetinește, vino lângă chei și apasă PARÂME (L)."),this.Stare===3&&this.DanN===1&&(this.MisText="Pasul 1 din 5: barjele sunt pline. Apasă PARÂME (L) ca să te dezlegi de cheul Giurgiu."),t&&this.DanN===0&&this.Nl>this.NrB-.5&&(this.MisQ=1,this.MisN=0,this.Mesaj="Bine ai venit la Ruse Est. Macaralele încep să descarce.",this.MesajT=9);else if(this.MisQ===1||this.MisQ===2){if(this.MisText="Convoiul nu mai e legat la chei. Leagă-l din nou la Ruse Est (L), ca macaralele să lucreze.",t&&this.DanN===0){this.MisN+=this.Dts/75;const d=Pt(Math.min(this.MisN,1)*100);this.MisText=`${this.MisQ===1?"Pasul 3 din 5: macaralele descarcă barjele, ":"Pasul 4 din 5: macaralele încarcă marfă pentru Giurgiu, "}${d}%.`;const f=$(this.MisQ===1?1-this.MisN:this.MisN,0,1);(Math.abs(f-this.Inc)>.012||this.MisN>1)&&(this.Inc=f,this.DanF=!1,this.Convoi()),this.MisN>1&&(this.MisN=0,this.MisQ+=1,this.Mesaj=this.MisQ===2?"Barjele sunt goale. Acum le încarcă pentru Giurgiu.":"Barjele sunt pline. Drum bun înapoi la Giurgiu!",this.MesajT=9)}}else this.MisQ===3&&(this.MisText=`Pasul 5 din 5: urcă pe Dunăre până la cheul Giurgiu, pe malul românesc.${l}`,n<.6&&(this.MisText="Pasul 5 din 5: ai ajuns la Giurgiu. Încetinește, vino lângă chei și apasă PARÂME (L)."),this.Stare===3&&this.DanN===0&&(this.MisText="Pasul 5 din 5: dezleagă-te de Ruse Est (L) și întoarce-te cu marfa la cheul Giurgiu."),t&&this.DanN===1&&this.Nl>this.NrB-.5&&(this.MisQ=4,this.MisP=6,this.MisText=`Misiune îndeplinită în ${c}. Loviri: ${Ie(this.NrLov-this.MisL)}, geamanduri atinse: ${this.Geam}. Bravo, comandante!`,this.Mesaj="Misiune îndeplinită! Poți naviga mai departe sau apasă MENIU pentru alta.",this.MesajT=14));this.MisQ<4&&(this.Nl<this.NrB-.5&&(this.MisText="Misiunea cere toate barjele. Du-te lângă cele rămase și leagă-le înapoi."),this.MisText=`${this.MisText}  |  ${c}`,this.Stare===2&&(this.MisText="Convoiul e avariat. Apasă RELUARE (R) ca să începi misiunea din nou."))}MisTrei(){const t=this.MisQ===0||this.MisQ===2?-3345:this.MisQ===1?this.BgX[0]:this.data.DanX[1],e=this.MisQ===0||this.MisQ===2?-270:this.MisQ===1?this.BgY[0]:this.data.DanY[1],i=Math.hypot(this.Xc+(this.Lf-17.3-2*this.Xm)*.5*Math.cos(this.Psi)-t,this.Yc+(this.Lf-17.3-2*this.Xm)*.5*Math.sin(this.Psi)-e),a=Pt(this.MisT/60),n=Pt(this.MisT)-60*a,r=`${a} min ${n} s`,o=` Mai sunt ${10*Ie(i*.1)} m.`;this.MisQ<4&&(this.MisT+=this.Dts,this.MisP=this.MisQ+1),this.MisQ===0?(this.MisText=`Pasul 1 din 4: coboară pe lângă malul românesc până la intrarea în Bazinul Veriga, între cele două geamanduri.${o}`,this.Stare===3?this.MisText="Pasul 1 din 4: apasă PARÂME (L) ca să te dezlegi. Barja goală te așteaptă în Bazinul Veriga, pe malul românesc.":i<250&&(this.MisText="Pasul 1 din 4: intră încet între geamanduri și ține șenalul punctat de pe hartă. În afara lui apa e mică."),this.Yc<-480&&this.Xc>-3600&&this.Xc<-2950&&(this.MisQ=1,this.Mesaj="Ești în Bazinul Veriga. Aici apa stă pe loc. Mergi încet, sunt nave la mal.",this.MesajT=9)):this.MisQ===1?(this.MisText=`Pasul 2 din 4: ocolește barja, întoarce și vino încet cu prova la capătul ei dinspre fundul bazinului.${o}`,this.BgK[0]>-.5&&(this.MisText="Pasul 2 din 4: ești lângă barjă. Dă clic pe barja 1 din desenul convoiului ca s-o legi."),this.Nl>.5&&(this.MisQ=2,this.Mesaj="Barja e legată. Ieși încet, cu barja în față, pe același șenal.",this.MesajT=9)):this.MisQ===2?(this.MisText="Pasul 3 din 4: scoate barja din bazin. Ține șenalul punctat de pe hartă și ia curba încet.",(this.Yc>-300||this.Xc<-3600)&&this.Nl>.5&&(this.MisQ=3,this.Mesaj="Ai ieșit în Dunăre. Atenție la curent și la navele care trec.",this.MesajT=9)):this.MisQ===3&&(this.MisText=`Pasul 4 din 4: urcă pe Dunăre până la cheul Giurgiu, pe malul românesc.${o}`,i<350&&(this.MisText="Pasul 4 din 4: ai ajuns la Giurgiu. Încetinește, vino lângă chei și apasă PARÂME (L)."),this.Stare===3&&this.Legat&&this.DanN===1&&this.Nl>.5&&(this.MisQ=4,this.MisP=6,this.MisText=`Misiune îndeplinită în ${r}. Loviri: ${Ie(this.NrLov-this.MisL)}, geamanduri atinse: ${this.Geam}. Bravo, comandante!`,this.Mesaj="Misiune îndeplinită! Poți naviga mai departe sau apasă MENIU pentru alta.",this.MesajT=14)),this.MisQ<4&&(this.MisQ>1&&this.Nl<.5&&(this.MisText="Barja s-a dezlegat. Du-te lângă ea și leag-o înapoi, cu clic pe desenul convoiului."),this.MisText=`${this.MisText}  |  ${r}`,this.Stare===2&&(this.MisText="Convoiul e avariat. Apasă RELUARE (R) ca să începi misiunea din nou."))}Aseaza(){(this.AmF!==this.AmV||this.AmF>.3)&&(this.AmV=this.AmF,this.UgA=Kc(this.UgA,$(this.CurA*26,-3,28)*this.ArF,this.Dt,.8));for(let t=0;t<8;t++){const e=this.NrB>t+.5&&this.BgA[t]>.5&&this.BgA[t]<1.5?1:0;Math.abs(this.BgLt[t]-e)>.001&&(this.BgLt[t]=me(this.BgLt[t],e,this.Dt,.25))}this.RadarSpin+=this.Dt*144,this.FumB=(.26+.72*Math.abs(this.PwB)+2.2*Math.max(Math.abs(this.OrdB)-Math.abs(this.PwB),0))*this.MerB-.16,this.FumR=(.26+.72*Math.abs(this.PwT)+2.2*Math.max(Math.abs(this.OrdT)-Math.abs(this.PwT),0))*this.MerT-.16,this.FumT+=this.Dts,this.FumT>2.75&&(this.FumT-=2.75,this.FB=[this.FumB,this.FB[0],this.FB[1],this.FB[2]],this.FT=[this.FumR,this.FT[0],this.FT[1],this.FT[2]]),this.HistT+=this.Dts,this.HistT>5&&(this.HistT-=5,this.HB=[this.PwB,...this.HB.slice(0,6)],this.HT=[this.PwT,...this.HT.slice(0,6)])}updateCameraDerived(){this.CamYaw=this.Psi*er,this.ManB=me(this.ManB,this.TrB,this.Dt,5),this.ManT=me(this.ManT,this.TrT,this.Dt,5),this.ZoE+=(this.Zom-this.ZoE)*Math.min(this.Dt*8,1),this.Cam===9&&(this.LcE=me(this.LcE,this.LcC,this.Dt,1.3))}Ecrane_(){this.Balr+=this.Dt*2.5132741,this.Balr>Je&&(this.Balr-=2*Je,this.TurR=this.TurR>900?0:this.TurR+1);const t=Math.cos(this.Psi),e=Math.sin(this.Psi);if(this.PrX=this.Xc+(this.Lf-this.Xm)*t,this.PrY=this.Yc+(this.Lf-this.Xm)*e,this.RaX=this.Xc+(12.94-this.Xm)*t,this.RaY=this.Yc+(12.94-this.Xm)*e,this.depth&&(this.AdM=this.depth.waterDepth(this.PrX,this.PrY)),this.AdA=Kc(this.AdA,this.AdM,this.Dt,4),this.IstN){this.IstN=!1,this.IstT=0,this.AdA=this.AdM;for(let i=0;i<15;i++)this.IX[i]=this.PrX-i*22*t,this.IY[i]=this.PrY-i*22*e}if(this.IstT+=this.Dts,this.IstT>6){this.IstT-=6,this.IstC=this.IstC>500?0:this.IstC+1;for(let i=14;i>0;i--)this.IX[i]=this.IX[i-1],this.IY[i]=this.IY[i-1];this.IX[0]=this.PrX,this.IY[0]=this.PrY}this.Alarm=this.AdA-this.Pesc<.6&&this.Stare!==2?1:0,this.BipT-=this.Dt,this.Alarm>.5&&this.BipT<0&&(this.BipT=1.7,this.cb.onSfx?.("bip",this.CamQ===0?.7*this.CabL:this.CamQ<6?.4:.001,1)),this.PinT-=this.Dt,this.PinT<0&&(this.PinT=$(.9+(this.AdA-this.Pesc)*.42,1,3.2),this.EcoT=$(this.AdA*.075,.12,.9),this.PinV=this.SonV&&this.CamQ<6?this.CamQ===0?.55*this.CabL:.22:0,this.PinV>0&&this.cb.onSfx?.("ping",this.PinV,1)),this.EcoT>0&&(this.EcoT-=this.Dt,this.EcoT<=0&&this.PinV>0&&this.cb.onSfx?.("ecou",this.PinV,1))}Vorbeste(){this.RadT=this.data.RadDur[this.RadNr]||4,this.RadP=Math.max(this.RadP,9),this.RadText=p0[this.RadNr]||"",this.RadNr>=1&&this.RadNr<=54&&this.cb.onRadioPlay?.(this.RadNr)}Zi(t,e){this.RadNr=t,this.Rasp=e,this.PauR=1.1,this.Vorbeste()}Radio(){this.RadT-=this.Dt,this.RzA-=this.Dt,this.RzB-=this.Dt,this.RzC-=this.Dt,this.RzD-=this.Dt,this.RzE-=this.Dt,this.RzF-=this.Dt,this.RzG-=this.Dt,this.RzH-=this.Dt,this.EsT=this.Esuat?this.EsT+this.Dt:0,this.AfT=this.Stare<2&&this.Laturi>45&&this.AdM<1+this.Pesc&&this.NrDana<0?this.AfT+this.Dt:0;let t=-1,e=9e4;for(let a=0;a<9;a++){const n=this.NavX[a]-this.Xc,r=this.NavY[a]-this.Yc,o=Math.hypot(n,r);o>1500&&(this.NavZs[a]=0),this.NavG[a]<1.5&&this.NavZs[a]<.5&&o<420+this.NavL[a]&&o<e&&n*(this.NavV[a]*this.NavD[a]-this.Vx)-r*this.Vy<0&&(t=a,e=o)}let i=!1;for(let a=0;a<3;a++)Math.abs(this.Xc-this.data.DanX[a])<750&&Math.abs(this.Yc-this.data.DanY[a])<330&&(i=!0);if(this.PoT=i&&this.Vfund>4.4&&this.Stare<2?this.PoT+this.Dt:0,this.NrLov>this.NrLovV&&(this.NrLovV=this.NrLov,this.ZisL=this.LovB),this.RadT<0){if(this.RadP-=this.Dt,this.PauR-=this.Dt,this.Rasp>0)this.PauR<0&&(this.RadNr=this.Rasp,this.Rasp=0,this.Vorbeste());else if(this.ZisL)this.ZisL=!1,this.RzB=45,this.Zi(51,0);else if(this.Stare===2)this.RadP=20;else if(this.Pericol&&this.RzA<0)this.RzA=60,this.Zi(7,18);else if(this.RiscV>0&&this.RzB<0)this.RzB=75,this.Zi(50,0);else if(this.EsT>2.5&&this.RzC<0)this.RzC=120,this.Zi(14,18);else if(this.Stare===3&&this.Legat&&!this.ZisA)this.ZisA=!0,this.ZisP=!1,this.Zi(10,18);else if(this.Stare<2&&!this.Leg&&!this.ZisP)this.ZisP=!0,this.ZisA=!1,this.Zi(9,18);else if(this.Stare===1&&!this.ZisT)this.ZisT=!0,this.Zi(11,18);else if(this.PoT>4&&this.RzD<0)this.RzD=150,this.Zi(12,18);else if(this.AfT>4&&this.RzE<0&&(this.Yc>-600||this.Xc>-1e3))this.RzE=120,this.Zi(13,18);else if(this.Depas&&this.RzF<0)this.RzF=240,this.Zi(52,54);else if(t>=0&&this.Stare<2){this.NavZs[t]=1;const a=Pt(this.ItN[Pt(t*4+this.NavR[t]+.1)]);this.IntA=1-this.IntA,a>0&&this.Zi(a,Pt(53.1+this.IntA))}else if(this.Stare===0&&this.Xc<-250&&this.Xc>-2600&&!this.ZisS&&this.RadP<0)this.ZisS=!0,this.Zi(1,2),this.PauR=4;else if(this.RadP<0){this.FlvI=this.FlvI>17.5?0:this.FlvI+1;const a=Pt(this.FlvI)%this.FlvL.length;this.RadNr=Pt(this.FlvL[a]),this.Vorbeste(),this.RadP=this.FlvP[a]}}}Sunete(){const t=this.soundState;t.radVol=this.CamQ>5?.001:this.CabL,t.fundalVol=this.CamQ>5?.4:this.CabL;const e=(Math.abs(this.PwB)+Math.abs(this.PwT))*.5;let i=this.CamQ===0?1:this.CamQ===3?.7:this.CamQ===4?1.25:$(1.15-this.Dist/900,.3,1);if(this.CamQ===5&&(i=$(.62-this.Lf/420,.2,.6)),this.CamQ>5){const m=this.Xc+(this.CamQ===6?3780:3888),g=Math.hypot(m,this.Yc+366);i=$(1-(g-40)/900,0,1),i=.75*i*i}const a=Math.max(this.MerB,this.MerT),n=(.7*a+.15*(this.MerB+this.MerT))*(.62+.5*e)*i*(this.RadT>0?.55:1)*(this.CamQ===0?.85:1)*(this.Cam===9?.55:1)*(this.CabL*.5+.5),r=e<.33?1:$((.67-e)/.34,0,1),o=$((e-.67)/.33,0,1),c=$(1-r-o,0,1);t.motIVol=Math.sqrt(r)*n,t.motJVol=Math.sqrt(c)*n,t.motTVol=Math.sqrt(o)*n,t.motIPitch=(.82+.55*e)*(.6+.4*a),t.motJPitch=(.78+.33*e)*(.6+.4*a),t.motTPitch=(.76+.24*e)*(.6+.4*a),t.motoareVol=.25*n,t.motoarePitch=(.78+.27*e)*(.6+.4*a);const h=this.CamQ===0?.55*this.CabL:1,l=$(1-(this.Nd0-60)/420,0,1),d=$(1-(this.Nd1-60)/520,0,1),f=$(1-(this.Nd2-60)/340,0,1),p=$(1-(this.Nd3-60)/400,0,1);t.navVol=[h*.9*l*l,h*.8*d*d,h*.6*f*f,h*.9*p*p],t.apaVol=this.CamQ<6?$(Math.abs(this.U)/3.4,.05,1)*(this.CamQ===0?.35:this.CamQ===3?1.3:this.CamQ===5?1.6:.8):this.CamQ!==7?.16:.3,t.podVol=$(1-Math.abs(this.Xc-this.Xm)/420,.001,1)}PodTick(){const t=this.Dt*this.Timp;this.Ts+=t;const e=this.data.trafic;for(let l=0;l<e.LinS.length;l++){let d=e.LinS[l]+e.LinV[l]*this.Ts;d=d-2500*Pt(d/2500)-1250;const f=Math.abs(d)-521,p=34.51-.9*$(f/10+.5,0,1)-.028*Math.max(f,0),m=1.6*$(f/10,0,1)*(d>0?-1:1);this.bridgeVehS[l]=d,this.bridgeVehZ[l]=p,this.bridgeVehPitch[l]=m}for(let l=0;l<e.MacV.length;l++)if(e.MacV[l]>0&&Math.abs(e.MacX[l]-this.Xc)<2200){let d=this.Ts*e.MacV[l]+e.MacF[l];d-=Pt(d);let f=$((d-.18)/.3,0,1)-$((d-.66)/.3,0,1);f=f*f*(3-2*f),this.craneAngles[l]=e.MacA[l]+e.MacD[l]*f}const i=[[0,18,74,.35,14,26.3,23],[1,19,83,0,14,32.9,22.2]];for(const[l,d,f,p,m,g,b]of i)if(Math.abs(e.MacX[d]-this.Xc)<2600){let u=this.Ts/f+p;u-=Pt(u);let M=$((u-.32)/.18,0,1)-$((u-.77)/.19,0,1);M=M*M*(3-2*M);let v=$(u/.12,0,1)-$((u-.21)/.12,0,1);v=v*v*(3-2*v);let x=$((u-.49)/.08,0,1)-$((u-.69)/.08,0,1);x=x*x*(3-2*x);const y=m+(g-m)*v+(b-m)*x,w=1-$((u-.13)/.07,0,1)+$((u-.59)/.04,0,1),A=(1.7*Math.sin(this.Ts*.83+l)+.8*Math.sin(this.Ts*.51))*(1-.85*v)*(1-.6*x),C=e.MacA[d]+e.MacD[d]*M;this.craneAngles[d]=C;const S=this.grabs[l];S.yaw=C,S.ropeLen=y,S.ropeSwing=A,S.grabX=22.614,S.grabY=-y*Math.sin(A*ir),S.grabZ=21.584-y*Math.cos(A*ir),S.jawAngle=46*w,S.loadVis=u>.17&&u<.615,S.dumpVis=u>.595&&u<.68,S.dumpZ=1.8-11.5*$((u-.595)/.075,0,1),S.dustVis=u>.605&&u<.75,S.dustAge=(u-.605)*f,u>.592&&this.Gu[l]<.592&&u<.65&&this.cb.onSfx?.("macara_pietris",.8,1),this.Gu[l]=u;const _=.3+(u>.32&&u<.5||u>.77?.75:0)+(u<.12||u>.21&&u<.33||u>.49&&u<.57||u>.69&&u<.77?.45:0);this.Gm[l]+=(_-this.Gm[l])*$(t*1.6,0,1),S.motorVol=this.Gm[l]*(this.CamQ===0?.45:1)}let a=0;for(let l=0;l<4;l++){const d=Math.max(Math.abs(this.Xc-e.PtX[l])-e.PtL[l],0);a=Math.max(a,$(1-Math.hypot(d,this.Yc-e.PtY[l])/620,0,1))}this.CamQ>5&&(a=.6);const n=this.soundState;if(n.portVol=Math.max(a*a*(this.CamQ===0?.45:1),.001),n.maneaVol=(this.CamQ===0?.7*this.CabL:this.CamQ===6?2.2:this.CamQ>6?.25:1.4)*(this.RadT>0&&this.CamQ<6?.75:1),n.muzPVol=(this.CamQ===0?.5*this.CabL:this.CamQ===6?.25:this.CamQ>6?2:1)*(this.RadT>0&&this.CamQ<6?.6:1),n.vociPVol=(this.CamQ===0?.4*this.CabL:this.CamQ===6?.25:this.CamQ===7?2.2:1.6)*(this.RadT>0&&this.CamQ<6?.6:1),n.sanVol=this.CamQ===0?.4:1,this.Ast>0?(this.Ast-=t,this.Ast<=0&&(this.TrS=0)):(this.TrS+=12.5*t,this.TrS>1230&&(this.Ast=45,this.TrD=-this.TrD)),this.TrY=this.TrD*(this.TrS-535)-137,this.Ast<=0&&this.TrS>25&&this.TrS<80&&!this.Fluier){this.Fluier=!0;const l=$(1-Math.hypot(this.Yc-this.TrY,this.Xc)/1500,0,1);l>.02&&this.cb.onSfx?.("trensir",l,1)}this.TrS>100&&(this.Fluier=!1);const r=Math.hypot(Math.max(Math.abs(this.Yc-this.TrY+79*this.TrD)-89,0),this.Xc),o=$(1-r/900,0,1);n.trenVol=o*o*$(this.TrS/60,0,1)*$((1230-this.TrS)/160,0,1)*(this.Ast>0?0:1.3);const c=Math.cos(this.Psi),h=Math.sin(this.Psi);for(let l=0;l<this.buoys.length;l++){const d=this.data.GeaX[l],f=this.data.GeaY[l];if(Math.abs(d-this.Xc)>=900||t<=0)continue;const p=this.buoys[l],m=this.Ts*.9+l*2.1;let g=3.5+3*Math.sin(m)+1.6*Math.sin(m*1.73),b=3.4*Math.sin(m*.81+1)+1.3*Math.sin(m*2.2),u=.07*Math.sin(m*1.31),M=0;const v=d+p.x-this.Xc,x=f+p.y-this.Yc,y=v*c+x*h+this.Xm,w=x*c-v*h,A=Pt($((Math.min(y,this.Lf-1)-17.3)/76.8,0,2.9)),C=y>17.3?this.RwA[A]:-5.7,S=y>17.3?this.RwB[A]:5.7;if(y>-18.6&&y<this.Lf+1&&w>C-1.15&&w<S+1.15){M=1;let R=S+1.15-w;w-C+1.15<R&&(R=C-1.15-w),p.c<.5&&Math.abs(R)>2.4&&(p.s=1),p.s<.5&&(R=$(R,-2.2*t,2.2*t),p.x-=h*R,p.y+=c*R,g=g*.4-h*(R>0?17:-17)+c*9*$(this.U,-1,1),b=b*.4+c*(R>0?17:-17)+h*9*$(this.U,-1,1),p.x*p.x+p.y*p.y>90&&(p.s=1))}for(let R=0;R<8;R++)if(this.BgL[R]<.5&&R+.5<this.NrB){const k=d+p.x-this.BgX[R],U=f+p.y-this.BgY[R],X=Math.cos(this.BgU[R]),G=Math.sin(this.BgU[R]);Math.abs(k*X+U*G)<39&&Math.abs(U*X-k*G)<6.6&&(M=1,p.s=1)}if(M>.5&&p.c<.5&&Math.abs(this.U)+Math.abs(this.Vfund)>.25&&this.cb.onSfx?.("geamandura",$(.35+.35*Math.abs(this.U),.4,1.6)*(this.CamQ===0?.45:1),1,[d+p.x,f+p.y,1]),p.c=M,M<.5){p.s=0;const R=$(t*.045,0,1);p.x-=p.x*R,p.y-=p.y*R}const _=Math.min(t,.05);p.s>.5?(u=-this.Pesc-3.4,g=62*c,b=62*h,p.w=0,p.z+=(u-p.z)*$(t*2.6,0,1)):(p.w=$(p.w+((u-p.z)*7.5-p.w*1.5)*_,-4,3.2),p.z+=p.w*_),p.a+=((g-p.p)*6-p.a*1.1)*_,p.b+=((b-p.q)*6-p.b*1.1)*_,p.p=$(p.p+p.a*_,-75,75),p.q=$(p.q+p.b*_,-75,75)}}}const b0=new Set(["boat","boat2","boat3","boat4","cabina","cabext","tim_om","timonier","maneta","cadrane","telegraf","piers","tir0","tir1","tir2","tir3","pasageri","amadeus","carpati","salupa0","salupa1","marfar","tanc","remorcher","vasil","mercur","rovinari","sofia","mercur308","mercur208","petleshkov","kalocsa","koros","toro","rubiships","wien","barge0","barge1","barge2","barge3"]),Qc={cdt_harta:{tex:"T_cdharta_C",rough:.9},cdt_poster:{tex:"T_poza0_C",rough:.5},cdt_caset:{tex:"T_cdcaset_C",rough:.38},cdt_perla:{tex:"T_cdperla_C",rough:.88},cdt_combina:{tex:"T_cdcombina_C",rough:.36,emTex:"T_cdcombinaE_C"},cdt_nava:{tex:"T_cdnava_C",rough:.45},cdt_tv:{tex:"T_cdtv_C",rough:.12,emissive:1.5},cdt_pc:{tex:"T_cdpc_C",rough:.25,emissive:1.2},poza0:{tex:"T_poza0_C",rough:.2},poza1:{tex:"T_poza1_C",rough:.2},cana:{tex:"T_cana_C",rough:.17},gloria:{tex:"T_gloria_C",rough:.4},gl_banda:{tex:"T_gloria_C",rough:.4},gl_scala:{tex:"T_gloria_C",rough:.12}},g0={st_rust:[.2,.075,.025],st_soot:[.05,.045,.04],cab_streak:[.16,.07,.03],bst_rust:[.23,.085,.03],bst_dark:[.02,.017,.015]},na=`
float sstep(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}
float n_h(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float n_v(vec3 q) {
  vec3 b = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  float r = 0.0;
  for (int k = 0; k < 8; k++) {
    vec3 o = vec3(float(k & 1), float((k >> 1) & 1), float((k >> 2) & 1));
    vec3 w = mix(1.0 - f, f, o);
    r += n_h(b + o) * w.x * w.y * w.z;
  }
  return r;
}
float n_f(vec3 q) {
  float n = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    n += a * n_v(q);
    a *= 0.5;
    q = q * 2.03 + 7.1;
  }
  return n;
}
`,Ze=`
varying vec3 vProcWP;
varying vec3 vProcLP;
varying vec3 vProcWN;
varying vec2 vProcUv;
`,Aa=`
vProcLP = position;
vec4 procWP4 = vec4(transformed, 1.0);
vec3 procObjN = objectNormal;
#ifdef USE_INSTANCING
  procWP4 = instanceMatrix * procWP4;
  procObjN = mat3(instanceMatrix) * procObjN;
#endif
procWP4 = modelMatrix * procWP4;
vProcWP = procWP4.xyz;
vProcWN = normalize(mat3(modelMatrix) * procObjN);
vProcUv = uv;
`,Jc=`
float leafOvate(vec2 p, vec2 c, float ang, float rx, float ry) {
  vec2 d = p - c;
  float ca = cos(ang), sa = sin(ang);
  vec2 q = vec2(d.x * ca + d.y * sa, -d.x * sa + d.y * ca);
  float ny = q.y / ry;
  if (abs(ny) >= 1.0) return 0.0;
  float w = rx * sqrt(max(0.0, 1.0 - ny * ny)) * (1.0 - 0.28 * ny);
  return smoothstep(w + 0.015, w - 0.015, abs(q.x));
}
float leafSprayAlpha(vec2 uv) {
  float a = 0.0;
  a = max(a, leafOvate(uv, vec2(0.50, 0.80),  0.00, 0.11, 0.17));
  a = max(a, leafOvate(uv, vec2(0.30, 0.69),  0.58, 0.11, 0.18));
  a = max(a, leafOvate(uv, vec2(0.70, 0.69), -0.58, 0.11, 0.18));
  a = max(a, leafOvate(uv, vec2(0.20, 0.49),  1.05, 0.11, 0.18));
  a = max(a, leafOvate(uv, vec2(0.80, 0.49), -1.05, 0.11, 0.18));
  a = max(a, leafOvate(uv, vec2(0.26, 0.30),  1.45, 0.10, 0.17));
  a = max(a, leafOvate(uv, vec2(0.74, 0.30), -1.45, 0.10, 0.17));
  a = max(a, leafOvate(uv, vec2(0.39, 0.18),  2.05, 0.10, 0.15));
  a = max(a, leafOvate(uv, vec2(0.61, 0.18), -2.05, 0.10, 0.15));
  a = max(a, leafOvate(uv, vec2(0.43, 0.54),  0.28, 0.11, 0.17));
  a = max(a, leafOvate(uv, vec2(0.58, 0.42), -0.35, 0.11, 0.17));
  float stem = step(abs(uv.x - 0.50), 0.013) * step(0.08, uv.y) * step(uv.y, 0.72);
  return max(a, stem);
}
`;class v0{texLoader=new $h;texCache=new Map;matCache=new Map;procPayload;sharedUniforms={uTime:{value:0},uNight:{value:0}};gloriaScaleMat=null;combinaMat=null;radarScreenMat=null;sonarScreenMat=null;constructor(t){this.procPayload=t}getTexture(t,e=!0,i=fi){const a=`${t}:${e?"s":"l"}:${i}`;let n=this.texCache.get(a);return n||(n=this.texLoader.load(`assets/textures/${t}.webp`),n.flipY=!1,n.wrapS=i,n.wrapT=i,n.colorSpace=e?be:Ni,n.anisotropy=8,this.texCache.set(a,n),n)}getBakedPBR(t){const e=`baked:${t}`,i=this.matCache.get(e);if(i)return i;const a=t==="tim_om"?"timonier":t,n=this.getTexture(`T_${a}_C`,!0,ke),r=this.getTexture(`T_${a}_N`,!1,ke),o=this.getTexture(`T_${a}_R`,!1,ke),c=new Me({map:n,normalMap:r,normalScale:new Ct(1,1),roughnessMap:o,metalnessMap:o,roughness:1,metalness:1});if(t==="piers"){const h=this.getTexture("T_graf0_C",!0,ke),l=this.getTexture("T_graf1_C",!0,ke);c.onBeforeCompile=d=>{d.uniforms.uGraf0={value:h},d.uniforms.uGraf1={value:l},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vPierWP;
varying vec3 vPierWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vPierWP = (modelMatrix * vec4(transformed, 1.0)).xyz;
vPierWN = normalize(mat3(modelMatrix) * objectNormal);`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uGraf0;
uniform sampler2D uGraf1;
varying vec3 vPierWP;
varying vec3 vPierWN;`).replace("#include <map_fragment>",`#include <map_fragment>
            {
              // UE WP in cm: x = vPierWP.x*100, y = vPierWP.z*100, z = vPierWP.y*100
              // Middle river piers at y = -137 +/- 43 => -94 (BG side, facing -Y) and -180 (RO side, facing +Y)
              float uy = vPierWP.z;
              float uzCm = vPierWP.y * 100.0;
              float uxCm = vPierWP.x * 100.0;
              if (abs(uy + 94.0) < 12.0 && vPierWN.z < -0.5) {
                vec2 u0 = vec2(-uxCm / 1140.0 + 0.5, (495.0 - uzCm) / 362.0);
                if (u0.x > 0.0 && u0.x < 1.0 && u0.y > 0.0 && u0.y < 1.0) {
                  vec4 g0 = texture2D(uGraf0, u0);
                  diffuseColor.rgb = mix(diffuseColor.rgb, g0.rgb, g0.a);
                }
              } else if (abs(uy + 180.0) < 12.0 && vPierWN.z > 0.5) {
                vec2 u1 = vec2(uxCm / 1140.0 + 0.5, (495.0 - uzCm) / 362.0);
                if (u1.x > 0.0 && u1.x < 1.0 && u1.y > 0.0 && u1.y < 1.0) {
                  vec4 g1 = texture2D(uGraf1, u1);
                  diffuseColor.rgb = mix(diffuseColor.rgb, g1.rgb, g1.a);
                }
              }
            }`)},c.customProgramCacheKey=()=>"baked:piers_graf"}return this.matCache.set(e,c),c}getGlassMaterial(t=!1,e,i){const a=t?"glass:lid":e?`glass:${e.join(",")}:${i}`:"glass:std",n=this.matCache.get(a);if(n)return n;const r=e?new dt().setRGB(e[0],e[1],e[2],Ht):new dt(t?14213864:2505278),o=new ai({color:r,roughness:t?.03:.05,metalness:.05,reflectivity:.85,transparent:!0,opacity:i??(t?.3:.32),depthWrite:!1,side:t?xe:mi});return this.matCache.set(a,o),o}getStreakMaterial(t){const e=`streak:${t}`,i=this.matCache.get(e);if(i)return i;const a=g0[t]??[.2,.075,.025],n=new Me({color:new dt().setRGB(a[0],a[1],a[2],Ht),roughness:.85,metalness:0,transparent:!0,depthWrite:!1,side:xe,polygonOffset:!0,polygonOffsetFactor:-1});return n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 uv1;
varying vec2 vStU0;
varying vec2 vStU1;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vStU0 = uv;
vStU1 = uv1;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${na}
varying vec2 vStU0;
varying vec2 vStU1;`).replace("#include <color_fragment>",`#include <color_fragment>
          {
            float sx = vStU0.x - 0.5;
            float sz = -vStU0.y;
            float sk = n_f(vec3(sx * 5.0 * max(vStU1.y * 2.0, 0.6), vStU1.x * 90.0, sz * 0.9) * 1.6);
            float sa = sstep(0.40, 0.60, sk) * pow(saturate(1.0 + sz), 1.4) * sstep(0.5, 0.36, abs(sx)) * 0.8;
            if (sa < 0.05) discard;
            diffuseColor.a = sa;
          }`)},n.customProgramCacheKey=()=>"proc:streak",this.matCache.set(e,n),n}getFlagMaterial(t=!1){const e=t?"flag:de":"flag:ro",i=this.matCache.get(e);if(i)return i;const a=new Me({color:16777215,roughness:.78,metalness:0,side:xe}),n=t?"vec3 fc = vFlA.y > 0.6667 ? vec3(0.008, 0.008, 0.009) : (vFlA.y > 0.3333 ? vec3(0.46, 0.008, 0.010) : vec3(0.75, 0.42, 0.008));":"vec3 fc = vFlA.x < 0.3333 ? vec3(0.004, 0.020, 0.180) : (vFlA.x < 0.6667 ? vec3(0.72, 0.42, 0.010) : vec3(0.42, 0.008, 0.012));";return a.onBeforeCompile=r=>{r.uniforms.uTime=this.sharedUniforms.uTime,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
          uniform float uTime;
          attribute vec2 uv1;
          varying vec2 vFlA;
          float flagWave(float s, float z, float t) {
            float a = 1.0 - exp(-2.2 * s);
            return a * (0.15 * sin(5.2 * s - 8.5 * t + 1.2 * z) + 0.05 * sin(11.0 * s - 14.3 * t + 2.4 * z + 1.0) + 0.06 * sin(1.9 * t + 0.7 * z) * s);
          }`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vFlA = uv;
          float flS = uv1.x;
          float flZ = uv1.y;
          float flY = flagWave(flS, flZ, uTime);
          // UE local (dx, dy, dz) -> Three local (dx, dz_up, dy)
          transformed.x += 0.10 * flS * flS * (0.5 + 0.5 * sin(2.6 * uTime + 0.5));
          transformed.z += flY;
          transformed.y += -(0.10 * flS + 0.07 * flS * flS) + 0.035 * flS * sin(4.0 * flS - 7.0 * uTime);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFlA;`).replace("#include <color_fragment>",`#include <color_fragment>
          {
            ${n}
            diffuseColor.rgb = fc * mix(0.72, 1.0, smoothstep(0.0, 0.35, vFlA.y));
          }`)},a.customProgramCacheKey=()=>e,this.matCache.set(e,a),a}getGroundMaterial(){const t="proc:ground",e=this.matCache.get(t);if(e)return e;const i=new Me({color:16777215,roughness:.93,metalness:0});return i.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Ze}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Aa}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${na}
${Ze}`).replace("#include <color_fragment>",`#include <color_fragment>
          float procRo = 0.93;
          {
            vec3 p = vec3(vProcWP.x, vProcWP.z, vProcWP.y);
            float z = p.z;
            float a = n_f(p / 23.0), b = n_f(p / 2.4), g = n_f(p / 0.21), m = n_f(p / 6.5);
            vec3 mud = mix(vec3(0.062, 0.052, 0.036), vec3(0.115, 0.096, 0.068), b);
            vec3 sand = mix(vec3(0.225, 0.190, 0.135), vec3(0.355, 0.310, 0.230), g * 0.6 + b * 0.4);
            vec3 grass = mix(vec3(0.040, 0.062, 0.014), vec3(0.118, 0.118, 0.036), sstep(0.35, 0.68, a * 0.6 + b * 0.4)) * mix(0.7, 1.3, g);
            vec3 soil = mix(vec3(0.085, 0.064, 0.038), vec3(0.135, 0.105, 0.066), b) * mix(0.8, 1.2, g);
            float e = z + 1.0 * (m - 0.5) + 0.35 * (b - 0.5);
            vec3 c = mix(mud, sand, sstep(0.22, 0.62, e));
            c = mix(c, soil, sstep(1.2, 1.9, e));
            c = mix(c, grass, sstep(1.5, 2.4, e + 0.5 * (g - 0.5)));
            float line_ = exp(-pow(abs(e - 0.85) / 0.07, 2.0)) * sstep(0.45, 0.6, n_f(p / 1.1));
            c = mix(c, vec3(0.045, 0.034, 0.022), line_ * 0.7);
            float wet = sstep(0.42, 0.06, z + 0.25 * (b - 0.5));
            c *= mix(1.0, 0.42, wet);
            procRo = mix(procRo, 0.38, wet);
            float field = sstep(260.0, 420.0, max(abs(p.y) - 470.0, 0.0)) * saturate(1.0 - step(0.0, p.y) * step(p.x, 500.0));
            vec3 cr = mix(vec3(0.14, 0.125, 0.055), vec3(0.060, 0.085, 0.022), step(0.5, n_h(floor(vec3(p.x / 310.0, p.y / 190.0, 1.0)))));
            c = mix(c, cr * mix(0.8, 1.15, g), field * step(0.35, n_h(floor(vec3(p.x / 310.0, p.y / 190.0, 2.0)))));
            float road = sstep(4.4, 4.1, abs(p.x)) * step(521.0, abs(p.y)) * step(z, 40.0) * step(12.0, z);
            c = mix(c, vec3(0.060, 0.060, 0.061) * mix(0.8, 1.2, g), road);
            diffuseColor.rgb = c;
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(procRo, 0.05, 1.0);`)},i.customProgramCacheKey=()=>"proc:ground",this.matCache.set(t,i),i}getCarPaintMaterial(t){const e=`car_paint:${t}`,i=this.matCache.get(e);if(i)return i;const a=this.procPayload.carPaints[t]??{color:[.42,.43,.44],metal:.25},n=new dt().setRGB(a.color[0],a.color[1],a.color[2],Ht),r=new ai({color:n,roughness:.26,metalness:a.metal,clearcoat:.9,clearcoatRoughness:.08});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${Ze}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Aa}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${na}
${Ze}`).replace("#include <color_fragment>",`#include <color_fragment>
          float carRo = 0.28;
          {
            vec3 p = vec3(vProcLP.x, vProcLP.z, vProcLP.y);
            float d = sstep(0.62, 0.12, p.z + 0.30 * (n_f(p / 0.35) - 0.5)) * 0.55 + 0.07 * n_f(p / 0.5);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.115, 0.098, 0.078), d);
            carRo = mix(0.28, 0.80, d);
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = carRo;`)},r.customProgramCacheKey=()=>"proc:au_vopsea",this.matCache.set(e,r),r}getTranspiledMaterial(t,e){if(e.kind==="glass")return this.getGlassMaterial(!1,e.color,e.opacity);const i=e.rough??.7,a=e.metal??0,n=e.space==="WP"?"WP":"LP",r=e.twoSided?xe:mi;if(e.tpl==="const"&&e.p0)return new Me({color:new dt().setRGB(e.p0[0],e.p0[1],e.p0[2],Ht),roughness:i,metalness:a,side:r});if(e.tpl==="flat"&&e.p0){const d=new Me({color:new dt().setRGB(e.p0[0],e.p0[1],e.p0[2],Ht),roughness:i,metalness:a,side:r}),f=n==="WP"?"vec3(vProcWP.x, vProcWP.z, vProcWP.y)":"vec3(vProcLP.x, vProcLP.z, vProcLP.y)";return d.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
${Ze}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Aa}`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
${na}
${Ze}`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 p = ${f}; diffuseColor.rgb *= mix(0.82, 1.1, n_f(p / 0.7)); }`)},d.customProgramCacheKey=()=>`proc:flat:${n}`,d}if((e.tpl==="steel"||e.tpl==="tabla")&&e.p0){const d=new Me({color:new dt().setRGB(e.p0[0],e.p0[1],e.p0[2],Ht),roughness:i,metalness:a,side:r}),f=e.lo??.6,p=e.tpl==="tabla",m=n==="WP"?"vec3(vProcWP.x, vProcWP.z, vProcWP.y)":"vec3(vProcLP.x, vProcLP.z, vProcLP.y)";return d.onBeforeCompile=g=>{g.uniforms.uLo={value:f},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
${Ze}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Aa}`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLo;
${na}
${Ze}`).replace("#include <color_fragment>",`#include <color_fragment>
            float procRo = ${i.toFixed(3)};
            {
              vec3 p = ${m};
              vec3 WP = vec3(vProcWP.x, vProcWP.z, vProcWP.y) * 100.0;
              vec3 NR = normalize(vec3(vProcWN.x, vProcWN.z, vProcWN.y));
              float big = n_f(p / 6.0), fine = n_f(p / 0.45), dr = n_f(p * vec3(1.5, 1.5, 0.16) / 0.8);
              vec3 c = diffuseColor.rgb * mix(0.74, 1.22, sstep(0.3, 0.7, big));
              float k = dr * 0.55 + fine * 0.45;
              float r = sstep(uLo, uLo + 0.10, k);
              c = mix(c, mix(vec3(0.060, 0.026, 0.012), vec3(0.20, 0.085, 0.035), n_f(p / 0.12)), r);
              procRo = mix(0.52, 0.85, r);
              ${p?"vec2 ts = normalize(NR.xy + 1e-4); float tb = dot(WP.xy * 0.01, vec2(-ts.y, ts.x)); c *= mix(1.0, mix(0.80, 1.06, step(0.12, fract(tb / 0.42))), step(NR.z, 0.97));":""}
              diffuseColor.rgb = c;
            }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(procRo, 0.05, 1.0);`)},d.customProgramCacheKey=()=>`proc:${e.tpl}:${n}`,d}const o=e.glsl||"vec3 c = vec3(0.4);",c=e.seara||"",h=e.tpl==="lumina",l=new Me({color:16777215,roughness:i,metalness:a,side:r});return l.onBeforeCompile=d=>{d.uniforms.uTime=this.sharedUniforms.uTime,d.uniforms.uNight=this.sharedUniforms.uNight,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${Ze}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Aa}`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uTime;
          uniform float uNight;
          ${na}
          ${Ze}`).replace("#include <color_fragment>",`#include <color_fragment>
          float procRo = ${i.toFixed(3)};
          vec3 procEm = vec3(0.0);
          {
            vec3 WP = vec3(vProcWP.x, vProcWP.z, vProcWP.y) * 100.0;
            vec3 LP = vec3(vProcLP.x, vProcLP.z, vProcLP.y) * 100.0;
            vec3 p = ${n} * 0.01;
            vec3 NR = normalize(vec3(vProcWN.x, vProcWN.z, vProcWN.y));
            vec2 UV = vProcUv;
            float T = uTime;
            float ro = ${i.toFixed(3)};
            ${h?"vec3 c = vec3(0.02); vec3 e = vec3(0.0);":""}
            ${o}
            ${c?`vec3 e = vec3(0.0); ${c} procEm = e * uNight;`:h?"procEm = e;":""}
            diffuseColor.rgb = c;
            procRo = ro;
          }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(procRo, 0.04, 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += procEm;`)},l.customProgramCacheKey=()=>`proc:custom:${t}`,l}getProceduralMaterial(t,e){if(t==="ground")return this.getGroundMaterial();if(t==="tree_bark")return this.getProceduralMaterial("bark",e);if(t==="tree_leaf"||t==="shrub_leaf"){const o=`proc:${t}`;let c=this.matCache.get(o);if(!c){const h=new Me({color:16777215,roughness:.66,metalness:0,side:xe});h.onBeforeCompile=l=>{l.uniforms.uNight=this.sharedUniforms.uNight,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
${Ze}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Aa}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;
${na}
${Jc}
${Ze}`).replace("#include <color_fragment>",`#include <color_fragment>
              {
                float la = leafSprayAlpha(vProcUv);
                if (la < 0.42) discard;
                float lfA = n_f(vProcWP / 5.5);
                float lfB = n_f(vProcWP / 0.65);
                float crownSun = mix(0.78, 1.20, sstep(0.15, 0.88, vProcUv.y));
                vec3 c0 = vec3(0.030, 0.080, 0.015);
                vec3 c1 = vec3(0.118, 0.188, 0.036);
                diffuseColor.rgb = mix(c0, c1, sstep(0.25, 0.75, lfA * 0.65 + lfB * 0.35)) * crownSun;
              }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
              totalEmissiveRadiance += diffuseColor.rgb * 0.20 * (1.0 - uNight);`)},h.customProgramCacheKey=()=>"proc:foliage_leaf_cutout",this.matCache.set(o,h),c=h}return c}if(t==="glass"||t==="hglass"||t==="vglass")return this.getGlassMaterial(!1);if(t==="steag")return this.getFlagMaterial(!1);if(t==="steag_de")return this.getFlagMaterial(!0);if(t==="slbulb")return new Oe({color:16774100});if(t==="grass"||t==="drygrass"||t==="blade"){const o="proc:blade";let c=this.matCache.get(o);return c||(c=new Me({color:6059307,roughness:.72,side:xe}),this.matCache.set(o,c)),c}if(Qc[t]){const o=`single:${t}`,c=this.matCache.get(o);if(c)return c;const h=Qc[t],l=this.getTexture(h.tex,!0,ke),d=new Me({map:l,roughness:h.rough??.5,metalness:.02});return h.emissive&&(d.color.setHex(657930),d.emissiveMap=l,d.emissive=new dt(16777215),d.emissiveIntensity=h.emissive),h.emTex&&(d.emissiveMap=this.getTexture(h.emTex,!0,ke),d.emissive=new dt(16777215),d.emissiveIntensity=0,t==="cdt_combina"&&(this.combinaMat=d)),t==="gl_scala"&&(d.emissiveMap=l,d.emissive=new dt(16752199),d.emissiveIntensity=0,this.gloriaScaleMat=d),this.matCache.set(o,d),d}const i=`proc:${t}`,a=this.matCache.get(i);if(a)return a;const n=this.procPayload.materials[t];if(n){const o=this.getTranspiledMaterial(t,n);return this.matCache.set(i,o),o}if(e&&e instanceof Me){const o=e.clone();return o.roughness=Math.max(o.roughness,.45),o}const r=new Me({color:new dt(8948358),roughness:.78,metalness:.05});return this.matCache.set(i,r),r}applyToModel(t,e,i){const a=t==="cdt_pisici",n=t==="cdt_combina",r=t==="ecrane",o=t.includes("glass"),c=t.includes("streak"),h=b0.has(t)&&!c&&!o;e.traverse(l=>{if(!(l instanceof le))return;const d=Array.isArray(l.material)?l.material:[l.material],f=[];for(let p=0;p<d.length;p++){const m=d[p],g=(m?.name||"").trim(),b=g.replace(/[._]\d{3}$/,"");if(a){const u=l.geometry,M=u.getAttribute("color");if(M&&!u.userData._catsGammaApplied){const v=b==="pis_ochi"?1.15:1.6,x=M.array,y=M.normalized&&!(x instanceof Float32Array),w=x instanceof Uint16Array?65535:x instanceof Uint8Array?255:1,A=new Float32Array(M.count*3),C=M.itemSize;for(let S=0;S<M.count;S++){const _=y?x[S*C]/w:x[S*C],R=y?x[S*C+1]/w:x[S*C+1],k=y?x[S*C+2]/w:x[S*C+2];A[S*3]=Math.pow(Math.max(0,_),v),A[S*3+1]=Math.pow(Math.max(0,R),v),A[S*3+2]=Math.pow(Math.max(0,k),v)}u.setAttribute("color",new we(A,3)),u.userData._catsGammaApplied=!0}f.push(new Me({vertexColors:!0,roughness:b==="pis_ochi"?.07:b==="pis_must"?.4:.85,metalness:0,side:xe}));continue}if(n&&b==="glass"){f.push(this.getGlassMaterial(!0));continue}if(r){if((b==="ecr_radar"||p===0)&&this.radarScreenMat){f.push(this.radarScreenMat);continue}if((b==="ecr_sonar"||p===1)&&this.sonarScreenMat){f.push(this.sonarScreenMat);continue}}if(b==="au_vopsea"){f.push(this.getCarPaintMaterial(i||"argint"));continue}if(o||b==="glass"){b==="au_geam"?f.push(this.getGlassMaterial(!1,[.008,.014,.013],.42)):b==="au_lentila"?f.push(this.getGlassMaterial(!1,[.02,.02,.02],.12)):b==="slbulb"?f.push(new Oe({color:16774358})):f.push(this.getGlassMaterial(!1));continue}if(c){f.push(this.getStreakMaterial(b));continue}if(t==="cdt"&&b==="cdt"){f.push(this.getBakedPBR("cdt"));continue}if(b==="cabext"){f.push(this.getBakedPBR("cabext"));continue}if(t==="cabina"&&b==="boat"){f.push(this.getBakedPBR("boat"));continue}if(h){f.push(this.getBakedPBR(t));continue}if(b==="veh"||b==="cab"){const M={1:2902894,3:11022888}[g.slice(-1)]??14211284;f.push(new Me({color:M,roughness:.28,metalness:.35}));continue}f.push(this.getProceduralMaterial(b||t,m))}l.material=f.length===1?f[0]:f,l.castShadow=!o&&!c&&!t.startsWith("ground"),l.receiveShadow=!c})}getFoliageDepthMaterial(){const t="depth:foliage_leaf_cutout",e=this.matCache.get(t);if(e)return e;const i=new Kh({depthPacking:Ph,side:xe});return i.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vLeafUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLeafUv = uv;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${Jc}
varying vec2 vLeafUv;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (leafSprayAlpha(vLeafUv) < 0.42) discard;`)},i.customProgramCacheKey=()=>t,this.matCache.set(t,i),i}updateDynamic(t,e,i,a){this.sharedUniforms.uTime.value=t,this.sharedUniforms.uNight.value=e,this.gloriaScaleMat&&(this.gloriaScaleMat.emissiveIntensity=i*3),this.combinaMat&&(this.combinaMat.emissiveIntensity=a*2.5)}}function Zc(s,t){if(t===Gl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Kr||t===Ch){let e=s.getIndex();if(e===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)r.push(c);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const i=e.count-2,a=[];if(t===Kr)for(let r=1;r<=i;r++)a.push(e.getX(0)),a.push(e.getX(r)),a.push(e.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(a.push(e.getX(r)),a.push(e.getX(r+1)),a.push(e.getX(r+2))):(a.push(e.getX(r+2)),a.push(e.getX(r+1)),a.push(e.getX(r)));a.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const n=s.clone();return n.setIndex(a),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class x0 extends Qa{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new T0(e)}),this.register(function(e){return new E0(e)}),this.register(function(e){return new B0(e)}),this.register(function(e){return new I0(e)}),this.register(function(e){return new U0(e)}),this.register(function(e){return new A0(e)}),this.register(function(e){return new R0(e)}),this.register(function(e){return new C0(e)}),this.register(function(e){return new P0(e)}),this.register(function(e){return new S0(e)}),this.register(function(e){return new N0(e)}),this.register(function(e){return new w0(e)}),this.register(function(e){return new L0(e)}),this.register(function(e){return new D0(e)}),this.register(function(e){return new _0(e)}),this.register(function(e){return new k0(e)}),this.register(function(e){return new F0(e)})}load(t,e,i,a){const n=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const h=gn.extractUrlBase(t);r=gn.resolveURL(h,this.path)}else r=gn.extractUrlBase(t);this.manager.itemStart(t);const o=function(h){a?a(h):console.error(h),n.manager.itemError(t),n.manager.itemEnd(t)},c=new Zh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(h){try{n.parse(h,r,function(l){e(l),n.manager.itemEnd(t)},o)}catch(l){o(l)}},i,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,a){let n;const r={},o={},c=new TextDecoder;if(typeof t=="string")n=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===ol){try{r[Vt.KHR_BINARY_GLTF]=new O0(t)}catch(d){a&&a(d);return}n=JSON.parse(r[Vt.KHR_BINARY_GLTF].content)}else n=JSON.parse(c.decode(t));else n=t;if(n.asset===void 0||n.asset.version[0]<2){a&&a(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Z0(n,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let l=0;l<this.pluginCallbacks.length;l++){const d=this.pluginCallbacks[l](h);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,r[d.name]=!0}if(n.extensionsUsed)for(let l=0;l<n.extensionsUsed.length;++l){const d=n.extensionsUsed[l],f=n.extensionsRequired||[];switch(d){case Vt.KHR_MATERIALS_UNLIT:r[d]=new y0;break;case Vt.KHR_DRACO_MESH_COMPRESSION:r[d]=new z0(n,this.dracoLoader);break;case Vt.KHR_TEXTURE_TRANSFORM:r[d]=new H0;break;case Vt.KHR_MESH_QUANTIZATION:r[d]=new j0;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}h.setExtensions(r),h.setPlugins(o),h.parse(i,a)}parseAsync(t,e){const i=this;return new Promise(function(a,n){i.parse(t,e,a,n)})}}function M0(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class _0{constructor(t){this.parser=t,this.name=Vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,a=e.length;i<a;i++){const n=e[i];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let a=e.cache.get(i);if(a)return a;const n=e.json,c=((n.extensions&&n.extensions[this.name]||{}).lights||[])[t];let h;const l=new dt(16777215);c.color!==void 0&&l.setRGB(c.color[0],c.color[1],c.color[2],Ht);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new el(l),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Xi(l),h.distance=d;break;case"spot":h=new tl(l),h.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),h.decay=2,Pi(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=e.createUniqueName(c.name||"light_"+t),a=Promise.resolve(h),e.cache.add(i,a),a}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,n=i.json.nodes[t],o=(n.extensions&&n.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(e.cache,o,c)})}}class y0{constructor(){this.name=Vt.KHR_MATERIALS_UNLIT}getMaterialType(){return Oe}extendParams(t,e,i){const a=[];t.color=new dt(1,1,1),t.opacity=1;const n=e.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){const r=n.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],Ht),t.opacity=r[3]}n.baseColorTexture!==void 0&&a.push(i.assignTexture(t,"map",n.baseColorTexture,be))}return Promise.all(a)}}class S0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=a.extensions[this.name].emissiveStrength;return n!==void 0&&(e.emissiveIntensity=n),Promise.resolve()}}class T0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&n.push(i.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&n.push(i.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(n.push(i.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ct(o,o)}return Promise.all(n)}}class E0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=a.extensions[this.name];return e.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class w0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&n.push(i.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&n.push(i.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(n)}}class A0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[];e.sheenColor=new dt(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=a.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Ht)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&n.push(i.assignTexture(e,"sheenColorMap",r.sheenColorTexture,be)),r.sheenRoughnessTexture!==void 0&&n.push(i.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(n)}}class R0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&n.push(i.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(n)}}class C0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&n.push(i.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return e.attenuationColor=new dt().setRGB(o[0],o[1],o[2],Ht),Promise.all(n)}}class P0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=a.extensions[this.name];return e.ior=n.ior!==void 0?n.ior:1.5,Promise.resolve()}}class N0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&n.push(i.assignTexture(e,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return e.specularColor=new dt().setRGB(o[0],o[1],o[2],Ht),r.specularColorTexture!==void 0&&n.push(i.assignTexture(e,"specularColorMap",r.specularColorTexture,be)),Promise.all(n)}}class D0{constructor(t){this.parser=t,this.name=Vt.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&n.push(i.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(n)}}class L0{constructor(t){this.parser=t,this.name=Vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:ai}extendMaterialParams(t,e){const i=this.parser,a=i.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();const n=[],r=a.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&n.push(i.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(n)}}class B0{constructor(t){this.parser=t,this.name=Vt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,a=i.textures[t];if(!a.extensions||!a.extensions[this.name])return null;const n=a.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,n.source,r)}}class I0{constructor(t){this.parser=t,this.name=Vt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,a=i.json,n=a.textures[t];if(!n.extensions||!n.extensions[e])return null;const r=n.extensions[e],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const h=i.options.manager.getHandler(o.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return i.loadTextureImage(t,r.source,c);if(a.extensionsRequired&&a.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class U0{constructor(t){this.parser=t,this.name=Vt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,a=i.json,n=a.textures[t];if(!n.extensions||!n.extensions[e])return null;const r=n.extensions[e],o=a.images[r.source];let c=i.textureLoader;if(o.uri){const h=i.options.manager.getHandler(o.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return i.loadTextureImage(t,r.source,c);if(a.extensionsRequired&&a.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class k0{constructor(t){this.name=Vt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const a=i.extensions[this.name],n=this.parser.getDependency("buffer",a.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(o){const c=a.byteOffset||0,h=a.byteLength||0,l=a.count,d=a.byteStride,f=new Uint8Array(o,c,h);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(l,d,f,a.mode,a.filter).then(function(p){return p.buffer}):r.ready.then(function(){const p=new ArrayBuffer(l*d);return r.decodeGltfBuffer(new Uint8Array(p),l,d,f,a.mode,a.filter),p})})}else return null}}class F0{constructor(t){this.name=Vt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const a=e.meshes[i.mesh];for(const h of a.primitives)if(h.mode!==ti.TRIANGLES&&h.mode!==ti.TRIANGLE_STRIP&&h.mode!==ti.TRIANGLE_FAN&&h.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],c={};for(const h in r)o.push(this.parser.getDependency("accessor",r[h]).then(l=>(c[h]=l,c[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(h=>{const l=h.pop(),d=l.isGroup?l.children:[l],f=h[0].count,p=[];for(const m of d){const g=new It,b=new D,u=new Ki,M=new D(1,1,1),v=new Zr(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&b.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&u.fromBufferAttribute(c.ROTATION,x),c.SCALE&&M.fromBufferAttribute(c.SCALE,x),v.setMatrixAt(x,g.compose(b,u,M));for(const x in c)if(x==="_COLOR_0"){const y=c[x];v.instanceColor=new Jr(y.array,y.itemSize,y.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);re.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),p.push(v)}return l.isGroup?(l.clear(),l.add(...p),l):p[0]}))}}const ol="glTF",hn=12,$c={JSON:1313821514,BIN:5130562};class O0{constructor(t){this.name=Vt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,hn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==ol)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const a=this.header.length-hn,n=new DataView(t,hn);let r=0;for(;r<a;){const o=n.getUint32(r,!0);r+=4;const c=n.getUint32(r,!0);if(r+=4,c===$c.JSON){const h=new Uint8Array(t,hn+r,o);this.content=i.decode(h)}else if(c===$c.BIN){const h=hn+r;this.body=t.slice(h,h+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class z0{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Vt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,a=this.dracoLoader,n=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,o={},c={},h={};for(const l in r){const d=io[l]||l.toLowerCase();o[d]=r[l]}for(const l in t.attributes){const d=io[l]||l.toLowerCase();if(r[l]!==void 0){const f=i.accessors[t.attributes[l]],p=Ia[f.componentType];h[d]=p.name,c[d]=f.normalized===!0}}return e.getDependency("bufferView",n).then(function(l){return new Promise(function(d,f){a.decodeDracoFile(l,function(p){for(const m in p.attributes){const g=p.attributes[m],b=c[m];b!==void 0&&(g.normalized=b)}d(p)},o,h,Ht,f)})})}}class H0{constructor(){this.name=Vt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class j0{constructor(){this.name=Vt.KHR_MESH_QUANTIZATION}}class cl extends En{constructor(t,e,i,a){super(t,e,i,a)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,a=this.valueSize,n=t*a*3+a;for(let r=0;r!==a;r++)e[r]=i[n+r];return e}interpolate_(t,e,i,a){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=o*2,h=o*3,l=a-e,d=(i-e)/l,f=d*d,p=f*d,m=t*h,g=m-h,b=-2*p+3*f,u=p-f,M=1-b,v=u-f+d;for(let x=0;x!==o;x++){const y=r[g+x+o],w=r[g+x+c]*l,A=r[m+x+o],C=r[m+x]*l;n[x]=M*y+v*w+b*A+u*C}return n}}const G0=new Ki;class V0 extends cl{interpolate_(t,e,i,a){const n=super.interpolate_(t,e,i,a);return G0.fromArray(n).normalize().toArray(n),n}}const ti={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ia={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},th={9728:ze,9729:Xe,9984:xh,9985:ns,9986:fn,9987:Di},eh={33071:ke,33648:ds,10497:fi},ar={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},io={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},W0={CUBICSPLINE:void 0,LINEAR:Mn,STEP:xn},nr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function X0(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mi})),s.DefaultMaterial}function sa(s,t,e){for(const i in e.extensions)s[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Pi(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Y0(s,t,e){let i=!1,a=!1,n=!1;for(let h=0,l=t.length;h<l;h++){const d=t[h];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(a=!0),d.COLOR_0!==void 0&&(n=!0),i&&a&&n)break}if(!i&&!a&&!n)return Promise.resolve(s);const r=[],o=[],c=[];for(let h=0,l=t.length;h<l;h++){const d=t[h];if(i){const f=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):s.attributes.position;r.push(f)}if(a){const f=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(f)}if(n){const f=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c)]).then(function(h){const l=h[0],d=h[1],f=h[2];return i&&(s.morphAttributes.position=l),a&&(s.morphAttributes.normal=d),n&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function q0(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let i=0,a=e.length;i<a;i++)s.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K0(s){let t;const e=s.extensions&&s.extensions[Vt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+sr(e.attributes):t=s.indices+":"+sr(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,a=s.targets.length;i<a;i++)t+=":"+sr(s.targets[i]);return t}function sr(s){let t="";const e=Object.keys(s).sort();for(let i=0,a=e.length;i<a;i++)t+=e[i]+":"+s[e[i]]+";";return t}function ao(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Q0(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const J0=new It;class Z0{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new M0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,a=-1,n=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);a=i&&c?parseInt(c[1],10):-1,n=o.indexOf("Firefox")>-1,r=n?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&a<17||n&&r<98?this.textureLoader=new $h(this.options.manager):this.textureLoader=new gu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,a=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][a.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:a.asset,parser:i,userData:{}};return sa(n,o,a),Pi(o,a),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let a=0,n=e.length;a<n;a++){const r=e[a].joints;for(let o=0,c=r.length;o<c;o++)t[r[o]].isBone=!0}for(let a=0,n=t.length;a<n;a++){const r=t[a];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const a=i.clone(),n=(r,o)=>{const c=this.associations.get(r);c!=null&&this.associations.set(o,c);for(const[h,l]of r.children.entries())n(l,o.children[h])};return n(i,a),a.name+="_instance_"+t.uses[e]++,a}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const a=t(e[i]);if(a)return a}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let a=0;a<e.length;a++){const n=t(e[a]);n&&i.push(n)}return i}getDependency(t,e){const i=t+":"+e;let a=this.cache.get(i);if(!a){switch(t){case"scene":a=this.loadScene(e);break;case"node":a=this._invokeOne(function(n){return n.loadNode&&n.loadNode(e)});break;case"mesh":a=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(e)});break;case"accessor":a=this.loadAccessor(e);break;case"bufferView":a=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(e)});break;case"buffer":a=this.loadBuffer(e);break;case"material":a=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(e)});break;case"texture":a=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(e)});break;case"skin":a=this.loadSkin(e);break;case"animation":a=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(e)});break;case"camera":a=this.loadCamera(e);break;default:if(a=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(t,e)}),!a)throw new Error("Unknown type: "+t);break}this.cache.add(i,a)}return a}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,a=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(a.map(function(n,r){return i.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Vt.KHR_BINARY_GLTF].body);const a=this.options;return new Promise(function(n,r){i.load(gn.resolveURL(e.uri,a.path),n,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const a=e.byteLength||0,n=e.byteOffset||0;return i.slice(n,n+a)})}loadAccessor(t){const e=this,i=this.json,a=this.json.accessors[t];if(a.bufferView===void 0&&a.sparse===void 0){const r=ar[a.type],o=Ia[a.componentType],c=a.normalized===!0,h=new o(a.count*r);return Promise.resolve(new we(h,r,c))}const n=[];return a.bufferView!==void 0?n.push(this.getDependency("bufferView",a.bufferView)):n.push(null),a.sparse!==void 0&&(n.push(this.getDependency("bufferView",a.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",a.sparse.values.bufferView))),Promise.all(n).then(function(r){const o=r[0],c=ar[a.type],h=Ia[a.componentType],l=h.BYTES_PER_ELEMENT,d=l*c,f=a.byteOffset||0,p=a.bufferView!==void 0?i.bufferViews[a.bufferView].byteStride:void 0,m=a.normalized===!0;let g,b;if(p&&p!==d){const u=Math.floor(f/p),M="InterleavedBuffer:"+a.bufferView+":"+a.componentType+":"+u+":"+a.count;let v=e.cache.get(M);v||(g=new h(o,u*p,a.count*p/l),v=new Hd(g,p/l),e.cache.add(M,v)),b=new bo(v,c,f%p/l,m)}else o===null?g=new h(a.count*c):g=new h(o,f,a.count*c),b=new we(g,c,m);if(a.sparse!==void 0){const u=ar.SCALAR,M=Ia[a.sparse.indices.componentType],v=a.sparse.indices.byteOffset||0,x=a.sparse.values.byteOffset||0,y=new M(r[1],v,a.sparse.count*u),w=new h(r[2],x,a.sparse.count*c);o!==null&&(b=new we(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let A=0,C=y.length;A<C;A++){const S=y[A];if(b.setX(S,w[A*c]),c>=2&&b.setY(S,w[A*c+1]),c>=3&&b.setZ(S,w[A*c+2]),c>=4&&b.setW(S,w[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=m}return b})}loadTexture(t){const e=this.json,i=this.options,n=e.textures[t].source,r=e.images[n];let o=this.textureLoader;if(r.uri){const c=i.manager.getHandler(r.uri);c!==null&&(o=c)}return this.loadTextureImage(t,n,o)}loadTextureImage(t,e,i){const a=this,n=this.json,r=n.textures[t],o=n.images[e],c=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[c])return this.textureCache[c];const h=this.loadImageSource(e,i).then(function(l){l.flipY=!1,l.name=r.name||o.name||"",l.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(l.name=o.uri);const f=(n.samplers||{})[r.sampler]||{};return l.magFilter=th[f.magFilter]||Xe,l.minFilter=th[f.minFilter]||Di,l.wrapS=eh[f.wrapS]||fi,l.wrapT=eh[f.wrapT]||fi,l.generateMipmaps=!l.isCompressedTexture&&l.minFilter!==ze&&l.minFilter!==Xe,a.associations.set(l,{textures:t}),l}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(t,e){const i=this,a=this.json,n=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const r=a.images[t],o=self.URL||self.webkitURL;let c=r.uri||"",h=!1;if(r.bufferView!==void 0)c=i.getDependency("bufferView",r.bufferView).then(function(d){h=!0;const f=new Blob([d],{type:r.mimeType});return c=o.createObjectURL(f),c});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const l=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let m=f;e.isImageBitmapLoader===!0&&(m=function(g){const b=new ye(g);b.needsUpdate=!0,f(b)}),e.load(gn.resolveURL(d,n.path),m,void 0,p)})}).then(function(d){return h===!0&&o.revokeObjectURL(c),Pi(d,r),d.userData.mimeType=r.mimeType||Q0(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[t]=l,l}assignTexture(t,e,i,a){const n=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),n.extensions[Vt.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Vt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=n.associations.get(r);r=n.extensions[Vt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),n.associations.set(r,c)}}return a!==void 0&&(r.colorSpace=a),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const a=e.attributes.tangent===void 0,n=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Xh,vi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(t.isLine){const o="LineBasicMaterial:"+i.uuid;let c=this.cache.get(o);c||(c=new Wh,vi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(a||n||r){let o="ClonedMaterial:"+i.uuid+":";a&&(o+="derivative-tangents:"),n&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),n&&(c.vertexColors=!0),r&&(c.flatShading=!0),a&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}t.material=i}getMaterialType(){return Me}loadMaterial(t){const e=this,i=this.json,a=this.extensions,n=i.materials[t];let r;const o={},c=n.extensions||{},h=[];if(c[Vt.KHR_MATERIALS_UNLIT]){const d=a[Vt.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),h.push(d.extendParams(o,n,e))}else{const d=n.pbrMetallicRoughness||{};if(o.color=new dt(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ht),o.opacity=f[3]}d.baseColorTexture!==void 0&&h.push(e.assignTexture(o,"map",d.baseColorTexture,be)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(h.push(e.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),h.push(e.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),h.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}n.doubleSided===!0&&(o.side=xe);const l=n.alphaMode||nr.OPAQUE;if(l===nr.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===nr.MASK&&(o.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&r!==Oe&&(h.push(e.assignTexture(o,"normalMap",n.normalTexture)),o.normalScale=new Ct(1,1),n.normalTexture.scale!==void 0)){const d=n.normalTexture.scale;o.normalScale.set(d,d)}if(n.occlusionTexture!==void 0&&r!==Oe&&(h.push(e.assignTexture(o,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&r!==Oe){const d=n.emissiveFactor;o.emissive=new dt().setRGB(d[0],d[1],d[2],Ht)}return n.emissiveTexture!==void 0&&r!==Oe&&h.push(e.assignTexture(o,"emissiveMap",n.emissiveTexture,be)),Promise.all(h).then(function(){const d=new r(o);return n.name&&(d.name=n.name),Pi(d,n),e.associations.set(d,{materials:t}),n.extensions&&sa(a,d,n),d})}createUniqueName(t){const e=se.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,a=this.primitiveCache;function n(o){return i[Vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return ih(c,o,e)})}const r=[];for(let o=0,c=t.length;o<c;o++){const h=t[o],l=K0(h),d=a[l];if(d)r.push(d.promise);else{let f;h.extensions&&h.extensions[Vt.KHR_DRACO_MESH_COMPRESSION]?f=n(h):f=ih(new ni,h,e),a[l]={primitive:h,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(t){const e=this,i=this.json,a=this.extensions,n=i.meshes[t],r=n.primitives,o=[];for(let c=0,h=r.length;c<h;c++){const l=r[c].material===void 0?X0(this.cache):this.getDependency("material",r[c].material);o.push(l)}return o.push(e.loadGeometries(r)),Promise.all(o).then(function(c){const h=c.slice(0,c.length-1),l=c[c.length-1],d=[];for(let p=0,m=l.length;p<m;p++){const g=l[p],b=r[p];let u;const M=h[p];if(b.mode===ti.TRIANGLES||b.mode===ti.TRIANGLE_STRIP||b.mode===ti.TRIANGLE_FAN||b.mode===void 0)u=n.isSkinnedMesh===!0?new Gd(g,M):new le(g,M),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),b.mode===ti.TRIANGLE_STRIP?u.geometry=Zc(u.geometry,Ch):b.mode===ti.TRIANGLE_FAN&&(u.geometry=Zc(u.geometry,Kr));else if(b.mode===ti.LINES)u=new qd(g,M);else if(b.mode===ti.LINE_STRIP)u=new xo(g,M);else if(b.mode===ti.LINE_LOOP)u=new Kd(g,M);else if(b.mode===ti.POINTS)u=new Qd(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(u.geometry.morphAttributes).length>0&&q0(u,n),u.name=e.createUniqueName(n.name||"mesh_"+t),Pi(u,n),b.extensions&&sa(a,u,b),e.assignFinalMaterial(u),d.push(u)}for(let p=0,m=d.length;p<m;p++)e.associations.set(d[p],{meshes:t,primitives:p});if(d.length===1)return n.extensions&&sa(a,d[0],n),d[0];const f=new Mt;n.extensions&&sa(a,f,n),e.associations.set(f,{meshes:t});for(let p=0,m=d.length;p<m;p++)f.add(d[p]);return f})}loadCamera(t){let e;const i=this.json.cameras[t],a=i[i.type];if(!a){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Fe(md.radToDeg(a.yfov),a.aspectRatio||1,a.znear||1,a.zfar||2e6):i.type==="orthographic"&&(e=new vs(-a.xmag,a.xmag,a.ymag,-a.ymag,a.znear,a.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Pi(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let a=0,n=e.joints.length;a<n;a++)i.push(this._loadNodeShallow(e.joints[a]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(a){const n=a.pop(),r=a,o=[],c=[];for(let h=0,l=r.length;h<l;h++){const d=r[h];if(d){o.push(d);const f=new It;n!==null&&f.fromArray(n.array,h*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[h])}return new go(o,c)})}loadAnimation(t){const e=this.json,i=this,a=e.animations[t],n=a.name?a.name:"animation_"+t,r=[],o=[],c=[],h=[],l=[];for(let d=0,f=a.channels.length;d<f;d++){const p=a.channels[d],m=a.samplers[p.sampler],g=p.target,b=g.node,u=a.parameters!==void 0?a.parameters[m.input]:m.input,M=a.parameters!==void 0?a.parameters[m.output]:m.output;g.node!==void 0&&(r.push(this.getDependency("node",b)),o.push(this.getDependency("accessor",u)),c.push(this.getDependency("accessor",M)),h.push(m),l.push(g))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(c),Promise.all(h),Promise.all(l)]).then(function(d){const f=d[0],p=d[1],m=d[2],g=d[3],b=d[4],u=[];for(let M=0,v=f.length;M<v;M++){const x=f[M],y=p[M],w=m[M],A=g[M],C=b[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const S=i._createAnimationTracks(x,y,w,A,C);if(S)for(let _=0;_<S.length;_++)u.push(S[_])}return new su(n,void 0,u)})}createNodeMesh(t){const e=this.json,i=this,a=e.nodes[t];return a.mesh===void 0?null:i.getDependency("mesh",a.mesh).then(function(n){const r=i._getNodeRef(i.meshCache,a.mesh,n);return a.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let c=0,h=a.weights.length;c<h;c++)o.morphTargetInfluences[c]=a.weights[c]}),r})}loadNode(t){const e=this.json,i=this,a=e.nodes[t],n=i._loadNodeShallow(t),r=[],o=a.children||[];for(let h=0,l=o.length;h<l;h++)r.push(i.getDependency("node",o[h]));const c=a.skin===void 0?Promise.resolve(null):i.getDependency("skin",a.skin);return Promise.all([n,Promise.all(r),c]).then(function(h){const l=h[0],d=h[1],f=h[2];f!==null&&l.traverse(function(p){p.isSkinnedMesh&&p.bind(f,J0)});for(let p=0,m=d.length;p<m;p++)l.add(d[p]);return l})}_loadNodeShallow(t){const e=this.json,i=this.extensions,a=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const n=e.nodes[t],r=n.name?a.createUniqueName(n.name):"",o=[],c=a._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(t)});return c&&o.push(c),n.camera!==void 0&&o.push(a.getDependency("camera",n.camera).then(function(h){return a._getNodeRef(a.cameraCache,n.camera,h)})),a._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(t)}).forEach(function(h){o.push(h)}),this.nodeCache[t]=Promise.all(o).then(function(h){let l;if(n.isBone===!0?l=new Gh:h.length>1?l=new Mt:h.length===1?l=h[0]:l=new re,l!==h[0])for(let d=0,f=h.length;d<f;d++)l.add(h[d]);if(n.name&&(l.userData.name=n.name,l.name=r),Pi(l,n),n.extensions&&sa(i,l,n),n.matrix!==void 0){const d=new It;d.fromArray(n.matrix),l.applyMatrix4(d)}else n.translation!==void 0&&l.position.fromArray(n.translation),n.rotation!==void 0&&l.quaternion.fromArray(n.rotation),n.scale!==void 0&&l.scale.fromArray(n.scale);return a.associations.has(l)||a.associations.set(l,{}),a.associations.get(l).nodes=t,l}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],a=this,n=new Mt;i.name&&(n.name=a.createUniqueName(i.name)),Pi(n,i),i.extensions&&sa(e,n,i);const r=i.nodes||[],o=[];for(let c=0,h=r.length;c<h;c++)o.push(a.getDependency("node",r[c]));return Promise.all(o).then(function(c){for(let l=0,d=c.length;l<d;l++)n.add(c[l]);const h=l=>{const d=new Map;for(const[f,p]of a.associations)(f instanceof vi||f instanceof ye)&&d.set(f,p);return l.traverse(f=>{const p=a.associations.get(f);p!=null&&d.set(f,p)}),d};return a.associations=h(n),n})}_createAnimationTracks(t,e,i,a,n){const r=[],o=t.name?t.name:t.uuid,c=[];Wi[n.path]===Wi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let h;switch(Wi[n.path]){case Wi.weights:h=Ga;break;case Wi.rotation:h=Va;break;case Wi.position:case Wi.scale:h=Wa;break;default:switch(i.itemSize){case 1:h=Ga;break;case 2:case 3:default:h=Wa;break}break}const l=a.interpolation!==void 0?W0[a.interpolation]:Mn,d=this._getArrayFromAccessor(i);for(let f=0,p=c.length;f<p;f++){const m=new h(c[f]+"."+Wi[n.path],e.array,d,l);a.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=ao(e.constructor),a=new Float32Array(e.length);for(let n=0,r=e.length;n<r;n++)a[n]=e[n]*i;e=a}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const a=this instanceof Va?V0:cl;return new a(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $0(s,t,e){const i=t.attributes,a=new ki;if(i.POSITION!==void 0){const o=e.json.accessors[i.POSITION],c=o.min,h=o.max;if(c!==void 0&&h!==void 0){if(a.set(new D(c[0],c[1],c[2]),new D(h[0],h[1],h[2])),o.normalized){const l=ao(Ia[o.componentType]);a.min.multiplyScalar(l),a.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const n=t.targets;if(n!==void 0){const o=new D,c=new D;for(let h=0,l=n.length;h<l;h++){const d=n[h];if(d.POSITION!==void 0){const f=e.json.accessors[d.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){const g=ao(Ia[f.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}a.expandByVector(o)}s.boundingBox=a;const r=new Mi;a.getCenter(r.center),r.radius=a.min.distanceTo(a.max)/2,s.boundingSphere=r}function ih(s,t,e){const i=t.attributes,a=[];function n(r,o){return e.getDependency("accessor",r).then(function(c){s.setAttribute(o,c)})}for(const r in i){const o=io[r]||r.toLowerCase();o in s.attributes||a.push(n(i[r],o))}if(t.indices!==void 0&&!s.index){const r=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});a.push(r)}return Wt.workingColorSpace!==Ht&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),Pi(s,t),$0(s,t,e),Promise.all(a).then(function(){return t.targets!==void 0?Y0(s,t.targets,e):s})}const hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Za{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tg=new vs(-1,1,1,-1,0,1);class eg extends ni{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const ig=new eg;class To{constructor(t){this._mesh=new le(ig,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ll extends Za{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=yn.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new To(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ah extends Za{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const a=t.getContext(),n=t.state;n.buffers.color.setMask(!1),n.buffers.depth.setMask(!1),n.buffers.color.setLocked(!0),n.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),n.buffers.stencil.setTest(!0),n.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),n.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),n.buffers.stencil.setClear(o),n.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),n.buffers.color.setLocked(!1),n.buffers.depth.setLocked(!1),n.buffers.color.setMask(!0),n.buffers.depth.setMask(!0),n.buffers.stencil.setLocked(!1),n.buffers.stencil.setFunc(a.EQUAL,1,4294967295),n.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),n.buffers.stencil.setLocked(!0)}}class ag extends Za{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class ng{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Ct);this._width=i.width,this._height=i.height,e=new ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ll(hl),this.copyPass.material.blending=Bi,this.clock=new xu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let a=0,n=this.passes.length;a<n;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ah!==void 0&&(r instanceof ah?i=!0:r instanceof ag&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let n=0;n<this.passes.length;n++)this.passes[n].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sg extends Za{constructor(t,e,i=null,a=null,n=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=n,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(t,e,i){const a=t.autoClear;t.autoClear=!1;let n,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(n=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(n),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}const rg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xa extends Za{constructor(t,e,i,a){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ii(n,r,{type:gi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new ii(n,r,{type:gi});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new ii(n,r,{type:gi});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),n=Math.round(n/2),r=Math.round(r/2)}const o=rg;this.highPassUniforms=yn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];n=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ct(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const l=hl;this.copyUniforms=yn.clone(l.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:dr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new dt,this.oldClearAlpha=1,this.basic=new Oe,this.fsQuad=new To(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(i,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(i,a),this.renderTargetsVertical[n].setSize(i,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Ct(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,e,i,a,n){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Xa.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Xa.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new _e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Xa.BlurDirectionX=new Ct(1,0);Xa.BlurDirectionY=new Ct(0,1);const og={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class cg extends Za{constructor(){super();const t=og;this.uniforms=yn.clone(t.uniforms),this.material=new Jd({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new To(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Wt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===so?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}(function(){var s="b9H79TebbbeJq9Geueu9Geub9Gbb9Gvuuuuueu9Gduueu9Gluuuueu9Gvuuuuub9Gouuuuuub9Gluuuub9GiuuueuiKLdilevlevlooroowwvwbDDbelve9Weiiviebeoweuec:G:Qdkr;RiOo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWVbe8F9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949c919M9MWV9c9V919U9KbdE9TW79O9V9Wt9FW9U9J9V9KW9wWVtW949wWV79P9V9UbiY9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWVbl8E9TW79O9V9Wt9FW9U9J9V9KW69U9KW949c919M9MWV9c9V919U9Kbv8A9TW79O9V9Wt9FW9U9J9V9KW69U9KW949wWV79P9V9UboE9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JWbra9TW79O9V9Wt9FW9U9J9V9KW69U9KW949tWG91W9U9JW9c9V919U9KbwL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9p9JtbDK9TW79O9V9Wt9FW9U9J9V9KWS9P2tWV9r919HtbqL9TW79O9V9Wt9FW9U9J9V9KWS9P2tWVT949WbkE9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OWbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94J9H9J9OW9ttV9P9Wbsa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbzK9TW79O9V9Wt9F79W9Ht9P9H29t9VVt9sW9T9H9WbHl79IV9RbODwebcekdQXq;A9pLdbk;QqeKu8Jjjjjbcjo9Rgv8Kjjjjbcbhodnalcefae0mbabcbRbN:kjjbc:GeV86bbavcjdfcbcjdzNjjjb8AdnaiTmbavcjdfadalz:tjjjb8Akabaefhrabcefhwavalfcbcbcjdal9RalcFe0EzNjjjb8Aavavcjdfalz:tjjjbhDcj;abal9Uc;WFbGgecjdaecjd6Ehqcbhkindndnaiak9nmbaDcjlfcbcjdzNjjjb8Aaqaiak9Rakaqfai6Egxcsfgecl4cifcd4hmadakal2fhPdndndnaec9WGgsTmbcbhzaPhHawhOxekdnaxmbalheinaraw9Ram6miawcbamzNjjjbamfhwaecufgembxvkkcbhAaPhOinaDaAfRbbhCaDcjlfheaOhoaxhXinaeaoRbbgQaC9RgCcetaCcKtcK91cr4786bbaoalfhoaecefheaQhCaXcufgXmbkaraw9Ram6mdaOcefhOawcbamzNjjjbamfhwaAcefgAal9hmbxlkkindnaxTmbaDazfRbbhCaDcjlfheaHhoaxhXinaeaoRbbgQaC9RgCcetaCcKtcK91cr4786bbaoalfhoaecefheaQhCaXcufgXmbkkaraO9Ram6mearaOcbamzNjjjbgLamfgw9RcK6mecbhKaDcjlfhOinaDcjlfaKfhYcwhAczhQceheindndnaegXce9hmbcuhoaYRbbmecbhodninaogecsSmeaecefhoaOaefcefRbbTmbkkcucbaecs6EhoxekaXcethocuaXtc;:bGcFb7hCcbheinaoaCaOaefRbb9nfhoaecefgecz9hmbkkaoaQaoaQ6geEhQaXaAaeEhAaXcetheaXcl6mbkdndndndnaAcufPdiebkaLaKco4fgeaeRbbcdciaAclSEaKci4coGtV86bbaAcw9hmeawaY8Pbb83bbawcwfaYcwf8Pbb83bbawczfhwxdkaLaKco4fgeaeRbbceaKci4coGtV86bbkdncwaA9Tg8Ambinawcb86bbawcefhwxbkkcuaAtcu7hYcbhEaOh3ina3hea8AhCcbhoinaeRbbgQaYcFeGgXaQaX6EaoaAtVhoaecefheaCcufgCmbkawao86bba3a8Afh3awcefhwaEa8AfgEcz6mbkcbheindnaOaefRbbgoaX6mbawao86bbawcefhwkaecefgecz9hmbkkdnaKczfgKas9pmbaOczfhOaraw9RcL0mekkaKas6meawTmeaHcefhHawhOazcefgzalSmixbkkcbhoxikcbhoaraw9Ralcaalca0E6mddnalc8F0mbawcbcaal9RgezNjjjbaefhwkawaDcjdfalz:tjjjbalfab9RhoxdkaDaPaxcufal2falz:tjjjb8Aaxakfhkawmbkcbhokavcjof8Kjjjjbaok9heeuaecaaeca0Eabcj;abae9Uc;WFbGgdcjdadcjd6Egdfcufad9Uae2adcl4cifcd4adV2fcefkmbcbabBdN:kjjbk:zse5u8Jjjjjbc;ae9Rgl8Kjjjjbcbhvdnaici9UgocHfae0mbabcbyd:e:kjjbgrc;GeV86bbalc;abfcFecjezNjjjb8AalcUfgw9cu83ibalc8WfgD9cu83ibalcyfgq9cu83ibalcafgk9cu83ibalcKfgx9cu83ibalczfgm9cu83ibal9cu83iwal9cu83ibabaefc9WfhPabcefgsaofhednaiTmbcmcsarcb9kgzEhHcbhOcbhAcbhCcbhXcbhQindnaeaP9nmbcbhvxikaQcufhvadaCcdtfgLydbhKaLcwfydbhYaLclfydbh8AcbhEdndndninalc;abfavcsGcitfgoydlh3dndndnaoydbgoaK9hmba3a8ASmekdnaoa8A9hmba3aY9hmbaEcefhExekaoaY9hmea3aK9hmeaEcdfhEkaEc870mdaXcufhvaLaEciGcx2goc:y1jjbfydbcdtfydbh3aLaocN1jjbfydbcdtfydbh8AaLaoc:q1jjbfydbcdtfydbhKcbhodnindnalavcsGcdtfydba39hmbaohYxdkcuhYavcufhvaocefgocz9hmbkkaOa3aOSgvaYce9iaYaH9oVgoGfhOdndndncbcsavEaYaoEgvcs9hmbarce9imba3a3aAa3cefaASgvEgAcefSmecmcsavEhvkasavaEcdtc;WeGV86bbavcs9hmea3aA9Rgvcetavc8F917hvinaeavcFb0crtavcFbGV86bbaecefheavcje6hoavcr4hvaoTmbka3hAxvkcPhvasaEcdtcPV86bba3hAkavTmiavaH9omicdhocehEaQhYxlkavcufhvaEclfgEc;ab9hmbkkdnaLceaYaOSceta8AaOSEcx2gvc:q1jjbfydbcdtfydbgKTaLavcN1jjbfydbcdtfydbg8AceSGaLavc:y1jjbfydbcdtfydbg3cdSGaOcb9hGazGg5ce9hmbaw9cu83ibaD9cu83ibaq9cu83ibak9cu83ibax9cu83ibam9cu83ibal9cu83iwal9cu83ibcbhOkcbhEaXcufgvhodnindnalaocsGcdtfydba8A9hmbaEhYxdkcuhYaocufhoaEcefgEcz9hmbkkcbhodnindnalavcsGcdtfydba39hmbaohExdkcuhEavcufhvaocefgocz9hmbkkaOaKaOSg8EfhLdndnaYcm0mbaYcefhYxekcbcsa8AaLSgvEhYaLavfhLkdndnaEcm0mbaEcefhExekcbcsa3aLSgvEhEaLavfhLkc9:cua8EEh8FcbhvaEaYcltVgacFeGhodndndninavcj1jjbfRbbaoSmeavcefgvcz9hmbxdkka5aKaO9havcm0VVmbasavc;WeV86bbxekasa8F86bbaeaa86bbaecefhekdna8EmbaKaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombkaKhAkdnaYcs9hmba8AaA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka8AhAkdnaEcs9hmba3aA9Rgvcetavc8F917hvinaeavcFb0gocrtavcFbGV86bbavcr4hvaecefheaombka3hAkalaXcdtfaKBdbaXcefcsGhvdndnaYPzbeeeeeeeeeeeeeebekalavcdtfa8ABdbaXcdfcsGhvkdndnaEPzbeeeeeeeeeeeeeebekalavcdtfa3BdbavcefcsGhvkcihoalc;abfaQcitfgEaKBdlaEa8ABdbaQcefcsGhYcdhEavhXaLhOxekcdhoalaXcdtfa3BdbcehEaXcefcsGhXaQhYkalc;abfaYcitfgva8ABdlava3Bdbalc;abfaQaEfcsGcitfgva3BdlavaKBdbascefhsaQaofcsGhQaCcifgCai6mbkkcbhvaeaP0mbcbhvinaeavfavcj1jjbfRbb86bbavcefgvcz9hmbkaeab9Ravfhvkalc;aef8KjjjjbavkZeeucbhddninadcefgdc8F0meceadtae6mbkkadcrfcFeGcr9Uci2cdfabci9U2cHfkmbcbabBd:e:kjjbk:ydewu8Jjjjjbcz9Rhlcbhvdnaicvfae0mbcbhvabcbRb:e:kjjbc;qeV86bbal9cb83iwabcefhoabaefc98fhrdnaiTmbcbhwcbhDindnaoar6mbcbskadaDcdtfydbgqalcwfawaqav9Rgvavc8F91gv7av9Rc507gwcdtfgkydb9Rgvc8E91c9:Gavcdt7awVhvinaoavcFb0gecrtavcFbGV86bbavcr4hvaocefhoaembkakaqBdbaqhvaDcefgDai9hmbkkcbhvaoar0mbaocbBbbaoab9RclfhvkavkBeeucbhddninadcefgdc8F0meceadtae6mbkkadcwfcFeGcr9Uab2cvfk:bvli99dui99ludnaeTmbcuadcetcuftcu7:Yhvdndncuaicuftcu7:YgoJbbbZMgr:lJbbb9p9DTmbar:Ohwxekcjjjj94hwkcbhicbhDinalclfIdbgrJbbbbJbbjZalIdbgq:lar:lMalcwfIdbgk:lMgr:varJbbbb9BEgrNhxaqarNhrdndnakJbbbb9GTmbaxhqxekJbbjZar:l:tgqaq:maxJbbbb9GEhqJbbjZax:l:tgxax:marJbbbb9GEhrkdndnalcxfIdbgxJbbj:;axJbbj:;9GEgkJbbjZakJbbjZ9FEavNJbbbZJbbb:;axJbbbb9GEMgx:lJbbb9p9DTmbax:Ohmxekcjjjj94hmkdndnaqJbbj:;aqJbbj:;9GEgxJbbjZaxJbbjZ9FEaoNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:OhPxekcjjjj94hPkdndnarJbbj:;arJbbj:;9GEgqJbbjZaqJbbjZ9FEaoNJbbbZJbbb:;arJbbbb9GEMgr:lJbbb9p9DTmbar:Ohsxekcjjjj94hskdndnadcl9hmbabaifgzas86bbazcifam86bbazcdfaw86bbazcefaP86bbxekabaDfgzas87ebazcofam87ebazclfaw87ebazcdfaP87ebkalczfhlaiclfhiaDcwfhDaecufgembkkk;hlld99eud99eudnaeTmbdndncuaicuftcu7:YgvJbbbZMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikaic;8FiGhrinabcofcicdalclfIdb:lalIdb:l9EgialcwfIdb:lalaicdtfIdb:l9EEgialcxfIdb:lalaicdtfIdb:l9EEgiarV87ebdndnJbbj:;JbbjZalaicdtfIdbJbbbb9DEgoalaicd7cdtfIdbJ;Zl:1ZNNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabcdfaq87ebdndnalaicefciGcdtfIdbJ;Zl:1ZNaoNgwJbbj:;awJbbj:;9GEgDJbbjZaDJbbjZ9FEavNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohqxekcjjjj94hqkabaq87ebdndnaoalaicufciGcdtfIdbJ;Zl:1ZNNgoJbbj:;aoJbbj:;9GEgwJbbjZawJbbjZ9FEavNJbbbZJbbb:;aoJbbbb9GEMgo:lJbbb9p9DTmbao:Ohixekcjjjj94hikabclfai87ebabcwfhbalczfhlaecufgembkkk;3viDue99eu8Jjjjjbcjd9Rgo8Kjjjjbadcd4hrdndndndnavcd9hmbadcl6meaohwarhDinawc:CuBdbawclfhwaDcufgDmbkaeTmiadcl6mdarcdthqalhkcbhxinaohwakhDarhminawawydbgPcbaDIdbgs:8cL4cFeGc:cufasJbbbb9BEgzaPaz9kEBdbaDclfhDawclfhwamcufgmmbkakaqfhkaxcefgxaeSmixbkkaeTmdxekaeTmekarcdthkavce9hhqadcl6hdcbhxindndndnaqmbadmdc:CuhDalhwarhminaDcbawIdbgs:8cL4cFeGc:cufasJbbbb9BEgPaDaP9kEhDawclfhwamcufgmmbxdkkc:CuhDdndnavPleddbdkadmdaohwalhmarhPinawcbamIdbgs:8cL4cFeGgzc;:bazc;:b9kEc:cufasJbbbb9BEBdbamclfhmawclfhwaPcufgPmbxdkkadmecbhwarhminaoawfcbalawfIdbgs:8cL4cFeGgPc8AaPc8A9kEc:cufasJbbbb9BEBdbawclfhwamcufgmmbkkadmbcbhwarhPinaDhmdnavceSmbaoawfydbhmkdndnalawfIdbgscjjj;8iamai9RcefgmcLt9R::NJbbbZJbbb:;asJbbbb9GEMgs:lJbbb9p9DTmbas:Ohzxekcjjjj94hzkabawfazcFFFrGamcKtVBdbawclfhwaPcufgPmbkkabakfhbalakfhlaxcefgxae9hmbkkaocjdf8Kjjjjbk;HqdCui998Jjjjjbc:qd9Rgv8Kjjjjbavc:Sefcbc;KbzNjjjb8AcbhodnadTmbcbhoaiTmbdnabae9hmbavcuadcdtgradcFFFFi0Ecbyd:m:kjjbHjjjjbbgeBd:SeavceBd:mdaeabarz:tjjjb8Akavc:GefcwfcbBdbav9cb83i:Geavc:Gefaeadaiavc:Sefz:njjjbavyd:Gehwadci9UgDcbyd:m:kjjbHjjjjbbhravc:Sefavyd:mdgqcdtfarBdbavaqcefgkBd:mdarcbaDzNjjjbhxavc:SefakcdtfcuaicdtaicFFFFi0Ecbyd:m:kjjbHjjjjbbgmBdbavaqcdfgPBd:mdawhramhkinakalIdbalarydbgscwascw6Ecdtfc;ebfIdbMUdbarclfhrakclfhkaicufgimbkavc:SefaPcdtfcuaDcdtadcFFFF970Ecbyd:m:kjjbHjjjjbbgPBdbdnadci6mbaehraPhkaDhiinakamarydbcdtfIdbamarclfydbcdtfIdbMamarcwfydbcdtfIdbMUdbarcxfhrakclfhkaicufgimbkkaqcifhoavc;qbfhzavhravyd:KehHavyd:OehOcbhscbhkcbhAcehCinarhXcihQaeakci2gLcdtfgrydbhdarclfydbhqabaAcx2fgicwfarcwfydbgKBdbaiclfaqBdbaiadBdbaxakfce86bbazaKBdwazaqBdlazadBdbaPakcdtfcbBdbdnasTmbcihQaXhiinazaQcdtfaiydbgrBdbaQaraK9harad9haraq9hGGfhQaiclfhiascufgsmbkkaAcefhAcbhsinaOaHaeasaLfcdtfydbcdtgifydbcdtfgKhrawaifgqydbgdhidnadTmbdninarydbakSmearclfhraicufgiTmdxbkkaraKadcdtfc98fydbBdbaqaqydbcufBdbkascefgsci9hmbkdndnaQTmbcuhkJbbbbhYcbhqavyd:KehKavyd:OehLindndnawazaqcdtfydbcdtgsfydbgrmbaqcefhqxekaqcs0hiamasfgdIdbh8AadalcbaqcefgqaiEcdtfIdbalarcwarcw6Ecdtfc;ebfIdbMgEUdbaEa8A:thEarcdthiaLaKasfydbcdtfhrinaParydbgscdtfgdaEadIdbMg8AUdba8AaYaYa8A9DgdEhYasakadEhkarclfhraic98fgimbkkaqaQ9hmbkakcu9hmekaCaD9pmdindnaxaCfRbbmbaChkxdkaDaCcefgC9hmbxikkaQczaQcz6EhsazhraXhzakcu9hmbkkaocdtavc:Seffc98fhrdninaoTmearydbcbyd1:kjjbH:bjjjbbarc98fhraocufhoxbkkavc:qdf8Kjjjjbk;IlevucuaicdtgvaicFFFFi0Egocbyd:m:kjjbHjjjjbbhralalyd9GgwcdtfarBdbalawcefBd9GabarBdbaocbyd:m:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdlcuadcdtadcFFFFi0Ecbyd:m:kjjbHjjjjbbhralalyd9GgocdtfarBdbalaocefBd9GabarBdwabydbcbavzNjjjb8Aadci9UhDdnadTmbabydbhoaehladhrinaoalydbcdtfgvavydbcefBdbalclfhlarcufgrmbkkdnaiTmbabydbhlabydlhrcbhvaihoinaravBdbarclfhralydbavfhvalclfhlaocufgombkkdnadci6mbabydlhrabydwhvcbhlinaecwfydbhoaeclfydbhdaraeydbcdtfgwawydbgwcefBdbavawcdtfalBdbaradcdtfgdadydbgdcefBdbavadcdtfalBdbaraocdtfgoaoydbgocefBdbavaocdtfalBdbaecxfheaDalcefgl9hmbkkdnaiTmbabydlheabydbhlinaeaeydbalydb9RBdbalclfhlaeclfheaicufgimbkkkQbabaeadaic:01jjbz:mjjjbkQbabaeadaic:C:jjjbz:mjjjbk9DeeuabcFeaicdtzNjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Wkivuo99lu8Jjjjjbc;W;Gb9Rgl8Kjjjjbcbhvalcj;Gbfcbc;KbzNjjjb8AalcuadcdtadcFFFFi0Egocbyd:m:kjjbHjjjjbbgrBdj9GalceBd;G9GalcFFF;7rBdwal9cFFF;7;3FF:;Fb83dbalcFFF97Bd;S9Gal9cFFF;7FFF:;u83d;K9Gaicd4hwdndnadmbJFFuFhDJFFuuhqJFFuuhkJFFuFhxJFFuuhmJFFuFhPxekawcdthsaehzincbhiinalaifgHazaifIdbgDaHIdbgxaxaD9EEUdbalc;K;GbfaifgHaDaHIdbgxaxaD9DEUdbaiclfgicx9hmbkazasfhzavcefgvad9hmbkalIdwhqalId;S9GhDalIdlhkalId;O9GhxalIdbhmalId;K9GhPkdndnadTmbJbbbbJbbjZJbbbbaPam:tgPaPJbbbb9DEgPaxak:tgxaxaP9DEgxaDaq:tgDaDax9DEgD:vaDJbbbb9BEhDawcdthsarhHadhzindndnaDaeIdbam:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcv2c;j:KM;jbGhvdndnaDaeclfIdbak:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcq2cM;j:KMeGavVhvdndnaDaecwfIdbaq:tNJb;au9eNJbbbZMgx:lJbbb9p9DTmbax:Ohixekcjjjj94hikaHavaicztaicwtcj;GiGVaicsGVc:p;G:dKGcH2c;d;H:WKGcC2c:KM;j:KdGVBdbaeasfheaHclfhHazcufgzmbkalcbcj;GbzNjjjbhiarhHadheinaiaHydbgzcFrGcx2fgvavydbcefBdbaiazcq4cFrGcx2fgvavydlcefBdlaiazcC4cFrGcx2fgzazydwcefBdwaHclfhHaecufgembxdkkalcbcj;GbzNjjjb8AkcbhHcbhzcbhecbhvinalaHfgiydbhsaiazBdbaicwfgwydbhOawavBdbaiclfgiydbhwaiaeBdbasazfhzaOavfhvawaefheaHcxfgHcj;Gb9hmbkcbhHalaocbyd:m:kjjbHjjjjbbgiBd:e9GdnadTmbabhzinazaHBdbazclfhzadaHcefgH9hmbkabhHadhzinalaraHydbgecdtfydbcFrGcx2fgvavydbgvcefBdbaiavcdtfaeBdbaHclfhHazcufgzmbkaihHadhzinalaraHydbgecdtfydbcq4cFrGcx2fgvavydlgvcefBdlabavcdtfaeBdbaHclfhHazcufgzmbkabhHadhzinalaraHydbgecdtfydbcC4cFrGcx2fgvavydwgvcefBdwaiavcdtfaeBdbaHclfhHazcufgzmbkcbhHinabaiydbcdtfaHBdbaiclfhiadaHcefgH9hmbkkclhidninaic98Smealcj;Gbfaifydbcbyd1:kjjbH:bjjjbbaic98fhixbkkalc;W;Gbf8Kjjjjbk9teiucbcbyd:q:kjjbgeabcifc98GfgbBd:q:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:kjjbgeabcrfc94GfgbBd:q:kjjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd:q:kjjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd:q:kjjbfgdBd:q:kjjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akkk:Iddbcjwk:edb4:h9w9N94:P:gW:j9O:ye9Pbbbbbbebbbdbbbebbbdbbbbbbbdbbbbbbbebbbbbbb:l29hZ;69:9kZ;N;76Z;rg97Z;z;o9xZ8J;B85Z;:;u9yZ;b;k9HZ:2;Z9DZ9e:l9mZ59A8KZ:r;T3Z:A:zYZ79OHZ;j4::8::Y:D9V8:bbbb9s:49:Z8R:hBZ9M9M;M8:L;z;o8:;8:PG89q;x:J878R:hQ8::M:B;e87bbbbbbjZbbjZbbjZ:E;V;N8::Y:DsZ9i;H;68:xd;R8:;h0838:;W:NoZbbbb:WV9O8:uf888:9i;H;68:9c9G;L89;n;m9m89;D8Ko8:bbbbf:8tZ9m836ZS:2AZL;zPZZ818EZ9e:lxZ;U98F8:819E;68:bc:eqkzebbbebbbdbbba:vbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var e,i=WebAssembly.instantiate(a(s),{}).then(function(p){e=p.instance,e.exports.__wasm_call_ctors(),e.exports.meshopt_encodeVertexVersion(0),e.exports.meshopt_encodeIndexVersion(1)});function a(p){for(var m=new Uint8Array(p.length),g=0;g<p.length;++g){var b=p.charCodeAt(g);m[g]=b>96?b-97:b>64?b-39:b+4}for(var u=0,g=0;g<p.length;++g)m[u++]=m[g]<60?t[m[g]]:(m[g]-60)*64+m[++g];return m.buffer.slice(0,u)}function n(p){if(!p)throw new Error("Assertion failed")}function r(p){return new Uint8Array(p.buffer,p.byteOffset,p.byteLength)}function o(p,m,g,b){var u=e.exports.sbrk,M=u(m.length*4),v=u(g*4),x=new Uint8Array(e.exports.memory.buffer),y=r(m);x.set(y,M),b&&b(M,M,m.length,g);var w=p(v,M,m.length,g);x=new Uint8Array(e.exports.memory.buffer);var A=new Uint32Array(g);new Uint8Array(A.buffer).set(x.subarray(v,v+g*4)),y.set(x.subarray(M,M+m.length*4)),u(M-u(0));for(var C=0;C<m.length;++C)m[C]=A[m[C]];return[A,w]}function c(p,m,g,b){var u=e.exports.sbrk,M=u(g*4),v=u(g*b),x=new Uint8Array(e.exports.memory.buffer);x.set(r(m),v),p(M,v,g,b),x=new Uint8Array(e.exports.memory.buffer);var y=new Uint32Array(g);return new Uint8Array(y.buffer).set(x.subarray(M,M+g*4)),u(M-u(0)),y}function h(p,m,g,b,u){var M=e.exports.sbrk,v=M(m),x=M(b*u),y=new Uint8Array(e.exports.memory.buffer);y.set(r(g),x);var w=p(v,m,x,b,u),A=new Uint8Array(w);return A.set(y.subarray(v,v+w)),M(v-M(0)),A}function l(p){for(var m=0,g=0;g<p.length;++g){var b=p[g];m=m<b?b:m}return m}function d(p,m){if(n(m==2||m==4),m==4)return new Uint32Array(p.buffer,p.byteOffset,p.byteLength/4);var g=new Uint16Array(p.buffer,p.byteOffset,p.byteLength/2);return new Uint32Array(g)}function f(p,m,g,b,u,M,v){var x=e.exports.sbrk,y=x(g*b),w=x(g*M),A=new Uint8Array(e.exports.memory.buffer);A.set(r(m),w),p(y,g,b,u,w,v);var C=new Uint8Array(g*b);return C.set(A.subarray(y,y+g*b)),x(y-x(0)),C}return{ready:i,supported:!0,reorderMesh:function(p,m,g){var b=m?g?e.exports.meshopt_optimizeVertexCacheStrip:e.exports.meshopt_optimizeVertexCache:void 0;return o(e.exports.meshopt_optimizeVertexFetchRemap,p,l(p)+1,b)},reorderPoints:function(p,m){return n(p instanceof Float32Array),n(p.length%m==0),n(m>=3),c(e.exports.meshopt_spatialSortRemap,p,p.length/m,m*4)},encodeVertexBuffer:function(p,m,g){n(g>0&&g<=256),n(g%4==0);var b=e.exports.meshopt_encodeVertexBufferBound(m,g);return h(e.exports.meshopt_encodeVertexBuffer,b,p,m,g)},encodeIndexBuffer:function(p,m,g){n(g==2||g==4),n(m%3==0);var b=d(p,g),u=e.exports.meshopt_encodeIndexBufferBound(m,l(b)+1);return h(e.exports.meshopt_encodeIndexBuffer,u,b,m,4)},encodeIndexSequence:function(p,m,g){n(g==2||g==4);var b=d(p,g),u=e.exports.meshopt_encodeIndexSequenceBound(m,l(b)+1);return h(e.exports.meshopt_encodeIndexSequence,u,b,m,4)},encodeGltfBuffer:function(p,m,g,b){var u={ATTRIBUTES:this.encodeVertexBuffer,TRIANGLES:this.encodeIndexBuffer,INDICES:this.encodeIndexSequence};return n(u[b]),u[b](p,m,g)},encodeFilterOct:function(p,m,g,b){return n(g==4||g==8),n(b>=1&&b<=16),f(e.exports.meshopt_encodeFilterOct,p,m,g,b,16)},encodeFilterQuat:function(p,m,g,b){return n(g==8),n(b>=4&&b<=16),f(e.exports.meshopt_encodeFilterQuat,p,m,g,b,16)},encodeFilterExp:function(p,m,g,b,u){n(g>0&&g%4==0),n(b>=1&&b<=24);var M={Separate:0,SharedVector:1,SharedComponent:2,Clamped:3};return f(e.exports.meshopt_encodeFilterExp,p,m,g,b,g,u?M[u]:1)}}})();var hg=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(e)?o(t):o(s),n,r=WebAssembly.instantiate(a,{}).then(function(u){n=u.instance,n.exports.__wasm_call_ctors()});function o(u){for(var M=new Uint8Array(u.length),v=0;v<u.length;++v){var x=u.charCodeAt(v);M[v]=x>96?x-97:x>64?x-39:x+4}for(var y=0,v=0;v<u.length;++v)M[y++]=M[v]<60?i[M[v]]:(M[v]-60)*64+M[++v];return M.buffer.slice(0,y)}function c(u,M,v,x,y,w,A){var C=u.exports.sbrk,S=x+3&-4,_=C(S*y),R=C(w.length),k=new Uint8Array(u.exports.memory.buffer);k.set(w,R);var U=M(_,x,y,R,w.length);if(U==0&&A&&A(_,S,y),v.set(k.subarray(_,_+x*y)),C(_-C(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},l={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(u){var M={object:new Worker(u),pending:0,requests:{}};return M.object.onmessage=function(v){var x=v.data;M.pending-=x.count,M.requests[x.id][x.action](x.value),delete M.requests[x.id]},M}function m(u){for(var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+b.name+";"+c.toString()+b.toString(),v=new Blob([M],{type:"text/javascript"}),x=URL.createObjectURL(v),y=d.length;y<u;++y)d[y]=p(x);for(var y=u;y<d.length;++y)d[y].object.postMessage({});d.length=u,URL.revokeObjectURL(x)}function g(u,M,v,x,y){for(var w=d[0],A=1;A<d.length;++A)d[A].pending<w.pending&&(w=d[A]);return new Promise(function(C,S){var _=new Uint8Array(v),R=++f;w.pending+=u,w.requests[R]={resolve:C,reject:S},w.object.postMessage({id:R,count:u,size:M,source:_,mode:x,filter:y},[_.buffer])})}function b(u){var M=u.data;if(!M.id)return self.close();self.ready.then(function(v){try{var x=new Uint8Array(M.count*M.size);c(v,v.exports[M.mode],x,M.count,M.size,M.source,v.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:x},[x.buffer])}catch(y){self.postMessage({id:M.id,count:M.count,action:"reject",value:y})}})}return{ready:r,supported:!0,useWorkers:function(u){m(u)},decodeVertexBuffer:function(u,M,v,x,y){c(n,n.exports.meshopt_decodeVertexBuffer,u,M,v,x,n.exports[h[y]])},decodeIndexBuffer:function(u,M,v,x){c(n,n.exports.meshopt_decodeIndexBuffer,u,M,v,x)},decodeIndexSequence:function(u,M,v,x){c(n,n.exports.meshopt_decodeIndexSequence,u,M,v,x)},decodeGltfBuffer:function(u,M,v,x,y,w){c(n,n.exports[l[y]],u,M,v,x,n.exports[h[w]])},decodeGltfBufferAsync:function(u,M,v,x,y){return d.length>0?g(u,M,v,l[x],h[y]):r.then(function(){var w=new Uint8Array(u*M);return c(n,n.exports[l[x]],w,u,M,v,n.exports[h[y]]),w})}}})();(function(){var s="b9H79Tebbbe9Hk9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gvuuuuue999Gquuuuuuu99uueu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9GiuuueuizsdilvoirwDbqqbeqlve9Weiiviebeoweuecj:Pdkr:Tewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bl8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bvQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7boX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2Wbra9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbwl79IV9RbDDwebcekdmxq;UMesdbk:kfvKue99euY99Qu8Jjjjjbc;W;qb9Rgs8Kjjjjbcbhzascxfcbc;Kbz:ljjjb8AdnabaeSmbabaeadcdtz:kjjjb8AkdnamcdGTmbalcrfci4gHcbyd;S1jjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhAcbhlcbhednadTmbcbhlabheadhHinaAaeydbgOci4fgCaCRbbgCceaOcrGgOtV86bbaCcu7aO4ceGalfhlaeclfheaHcufgHmbkcualcdtalcFFFFi0Ehekaecbyd;S1jjbHjjjjbbhzascxfasyd2gecdtfazBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;S1jjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhQdnadTmbaecufhCcbhLinabaXcdtfgKydbgAc:v;t;h;Ev2hOcbhedndninaQaOaCGgOcdtfgYydbgHcuSmeazaHcdtfydbaASmdaecefgeaOfhOaeaC9nmbxdkkazaLcdtfaABdbaYaLBdbaLhHaLcefhLkaKaHBdbaXcefgXad9hmbkkaQcbyd;O1jjbH:bjjjbbasasyd2cufBd2kcualcefgecdtaecFFFFi0Ecbyd;S1jjbHjjjjbbh8Aascxfasyd2gecdtfa8ABdbasa8ABdlasaecefBd2cuadcitadcFFFFe0Ecbyd;S1jjbHjjjjbbhEascxfasyd2gecdtfaEBdbasaEBdwasaecefBd2asclfabadalcbz:cjjjbcualcdtg3alcFFFFi0Eg5cbyd;S1jjbHjjjjbbhQascxfasyd2gecdtfaQBdbasaecefBd2a5cbyd;S1jjbHjjjjbbh8Eascxfasyd2gecdtfa8EBdbasaecefBd2alcd4alfhOcehHinaHgecethHaeaO6mbkcbhLcuaecdtgOaecFFFFi0Ecbyd;S1jjbHjjjjbbhHascxfasyd2gCcdtfaHBdbasaCcefBd2aHcFeaOz:ljjjbhXdnalTmbavcd4hCaecufhHinaLhednazTmbazaLcdtfydbhekaiaeaC2cdtfgeydlgOcH4aO7c:F:b:DD2aeydbgOcH4aO7c;D;O:B8J27aeydwgecH4ae7c:3F;N8N27aHGheaLcdth8FdndndndndnazTmbaza8FfhKcbhOinaXaecdtfgYydbgAcuSmlaiazaAcdtfydbaC2cdtfaiaKydbaC2cdtfcxz:ojjjbTmiaOcefgOaefaHGheaOaH9nmbxdkkaiaLaC2cdtfhKcbhOinaXaecdtfgYydbgAcuSmiaiaAaC2cdtfaKcxz:ojjjbTmdaOcefgOaefaHGheaOaH9nmbkkcbhYkaYydbgecu9hmekaYaLBdbaLhekaQa8FfaeBdbaLcefgLal9hmbkcbhea8EhHinaHaeBdbaHclfhHalaecefge9hmbkcbheaQhHa8EhOindnaeaHydbgCSmbaOa8EaCcdtfgCydbBdbaCaeBdbkaHclfhHaOclfhOalaecefge9hmbkkcbhaaXcbyd;O1jjbH:bjjjbbasasyd2cufBd2alcbyd;S1jjbHjjjjbbhXascxfasyd2gecdtfaXBdbasaecefBd2a5cbyd;S1jjbHjjjjbbheascxfasyd2gHcdtfaeBdbasaHcefBd2a5cbyd;S1jjbHjjjjbbhHascxfasyd2gOcdtfaHBdbasaOcefBd2aecFea3z:ljjjbhhaHcFea3z:ljjjbhgdnalTmbaEcwfh8Jindna8AaagOcefgacdtfydbgCa8AaOcdtgefydbgHSmbaCaH9Rh8FaEaHcitfh3agaefh8KahaefhLcbhAindndna3aAcitfydbgYaO9hmbaLaOBdba8KaOBdbxekdna8AaYcdtg8LfgeclfydbgHaeydbgeSmbaEaecitgCfydbaOSmeaHae9Rh8Maecu7aHfhKa8JaCfhHcbheinaKaeSmeaecefheaHydbhCaHcwfhHaCaO9hmbkaea8M6mekaga8LfgeaOaYaeydbcuSEBdbaLaYaOaLydbcuSEBdbkaAcefgAa8F9hmbkkaaal9hmbkaQhHa8EhOaghCahhAcbheindndnaeaHydbgY9hmbdnaeaOydbgY9hmbaAydbhYdnaCydbgKcu9hmbaYcu9hmbaXaefcb86bbxikaXaefhLdnaeaKSmbaeaYSmbaLce86bbxikaLcl86bbxdkdnaea8EaYcdtgKfydb9hmbdnaCydbgLcuSmbaeaLSmbaAydbg8FcuSmbaea8FSmbagaKfydbg3cuSmba3aYSmbahaKfydbgKcuSmbaKaYSmbdnaQaLcdtfydbgYaQaKcdtfydb9hmbaYaQa8FcdtfydbgKSmbaKaQa3cdtfydb9hmbaXaefcd86bbxlkaXaefcl86bbxikaXaefcl86bbxdkaXaefcl86bbxekaXaefaXaYfRbb86bbkaHclfhHaOclfhOaCclfhCaAclfhAalaecefge9hmbkdnaqTmbdndnazTmbazheaQhHalhOindnaqaeydbfRbbTmbaXaHydbfcl86bbkaeclfheaHclfhHaOcufgOmbxdkkaQhealhHindnaqRbbTmbaXaeydbfcl86bbkaqcefhqaeclfheaHcufgHmbkkaQhealhOaXhHindnaXaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaOcufgOmbkkamceGTmbaXhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcualcx2alc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbhaascxfasyd2gecdtfaaBdbasaecefBd2aaaialavazz:djjjbh8NdndnaDmbcbhycbh8Jxekcbh8JawhecbhHindnaeIdbJbbbb9ETmbasc;Wbfa8JcdtfaHBdba8Jcefh8JkaeclfheaDaHcefgH9hmbkcua8Jal2gecdtaecFFFFi0Ecbyd;S1jjbHjjjjbbhyascxfasyd2gecdtfayBdbasaecefBd2alTmba8JTmbarcd4hLdnazTmba8JcdthicbhYayhKinaoazaYcdtfydbaL2cdtfhAasc;WbfheaKhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKaifhKaYcefgYal9hmbxdkka8JcdthicbhYayhKinaoaYaL2cdtfhAasc;WbfheaKhHa8JhOinaHaAaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaHclfhHaOcufgOmbkaKaifhKaYcefgYal9hmbkkcualc8S2gHalc;D;O;f8U0EgCcbyd;S1jjbHjjjjbbheascxfasyd2gOcdtfaeBdbasaOcefBd2aecbaHz:ljjjbhqdndndndna8JTmbaCcbyd;S1jjbHjjjjbbhvascxfasyd2gecdtfavBdbcehOasaecefBd2avcbaHz:ljjjb8Acua8Jal2gecltgHaecFFFFb0Ecbyd;S1jjbHjjjjbbhrascxfasyd2gecdtfarBdbasaecefBd2arcbaHz:ljjjb8AadmexikcbhvadTmecbhrkcbhAabhHindnaaaHclfydbgYcx2fgeIdbaaaHydbgKcx2fgOIdbg8P:tgIaaaHcwfydbgLcx2fgCIdlaOIdlg8R:tg8SNaCIdba8P:tgRaeIdla8R:tg8UN:tg8Va8VNa8UaCIdwaOIdwg8W:tg8XNa8SaeIdwa8W:tg8UN:tg8Sa8SNa8UaRNa8XaIN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaQaKcdtfydbc8S2fgea8SaR:rgRa8SNNg8UaeIdbMUdbaeaIaRaINg8YNg8XaeIdlMUdlaea8VaRa8VNg8ZNg80aeIdwMUdwaea8Ya8SNg8YaeIdxMUdxaea8Za8SNg81aeIdzMUdzaea8ZaINg8ZaeIdCMUdCaea8SaRa8Va8WNa8Sa8PNa8RaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaYcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaLcdtfydbc8S2fgea8UaeIdbMUdbaea8XaeIdlMUdlaea80aeIdwMUdwaea8YaeIdxMUdxaea81aeIdzMUdzaea8ZaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdyaHcxfhHaAcifgAad6mbkcbhiabhKinabaicdtfhYcbhHinaXaYaHc:G1jjbfydbcdtfydbgOfRbbhedndnaXaKaHfydbgCfRbbgAc99fcFeGcpe0mbaeceSmbaecd9hmekdnaAcufcFeGce0mbahaCcdtfydbaO9hmekdnaecufcFeGce0mbagaOcdtfydbaC9hmekdnaAcv2aefcj1jjbfRbbTmbaQaOcdtfydbaQaCcdtfydb0mekJbbacJbbacJbbjZaeceSEaAceSEh8ZdnaaaYaHc:K1jjbfydbcdtfydbcx2fgeIdwaaaCcx2fgAIdwg8R:tg8VaaaOcx2fgLIdwa8R:tg8Sa8SNaLIdbaAIdbg8W:tgIaINaLIdlaAIdlg8U:tgRaRNMMg8PNa8Va8SNaeIdba8W:tg80aINaRaeIdla8U:tg8YNMMg8Xa8SN:tg8Va8VNa80a8PNa8XaIN:tg8Sa8SNa8Ya8PNa8XaRN:tgIaINMM:rgRJbbbb9ETmba8VaR:vh8VaIaR:vhIa8SaR:vh8SkaqaQaCcdtfydbc8S2fgea8Sa8Za8P:rNgRa8SNNg8XaeIdbMUdbaeaIaRaINg8ZNg80aeIdlMUdlaea8VaRa8VNg8PNg8YaeIdwMUdwaea8Za8SNg8ZaeIdxMUdxaea8Pa8SNg81aeIdzMUdzaea8PaINgBaeIdCMUdCaea8SaRa8Va8RNa8Sa8WNa8UaINMM:mg8RNg8PNg8SaeIdKMUdKaeaIa8PNgIaeId3MUd3aea8Va8PNg8VaeIdaMUdaaea8Pa8RNg8PaeId8KMUd8KaeaRaeIdyMUdyaqaQaOcdtfydbc8S2fgea8XaeIdbMUdbaea80aeIdlMUdlaea8YaeIdwMUdwaea8ZaeIdxMUdxaea81aeIdzMUdzaeaBaeIdCMUdCaea8SaeIdKMUdKaeaIaeId3MUd3aea8VaeIdaMUdaaea8PaeId8KMUd8KaeaRaeIdyMUdykaHclfgHcx9hmbkaKcxfhKaicifgiad6mbkdna8JTmbcbhKinJbbbbh8WaaabaKcdtfgeclfydbgLcx2fgHIdwaaaeydbgicx2fgOIdwg8Y:tgIaINaHIdbaOIdbg81:tg8Va8VNaHIdlaOIdlgB:tgRaRNMMg8Zaaaecwfydbg8Fcx2fgeIdwa8Y:tg8PNaIaIa8PNa8VaeIdba81:tg8RNaRaeIdlaB:tg8UNMMg8SN:tJbbbbJbbjZa8Za8Pa8PNa8Ra8RNa8Ua8UNMMg80Na8Sa8SN:tg8X:va8XJbbbb9BEg8XNh83a80aINa8Pa8SN:ta8XNhUa8Za8UNaRa8SN:ta8XNh85a80aRNa8Ua8SN:ta8XNh86a8Za8RNa8Va8SN:ta8XNh87a80a8VNa8Ra8SN:ta8XNh88a8Va8UNa8RaRN:tg8Sa8SNaRa8PNa8UaIN:tg8Sa8SNaIa8RNa8Pa8VN:tg8Sa8SNMM:rJbbbZNh8Sayaia8J2g3cdtfhHaya8Fa8J2gwcdtfhOayaLa8J2g8LcdtfhCa8Y:mh89aB:mh8:a81:mhZcbhAa8JhYJbbbbh8UJbbbbh8XJbbbbh8ZJbbbbh80Jbbbbh8YJbbbbh81JbbbbhBJbbbbhnJbbbbhcinasc;WbfaAfgecwfa8SaUaCIdbaHIdbg8P:tgRNa83aOIdba8P:tg8RNMgINUdbaeclfa8Sa86aRNa85a8RNMg8VNUdbaea8Sa88aRNa87a8RNMgRNUdbaecxfa8Sa89aINa8:a8VNa8PaZaRNMMMg8PNUdba8SaIa8VNNa80Mh80a8SaIaRNNa8YMh8Ya8Sa8VaRNNa81Mh81a8Sa8Pa8PNNa8WMh8Wa8SaIa8PNNa8UMh8Ua8Sa8Va8PNNa8XMh8Xa8SaRa8PNNa8ZMh8Za8SaIaINNaBMhBa8Sa8Va8VNNanMhna8SaRaRNNacMhcaHclfhHaCclfhCaOclfhOaAczfhAaYcufgYmbkavaic8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyavaLc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyava8Fc8S2fgeacaeIdbMUdbaeanaeIdlMUdlaeaBaeIdwMUdwaea81aeIdxMUdxaea8YaeIdzMUdzaea80aeIdCMUdCaea8ZaeIdKMUdKaea8XaeId3MUd3aea8UaeIdaMUdaaea8WaeId8KMUd8Kaea8SaeIdyMUdyara3cltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkara8LcltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkarawcltfhYcbhHa8JhCinaYaHfgeasc;WbfaHfgOIdbaeIdbMUdbaeclfgAaOclfIdbaAIdbMUdbaecwfgAaOcwfIdbaAIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaCcufgCmbkaKcifgKad6mbkkcbhOxekcehOcbhrkcbh8FdndnamcwGg9cmbJbbbbh8ZcbhJcbhocbhCxekcbhea5cbyd;S1jjbHjjjjbbhCascxfasyd2gHcdtfaCBdbasaHcefBd2dnalTmbaChHinaHaeBdbaHclfhHalaecefge9hmbkkdnaOmbcbhiinabaicdtfhLcbhKinaQaLaKcdtgec:G1jjbfydbcdtfydbcdtfydbhHdnaCaQaLaefydbcdtfydbgOcdtfgAydbgeaOSmbinaAaCaegOcdtfgYydbgeBdbaYhAaOae9hmbkkdnaCaHcdtfgAydbgeaHSmbinaAaCaegHcdtfgYydbgeBdbaYhAaHae9hmbkkdnaOaHSmbaCaOaHaOaH0EcdtfaOaHaOaH6EBdbkaKcefgKci9hmbkaicifgiad6mbkkcbhJdnalTmbcbhYindnaQaYcdtgefydbaY9hmbaYhHdnaCaefgKydbgeaYSmbaKhOinaOaCaegHcdtfgAydbgeBdbaAhOaHae9hmbkkaKaHBdbkaYcefgYal9hmbkcbheaQhOaChHcbhJindndnaeaOydbgA9hmbdnaeaHydbgA9hmbaHaJBdbaJcefhJxdkaHaCaAcdtfydbBdbxekaHaCaAcdtfydbBdbkaOclfhOaHclfhHalaecefge9hmbkkcuaJcltgeaJcjjjjiGEcbyd;S1jjbHjjjjbbhoascxfasyd2gHcdtfaoBdbasaHcefBd2aocbaez:ljjjbhAdnalTmbaChOaahealhYinaecwfIdbh8SaeclfIdbhIaAaOydbcltfgHaeIdbaHIdbMUdbaHclfgKaIaKIdbMUdbaHcwfgKa8SaKIdbMUdbaHcxfgHaHIdbJbbjZMUdbaOclfhOaecxfheaYcufgYmbkkdnaJTmbaAheaJhHinaecxfgOIdbh8SaOcbBdbaeaeIdbJbbbbJbbjZa8S:va8SJbbbb9BEg8SNUdbaeclfgOa8SaOIdbNUdbaecwfgOa8SaOIdbNUdbaeczfheaHcufgHmbkkdnalTmbaChOaahealhYinaAaOydbcltfgHcxfgKaecwfIdbaHcwfIdb:tg8Sa8SNaeIdbaHIdb:tg8Sa8SNaeclfIdbaHclfIdb:tg8Sa8SNMMg8SaKIdbgIaIa8S9DEUdbaOclfhOaecxfheaYcufgYmbkkdnaJmbcbhJJFFuuh8ZxekaAcxfheaAhHaJhOinaHaeIdbUdbaeczfheaHclfhHaOcufgOmbkJFFuuh8ZaAheaJhHinaeIdbg8Sa8Za8Za8S9EEh8ZaeclfheaHcufgHmbkkasydlh9ednalTmba9eclfhea9eydbhAaXhHalhYcbhOincbaeydbgKaA9RaHRbbcpeGEaOfhOaHcefhHaeclfheaKhAaYcufgYmbkaOce4h8Fkcuada8F9RcifgTcx2aTc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbhDascxfasyd2gecdtfaDBdbasaecefBd2cuaTcdtaTcFFFFi0Ecbyd;S1jjbHjjjjbbhSascxfasyd2gecdtfaSBdbasaecefBd2a5cbyd;S1jjbHjjjjbbh8Mascxfasyd2gecdtfa8MBdbasaecefBd2alcbyd;S1jjbHjjjjbbh9hascxfasyd2gecdtfa9hBdbasaecefBd2axaxNa8NJbbjZamclGEg83a83N:vhcJbbbbhndnadak9nmbdnaTci6mba8Jclth9iaDcwfh6JbbbbhBJbbbbhninasclfabadalaQz:cjjjbabh8FcbhEcbh5inaba5cdtfh3cbheindnaQa8FaefydbgOcdtgifydbgYaQa3aec:W1jjbfydbcdtfydbgHcdtgwfydbgKSmbaXaHfRbbgLcv2aXaOfRbbgAfc;a1jjbfRbbg8AaAcv2aLfg8Lc;a1jjbfRbbg8KVcFeGTmbdnaKaY9nmba8Lcj1jjbfRbbcFeGmekaAcufhYdnaAaL9hmbaYcFeGce0mbahaifydbaH9hmekdndnaAclSmbaLcl9hmekdnaYcFeGce0mbahaifydbaH9hmdkaLcufcFeGce0mbagawfydbaO9hmekaDaEcx2fgAaHaOa8KcFeGgYEBdlaAaOaHaYEBdbaAaYa8AGcb9hBdwaEcefhEkaeclfgecx9hmbkdna5cifg5ad9pmba8Fcxfh8FaEcifaT9nmekkaETmdcbhiinJbbbbJbbjZaqaQaDaicx2fgAydlgKaAydbgYaAydwgHEgLcdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwaaaYaKaHEg8Fcx2fgHIdwgRNaeIdzaHIdbg8PNaeIdaMg8Sa8SMMaRNaeIdlaHIdlg8RNaeIdCaRNaeId3Mg8Sa8SMMa8RNaeIdba8PNaeIdxa8RNaeIdKMg8Sa8SMMa8PNaeId8KMMM:lNh80JbbbbJbbjZaqaQaYcdtfydbc8S2fgeIdyg8S:va8SJbbbb9BEaeIdwaaaKcx2fgHIdwg8VNaeIdzaHIdbg8WNaeIdaMg8Sa8SMMa8VNaeIdlaHIdlg8UNaeIdCa8VNaeId3Mg8Sa8SMMa8UNaeIdba8WNaeIdxa8UNaeIdKMg8Sa8SMMa8WNaeId8KMMM:lNh8YaAcwfh3aAclfhwdna8JTmbavaYc8S2fgOIdwa8VNaOIdza8WNaOIdaMg8Sa8SMMa8VNaOIdla8UNaOIdCa8VNaOId3Mg8Sa8SMMa8UNaOIdba8WNaOIdxa8UNaOIdKMg8Sa8SMMa8WNaOId8KMMMh8SayaKa8J2cdtfhHaraYa8J2cltfheaOIdyh8Xa8JhOinaHIdbgIaIa8XNaecxfIdba8VaecwfIdbNa8WaeIdbNa8UaeclfIdbNMMMgIaIM:tNa8SMh8SaHclfhHaeczfheaOcufgOmbkavaLc8S2fgOIdwaRNaOIdza8PNaOIdaMgIaIMMaRNaOIdla8RNaOIdCaRNaOId3MgIaIMMa8RNaOIdba8PNaOIdxa8RNaOIdKMgIaIMMa8PNaOId8KMMMhIaya8Fa8J2cdtfhHaraLa8J2cltfheaOIdyh8Wa8JhOinaHIdbg8Va8Va8WNaecxfIdbaRaecwfIdbNa8PaeIdbNa8RaeclfIdbNMMMg8Va8VM:tNaIMhIaHclfhHaeczfheaOcufgOmbka80aI:lMh80a8Ya8S:lMh8YkawaKa8Fa8Ya809FgeEBdbaAaYaLaeEBdba3a8Ya80aeEUdbaicefgiaE9hmbkasc;Wbfcbcj;qbz:ljjjb8Aa6heaEhHinasc;WbfaeydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbcefBdbaecxfheaHcufgHmbkcbhecbhHinasc;WbfaefgOydbhAaOaHBdbaAaHfhHaeclfgecj;qb9hmbkcbhea6hHinasc;WbfaHydbcA4cF8FGgOcFAaOcFA6EcdtfgOaOydbgOcefBdbaSaOcdtfaeBdbaHcxfhHaEaecefge9hmbkadak9RgOci9Uh9kdnalTmbcbhea8MhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh0a9hcbalz:ljjjbh9maOcO9Uh9na9kce4h9oasydwh9pcbh8KcbhwdninaDaSawcdtfydbcx2fg3Idwg8Sac9Emea8Ka9k9pmeJFFuuhIdna9oaE9pmbaDaSa9ocdtfydbcx2fIdwJbb;aZNhIkdna8SaI9ETmba8San9ETmba8Ka9n0mdkdna9maQa3ydlgicdtg9qfydbgAfg9rRbba9maQa3ydbgLcdtg9sfydbgHfg9tRbbVmbaXaLfRbbh9udna9eaHcdtfgeclfydbgOaeydbgeSmbaOae9RhKa9paecitfheaaaAcx2fg8Lcwfh5a8Lclfh9vaaaHcx2fg8Acwfh9wa8Aclfh9xcbhHceh8Fdnindna8MaeydbcdtfydbgOaASmba8MaeclfydbcdtfydbgYaASmbaOaYSmbaaaYcx2fgYIdbaaaOcx2fgOIdbg8V:tg8Sa9xIdbaOIdlgR:tg8WNa8AIdba8V:tg8UaYIdlaR:tgIN:tg8Pa8Sa9vIdbaR:tg8XNa8LIdba8V:tg80aIN:tgRNaIa9wIdbaOIdwg8R:tg8YNa8WaYIdwa8R:tg8VN:tg8WaIa5Idba8R:tg81Na8Xa8VN:tgINa8Va8UNa8Ya8SN:tg8Ra8Va80Na81a8SN:tg8SNMMa8Pa8PNa8Wa8WNa8Ra8RNMMaRaRNaIaINa8Sa8SNMMN:rJbbj8:N9FmdkaecwfheaHcefgHaK6h8FaKaH9hmbkka8FceGTmba9ocefh9oxeka3cwfhHdndndndna9uc9:fPdebdkaLheina8MaecdtgefaiBdba8EaefydbgeaL9hmbxikkdnagahaha9sfydbaiSEa8Ea9sfydbgLcdtfydbgecu9hmba8Ea9qfydbheka8Ma9sfaiBdbaehika8MaLcdtfaiBdbka9tce86bba9rce86bbaHIdbg8Sanana8S9DEhna0cefh0cecda9uceSEa8Kfh8KkawcefgwaE9hmbkka0TmddnalTmbcbhKcbhiindna8MaicdtgefydbgOaiSmbaQaOcdtfydbh8FdnaiaQaefydb9hg3mbaqa8Fc8S2fgeaqaic8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdyka8JTmbavaOc8S2fgeavaic8S2gwfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9iaO2hLarhHa8JhAinaHaLfgeaHaKfgOIdbaeIdbMUdbaeclfgYaOclfIdbaYIdbMUdbaecwfgYaOcwfIdbaYIdbMUdbaecxfgeaOcxfIdbaeIdbMUdbaHczfhHaAcufgAmbka3mbJbbbbJbbjZaqawfgeIdyg8S:va8SJbbbb9BEaeIdwaaa8Fcx2fgHIdwg8SNaeIdzaHIdbgINaeIdaMg8Va8VMMa8SNaeIdlaHIdlg8VNaeIdCa8SNaeId3Mg8Sa8SMMa8VNaeIdbaINaeIdxa8VNaeIdKMg8Sa8SMMaINaeId8KMMM:lNg8SaBaBa8S9DEhBkaKa9ifhKaicefgial9hmbkcbhHahheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOahaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkcbhHagheindnaeydbgOcuSmbdnaHa8MaOcdtgAfydbgO9hmbcuhOagaAfydbgAcuSmba8MaAcdtfydbhOkaeaOBdbkaeclfhealaHcefgH9hmbkkaBana8JEhBcbhYabhecbhKindna8MaeydbcdtfydbgHa8MaeclfydbcdtfydbgOSmbaHa8MaecwfydbcdtfydbgASmbaOaASmbabaYcdtfgLaHBdbaLcwfaABdbaLclfaOBdbaYcifhYkaecxfheaKcifgKad6mbkdndna9cTmbaYak9nmba8ZaB9FTmbcbhdabhecbhHindnaoaCaeydbgOcdtfydbcdtfIdbaB9ETmbabadcdtfgAaOBdbaAclfaeclfydbBdbaAcwfaecwfydbBdbadcifhdkaecxfheaHcifgHaY6mbkJFFuuh8ZaJTmeaoheaJhHJFFuuh8SinaeIdbgIa8Sa8SaI9EEg8Va8SaIaB9EgOEh8Sa8Va8ZaOEh8ZaeclfheaHcufgHmbxdkkaYhdkadak0mbxdkkasclfabadalaQz:cjjjbkdndnadak0mbadhOxekdna9cmbadhOxekdna8Zac9FmbadhOxekina8ZJbb;aZNg8Saca8Sac9DEh8VJbbbbh8SdnaJTmbaoheaJhHinaeIdbgIa8SaIa8V9FEa8SaIa8S9EEh8SaeclfheaHcufgHmbkkcbhOabhecbhHindnaoaCaeydbgAcdtfydbcdtfIdba8V9ETmbabaOcdtfgYaABdbaYclfaeclfydbBdbaYcwfaecwfydbBdbaOcifhOkaecxfheaHcifgHad6mbkJFFuuh8ZdnaJTmbaoheaJhHJFFuuhIinaeIdbgRaIaIaR9EEg8PaIaRa8V9EgAEhIa8Pa8ZaAEh8ZaeclfheaHcufgHmbkkdnaOad9hmbadhOxdka8Sanana8S9DEhnaOak9nmeaOhda8Zac9FmbkkdnamcjjjjlGTmbazmbaOTmbcbhQabheinaXaeydbgAfRbbc3thKaecwfgLydbhHdndnahaAcdtg8FfydbaeclfgiydbgCSmbcbhYagaCcdtfydbaA9hmekcjjjj94hYkaeaKaYVaAVBdbaXaCfRbbc3thKdndnahaCcdtfydbaHSmbcbhYagaHcdtfydbaC9hmekcjjjj94hYkaiaKaYVaCVBdbaXaHfRbbc3thYdndnahaHcdtfydbaASmbcbhCaga8FfydbaH9hmekcjjjj94hCkaLaYaCVaHVBdbaecxfheaQcifgQaO6mbkkdnazTmbaOTmbaOheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa83an:rNUdbkasyd2gecdtascxffc98fhHdninaeTmeaHydbcbyd;O1jjbH:bjjjbbaHc98fhHaecufhexbkkasc;W;qbf8KjjjjbaOk;Yieouabydlhvabydbclfcbaicdtz:ljjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk;Podvuv998Jjjjjbca9RgvcFFF;7rBd3av9cFFF;7;3FF:;Fb83dCavcFFF97Bdzav9cFFF;7FFF:;u83dwdnadTmbaicd4hodnabmbdnalTmbcbhrinaealarcdtfydbao2cdtfhwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxikkaocdthrcbhwincbhiinavcCfaifgDaeaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkaearfheawcefgwad9hmbxdkkdnalTmbcbhrinabarcx2fgiaealarcdtfydbao2cdtfgwIdbUdbaiawIdlUdlaiawIdwUdwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkarcefgrad9hmbxdkkaocdthlcbhraehwinabarcx2fgiaearao2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinavcCfaifgDawaifIdbgqaDIdbgkakaq9EEUdbavcwfaifgDaqaDIdbgkakaq9DEUdbaiclfgicx9hmbkawalfhwarcefgrad9hmbkkJbbbbavIdwavIdCgk:tgqaqJbbbb9DEgqavIdxavIdKgx:tgmamaq9DEgqavIdzavId3gm:tgPaPaq9DEhPdnabTmbadTmbJbbbbJbbjZaP:vaPJbbbb9BEhqinabaqabIdbak:tNUdbabclfgvaqavIdbax:tNUdbabcwfgvaqavIdbam:tNUdbabcxfhbadcufgdmbkkaPk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbk:nCoDud99rue99lul998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:ljjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;S1jjbHjjjjbbgqBdxawceBd2aqaeadaicbz:djjjb8AawcuadcdtadcFFFFi0Egkcbyd;S1jjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd;S1jjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhmcbhCadhXcbhQinaChLaeamgKcufaeaK9iEaPgDcefaeaD9kEhYdndnadTmbaYcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdbaONJbbbZMg8A:lJbbb9p9DTmba8A:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbh5cbh8Eindna3axa8EcdtfydbgCcm4aC7c:v;t;h;Ev2gics4ai7aAGgmcdtfgEydbgecuSmbaeaCSmbcehiina3amaifaAGgmcdtfgEydbgecuSmeaicefhiaeaC9hmbkkaEaCBdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:ljjjb8Acbh5kaDaYa5ar0giEhPaLa5aiEhCdna5arSmbaYaKaiEgmaP9Rcd9imbdndnaQcl0mbdnaX:ZgOaL:Zg8A:taY:Yg8FaD:Y:tgaa8FaK:Y:tgha5:ZggaH:tNNNaOaH:tahNa8Aag:tNa8AaH:taaNagaO:tNM:va8FMJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPamfcd9Theka5aXaiEhXaQcefgQcs9hmekkdndnaCmbcihicbhDxekcbhiawakcbyd;S1jjbHjjjjbbg8EBdKawclBd2aPcuf:Yh8AdndnadTmbaqhiaxheadhmindndnaiIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhCxekcjjjj94hCkaCcCthCdndnaiclfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcqtaCVhCdndnaicwfIdba8ANJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaeaCaEVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:ljjjbh3cbhDcbh5inaxa5cdtgYfydbgCcm4aC7c:v;t;h;Ev2gics4ai7hecbhidndnina3aeaAGgmcdtfgEydbgecuSmednaxaecdtgEfydbaCSmbaicefgiamfheaiaA9nmekka8EaEfydbhixekaEa5BdbaDhiaDcefhDka8EaYfaiBdba5cefg5ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:ljjjb8AcbhDcbhekawaecbyd;S1jjbHjjjjbbgeBd3awcvBd2aecbaiz:ljjjbhEavcd4hxdnadTmbdnalTmbaxcdth3a8EhCalheaqhmadhAinaEaCydbc32fgiamIdbaiIdbMUdbaiamclfIdbaiIdlMUdlaiamcwfIdbaiIdwMUdwaiaeIdbaiIdxMUdxaiaeclfIdbaiIdzMUdzaiaecwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaCclfhCaea3fheamcxfhmaAcufgAmbxdkka8EhmaqheadhCinaEamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaCcufgCmbkkdnaDTmbaEhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhCawcuaDcdtgYaDcFFFFi0Egicbyd;S1jjbHjjjjbbgeBdaawcoBd2awaicbyd;S1jjbHjjjjbbg3Bd8KaecFeaYz:ljjjbh5dnadTmbJbbjZJbbjZa8A:vaPceSEaoNgOaONh8Aaxcdthxalheina8Aaec;C1jjbalEgmIdwaEa8EydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgmydbcuSmba3aifIdbaO9ETmekamaCBdba3aifaOUdbka8Eclfh8EaeaxfheaqcxfhqadaCcefgC9hmbkkaba5aYz:kjjjb8AcrhikaicdthiinaiTmeaic98fgiawcxffydbcbyd;O1jjbH:bjjjbbxbkkawc;Wbf8KjjjjbaDk:Odieui99iu8Jjjjjbca9RgicFFF;7rBd3ai9cFFF;7;3FF:;Fb83dCaicFFF97Bdzai9cFFF;7FFF:;u83dwdndnaembJbbjFhlJbbjFhvJbbjFhoxekadcd4cdthrcbhwincbhdinaicCfadfgDabadfIdbglaDIdbgvaval9EEUdbaicwfadfgDalaDIdbgvaval9DEUdbadclfgdcx9hmbkabarfhbawcefgwae9hmbkaiIdzaiId3:thoaiIdxaiIdK:thvaiIdwaiIdC:thlkJbbbbalalJbbbb9DEglavaval9DEglaoaoal9DEk9DeeuabcFeaicdtz:ljjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk9teiucbcbyd;W1jjbgeabcifc98GfgbBd;W1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;W1jjbgeabcrfc94GfgbBd;W1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd;W1jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd;W1jjbfgdBd;W1jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk:bedbcjwk9Oeeebeebebbeeebebbbbbebebbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbbbbbbbbbbc;OwkxebbbdbbbjNbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var e,i=WebAssembly.instantiate(a(s),{}).then(function(m){e=m.instance,e.exports.__wasm_call_ctors()});function a(m){for(var g=new Uint8Array(m.length),b=0;b<m.length;++b){var u=m.charCodeAt(b);g[b]=u>96?u-97:u>64?u-39:u+4}for(var M=0,b=0;b<m.length;++b)g[M++]=g[b]<60?t[g[b]]:(g[b]-60)*64+g[++b];return g.buffer.slice(0,M)}function n(m){if(!m)throw new Error("Assertion failed")}function r(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}function o(m,g,b){var u=e.exports.sbrk,M=u(g.length*4),v=u(b*4),x=new Uint8Array(e.exports.memory.buffer),y=r(g);x.set(y,M);var w=m(v,M,g.length,b);x=new Uint8Array(e.exports.memory.buffer);var A=new Uint32Array(b);new Uint8Array(A.buffer).set(x.subarray(v,v+b*4)),y.set(x.subarray(M,M+g.length*4)),u(M-u(0));for(var C=0;C<g.length;++C)g[C]=A[g[C]];return[A,w]}function c(m){for(var g=0,b=0;b<m.length;++b){var u=m[b];g=g<u?u:g}return g}function h(m,g,b,u,M,v,x,y,w){var A=e.exports.sbrk,C=A(4),S=A(b*4),_=A(M*v),R=A(b*4),k=new Uint8Array(e.exports.memory.buffer);k.set(r(u),_),k.set(r(g),R);var U=m(S,R,b,_,M,v,x,y,w,C);k=new Uint8Array(e.exports.memory.buffer);var X=new Uint32Array(U);r(X).set(k.subarray(S,S+U*4));var G=new Float32Array(1);return r(G).set(k.subarray(C,C+4)),A(C-A(0)),[X,G[0]]}function l(m,g,b,u,M,v,x,y,w,A,C,S,_){var R=e.exports.sbrk,k=R(4),U=R(b*4),X=R(M*v),G=R(M*y),H=R(w.length*4),J=R(b*4),j=A?R(M):0,W=new Uint8Array(e.exports.memory.buffer);W.set(r(u),X),W.set(r(x),G),W.set(r(w),H),W.set(r(g),J),A&&W.set(r(A),j);var it=m(U,J,b,X,M,v,G,y,H,w.length,j,C,S,_,k);W=new Uint8Array(e.exports.memory.buffer);var ut=new Uint32Array(it);r(ut).set(W.subarray(U,U+it*4));var wt=new Float32Array(1);return r(wt).set(W.subarray(k,k+4)),R(k-R(0)),[ut,wt[0]]}function d(m,g,b,u){var M=e.exports.sbrk,v=M(b*u),x=new Uint8Array(e.exports.memory.buffer);x.set(r(g),v);var y=m(v,b,u);return M(v-M(0)),y}function f(m,g,b,u,M,v,x,y){var w=e.exports.sbrk,A=w(y*4),C=w(b*u),S=w(b*v),_=new Uint8Array(e.exports.memory.buffer);_.set(r(g),C),M&&_.set(r(M),S);var R=m(A,C,b,u,S,v,x,y);_=new Uint8Array(e.exports.memory.buffer);var k=new Uint32Array(R);return r(k).set(_.subarray(A,A+R*4)),w(A-w(0)),k}var p={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,_InternalDebug:1<<30};return{ready:i,supported:!0,useExperimentalFeatures:!1,compactMesh:function(m){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0);var g=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return o(e.exports.meshopt_optimizeVertexFetchRemap,g,c(m)+1)},simplify:function(m,g,b,u,M,v){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(g instanceof Float32Array),n(g.length%b==0),n(b>=3),n(u>=0&&u<=m.length),n(u%3==0),n(M>=0);for(var x=0,y=0;y<(v?v.length:0);++y)n(v[y]in p),n(this.useExperimentalFeatures||v[y]!="Prune"),x|=p[v[y]];var w=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),A=h(e.exports.meshopt_simplify,w,m.length,g,g.length/b,b*4,u,M,x);return A[0]=m instanceof Uint32Array?A[0]:new m.constructor(A[0]),A},simplifyWithAttributes:function(m,g,b,u,M,v,x,y,w,A){n(this.useExperimentalFeatures),n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(g instanceof Float32Array),n(g.length%b==0),n(b>=3),n(u instanceof Float32Array),n(u.length%M==0),n(M>=0),n(x==null||x instanceof Uint8Array),n(x==null||x.length==g.length/b),n(y>=0&&y<=m.length),n(y%3==0),n(w>=0),n(Array.isArray(v)),n(M>=v.length),n(v.length<=32);for(var C=0;C<v.length;++C)n(v[C]>=0);for(var S=0,C=0;C<(A?A.length:0);++C)n(A[C]in p),S|=p[A[C]];var _=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),R=l(e.exports.meshopt_simplifyWithAttributes,_,m.length,g,g.length/b,b*4,u,M*4,new Float32Array(v),x?new Uint8Array(x):null,y,w,S);return R[0]=m instanceof Uint32Array?R[0]:new m.constructor(R[0]),R},getScale:function(m,g){return n(m instanceof Float32Array),n(m.length%g==0),n(g>=3),d(e.exports.meshopt_simplifyScale,m,m.length/g,g*4)},simplifyPoints:function(m,g,b,u,M,v){return n(this.useExperimentalFeatures),n(m instanceof Float32Array),n(m.length%g==0),n(g>=3),n(b>=0&&b<=m.length/g),u?(n(u instanceof Float32Array),n(u.length%M==0),n(M>=3),n(m.length/g==u.length/M),f(e.exports.meshopt_simplifyPoints,m,m.length/g,g*4,u,M*4,v,b)):f(e.exports.meshopt_simplifyPoints,m,m.length/g,g*4,void 0,0,0,b)}}})();(function(){var s="b9H79Tebbbefx9Geueu9Geub9Gbb9Giuuueu9Gkuuuuuuuuuu99eu9Gvuuuuueu9Gkuuuuuuuuu9999eu9Gruuuuuuub9Gkuuuuuuuuuuueu9Gouuuuuub9Giuuub9GluuuubiOHdilvorwDqrkbiibeilve9Weiiviebeoweuec:q:Odkr:Yewo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeX9TW79O9V9Wt9F9I919P29K9nW79O2Wt7bd39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7br39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bDL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2Wtbql79IV9RbkDwebcekdsPq;L9kHdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:oAlPue99eux998Jjjjjbc:We9Rgk8Kjjjjbakc;mbfcbc;Kbz:njjjb8AakcuaocdtgxaocFFFFi0Egmcbyd:e1jjbHjjjjbbgPBd9makceBd:SeakaPBdnakamcbyd:e1jjbHjjjjbbgsBd9qakcdBd:SeakasBd9eakcualcdtalcFFFFi0Ecbyd:e1jjbHjjjjbbgzBd9uakazBd9iakciBd:SeaPcbaxz:njjjbhHalci9UhOdnalTmbaihPalhAinaHaPydbcdtfgCaCydbcefBdbaPclfhPaAcufgAmbkkdnaoTmbcbhPashAaHhCaohXinaAaPBdbaAclfhAaCydbaPfhPaCclfhCaXcufgXmbkkdnalci6mbcbhPaihAinaAcwfydbhCaAclfydbhXasaAydbcdtfgQaQydbgQcefBdbazaQcdtfaPBdbasaXcdtfgXaXydbgXcefBdbazaXcdtfaPBdbasaCcdtfgCaCydbgCcefBdbazaCcdtfaPBdbaAcxfhAaOaPcefgP9hmbkkdnaoTmbaHhAashPaohCinaPaPydbaAydb9RBdbaAclfhAaPclfhPaCcufgCmbkkakamcbyd:e1jjbHjjjjbbgPBd9yakclBd:SeaPaHaxz:mjjjbhmakaOcbyd:e1jjbHjjjjbbgPBd9CakcvBd:SeaPcbaOz:njjjbhLakcuaOcK2alcjjjjd0Ecbyd:e1jjbHjjjjbbgKBd9GakcoBd:SeJbbbbhYdnalci6g8Ambarcd4hxaihAaKhPaOhrJbbbbhEinavaAclfydbax2cdtfgCIdlh3avaAydbax2cdtfgXIdlhYavaAcwfydbax2cdtfgQIdlh5aCIdwh8EaXIdwh8FaQIdwhaaPaCIdbghaXIdbggMaQIdbg8JMJbbnn:vUdbaPclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8KaCIdwh8LaXIdwh8MaPcxfa3aY:tg3aaa8F:tgaNa5aY:tg5a8Ea8F:tg8EN:tgYJbbbbJbbjZahag:tgha5Na8Jag:tgga3N:tg8Fa8FNaYaYNa8EagNaaahN:tgYaYNMM:rgg:vagJbbbb9BEg3NUdbaPczfaYa3NUdbaPcCfa8Fa3NUdbaPcwfa8Ka8Ma8LMMJbbnn:vUdbaEagMhEaAcxfhAaPcKfhParcufgrmbkaEaO:Z:vJbbbZNhYkakcuaOcdtalcFFFF970Ecbyd:e1jjbHjjjjbbgCBd9KakcrBd:SeaYaD:ZN:rhYdna8AmbcbhPaChAinaAaPBdbaAclfhAaOaPcefgP9hmbkkaYJbbbZNh8MakcuaOcltalcFFFFd0Ecbyd:e1jjbHjjjjbbg8ABd9OakcwBd:Secba8AaKaCaOz:djjjb8Aakaocbyd:e1jjbHjjjjbbgPBd2aPcFeaoz:njjjbhrakc8Wfcwf9cb83ibak9cb83i8WcbhPJbbbbhEJbbbbh5Jbbbbh8EJbbbbhYJbbbbh8FJbbbbhgcbhlinJbbbbh3dnaPTmbJbbjZaP:Z:vh3kaka8Ea3NgaUdaaka5a3NghUd3akaEa3Ng8JUdKJbbbbh3dnagagNaYaYNa8Fa8FNMMg8KJbbbb9BmbJbbjZa8K:r:vh3kakaga3NUd8Saka8Fa3NUdyakaYa3NUd8Kdndndnakyd8WgQakydUgAakcKfaeaiakc;abfaKamara8Maqz:ejjjbgCcuSmbdnaPaD9pmbaAaraiaCcx2fgXydbfRbbcFeSfaraXclfydbfRbbcFeSfaraXcwfydbfRbbcFeSfaw9nmdkaQaAcbaeaiakc;abfaKamara8MJbbbbz:ejjjbgCcu9hmekakaaUdCakahUdzaka8JUdxakcuBdwakcFFF;7rBdla8AcbaKaLakcxfakcwfakclfz:fjjjbakydwgCcuSmekdnakc8WfaiaCcx2fgOydbgPaOclfydbgAaOcwfydbgXarabaeadalawaDz:gjjjbTmbalcefhlJbbbbhEJbbbbh5Jbbbbh8EJbbbbhYJbbbbh8FJbbbbhgkamaPcdtfgPaPydbcufBdbamaAcdtfgPaPydbcufBdbamaXcdtfgPaPydbcufBdbcbhXinazasaOaXcdtfydbcdtgAfydbcdtfgxhPaHaAfgvydbgQhAdnaQTmbdninaPydbaCSmeaPclfhPaAcufgATmdxbkkaPaxaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbkaKaCcK2fgPIdbh3aPIdlhaaPIdwhhaPIdxh8JaPIdzh8KaPIdCh8LaLaCfce86bbaga8LMhga8Fa8KMh8FaYa8JMhYa8EahMh8Ea5aaMh5aEa3MhEakyd88hPxekkdnaPTmbdnakyd80gAaPci2fgCciGTmbadaCfcbaPaAcu7fciGcefz:njjjb8AkabalcltfgPak8Pi8W83dbaPcwfakc8Wfcwf8Pib83dbalcefhlkcahPdninaPc98Smeakc;mbfaPfydbcbydj1jjbH:bjjjbbaPc98fhPxbkkakc:Wef8Kjjjjbalk;3vivuv99lu8Jjjjjbca9Rgv8Kjjjjbdndnalcw0mbaiydbhoaeabcitfgralcdtcufBdlaraoBdbdnalcd6mbaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkkalabfhrxekcbhDavczfcwfcbBdbav9cb83izavcwfcbBdbav9cb83ibJbbjZhqJbbjZhkinadaiaDcdtfydbcK2fhwcbhrinavczfarfgoawarfIdbgxaoIdbgm:tgPakNamMgmUdbavarfgoaPaxam:tNaoIdbMUdbarclfgrcx9hmbkJbbjZaqJbbjZMgq:vhkaDcefgDal9hmbkcbhoadcbcecdavIdlgxavIdwgm9GEgravIdbgPam9GEaraPax9GEgscdtgrfhzavczfarfIdbhxaihralhwinaiaocdtfgDydbhHaDarydbgOBdbaraHBdbarclfhraoazaOcK2fIdbax9Dfhoawcufgwmbkaeabcitfhrdndnaocv6mbaoalc98f6mekaraiydbBdbaralcdtcufBdlaiclfhoalcufhwarcxfhrinaoydbhDarcuBdbarc98faDBdbarcwfhraoclfhoawcufgwmbkalabfhrxekaraxUdbaeabcitfgrarydlc98GasVBdlabcefaeadaiaoz:djjjbhwararydlciGawabcu7fcdtVBdlawaeadaiaocdtfalao9Rz:djjjbhrkavcaf8Kjjjjbark;Bloeue99vue99Due99dndnaembcuhkxekJbbjZaq:thxaiabcdtfhmavydbhPavydlhsavydwhzcbhHJFFuuhOcvhbcuhkindnaPamaHcdtfydbcdtgvfydbgATmbazasavfydbcdtfhiindndnawalaiydbgCcx2fgvclfydbgXfRbbcFeSawavydbgQfRbbcFeSfawavcwfydbgLfRbbcFeSfgKmbcbhvxekcehvaraQcdtfydbgYceSmbcehvaraXcdtfydbg8AceSmbcehvaraLcdtfydbgEceSmbdna8AcdSaYcdSfaEcdSfcd6mbaKcefhvxekaKcdfhvkdnavab9kmbdndnadTmbaoaCcK2fgQIdwadIdw:tg3a3NaQIdbadIdb:tg3a3NaQIdladIdl:tg3a3NMM:raD:vaxNJbbjZMJ9VO:d86JbbjZaQIdCadIdCNaQIdxadIdxNaQIdzadIdzNMMaqN:tg3a3J9VO:d869DENh3xekaraQcdtfydbaraXcdtfydbfaraLcdtfydbfc99f:Zh3kaCakavab6a3aO9DVgQEhkavabaQEhba3aOaQEhOkaiclfhiaAcufgAmbkkaHcefgHae9hmbkkakk;bddlue99dndndnabaecitfgrydlgwciGgDci9hmbarclfhqxekinabcbawcd4gwalaDcdtfIdbabaecitfIdb:tgkJbbbb9FEgDaecefgefadaialavaoz:fjjjbak:laoIdb9FTmdabaDaw7aefgecitfgrydlgwciGgDci9hmbkarclfhqkabaecitfhecuhbindnaiaeydbgDfRbbmbadaDcK2fgrIdwalIdw:tgkakNarIdbalIdb:tgkakNarIdlalIdl:tgkakNMM:rgkaoIdb9DTmbaoakUdbavaDBdbaqydbhwkaecwfheabcefgbawcd46mbkkk;yleoudnaladfgkRbbcFeSalaefgxRbbgmcFeSfabydwgPfalaifgsRbbcFeSfaD0abydxaq9pVgzce9hmbavawcltfgmab8Pdb83dbamcwfabcwfgm8Pdb83dbdndnamydbmbcbhqxekcbhDaohminalamabydbcdtfydbfcFe86bbamclfhmaDcefgDabydwgq6mbkkdnabydxglci2gDabydlgmfgPciGTmbaraPfcbalamcu7fciGcefz:njjjb8Aabydxci2hDabydlhmabydwhqkab9cb83dwababydbaqfBdbabaDcifc98GamfBdlaxRbbhmcbhPkdnamcFeGcFe9hmbaxaP86bbababydwgmcefBdwaoabydbcdtfamcdtfaeBdbkdnakRbbcFe9hmbakabydw86bbababydwgmcefBdwaoabydbcdtfamcdtfadBdbkdnasRbbcFe9hmbasabydw86bbababydwgmcefBdwaoabydbcdtfamcdtfaiBdbkarabydlfabydxci2faxRbb86bbarabydlfabydxci2fcefakRbb86bbarabydlfabydxci2fcdfasRbb86bbababydxcefBdxazk;Ckovud99euv99eul998Jjjjjbc:G;ae9Rgo8KjjjjbdndnadTmbavcd4hrcbhwcbhDindnaiaeclfydbar2cdtfgvIdbaiaeydbar2cdtfgqIdbgk:tgxaiaecwfydbar2cdtfgmIdlaqIdlgP:tgsNamIdbak:tgzavIdlaP:tgPN:tgkakNaPamIdwaqIdwgH:tgONasavIdwaH:tgHN:tgPaPNaHazNaOaxN:tgxaxNMM:rgsJbbbb9Bmbaoc:G:qefawcx2fgAakas:vUdwaAaxas:vUdlaAaPas:vUdbaocafawc8K2fgAaq8Pdb83dbaAav8Pdb83dxaAam8Pdb83dKaAcwfaqcwfydbBdbaAcCfavcwfydbBdbaAcafamcwfydbBdbawcefhwkaecxfheaDcifgDad6mbkab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbawTmeao9cb83iKao9cb83izaoczfaocafawci2z1jjjbaoIdKhCaoIdChXaoIdzhQao9cb83iwao9cb83ibaoaoc:G:qefawz1jjjbJbbjZhkaoIdwgPJbbbbJbbjZaPaPNaoIdbgPaPNaoIdlgsasNMM:rgx:vaxJbbbb9BEgzNhxasazNhsaPazNhzaoc:G:qefheawhvinaecwfIdbaxNaeIdbazNasaeclfIdbNMMgPakaPak9DEhkaecxfheavcufgvmbkabaCUdwabaXUdlabaQUdbabaoId3UdxdndnakJ;n;m;m899FmbJbbbbhPaoc:G:qefheaocafhvinaCavcwfIdb:taecwfIdbgHNaQavIdb:taeIdbgONaXavclfIdb:taeclfIdbgLNMMaxaHNazaONasaLNMM:vgHaPaHaP9EEhPavc8KfhvaecxfheawcufgwmbkabazUd3abc8KfaxUdbabcafasUdbabcKfaCaxaPN:tUdbabcCfaXasaPN:tUdbabaQazaPN:tUdzabJbbjZakakN:t:rgkUdydndnaxJbbj:;axJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;axJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohexekcjjjj94hekabc8Ufae86bbdndnasJbbj:;asJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;asJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabcRfav86bbdndnazJbbj:;azJbbj:;9GEgPJbbjZaPJbbjZ9FEJbb;:9cNJbbbZJbbb:;azJbbbb9GEMgP:lJbbb9p9DTmbaP:Ohqxekcjjjj94hqkabaq86b8SdndnaecKtcK91:YJbb;:9c:vax:t:lavcKtcK91:YJbb;:9c:vas:t:laqcKtcK91:YJbb;:9c:vaz:t:lakMMMJbb;:9cNJbbjZMgk:lJbbb9p9DTmbak:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dbabcyf9cb83dbabcaf9cb83dbabcKf9cb83dbabczf9cb83dbabcwf9cb83dbkaoc:G;aef8Kjjjjbk:mvdouq99cbhi8Jjjjjbca9RglczfcwfcbBdbal9cb83izalcwfcbBdbal9cb83ibdnadTmbcbhvinaeaifhocbhrinalczfarfgwavawydbgwaoarfIdbgDaearawcx2ffIdb9DEBdbalarfgwavawydbgwaDaearawcx2ffIdb9EEBdbarclfgrcx9hmbkaicxfhiavcefgvad9hmbkkJbbbbhDcbhrcbhicbhvinaealarfydbcx2fgwIdwaealczfarfydbcx2fgoIdw:tgqaqNawIdbaoIdb:tgqaqNawIdlaoIdl:tgqaqNMMgqaDaqaD9EgwEhDavaiawEhiarclfhravcefgvci9hmbkaealczfaicdtgvfydbcx2fgrIdwaealavfydbcx2fglIdwMJbbbZNhqarIdlalIdlMJbbbZNhkarIdbalIdbMJbbbZNhxaD:rJbbbZNhDdnadTmbindnaecwfIdbgmaq:tgPaPNaeIdbgsax:tgPaPNaeclfIdbgzak:tgPaPNMMgPaDaDN9ETmbaqaDaP:rgH:vJbbbZNJbbbZMgPNamJbbjZaP:tgONMhqakaPNazaONMhkaxaPNasaONMhxaDaHMJbbbZNhDkaecxfheadcufgdmbkkabaDUdxabaqUdwabakUdlabaxUdbkjeeiu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwdnaiTmbawceawce0EhDarhiinaiaeadRbbcdtfydbBdbadcefhdaiclfhiaDcufgDmbkkabarawaladaoz:hjjjbarcj8Wf8Kjjjjbk:Ylequ8Jjjjjbcjx9Rgl8Kjjjjbcbhvalcjqfcbaiz:njjjb8AdndnadTmbcjehoaehrincuhwarhDcuhqavhkdninawakaoalcjqfaDcefRbbfRbb9RcFeGci6aoalcjqfaDRbbfRbb9RcFeGci6faoalcjqfaDcdfRbbfRbb9RcFeGci6fgxaq9mgmEhwdnammbaxce0mdkaxaqaxaq9kEhqaDcifhDadakcefgk9hmbkkaeawci2fgDcdfRbbhqaDcefRbbhxaDRbbhkaeavci2fgDcifaDawav9Rci2z:qjjjb8Aakalcjqffaocefgo86bbaxalcjqffao86bbaDcdfaq86bbaDcefax86bbaDak86bbaqalcjqffao86bbarcifhravcefgvad9hmbkalcFeaiz:njjjbhoadci2gDceaDce0EhqcbhxindnaoaeRbbgkfgwRbbgDcFe9hmbawax86bbaocjdfaxcdtfabakcdtfydbBdbaxhDaxcefhxkaeaD86bbaecefheaqcufgqmbkaxcdthDxekcbhDkabalcjdfaDz:mjjjb8Aalcjxf8Kjjjjbk9teiucbcbyd11jjbgeabcifc98GfgbBd11jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd11jjbgeabcrfc94GfgbBd11jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik9:eiuZbhedndncbyd11jjbgdaecztgi9nmbcuheadai9RcFFifcz4nbcuSmekadhekcbabae9Rcifc98Gcbyd11jjbfgdBd11jjbdnadZbcztge9nmbadae9RcFFifcz4nb8Akk:;Deludndndnadch9pmbabaeSmdaeabadfgi9Rcbadcet9R0mekabaead;8qbbxekaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocd4cefciGgiTmbaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglcd4cefcrGgdTmbavadcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaiaeydzBdzaiaeydCBdCaiaeydKBdKaiaeyd3Bd3aecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaiaeRbe86beaiaeRbd86bdaiaeRbi86biaiaeRbl86blaiaeRbv86bvaiaeRbo86boaiaeRbr86braicwfhiaecwfhealc94fglmbkkabkkAebcjwkxebbbdbbbzNbb",t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var e,i=WebAssembly.instantiate(a(s),{}).then(function(m){e=m.instance,e.exports.__wasm_call_ctors()});function a(m){for(var g=new Uint8Array(m.length),b=0;b<m.length;++b){var u=m.charCodeAt(b);g[b]=u>96?u-97:u>64?u-39:u+4}for(var M=0,b=0;b<m.length;++b)g[M++]=g[b]<60?t[g[b]]:(g[b]-60)*64+g[++b];return g.buffer.slice(0,M)}function n(m){if(!m)throw new Error("Assertion failed")}function r(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}var o=48,c=16;function h(m,g){var b=m.meshlets[g*4+0],u=m.meshlets[g*4+1],M=m.meshlets[g*4+2],v=m.meshlets[g*4+3];return{vertices:m.vertices.subarray(b,b+M),triangles:m.triangles.subarray(u,u+v*3)}}function l(m,g,b,u,M,v,x){var y=e.exports.sbrk,w=e.exports.meshopt_buildMeshletsBound(m.length,M,v),A=y(w*c),C=y(w*M*4),S=y(w*v*3),_=y(m.byteLength),R=y(g.byteLength),k=new Uint8Array(e.exports.memory.buffer);k.set(r(m),_),k.set(r(g),R);var U=e.exports.meshopt_buildMeshlets(A,C,S,_,m.length,R,b,u,M,v,x);k=new Uint8Array(e.exports.memory.buffer);for(var X=k.subarray(A,A+U*c),G=new Uint32Array(X.buffer,X.byteOffset,X.byteLength/4).slice(),H=0;H<U;++H){var J=G[H*4+0],j=G[H*4+1],b=G[H*4+2],W=G[H*4+3];e.exports.meshopt_optimizeMeshlet(C+J*4,S+j,W,b)}var it=G[(U-1)*4+0],ut=G[(U-1)*4+1],wt=G[(U-1)*4+2],$t=G[(U-1)*4+3],Y=it+wt,at=ut+($t*3+3&-4),vt={meshlets:G,vertices:new Uint32Array(k.buffer,C,Y).slice(),triangles:new Uint8Array(k.buffer,S,at*3).slice(),meshletCount:U};return y(A-y(0)),vt}function d(m){var g=new Float32Array(e.exports.memory.buffer,m,o/4);return{centerX:g[0],centerY:g[1],centerZ:g[2],radius:g[3],coneApexX:g[4],coneApexY:g[5],coneApexZ:g[6],coneAxisX:g[7],coneAxisY:g[8],coneAxisZ:g[9],coneCutoff:g[10]}}function f(m,g,b,u){var M=e.exports.sbrk,v=[],x=M(g.byteLength),y=M(m.vertices.byteLength),w=M(m.triangles.byteLength),A=M(o),C=new Uint8Array(e.exports.memory.buffer);C.set(r(g),x),C.set(r(m.vertices),y),C.set(r(m.triangles),w);for(var S=0;S<m.meshletCount;++S){var _=m.meshlets[S*4+0],R=m.meshlets[S*4+0+1],k=m.meshlets[S*4+0+3];e.exports.meshopt_computeMeshletBounds(A,y+_*4,w+R,k,x,b,u),v.push(d(A))}return M(x-M(0)),v}function p(m,g,b,u){var M=e.exports.sbrk,v=M(o),x=M(m.byteLength),y=M(g.byteLength),w=new Uint8Array(e.exports.memory.buffer);w.set(r(m),x),w.set(r(g),y),e.exports.meshopt_computeClusterBounds(v,x,m.length,y,b,u);var A=d(v);return M(v-M(0)),A}return{ready:i,supported:!0,buildMeshlets:function(m,g,b,u,M,v){n(m.length%3==0),n(g instanceof Float32Array),n(g.length%b==0),n(b>=3),n(u<=255||u>0),n(M<=512),n(M%4==0),v=v||0;var x=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return l(x,g,g.length/b,b*4,u,M,v)},computeClusterBounds:function(m,g,b){n(m.length%3==0),n(m.length/3<=512),n(g instanceof Float32Array),n(g.length%b==0),n(b>=3);var u=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m);return p(u,g,g.length/b,b*4)},computeMeshletBounds:function(m,g,b){return n(m.meshletCount!=0),n(g instanceof Float32Array),n(g.length%b==0),n(b>=3),f(m,g,g.length/b,b*4)},extractMeshlet:function(m,g){return n(g>=0&&g<m.meshletCount),h(m,g)}}})();class lg{material;constructor(t){const e=t.getTexture("T_wave_small",!1,fi),i=t.getTexture("T_wave_big",!1,fi),a=t.getTexture("T_foam",!1,fi),n=Array.from({length:9},()=>new Ut(9e4,0,1,0)),r=Array.from({length:9},()=>new Ut(4,55,5.7,4.4)),o=Array.from({length:8},()=>new Ut(9e5,0,1,0)),c=Array.from({length:14},()=>new Ut(0,0,0,0));this.material=new _e({uniforms:{uWaveSmall:{value:e},uWaveBig:{value:i},uFoam:{value:a},uTime:{value:0},uSpeed:{value:0},uCurve:{value:0},uCurrent:{value:.9},uFaza:{value:0},uFata:{value:169.5},uLat:{value:11.1},uAfund:{value:1},uFataDoi:{value:9999},uLatDoi:{value:11.1},uLad:{value:0},uLadDoi:{value:0},uHA:{value:new Ut(0,0,0,0)},uHB:{value:new Ut(0,0,0,0)},uHC:{value:new Ut(0,0,0,0)},uHD:{value:new Ut(0,0,0,0)},uN:{value:n},uQ:{value:r},uG:{value:o},uShipOrigin:{value:new Ct(0,0)},uShipDir:{value:new Ct(1,0)},uSunDir:{value:new D(-.62,.52,.62).normalize()},uSunColor:{value:new dt(16774365)},uSkyHorizon:{value:new dt(13821174)},uSkyZenith:{value:new dt(4160452)},uFogColor:{value:new dt(13622760)},uFogDensity:{value:13e-5},uNight:{value:0},uNightLamps:{value:c},uSearchOrigin:{value:new D(0,10,0)},uSearchDir:{value:new D(1,-.05,0)},uSearchOn:{value:0}},vertexShader:`
        uniform float uTime, uSpeed, uCurve, uCurrent, uFaza;
        uniform float uFata, uLat, uAfund, uFataDoi, uLatDoi, uLad, uLadDoi;
        uniform vec4 uHA, uHB, uHC, uHD;
        uniform vec2 uShipOrigin, uShipDir;

        varying vec3 vWorldPos;
        varying vec2 vLocalP;
        varying float vCamDist;

        float sstep(float a, float b, float x) {
          float t = clamp((x - a) / (b - a), 0.0, 1.0);
          return t * t * (3.0 - 2.0 * t);
        }
        float e2(float a) { return exp(-a * a); }
        float g4(vec4 a, vec4 b, int i) {
          if (i == 0) return a.x; if (i == 1) return a.y; if (i == 2) return a.z; if (i == 3) return a.w;
          if (i == 4) return b.x; if (i == 5) return b.y; if (i == 6) return b.z; return b.w;
        }
        float pw(float q, float y) {
          float t = q / (max(uSpeed, 0.0) + 0.9) / 5.0;
          float idx = t < uFaza ? t / max(uFaza, 0.001) : t - uFaza + 1.0;
          idx = clamp(idx, 0.0, 6.99);
          int k = int(floor(idx));
          float f = idx - float(k);
          float pA = mix(g4(uHA, uHB, k), g4(uHA, uHB, k + 1), f);
          float pB = mix(g4(uHC, uHD, k), g4(uHC, uHD, k + 1), f);
          return mix(pA, pB, sstep(-1.4 - 0.07 * q, 1.4 + 0.07 * q, y));
        }
        float ast(vec2 p) {
          return clamp(-1.3 * mix(uHA.x, uHC.x, sstep(-2.0, 2.0, p.y)), 0.0, 1.0)
            * exp(-pow(max(abs(p.x + 12.0) - 7.0, 0.0) / 6.5, 2.0))
            * exp(-pow(max(abs(p.y) - 7.2, 0.0) / 2.4, 2.0));
        }
        float waveH(vec2 p) {
          float s = max(uSpeed, 0.0) / 3.4;
          float S = min(s * s, 1.7) * uAfund;
          float b = -17.2 - p.x;
          float q = max(b, 0.0);
          float on = sstep(-0.3, 2.5, b);
          float y = p.y - 0.5 * uCurve * q * q;
          float ay = abs(y);
          float halfW = 3.6 + 0.11 * q;
          float jet = exp(-pow(ay / halfW, 4.0));
          float tb = 0.5 * sin(p.x * 1.9 + uTime * 3.1 + 2.0 * sin(y * 1.3 + uTime * 2.2))
                   + 0.5 * sin(y * 2.4 - uTime * 2.6 + 1.7 * sin(p.x * 0.9 - uTime * 1.7));
          float P = clamp(pw(q, y) * 1.15, 0.0, 1.0);
          float z = P * on * jet * exp(-q / 34.0) * (0.17 * tb + 0.26 * e2((b - 5.0) / 5.0)) + ast(p) * (0.16 * tb + 0.05);
          float env = e2((ay - 5.6 - 0.34 * q) / (1.8 + 0.07 * q)) * exp(-q / 130.0) * on;
          z += S * 0.20 * env * sin((ay + q * 0.62) * 1.25);
          z += S * 0.09 * on * exp(-q / 90.0) * cos(q * 0.85) * e2(y / (4.0 + 0.3 * q));
          float f = uFata + 2.5 - p.x;
          float fp = max(f, 0.0);
          float yb = abs(p.y - uLadDoi - 0.5 * uCurve * max(-17.0 - p.x, 0.0) * max(-17.0 - p.x, 0.0));
          z += S * 0.30 * e2((yb - uLatDoi + 1.1 - 0.30 * fp) / (1.6 + 0.035 * fp)) * exp(-fp / 120.0) * sstep(0.0, 6.0, f) * cos((yb + 0.6 * f) * 0.95);
          z += S * 0.34 * e2((p.x - uFata - 2.0) / 2.2) * exp(-pow(abs(p.y - uLadDoi) / max(uLatDoi - 0.6, 0.5), 6.0));
          return z;
        }
        float sea(vec2 q) {
          return 0.5 * (
            0.034 * sin(dot(q, vec2(0.52, 0.17)) + uTime * 2.32) +
            0.028 * sin(dot(q, vec2(0.76, -0.33)) + uTime * 2.85 + 1.3) +
            0.021 * sin(dot(q, vec2(1.05, 0.67)) + uTime * 3.49 + 4.0) +
            0.014 * sin(dot(q, vec2(1.83, -0.41)) + uTime * 4.29 + 2.1)
          );
        }

        void main() {
          vec3 pos = position;
          vec4 wp0 = modelMatrix * vec4(pos, 1.0);
          // Exact ship-frame (fwd, stbd) in UE metres — works for both water.glb and distant water meshes
          vec2 dShip = vec2(wp0.x, wp0.z) - uShipOrigin;
          vec2 p = vec2(dot(dShip, uShipDir), dShip.y * uShipDir.x - dShip.x * uShipDir.y);
          vec2 wFlow = vec2(wp0.x, wp0.z) - vec2(uCurrent * uTime, 0.0);
          float dz = waveH(p) * sstep(420.0, 300.0, length(p))
                   + sea(wFlow) * sstep(80.0, 55.0, abs(p.y)) * sstep(260.0, 200.0, abs(p.x - 70.0));
          pos.y += dz;
          vec4 wp = modelMatrix * vec4(pos, 1.0);
          vWorldPos = wp.xyz;
          vLocalP = p;
          vCamDist = length(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        precision highp float;
        uniform sampler2D uWaveSmall;
        uniform sampler2D uWaveBig;
        uniform sampler2D uFoam;
        uniform float uTime, uSpeed, uCurve, uCurrent, uFaza;
        uniform float uFata, uLat, uAfund, uFataDoi, uLatDoi, uLad, uLadDoi;
        uniform vec4 uHA, uHB, uHC, uHD;
        uniform vec4 uN[9];
        uniform vec4 uQ[9];
        uniform vec4 uG[8];
        uniform vec2 uShipOrigin, uShipDir;
        uniform vec3 uSunDir, uSunColor, uSkyHorizon, uSkyZenith, uFogColor;
        uniform float uFogDensity, uNight;
        uniform vec4 uNightLamps[14];
        uniform vec3 uSearchOrigin, uSearchDir;
        uniform float uSearchOn;

        varying vec3 vWorldPos;
        varying vec2 vLocalP;
        varying float vCamDist;

        float sstep(float a, float b, float x) {
          float t = clamp((x - a) / (b - a), 0.0, 1.0);
          return t * t * (3.0 - 2.0 * t);
        }
        float e2(float a) { return exp(-a * a); }

        float g4(vec4 a, vec4 b, int i) {
          if (i == 0) return a.x; if (i == 1) return a.y; if (i == 2) return a.z; if (i == 3) return a.w;
          if (i == 4) return b.x; if (i == 5) return b.y; if (i == 6) return b.z; return b.w;
        }

        float pw(float q, float y) {
          float t = q / (max(uSpeed, 0.0) + 0.9) / 5.0;
          float idx = t < uFaza ? t / max(uFaza, 0.001) : t - uFaza + 1.0;
          idx = clamp(idx, 0.0, 6.99);
          int k = int(floor(idx));
          float f = idx - float(k);
          float pA = mix(g4(uHA, uHB, k), g4(uHA, uHB, k + 1), f);
          float pB = mix(g4(uHC, uHD, k), g4(uHC, uHD, k + 1), f);
          return mix(pA, pB, sstep(-1.4 - 0.07 * q, 1.4 + 0.07 * q, y));
        }

        float ast(vec2 p) {
          return clamp(-1.3 * mix(uHA.x, uHC.x, sstep(-2.0, 2.0, p.y)), 0.0, 1.0)
            * exp(-pow(max(abs(p.x + 12.0) - 7.0, 0.0) / 6.5, 2.0))
            * exp(-pow(max(abs(p.y) - 7.2, 0.0) / 2.4, 2.0));
        }

        vec2 ownFoam(vec2 p, float tu) {
          float s = max(uSpeed, 0.0) / 3.4;
          float S = min(s * s, 1.7) * uAfund;
          float b = -17.2 - p.x;
          float q = max(b, 0.0);
          float on = sstep(-0.3, 2.5, b);
          float y = p.y - 0.5 * uCurve * q * q;
          float ay = abs(y);
          float halfW = 3.6 + 0.11 * q;
          float jet = exp(-pow(ay / halfW, 4.0));
          float pVal = clamp(pw(q, y) * 1.35, 0.0, 1.0);
          float w = on * jet * (0.96 * exp(-q / 38.0) + 0.42 * exp(-q / 170.0)) * (0.88 + 0.70 * tu) * pVal;
          w += ast(p) * (0.62 + 1.0 * tu);
          w += S * 0.22 * e2((ay - 5.6 - 0.34 * q) / (1.8 + 0.07 * q)) * exp(-q / 40.0) * on * max(tu + 0.15, 0.0);

          float a = abs(p.y);
          float ab = abs(p.y - (p.x < 17.0 ? 0.0 : (p.x < uFataDoi && uFataDoi < uFata - 5.0 ? uLad : uLadDoi)));
          float side = p.x < 17.0 ? 5.55 : (p.x < uFataDoi && uFataDoi < uFata - 5.0 ? uLat : uLatDoi);
          if (p.x > -17.5 && p.x < uFata - 1.5) {
            w += S * exp(-max(ab - side, 0.0) / 0.55) * max(0.24 + 0.9 * tu, 0.0);
          }

          float f = uFata + 2.5 - p.x;
          float fp = max(f, 0.0);
          float ad = abs(p.y - uLadDoi);
          float ac = abs(p.y - uLad);
          w += S * 0.40 * e2((ad - uLatDoi + 1.1 - 0.30 * fp) / (1.6 + 0.035 * fp)) * exp(-fp / 45.0) * sstep(0.0, 6.0, f) * max(tu + 0.2, 0.0);
          w += S * 0.9 * e2((p.x - uFata - 1.7) / 1.1) * exp(-pow(ad / max(uLatDoi - 0.5, 0.5), 8.0)) * (0.5 + tu);

          if (uFataDoi < uFata - 5.0) {
            float g = uFataDoi + 2.5 - p.x;
            float gp = max(g, 0.0);
            w += S * 0.34 * e2((ac - uLat + 1.1 - 0.30 * gp) / (1.6 + 0.035 * gp)) * exp(-gp / 45.0) * sstep(0.0, 6.0, g) * max(tu + 0.2, 0.0);
            w += S * 0.8 * e2((p.x - uFataDoi - 1.7) / 1.1) * sstep(uLatDoi - 0.3, uLatDoi + 0.5, ad) * sstep(uLat + 0.4, uLat - 0.6, ac) * (0.5 + tu);
          }

          float L = 17.0 - p.x;
          float al = sstep(-1.0, 5.0, L) * sstep(0.0, 12.0, 40.0 - L);
          float cr = 5.9 + 0.045 * max(L, 0.0) + 0.25 * sin(L * 0.55);
          w += S * al * e2((a - cr - 0.35) / 0.42) * (0.42 + 0.9 * tu);

          float c = 17.5 - p.x;
          w += S * step(20.0, uFata) * 0.55 * sstep(0.0, 2.0, c) * exp(-max(c, 0.0) / 13.0) * e2((a - 8.4) / 2.6) * (0.45 + tu);

          return vec2(max(w, 0.0), max(on * jet * exp(-q / 120.0) * clamp(pw(q, y), 0.0, 1.0), ast(p)));
        }

        float otherFoam(vec2 w0, vec4 N, vec4 M, float tu) {
          vec2 d = w0 - N.xy;
          vec2 p = vec2(dot(d, N.zw), dot(d, vec2(-N.w, N.z)));
          if (p.x >= M.y + 6.0 || p.x <= -M.y - 360.0 || abs(p.y) >= M.z + 12.0 + 0.36 * (M.y - p.x)) return 0.0;
          float v = M.x;
          float b = -M.y - p.x;
          float q = max(b, 0.0);
          float on = sstep(-0.3, 1.5, b);
          float ay = abs(p.y);
          float s = min(v * v / 11.5, 1.6);
          float big = pow(clamp(M.z / 6.0, 0.0, 1.0), 0.45);
          float w = on * exp(-pow(ay / (M.w + 0.07 * q), 4.0)) * (0.92 * exp(-q / (9.0 * v)) + 0.40 * exp(-q / (42.0 * v))) * (0.86 + 0.7 * tu);
          float f = M.y - p.x;
          float fp = max(f, 0.0);
          float hb = M.z * pow(clamp(fp / (3.2 * M.z), 0.0, 1.0), 0.6);
          if (b < 0.0 && f > 0.0) {
            w += s * exp(-max(ay - hb, 0.0) / (0.55 * big + 0.1)) * max(0.30 + 0.9 * tu, 0.0);
          }
          w += 0.42 * s * e2((ay - M.z * 0.9 - 0.31 * fp) / (1.0 * big + 0.4 + 0.034 * fp)) * exp(-fp / (11.0 * v)) * sstep(0.0, 4.0 * big, f) * max(tu + 0.25, 0.0);
          return max(w, 0.0);
        }

        void main() {
          vec2 w0 = vec2(vWorldPos.x, vWorldPos.z);

          // Barge hold cutout: keep interior of player barges 100% dry
          for (int i = 0; i < 8; i++) {
            vec2 d = w0 - uG[i].xy;
            float bx = dot(d, uG[i].zw);
            float by = d.y * uG[i].z - d.x * uG[i].w;
            if (bx > -32.7 && bx < 29.7 && abs(by) < 4.62) {
              discard;
            }
          }

          vec2 sd = w0 - uShipOrigin;
          vec2 p = vec2(dot(sd, uShipDir), dot(sd, vec2(-uShipDir.y, uShipDir.x)));

          vec2 wp = w0 - vec2(uCurrent * uTime, 0.0);
          vec3 fs = texture2D(uFoam, wp / 8.0).rgb;
          vec3 fb = texture2D(uFoam, wp / 23.7 + 0.31).rgb;
          vec3 fl = texture2D(uFoam, wp / 310.0 + 0.17).rgb;
          float tu = (fb.r - 0.35) * 0.9 + (fb.b - 0.5) * 0.9;

          vec2 fm = ownFoam(p, tu);

          // 4 bridge pier wakes
          for (int i = 0; i < 4; i++) {
            float yy = (i < 2 ? 43.0 : 203.0) * (mod(float(i), 2.0) > 0.5 ? -1.0 : 1.0);
            float u = w0.x + 7.3;
            float v = w0.y + 137.0 - yy;
            fm.x += 0.55 * e2((abs(v) - 3.8 - 0.05 * max(u, 0.0)) / 0.5) * sstep(-1.5, 0.5, u) * exp(-max(u - 12.0, 0.0) / 14.0) * (0.6 + tu)
                  + 0.5 * e2((u + 0.5) / 0.5) * step(abs(v), 3.8);
          }

          // 9 river traffic vessel wakes
          for (int i = 0; i < 9; i++) {
            fm.x += otherFoam(w0, uN[i], uQ[i], tu);
          }

          vec3 ff = texture2D(uFoam, vec2(wp.y, -wp.x) / 2.6 + 0.5).rgb;
          float nf = clamp(1.4 - vCamDist / 110.0, 0.0, 1.0);
          float foamMask = clamp((fm.x * 1.55 + (fs.r * 0.62 + fs.g * 0.30 + fb.r * 0.25) + (ff.r * 0.5 + ff.g * 0.5 - 0.45) * 0.55 * nf - 0.92) / 0.30, 0.0, 1.0) * sstep(0.02, 0.16, fm.x);

          // Multi-layer wave normals
          float T = uTime;
          vec2 a = texture2D(uWaveSmall, wp / 9.0 + vec2(0.055, 0.012) * T).xy * 2.0 - 1.0;
          vec2 b = texture2D(uWaveSmall, vec2(wp.y, -wp.x) / 14.3 + vec2(0.031, -0.024) * T).xy * 2.0 - 1.0;
          vec2 s2 = vec2(-b.y, b.x);
          vec2 c = texture2D(uWaveBig, wp / 61.0 + vec2(0.021, 0.004) * T).xy * 2.0 - 1.0;
          vec2 d = texture2D(uWaveBig, vec2(wp.x * 0.82 - wp.y * 0.57, wp.x * 0.57 + wp.y * 0.82) / 173.0 + vec2(0.009, -0.003) * T).xy * 2.0 - 1.0;
          vec2 m1 = texture2D(uWaveSmall, wp / 3.3 + vec2(0.12, 0.03) * T).xy * 2.0 - 1.0;
          float patchF = mix(0.45, 1.15, sstep(0.38, 0.62, fl.b));
          float churn = fm.y;
          vec2 grad = ((a * 0.62 + s2 * 0.55) * patchF * (1.0 + 1.3 * churn) + (c * 0.52 + d * 0.35) * mix(0.8, 1.1, patchF));
          grad += m1 * 0.55 * clamp(1.5 - vCamDist / 260.0, 0.0, 1.0) * mix(0.55, 1.15, patchF);
          grad *= (1.0 - 0.55 * foamMask) * mix(0.46, 0.22, clamp(vCamDist / 500.0, 0.0, 1.0));
          grad += foamMask * (vec2(fs.g, fract(fs.g * 7.3)) - 0.5) * 0.35;

          vec3 N = normalize(vec3(grad.x, 1.0, grad.y));
          vec3 V = normalize(cameraPosition - vWorldPos);
          float NdotV = max(dot(N, V), 0.001);
          // Micro-roughness capped daytime Fresnel so distant Danube stays rich olive-emerald (ecran.jpg / subpod.jpg)
          float fresnel = mix(0.025 + 0.48 * pow(1.0 - NdotV, 4.2), 0.03 + 0.78 * pow(1.0 - NdotV, 4.5), uNight);

          // Authentic summer Danube olive-emerald water scattering (linear RGB)
          vec3 waterDeep = mix(vec3(0.040, 0.095, 0.056), vec3(0.070, 0.134, 0.080), sstep(0.32, 0.68, fl.b));
          waterDeep *= (1.0 + 0.72 * clamp(churn * 0.7 + fm.x * 0.35, 0.0, 1.0));
          waterDeep *= mix(1.0, 0.055, uNight);

          // Sky + bright cloud reflection
          vec3 R = reflect(-V, N);
          float skyGrad = sstep(0.0, 0.48, max(R.y, 0.0));
          vec3 skyRefl = mix(uSkyHorizon, uSkyZenith, skyGrad);

          // Crisp sun / moon specular glint
          vec3 H = normalize(uSunDir + V);
          float specPower = mix(220.0, 24.0, foamMask);
          float spec = pow(max(dot(N, H), 0.0), specPower) * mix(2.6, 0.24, uNight) * (1.0 - foamMask * 0.75);
          float broadSpec = pow(max(dot(N, H), 0.0), 22.0) * mix(0.24, 0.03, uNight);

          vec3 col = mix(waterDeep, skyRefl, fresnel * mix(0.84, 0.72, uNight)) + uSunColor * (spec + broadSpec);

          // Night shimmering shore-lamp reflections & bow searchlight cone on water ripples (noapte.jpg)
          if (uNight > 0.5) {
            vec3 lampGlint = vec3(0.0);
            for (int i = 0; i < 14; i++) {
              float pwL = uNightLamps[i].w;
              if (abs(pwL) < 0.01) continue;
              vec3 lPos = vec3(uNightLamps[i].x, uNightLamps[i].z, uNightLamps[i].y);
              vec3 toL = lPos - vWorldPos;
              float distL = length(toL);
              vec3 Ldir = toL / max(distL, 0.1);
              vec3 Hn = normalize(Ldir + V);
              float att = clamp(1.0 / (1.0 + distL * distL * 0.00018), 0.0, 1.0);
              float streak = pow(max(dot(N, Hn), 0.0), 42.0) * 1.45 + pow(max(dot(N, Hn), 0.0), 10.0) * 0.14;
              vec3 lCol = pwL > 0.0 ? vec3(1.0, 0.62, 0.24) : vec3(0.85, 0.92, 1.0);
              lampGlint += lCol * streak * att * min(abs(pwL) * 0.045, 2.2);
            }
            if (uSearchOn > 0.5) {
              vec3 toP = vWorldPos - uSearchOrigin;
              float dS = length(toP);
              vec3 dSn = toP / max(dS, 0.1);
              float cone = sstep(0.92, 0.985, dot(dSn, uSearchDir)) * exp(-dS / 220.0);
              vec3 Hn = normalize(-dSn + V);
              float spS = 0.25 + 1.8 * pow(max(dot(N, Hn), 0.0), 28.0);
              lampGlint += vec3(0.92, 0.96, 1.0) * cone * spS * 0.85;
            }
            col += lampGlint * (1.0 - foamMask * 0.45);
          }

          // Bright white churning foam (subpod.jpg)
          vec3 foamCol = vec3(0.86, 0.89, 0.84) * mix(0.76, 1.08, fs.g) * mix(1.0, 0.16, uNight);
          col = mix(col, foamCol, foamMask);

          // Atmospheric distance fog (outputs linear HDR directly to EffectComposer OutputPass!)
          float fogFactor = 1.0 - exp(-pow(vCamDist * uFogDensity, 1.5));
          col = mix(col, uFogColor, clamp(fogFactor, 0.0, 0.92));

          gl_FragColor = vec4(col, 1.0);
        }
      `})}update(t,e,i,a,n,r,o){const c=this.material.uniforms;c.uTime.value=t.Ceas,c.uSpeed.value=Math.max(t.U,0),c.uCurve.value=t.R/Math.max(t.U,1),c.uFaza.value=t.HistT/5,c.uFata.value=t.Lf,c.uLat.value=t.Bl,c.uAfund.value=t.Nl>.5?.55+.45*t.Inc:.7;const h=t.RwM,l=h>0?h-1:0;t.BuA>.5&&t.Nl>.5?(c.uFataDoi.value=92.7+76.8*l,c.uLat.value=(t.RwB[l]-t.RwA[l])*.5,c.uLad.value=(t.RwB[l]+t.RwA[l])*.5,c.uLatDoi.value=(t.RwB[h]-t.RwA[h])*.5,c.uLadDoi.value=(t.RwB[h]+t.RwA[h])*.5):(c.uFataDoi.value=9999,c.uLatDoi.value=t.Bl,c.uLadDoi.value=t.Yl,c.uLad.value=t.Yl),c.uHA.value.set(t.PwB,t.HB[0],t.HB[1],t.HB[2]),c.uHB.value.set(t.HB[3],t.HB[4],t.HB[5],t.HB[6]),c.uHC.value.set(t.PwT,t.HT[0],t.HT[1],t.HT[2]),c.uHD.value.set(t.HT[3],t.HT[4],t.HT[5],t.HT[6]);const d=Math.cos(t.Psi),f=Math.sin(t.Psi),p=t.Xc-t.Xm*d,m=t.Yc-t.Xm*f;c.uShipOrigin.value.set(p,m),c.uShipDir.value.set(d,f);const g=c.uN.value,b=c.uQ.value;for(let v=0;v<9;v++)g[v].set(t.NavX[v],t.NavY[v],Math.cos(t.NavU[v]),Math.sin(t.NavU[v])),b[v].set(Math.max(t.NavV[v]-.95*t.NavD[v],.15),t.NavL[v],t.NavB[v],t.NavP[v]);const u=c.uG.value;for(let v=0;v<8;v++)if(v+.5>=t.NrB)u[v].set(9e5,0,1,0);else if(t.BgL[v]>.5){const x=55.55+76.8*t.BgN[v]+t.BgE[v],y=t.BgQ[v]+t.BgF[v],w=t.Psi+Math.PI*t.BgH[v]+t.BgG[v];u[v].set(p+x*d-y*f,m+x*f+y*d,Math.cos(w),Math.sin(w))}else u[v].set(t.BgX[v],t.BgY[v],Math.cos(t.BgU[v]),Math.sin(t.BgU[v]));c.uSunDir.value.copy(e).normalize(),c.uNight.value=i;const M=c.uNightLamps.value;if(i>.5&&a){for(let v=0;v<14;v++){const x=a[v];if(x&&x.visible&&x.intensity>.1){const y=x.color.r>x.color.b+.05;M[v].set(x.position.x,x.position.z,x.position.y,y?x.intensity:-x.intensity)}else M[v].set(0,0,0,0)}c.uSearchOn.value=o?1:0,n&&c.uSearchOrigin.value.copy(n),r&&c.uSearchDir.value.copy(r).normalize()}else{for(let v=0;v<14;v++)M[v].set(0,0,0,0);c.uSearchOn.value=0}i>.5?(c.uSunColor.value.setRGB(.28,.36,.52,Ht),c.uSkyHorizon.value.setRGB(.014,.024,.045,Ht),c.uSkyZenith.value.setRGB(.004,.008,.018,Ht),c.uFogColor.value.setRGB(.008,.014,.026,Ht),c.uFogDensity.value=24e-5):(c.uSunColor.value.setRGB(1,.92,.78,Ht),c.uSkyHorizon.value.setRGB(.62,.75,.88,Ht),c.uSkyZenith.value.setRGB(.09,.28,.68,Ht),c.uFogColor.value.setRGB(.62,.72,.8,Ht),c.uFogDensity.value=13e-5)}}class dg{material;constructor(t){const e=t.getTexture("T_foam",!1,fi);this.material=new _e({transparent:!0,depthWrite:!1,side:xe,uniforms:{uFoam:{value:e},uTime:{value:0},uCl:{value:0},uAl:{value:1},uPf:{value:0},uPB:{value:new Ut(.6,.6,.6,.6)},uPT:{value:new Ut(.6,.6,.6,.6)},uVant:{value:new Ut(-.6,1.3,.6,.6)},uNight:{value:0}},vertexShader:`
        attribute vec2 uv1;
        uniform float uTime, uCl, uAl, uPf;
        uniform vec4 uPB, uPT, uVant;

        varying vec2 vU0;
        varying vec2 vU1;
        varying float vAge;
        varying float vP;
        varying float vSd;
        varying float vSt;
        varying float vCamDist;

        float sh(float p) { return fract(sin(p * 91.37) * 43758.5453); }

        float getPw(vec4 PW, float lastV, float q) {
          int k = min(int(floor(q)), 3);
          float a = k == 0 ? PW.x : (k == 1 ? PW.y : (k == 2 ? PW.z : PW.w));
          float b = k == 0 ? PW.y : (k == 1 ? PW.z : (k == 2 ? PW.w : lastV));
          return mix(a, b, clamp(q - float(k), 0.0, 1.0));
        }

        void main() {
          vU0 = uv;
          vU1 = uv1;

          float C = mix(uTime, uCl, uAl);
          float st = step(1.5, uv1.x);
          float L = mix(11.0, 2.6, st);
          float t = C / L + fract(uv1.x);
          float a = fract(t) * L;
          float sd = floor(t) * 0.137 + fract(uv1.x) * 7.31 + floor(uv1.y) * 3.7;
          int id = int(floor(uv1.y));

          vec4 PW = id < 2 ? uPB : uPT;
          float lastV = id < 2 ? uVant.z : uVant.w;
          float q = a / 2.75;
          q = q < uPf ? q / max(uPf, 0.001) : q - uPf + 1.0;
          float p = getPw(PW, lastV, max(q, 0.0));

          vAge = a;
          vP = p;
          vSd = sd;
          vSt = st;

          // World-space origin of this funnel vertex in Three.js (x=UE_X, y=UE_Z_up, z=UE_Y)
          vec4 baseWP = modelMatrix * vec4(position, 1.0);

          // Displacement in UE metres: dUe = (Vx*a, Vy*a, upward)
          vec3 dUe = vec3(
            uVant.xy * a,
            (1.0 + 1.7 * clamp(p, 0.0, 1.0)) * (1.0 - exp(-a / 0.8)) + 0.30 * a
          );
          float wob = 0.10 * a + 0.05;
          dUe += wob * vec3(
            sin(sd * 5.0 + a * 1.1),
            sin(sd * 9.0 + a * 0.9 + 1.0),
            0.7 * sin(sd * 13.0 + a * 1.3 + 2.0)
          );
          vec3 dThree = vec3(dUe.x, dUe.z, dUe.y);
          float r = (0.20 + 0.50 * pow(max(a, 0.001), 0.80)) * (0.8 + 0.45 * sh(sd + 0.3));

          vec3 P = baseWP.xyz + dThree;
          vec3 zAxis = normalize(cameraPosition - P);
          vec3 xAxis = normalize(cross(vec3(0.0, 1.0, 0.0), zAxis));
          vec3 yAxis = cross(zAxis, xAxis);

          vec2 c = (uv - 0.5) * 2.0;
          float g = 6.283185 * sh(sd) + a * (sh(sd + 0.7) - 0.5) * 0.7;
          c = vec2(c.x * cos(g) - c.y * sin(g), c.x * sin(g) + c.y * cos(g));

          vec3 finalWP = P + (xAxis * c.x + yAxis * c.y) * r;
          vCamDist = length(cameraPosition - finalWP);
          gl_Position = projectionMatrix * viewMatrix * vec4(finalWP, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        uniform sampler2D uFoam;
        uniform float uNight;

        varying vec2 vU0;
        varying vec2 vU1;
        varying float vAge;
        varying float vP;
        varying float vSd;
        varying float vSt;
        varying float vCamDist;

        float sstep(float a, float b, float x) {
          float t = clamp((x - a) / (b - a), 0.0, 1.0);
          return t * t * (3.0 - 2.0 * t);
        }
        float sh(float p) { return fract(sin(p * 91.37) * 43758.5453); }

        void main() {
          vec2 c = (vU0 - 0.5) * 2.0;
          float d = length(c);
          if (d > 1.0) discard;

          vec3 f = texture2D(uFoam, vU0 * 0.33 + vec2(sh(vSd + 0.11), sh(vSd + 0.21))).rgb;
          vec3 g = texture2D(uFoam, vU0 * 0.11 + vec2(sh(vSd + 0.31), sh(vSd + 0.41)) + vAge * 0.004).rgb;
          float nv = clamp(0.5 * f.b + 0.25 * f.r + 0.55 * g.b + 0.1, 0.0, 1.0);
          float b = clamp((1.0 - d) * 1.5, 0.0, 1.0) * sstep(0.12, 0.75, nv + 0.55 * (1.0 - d) - 0.18);
          float fade = vSt > 0.5
            ? sstep(0.0, 0.05, vAge) * sstep(2.6, 1.0, vAge)
            : sstep(0.7, 1.9, vAge) * sstep(11.0, 4.0, vAge);
          float alpha = clamp(b * fade * clamp(0.16 + 1.05 * vP, 0.0, 1.0) * mix(0.62, 0.16, clamp(vAge / 7.0, 0.0, 1.0)) * clamp((vCamDist - 1.2) / 3.5, 0.0, 1.0), 0.0, 1.0);
          if (alpha < 0.005) discard;

          // Warm diesel exhaust color (bright sunlit grey-brown by day; warmly lit by mast/deck lamps near funnel at night!)
          vec3 dayCol = mix(vec3(0.24, 0.225, 0.205), vec3(0.045, 0.040, 0.036), clamp(vP * 0.85 - 0.05, 0.0, 1.0)) * mix(1.0, 1.6, clamp(vAge / 9.0, 0.0, 1.0));
          vec3 nightGlow = vec3(0.46, 0.27, 0.11) * exp(-vAge * 0.15) + vec3(0.025, 0.022, 0.020);
          vec3 col = mix(dayCol, nightGlow, uNight);

          gl_FragColor = vec4(col, alpha);
        }
      `})}applyToMesh(t){t.traverse(e=>{e instanceof le&&(e.material=this.material,e.frustumCulled=!1,e.castShadow=!1,e.receiveShadow=!1,e.renderOrder=3)})}update(t){const e=this.material.uniforms;e.uTime.value=t.RealTime,e.uCl.value=t.Ceas,e.uAl.value=1,e.uPf.value=t.FumT/2.75,e.uPB.value.set(t.FumB,t.FB[0],t.FB[1],t.FB[2]),e.uPT.value.set(t.FumR,t.FT[0],t.FT[1],t.FT[2]),e.uVant.value.set(-.6-t.Vx,1.3-t.Vy,t.FB[3],t.FT[3]),e.uNight.value=t.OraZ>2?1:0}}const ug={uniforms:{tDiffuse:{value:null},uVignette:{value:.18}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    varying vec2 vUv;
    void main() {
      vec4 col = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      float vig = 1.0 - dot(d, d) * uVignette * 1.45;
      col.rgb *= clamp(vig, 0.72, 1.0);
      gl_FragColor = col;
    }
  `},St=Math.PI/180,Ra=-137;function Re(s,t,e){return[s,e,t]}const fg=[["amadeus"],["mercur","mercur308","petleshkov","wien"],["salupa0"],["salupa1"],["marfar","rubiships"],["tanc"],["rovinari","koros","toro","mercur208"],["remorcher","kalocsa"],["vasil"]],pg=[0,1,2,3,0,2,2,3],mg=[[55.55,5.56],[55.55,-5.56],[132.35,5.56],[132.35,-5.56],[55.55,5.56],[132.35,5.56],[132.35,5.56],[132.35,-5.56]],bg=["cargo_coal","cargo_coal","cargo_ore","cargo_ore","cargo_coal","cargo_ore","cargo_coal","cargo_coal"],gg={car1:"auto_logan",car2:"auto_octavia",car3:"auto_d1310",car4:"auto_suv"},nh=["rosu","argint","albastru","alb","negru","verde"],vg=[[-4429.8,-403.3,-43.1,9],[-4575.03,-413.08,239.93,10.2]];class xg{renderer;scene;camera;mats;water;smoke;loader=new x0;glbCache=new Map;composer;bloomPass;lastShadowD=-1;tmpSearchPos=new D;tmpSearchTgt=new D;tmpSearchDir=new D;sunLight;hemiLight;ambientLight;skyMat;skyDome;envDayTex;envNightTex;lumCab;lumD1;lumD2;lumPupa;lumPunte;lumProva;lumFar;lumFarTarget=new re;shoreLightPool=[];shoreLightTimer=0;convoyRoot=new Mt;corpGroup=new Mt;navaGroup=new Mt;cabinaGroup=new Mt;cabSpateGroup=new Mt;cabExtGroup=new Mt;timOmGroup=new Mt;manetaGroup=new Mt;geamuriGroup=new Mt;scurgeriGroup=new Mt;radarMeshGroup=new Mt;bazaTelB=new Mt;telB=new Mt;bazaTelT=new Mt;telT=new Mt;ancV=new Mt;lantJ=new Mt;lantV=new Mt;vincV=new Mt;cabCdt=new Mt;casR1=new Mt;casR2=new Mt;casD=new Mt;bargeNodes=[];cupNodes=[];lashNodes=[];waterFollow=new Mt;waterFar=new Mt;trafficNodes=[];craneTurrets=[];grabNodes=[];bridgeVehNodes=[];trainRoot=new Mt;trainWheels=[];buoyNodes=[];nightLampGroup=new Mt;nightBlinkingLamps=[];convoyNavLightsGroup=new Mt;lastNight=-1;lastCdtVis=!1;sim;constructor(t,e,i){this.sim=e,this.mats=i,this.loader.setMeshoptDecoder(hg),this.renderer=new u0({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=be,this.renderer.toneMapping=so,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=dh,this.renderer.setClearColor(8959206,1),this.scene=new sc,this.scene.fog=new mo(13622760,12e-5),this.camera=new Fe(50,window.innerWidth/Math.max(window.innerHeight,1),.15,26e3);const a=Math.max(window.innerWidth,1),n=Math.max(window.innerHeight,1),r=Math.min(window.devicePixelRatio||1,2),o=new ii(Math.round(a*r),Math.round(n*r),{type:gi,samples:4});this.composer=new ng(this.renderer,o),this.composer.setPixelRatio(r),this.composer.setSize(a,n),this.composer.addPass(new sg(this.scene,this.camera)),this.bloomPass=new Xa(new Ct(a,n),.2,.55,.9),this.composer.addPass(this.bloomPass),this.composer.addPass(new ll(ug)),this.composer.addPass(new cg);const c=new to(this.renderer);this.envDayTex=this.buildSkyEnvMap(c,!1),this.envNightTex=this.buildSkyEnvMap(c,!0),c.dispose(),this.scene.environment=this.envDayTex,this.scene.environmentIntensity=.52,this.skyMat=new _e({side:De,depthWrite:!1,uniforms:{uHorizon:{value:new dt().setRGB(.62,.75,.88,Ht)},uZenith:{value:new dt().setRGB(.065,.24,.68,Ht)},uSunDir:{value:new D(-.62,.52,.62).normalize()},uSunColor:{value:new dt().setRGB(1,.94,.8,Ht)},uNight:{value:0},uTime:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        precision highp float;
        uniform vec3 uHorizon, uZenith, uSunDir, uSunColor;
        uniform float uNight, uTime;
        varying vec3 vDir;

        float hash2(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
            mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          mat2 m = mat2(0.80, -0.60, 0.60, 0.80);
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = m * p * 2.04 + vec2(13.7, 7.3);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 d = normalize(vDir);
          float h = clamp(d.y, 0.0, 1.0);

          // Rayleigh sky gradient + warm horizon scattering
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.48));
          float haze = exp(-h * 7.5);
          col = mix(col, uHorizon * mix(1.08, 0.9, uNight), haze * 0.55);

          // Sun / Moon glow & crisp disc
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 360.0) * mix(2.2, 0.45, uNight);
          col += uSunColor * pow(sunDot, 12.0) * mix(0.28, 0.04, uNight);

          // Procedural summer cumulus cloud layer (matching UE5 VolumetricCloud in subpod.jpg / ecran.jpg)
          if (d.y > 0.025) {
            vec2 uv = d.xz / (d.y + 0.14) * 1.45 + vec2(uTime * 0.0025, -uTime * 0.0012);
            float c1 = fbm(uv);
            float c2 = fbm(uv * 2.3 + vec2(3.2, -1.7));
            float density = smoothstep(0.43, 0.69, c1 * 0.78 + c2 * 0.25);
            float cloudMask = density * smoothstep(0.025, 0.16, d.y) * (1.0 - 0.35 * smoothstep(0.55, 0.95, d.y));

            // Lit white tops, soft blue-grey undersides
            float sunLit = 0.62 + 0.38 * clamp(c1 * 1.35 - 0.18 + sunDot * 0.45, 0.0, 1.0);
            vec3 cloudDay = mix(vec3(0.38, 0.48, 0.62), vec3(1.0, 0.99, 0.97), sunLit);
            vec3 cloudNight = vec3(0.020, 0.032, 0.056) * (0.7 + 0.5 * sunDot);
            col = mix(col, mix(cloudDay, cloudNight, uNight), cloudMask * mix(0.90, 0.45, uNight));
          }

          // Subtle stars at night
          if (uNight > 0.5 && d.y > 0.08) {
            vec2 sp = floor(d.xz / (d.y + 0.25) * 140.0);
            float st = hash2(sp);
            if (st > 0.9965) {
              col += vec3(0.55, 0.64, 0.85) * ((st - 0.9965) / 0.0035) * smoothstep(0.08, 0.3, d.y);
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyDome=new le(new Pa(12500,32,20),this.skyMat),this.skyDome.frustumCulled=!1,this.scene.add(this.skyDome),this.hemiLight=new uu(10406136,4870716,.46),this.scene.add(this.hemiLight),this.ambientLight=new bu(13623541,.1),this.scene.add(this.ambientLight),this.sunLight=new el(16773332,3.85),this.sunLight.position.set(-620,520,620),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(4096,4096),this.sunLight.shadow.camera.near=40,this.sunLight.shadow.camera.far=2200;const h=96;this.sunLight.shadow.camera.left=-h,this.sunLight.shadow.camera.right=h,this.sunLight.shadow.camera.top=h,this.sunLight.shadow.camera.bottom=-h,this.sunLight.shadow.bias=-25e-5,this.sunLight.shadow.normalBias=.022,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.water=new lg(i),this.smoke=new dg(i),this.lumCab=new Xi(16775920,1.4,9,1.4),this.lumCab.position.set(12.7,7.65,.2),this.corpGroup.add(this.lumCab),this.lumD1=new Xi(16766628,2.6,10,1.3),this.lumD1.position.set(28.05-17.26,5.48,-1.3),this.cabCdt.add(this.lumD1),this.lumD2=new Xi(16766628,2.6,10,1.3),this.lumD2.position.set(29.05-17.26,5.48,-2.75),this.cabCdt.add(this.lumD2),this.lumPupa=new Xi(16759408,0,16,1.4),this.lumPupa.position.set(-9,7.4,0),this.corpGroup.add(this.lumPupa),this.lumPunte=new Xi(16759408,0,14,1.4),this.lumPunte.position.set(3,9.6,0),this.corpGroup.add(this.lumPunte),this.lumProva=new Xi(16759408,0,12,1.4),this.lumProva.position.set(15.5,6.8,0),this.corpGroup.add(this.lumProva),this.lumFar=new tl(15463167,0,380,17*St,.5,.95),this.lumFar.position.set(11.3,10.1,0),this.lumFarTarget.position.set(96,1.4,0),this.corpGroup.add(this.lumFar),this.corpGroup.add(this.lumFarTarget),this.lumFar.target=this.lumFarTarget;for(let l=0;l<14;l++){const d=new Xi(16759408,0,35,1.4);d.visible=!1,this.scene.add(d),this.shoreLightPool.push(d)}if(this.convoyRoot.add(this.corpGroup),this.corpGroup.add(this.navaGroup,this.cabinaGroup,this.cabSpateGroup,this.cabExtGroup,this.timOmGroup,this.manetaGroup,this.geamuriGroup,this.scurgeriGroup,this.radarMeshGroup,this.bazaTelB,this.bazaTelT,this.ancV,this.lantJ,this.lantV,this.vincV,this.cabCdt,this.convoyNavLightsGroup),this.bazaTelB.add(this.telB),this.bazaTelT.add(this.telT),this.cabCdt.add(this.casR1,this.casR2,this.casD),this.cabCdt.visible=!1,this.radarMeshGroup.position.set(12.94,9.17,-.55),this.manetaGroup.position.set(13.485,5.735,.67),this.lantJ.position.set(-15.16,1.38,0),this.lantV.position.set(-17.52,.46,0),this.vincV.position.set(-14,2.2,0),this.applyTelegraphSeat(this.bazaTelB,e.data.telegraf?.BABORD),this.applyTelegraphSeat(this.bazaTelT,e.data.telegraf?.TRIBORD),e.data.caset?.loc?.length===2){const[l,d]=e.data.caset.loc;this.casR1.position.set(l[0]/100,l[2]/100,l[1]/100),this.casR2.position.set(d[0]/100,d[2]/100,d[1]/100);const f=-(e.data.caset.yaw||0)*St,p=(e.data.caset.inclin||0)*St;this.casR1.rotation.set(p,f,0),this.casR2.rotation.set(p,f,0)}if(e.data.combina?.loc){const l=e.data.combina.loc;this.casD.position.set(l[0]/100,l[2]/100,l[1]/100)}this.scene.add(this.convoyRoot),this.scene.add(this.waterFollow),this.scene.add(this.waterFar),this.scene.add(this.nightLampGroup),this.populateShipNavLights(this.convoyNavLightsGroup,"boat"),this.convoyNavLightsGroup.visible=!1;for(let l=0;l<8;l++){const d=new Mt,f=new Mt,p=new Mt,m=new Mt;d.add(f,p,m),d.visible=!1,this.scene.add(d),this.bargeNodes.push({root:d,cargo:f,empty:p,chain:m})}for(let l=0;l<5;l++){const d=new Mt;d.visible=!1,this.corpGroup.add(d),this.cupNodes.push(d)}for(let l=0;l<6;l++){const d=new Mt;d.visible=!1,this.corpGroup.add(d),this.lashNodes.push(d)}for(let l=0;l<9;l++){const d=new Mt,f=new Mt,p=new Mt;p.visible=!1,d.add(f,p),d.visible=!1,this.scene.add(d),this.trafficNodes.push({root:d,hullHolder:f,radar:null,currentModel:"",lightsGroup:p})}this.scene.add(this.trainRoot),this.buildNightLamps()}buildSkyEnvMap(t,e){const i=new sc,a=new _e({side:De,uniforms:{uNight:{value:e?1:0},uSunDir:{value:new D(-.62,.52,.62).normalize()}},vertexShader:`
        varying vec3 vD;
        void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,fragmentShader:`
        precision highp float;
        uniform float uNight;
        uniform vec3 uSunDir;
        varying vec3 vD;
        void main() {
          vec3 d = normalize(vD);
          vec3 skyDay = mix(vec3(0.68, 0.80, 0.94), vec3(0.16, 0.38, 0.76), pow(clamp(d.y, 0.0, 1.0), 0.5));
          vec3 gndDay = mix(vec3(0.24, 0.30, 0.25), vec3(0.14, 0.22, 0.21), clamp(-d.y * 2.0, 0.0, 1.0));
          vec3 dayC = d.y >= 0.0 ? skyDay : mix(vec3(0.55, 0.66, 0.76), gndDay, clamp(-d.y * 3.0, 0.0, 1.0));
          dayC += vec3(1.8, 1.65, 1.35) * pow(max(dot(d, uSunDir), 0.0), 48.0);

          vec3 skyNight = mix(vec3(0.025, 0.045, 0.085), vec3(0.008, 0.015, 0.032), pow(clamp(d.y, 0.0, 1.0), 0.5));
          vec3 gndNight = vec3(0.014, 0.018, 0.024);
          vec3 nightC = d.y >= 0.0 ? skyNight : gndNight;
          nightC += vec3(0.12, 0.16, 0.24) * pow(max(dot(d, uSunDir), 0.0), 32.0);

          gl_FragColor = vec4(mix(dayC, nightC, uNight), 1.0);
        }
      `}),n=new le(new Pa(50,24,16),a);i.add(n);const r=t.fromScene(i,.04);return n.geometry.dispose(),a.dispose(),r.texture}populateShipNavLights(t,e){t.clear();const i=this.sim.data.noapte?.nave?.[e],a=new Pa(.24,8,6),n=(r,o,c,h)=>{const l=new le(a,new Oe({color:h}));l.position.set(r,c,o),t.add(l)};if(i){const[r,o,c]=i.sus;n(r,o,c+.15,15923199),n(r,o,c-1.1,15923199);const[h,l,d]=i.bord;n(h,-l-.1,d,16720404),n(h,l+.1,d,1638220);const[f,p,m]=i.pupa;n(f,p,m,15923199)}else n(6,-3.5,5.5,16720404),n(6,3.5,5.5,1638220),n(0,0,8.5,15923199)}applyTelegraphSeat(t,e){if(e&&(t.position.set(e.loc[0]/100,e.loc[2]/100,e.loc[1]/100),t.scale.setScalar(e.scale||1),e.ax&&e.ax.length===3)){const[i,a,n]=e.ax,r=new D(i[0],i[2],i[1]).normalize(),o=new D(n[0],n[2],n[1]).normalize(),c=new D(a[0],a[2],a[1]).normalize(),h=new It().makeBasis(r,o,c);t.quaternion.setFromRotationMatrix(h)}}loadRawModel(t){let e=this.glbCache.get(t);return e||(e=new Promise(i=>{this.loader.load(`assets/models/${t}.glb`,a=>{a.scene.updateMatrixWorld(!0);const n=[];a.scene.traverse(c=>{c instanceof le&&c.geometry&&n.push({mesh:c,mat:c.matrixWorld.clone()})}),a.scene.traverse(c=>{c.position.set(0,0,0),c.rotation.set(0,0,0),c.scale.set(1,1,1),c.updateMatrix()});const r=new It,o=new Set;for(const{mesh:c,mat:h}of n){const l=c.geometry;if(!o.has(l)){o.add(l);for(const d of["position","normal"]){const f=l.getAttribute(d);if(f&&(!(f instanceof we)||!(f.array instanceof Float32Array)||f.normalized)){const p=f.count,m=new Float32Array(p*3);for(let g=0;g<p;g++)m[g*3]=f.getX(g),m[g*3+1]=f.getY(g),m[g*3+2]=f.getZ(g);l.setAttribute(d,new we(m,3))}}h.equals(r)||l.applyMatrix4(h),l.computeBoundingBox(),l.computeBoundingSphere()}}i(a.scene)},void 0,()=>i(null))}),this.glbCache.set(t,e)),e.then(i=>i?i.clone(!0):null)}async attachModel(t,e,i,a,n){const r=await this.loadRawModel(e);return r?(this.mats.applyToModel(e,r,n),i&&r.position.set(i[0],i[1],i[2]),a!==void 0&&(r.rotation.y=-a*St),t.add(r),r):null}async loadWorld(t){const e=new le(new Tn(17e3,4400,96,36),this.water.material);e.rotation.x=-Math.PI/2,e.position.set(-1e3,-.06,-350),e.renderOrder=1,this.waterFar.add(e);const i=[{label:"Împingătorul Mirăslău, fumul și timoneria...",run:async()=>{const[n,r]=await Promise.all([this.loadRawModel("water"),this.loadRawModel("fum"),this.attachModel(this.navaGroup,"boat"),this.attachModel(this.cabinaGroup,"cabina"),this.attachModel(this.cabSpateGroup,"cab_spate"),this.attachModel(this.cabExtGroup,"cabext"),this.attachModel(this.cabExtGroup,"cabext_glass"),this.attachModel(this.timOmGroup,"tim_om"),this.attachModel(this.manetaGroup,"maneta"),this.attachModel(this.corpGroup,"cadrane"),this.attachModel(this.telB,"telegraf"),this.attachModel(this.telT,"telegraf"),this.attachModel(this.geamuriGroup,"boat_glass"),this.attachModel(this.scurgeriGroup,"boat_streak"),this.attachModel(this.radarMeshGroup,"boat_radar"),this.attachModel(this.corpGroup,"ecrane"),this.attachModel(this.corpGroup,"poze"),this.attachModel(this.corpGroup,"gloria"),this.attachModel(this.corpGroup,"salata"),this.attachModel(this.corpGroup,"steag"),this.attachModel(this.corpGroup,"cana"),this.attachModel(this.ancV,"ancora"),this.attachModel(this.lantJ,"lant_jgheab"),this.attachModel(this.lantV,"lant_apa"),this.attachModel(this.vincV,"vinci")]);n&&(n.traverse(o=>{o instanceof le&&(o.material=this.water.material,o.castShadow=!1,o.receiveShadow=!0,o.frustumCulled=!1,o.renderOrder=2)}),this.waterFollow.add(n)),r&&(this.smoke.applyToMesh(r),this.corpGroup.add(r))}},{label:"Barjele și încărcătura...",run:async()=>{const n=[];for(let r=0;r<8;r++){const c=`barge${pg[r]}`,[h,l]=mg[r],d=bg[r],f=this.bargeNodes[r];n.push(this.attachModel(f.root,c,[-h,0,-l]),this.attachModel(f.root,`${c}_streak`,[-h,0,-l]),this.attachModel(f.cargo,d,[-38.24,0,0]),this.attachModel(f.empty,"gol",[-38.24,0,0]),this.attachModel(f.chain,"lant",[0,1.15,0]))}for(let r=0;r<5;r++)n.push(this.attachModel(this.cupNodes[r],r%2===0?"cup0":"cup1"));for(let r=0;r<6;r++)n.push(this.attachModel(this.lashNodes[r],`lash${r}`));await Promise.all(n)}},{label:"Podul Prieteniei și malurile Dunării...",run:async()=>{await Promise.all([this.attachModel(this.scene,"bridge_steel",Re(0,Ra,0)),this.attachModel(this.scene,"piers",Re(0,Ra,0)),this.attachModel(this.scene,"bridge_glass",Re(0,Ra,0)),...[0,1,2,3,4,5,6].map(n=>this.attachModel(this.scene,`ground${n}`)),this.attachModel(this.scene,"ground_canal"),this.attachModel(this.scene,"ground_far"),this.buildInstancedFoliage()])}},{label:"Porturile Giurgiu și Ruse...",run:async()=>{await Promise.all([this.attachModel(this.scene,"port_chei"),this.attachModel(this.scene,"port_giurgiu"),this.attachModel(this.scene,"port_ruse"),this.attachModel(this.scene,"port_laponton"),this.attachModel(this.scene,"port_pontoane"),this.attachModel(this.scene,"port_marfa"),this.attachModel(this.scene,"port_minereu")])}}];let a=0;for(const n of i)t(15+Math.round(a/i.length*80),n.label),await n.run(),a++;t(100,"Gata de plecare!"),this.loadPhase2Background()}async loadPhase2Background(){await Promise.all([this.attachModel(this.cabCdt,"cdt"),this.attachModel(this.cabCdt,"cdt_caset"),this.attachModel(this.casR1,"cas_rola"),this.attachModel(this.casR2,"cas_rola"),this.attachModel(this.cabCdt,"cdt_combina"),this.attachModel(this.casD,"cas_disc"),this.attachModel(this.cabCdt,"cdt_pisici")]);const t=this.sim.data.sofia,e=[this.attachModel(this.scene,"port_est"),this.attachModel(this.scene,"port_vest"),this.attachModel(this.scene,"port_santier"),this.attachModel(this.scene,"port_mal"),this.attachModel(this.scene,"port_ruse2"),this.attachModel(this.scene,"port_duchess"),this.attachModel(this.scene,"port_faro"),this.attachModel(this.scene,"port_strada"),this.attachModel(this.scene,"port_strazi"),this.attachModel(this.scene,"port_veriga"),this.attachModel(this.scene,"port_veriga_n"),this.attachModel(this.scene,"port_canal"),this.attachModel(this.scene,"port_canal_n"),...[0,1,2,3,4,5].map(a=>this.attachModel(this.scene,`port_oras${a}`)),this.attachModel(this.scene,"carpati",Re(-4100,-354.95,0),183),this.attachModel(this.scene,"steagp",Re(-4113.81,-355.67,2.05),183),this.attachModel(this.scene,"steagp",Re(-3921.25,-345.75,1.6),183.43)],i=[["barge1",-4504.24,-388.4,.6,55.53,-5.56],["barge2",-4593.9,-393.2,5.4,132.35,5.56],["barge1",-7660.4+55.53*Math.cos(-15.8*St)+5.56*Math.sin(-15.8*St),885+55.53*Math.sin(-15.8*St)-5.56*Math.cos(-15.8*St),-15.8,55.53,-5.56],["barge3",-7580+132.35*Math.cos(-15.8*St)+5.56*Math.sin(-15.8*St),862.4+132.35*Math.sin(-15.8*St)-5.56*Math.cos(-15.8*St),-15.8,132.35,-5.56]];for(const[a,n,r,o,c,h]of i){const l=new Mt;l.position.set(n,1.6,r),l.rotation.y=-o*St,this.scene.add(l),e.push(this.attachModel(l,a,[-c,0,-h]),this.attachModel(l,`${a}_streak`,[-c,0,-h]),this.attachModel(l,"gol",[-38.22,0,0]))}t&&t.length>=3&&e.push(this.attachModel(this.scene,"sofia",Re(t[0],t[1],0),180+Math.atan(t[2])/St));for(const a of this.sim.data.guests||[])e.push(this.attachModel(this.scene,a.model,Re(a.x,a.y,a.z),a.yaw));await Promise.all(e),await this.buildParkedCars(),await this.buildCranes(),await this.buildBuoysAndBeacons(),await this.buildBridgeVehiclesAndTrain()}async buildParkedCars(){const t=this.sim.data.masiniPort||[],e=[];for(let i=0;i<t.length;i++){const[a,n,r,o,c,h]=t[i],l=Re(a,n,r),d=typeof h=="string"?h:"argint";e.push(this.attachModel(this.scene,`auto_${c}`,l,o,d),this.attachModel(this.scene,`auto_${c}_glass`,l,o),this.attachModel(this.scene,`auto_nr${i}`,l,o))}await Promise.all(e)}async buildCranes(){const t=this.sim.data.cranes||[],e="adaeadeadaadead",i=[];for(let a=0;a<t.length;a++){const[n,r,o,c,h]=t[a],l=Math.hypot(o-n,c-r)||1,d=(o-n)/l,f=(c-r)/l,p=o-d*8,m=c-f*8,g=Math.atan2(f,d)/St,b=typeof h=="string"&&h?h:e[a%e.length],u=b==="v"?"g":b;i.push(this.attachModel(this.scene,`macara_${u}0`,Re(p,m,4.7),g));const M=b==="m"||b==="o"?20.4:17.2,v=new Mt;v.position.set(...Re(p,m,M)),v.rotation.y=-(this.sim.craneAngles[a]??g)*St,this.scene.add(v),this.craneTurrets[a]=v;const x=b==="v"?"macara_v1":`macara_${b}1`;if(i.push(this.attachModel(v,x)),a===17||a===18||a===19){const y=new Mt;y.position.set(22.614,21.584,0),y.scale.set(1,13,1),v.add(y);const w=new Mt;w.position.set(22.614,21.584-13,0),v.add(w);const A=new Mt;A.position.set(0,-1.75,0);const C=new Mt;if(C.position.set(0,-1.75,0),C.rotation.y=Math.PI,w.add(A,C),i.push(this.attachModel(y,"macara_gc"),this.attachModel(w,"macara_gp"),this.attachModel(A,"macara_gs"),this.attachModel(C,"macara_gs")),a===18||a===19){const S=a===18?0:1,_=new Mt;_.position.set(0,-1.85,0),_.visible=!1;const R=new Mt;R.position.set(0,-3,0),R.visible=!1,w.add(_,R);const[k,U,X,G]=vg[S],H=new Mt;H.position.set(k+22.614*Math.cos(X*St),G,U+22.614*Math.sin(X*St)),H.visible=!1,this.scene.add(H),i.push(this.attachModel(_,"macara_gm"),this.attachModel(R,"macara_gd"),this.attachModel(H,"praf")),this.grabNodes[S]={turretGroup:v,ropeGroup:y,grabHead:w,jawA:A,jawB:C,loadMesh:_,dumpMesh:R,dustMesh:H}}}}for(const[a,n,r,o,c,h]of this.sim.data.verigaMac||[]){const l=Math.atan2(o-n,r-a)/St;i.push(this.attachModel(this.scene,`macara_${c}0`,Re(a,n,4.7),l),this.attachModel(this.scene,`macara_${c}1`,Re(a,n,20.4),l-h))}for(const[a,n,r,o,c,h]of this.sim.data.canalMac||[]){const l=Math.atan2(o-n,r-a)/St;i.push(this.attachModel(this.scene,`macara_${c}0`,Re(a,n,4.7),l),this.attachModel(this.scene,`macara_${c}1`,Re(a,n,20.4),l-h))}await Promise.all(i)}async buildBuoysAndBeacons(){const t=[];for(let e=0;e<this.sim.data.GeaX.length;e++){const i=this.sim.data.GeaK[e]||"red",a=i.startsWith("g")||i==="verde"?"buoy_green":i.startsWith("b")?"buoy_bif":"buoy_red",n=new Mt;n.position.set(...Re(this.sim.data.GeaX[e],this.sim.data.GeaY[e],0)),this.scene.add(n),this.buoyNodes[e]=n,t.push(this.attachModel(n,a))}for(const e of this.sim.data.semne||[]){const i=(e.k||"").includes("v")?"reper_verde":"reper_rosu";t.push(this.attachModel(this.scene,i,Re(e.x,e.y,e.z??2.5),e.yaw??0))}await Promise.all(t)}async buildBridgeVehiclesAndTrain(){const t=this.sim.data.trafic,e=[];for(let i=0;i<t.LinS.length;i++){const a=new Mt,n=t.LinD[i]>0?1:-1,r=n>0?-2.2:2.2;a.position.set(r,34.51,Ra),a.rotation.y=-(n>0?90:-90)*St,this.scene.add(a),this.bridgeVehNodes[i]=a;const o=t.fel[i]||"car1",c=gg[o]??o,h=nh[i%nh.length];e.push(this.attachModel(a,c,void 0,void 0,h)),c.startsWith("auto_")&&e.push(this.attachModel(a,`${c}_glass`))}e.push(this.attachModel(this.trainRoot,"sulzer",[0,0,0],90));for(let i=0;i<6;i++){const a=-(18.5+i*22.5);e.push(this.attachModel(this.trainRoot,"train_coach",[0,0,a],90));for(const n of[a-7.5,a+7.5]){const r=new Mt;r.position.set(0,.5,n),this.trainRoot.add(r),this.trainWheels.push(r),e.push(this.attachModel(r,"train_wheel",[0,0,0],90))}}this.trainRoot.position.set(0,22.44,Ra),await Promise.all(e)}async buildInstancedFoliage(){try{const t=await fetch("assets/data/foliage.bin");if(!t.ok)return;const e=await t.arrayBuffer(),i=new Float32Array(e),{treeCount:a,shrubCount:n}=this.sim.data.foliageMeta,r=async(o,c,h,l=!1,d=6)=>{const f=await this.loadRawModel(o);if(!f)return;this.mats.applyToModel(o,f);const p=[];f.traverse(v=>{v instanceof le&&p.push(v)});const m=new re,g=this.mats.getFoliageDepthMaterial(),b=[],u=[];for(let v=0;v<h;v++){const x=(c+v)*d,y=i[x+0],w=i[x+2];l&&y>=-4650&&y<=-3550&&w>=-520&&w<=-310?b.push(v):u.push(v)}const M=(v,x)=>{if(v.length!==0)for(const y of p){const w=new Zr(y.geometry,y.material,v.length);w.castShadow=x,w.receiveShadow=!0,x&&y.material instanceof Me&&y.material.side===xe&&(w.customDepthMaterial=g);for(let A=0;A<v.length;A++){const C=(c+v[A])*d,S=i[C+0],_=i[C+1],R=i[C+2],k=i[C+3],U=i[C+4];m.position.set(S,_,R),m.rotation.set(0,-k,0),m.scale.set(U,U,U),m.updateMatrix(),w.setMatrixAt(A,m.matrix)}w.instanceMatrix.needsUpdate=!0,this.scene.add(w)}};M(b,!0),M(u,!1)};await Promise.all([r("tree_canopy",0,a,!0),r("shrub_bush",a,n,!1)])}catch{}}buildNightLamps(){const t=this.sim.data.noapte;if(!t)return;const e={lampa_cald:16762480,lampa_alb:16054527,lampa_rosu:16721944,lampa_verde:2293589,cald:16762480,alb:16054527,rosu:16721944,verde:2293589},i=new Pa(.45,7,5),a=new re;for(const[n,r]of Object.entries(t.pct||{})){if(!Array.isArray(r)||r.length===0)continue;const o=new Oe({color:e[n]??16762480}),c=new Zr(i,o,r.length);for(let h=0;h<r.length;h++){const[l,d,f,p]=r[h];a.position.set(l,f,d),a.scale.setScalar(Math.max(.75,(p||.5)*1.55)),a.updateMatrix(),c.setMatrixAt(h,a.matrix)}c.instanceMatrix.needsUpdate=!0,this.nightLampGroup.add(c)}for(const[n,r,o,c]of t.bal||[]){const h=c.includes("r")?16720916:c.includes("v")?2162512:16777215,l=new le(i,new Oe({color:h}));l.position.set(n,o,r),l.scale.setScalar(.85),this.nightLampGroup.add(l),this.nightBlinkingLamps.push({mesh:l,kind:c})}this.nightLampGroup.visible=!1}ensureTrafficModel(t,e){const i=this.trafficNodes[t],a=fg[t]||["marfar"],n=a[e%a.length];i.currentModel!==n&&(i.currentModel=n,i.hullHolder.clear(),i.radar=null,this.populateShipNavLights(i.lightsGroup,n),this.attachModel(i.hullHolder,n).then(r=>{if(r){if(t===0)this.attachModel(i.hullHolder,"steaga");else if(t===2)this.attachModel(i.hullHolder,"steags");else if(t===1)n==="mercur"&&this.attachModel(i.hullHolder,"boat2_radar",[8.9,9.08,0]).then(o=>{i.radar=o}),this.attachModel(i.hullHolder,"barge0"),this.attachModel(i.hullHolder,"barge1"),this.attachModel(i.hullHolder,"barge2"),this.attachModel(i.hullHolder,"barge3"),this.attachModel(i.hullHolder,"cargo_coal",[17.31,0,5.56]),this.attachModel(i.hullHolder,"cargo_coal",[17.31,0,-5.56]),this.attachModel(i.hullHolder,"cargo_ore",[94.11,0,5.56]),this.attachModel(i.hullHolder,"cargo_ore",[94.11,0,-5.56]);else if(t===6)this.attachModel(i.hullHolder,"barge0"),this.attachModel(i.hullHolder,"barge1"),this.attachModel(i.hullHolder,"cargo_coal",[17.31,0,5.56]),this.attachModel(i.hullHolder,"cargo_coal",[17.31,0,-5.56]);else if(t===8){this.attachModel(i.hullHolder,"barge0",[0,0,5.56]),this.attachModel(i.hullHolder,"barge0",[0,0,-5.56]),this.attachModel(i.hullHolder,"barge1",[0,0,-5.56]),this.attachModel(i.hullHolder,"barge2",[0,0,5.56]),this.attachModel(i.hullHolder,"barge2",[0,0,-5.56]),this.attachModel(i.hullHolder,"barge3",[0,0,-5.56]);for(const o of[-11.12,0,11.12])this.attachModel(i.hullHolder,"cargo_coal",[17.31,0,o]),this.attachModel(i.hullHolder,"cargo_ore",[94.11,0,o])}}}))}updateShoreLights(t,e){if(!t){for(const o of this.shoreLightPool)o.visible=!1;return}if(this.shoreLightTimer-=e,this.shoreLightTimer>0)return;this.shoreLightTimer=.35;const i=this.sim.data.noapte?.lum;if(!i||i.length===0)return;const a=this.camera.position.x,n=this.camera.position.z,r=[];for(let o=0;o<i.length;o++){const[c,h]=i[o],l=c-a,d=h-n,f=l*l+d*d;f<320*320&&r.push({d2:f,idx:o})}r.sort((o,c)=>o.d2-c.d2);for(let o=0;o<this.shoreLightPool.length;o++){const c=this.shoreLightPool[o];if(o<r.length){const[h,l,d,f,p,m]=i[r[o].idx];c.visible=!0,c.position.set(h,d,l),c.color.setHex(m==="alb"?15462655:16759408),c.distance=Math.max(18,f*1.35),c.intensity=Math.min(85,Math.max(8,p*.14))}else c.visible=!1}}updateLightingAndSky(t,e){const i=t>.5;if(this.skyMat.uniforms.uTime.value=this.sim.RealTime,t!==this.lastNight){this.lastNight=t,this.nightLampGroup.visible=i,this.convoyNavLightsGroup.visible=i;for(const h of this.trafficNodes)h.lightsGroup.visible=i;i?(this.renderer.setClearColor(330260,1),this.scene.environment=this.envNightTex,this.scene.environmentIntensity=.42,this.sunLight.color.setHex(7246016),this.sunLight.intensity=.36,this.hemiLight.color.setHex(2111324),this.hemiLight.groundColor.setHex(725532),this.hemiLight.intensity=.44,this.ambientLight.intensity=.12,this.scene.fog.color.setHex(594205),this.scene.fog.density=24e-5,this.skyMat.uniforms.uHorizon.value.setRGB(.015,.028,.055,Ht),this.skyMat.uniforms.uZenith.value.setRGB(.003,.007,.016,Ht),this.skyMat.uniforms.uSunColor.value.setRGB(.45,.58,.78,Ht),this.skyMat.uniforms.uNight.value=1,this.renderer.toneMappingExposure=1.16,this.bloomPass.strength=.44,this.bloomPass.threshold=.48,this.lumPupa.intensity=22,this.lumPunte.intensity=18,this.lumProva.intensity=14):(this.renderer.setClearColor(8959206,1),this.scene.environment=this.envDayTex,this.scene.environmentIntensity=.52,this.sunLight.color.setHex(16773332),this.sunLight.intensity=3.85,this.hemiLight.color.setHex(10406136),this.hemiLight.groundColor.setHex(4870716),this.hemiLight.intensity=.46,this.ambientLight.intensity=.1,this.scene.fog.color.setHex(13622760),this.scene.fog.density=12e-5,this.skyMat.uniforms.uHorizon.value.setRGB(.62,.75,.88,Ht),this.skyMat.uniforms.uZenith.value.setRGB(.065,.24,.68,Ht),this.skyMat.uniforms.uSunColor.value.setRGB(1,.94,.8,Ht),this.skyMat.uniforms.uNight.value=0,this.renderer.toneMappingExposure=1.08,this.bloomPass.strength=.2,this.bloomPass.threshold=.9,this.lumPupa.intensity=0,this.lumPunte.intensity=0,this.lumProva.intensity=0),this.shoreLightTimer=0}const a=this.sim.Cam;let n=96,r=32,o=-25e-5,c=.022;if(a===0||a>=6?(n=58,r=22,o=-18e-5,c=.014):a===2&&(n=210,r=0,o=-4e-4,c=.035),Math.abs(n-this.lastShadowD)>1&&(this.lastShadowD=n,this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.camera.updateProjectionMatrix()),this.sunLight.shadow.bias=o,this.sunLight.shadow.normalBias=c,a===2)this.sunLight.target.position.set(this.sim.Xc,0,this.sim.Yc),this.sunLight.position.set(this.sim.Xc-620,520,this.sim.Yc+620);else{const h=new D;this.camera.getWorldDirection(h);const l=this.camera.position.x+h.x*r,d=this.camera.position.z+h.z*r;this.sunLight.target.position.set(l,0,d),this.sunLight.position.set(l-620,520,d+620)}if(i){const h=this.sim.RealTime;for(const l of this.nightBlinkingLamps)l.kind.includes("r")?l.mesh.visible=h/3%1>.72:l.kind.includes("v")?l.mesh.visible=(h/3+.5)%1>.72:l.mesh.visible=h%1>.5}this.updateShoreLights(i,e),this.lumFar.intensity=i&&this.sim.Cam!==0?420:0}updateCamera(){const t=this.sim,e=Math.cos(t.Psi),i=Math.sin(t.Psi),a=t.Psi/St,n=window.innerWidth/Math.max(window.innerHeight,1),r=h=>{const l=2*Math.atan(Math.tan(h*St/2)/n)/St;(Math.abs(this.camera.fov-l)>.05||Math.abs(this.camera.aspect-n)>.001)&&(this.camera.fov=Math.max(8,Math.min(105,l)),this.camera.aspect=n,this.camera.updateProjectionMatrix())},o=(h,l,d,f,p)=>{const m=f*St,g=p*St,b=Math.cos(m)*Math.cos(g),u=Math.sin(m),M=Math.cos(m)*Math.sin(g);this.camera.position.set(h,d,l),this.camera.lookAt(h+b*20,d+u*20,l+M*20)},c=(h,l,d,f,p,m)=>{this.camera.position.set(h,d,l),this.camera.lookAt(f,m,p)};if(t.Cam===0)o(t.Xc+(12.94-t.Xm)*e-.65*i,t.Yc+(12.94-t.Xm)*i+.65*e,7.15,t.CabP,a+t.CabY),r(78/(1+t.ZoE));else if(t.Cam===6)o(-3782.5,-389.5,7.8,t.CabP,t.CabY+28),r(80/(1+t.ZoE));else if(t.Cam===7)o(-3892.05,-350.09,5.4,t.CabP,t.CabY+28),r(78/(1+t.ZoE));else if(t.Cam===9){const h=Math.max(0,Math.min(1,t.LcE)),l=Math.max(0,Math.min(1,t.LcE-1)),d=10.76+.13*h+.2*l-t.Xm,f=-.42-1.33*h-.9*l;o(t.Xc+d*e-f*i,t.Yc+d*i+f*e,5.09,t.CabP,a+t.CabY-77),r(84/(1+t.ZoE))}else if(t.Cam===8)o(-3843,-396,8.8,t.CabP+2,t.CabY+42),r(92/(1+t.ZoE));else if(t.Cam===10){const h=t.StrP>.5;o(h?-3755.59:-3731.19,h?-413.88:-416.31,h?8.5:8.3,t.CabP,t.CabY+(h?92.05:110)),r(87/(1+t.ZoE))}else if(t.Cam===11){const h=t.StrP>1.5?-3711.9:t.StrP>.5?-3700.71:-3690.31,l=t.StrP>1.5?-420.45:t.StrP>.5?-424.82:-427.74,d=t.StrP>1.5?8.5:t.StrP>.5?7.85:8.5,f=t.StrP>1.5?70:t.StrP>.5?75.3:85,p=t.StrP>1.5?95:t.StrP>.5?80:96;o(h,l,d,t.CabP,t.CabY+f),r(p/(1+t.ZoE))}else if(t.Cam>2){let h=(t.Cam===3?13.4:-3.6)-t.Xm,l=t.Cam===3?3.3:7.8;t.Cam===5&&(h=(t.Nl>.5?t.Lf-5.5:13.4)-t.Xm,l=3.3+(t.Nl>.5?t.Sus:0));const d=t.Cam===5?t.CamY:0;o(t.Xc+h*e-d*i,t.Yc+h*i+d*e,l,t.CabP,a+t.CabY),r(84/(1+t.ZoE))}else if(t.Cam===1){const h=t.OrbP*St,l=-Math.cos(t.OrbY*St),d=-Math.sin(t.OrbY*St);let f=17.3*Math.max(-1,Math.min(1,l*1.25))-t.Xm+t.Dist*Math.cos(h)*l,p=5.7*Math.max(-1,Math.min(1,d*1.5))+t.Dist*Math.cos(h)*d;const m=3-t.Xm,g=t.Xc+m*e,b=t.Yc+m*i,u=f*i+p*e;f=t.Xc+f*e-p*i,p=t.Yc+u;const M=Math.max(7-t.Dist*Math.sin(h),2.2);c(f,p,M,g,b,3.8),r(68)}else{const h=(a+t.OrbY)*St,l=t.OrbP*St,d=t.Xc-45*e,f=t.Yc-45*i,p=d-t.Dist*Math.cos(l)*Math.cos(h),m=f-t.Dist*Math.cos(l)*Math.sin(h),g=Math.max(8-t.Dist*Math.sin(l),2.2);c(p,m,g,d,f,8),r(55)}}resize(){const t=Math.max(window.innerWidth,1),e=Math.max(window.innerHeight,1),i=Math.min(window.devicePixelRatio||1,2);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(i),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}render(t){const e=this.sim,i=e.OraZ>2?1:0,a=Math.cos(e.Psi),n=Math.sin(e.Psi),r=e.Xc-e.Xm*a,o=e.Yc-e.Xm*n;this.convoyRoot.position.set(r,0,o),this.convoyRoot.rotation.y=-e.Psi,this.waterFollow.position.set(r,0,o),this.waterFollow.rotation.y=-e.Psi;const c=(Math.sin(e.Ceas*.62)*.05+e.R*e.U*3)*St,h=Math.sin(e.Ceas*.41)*.012*St;this.corpGroup.rotation.set(c,0,h),this.radarMeshGroup.rotation.y-=t*144*St,this.telB.rotation.z=e.ManB*35*St,this.telT.rotation.z=e.ManT*35*St,this.manetaGroup.rotation.x=e.RudO*1.1*St,this.timOmGroup.visible=e.Cam!==0;const l=i>.5;this.lumCab.visible=e.Cam===0||l,l&&e.Cam!==0?(this.lumCab.color.setHex(16763520),this.lumCab.intensity=3.4):(this.lumCab.color.setHex(16775920),this.lumCab.intensity=1.4);const d=Math.max(0,Math.min(1,e.AmF/.3)),f=Math.max(0,Math.min(1,(e.AmF-.24)/.2)),p=Math.max(0,Math.min(1,(e.AmF-.4)/.6))*7.5,m=Math.max(-3,Math.min(28,e.CurA*26))*e.ArF,g=-15.16+(-17.52- -15.16)*d-Math.sin(m*St)*p,b=1.38+(.46-1.38)*d-Math.cos(m*St)*p;this.ancV.position.set(g,b,0),this.ancV.rotation.z=(19.5+f*(70.5-m))*St,this.lantJ.scale.set(.12+.92*d,.08+.92*d,1),this.lantV.visible=p>.03,this.lantV.scale.set(1,Math.max(p/7.5,.01),1),this.lantV.rotation.z=-m*St,this.vincV.rotation.z=-e.AmF*1900*St;const u=e.Cam===9;u!==this.lastCdtVis&&(this.lastCdtVis=u,this.cabCdt.visible=u,this.cabSpateGroup.visible=!u,this.cabExtGroup.visible=!u,this.cabinaGroup.visible=!u,this.geamuriGroup.visible=!u,this.scurgeriGroup.visible=!u),u&&e.GlOn&&e.GlLoc&&(e.GlCs?this.casD.rotation.y-=t*200*St:(this.casR1.rotation.z-=t*95*St,this.casR2.rotation.z-=t*170*St));for(let v=0;v<8;v++){const x=this.bargeNodes[v];if(v+.5>=e.NrB){x.root.visible=!1;continue}if(x.root.visible=!0,e.BgL[v]>.5){const w=55.55+76.8*e.BgN[v]+e.BgE[v],A=e.BgQ[v]+e.BgF[v],C=Math.PI*e.BgH[v]+e.BgG[v];x.root.position.set(r+w*a-A*n,e.Sus,o+w*n+A*a),x.root.rotation.set(0,-(e.Psi+C),0)}else x.root.position.set(e.BgX[v],e.Sus,e.BgY[v]),x.root.rotation.set(0,-e.BgU[v],0);x.cargo.visible=e.Inc>.2,x.cargo.position.y=e.Inc<.8?-1.7:0,x.empty.visible=e.Inc<.8,x.chain.visible=e.BgA[v]>.5&&e.BgA[v]<1.5}for(let v=0;v<5;v++)if(this.cupNodes[v].visible=e.cupVis[v],e.cupVis[v]){const[x,y,w]=e.cupPos[v];this.cupNodes[v].position.set(x,w,y)}for(let v=0;v<6;v++)this.lashNodes[v].visible=e.lashVis[v];for(let v=0;v<9;v++){const x=this.trafficNodes[v];if(e.NavX[v]>5e4){x.root.visible=!1;continue}x.root.visible=!0,this.ensureTrafficModel(v,Math.trunc(e.NavR[v]+.1));const y=Math.cos(e.NavU[v]),w=Math.sin(e.NavU[v]),A=v===2?.06+.028*Math.sin(e.Ts*2.1):v===3?.1+.065*Math.sin(e.Ts*5.3):0;x.root.position.set(e.NavX[v]+e.NavOf[v]*y,A,e.NavY[v]+e.NavOf[v]*w),x.root.rotation.y=-e.NavU[v],x.radar&&(x.radar.rotation.y-=t*140*St)}for(let v=0;v<this.craneTurrets.length;v++){const x=this.craneTurrets[v];x&&(x.rotation.y=-(e.craneAngles[v]||0)*St)}for(let v=0;v<this.grabNodes.length;v++){const x=this.grabNodes[v],y=e.grabs[v];if(!(!x||!y)&&(x.ropeGroup.scale.set(1,Math.max(.5,y.ropeLen),1),x.ropeGroup.rotation.x=y.ropeSwing*St,x.grabHead.position.set(y.grabX,y.grabZ,y.grabY),x.jawA.rotation.z=y.jawAngle*St,x.jawB.rotation.z=y.jawAngle*St,x.loadMesh.visible=y.loadVis,x.dumpMesh.visible=y.dumpVis,x.dumpMesh.position.y=-3+(y.dumpZ-1.8),x.dustMesh.visible=y.dustVis,y.dustVis)){const w=.6+Math.min(y.dustAge*.45,2.2);x.dustMesh.scale.setScalar(w)}}for(let v=0;v<this.bridgeVehNodes.length;v++){const x=this.bridgeVehNodes[v];if(!x)continue;const y=e.data.trafic.LinD[v]>0?1:-1;x.position.set(y>0?-2.2:2.2,e.bridgeVehZ[v],Ra+e.bridgeVehS[v]),x.rotation.x=e.bridgeVehPitch[v]*St}this.trainRoot.visible=e.Ast<=0,this.trainRoot.position.set(0,22.44,e.TrY),this.trainRoot.rotation.y=e.TrD>0?0:Math.PI;for(const v of this.trainWheels)v.rotation.x+=t*12.5*e.Timp;for(let v=0;v<this.buoyNodes.length;v++){const x=this.buoyNodes[v];if(!x)continue;const y=e.buoys[v];x.position.set(e.data.GeaX[v]+y.x,y.z,e.data.GeaY[v]+y.y),x.rotation.set(y.q*St,0,-y.p*St)}this.updateCamera(),this.skyDome.position.copy(this.camera.position),this.updateLightingAndSky(i,t),this.mats.updateDynamic(e.RealTime,i,e.GlLum,e.CoLum);const M=new D(-.62,.52,.62).normalize();this.convoyRoot.updateMatrixWorld(!0),this.lumFar.getWorldPosition(this.tmpSearchPos),this.lumFarTarget.getWorldPosition(this.tmpSearchTgt),this.tmpSearchDir.subVectors(this.tmpSearchTgt,this.tmpSearchPos).normalize(),this.water.update(e,M,i,this.shoreLightPool,this.tmpSearchPos,this.tmpSearchDir,i>.5&&e.Cam!==0),this.smoke.update(e),this.composer.render()}}const Mg=`#version 300 es
in vec2 aPos;
out vec2 vU;
void main() {
  vU = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,_g=`#version 300 es
precision highp float;

in vec2 vU;
out vec4 fragColor;

uniform sampler2D uRadarMap;
uniform sampler2D uOverlay;
uniform vec4 uP;     // (RaX, RaY, cosPsi, sinPsi)
uniform vec4 uS;     // (beamAngle, range, turnNumber, brightness)
uniform vec4 uC;     // (ahead, halfW, astern, yOffset)
uniform vec4 uN[9];  // 9 traffic ships (x, y, cosU, sinU)
uniform vec4 uG[8];  // 8 detached barges (x, y, cosU, sinU)

float sstep(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

float zh(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030) + 0.137);
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}

float zseg(vec2 p, vec2 a, vec2 b) {
  p -= a;
  b -= a;
  return sstep(0.13, 0.07, length(p - b * clamp(dot(p, b) / dot(b, b), 0.0, 1.0)));
}

float zdig(vec2 p, int n) {
  if (p.x < -0.2 || p.y < -0.2 || p.x > 1.2 || p.y > 2.2) return 0.0;
  int K[10] = int[10](119, 36, 93, 109, 46, 107, 123, 37, 127, 111);
  int m = K[clamp(n, 0, 9)];
  float r = 0.0;
  p.x += (p.y - 1.0) * 0.10;
  if ((m & 1) != 0)  r = max(r, zseg(p, vec2(0.18, 0.05), vec2(0.82, 0.05)));
  if ((m & 2) != 0)  r = max(r, zseg(p, vec2(0.05, 0.18), vec2(0.05, 0.86)));
  if ((m & 4) != 0)  r = max(r, zseg(p, vec2(0.95, 0.18), vec2(0.95, 0.86)));
  if ((m & 8) != 0)  r = max(r, zseg(p, vec2(0.18, 1.00), vec2(0.82, 1.00)));
  if ((m & 16) != 0) r = max(r, zseg(p, vec2(0.05, 1.14), vec2(0.05, 1.82)));
  if ((m & 32) != 0) r = max(r, zseg(p, vec2(0.95, 1.14), vec2(0.95, 1.82)));
  if ((m & 64) != 0) r = max(r, zseg(p, vec2(0.18, 1.95), vec2(0.82, 1.95)));
  return r;
}

float znum(vec2 p, float v, int c) {
  float r = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= c) break;
    float q = floor(v / pow(10.0, float(i)) + 0.01);
    if (i == 0 || q > 0.5) {
      r = max(r, zdig(p - vec2(float(c - 1 - i) * 1.45, 0.0), int(mod(q, 10.0))));
    }
  }
  return r;
}

void main() {
  vec2 U = vU;
  vec2 p = U - 0.5;
  p.x *= 1.3333;
  float r = length(p) / 0.46;
  float b = atan(p.x, -p.y);
  float rg = max(uS.y, 1.0);
  float d = r * rg;

  float age = fract((uS.x - b) / 6.2831853 + 1.0);
  float tn = uS.z - (b > uS.x - 0.0001 ? 1.0 : 0.0);
  vec2 f = uP.zw;
  vec2 t = vec2(-f.y, f.x);
  float lod = max(0.0, log2(rg / 230.0));

  float e = 0.0;
  for (int k = -2; k <= 2; k++) {
    float bb = b + float(k) * 0.0065;
    vec2 w = uP.xy + (f * cos(bb) + t * sin(bb)) * d;
    vec2 uvMap = vec2((w.x + 8100.0) / 16384.0, (w.y + 1900.0) / 4096.0);
    vec2 g = textureLod(uRadarMap, uvMap, lod).rg;
    float q = 1.0 - 0.16 * abs(float(k));
    e = max(e, max(g.r * 0.80, g.g) * q);
  }

  vec2 cl = vec2(floor(d / rg * 90.0), floor((b + 3.1416) * 52.0));
  float nz = zh(cl + fract(tn * 0.37) * 97.0);
  e *= mix(0.55, 1.12, nz);

  vec2 w = uP.xy + (f * cos(b) + t * sin(b)) * d;
  vec2 L[9] = vec2[9](
    vec2(55.0, 6.0), vec2(94.0, 11.0), vec2(7.0, 3.0),
    vec2(5.0, 3.0),  vec2(48.0, 6.0),  vec2(43.0, 5.0),
    vec2(55.0, 11.0), vec2(13.0, 4.0), vec2(132.0, 11.0)
  );
  for (int i = 0; i < 9; i++) {
    vec2 a = w - uN[i].xy;
    vec2 l = abs(vec2(dot(a, uN[i].zw), a.y * uN[i].z - a.x * uN[i].w)) - L[i];
    float o = length(max(l, 0.0)) - (rg * 0.007 + d * 0.006);
    e = max(e, sstep(rg * 0.006, 0.0, o) * ((i == 2 || i == 3) ? 0.75 : 1.0) * mix(0.8, 1.1, nz));
  }
  for (int i = 0; i < 8; i++) {
    vec2 a = w - uG[i].xy;
    vec2 l = abs(vec2(dot(a, uG[i].zw), a.y * uG[i].z - a.x * uG[i].w)) - vec2(38.0, 5.5);
    float o = length(max(l, 0.0)) - (rg * 0.007 + d * 0.006);
    e = max(e, sstep(rg * 0.006, 0.0, o) * mix(0.8, 1.1, nz));
  }

  e = max(e, 0.55 * exp(-d / (rg * 0.035 + 25.0)) * step(0.35, zh(cl * 1.7 + fract(tn * 0.61) * 53.0)));
  e += 0.10 * step(0.985, zh(cl * 2.3 + fract(tn * 0.23) * 31.0)) * (1.0 - r);

  vec2 c = vec2(d * cos(b), d * sin(b));
  float ow = max(max(c.x - uC.x, -uC.z - c.x), abs(c.y - uC.w) - uC.y);
  e = ow < 0.0 ? (ow > -rg * 0.006 ? 0.85 : 0.30) : e;

  e = clamp(e * 1.15, 0.0, 1.0) * (0.30 + 0.70 * exp(-age * 2.2));
  float px = 1.0 / 260.0;
  float ring = 0.0;
  for (int j = 1; j < 4; j++) {
    ring = max(ring, sstep(px * 1.6, 0.0, abs(r - float(j) * 0.25)));
  }
  e = max(e, ring * 0.20);
  e = max(e, 0.42 * sstep(px * 1.2, 0.0, abs(p.x) / 0.46) * (p.y < 0.0 ? 1.0 : 0.0));
  e = max(e, 0.50 * exp(-age * 240.0));
  e *= (r < 1.0 ? 1.0 : 0.0) * sstep(1.0, 0.985, r);

  float m = texture(uOverlay, U).r * 0.75;
  vec2 a = vec2(U.x * 1024.0, U.y * 768.0);
  m = max(m, znum((a - vec2(24.0, 650.0)) / 24.0, rg, 4) * 0.95);
  m = max(m, znum((a - vec2(865.0, 650.0)) / 24.0, rg * 0.25, 3) * 0.95);

  vec3 col = mix(vec3(1.0, 0.42, 0.03), vec3(1.0, 0.74, 0.30), clamp(e * 1.2 - 0.35, 0.0, 1.0)) * pow(max(e, 0.0), 1.35)
           + vec3(1.0, 0.42, 0.03) * m * 0.55
           + vec3(0.005, 0.0022, 0.0004);

  // Exact UE5 UI gamma lift: pow(saturate(col * 1.9), 0.62) + gentle CRT scanline
  vec3 uiCol = pow(clamp(col * 1.9, 0.0, 1.0), vec3(0.62)) * (0.96 + 0.04 * sin(U.y * 900.0));
  fragColor = vec4(uiCol, 1.0);
}
`;function sh(s,t,e){const i=s.createShader(t);if(s.shaderSource(i,e),s.compileShader(i),!s.getShaderParameter(i,s.COMPILE_STATUS))throw new Error(`Radar shader compile error: ${s.getShaderInfoLog(i)}`);return i}class yg{canvas;texture;gl=null;prog=null;vao=null;texMap=null;texOvl=null;loc={};readyMap=!1;readyOvl=!1;frameCounter=0;constructor(){this.canvas=document.createElement("canvas"),this.canvas.width=512,this.canvas.height=384,this.texture=new Yh(this.canvas),this.texture.colorSpace=be,this.texture.flipY=!1;const t=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!0});if(!t)return;this.gl=t;const e=sh(t,t.VERTEX_SHADER,Mg),i=sh(t,t.FRAGMENT_SHADER,_g),a=t.createProgram();if(t.attachShader(a,e),t.attachShader(a,i),t.linkProgram(a),!t.getProgramParameter(a,t.LINK_STATUS)){console.error("Radar link error:",t.getProgramInfoLog(a));return}this.prog=a;const n=t.createVertexArray();t.bindVertexArray(n);const r=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,r),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);const o=t.getAttribLocation(a,"aPos");t.enableVertexAttribArray(o),t.vertexAttribPointer(o,2,t.FLOAT,!1,0,0),t.bindVertexArray(null),this.vao=n;for(const c of["uRadarMap","uOverlay","uP","uS","uC","uN","uG"])this.loc[c]=t.getUniformLocation(a,c);this.texMap=this.createPlaceholderTex(t),this.texOvl=this.createPlaceholderTex(t),this.loadTex(t,this.texMap,"assets/textures/T_radar.webp",!0,()=>{this.readyMap=!0}),this.loadTex(t,this.texOvl,"assets/textures/T_ecrane.webp",!1,()=>{this.readyOvl=!0})}createPlaceholderTex(t){const e=t.createTexture();return t.bindTexture(t.TEXTURE_2D,e),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),e}loadTex(t,e,i,a,n){const r=new Image;r.src=i,r.onload=()=>{t.bindTexture(t.TEXTURE_2D,e),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),a?(t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR)):t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),n()}}update(t){const e=this.gl;if(!e||!this.prog||!this.vao||!t.RadV&&t.Cam!==0&&this.frameCounter>2||(this.frameCounter++,this.frameCounter%2!==0&&this.frameCounter>2&&this.readyMap&&this.readyOvl))return;e.viewport(0,0,this.canvas.width,this.canvas.height),e.useProgram(this.prog),e.bindVertexArray(this.vao),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.texMap),e.uniform1i(this.loc.uRadarMap,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,this.texOvl),e.uniform1i(this.loc.uOverlay,1);const i=Math.cos(t.Psi),a=Math.sin(t.Psi);e.uniform4f(this.loc.uP,t.RaX,t.RaY,i,a);const n=Math.floor(t.Balr/(Math.PI*2));let r=t.Balr-n*Math.PI*2;r>Math.PI&&(r-=Math.PI*2),e.uniform4f(this.loc.uS,r,t.RazaR,n,1);const o=Math.max(t.Lf-12.94,4.5),c=17.3+12.94;e.uniform4f(this.loc.uC,o,t.Bl,c,t.Yl);const h=new Float32Array(36);for(let d=0;d<9;d++)h[d*4+0]=t.NavX[d],h[d*4+1]=t.NavY[d],h[d*4+2]=Math.cos(t.NavU[d]),h[d*4+3]=Math.sin(t.NavU[d]);e.uniform4fv(this.loc.uN,h);const l=new Float32Array(32);for(let d=0;d<8;d++)d+.5<t.NrB&&t.BgL[d]<.5?(l[d*4+0]=t.BgX[d],l[d*4+1]=t.BgY[d],l[d*4+2]=Math.cos(t.BgU[d]),l[d*4+3]=Math.sin(t.BgU[d])):(l[d*4+0]=9e5,l[d*4+1]=0,l[d*4+2]=1,l[d*4+3]=0);e.uniform4fv(this.loc.uG,l),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null),this.texture.needsUpdate=!0}}const Sg=`#version 300 es
in vec2 aPos;
out vec2 vU;
void main() {
  vU = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,dl=`
float sstep(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}
float zh(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030) + 0.137);
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float zseg(vec2 p, vec2 a, vec2 b) {
  p -= a;
  b -= a;
  return sstep(0.13, 0.07, length(p - b * clamp(dot(p, b) / dot(b, b), 0.0, 1.0)));
}
float zdig(vec2 p, int n) {
  if (p.x < -0.2 || p.y < -0.2 || p.x > 1.2 || p.y > 2.2) return 0.0;
  int K[10] = int[10](119, 36, 93, 109, 46, 107, 123, 37, 127, 111);
  int m = K[clamp(n, 0, 9)];
  float r = 0.0;
  p.x += (p.y - 1.0) * 0.10;
  if ((m & 1) != 0)  r = max(r, zseg(p, vec2(0.18, 0.05), vec2(0.82, 0.05)));
  if ((m & 2) != 0)  r = max(r, zseg(p, vec2(0.05, 0.18), vec2(0.05, 0.86)));
  if ((m & 4) != 0)  r = max(r, zseg(p, vec2(0.95, 0.18), vec2(0.95, 0.86)));
  if ((m & 8) != 0)  r = max(r, zseg(p, vec2(0.18, 1.00), vec2(0.82, 1.00)));
  if ((m & 16) != 0) r = max(r, zseg(p, vec2(0.05, 1.14), vec2(0.05, 1.82)));
  if ((m & 32) != 0) r = max(r, zseg(p, vec2(0.95, 1.14), vec2(0.95, 1.82)));
  if ((m & 64) != 0) r = max(r, zseg(p, vec2(0.18, 1.95), vec2(0.82, 1.95)));
  return r;
}
float znum(vec2 p, float v, int c) {
  float r = 0.0;
  for (int i = 0; i < 4; i++) {
    if (i >= c) break;
    float q = floor(v / pow(10.0, float(i)) + 0.01);
    if (i == 0 || q > 0.5) {
      r = max(r, zdig(p - vec2(float(c - 1 - i) * 1.45, 0.0), int(mod(q, 10.0))));
    }
  }
  return r;
}
`,Tg=`#version 300 es
precision highp float;

in vec2 vU;
out vec4 fragColor;

uniform sampler2D uDepthMap;
uniform sampler2D uOverlay;
uniform float uTime;
uniform vec4 uS;     // (IstT, Ceas, 0, 0)
uniform vec4 uK;     // (Pesc, Alarm, AdA, 0)
uniform vec4 uH[8];  // 16 history samples packed as (x0,y0,x1,y1)
${dl}

vec2 getH(int idx) {
  int k = clamp(idx, 0, 15);
  vec4 v = uH[k >> 1];
  return (k & 1) == 0 ? v.xy : v.zw;
}

void main() {
  vec2 U = vU;
  float x = (U.x * 1024.0 - 30.0) / 850.0;
  float y = (U.y - 0.23) / 0.73 * 12.0;
  float e = 0.0;
  float al = uK.y * step(fract(uTime * 1.6), 0.62);

  if (x > 0.0 && x < 1.0 && y > 0.0 && y < 12.0) {
    float cn = floor((1.0 - x) * 240.0 + uS.y * 17.1428) / 17.1428 - uS.y;
    float a = max(cn, 0.0);
    vec2 g;
    if (a < uS.x) {
      g = mix(getH(0), getH(1), a / max(uS.x, 0.001));
    } else {
      float q = a - uS.x;
      int i = min(int(floor(q)), 13);
      g = mix(getH(i + 1), getH(i + 2), clamp(q - float(i), 0.0, 1.0));
    }
    float dp = textureLod(uDepthMap, vec2((g.x + 8100.0) / 16384.0, (g.y + 1900.0) / 4096.0), 0.0).r * 16.0;
    vec2 cl = vec2(floor(cn * 17.1428 + 0.5 + floor(uS.y * 17.1428)), floor(y * 16.0));
    float n0 = zh(fract(cl * vec2(0.0137, 0.0711)) * 211.0);
    dp += (zh(vec2(cl.x * 0.317, 3.0)) - 0.5) * 0.10;
    float o = y - dp;
    e = o > 0.0
      ? max(sstep(0.9, 0.35, o), 0.62 * exp(-o * 0.55) * mix(0.45, 1.15, n0))
      : sstep(-0.09, 0.0, o) * 0.8;
    float o2 = y - 2.0 * dp;
    if (o2 > 0.0) e = max(e, 0.26 * exp(-o2 * 1.1) * mix(0.4, 1.2, n0));
    e = max(e, step(y, 0.55 + 0.35 * n0) * (0.70 - 0.35 * y));
    e = max(e, (o < -0.25 ? 1.0 : 0.0) * step(0.988, n0) * 0.45);
    if (abs(y - uK.x) < 0.05 && fract(x * 34.0) < 0.55) e = max(e, 0.75);
  }

  float m = texture(uOverlay, U).g * 0.8;
  vec2 a = vec2(U.x * 1024.0, U.y * 966.0);
  float v = floor(max(uK.z, 0.0) * 10.0 + 0.5);
  float u = floor(max(uK.z - uK.x, 0.0) * 10.0 + 0.5);
  float g1 = max(znum((a - vec2(596.0, 38.0)) / vec2(62.0, 50.0), floor(v / 10.0), 2), zdig((a - vec2(810.0, 38.0)) / vec2(62.0, 50.0), int(mod(v, 10.0))));
  g1 = max(g1, sstep(11.0, 7.0, length(a - vec2(778.0, 138.0))));
  float g2 = max(znum((a - vec2(300.0, 126.0)) / 28.0, floor(u / 10.0), 2), zdig((a - vec2(398.0, 126.0)) / 28.0, int(mod(u, 10.0))));
  g2 = max(g2, sstep(7.0, 4.0, length(a - vec2(386.0, 182.0))));
  m = max(m, max(g1, g2) * (uK.y > 0.5 ? 0.25 + 0.9 * al : 1.0));

  vec3 G = vec3(0.16, 1.0, 0.46);
  vec3 col = G * pow(clamp(e, 0.0, 1.0), 1.3) * 0.95 + G * m * 0.62 + vec3(0.003, 0.018, 0.011) + vec3(0.0, 0.06, 0.02) * al;
  vec3 uiCol = pow(clamp(col * 1.15, 0.0, 1.0), vec3(0.62));
  fragColor = vec4(uiCol, 1.0);
}
`,Eg=`#version 300 es
precision highp float;

in vec2 vU;
out vec4 fragColor;

uniform sampler2D uDepthMap;
uniform sampler2D uOverlay;
uniform float uTime;
uniform vec4 uS;
uniform vec4 uK;
uniform vec4 uH[8];
${dl}

vec2 getH(int idx) {
  int k = clamp(idx, 0, 15);
  vec4 v = uH[k >> 1];
  return (k & 1) == 0 ? v.xy : v.zw;
}

void main() {
  vec2 U = vU;
  float t = (U.y - 0.045) / 0.755;
  float y = t * 12.0;
  float xa = 0.80 - 0.10 * (1.0 - (2.0 * t - 1.0) * (2.0 * t - 1.0));
  float x = U.x / xa;
  float e = 0.0;
  float al = uK.y * step(fract(uTime * 1.6), 0.62);

  if (x < 1.0 && t > 0.0 && t < 1.0) {
    float cn = floor((1.0 - x) * 240.0 + uS.y * 17.1428) / 17.1428 - uS.y;
    float a = max(cn, 0.0);
    vec2 g;
    if (a < uS.x) {
      g = mix(getH(0), getH(1), a / max(uS.x, 0.001));
    } else {
      float r = a - uS.x;
      int i = min(int(floor(r)), 13);
      g = mix(getH(i + 1), getH(i + 2), clamp(r - float(i), 0.0, 1.0));
    }
    float dp = textureLod(uDepthMap, vec2((g.x + 8100.0) / 16384.0, (g.y + 1900.0) / 4096.0), 0.0).r * 16.0;
    vec2 cl = vec2(floor(cn * 17.1428 + 0.5 + floor(uS.y * 17.1428)), floor(y * 22.0));
    float n0 = zh(fract(cl * vec2(0.0137, 0.0711)) * 211.0);
    dp += (zh(vec2(cl.x * 0.317, 3.0)) - 0.5) * 0.12;
    float o = y - dp;
    e = o > 0.0
      ? max(sstep(0.55, 0.12, o), 0.70 * exp(-o * 1.15) * mix(0.25, 1.25, n0))
      : sstep(-0.07, 0.0, o);
    float o2 = y - 2.0 * dp;
    if (o2 > 0.0) e = max(e, 0.30 * exp(-o2 * 1.6) * mix(0.2, 1.3, n0));
    e = max(e, step(y, 0.32 + 0.22 * n0) * 0.9);
    e = max(e, (o < -0.25 ? 1.0 : 0.0) * step(0.992, n0) * 0.45);
    if (abs(y - uK.x) < 0.035 && fract(x * 30.0) < 0.5) e = max(e, 0.55);
  }

  float m = texture(uOverlay, U).b;
  float jos = step(0.822, U.y);
  float gr = sstep(0.030, 0.0, abs(fract(y * 0.5 + 0.5) - 0.5) * 2.0) * step(0.0, t) * step(t, 1.0) * step(x, 1.0);
  float pn = zh(floor(U * vec2(300.0, 740.0)));
  vec3 pap = vec3(0.46, 0.44, 0.375) * mix(0.90, 1.05, pn) * (1.0 - 0.10 * sstep(0.25, 0.0, U.x));
  pap = mix(pap, vec3(0.20, 0.27, 0.22), gr * 0.55);
  pap = mix(pap, vec3(0.016, 0.013, 0.015), clamp(e * 1.1, 0.0, 1.0) * 0.95);
  pap = mix(pap, vec3(0.05, 0.035, 0.03), m * 0.95);
  pap *= sstep(0.0, 0.02, U.x) * sstep(0.0, 0.008, U.y);

  vec2 a = vec2((U.x * 1024.0 - 215.0) / 1.55 + 596.0, (U.y * 2530.0 - 2290.0) / 1.55 + 38.0);
  float v = floor(max(uK.z, 0.0) * 10.0 + 0.5);
  float g1 = max(znum((a - vec2(596.0, 38.0)) / vec2(62.0, 50.0), floor(v / 10.0), 2), zdig((a - vec2(810.0, 38.0)) / vec2(62.0, 50.0), int(mod(v, 10.0))));
  g1 = max(g1, sstep(11.0, 7.0, length(a - vec2(778.0, 138.0))));
  float cf = max(g1 * (uK.y > 0.5 ? 0.25 + 0.9 * al : 1.0), m * 0.55);

  vec3 col = jos > 0.5
    ? vec3(0.010, 0.011, 0.011) + cf * vec3(1.0, 0.34, 0.05) * 1.45
    : pap * 1.25;
  fragColor = vec4(pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}
`;function rh(s,t,e){const i=s.createShader(t);if(s.shaderSource(i,e),s.compileShader(i),!s.getShaderParameter(i,s.COMPILE_STATUS))throw new Error(`Sonar shader compile error: ${s.getShaderInfoLog(i)}`);return i}class oh{canvas;texture;gl=null;prog=null;vao=null;texDepth=null;texOvl=null;loc={};constructor(t,e,i){this.canvas=document.createElement("canvas"),this.canvas.width=t,this.canvas.height=e,this.texture=new Yh(this.canvas),this.texture.colorSpace=be,this.texture.flipY=!1;const a=this.canvas.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!0});if(!a)return;this.gl=a;const n=rh(a,a.VERTEX_SHADER,Sg),r=rh(a,a.FRAGMENT_SHADER,i),o=a.createProgram();if(a.attachShader(o,n),a.attachShader(o,r),a.linkProgram(o),!a.getProgramParameter(o,a.LINK_STATUS)){console.error("Sonar link error:",a.getProgramInfoLog(o));return}this.prog=o;const c=a.createVertexArray();a.bindVertexArray(c);const h=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,h),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW);const l=a.getAttribLocation(o,"aPos");a.enableVertexAttribArray(l),a.vertexAttribPointer(l,2,a.FLOAT,!1,0,0),a.bindVertexArray(null),this.vao=c;for(const d of["uDepthMap","uOverlay","uTime","uS","uK","uH"])this.loc[d]=a.getUniformLocation(o,d);this.texDepth=this.makePlaceholder(a),this.texOvl=this.makePlaceholder(a)}makePlaceholder(t){const e=t.createTexture();return t.bindTexture(t.TEXTURE_2D,e),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([90,90,90,255])),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),e}uploadDepth(t){const e=this.gl;!e||!this.texDepth||(e.bindTexture(e.TEXTURE_2D,this.texDepth),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t))}uploadOverlay(t){const e=this.gl;!e||!this.texOvl||(e.bindTexture(e.TEXTURE_2D,this.texOvl),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t))}draw(t,e){const i=this.gl;!i||!this.prog||!this.vao||(i.viewport(0,0,this.canvas.width,this.canvas.height),i.useProgram(this.prog),i.bindVertexArray(this.vao),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,this.texDepth),i.uniform1i(this.loc.uDepthMap,0),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,this.texOvl),i.uniform1i(this.loc.uOverlay,1),i.uniform1f(this.loc.uTime,t.RealTime),i.uniform4f(this.loc.uS,t.IstT,t.Ceas,0,0),i.uniform4f(this.loc.uK,t.Pesc,t.Alarm,t.AdA,0),i.uniform4fv(this.loc.uH,e),i.drawArrays(i.TRIANGLE_STRIP,0,4),i.bindVertexArray(null),this.texture.needsUpdate=!0)}}class wg{uiSurf;paperSurf;frameCounter=0;get canvas(){return this.uiSurf.canvas}get texture(){return this.uiSurf.texture}get paperCanvas(){return this.paperSurf.canvas}get paperTexture(){return this.paperSurf.texture}constructor(){this.uiSurf=new oh(480,456,Tg),this.paperSurf=new oh(512,512,Eg);const t=new Image;t.src="assets/textures/T_adanc.webp",t.onload=()=>{this.uiSurf.uploadDepth(t),this.paperSurf.uploadDepth(t)};const e=new Image;e.src="assets/textures/T_ecrane.webp",e.onload=()=>{this.uiSurf.uploadOverlay(e),this.paperSurf.uploadOverlay(e)}}update(t){if(this.frameCounter++,this.frameCounter%2!==0&&this.frameCounter>2)return;const e=t.SonV||this.frameCounter<=2,i=t.Cam===0||this.frameCounter<=2;if(!e&&!i)return;const a=new Float32Array(32);a[0]=t.PrX,a[1]=t.PrY;for(let n=0;n<15;n++)a[(n+1)*2+0]=t.IX[n],a[(n+1)*2+1]=t.IY[n];e&&this.uiSurf.draw(t,a),i&&this.paperSurf.draw(t,a)}}function $e(s,t,e){return s<t?t:s>e?e:s}function ln(s,t,e,i){return s+(t-s)*Math.min(e*i,1)}class Ag{canvas;ctx;bordImg=null;meniuImg=null;hartaImg=null;tintCache=new Map;vitA=0;rotA=0;tonA=0;manB=0;manT=0;flsA=0;lastT=0;Ls=1920;Hs=1080;Sc=1;Mj=960;Jos=967;Cr=1;Cg=1;Cb=1;constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.loadImage("assets/textures/T_bord.webp",e=>{this.bordImg=e,this.tintCache.clear()}),this.loadImage("assets/textures/T_meniu.webp",e=>this.meniuImg=e),this.loadImage("assets/textures/T_harta.webp",e=>this.hartaImg=e)}loadImage(t,e){const i=new Image;i.src=t,i.onload=()=>e(i)}resize(){const t=Math.min(window.devicePixelRatio||1,2),e=this.canvas.clientWidth||window.innerWidth,i=Math.max(this.canvas.clientHeight||window.innerHeight,1);this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(i*t)}getTintedBordSprite(t,e,i,a,n,r,o){if(!this.bordImg)return null;const c=`${t}|${e}|${i}|${a}|${Math.round(n*255)}|${Math.round(r*255)}|${Math.round(o*255)}`,h=this.tintCache.get(c);if(h)return h;const l=Math.max(1,Math.round(i)),d=Math.max(1,Math.round(a)),f=document.createElement("canvas");f.width=l,f.height=d;const p=f.getContext("2d");p.drawImage(this.bordImg,t,e,i,a,0,0,l,d);const m=p.getImageData(0,0,l,d),g=m.data,b=Math.pow($e(n,0,1),1/2.2),u=Math.pow($e(r,0,1),1/2.2),M=Math.pow($e(o,0,1),1/2.2);for(let v=0;v<g.length;v+=4)g[v]=Math.round(g[v]*b),g[v+1]=Math.round(g[v+1]*u),g[v+2]=Math.round(g[v+2]*M);return p.putImageData(m,0,0),this.tintCache.size>48&&this.tintCache.clear(),this.tintCache.set(c,f),f}culoare(t,e,i){this.Cr=t,this.Cg=e,this.Cb=i}linToCss(t,e,i,a){const n=Math.round(Math.pow($e(t,0,1),.45454545454545453)*255),r=Math.round(Math.pow($e(e,0,1),1/2.2)*255),o=Math.round(Math.pow($e(i,0,1),1/2.2)*255);return`rgba(${n},${r},${o},${$e(a,0,1).toFixed(3)})`}drept(t,e,i,a,n,r,o,c){this.ctx.fillStyle=this.linToCss(n,r,o,c),this.ctx.fillRect(t,e,i,a)}img(t,e,i,a,n,r,o,c,h,l){if(!this.bordImg)return;const d=this.ctx,f=this.Mj+(n-o*.5)*this.Sc,p=this.Jos+(r-c*.5)*this.Sc,m=o*this.Sc,g=c*this.Sc,b=this.Cr<.999||this.Cg<.999||this.Cb<.999,u=b?this.getTintedBordSprite(t,e,i,a,this.Cr,this.Cg,this.Cb):this.bordImg;u&&(d.save(),h<.999&&(d.globalAlpha=$e(h,0,1)),Math.abs(l)>.01?(d.translate(f+m*.5,p+g*.5),d.rotate(l*Math.PI/180),b?d.drawImage(u,-m*.5,-g*.5,m,g):d.drawImage(u,t,e,i,a,-m*.5,-g*.5,m,g)):b?d.drawImage(u,f,p,m,g):d.drawImage(u,t,e,i,a,f,p,m,g),d.restore())}drawText(t,e,i,a,n,r,o,c,h){const l=this.ctx,d=Math.max(8,Math.round(h*42));l.font=c==="Mas"?`700 ${d}px "Courier New", Consolas, monospace`:`600 ${d}px Georgia, "Times New Roman", serif`,l.fillStyle=this.linToCss(e,i,a,n),l.textAlign="left",l.textBaseline="top",l.fillText(t,r,o)}measureText(t,e,i){const a=Math.max(8,Math.round(i*42));return this.ctx.font=e==="Mas"?`700 ${a}px "Courier New", Consolas, monospace`:`600 ${a}px Georgia, "Times New Roman", serif`,[this.ctx.measureText(t).width,a*1.15]}render(t,e,i){const a=this.ctx,n=Math.min(window.devicePixelRatio||1,2);this.Ls=this.canvas.clientWidth||window.innerWidth,this.Hs=Math.max(this.canvas.clientHeight||window.innerHeight,1),this.Sc=Math.min(this.Hs/1080,this.Ls/1960),this.Mj=this.Ls*.5,this.Jos=this.Hs-113*this.Sc;const r=t.RealTime,o=$e(r-this.lastT,0,.1);if(this.lastT=r,a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,this.Ls,this.Hs),this.culoare(1,1,1),t.FotT<1&&(t.Meniu?this.drawMeniul(t):this.drawBord(t,e,i,o)),this.flsA>0&&this.drept(0,0,this.Ls,this.Hs,1,1,1,this.flsA*.55),this.flsA=t.FotF,r<4.5&&t.FotT<1){const c=$e((4.5-r)/1,0,1);this.drept(0,0,this.Ls,this.Hs,0,0,0,c),this.culoare(1,1,1),this.img(1472,472,1760,540,0,t.Meniu?-604:-467,880,270,c,0);const h="Harta porturilor: © contribuitorii OpenStreetMap",[l]=this.measureText(h,"Lit",this.Sc*.45);this.drawText(h,.55,.52,.46,c,this.Mj-l*.5,this.Hs-54*this.Sc,"Lit",this.Sc*.45)}}drawMeniul(t){this.culoare(1,1,1),this.img(1472,472,1760,540,0,-604,880,270,1,0),this.mbuc(0,0,0,900,452),this.mbut(t,65+Math.round(t.OraZ),1),this.mbut(t,t.MisS?103+t.MisF:103,1),this.mbut(t,t.PortP===0?54:t.PortP===1?52:t.PortP===2?51:53,1),(t.NrB<.5||t.NrB>1.5)&&this.mbut(t,Math.round((t.NrB>4.5?60:55)+t.NrB*.5),1),t.NrB>.5&&this.mbut(t,Math.round(58+t.Inc*2),1),t.BtH>50&&this.mbut(t,t.BtH,0);const e="Harta porturilor: © contribuitorii OpenStreetMap",[i]=this.measureText(e,"Lit",this.Sc*.44);this.drawText(e,.8,.78,.72,.9,this.Mj-i*.5,this.Hs-38*this.Sc,"Lit",this.Sc*.44)}mbuc(t,e,i,a,n){if(!this.meniuImg)return;const r=this.Mj+(t-a*.5)*this.Sc,o=this.Jos+(-255+e-n*.5)*this.Sc,c=900+2*t-a,h=i*908+452+2*e-n;this.ctx.drawImage(this.meniuImg,c,h,2*a,2*n,r,o,a*this.Sc,n*this.Sc)}mbut(t,e,i){const a=t.data.MEN[String(e)];if(!a)return;const[,n,r,o,c]=a,h=n,l=-r,d=o,f=c;if(i>.5)this.mbuc(h,l,1,d+3,f+3);else{const p=t.BtF>0?0:1;this.drept(this.Mj+(h-d*.5)*this.Sc,this.Jos+(-255+l-f*.5)*this.Sc,d*this.Sc,f*this.Sc,p,p*.9,p*.6,p>.5?.16:.45)}}drawBord(t,e,i,a){this.culoare(1,1,1),this.img(0,0,3040,468,0,0,1520,234,1,0),this.img(3040,0,440,468,-852,0,220,234,1,0),this.img(3480,0,440,468,852,0,220,234,1,0),this.img(0,1110,610,216,-807.5,-152.5,305,108,1,0),this.img(3850,680,240,112,852,-127,120,56,1,0);const n=t.Cam===0?2:t.Cam===2?5:t.Cam===5?6:t.Cam===6?7:t.Cam>6?t.Cam+(t.Cam>9?39:18):t.Cam;this.buton(t,n,1),t.Stare===3&&this.buton(t,11,1),t.RadV&&this.buton(t,13,1),t.SonV&&this.buton(t,14,1),t.Harta&&this.buton(t,15,1),t.GlOn&&this.buton(t,17,1),t.Ajutor&&this.buton(t,16,1),t.Pilot&&this.buton(t,18,1),t.InPauza&&this.buton(t,21,1),t.FotF>0&&this.buton(t,28,1),t.AncS&&this.buton(t,48,1),t.BtH>0&&(t.BtH<29||t.BtH===48||t.BtH===49||t.BtH===50)&&this.buton(t,t.BtH,0),this.vitA=ln(this.vitA,$e(t.VpF*3.6,-15.4,25.4),a,6),this.rotA=ln(this.rotA,$e(t.R*3437.75,-31,31),a,4);const r=Math.round(t.Masa/1e3);this.tonA=ln(this.tonA,r,a,5),Math.abs(this.tonA-r)<.6&&(this.tonA=r+.001);const o=Math.max(0,488.7-t.Xc/1e3);if(this.tambur(-665,-47,o,100,0),this.tambur(-639,-47,o,10,0),this.tambur(-613,-47,o,1,0),this.drept(this.Mj-597*this.Sc,this.Jos-36*this.Sc,4*this.Sc,5*this.Sc,.75,.7,.6,1),this.tambur(-577,-47,o,.1,1),this.tambur(-673,27,this.tonA,1e4,0),this.tambur(-647,27,this.tonA,1e3,0),this.tambur(-621,27,this.tonA,100,0),this.tambur(-595,27,this.tonA,10,0),this.tambur(-569,27,this.tonA,1,0),this.culoare(1,1,1),t.NrB>4.5){const c=(t.NrB>6.5?3:0)+(t.Inc>.8?2:t.Inc>.2?1:0);this.img(900,1560+c*68,400,68,-621,76,200,34,1,0)}else{const c=t.NrB<.5?0:(t.NrB>2.5?4:1)+(t.Inc>.8?2:t.Inc>.2?1:0);this.img(3240,472+c*68,400,68,-621,76,200,34,1,0)}if(t.NrB>t.Nl+.5||t.NrB>.5&&t.NrB<1.5){this.drept(this.Mj-720*this.Sc,this.Jos+60*this.Sc,198*this.Sc,32*this.Sc,.6,.55,.42,1);const c=t.NrB<1.5?t.Nl>.5?"1 barjă goală":"fără barjă":`${Math.round(t.Nl)} din ${Math.round(t.NrB)} legate`,[h,l]=this.measureText(c,"Mas",this.Sc*.44);this.drawText(c,.012,.01,.008,1,this.Mj-621*this.Sc-h*.5,this.Jos+76*this.Sc-l*.5,"Mas",this.Sc*.44)}if(t.ConV&&t.NrB>.5&&this.drawSchita(t),this.telegraf(-400,t.TrB,t.PwB,a),this.telegraf(400,t.TrT,t.PwT,a),this.ac(-200,this.vitA*5.6),this.culoare(.62,.3,.02),this.img(1876,1016,400,400,0,0,192,192,1,t.RudO*3),this.ac(0,t.Rud*3),this.ac(200,this.rotA*4),t.Pilot&&this.bec(560,-40,.25,1,.25),t.Timp>1.5&&t.Timp<3&&this.bec(682,-40,1,.55,.06),t.Timp>3&&this.bec(560,40,1,.55,.06),(t.RadT>0||t.GlOn)&&this.bec(682,40,1,.1,.05),this.culoare(1,1,1),t.MesajT>0&&t.Mesaj){const[c]=this.measureText(t.Mesaj,"Mas",this.Sc*.52),h=Math.min(1,1090*this.Sc/Math.max(c,1)),l=c*h/this.Sc;this.banda(1076,-l*.5-14,-170,l+28,12),this.drawText(t.Mesaj,.012,.01,.008,1,this.Mj-c*h*.5,this.Jos-(170+13*h)*this.Sc,"Mas",this.Sc*.52*h)}if(t.RadT>0&&t.RadText){const[c]=this.measureText(t.RadText,"Mas",this.Sc*.4),h=c/this.Sc,l=(48*this.Sc-this.Jos)/this.Sc;this.banda(952,62-h*.5-55,l,h+114,96),this.drawText(t.RadText,.012,.01,.008,1,this.Mj+(62-h*.5+45)*this.Sc,36*this.Sc,"Mas",this.Sc*.4)}if(t.MisS&&t.MisText){const[c]=this.measureText(t.MisText,"Mas",this.Sc*.4),h=Math.min(1,1120*this.Sc/Math.max(c,1)),l=c<990*this.Sc?0:72,d=c*h/this.Sc,f=(112*this.Sc-this.Jos)/this.Sc;this.banda(1076,l-d*.5-14,f,d+28,12),this.drawText(t.MisText,.012,.01,.008,1,this.Mj+(l-d*.5)*this.Sc,100*this.Sc,"Mas",this.Sc*.4*h)}if(t.GlOn){const c=t.GlSt===1?t.GlTitlu:t.GlSt===3?"Spotify nu e pornit":"se caută postul...",[h]=this.measureText(c,"Lit",this.Sc*.48),l=h/this.Sc,d=this.Ls*.5/this.Sc-24-l-116-(t.RadV?400:0);this.banda(1200,d,-389,l+116,96),this.drawText(c,.95,.6,.2,1,this.Mj+(d+100)*this.Sc,this.Jos-400*this.Sc,"Lit",this.Sc*.48)}if(t.Ajutor){this.culoare(1,1,1);const c=(169*this.Sc-this.Jos)/this.Sc;this.img(0,472,880,620,234-this.Ls*.5/this.Sc,c,440,310,1,0)}if(t.Harta){this.culoare(1,1,1);const c=(273*this.Sc-this.Jos)/this.Sc;this.img(884,472,568,1044,this.Ls*.5/this.Sc-158,c,284,522,1,0),this.drawHrt(t)}if(t.RadV&&(this.culoare(1,1,1),this.img(1472,1420,800,624,this.Ls*.5/this.Sc-210,-293,400,312,1,0),this.ctx.drawImage(e.canvas,this.Ls-386*this.Sc,this.Jos-425*this.Sc,352*this.Sc,264*this.Sc)),t.SonV&&(this.culoare(1,1,1),this.img(2280,1420,636,606,152-this.Ls*.5/this.Sc,-330,276,263,1,0),this.ctx.drawImage(i.canvas,34.8*this.Sc,this.Jos-440.7*this.Sc,234.4*this.Sc,221.4*this.Sc)),t.InPauza){const c="PAUZĂ. Apasă încă o dată PAUZĂ (Tab) ca să continui.",[h]=this.measureText(c,"Mas",this.Sc*.52),l=h/this.Sc;this.banda(1076,-l*.5-14,-230,l+28,12),this.drawText(c,.3,.012,.008,1,this.Mj-h*.5,this.Jos-243*this.Sc,"Mas",this.Sc*.52)}}buton(t,e,i){this.culoare(1,1,1);let a=Math.trunc((e-.5)/12);const n=e-1-12*a;let o=89*(n-2*Math.trunc(n*.5+.1))-44.5,c=33*Math.trunc(n*.5+.1)-82.5;if(a>1.5){if(c=-136,e>26.5&&(c=-169,o=e>40?44.5:-44.5),e>48.5&&(o=133.5,c=e<49.5?-136:-169),a=0,e>27.5&&e<40){if(o=1704,c=-127,i>.5){this.img(3883,825,174,62,852,c,87,31,1,0);return}}else if(i>.5){this.img(216+2*o-87,1438+2*(c+152.5)-31,174,62,o-852,c,87,31,1,0);return}}if(i>.5)this.img(2920+444*a+220+2*o-87,1794+2*c-31,174,62,1704*a-852+o,c,87,31,1,0);else{const h=t.BtF>0?0:1;this.drept(this.Mj+(1704*a-852+o-41)*this.Sc,this.Jos+(c-13)*this.Sc,82*this.Sc,26*this.Sc,h,h*.9,h*.6,h>.5?.16:.45)}}ac(t,e){this.culoare(0,0,0),this.img(1472,1016,400,400,t+3,5,200,200,.35,e),this.culoare(.012,.011,.01),this.img(1472,1016,400,400,t,0,200,200,1,e),this.culoare(1,1,1),this.img(3840,472,64,64,t,0,15,15,1,0),this.img(2684,1016,400,400,t,0,178,178,1,0)}telegraf(t,e,i,a){this.culoare(.75,.02,.01),this.img(1876,1016,400,400,t,0,236,236,1,i*120),this.culoare(0,0,0);let n=e*40;t<0?(this.manB=ln(this.manB,n,a,9),n=this.manB):(this.manT=ln(this.manT,n,a,9),n=this.manT),this.img(2280,1016,400,400,t+4,6,200,200,.4,n),this.culoare(.42,.25,.06),this.img(2280,1016,400,400,t,0,200,200,1,n),this.culoare(1,1,1),this.img(3840,472,64,64,t,0,22,22,1,0),this.img(2684,1016,400,400,t,0,178,178,1,0)}tambur(t,e,i,a,n){const r=i/a;let o=r-10*Math.trunc(r/10);o<0&&(o+=10);const c=o-Math.trunc(o),h=a*(e<0?10:1);h>1.5&&(o=o-c+Math.max(c*h-h+1,0)),this.culoare(1,1,1),this.img(3700+n*60,472+o*80,52,80,t,e,26,40,1,0),this.img(3820,472,8,80,t,e,26,40,1,0)}bec(t,e,i,a,n){this.culoare(i,a,n),this.img(3840,540,128,128,t,e,104,104,.95,0),this.culoare(1,.95,.85),this.img(3840,540,128,128,t,e,40,40,.8,0),this.culoare(1,1,1)}banda(t,e,i,a,n){this.culoare(1,1,1),this.img(3240,t,n*2,120,e+n*.5,i,n,60,1,0),this.img(3440,t,48,120,e+(a+n-12)*.5,i,Math.max(4,a-n-12),60,1,0),this.img(3520,t,24,120,e+a-6,i,12,60,1,0)}drawSchita(t){const e=14-this.Ls*.5/this.Sc,i=-642;this.culoare(1,1,1),this.img(0,1560,880,400,e+210,i+90,440,200,1,0),this.img(472,1976,68,48,e+33,i+62,34,24,1,0);const a=t.Inc>.8?0:t.Inc>.2?1:2;for(let n=0;n<8;n++){if(n+.5>=t.NrB)continue;if(t.BgL[n]>.5){const l=e+90+76*t.BgN[n],d=i+62+2.5*t.BgQ[n];this.culoare(1,1,1),this.img(10+154*a,1976,144,52,l,d,72,26,1,0),this.drept(this.Mj+(l-8)*this.Sc,this.Jos+(d-9)*this.Sc,16*this.Sc,18*this.Sc,.72,.66,.5,.92),this.drawText(String(n+1),.02,.015,.01,1,this.Mj+(l-5)*this.Sc,this.Jos+(d-8)*this.Sc,"Mas",this.Sc*.38),t.BtH===71+n&&this.drept(this.Mj+(l-36)*this.Sc,this.Jos+(d-13)*this.Sc,72*this.Sc,26*this.Sc,1,.85,.45,.28)}const r=Math.trunc(n*.25+.01),o=e+12+99*(n-4*r),c=i+112+31*r;this.culoare(1,1,1),this.img(680,1976,190,56,o+47.5,c+14,95,28,1,0),t.BgK[n]>-.5&&t.BgL[n]<.5&&this.drept(this.Mj+(o+2)*this.Sc,this.Jos+(c+2)*this.Sc,63*this.Sc,24*this.Sc,.1,.55,.12,.35),t.BtH===71+n&&this.drept(this.Mj+(o+2)*this.Sc,this.Jos+(c+2)*this.Sc,63*this.Sc,24*this.Sc,1,.7,.2,.3),t.BtH===81+n&&this.drept(this.Mj+(o+66)*this.Sc,this.Jos+(c+2)*this.Sc,27*this.Sc,24*this.Sc,1,.7,.2,.4),this.drawText(String(n+1),.3,.015,.01,1,this.Mj+(o+6)*this.Sc,this.Jos+(c+5)*this.Sc,"Mas",this.Sc*.42);const h=t.BgL[n]>.5?"legată":t.BgK[n]>-.5?"leagă":`${Math.round(t.BgD[n])} m`;this.drawText(h,.012,.01,.008,1,this.Mj+(o+19)*this.Sc,this.Jos+(c+7)*this.Sc,"Mas",this.Sc*.31),this.culoare(1,1,1),this.img(t.BgA[n]>.5?560:620,1976,48,48,o+79.5,c+14,22,22,1,0)}}drawHrt(t){if(!this.hartaImg)return;const e=this.ctx,i=Math.min(Math.max(t.Ax,t.Yc-330),t.Yc+330),a=.235*this.Sc,n=this.Ls-158*this.Sc,r=403*this.Sc,o=(i+1900)*.47-230,c=(6150-t.Xc)*.47-724;e.save(),e.beginPath(),e.rect(n-115*this.Sc,41*this.Sc,230*this.Sc,464*this.Sc),e.clip(),e.drawImage(this.hartaImg,o,c,460,928,n-115*this.Sc,41*this.Sc,230*this.Sc,464*this.Sc);const h=(M,v,x,y,w,A)=>{e.strokeStyle=w,e.lineWidth=Math.max(1.5,A),e.lineCap="butt",e.beginPath(),e.moveTo(M,v),e.lineTo(x,y),e.stroke()},l=(M,v,x,y,w)=>{const A=(M-t.Xc)*a,C=(v-i)*a;if(Math.abs(C)<108*this.Sc&&A>-98*this.Sc&&A<355*this.Sc){const S=n+C,_=r-A;h(S-Math.sin(x)*y*a,_+Math.cos(x)*y*a,S+Math.sin(x)*y*a,_-Math.cos(x)*y*a,this.linToCss(.42,.03,.01,1),w*this.Sc)}},d=[5,7,5,5,5,5,7,4,7];for(let M=0;M<9;M++)t.NavX[M]<5e4&&l(t.NavX[M],t.NavY[M],t.NavU[M],t.NavL[M],d[M]);for(let M=0;M<8;M++)t.BgL[M]<.5&&M+.5<t.NrB&&l(t.BgX[M],t.BgY[M],t.BgU[M],38,5);const f=Math.cos(t.Psi)*a,p=Math.sin(t.Psi)*a,m=n+(t.Yc-i+t.Yl*Math.cos(t.Psi))*a,g=r+t.Yl*Math.sin(t.Psi)*a,b=t.Lf-t.Xm,u=t.Xm+17.3;h(m+p*(b+10),g-f*(b+10),m-p*(u+10),g+f*(u+10),this.linToCss(.8,.68,.42,1),t.Bl*2*a+5*this.Sc),h(m+p*b,g-f*b,m-p*u,g+f*u,this.linToCss(.01,.03,.12,1),t.Bl*2*a+1*this.Sc),e.restore()}}const Rg=["motor_incet","motor_jumatate","motor_toata","motoare","apa2","trafic","fundal","port","pasageri","salupa","tren","macara_motor"],Cg=["petrecere","ponton","voci"];function dn(s,t,e,i){if(s<=t)return 1;if(s>=t+e)return 0;const a=(s-t)/e,n=i*Math.pow(a,.85);return Math.pow(10,n/20)}function rr(s,t,e,i,a){const n=Math.max(0,Math.min(1,(s-t)/Math.max(1,e-t)));return i*Math.pow(a/i,n)}class Pg{ctx=null;masterGain=null;radioGain=null;loops=new Map;streams=new Map;bufferCache=new Map;currentRadioSrc=null;unlocked=!1;muted=!1;unlock(){if(this.unlocked){this.ctx?.state==="suspended"&&this.ctx.resume().catch(()=>{});for(const e of this.streams.values())e.el.paused&&e.el.play().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t){this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.78,this.masterGain.connect(this.ctx.destination),this.radioGain=this.ctx.createGain(),this.radioGain.gain.value=1,this.radioGain.connect(this.masterGain),this.unlocked=!0;for(const e of Rg)this.initLoop(e);for(const e of Cg)this.initStream(e)}}initStream(t){if(!this.ctx||!this.masterGain)return;const e=new Audio(`assets/audio/${t}.mp3`);e.loop=!0,e.preload="auto";const i=this.ctx.createMediaElementSource(e),a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=16e3;const n=this.ctx.createGain();n.gain.value=1e-4,i.connect(a),a.connect(n),n.connect(this.masterGain),this.streams.set(t,{name:t,el:e,filter:a,gain:n}),e.play().catch(()=>{})}async fetchBuffer(t){if(!this.ctx)return null;const e=this.bufferCache.get(t);if(e)return e;try{const i=await fetch(`assets/audio/${t}`);if(!i.ok)return null;const a=await i.arrayBuffer(),n=await this.ctx.decodeAudioData(a);return this.bufferCache.set(t,n),n}catch{return null}}async initLoop(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.createGain();e.gain.value=1e-4,e.connect(this.masterGain);const i={name:t,gain:e,source:null,buffer:null,loading:!0};this.loops.set(t,i);const a=await this.fetchBuffer(`${t}.mp3`);if(i.loading=!1,!a||!this.ctx)return;i.buffer=a;const n=this.ctx.createBufferSource();n.buffer=a,n.loop=!0,n.connect(e),n.start(0,Math.random()*Math.max(.1,a.duration-.1)),i.source=n}setMuted(t){this.muted=t,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(t?0:.78,this.ctx.currentTime,.05)}playSfx(t,e=.8,i=1){!this.ctx||!this.masterGain||this.muted||this.fetchBuffer(`${t}.mp3`).then(a=>{if(!a||!this.ctx||!this.masterGain)return;const n=this.ctx.createBufferSource();n.buffer=a,n.playbackRate.value=Math.max(.4,Math.min(2,i));const r=this.ctx.createGain();r.gain.value=Math.max(.001,Math.min(1.5,e)),n.connect(r),r.connect(this.masterGain),n.start()})}playRadio(t){if(!(!this.ctx||!this.radioGain)){if(this.currentRadioSrc){try{this.currentRadioSrc.stop()}catch{}this.currentRadioSrc=null}this.fetchBuffer(`radio${t}.mp3`).then(e=>{if(!e||!this.ctx||!this.radioGain)return;const i=this.ctx.createBufferSource();i.buffer=e,i.connect(this.radioGain),i.start(),this.currentRadioSrc=i})}}setLoop(t,e,i=1){const a=this.loops.get(t);if(!a||!this.ctx)return;const n=this.ctx.currentTime;a.gain.gain.setTargetAtTime(Math.max(1e-4,Math.min(1.35,e)),n,.08),a.source&&a.source.playbackRate.setTargetAtTime(Math.max(.45,Math.min(2,i)),n,.08)}setStream(t,e,i){const a=this.streams.get(t);if(!a||!this.ctx)return;const n=this.ctx.currentTime;a.gain.gain.setTargetAtTime(Math.max(1e-4,Math.min(1.4,e)),n,.08),a.filter.frequency.setTargetAtTime(Math.max(400,Math.min(2e4,i)),n,.1)}getDebugLevels(){const t=e=>this.streams.get(e);return{unlocked:this.unlocked,state:this.ctx?.state??"uninitialized",petrecereGain:t("petrecere")?.gain.gain.value??0,pontonGain:t("ponton")?.gain.gain.value??0,vociGain:t("voci")?.gain.gain.value??0,petrecerePlaying:!(t("petrecere")?.el.paused??!0),pontonPlaying:!(t("ponton")?.el.paused??!0),vociPlaying:!(t("voci")?.el.paused??!0)}}update(t,e){if(!this.unlocked||!this.ctx)return;const i=t.soundState,a=t.Meniu?.35:1,n=e?e[0]:t.Xc,r=e?e[1]:t.Yc,o=e?e[2]:7;this.setLoop("motor_incet",i.motIVol*.55*a,i.motIPitch),this.setLoop("motor_jumatate",i.motJVol*.55*a,i.motJPitch),this.setLoop("motor_toata",i.motTVol*.55*a,i.motTPitch),this.setLoop("motoare",i.motoareVol*.4*a,i.motoarePitch),this.setLoop("apa2",i.apaVol*.38*a,1);const c=Math.max(.001,Math.min(1,1-Math.abs(n)/420));this.setLoop("trafic",c*.35*a,1),this.setLoop("fundal",i.fundalVol*.24*a,1),this.setLoop("port",i.portVol*.25*a,1),this.setLoop("pasageri",i.navVol[0]*.4*a,1),this.setLoop("salupa",i.navVol[2]*.35*a,1),this.setLoop("tren",i.trenVol*.45*a,1);const h=Math.hypot(n- -4429.8,r- -403.3,o-17.2),l=Math.hypot(n- -4575.03,r- -413.08,o-17.2),d=Math.max(dn(h,14,360,-48)*(t.grabs[0]?.motorVol??0),dn(l,14,360,-48)*(t.grabs[1]?.motorVol??0));this.setLoop("macara_motor",d*.35*a,1);const f=Math.hypot(n- -3753,r- -367,o-23),p=dn(f,35,750,-46),m=rr(f,60,700,14e3,1100);this.setStream("petrecere",i.maneaVol*p*.48*a,m);const g=Math.hypot(n- -3889.45,r- -357.63,o-6.2),b=dn(g,11,420,-46),u=rr(g,40,400,16e3,1500);this.setStream("ponton",i.muzPVol*b*.48*a,u);const M=Math.hypot(n- -3889.74,r- -353.44,o-5.6),v=dn(M,14,140,-50),x=rr(M,25,140,16e3,1800);this.setStream("voci",i.vociPVol*v*.36*a,x),this.radioGain&&this.radioGain.gain.setTargetAtTime(i.radVol*.95,this.ctx.currentTime,.06)}}const or="202c397c9a6b49698cab2af840262770",Ng=["streaming","user-read-email","user-read-private","user-read-playback-state","user-modify-playback-state","user-read-currently-playing","playlist-read-private","playlist-read-collaborative"].join(" "),is="miraslau_sp_verifier",as="miraslau_sp_post_login",cr="miraslau_sp_access_token",hr="miraslau_sp_refresh_token",lr="miraslau_sp_expires_at",un="miraslau_sp_uri";function ch(){return window.location.hostname==="kinoloy.ro"?"https://kinoloy.ro/miraslau/joc/":`${window.location.origin}/miraslau/joc/`}function Dg(s){let t="";for(let e=0;e<s.length;e++)t+=String.fromCharCode(s[e]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Lg(s=64){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",e=new Uint8Array(s);crypto.getRandomValues(e);let i="";for(let a=0;a<s;a++)i+=t[e[a]%t.length];return i}async function Bg(s){const t=new TextEncoder().encode(s),e=await crypto.subtle.digest("SHA-256",t);return Dg(new Uint8Array(e))}function hh(s){if(!s)return"-";const t=(s.artists||[]).map(i=>i.name).filter(Boolean).join(", "),e=t?`${t} - ${s.name}`:s.name;return e.length>60?`${e.slice(0,58)}...`:e}class Ig{sim;accessToken=null;refreshToken=null;expiresAt=0;userName=null;playlists=[];selectedUri="";sdkPlayer=null;sdkDeviceId=null;sdkConnecting=!1;sdkFailed=!1;hasStartedContext=!1;lastRemoteVolMs=0;lastRemotePollMs=0;iframeApi=null;embedController=null;embedReady=!1;embedPendingPlay=!1;lastOembedUri="";btnEl;modalEl;loggedOutEl;loggedInEl;userLabelEl;selectEl;inputEl;msgEl;dockEl;dockTargetEl;dockToggleEl;constructor(t){this.sim=t,this.btnEl=document.getElementById("spotify-btn"),this.modalEl=document.getElementById("spotify-modal"),this.loggedOutEl=document.getElementById("sp-logged-out"),this.loggedInEl=document.getElementById("sp-logged-in"),this.userLabelEl=document.getElementById("sp-user-label"),this.selectEl=document.getElementById("sp-playlist-select"),this.inputEl=document.getElementById("sp-input"),this.msgEl=document.getElementById("sp-msg"),this.dockEl=document.getElementById("sp-iframe-dock"),this.dockTargetEl=document.getElementById("sp-iframe-target"),this.dockToggleEl=document.getElementById("sp-dock-toggle"),this.loadStoredState(),this.bindUiEvents(),this.initAuthAndPlayers()}loadStoredState(){try{this.accessToken=localStorage.getItem(cr),this.refreshToken=localStorage.getItem(hr),this.expiresAt=parseInt(localStorage.getItem(lr)||"0",10)||0,this.selectedUri=localStorage.getItem(un)||""}catch{}}bindUiEvents(){this.btnEl?.addEventListener("click",()=>{this.unlockGesture(),this.openModal()}),document.getElementById("sp-close")?.addEventListener("click",()=>this.closeModal()),this.modalEl?.addEventListener("click",t=>{t.target===this.modalEl&&this.closeModal()}),document.getElementById("sp-login-btn")?.addEventListener("click",()=>{this.startLogin()}),document.getElementById("sp-logout-btn")?.addEventListener("click",()=>{this.logout()}),this.selectEl?.addEventListener("change",()=>{const t=this.selectEl?.value||"";this.selectedUri=t,this.hasStartedContext=!1;try{t?localStorage.setItem(un,t):localStorage.removeItem(un)}catch{}this.sim.GlOn&&this.isOAuthConnected()&&this.startOAuthPlayback(!0)}),document.getElementById("sp-play-now")?.addEventListener("click",()=>{this.unlockGesture(),this.closeModal(),this.sim.GlOn?this.startOAuthPlayback(!0):this.sim.ApasaGloria()}),document.getElementById("sp-save")?.addEventListener("click",()=>{this.unlockGesture();const t=(this.inputEl?.value||"").trim(),e=this.parseSpotifyUri(t);if(!e){this.setMsg("Link invalid. Lipește un link open.spotify.com/playlist/... (sau album/track).",!0);return}this.selectedUri=e,this.hasStartedContext=!1;try{localStorage.setItem(un,e)}catch{}this.isOAuthConnected()?(this.ensureCustomOptionInSelect(e),this.setMsg("Playlist salvat! Apasă G (RADIO) pentru redare prin Spotify.",!1),this.sim.GlOn&&this.startOAuthPlayback(!0)):(this.initOrLoadEmbed(e,!0),this.updateUiState(),this.setMsg("Playlist încărcat în playerul Spotify. Poți porni/opri cu G (RADIO).",!1),this.sim.GlOn||(this.sim.GlOn=!0,this.sim.GlSt=1),this.closeModal())}),document.getElementById("sp-clear")?.addEventListener("click",()=>{this.selectedUri="",this.hasStartedContext=!1;try{localStorage.removeItem(un)}catch{}if(this.inputEl&&(this.inputEl.value=""),this.selectEl&&(this.selectEl.value=""),this.embedController)try{this.embedController.pause()}catch{}this.dockEl?.classList.add("offscreen"),this.isOAuthConnected()||(this.sim.GlOn=!1,this.sim.GlSt=0,this.sim.GlTitlu="-"),this.updateUiState(),this.setMsg("Linkul a fost șters.",!1)}),this.dockToggleEl?.addEventListener("click",()=>{this.dockEl?.classList.toggle("offscreen")}),document.getElementById("sp-dock-hide")?.addEventListener("click",()=>{this.dockEl?.classList.add("offscreen")})}isOAuthConnected(){return!!(this.accessToken||this.refreshToken)}setMsg(t,e){this.msgEl&&(this.msgEl.style.color=e?"#ff9384":"#8ce0a4",this.msgEl.textContent=t)}parseSpotifyUri(t){const e=t.match(/(playlist|album|track)[/:]([a-zA-Z0-9]{10,40})/);return e?`spotify:${e[1]}:${e[2]}`:/^[a-zA-Z0-9]{16,32}$/.test(t)?`spotify:playlist:${t}`:null}uriToWebUrl(t){const e=t.split(":");return e.length===3&&e[0]==="spotify"?`https://open.spotify.com/${e[1]}/${e[2]}`:t}async startLogin(){const t=Lg(64),e=await Bg(t);try{localStorage.setItem(is,t),localStorage.setItem(as,"1")}catch{this.setMsg("Browserul blochează localStorage pentru autentificare.",!0);return}const i=new URLSearchParams({response_type:"code",client_id:or,scope:Ng,code_challenge_method:"S256",code_challenge:e,redirect_uri:ch()});window.location.href=`https://accounts.spotify.com/authorize?${i.toString()}`}logout(){if(this.sdkPlayer){try{this.sdkPlayer.pause(),this.sdkPlayer.disconnect()}catch{}this.sdkPlayer=null}this.sdkDeviceId=null,this.sdkConnecting=!1,this.sdkFailed=!1,this.hasStartedContext=!1,this.accessToken=null,this.refreshToken=null,this.expiresAt=0,this.userName=null,this.playlists=[],this.sim.GlOn=!1,this.sim.GlSt=0,this.sim.GlTitlu="-";try{localStorage.removeItem(cr),localStorage.removeItem(hr),localStorage.removeItem(lr),localStorage.removeItem(is),localStorage.removeItem(as)}catch{}this.updateUiState(),this.setMsg("Deconectat de la Spotify.",!1)}async initAuthAndPlayers(){const t=new URLSearchParams(window.location.search),e=t.get("code"),i=t.get("error");if((e||i)&&window.history.replaceState({},document.title,window.location.pathname),i?(this.setMsg(`Autentificare Spotify anulată (${i}).`,!0),this.openModal()):e&&await this.exchangeCodeForToken(e),this.isOAuthConnected()){if(await this.loadUserAndPlaylists()){this.initWebPlaybackSdk();try{localStorage.getItem(as)==="1"&&(localStorage.removeItem(as),this.openModal())}catch{}}}else this.selectedUri&&this.initOrLoadEmbed(this.selectedUri,!1);this.updateUiState()}async exchangeCodeForToken(t){let e="";try{e=localStorage.getItem(is)||"",localStorage.removeItem(is)}catch{}if(!e){this.setMsg("Sesiunea de autentificare a expirat. Încearcă din nou.",!0);return}try{const i=new URLSearchParams({client_id:or,grant_type:"authorization_code",code:t,redirect_uri:ch(),code_verifier:e}),a=await fetch("https://accounts.spotify.com/api/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:i.toString()});if(!a.ok){this.setMsg(`Eroare conectare Spotify (${a.status}). Verifică Redirect URI în dashboard.`,!0),this.openModal();return}const n=await a.json();n.access_token&&this.saveTokens(n.access_token,n.refresh_token||null,n.expires_in||3600)}catch{this.setMsg("Nu s-a putut contacta Spotify pentru autentificare.",!0),this.openModal()}}saveTokens(t,e,i){this.accessToken=t,e&&(this.refreshToken=e),this.expiresAt=Date.now()+Math.max(60,i-60)*1e3;try{localStorage.setItem(cr,this.accessToken),this.refreshToken&&localStorage.setItem(hr,this.refreshToken),localStorage.setItem(lr,String(this.expiresAt))}catch{}}async getValidAccessToken(){if(this.accessToken&&Date.now()<this.expiresAt)return this.accessToken;if(!this.refreshToken)return null;try{const t=new URLSearchParams({client_id:or,grant_type:"refresh_token",refresh_token:this.refreshToken}),e=await fetch("https://accounts.spotify.com/api/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:t.toString()});if(!e.ok)return(e.status===400||e.status===401)&&this.logout(),null;const i=await e.json();return i.access_token?(this.saveTokens(i.access_token,i.refresh_token||null,i.expires_in||3600),this.accessToken):null}catch{return null}}async spotifyFetch(t,e={}){const i=await this.getValidAccessToken();return i?fetch(`https://api.spotify.com/v1${t}`,{...e,headers:{Authorization:`Bearer ${i}`,...e.body?{"Content-Type":"application/json"}:{},...e.headers||{}}}):null}async loadUserAndPlaylists(){const t=await this.spotifyFetch("/me");if(!t)return!1;if(t.status===403)return this.logout(),this.setMsg("Contul nu este în lista Spotify Development Mode. Poți lipi direct linkul playlistului tău mai jos — butonul RADIO (G) îl va porni/opri.",!0),this.openModal(),!1;if(!t.ok)return t.status===401&&this.logout(),!1;const e=await t.json();this.userName=e.display_name||e.email||"Spotify",e.product&&e.product!=="premium"?(this.sdkFailed=!0,this.setMsg(`Conectat ca ${this.userName} (cont Free). Redarea directă în browser cere Spotify Premium, sau lipește un link de playlist mai jos.`,!1)):this.setMsg(`Conectat ca ${this.userName}. Alege un playlist și apasă G (RADIO).`,!1);const i=await this.spotifyFetch("/me/playlists?limit=50");if(i&&i.ok){const a=await i.json();this.playlists=(a.items||[]).filter(n=>!!(n&&n.uri&&n.name))}return this.populatePlaylistSelect(),this.updateUiState(),!0}populatePlaylistSelect(){if(!this.selectEl)return;this.selectEl.innerHTML="";const t=document.createElement("option");t.value="",t.textContent="— Ce rulează deja în Spotify —",this.selectEl.appendChild(t);for(const e of this.playlists){const i=document.createElement("option");i.value=e.uri,i.textContent=e.name,this.selectEl.appendChild(i)}this.selectedUri&&(this.ensureCustomOptionInSelect(this.selectedUri),this.selectEl.value=this.selectedUri)}ensureCustomOptionInSelect(t){if(!this.selectEl||!t)return;if(!Array.from(this.selectEl.options).some(i=>i.value===t)){const i=document.createElement("option");i.value=t,i.textContent=`Playlist din link (${t.split(":").pop()?.slice(0,10)||"Spotify"})`,this.selectEl.appendChild(i)}this.selectEl.value=t}initWebPlaybackSdk(){if(this.sdkPlayer||this.sdkConnecting||this.sdkFailed)return;this.sdkConnecting=!0;const t=()=>{if(!window.Spotify||this.sdkPlayer)return;const e=new window.Spotify.Player({name:"Mirăslău — Radio Gloria 3",getOAuthToken:i=>{this.getValidAccessToken().then(a=>{a&&i(a)})},volume:Math.max(.02,Math.min(1,this.sim.GlVol))});e.addListener("ready",({device_id:i})=>{this.sdkDeviceId=i,this.sdkConnecting=!1,this.updateUiState()}),e.addListener("not_ready",()=>{this.sdkDeviceId=null}),e.addListener("player_state_changed",i=>{if(!i)return;const a=hh(i.track_window?.current_track);a&&a!=="-"&&(this.sim.GlTitlu=a),this.sim.GlOn&&(this.sim.GlSt=i.paused?2:1)}),e.addListener("account_error",()=>{this.sdkFailed=!0,this.sdkConnecting=!1,this.sdkDeviceId=null}),e.addListener("initialization_error",()=>{this.sdkFailed=!0,this.sdkConnecting=!1}),e.addListener("authentication_error",()=>{this.getValidAccessToken()}),e.addListener("playback_error",()=>{this.hasStartedContext=!1}),this.sdkPlayer=e,e.connect()};if(window.Spotify){t();return}if(window.onSpotifyWebPlaybackSDKReady=t,!document.querySelector('script[src="https://sdk.scdn.co/spotify-player.js"]')){const e=document.createElement("script");e.src="https://sdk.scdn.co/spotify-player.js",e.async=!0,document.head.appendChild(e)}}async waitForSdkDevice(t=2500){if(this.sdkDeviceId)return this.sdkDeviceId;if(this.sdkFailed)return null;this.initWebPlaybackSdk();const e=Date.now();for(;!this.sdkDeviceId&&!this.sdkFailed&&Date.now()-e<t;)await new Promise(i=>setTimeout(i,150));return this.sdkDeviceId}async startOAuthPlayback(t=!1){this.sim.GlSt=2,this.sim.GlTitlu="se caută postul...";const e=await this.waitForSdkDevice(2500),i=this.selectedUri||(this.playlists.length>0?this.playlists[0].uri:"");if(e&&this.sdkPlayer&&this.hasStartedContext&&!t)try{await this.sdkPlayer.activateElement?.(),await this.sdkPlayer.setVolume(Math.max(.01,Math.min(1,this.sim.GlVol))),await this.sdkPlayer.resume(),this.sim.GlSt=1;return}catch{}const a=e?`?device_id=${encodeURIComponent(e)}`:"";let n;if(this.selectedUri&&(n=this.selectedUri.startsWith("spotify:track:")?{uris:[this.selectedUri]}:{context_uri:this.selectedUri}),e&&this.sdkPlayer)try{await this.sdkPlayer.activateElement?.(),await this.sdkPlayer.setVolume(Math.max(.01,Math.min(1,this.sim.GlVol)))}catch{}if(e&&!n){const o=await this.spotifyFetch("/me/player",{method:"PUT",body:JSON.stringify({device_ids:[e],play:!0})});if(o&&(o.ok||o.status===204)){this.hasStartedContext=!0,this.sim.GlSt=1,this.pollRemoteTrack();return}i&&(n={context_uri:i})}const r=await this.spotifyFetch(`/me/player/play${a}`,{method:"PUT",...n?{body:JSON.stringify(n)}:{}});if(r&&(r.ok||r.status===204)){this.hasStartedContext=!0,this.sim.GlSt=1,this.pollRemoteTrack();return}r&&r.status===404?(this.sim.GlSt=3,this.sim.Mesaj="Spotify nu e pornit sau nu are un dispozitiv activ.",this.sim.MesajT=4.5):r&&r.status===403?(this.sim.GlSt=3,this.sim.Mesaj="Controlul redării cere Spotify Premium (sau folosește linkul de playlist din fereastra Spotify).",this.sim.MesajT=5):this.sim.GlSt=3}async pollRemoteTrack(){if(!this.isOAuthConnected()||!this.sim.GlOn)return;const t=await this.spotifyFetch("/me/player/currently-playing");if(!(!t||t.status===204||!t.ok))try{const e=await t.json();e.item&&(this.sim.GlTitlu=hh(e.item),this.sim.GlSt=e.is_playing?1:2)}catch{}}initOrLoadEmbed(t,e){if(this.embedPendingPlay=e,this.embedController&&this.embedReady){this.embedController.loadUri(t),e&&this.embedController.play(),this.fetchOembedTitle(t),this.dockToggleEl?.classList.remove("hidden");return}const i=a=>{this.iframeApi=a,this.dockTargetEl&&(this.dockTargetEl.innerHTML="",a.createController(this.dockTargetEl,{width:"100%",height:152,uri:t},n=>{this.embedController=n,n.addListener("ready",()=>{this.embedReady=!0,this.embedPendingPlay&&(this.embedPendingPlay=!1,n.play())}),n.addListener("playback_update",r=>{const o=r.data;this.sim.GlOn&&(this.sim.GlSt=o.isPaused?2:1),o.playingURI&&o.playingURI!==this.lastOembedUri&&(this.lastOembedUri=o.playingURI,this.fetchOembedTitle(o.playingURI))})}),this.dockToggleEl?.classList.remove("hidden"),this.fetchOembedTitle(t))};if(this.iframeApi){i(this.iframeApi);return}if(window.onSpotifyIframeApiReady=i,!document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]')){const a=document.createElement("script");a.src="https://open.spotify.com/embed/iframe-api/v1",a.async=!0,document.head.appendChild(a)}}async fetchOembedTitle(t){try{const e=this.uriToWebUrl(t),i=await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(e)}`);if(!i.ok)return;const a=await i.json();a.title&&(this.sim.GlTitlu=a.title.length>60?`${a.title.slice(0,58)}...`:a.title)}catch{}}updateUiState(){const t=this.isOAuthConnected();this.loggedOutEl?.classList.toggle("hidden",t),this.loggedInEl?.classList.toggle("hidden",!t),this.userLabelEl&&(this.userLabelEl.textContent=this.userName?`Conectat: ${this.userName}`:"Conectat la Spotify"),this.inputEl&&this.selectedUri&&(this.inputEl.value=this.uriToWebUrl(this.selectedUri)),this.btnEl&&(t?(this.btnEl.classList.add("connected"),this.btnEl.textContent="♫ Spotify (conectat)"):this.selectedUri?(this.btnEl.classList.add("connected"),this.btnEl.textContent="♫ Spotify (playlist)"):(this.btnEl.classList.remove("connected"),this.btnEl.textContent="♫ Spotify"))}unlockGesture(){this.sdkPlayer?.activateElement&&this.sdkPlayer.activateElement().catch(()=>{})}openModal(){this.updateUiState(),this.modalEl?.classList.remove("hidden")}closeModal(){this.modalEl?.classList.add("hidden")}handleCommand(t){if(t==="porneste")this.isOAuthConnected()?this.startOAuthPlayback(!1):this.selectedUri?(this.sim.GlSt=2,this.embedController&&this.embedReady?this.embedController.play():this.initOrLoadEmbed(this.selectedUri,!0)):(this.sim.GlOn=!1,this.sim.GlSt=0,this.sim.Mesaj="Conectează-te la Spotify ca să pornești radioul Gloria 3.",this.sim.MesajT=4.5,this.openModal());else if(t==="opreste")this.sim.GlSt=0,this.isOAuthConnected()?this.sdkDeviceId&&this.sdkPlayer?this.sdkPlayer.pause():this.spotifyFetch("/me/player/pause",{method:"PUT"}):this.embedController&&this.embedReady&&this.embedController.pause();else if(t==="urmatoarea")this.isOAuthConnected()?this.sdkDeviceId&&this.sdkPlayer?this.sdkPlayer.nextTrack():this.spotifyFetch("/me/player/next",{method:"POST"}).then(()=>{setTimeout(()=>void this.pollRemoteTrack(),450)}):this.selectedUri&&(this.dockEl?.classList.remove("offscreen"),this.sim.Mesaj="Pentru schimbarea piesei din J/K, conectează contul Spotify.",this.sim.MesajT=4);else if(t==="dinainte")this.isOAuthConnected()?this.sdkDeviceId&&this.sdkPlayer?this.sdkPlayer.previousTrack():this.spotifyFetch("/me/player/previous",{method:"POST"}).then(()=>{setTimeout(()=>void this.pollRemoteTrack(),450)}):this.selectedUri&&(this.dockEl?.classList.remove("offscreen"),this.sim.Mesaj="Pentru schimbarea piesei din J/K, conectează contul Spotify.",this.sim.MesajT=4);else if(t.startsWith("volum ")){const e=parseFloat(t.slice(6));if(Number.isNaN(e))return;const i=Math.max(.01,Math.min(1,e));if(this.sdkDeviceId&&this.sdkPlayer)this.sdkPlayer.setVolume(i);else if(this.isOAuthConnected()&&this.sim.GlOn){const a=performance.now();if(a-this.lastRemoteVolMs>1200){this.lastRemoteVolMs=a;const n=Math.round(i*100);this.spotifyFetch(`/me/player/volume?volume_percent=${n}`,{method:"PUT"})}}}}update(t){if(t.GlOn&&this.isOAuthConnected()&&!this.sdkDeviceId){const e=performance.now();e-this.lastRemotePollMs>6e3&&(this.lastRemotePollMs=e,this.pollRemoteTrack())}}}async function Ug(){const s=document.getElementById("loader"),t=document.getElementById("loader-bar"),e=document.getElementById("loader-status"),i=document.getElementById("gl-canvas"),a=document.getElementById("hud-canvas"),n=(r,o)=>{t.style.width=`${Math.max(2,Math.min(100,r))}%`,e.textContent=o};try{n(4,"Se încarcă datele Dunării, shaderele și hărțile de adâncime...");const[r,o,c]=await Promise.all([fetch("assets/data/world_data.json"),fetch("assets/data/proc_shaders.json"),fetch("assets/data/depth_grid.bin")]);if(!r.ok||!o.ok||!c.ok)throw new Error("Nu s-au putut încărca fișierele de date ale lumii.");const[h,l,d]=await Promise.all([r.json(),o.json(),c.arrayBuffer()]),f=new f0(d,h.depthMeta),p=new Pg;let m=null;const g=new m0(h,f,{onRadioPlay:W=>p.playRadio(W),onSfx:(W,it,ut)=>p.playSfx(W,it,ut),onSpotify:W=>m?.handleCommand(W),onScreenshot:()=>{const W=document.createElement("a");W.download=`miraslau-${Date.now()}.png`,W.href=i.toDataURL("image/png"),W.click()},onQuit:()=>{g.Meniu?window.location.href="/miraslau":(g.Meniu=!0,g.Cam=1,g.Reia())}});m=new Ig(g),window.__miraslauSim=g,window.__miraslauAudio=p;const b=new v0(l),u=new yg,M=new wg;b.radarScreenMat=new Oe({map:u.texture}),b.sonarScreenMat=new Oe({map:M.paperTexture});const v=new xg(i,g,b),x=new Ag(a);x.resize(),await v.loadWorld((W,it)=>n(W,it));const y=new Set,w=new Set;let A=window.innerWidth*.5,C=window.innerHeight*.5,S=!1,_=!1,R=!1,k=0,U=0,X=0;const G=()=>{const W=document.getElementById("spotify-modal");return W?!W.classList.contains("hidden"):!1};window.addEventListener("keydown",W=>{if(G()){W.code==="Escape"&&m?.closeModal();return}p.unlock(),m?.unlockGesture(),["Space","Tab","F1","F12","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(W.code)&&W.preventDefault(),W.repeat||w.add(W.code),y.add(W.code)}),window.addEventListener("keyup",W=>{y.delete(W.code)}),a.addEventListener("mousedown",W=>{if(G())return;p.unlock(),m?.unlockGesture();const it=a.getBoundingClientRect();A=W.clientX-it.left,C=W.clientY-it.top,W.button===0?(S=!0,R=!0):W.button===2&&(_=!0)}),window.addEventListener("mouseup",W=>{W.button===0&&(S=!1),W.button===2&&(_=!1)}),window.addEventListener("mousemove",W=>{const it=a.getBoundingClientRect(),ut=W.clientX-it.left,wt=W.clientY-it.top,$t=ut-A,Y=wt-C;A=ut,C=wt,(S||_)&&(k+=$t,U+=Y)}),a.addEventListener("wheel",W=>{G()||(W.preventDefault(),X+=W.deltaY<0?1:-1)},{passive:!1}),a.addEventListener("contextmenu",W=>W.preventDefault());const H=()=>{v.resize(),x.resize()};window.addEventListener("resize",H),typeof ResizeObserver<"u"&&new ResizeObserver(H).observe(a),s.classList.add("fade-out"),setTimeout(()=>{s.style.display="none"},500);let J=performance.now();const j=W=>{requestAnimationFrame(j);const it=Math.min(Math.max((W-J)/1e3,.001),.05);J=W;const ut={justPressed:w,held:y,mouseX:A,mouseY:C,viewportW:a.clientWidth||window.innerWidth,viewportH:a.clientHeight||window.innerHeight,mouseLeftJustPressed:R,mouseLeftDown:S,mouseRightDown:_,mouseDeltaX:k,mouseDeltaY:U,wheelDelta:X};g.tick(it,ut),w.clear(),R=!1,k=0,U=0,X=0,u.update(g),M.update(g),v.render(it),x.render(g,u,M);const wt=v.camera.position;p.update(g,[wt.x,wt.z,wt.y]),m?.update(g)};requestAnimationFrame(j)}catch(r){console.error("Boot error:",r),e.textContent=`Eroare la pornire: ${r instanceof Error?r.message:String(r)}`}}Ug();
