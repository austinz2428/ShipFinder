import{y as iu,u as Yr,z as xh,B as ya,F as ru,T as _h,d as vh,i as su,C as Mh,D as Ke,E as yh,G as bh,a as or,H as Ka,I as Sh,J as Eh,l as wh,K as Th}from"./index-5898b3f5.js";/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ba="160",Hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,$a=1,Rh=2,ou=1,au=2,Bn=3,li=0,qe=1,Me=2,ri=0,fr=1,Zo=2,Ja=3,Qa=4,Ch=5,Ti=100,Ph=101,Dh=102,tc=103,ec=104,Ih=200,Uh=201,Lh=202,Nh=203,Ko=204,$o=205,zh=206,Oh=207,Fh=208,Bh=209,Hh=210,Gh=211,Vh=212,Wh=213,kh=214,Xh=0,qh=1,Yh=2,zs=3,jh=4,Zh=5,Kh=6,$h=7,Sa=0,Jh=1,Qh=2,si=0,tf=1,ef=2,nf=3,rf=4,sf=5,of=6,cu=300,gr=301,xr=302,Jo=303,Qo=304,Xs=306,Hr=1e3,En=1001,ta=1002,Ge=1003,nc=1004,ao=1005,cn=1006,af=1007,_r=1008,oi=1009,cf=1010,lf=1011,Ea=1012,lu=1013,Vn=1014,ni=1015,Di=1016,uu=1017,hu=1018,Ri=1020,uf=1021,pn=1023,hf=1024,ff=1025,Ci=1026,vr=1027,df=1028,fu=1029,pf=1030,du=1031,pu=1033,co=33776,lo=33777,uo=33778,ho=33779,ic=35840,rc=35841,sc=35842,oc=35843,mu=36196,ac=37492,cc=37496,lc=37808,uc=37809,hc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,Mc=37819,yc=37820,bc=37821,fo=36492,Sc=36494,Ec=36495,mf=36283,wc=36284,Tc=36285,Ac=36286,gu=3e3,Pi=3001,gf=3200,xf=3201,wa=0,_f=1,mn="",we="srgb",Xn="srgb-linear",Ta="display-p3",qs="display-p3-linear",Os="linear",me="srgb",Fs="rec709",Bs="p3",Oi=7680,Rc=519,vf=512,Mf=513,yf=514,xu=515,bf=516,Sf=517,Ef=518,wf=519,Cc=35044,Pc=35048,Dc="300 es",ea=1035,Wn=2e3,Hs=2001;class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ic=1234567;const Nr=Math.PI/180,Gr=180/Math.PI;function Ni(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function Fe(n,t,e){return Math.max(t,Math.min(e,n))}function Aa(n,t){return(n%t+t)%t}function Tf(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Af(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function Rf(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function Cf(n,t=1){return t-Math.abs(Aa(n,t*2)-t)}function Pf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Df(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function If(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Uf(n,t){return n+Math.random()*(t-n)}function Lf(n){return n*(.5-Math.random())}function Nf(n){n!==void 0&&(Ic=n);let t=Ic+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zf(n){return n*Nr}function Of(n){return n*Gr}function na(n){return(n&n-1)===0&&n!==0}function Ff(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gs(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bf(n,t,e,i,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),u=o((t+i)/2),h=s((t-i)/2),f=o((t-i)/2),d=s((i-t)/2),p=o((i-t)/2);switch(r){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function rr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hf={DEG2RAD:Nr,RAD2DEG:Gr,generateUUID:Ni,clamp:Fe,euclideanModulo:Aa,mapLinear:Tf,inverseLerp:Af,lerp:zr,damp:Rf,pingpong:Cf,smoothstep:Pf,smootherstep:Df,randInt:If,randFloat:Uf,randFloatSpread:Lf,seededRandom:Nf,degToRad:zf,radToDeg:Of,isPowerOfTwo:na,ceilPowerOfTwo:Ff,floorPowerOfTwo:Gs,setQuaternionFromProperEuler:Bf,normalize:je,denormalize:rr};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ie{constructor(t,e,i,r,s,o,a,c,l){ie.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l)}set(t,e,i,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=r[0],m=r[3],g=r[6],_=r[1],v=r[4],M=r[7],S=r[2],b=r[5],y=r[8];return s[0]=o*x+a*_+c*S,s[3]=o*m+a*v+c*b,s[6]=o*g+a*M+c*y,s[1]=l*x+u*_+h*S,s[4]=l*m+u*v+h*b,s[7]=l*g+u*M+h*y,s[2]=f*x+d*_+p*S,s[5]=f*m+d*v+p*b,s[8]=f*g+d*M+p*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,p=e*h+i*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(r*l-u*i)*x,t[2]=(a*i-r*o)*x,t[3]=f*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const po=new ie;function _u(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gf(){const n=Vr("canvas");return n.style.display="block",n}const Uc={};function Or(n){n in Uc||(Uc[n]=!0,console.warn(n))}const Lc=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nc=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Kr={[Xn]:{transfer:Os,primaries:Fs,toReference:n=>n,fromReference:n=>n},[we]:{transfer:me,primaries:Fs,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[qs]:{transfer:Os,primaries:Bs,toReference:n=>n.applyMatrix3(Nc),fromReference:n=>n.applyMatrix3(Lc)},[Ta]:{transfer:me,primaries:Bs,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Nc),fromReference:n=>n.applyMatrix3(Lc).convertLinearToSRGB()}},Vf=new Set([Xn,qs]),fe={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Vf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Kr[t].toReference,r=Kr[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Kr[n].primaries},getTransfer:function(n){return n===mn?Os:Kr[n].transfer}};function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fi;class vu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=Vr("canvas")),Fi.width=t.width,Fi.height=t.height;const i=Fi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dr(e[i]/255)*255):e[i]=dr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Wf=0;class Mu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ni(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(go(r[o].image)):s.push(go(r[o]))}else s=go(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kf=0;class Ye extends Li{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=En,r=En,s=cn,o=_r,a=pn,c=oi,l=Ye.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ni(),this.name="",this.source=new Mu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Pi?we:mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hr:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hr:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===we?Pi:gu}set encoding(t){Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Pi?we:mn}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=cu;Ye.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,r=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,M=(d+1)/2,S=(g+1)/2,b=(u+f)/4,y=(h+x)/4,T=(p+m)/4;return v>M&&v>S?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=b/i,s=y/i):M>S?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=b/r,s=T/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=y/s,r=T/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+d+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xf extends Li{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const r={width:t,height:e,depth:1};i.encoding!==void 0&&(Or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Pi?we:mn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ye(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Mu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Xf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class yu extends Ye{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qf extends Ye{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ln{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const f=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==p){let m=1-a;const g=c*f+l*d+u*p+h*x,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){const S=Math.sqrt(v),b=Math.atan2(S,g*_);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}const M=a*_;if(c=c*m+f*M,l=l*m+d*M,u=u*m+p*M,h=h*m+x*M,m===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,o){const a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-a*d,t[e+2]=l*p+u*d+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),h=a(s/2),f=c(i/2),d=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(r),i*Math.sin(s),i*Math.cos(s),e*Math.sin(r))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(t=0,e=0,i=0){G.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*i),u=2*(a*e-s*r),h=2*(s*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xo=new G,zc=new ln;class Dn{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(s,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),Jr.subVectors(this.max,Ar),Bi.subVectors(t.a,Ar),Hi.subVectors(t.b,Ar),Gi.subVectors(t.c,Ar),Zn.subVectors(Hi,Bi),Kn.subVectors(Gi,Hi),_i.subVectors(Bi,Gi);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-_i.z,_i.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,_i.z,0,-_i.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-_i.y,_i.x,0];return!_o(e,Bi,Hi,Gi,Jr)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,Bi,Hi,Gi,Jr))?!1:(Qr.crossVectors(Zn,Kn),e=[Qr.x,Qr.y,Qr.z],_o(e,Bi,Hi,Gi,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ln=[new G,new G,new G,new G,new G,new G,new G,new G],_n=new G,$r=new Dn,Bi=new G,Hi=new G,Gi=new G,Zn=new G,Kn=new G,_i=new G,Ar=new G,Jr=new G,Qr=new G,vi=new G;function _o(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vi.fromArray(n,s);const a=r.x*Math.abs(vi.x)+r.y*Math.abs(vi.y)+r.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Yf=new Dn,Rr=new G,vo=new G;class br{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yf.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);const e=Rr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Rr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(vo)),this.expandByPoint(Rr.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new G,Mo=new G,ts=new G,$n=new G,yo=new G,es=new G,bo=new G;class Ys{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Mo.copy(t).add(e).multiplyScalar(.5),ts.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Mo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ts),a=$n.dot(this.direction),c=-$n.dot(ts),l=$n.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=s*u,h>=0)if(f>=-p)if(f<=p){const x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Mo).addScaledVector(ts,f),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const i=Nn.dot(this.direction),r=Nn.dot(Nn)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,r,s){yo.subVectors(e,t),es.subVectors(i,t),bo.crossVectors(yo,es);let o=this.direction.dot(bo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$n.subVectors(this.origin,t);const c=a*this.direction.dot(es.crossVectors($n,es));if(c<0)return null;const l=a*this.direction.dot(yo.cross($n));if(l<0||c+l>o)return null;const u=-a*$n.dot(bo);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,i,r,s,o,a,c,l,u,h,f,d,p,x,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,c,l,u,h,f,d,p,x,m)}set(t,e,i,r,s,o,a,c,l,u,h,f,d,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/Vi.setFromMatrixColumn(t,0).length(),s=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jf,t,Zf)}lookAt(t,e,i){const r=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Jn.crossVectors(i,sn),Jn.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Jn.crossVectors(i,sn)),Jn.normalize(),ns.crossVectors(sn,Jn),r[0]=Jn.x,r[4]=ns.x,r[8]=sn.x,r[1]=Jn.y,r[5]=ns.y,r[9]=sn.y,r[2]=Jn.z,r[6]=ns.z,r[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],v=i[7],M=i[11],S=i[15],b=r[0],y=r[4],T=r[8],E=r[12],w=r[1],C=r[5],L=r[9],B=r[13],R=r[2],I=r[6],N=r[10],X=r[14],F=r[3],H=r[7],V=r[11],Z=r[15];return s[0]=o*b+a*w+c*R+l*F,s[4]=o*y+a*C+c*I+l*H,s[8]=o*T+a*L+c*N+l*V,s[12]=o*E+a*B+c*X+l*Z,s[1]=u*b+h*w+f*R+d*F,s[5]=u*y+h*C+f*I+d*H,s[9]=u*T+h*L+f*N+d*V,s[13]=u*E+h*B+f*X+d*Z,s[2]=p*b+x*w+m*R+g*F,s[6]=p*y+x*C+m*I+g*H,s[10]=p*T+x*L+m*N+g*V,s[14]=p*E+x*B+m*X+g*Z,s[3]=_*b+v*w+M*R+S*F,s[7]=_*y+v*C+M*I+S*H,s[11]=_*T+v*L+M*N+S*V,s[15]=_*E+v*B+M*X+S*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+s*c*h-r*l*h-s*a*f+i*l*f+r*a*d-i*c*d)+x*(+e*c*d-e*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+m*(+e*l*h-e*a*d-s*o*h+i*o*d+s*a*u-i*l*u)+g*(-r*a*u-e*c*h+e*a*f+r*o*h-i*o*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=h*m*l-x*f*l+x*c*d-a*m*d-h*c*g+a*f*g,v=p*f*l-u*m*l-p*c*d+o*m*d+u*c*g-o*f*g,M=u*x*l-p*h*l+p*a*d-o*x*d-u*a*g+o*h*g,S=p*h*c-u*x*c-p*a*f+o*x*f+u*a*m-o*h*m,b=e*_+i*v+r*M+s*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/b;return t[0]=_*y,t[1]=(x*f*s-h*m*s-x*r*d+i*m*d+h*r*g-i*f*g)*y,t[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*g+i*c*g)*y,t[3]=(h*c*s-a*f*s-h*r*l+i*f*l+a*r*d-i*c*d)*y,t[4]=v*y,t[5]=(u*m*s-p*f*s+p*r*d-e*m*d-u*r*g+e*f*g)*y,t[6]=(p*c*s-o*m*s-p*r*l+e*m*l+o*r*g-e*c*g)*y,t[7]=(o*f*s-u*c*s+u*r*l-e*f*l-o*r*d+e*c*d)*y,t[8]=M*y,t[9]=(p*h*s-u*x*s-p*i*d+e*x*d+u*i*g-e*h*g)*y,t[10]=(o*x*s-p*a*s+p*i*l-e*x*l-o*i*g+e*a*g)*y,t[11]=(u*a*s-o*h*s-u*i*l+e*h*l+o*i*d-e*a*d)*y,t[12]=S*y,t[13]=(u*x*r-p*h*r+p*i*f-e*x*f-u*i*m+e*h*m)*y,t[14]=(p*a*r-o*x*r-p*i*c+e*x*c+o*i*m-e*a*m)*y,t[15]=(o*h*r-u*a*r+u*i*c-e*h*c-o*i*f+e*a*f)*y,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,p=s*h,x=o*u,m=o*h,g=a*h,_=c*l,v=c*u,M=c*h,S=i.x,b=i.y,y=i.z;return r[0]=(1-(x+g))*S,r[1]=(d+M)*S,r[2]=(p-v)*S,r[3]=0,r[4]=(d-M)*b,r[5]=(1-(f+g))*b,r[6]=(m+_)*b,r[7]=0,r[8]=(p+v)*y,r[9]=(m-_)*y,r[10]=(1-(f+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=Vi.set(r[0],r[1],r[2]).length();const o=Vi.set(r[4],r[5],r[6]).length(),a=Vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],vn.copy(this);const l=1/s,u=1/o,h=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=u,vn.elements[5]*=u,vn.elements[6]*=u,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Wn){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let d,p;if(a===Wn)d=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Hs)d=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Wn){const c=this.elements,l=1/(e-t),u=1/(i-r),h=1/(o-s),f=(e+t)*l,d=(i+r)*u;let p,x;if(a===Wn)p=(o+s)*h,x=-2*h;else if(a===Hs)p=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vi=new G,vn=new jt,jf=new G(0,0,0),Zf=new G(1,1,1),Jn=new G,ns=new G,sn=new G,Oc=new jt,Fc=new ln;class Ii{constructor(t=0,e=0,i=0,r=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kf=0;const Bc=new G,Wi=new ln,zn=new jt,is=new G,Cr=new G,$f=new G,Jf=new ln,Hc=new G(1,0,0),Gc=new G(0,1,0),Vc=new G(0,0,1),Qf={type:"added"},td={type:"removed"};class Ie extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new G,e=new Ii,i=new ln,r=new G(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new ie}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?is.copy(t):is.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Cr,is,this.up):zn.lookAt(is,Cr,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(zn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Qf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(td)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++){const s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Ie.DEFAULT_UP=new G(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new G,On=new G,So=new G,Fn=new G,ki=new G,Xi=new G,Wc=new G,Eo=new G,wo=new G,To=new G;let rs=!1;class bn{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Mn.subVectors(t,e),r.cross(Mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Mn.subVectors(r,e),On.subVectors(i,e),So.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(On),c=Mn.dot(So),l=On.dot(On),u=On.dot(So),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getUV(t,e,i,r,s,o,a,c){return rs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rs=!0),this.getInterpolation(t,e,i,r,s,o,a,c)}static getInterpolation(t,e,i,r,s,o,a,c){return this.getBarycoord(t,e,i,r,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static isFrontFacing(t,e,i,r){return Mn.subVectors(i,e),On.subVectors(t,e),Mn.cross(On).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Mn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,r,s){return rs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rs=!0),bn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}getInterpolation(t,e,i,r,s){return bn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let o,a;ki.subVectors(r,i),Xi.subVectors(s,i),Eo.subVectors(t,i);const c=ki.dot(Eo),l=Xi.dot(Eo);if(c<=0&&l<=0)return e.copy(i);wo.subVectors(t,r);const u=ki.dot(wo),h=Xi.dot(wo);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(ki,o);To.subVectors(t,s);const d=ki.dot(To),p=Xi.dot(To);if(p>=0&&d<=p)return e.copy(s);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Xi,a);const m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Wc.subVectors(s,r),a=(h-u)/(h-u+(d-p)),e.copy(r).addScaledVector(Wc,a);const g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(ki,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Ao(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=fe.workingColorSpace){if(t=Aa(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Ao(o,s,t+1/3),this.g=Ao(o,s,t),this.b=Ao(o,s,t-1/3)}return fe.toWorkingColorSpace(this,r),this}setStyle(t,e=we){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const i=bu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return fe.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Fe(Xe.r*255,0,255))*65536+Math.round(Fe(Xe.g*255,0,255))*256+Math.round(Fe(Xe.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Xe.copy(this),e);const i=Xe.r,r=Xe.g,s=Xe.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=we){fe.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,r=Xe.b;return t!==we?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ss);const i=zr(Qn.h,ss.h,e),r=zr(Qn.s,ss.s,e),s=zr(Qn.l,ss.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Ht;Ht.NAMES=bu;let ed=0;class zi extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=fr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=$o,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ko&&(i.blendSrc=this.blendSrc),this.blendDst!==$o&&(i.blendDst=this.blendDst),this.blendEquation!==Ti&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Wr extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new G,os=new vt;class Be{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)os.fromBufferAttribute(this,e),os.applyMatrix3(t),this.setXY(e,os.x,os.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=rr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),r=je(r,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cc&&(t.usage=this.usage),t}}class Su extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Eu extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}}let nd=0;const dn=new jt,Ro=new Ie,qi=new G,on=new Dn,Pr=new Dn,Oe=new G;class ge extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?Eu:Su)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ie().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,i){return dn.makeTranslation(t,e,i),this.applyMatrix4(dn),this}scale(t,e,i){return dn.makeScale(t,e,i),this.applyMatrix4(dn),this}lookAt(t){return Ro.lookAt(t),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=[];for(let i=0,r=t.length;i<r;i++){const s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(t){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(on.min,Pr.min),on.expandByPoint(Oe),Oe.addVectors(on.max,Pr.max),on.expandByPoint(Oe)):(on.expandByPoint(Pr.min),on.expandByPoint(Pr.max))}on.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Oe.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Oe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Oe.fromBufferAttribute(a,l),c&&(qi.fromBufferAttribute(t,l),Oe.add(qi)),r=Math.max(r,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,r=e.position.array,s=e.normal.array,o=e.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let w=0;w<a;w++)l[w]=new G,u[w]=new G;const h=new G,f=new G,d=new G,p=new vt,x=new vt,m=new vt,g=new G,_=new G;function v(w,C,L){h.fromArray(r,w*3),f.fromArray(r,C*3),d.fromArray(r,L*3),p.fromArray(o,w*2),x.fromArray(o,C*2),m.fromArray(o,L*2),f.sub(h),d.sub(h),x.sub(p),m.sub(p);const B=1/(x.x*m.y-m.x*x.y);isFinite(B)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-x.y).multiplyScalar(B),_.copy(d).multiplyScalar(x.x).addScaledVector(f,-m.x).multiplyScalar(B),l[w].add(g),l[C].add(g),l[L].add(g),u[w].add(_),u[C].add(_),u[L].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let w=0,C=M.length;w<C;++w){const L=M[w],B=L.start,R=L.count;for(let I=B,N=B+R;I<N;I+=3)v(i[I+0],i[I+1],i[I+2])}const S=new G,b=new G,y=new G,T=new G;function E(w){y.fromArray(s,w*3),T.copy(y);const C=l[w];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),b.crossVectors(T,C);const B=b.dot(u[w])<0?-1:1;c[w*4]=S.x,c[w*4+1]=S.y,c[w*4+2]=S.z,c[w*4+3]=B}for(let w=0,C=M.length;w<C;++w){const L=M[w],B=L.start,R=L.count;for(let I=B,N=B+R;I<N;I+=3)E(i[I+0]),E(i[I+1]),E(i[I+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new G,s=new G,o=new G,a=new G,c=new G,l=new G,u=new G,h=new G;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[d++]}return new Be(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,i=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new jt,Mi=new Ys,as=new br,Xc=new G,Yi=new G,ji=new G,Zi=new G,Co=new G,cs=new G,ls=new vt,us=new vt,hs=new vt,qc=new G,Yc=new G,jc=new G,fs=new G,ds=new G;class ae extends Ie{constructor(t=new ge,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){cs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Co.fromBufferAttribute(h,t),o?cs.addScaledVector(Co,u):cs.addScaledVector(Co.sub(e),u))}e.add(cs)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(s),Mi.copy(t.ray).recast(t.near),!(as.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(as,Xc)===null||Mi.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(kc.copy(s).invert(),Mi.copy(t.ray).applyMatrix4(kc),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,i){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,S=v;M<S;M+=3){const b=a.getX(M),y=a.getX(M+1),T=a.getX(M+2);r=ps(this,g,t,i,l,u,h,b,y,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);r=ps(this,o,t,i,l,u,h,_,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,S=v;M<S;M+=3){const b=M,y=M+1,T=M+2;r=ps(this,g,t,i,l,u,h,b,y,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){const _=m,v=m+1,M=m+2;r=ps(this,o,t,i,l,u,h,_,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function id(n,t,e,i,r,s,o,a){let c;if(t.side===qe?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,t.side===li,a),c===null)return null;ds.copy(a),ds.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(ds);return l<e.near||l>e.far?null:{distance:l,point:ds.clone(),object:n}}function ps(n,t,e,i,r,s,o,a,c,l){n.getVertexPosition(a,Yi),n.getVertexPosition(c,ji),n.getVertexPosition(l,Zi);const u=id(n,t,e,i,Yi,ji,Zi,fs);if(u){r&&(ls.fromBufferAttribute(r,a),us.fromBufferAttribute(r,c),hs.fromBufferAttribute(r,l),u.uv=bn.getInterpolation(fs,Yi,ji,Zi,ls,us,hs,new vt)),s&&(ls.fromBufferAttribute(s,a),us.fromBufferAttribute(s,c),hs.fromBufferAttribute(s,l),u.uv1=bn.getInterpolation(fs,Yi,ji,Zi,ls,us,hs,new vt),u.uv2=u.uv1),o&&(qc.fromBufferAttribute(o,a),Yc.fromBufferAttribute(o,c),jc.fromBufferAttribute(o,l),u.normal=bn.getInterpolation(fs,Yi,ji,Zi,qc,Yc,jc,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new G,materialIndex:0};bn.getNormal(Yi,ji,Zi,h.normal),u.face=h}return u}class xn extends ge{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,s,0),p("z","y","x",1,-1,i,e,-t,o,s,1),p("x","z","y",1,1,t,i,e,r,o,2),p("x","z","y",1,-1,t,i,-e,r,o,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function p(x,m,g,_,v,M,S,b,y,T,E){const w=M/y,C=S/T,L=M/2,B=S/2,R=b/2,I=y+1,N=T+1;let X=0,F=0;const H=new G;for(let V=0;V<N;V++){const Z=V*C-B;for(let j=0;j<I;j++){const O=j*w-L;H[x]=O*_,H[m]=Z*v,H[g]=R,l.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[g]=b>0?1:-1,u.push(H.x,H.y,H.z),h.push(j/y),h.push(1-V/T),X+=1}}for(let V=0;V<T;V++)for(let Z=0;Z<y;Z++){const j=f+Z+I*V,O=f+Z+I*(V+1),W=f+(Z+1)+I*(V+1),Q=f+(Z+1)+I*V;c.push(j,O,Q),c.push(O,W,Q),F+=6}a.addGroup(d,F,E),d+=F,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Mr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Ze(n){const t={};for(let e=0;e<n.length;e++){const i=Mr(n[e]);for(const r in i)t[r]=i[r]}return t}function rd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wu(n){return n.getRenderTarget()===null?n.outputColorSpace:fe.workingColorSpace}const sd={clone:Mr,merge:Ze};var od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ca extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class tn extends Ca{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,$i=1;class cd extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new tn(Ki,$i,t,e);r.layers=this.layers,this.add(r);const s=new tn(Ki,$i,t,e);s.layers=this.layers,this.add(s);const o=new tn(Ki,$i,t,e);o.layers=this.layers,this.add(o);const a=new tn(Ki,$i,t,e);a.layers=this.layers,this.add(a);const c=new tn(Ki,$i,t,e);c.layers=this.layers,this.add(c);const l=new tn(Ki,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Tu extends Ye{constructor(t,e,i,r,s,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:gr,super(t,e,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ld extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];e.encoding!==void 0&&(Or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Pi?we:mn),this.texture=new Tu(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xn(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:ri});s.uniforms.tEquirect.value=e;const o=new ae(r,s),a=e.minFilter;return e.minFilter===_r&&(e.minFilter=cn),new cd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}}const Po=new G,ud=new G,hd=new ie;class Gn{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Po.subVectors(i,e).cross(ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Po),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||hd.getNormalMatrix(t),r=this.coplanarPoint(Po).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new br,ms=new G;class js{constructor(t=new Gn,e=new Gn,i=new Gn,r=new Gn,s=new Gn,o=new Gn){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn){const i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],d=r[8],p=r[9],x=r[10],m=r[11],g=r[12],_=r[13],v=r[14],M=r[15];if(i[0].setComponents(c-s,f-l,m-d,M-g).normalize(),i[1].setComponents(c+s,f+l,m+d,M+g).normalize(),i[2].setComponents(c+o,f+u,m+p,M+_).normalize(),i[3].setComponents(c-o,f-u,m-p,M-_).normalize(),i[4].setComponents(c-a,f-h,m-x,M-v).normalize(),e===Wn)i[5].setComponents(c+a,f+h,m+x,M+v).normalize();else if(e===Hs)i[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if(ms.x=r.normal.x>0?t.max.x:t.min.x,ms.y=r.normal.y>0?t.max.y:t.min.y,ms.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ms)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Au(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function fd(n,t){const e=t.isWebGL2,i=new WeakMap;function r(l,u){const h=l.array,f=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(u,p),n.bufferData(u,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function s(l,u,h){const f=u.array,d=u._updateRange,p=u.updateRanges;if(n.bindBuffer(h,l),d.count===-1&&p.length===0&&n.bufferSubData(h,0,f),p.length!==0){for(let x=0,m=p.length;x<m;x++){const g=p[x];e?n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count):n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f.subarray(g.start,g.start+g.count))}u.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=i.get(l);u&&(n.deleteBuffer(u.buffer),i.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=i.get(l);if(h===void 0)i.set(l,r(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,l,u),h.version=l.version}}return{get:o,remove:a,update:c}}class ui extends ge{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,h=t/a,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){const _=g*f-o;for(let v=0;v<l;v++){const M=v*h-s;p.push(M,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){const v=_+l*g,M=_+l*(g+1),S=_+1+l*(g+1),b=_+1+l*g;d.push(v,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.widthSegments,t.heightSegments)}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zd=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Xd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,o0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,f0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,d0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,v0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,R0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ap=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Mp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Pp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ip=`#define NORMAL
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
}`,Up=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lp=`#define PHONG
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
}`,Np=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fp=`#define TOON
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
}`,Bp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Wp=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Xp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$t={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:xd,alphatest_pars_fragment:_d,aomap_fragment:vd,aomap_pars_fragment:Md,batching_pars_vertex:yd,batching_vertex:bd,begin_vertex:Sd,beginnormal_vertex:Ed,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Dd,color_fragment:Id,color_pars_fragment:Ud,color_pars_vertex:Ld,color_vertex:Nd,common:zd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Bd,displacementmap_vertex:Hd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Vd,colorspace_fragment:Wd,colorspace_pars_fragment:kd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:jd,envmap_physical_pars_fragment:o0,envmap_vertex:Zd,fog_vertex:Kd,fog_pars_vertex:$d,fog_fragment:Jd,fog_pars_fragment:Qd,gradientmap_pars_fragment:t0,lightmap_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:r0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:c0,lights_phong_fragment:l0,lights_phong_pars_fragment:u0,lights_physical_fragment:h0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:v0,map_fragment:M0,map_pars_fragment:y0,map_particle_fragment:b0,map_particle_pars_fragment:S0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:w0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:D0,normal_pars_fragment:I0,normal_pars_vertex:U0,normal_vertex:L0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:B0,opaque_fragment:H0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:k0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:$0,skinbase_vertex:J0,skinning_pars_vertex:Q0,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:rp,tonemapping_pars_fragment:sp,transmission_fragment:op,transmission_pars_fragment:ap,uv_pars_fragment:cp,uv_pars_vertex:lp,uv_vertex:up,worldpos_vertex:hp,background_vert:fp,background_frag:dp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:xp,depth_vert:_p,depth_frag:vp,distanceRGBA_vert:Mp,distanceRGBA_frag:yp,equirect_vert:bp,equirect_frag:Sp,linedashed_vert:Ep,linedashed_frag:wp,meshbasic_vert:Tp,meshbasic_frag:Ap,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Pp,meshmatcap_frag:Dp,meshnormal_vert:Ip,meshnormal_frag:Up,meshphong_vert:Lp,meshphong_frag:Np,meshphysical_vert:zp,meshphysical_frag:Op,meshtoon_vert:Fp,meshtoon_frag:Bp,points_vert:Hp,points_frag:Gp,shadow_vert:Vp,shadow_frag:Wp,sprite_vert:kp,sprite_frag:Xp},Tt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},An={basic:{uniforms:Ze([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([Tt.points,Tt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([Tt.common,Tt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([Tt.sprite,Tt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([Tt.lights,Tt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};An.physical={uniforms:Ze([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const gs={r:0,b:0,g:0};function qp(n,t,e,i,r,s,o){const a=new Ht(0);let c=s===!0?0:1,l,u,h=null,f=0,d=null;function p(m,g){let _=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v===null?x(a,c):v&&v.isColor&&(x(v,1),_=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Xs)?(u===void 0&&(u=new ae(new xn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Mr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.toneMapped=fe.getTransfer(v.colorSpace)!==me,(h!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ae(new ui(2,2),new un({name:"BackgroundMaterial",uniforms:Mr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,g){m.getRGB(gs,wu(n)),i.buffers.color.setClear(gs.r,gs.g,gs.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(m,g=1){a.set(m),c=g,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:p}}function Yp(n,t,e,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},c=m(null);let l=c,u=!1;function h(R,I,N,X,F){let H=!1;if(o){const V=x(X,N,I);l!==V&&(l=V,d(l.object)),H=g(R,X,N,F),H&&_(R,X,N,F)}else{const V=I.wireframe===!0;(l.geometry!==X.id||l.program!==N.id||l.wireframe!==V)&&(l.geometry=X.id,l.program=N.id,l.wireframe=V,H=!0)}F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(H||u)&&(u=!1,T(R,I,N,X),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function f(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function d(R){return i.isWebGL2?n.bindVertexArray(R):s.bindVertexArrayOES(R)}function p(R){return i.isWebGL2?n.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function x(R,I,N){const X=N.wireframe===!0;let F=a[R.id];F===void 0&&(F={},a[R.id]=F);let H=F[I.id];H===void 0&&(H={},F[I.id]=H);let V=H[X];return V===void 0&&(V=m(f()),H[X]=V),V}function m(R){const I=[],N=[],X=[];for(let F=0;F<r;F++)I[F]=0,N[F]=0,X[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:X,object:R,attributes:{},index:null}}function g(R,I,N,X){const F=l.attributes,H=I.attributes;let V=0;const Z=N.getAttributes();for(const j in Z)if(Z[j].location>=0){const W=F[j];let Q=H[j];if(Q===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),W===void 0||W.attribute!==Q||Q&&W.data!==Q.data)return!0;V++}return l.attributesNum!==V||l.index!==X}function _(R,I,N,X){const F={},H=I.attributes;let V=0;const Z=N.getAttributes();for(const j in Z)if(Z[j].location>=0){let W=H[j];W===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(W=R.instanceColor));const Q={};Q.attribute=W,W&&W.data&&(Q.data=W.data),F[j]=Q,V++}l.attributes=F,l.attributesNum=V,l.index=X}function v(){const R=l.newAttributes;for(let I=0,N=R.length;I<N;I++)R[I]=0}function M(R){S(R,0)}function S(R,I){const N=l.newAttributes,X=l.enabledAttributes,F=l.attributeDivisors;N[R]=1,X[R]===0&&(n.enableVertexAttribArray(R),X[R]=1),F[R]!==I&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,I),F[R]=I)}function b(){const R=l.newAttributes,I=l.enabledAttributes;for(let N=0,X=I.length;N<X;N++)I[N]!==R[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function y(R,I,N,X,F,H,V){V===!0?n.vertexAttribIPointer(R,I,N,F,H):n.vertexAttribPointer(R,I,N,X,F,H)}function T(R,I,N,X){if(i.isWebGL2===!1&&(R.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();const F=X.attributes,H=N.getAttributes(),V=I.defaultAttributeValues;for(const Z in H){const j=H[Z];if(j.location>=0){let O=F[Z];if(O===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){const W=O.normalized,Q=O.itemSize,lt=e.get(O);if(lt===void 0)continue;const mt=lt.buffer,At=lt.type,It=lt.bytesPerElement,rt=i.isWebGL2===!0&&(At===n.INT||At===n.UNSIGNED_INT||O.gpuType===lu);if(O.isInterleavedBufferAttribute){const _t=O.data,U=_t.stride,nt=O.offset;if(_t.isInstancedInterleavedBuffer){for(let tt=0;tt<j.locationSize;tt++)S(j.location+tt,_t.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let tt=0;tt<j.locationSize;tt++)M(j.location+tt);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let tt=0;tt<j.locationSize;tt++)y(j.location+tt,Q/j.locationSize,At,W,U*It,(nt+Q/j.locationSize*tt)*It,rt)}else{if(O.isInstancedBufferAttribute){for(let _t=0;_t<j.locationSize;_t++)S(j.location+_t,O.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let _t=0;_t<j.locationSize;_t++)M(j.location+_t);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let _t=0;_t<j.locationSize;_t++)y(j.location+_t,Q/j.locationSize,At,W,Q*It,Q/j.locationSize*_t*It,rt)}}else if(V!==void 0){const W=V[Z];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(j.location,W);break;case 3:n.vertexAttrib3fv(j.location,W);break;case 4:n.vertexAttrib4fv(j.location,W);break;default:n.vertexAttrib1fv(j.location,W)}}}}b()}function E(){L();for(const R in a){const I=a[R];for(const N in I){const X=I[N];for(const F in X)p(X[F].object),delete X[F];delete I[N]}delete a[R]}}function w(R){if(a[R.id]===void 0)return;const I=a[R.id];for(const N in I){const X=I[N];for(const F in X)p(X[F].object),delete X[F];delete I[N]}delete a[R.id]}function C(R){for(const I in a){const N=a[I];if(N[R.id]===void 0)continue;const X=N[R.id];for(const F in X)p(X[F].object),delete X[F];delete N[R.id]}}function L(){B(),u=!0,l!==c&&(l=c,d(l.object))}function B(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:L,resetDefaultState:B,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:M,disableUnusedAttributes:b}}function jp(n,t,e,i){const r=i.isWebGL2;let s;function o(u){s=u}function a(u,h){n.drawArrays(s,u,h),e.update(h,s,1)}function c(u,h,f){if(f===0)return;let d,p;if(r)d=n,p="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](s,u,h,f),e.update(h,s,f)}function l(u,h,f){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f;p++)this.render(u[p],h[p]);else{d.multiDrawArraysWEBGL(s,u,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];e.update(p,s,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Zp(n,t,e){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const c=s(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,M=o||t.has("OES_texture_float"),S=v&&M,b=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:S,maxSamples:b}}function Kp(n){const t=this;let e=null,i=0,r=!1,s=!1;const o=new Gn,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):l();else{const _=s?0:i,v=_*4;let M=g.clippingState||null;c.value=M,M=u(p,f,v,d);for(let S=0;S!==v;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,p){const x=h!==null?h.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(h[v]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function $p(n){let t=new WeakMap;function e(o,a){return a===Jo?o.mapping=gr:a===Qo&&(o.mapping=xr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Jo||a===Qo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ld(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Ru extends Ca{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ar=4,Zc=[.125,.215,.35,.446,.526,.582],Ai=20,Do=new Ru,Kc=new Ht;let Io=null,Uo=0,Lo=0;const wi=(1+Math.sqrt(5))/2,Ji=1/wi,$c=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,wi,Ji),new G(0,wi,-Ji),new G(Ji,0,wi),new G(-Ji,0,wi),new G(wi,Ji,0),new G(-wi,Ji,0)];class ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Uo,Lo),t.scissorTest=!1,xs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Di,format:pn,colorSpace:Xn,depthBuffer:!1},r=Jc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(s)),this._blurMaterial=Qp(s,t,e)}return r}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Do)}_sceneToCubeUV(t,e,i,r){const a=new tn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Kc),u.toneMapping=si,u.autoClear=!1;const d=new Wr({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),p=new ae(new xn,d);let x=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Kc),x=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):_===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const v=this._cubeSize;xs(r,_*v,g>2?v:0,v,v),u.setRenderTarget(r),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===gr||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;xs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Do)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$c[(r-1)%$c.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ae(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ai-1),x=s/p,m=isFinite(s)?1+Math.floor(u*x):Ai;m>Ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const g=[];let _=0;for(let y=0;y<Ai;++y){const T=y/x,E=Math.exp(-T*T/2);g.push(E),y===0?_+=E:y<m&&(_+=2*E)}for(let y=0;y<g.length;y++)g[y]=g[y]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-i;const M=this._sizeLods[r],S=3*M*(r>v-ar?r-v+ar:0),b=4*(this._cubeSize-M);xs(e,S,b,3*M,2*M),c.setRenderTarget(e),c.render(h,Do)}}function Jp(n){const t=[],e=[],i=[];let r=n;const s=n-ar+1+Zc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>n-ar?c=Zc[o-n+ar-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,m=2,g=1,_=new Float32Array(x*p*d),v=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let b=0;b<d;b++){const y=b%3*2/3-1,T=b>2?0:-1,E=[y,T,0,y+2/3,T,0,y+2/3,T+1,0,y,T,0,y+2/3,T+1,0,y,T+1,0];_.set(E,x*p*b),v.set(f,m*p*b);const w=[b,b,b,b,b,b];M.set(w,g*p*b)}const S=new ge;S.setAttribute("position",new Be(_,x)),S.setAttribute("uv",new Be(v,m)),S.setAttribute("faceIndex",new Be(M,g)),t.push(S),r>ar&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Jc(n,t,e){const i=new qn(n,t,e);return i.texture.mapping=Xs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Qp(n,t,e){const i=new Float32Array(Ai),r=new G(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Qc(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function tl(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Pa(){return`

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
	`}function tm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Jo||c===Qo,u=c===gr||c===xr;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new ia(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||u&&h&&r(h)){e===null&&(e=new ia(n));const f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",s),f.texture}else return null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function em(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const r=e(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function nm(n,t,e,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const x=f.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER);const d=h.morphAttributes;for(const p in d){const x=d[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],n.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,p=h.attributes.position;let x=0;if(d!==null){const _=d.array;x=d.version;for(let v=0,M=_.length;v<M;v+=3){const S=_[v+0],b=_[v+1],y=_[v+2];f.push(S,b,b,y,y,S)}}else if(p!==void 0){const _=p.array;x=p.version;for(let v=0,M=_.length/3-1;v<M;v+=3){const S=v+0,b=v+1,y=v+2;f.push(S,b,b,y,y,S)}}else return;const m=new(_u(f)?Eu:Su)(f,1);m.version=x;const g=s.get(h);g&&t.remove(g),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function im(n,t,e,i){const r=i.isWebGL2;let s;function o(d){s=d}let a,c;function l(d){a=d.type,c=d.bytesPerElement}function u(d,p){n.drawElements(s,p,a,d*c),e.update(p,s,1)}function h(d,p,x){if(x===0)return;let m,g;if(r)m=n,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,p,a,d*c,x),e.update(p,s,x)}function f(d,p,x){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<x;g++)this.render(d[g]/c,p[g]);else{m.multiDrawElementsWEBGL(s,p,0,a,d,0,x);let g=0;for(let _=0;_<x;_++)g+=p[_];e.update(g,s,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function rm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function sm(n,t){return n[0]-t[0]}function om(n,t){return Math.abs(t[1])-Math.abs(n[1])}function am(n,t,e){const i={},r=new Float32Array(8),s=new WeakMap,o=new de,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h){const f=l.morphTargetInfluences;if(t.isWebGL2===!0){const d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,p=d!==void 0?d.length:0;let x=s.get(u);if(x===void 0||x.count!==p){let R=function(){L.dispose(),s.delete(u),u.removeEventListener("dispose",R)};x!==void 0&&x.texture.dispose();const _=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],y=u.morphAttributes.color||[];let T=0;_===!0&&(T=1),v===!0&&(T=2),M===!0&&(T=3);let E=u.attributes.position.count*T,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*w*4*p),L=new yu(C,E,w,p);L.type=ni,L.needsUpdate=!0;const B=T*4;for(let I=0;I<p;I++){const N=S[I],X=b[I],F=y[I],H=E*w*4*I;for(let V=0;V<N.count;V++){const Z=V*B;_===!0&&(o.fromBufferAttribute(N,V),C[H+Z+0]=o.x,C[H+Z+1]=o.y,C[H+Z+2]=o.z,C[H+Z+3]=0),v===!0&&(o.fromBufferAttribute(X,V),C[H+Z+4]=o.x,C[H+Z+5]=o.y,C[H+Z+6]=o.z,C[H+Z+7]=0),M===!0&&(o.fromBufferAttribute(F,V),C[H+Z+8]=o.x,C[H+Z+9]=o.y,C[H+Z+10]=o.z,C[H+Z+11]=F.itemSize===4?o.w:1)}}x={count:p,texture:L,size:new vt(E,w)},s.set(u,x),u.addEventListener("dispose",R)}let m=0;for(let _=0;_<f.length;_++)m+=f[_];const g=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",g),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{const d=f===void 0?0:f.length;let p=i[u.id];if(p===void 0||p.length!==d){p=[];for(let v=0;v<d;v++)p[v]=[v,0];i[u.id]=p}for(let v=0;v<d;v++){const M=p[v];M[0]=v,M[1]=f[v]}p.sort(om);for(let v=0;v<8;v++)v<d&&p[v][1]?(a[v][0]=p[v][0],a[v][1]=p[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(sm);const x=u.morphAttributes.position,m=u.morphAttributes.normal;let g=0;for(let v=0;v<8;v++){const M=a[v],S=M[0],b=M[1];S!==Number.MAX_SAFE_INTEGER&&b?(x&&u.getAttribute("morphTarget"+v)!==x[S]&&u.setAttribute("morphTarget"+v,x[S]),m&&u.getAttribute("morphNormal"+v)!==m[S]&&u.setAttribute("morphNormal"+v,m[S]),r[v]=b,g+=b):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}const _=u.morphTargetsRelative?1:1-g;h.getUniforms().setValue(n,"morphTargetBaseInfluence",_),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:c}}function cm(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}class Da extends Ye{constructor(t,e,i,r,s,o,a,c,l,u){if(u=u!==void 0?u:Ci,u!==Ci&&u!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ci&&(i=Vn),i===void 0&&u===vr&&(i=Ri),super(null,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ge,this.minFilter=c!==void 0?c:Ge,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Cu=new Ye,Pu=new Da(1,1);Pu.compareFunction=xu;const Du=new yu,Iu=new qf,Uu=new Tu,el=[],nl=[],il=new Float32Array(16),rl=new Float32Array(9),sl=new Float32Array(4);function Sr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=el[r];if(s===void 0&&(s=new Float32Array(r),el[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Le(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zs(n,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function lm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function um(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function hm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function dm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;sl.set(i),n.uniformMatrix2fv(this.addr,!1,sl),Ne(e,i)}}function pm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;rl.set(i),n.uniformMatrix3fv(this.addr,!1,rl),Ne(e,i)}}function mm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Le(e,i))return;il.set(i),n.uniformMatrix4fv(this.addr,!1,il),Ne(e,i)}}function gm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function _m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Mm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ym(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function bm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function Sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function Em(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);const s=this.type===n.SAMPLER_2D_SHADOW?Pu:Cu;e.setTexture2D(t||s,r)}function wm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Iu,r)}function Tm(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Uu,r)}function Am(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Du,r)}function Rm(n){switch(n){case 5126:return lm;case 35664:return um;case 35665:return hm;case 35666:return fm;case 35674:return dm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return vm;case 5125:return Mm;case 36294:return ym;case 36295:return bm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}function Cm(n,t){n.uniform1fv(this.addr,t)}function Pm(n,t){const e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function Dm(n,t){const e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function Im(n,t){const e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function Um(n,t){const e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Lm(n,t){const e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Nm(n,t){const e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zm(n,t){n.uniform1iv(this.addr,t)}function Om(n,t){n.uniform2iv(this.addr,t)}function Fm(n,t){n.uniform3iv(this.addr,t)}function Bm(n,t){n.uniform4iv(this.addr,t)}function Hm(n,t){n.uniform1uiv(this.addr,t)}function Gm(n,t){n.uniform2uiv(this.addr,t)}function Vm(n,t){n.uniform3uiv(this.addr,t)}function Wm(n,t){n.uniform4uiv(this.addr,t)}function km(n,t,e){const i=this.cache,r=t.length,s=Zs(e,r);Le(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Cu,s[o])}function Xm(n,t,e){const i=this.cache,r=t.length,s=Zs(e,r);Le(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Iu,s[o])}function qm(n,t,e){const i=this.cache,r=t.length,s=Zs(e,r);Le(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Uu,s[o])}function Ym(n,t,e){const i=this.cache,r=t.length,s=Zs(e,r);Le(i,s)||(n.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Du,s[o])}function jm(n){switch(n){case 5126:return Cm;case 35664:return Pm;case 35665:return Dm;case 35666:return Im;case 35674:return Um;case 35675:return Lm;case 35676:return Nm;case 5124:case 35670:return zm;case 35667:case 35671:return Om;case 35668:case 35672:return Fm;case 35669:case 35673:return Bm;case 5125:return Hm;case 36294:return Gm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}class Zm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}}class Km{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jm(e.type)}}class $m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],i)}}}const No=/(\w+)(\])?(\[|\.)?/g;function ol(n,t){n.seq.push(t),n.map[t.id]=t}function Jm(n,t,e){const i=n.name,r=i.length;for(No.lastIndex=0;;){const s=No.exec(i),o=No.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ol(e,l===void 0?new Zm(a,n,t):new Km(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new $m(a),ol(e,h)),e=h}}}class Is{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Jm(s,o,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&i.push(o)}return i}}function al(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Qm=37297;let tg=0;function eg(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function ng(n){const t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(n);let i;switch(t===e?i="":t===Bs&&e===Fs?i="LinearDisplayP3ToLinearSRGB":t===Fs&&e===Bs&&(i="LinearSRGBToLinearDisplayP3"),n){case Xn:case qs:return[i,"LinearTransferOETF"];case we:case Ta:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function cl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+eg(n.getShaderSource(t),o)}else return r}function ig(n,t){const e=ng(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function rg(n,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="OptimizedCineon";break;case rf:e="ACESFilmic";break;case of:e="AgX";break;case sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function sg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cr).join(`
`)}function og(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(cr).join(`
`)}function ag(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function cr(n){return n!==""}function ll(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ra(n){return n.replace(lg,hg)}const ug=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hg(n,t){let e=$t[t];if(e===void 0){const i=ug.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ra(e)}const fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(n){return n.replace(fg,dg)}function dg(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function pg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ou?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function mg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gr:case xr:t="ENVMAP_TYPE_CUBE";break;case Xs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xr:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sa:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case Qh:t="ENVMAP_BLENDING_ADD";break}return t}function _g(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function vg(n,t,e,i){const r=n.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=pg(e),l=mg(e),u=gg(e),h=xg(e),f=_g(e),d=e.isWebGL2?"":sg(e),p=og(e),x=ag(s),m=r.createProgram();let g,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),g.length>0&&(g+=`
`),_=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),_.length>0&&(_+=`
`)):(g=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),_=[d,fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?$t.tonemapping_pars_fragment:"",e.toneMapping!==si?rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,ig("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=ra(o),o=ll(o,e),o=ul(o,e),a=ra(a),a=ll(a,e),a=ul(a,e),o=hl(o),a=hl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const M=v+g+o,S=v+_+a,b=al(r,r.VERTEX_SHADER,M),y=al(r,r.FRAGMENT_SHADER,S);r.attachShader(m,b),r.attachShader(m,y),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function T(L){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(m).trim(),R=r.getShaderInfoLog(b).trim(),I=r.getShaderInfoLog(y).trim();let N=!0,X=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,b,y);else{const F=cl(r,b,"vertex"),H=cl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+B+`
`+F+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(R===""||I==="")&&(X=!1);X&&(L.diagnostics={runnable:N,programLog:B,vertexShader:{log:R,prefix:g},fragmentShader:{log:I,prefix:_}})}r.deleteShader(b),r.deleteShader(y),E=new Is(r,m),w=cg(r,m)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(m,Qm)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=y,this}let Mg=0;class yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new bg(t),e.set(t,i)),i}}class bg{constructor(t){this.id=Mg++,this.code=t,this.usedTimes=0}}function Sg(n,t,e,i,r,s,o){const a=new Ra,c=new yg,l=[],u=r.isWebGL2,h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return E===0?"uv":`uv${E}`}function m(E,w,C,L,B){const R=L.fog,I=B.geometry,N=E.isMeshStandardMaterial?L.environment:null,X=(E.isMeshStandardMaterial?e:t).get(E.envMap||N),F=X&&X.mapping===Xs?X.image.height:null,H=p[E.type];E.precision!==null&&(d=r.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=V!==void 0?V.length:0;let j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let O,W,Q,lt;if(H){const xe=An[H];O=xe.vertexShader,W=xe.fragmentShader}else O=E.vertexShader,W=E.fragmentShader,c.update(E),Q=c.getVertexShaderID(E),lt=c.getFragmentShaderID(E);const mt=n.getRenderTarget(),At=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,rt=!!E.map,_t=!!E.matcap,U=!!X,nt=!!E.aoMap,tt=!!E.lightMap,at=!!E.bumpMap,it=!!E.normalMap,Ut=!!E.displacementMap,bt=!!E.emissiveMap,P=!!E.metalnessMap,A=!!E.roughnessMap,q=E.anisotropy>0,ut=E.clearcoat>0,gt=E.iridescence>0,ft=E.sheen>0,Lt=E.transmission>0,Et=q&&!!E.anisotropyMap,Pt=ut&&!!E.clearcoatMap,Nt=ut&&!!E.clearcoatNormalMap,Gt=ut&&!!E.clearcoatRoughnessMap,pt=gt&&!!E.iridescenceMap,oe=gt&&!!E.iridescenceThicknessMap,qt=ft&&!!E.sheenColorMap,Xt=ft&&!!E.sheenRoughnessMap,Ft=!!E.specularMap,Rt=!!E.specularColorMap,z=!!E.specularIntensityMap,Mt=Lt&&!!E.transmissionMap,zt=Lt&&!!E.thicknessMap,Dt=!!E.gradientMap,xt=!!E.alphaMap,k=E.alphaTest>0,yt=!!E.alphaHash,wt=!!E.extensions,Vt=!!I.attributes.uv1,Bt=!!I.attributes.uv2,Qt=!!I.attributes.uv3;let te=si;return E.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(te=n.toneMapping),{isWebGL2:u,shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:O,fragmentShader:W,defines:E.defines,customVertexShaderID:Q,customFragmentShaderID:lt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:It,instancing:At,instancingColor:At&&B.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Xn,map:rt,matcap:_t,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:F,aoMap:nt,lightMap:tt,bumpMap:at,normalMap:it,displacementMap:f&&Ut,emissiveMap:bt,normalMapObjectSpace:it&&E.normalMapType===_f,normalMapTangentSpace:it&&E.normalMapType===wa,metalnessMap:P,roughnessMap:A,anisotropy:q,anisotropyMap:Et,clearcoat:ut,clearcoatMap:Pt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Gt,iridescence:gt,iridescenceMap:pt,iridescenceThicknessMap:oe,sheen:ft,sheenColorMap:qt,sheenRoughnessMap:Xt,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:z,transmission:Lt,transmissionMap:Mt,thicknessMap:zt,gradientMap:Dt,opaque:E.transparent===!1&&E.blending===fr,alphaMap:xt,alphaTest:k,alphaHash:yt,combine:E.combine,mapUv:rt&&x(E.map.channel),aoMapUv:nt&&x(E.aoMap.channel),lightMapUv:tt&&x(E.lightMap.channel),bumpMapUv:at&&x(E.bumpMap.channel),normalMapUv:it&&x(E.normalMap.channel),displacementMapUv:Ut&&x(E.displacementMap.channel),emissiveMapUv:bt&&x(E.emissiveMap.channel),metalnessMapUv:P&&x(E.metalnessMap.channel),roughnessMapUv:A&&x(E.roughnessMap.channel),anisotropyMapUv:Et&&x(E.anisotropyMap.channel),clearcoatMapUv:Pt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(E.sheenRoughnessMap.channel),specularMapUv:Ft&&x(E.specularMap.channel),specularColorMapUv:Rt&&x(E.specularColorMap.channel),specularIntensityMapUv:z&&x(E.specularIntensityMap.channel),transmissionMapUv:Mt&&x(E.transmissionMap.channel),thicknessMapUv:zt&&x(E.thicknessMap.channel),alphaMapUv:xt&&x(E.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(it||q),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:Vt,vertexUv2s:Bt,vertexUv3s:Qt,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(rt||xt),fog:!!R,useFog:E.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:B.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:j,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,useLegacyLights:n._useLegacyLights,decodeVideoTexture:rt&&E.map.isVideoTexture===!0&&fe.getTransfer(E.map.colorSpace)===me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Me,flipSided:E.side===qe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:wt&&E.extensions.derivatives===!0,extensionFragDepth:wt&&E.extensions.fragDepth===!0,extensionDrawBuffers:wt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:wt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:wt&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function g(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)w.push(C),w.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(_(w,E),v(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function v(E,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function M(E){const w=p[E.type];let C;if(w){const L=An[w];C=sd.clone(L.uniforms)}else C=E.uniforms;return C}function S(E,w){let C;for(let L=0,B=l.length;L<B;L++){const R=l[L];if(R.cacheKey===w){C=R,++C.usedTimes;break}}return C===void 0&&(C=new vg(n,w,E,s),l.push(C)),C}function b(E){if(--E.usedTimes===0){const w=l.indexOf(E);l[w]=l[l.length-1],l.pop(),E.destroy()}}function y(E){c.remove(E)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:S,releaseProgram:b,releaseShaderCache:y,programs:l,dispose:T}}function Eg(){let n=new WeakMap;function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function e(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function wg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function dl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pl(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(h,f,d,p,x,m){let g=n[t];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:x,group:m},n[t]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=x,g.group=m),t++,g}function a(h,f,d,p,x,m){const g=o(h,f,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?r.push(g):e.push(g)}function c(h,f,d,p,x,m){const g=o(h,f,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?r.unshift(g):e.unshift(g)}function l(h,f){e.length>1&&e.sort(h||wg),i.length>1&&i.sort(f||dl),r.length>1&&r.sort(f||dl)}function u(){for(let h=t,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Tg(){let n=new WeakMap;function t(i,r){const s=n.get(i);let o;return s===void 0?(o=new pl,n.set(i,[o])):r>=s.length?(o=new pl,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ag(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new Ht};break;case"SpotLight":e={position:new G,direction:new G,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Rg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Cg=0;function Pg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Dg(n,t){const e=new Ag,i=Rg(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new G);const s=new G,o=new jt,a=new jt;function c(u,h){let f=0,d=0,p=0;for(let L=0;L<9;L++)r.probe[L].set(0,0,0);let x=0,m=0,g=0,_=0,v=0,M=0,S=0,b=0,y=0,T=0,E=0;u.sort(Pg);const w=h===!0?Math.PI:1;for(let L=0,B=u.length;L<B;L++){const R=u[L],I=R.color,N=R.intensity,X=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=I.r*N*w,d+=I.g*N*w,p+=I.b*N*w;else if(R.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(R.sh.coefficients[H],N);E++}else if(R.isDirectionalLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity*w),R.castShadow){const V=R.shadow,Z=i.get(R);Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,r.directionalShadow[x]=Z,r.directionalShadowMap[x]=F,r.directionalShadowMatrix[x]=R.shadow.matrix,M++}r.directional[x]=H,x++}else if(R.isSpotLight){const H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(I).multiplyScalar(N*w),H.distance=X,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,r.spot[g]=H;const V=R.shadow;if(R.map&&(r.spotLightMap[y]=R.map,y++,V.updateMatrices(R),R.castShadow&&T++),r.spotLightMatrix[g]=V.matrix,R.castShadow){const Z=i.get(R);Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,r.spotShadow[g]=Z,r.spotShadowMap[g]=F,b++}g++}else if(R.isRectAreaLight){const H=e.get(R);H.color.copy(I).multiplyScalar(N),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),r.rectArea[_]=H,_++}else if(R.isPointLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity*w),H.distance=R.distance,H.decay=R.decay,R.castShadow){const V=R.shadow,Z=i.get(R);Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,r.pointShadow[m]=Z,r.pointShadowMap[m]=F,r.pointShadowMatrix[m]=R.shadow.matrix,S++}r.point[m]=H,m++}else if(R.isHemisphereLight){const H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(N*w),H.groundColor.copy(R.groundColor).multiplyScalar(N*w),r.hemi[v]=H,v++}}_>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Tt.LTC_FLOAT_1,r.rectAreaLTC2=Tt.LTC_FLOAT_2):(r.rectAreaLTC1=Tt.LTC_HALF_1,r.rectAreaLTC2=Tt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Tt.LTC_FLOAT_1,r.rectAreaLTC2=Tt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Tt.LTC_HALF_1,r.rectAreaLTC2=Tt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=f,r.ambient[1]=d,r.ambient[2]=p;const C=r.hash;(C.directionalLength!==x||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==_||C.hemiLength!==v||C.numDirectionalShadows!==M||C.numPointShadows!==S||C.numSpotShadows!==b||C.numSpotMaps!==y||C.numLightProbes!==E)&&(r.directional.length=x,r.spot.length=g,r.rectArea.length=_,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=S,r.pointShadowMap.length=S,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=S,r.spotLightMatrix.length=b+y-T,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=T,r.numLightProbes=E,C.directionalLength=x,C.pointLength=m,C.spotLength=g,C.rectAreaLength=_,C.hemiLength=v,C.numDirectionalShadows=M,C.numPointShadows=S,C.numSpotShadows=b,C.numSpotMaps=y,C.numLightProbes=E,r.version=Cg++)}function l(u,h){let f=0,d=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let _=0,v=u.length;_<v;_++){const M=u[_];if(M.isDirectionalLight){const S=r.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){const S=r.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const S=r.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const S=r.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const S=r.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:c,setupView:l,state:r}}function ml(n,t){const e=new Dg(n,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(h){i.push(h)}function a(h){r.push(h)}function c(h){e.setup(i,h)}function l(h){e.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ig(n,t){let e=new WeakMap;function i(s,o=0){const a=e.get(s);let c;return a===void 0?(c=new ml(n,t),e.set(s,[c])):o>=a.length?(c=new ml(n,t),a.push(c)):c=a[o],c}function r(){e=new WeakMap}return{get:i,dispose:r}}class Ug extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lg extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function Og(n,t,e){let i=new js;const r=new vt,s=new vt,o=new de,a=new Ug({depthPacking:xf}),c=new Lg,l={},u=e.maxTextureSize,h={[li]:qe,[qe]:li,[Me]:Me},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Ng,fragmentShader:zg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new ge;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ae(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let g=this.type;this.render=function(b,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const E=n.getRenderTarget(),w=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(ri),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const B=g!==Bn&&this.type===Bn,R=g===Bn&&this.type!==Bn;for(let I=0,N=b.length;I<N;I++){const X=b[I],F=X.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const H=F.getFrameExtents();if(r.multiply(H),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,F.mapSize.y=s.y)),F.map===null||B===!0||R===!0){const Z=this.type!==Bn?{minFilter:Ge,magFilter:Ge}:{};F.map!==null&&F.map.dispose(),F.map=new qn(r.x,r.y,Z),F.map.texture.name=X.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const V=F.getViewportCount();for(let Z=0;Z<V;Z++){const j=F.getViewport(Z);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),L.viewport(o),F.updateMatrices(X,Z),i=F.getFrustum(),M(y,T,F.camera,X,this.type)}F.isPointLightShadow!==!0&&this.type===Bn&&_(F,T),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,C)};function _(b,y){const T=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qn(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(y,null,T,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(y,null,T,d,x,null)}function v(b,y,T,E){let w=null;const C=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=T.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const L=w.uuid,B=y.uuid;let R=l[L];R===void 0&&(R={},l[L]=R);let I=R[B];I===void 0&&(I=w.clone(),R[B]=I,y.addEventListener("dispose",S)),w=I}if(w.visible=y.visible,w.wireframe=y.wireframe,E===Bn?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:h[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=n.properties.get(w);L.light=T}return w}function M(b,y,T,E,w){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===Bn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const B=t.update(b),R=b.material;if(Array.isArray(R)){const I=B.groups;for(let N=0,X=I.length;N<X;N++){const F=I[N],H=R[F.materialIndex];if(H&&H.visible){const V=v(b,H,E,w);b.onBeforeShadow(n,b,y,T,B,V,F),n.renderBufferDirect(T,null,B,V,b,F),b.onAfterShadow(n,b,y,T,B,V,F)}}}else if(R.visible){const I=v(b,R,E,w);b.onBeforeShadow(n,b,y,T,B,I,null),n.renderBufferDirect(T,null,B,I,b,null),b.onAfterShadow(n,b,y,T,B,I,null)}}const L=b.children;for(let B=0,R=L.length;B<R;B++)M(L[B],y,T,E,w)}function S(b){b.target.removeEventListener("dispose",S);for(const T in l){const E=l[T],w=b.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Fg(n,t,e){const i=e.isWebGL2;function r(){let k=!1;const yt=new de;let wt=null;const Vt=new de(0,0,0,0);return{setMask:function(Bt){wt!==Bt&&!k&&(n.colorMask(Bt,Bt,Bt,Bt),wt=Bt)},setLocked:function(Bt){k=Bt},setClear:function(Bt,Qt,te,pe,xe){xe===!0&&(Bt*=pe,Qt*=pe,te*=pe),yt.set(Bt,Qt,te,pe),Vt.equals(yt)===!1&&(n.clearColor(Bt,Qt,te,pe),Vt.copy(yt))},reset:function(){k=!1,wt=null,Vt.set(-1,0,0,0)}}}function s(){let k=!1,yt=null,wt=null,Vt=null;return{setTest:function(Bt){Bt?It(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Bt){yt!==Bt&&!k&&(n.depthMask(Bt),yt=Bt)},setFunc:function(Bt){if(wt!==Bt){switch(Bt){case Xh:n.depthFunc(n.NEVER);break;case qh:n.depthFunc(n.ALWAYS);break;case Yh:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case jh:n.depthFunc(n.EQUAL);break;case Zh:n.depthFunc(n.GEQUAL);break;case Kh:n.depthFunc(n.GREATER);break;case $h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Bt}},setLocked:function(Bt){k=Bt},setClear:function(Bt){Vt!==Bt&&(n.clearDepth(Bt),Vt=Bt)},reset:function(){k=!1,yt=null,wt=null,Vt=null}}}function o(){let k=!1,yt=null,wt=null,Vt=null,Bt=null,Qt=null,te=null,pe=null,xe=null;return{setTest:function(re){k||(re?It(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(re){yt!==re&&!k&&(n.stencilMask(re),yt=re)},setFunc:function(re,Y,ot){(wt!==re||Vt!==Y||Bt!==ot)&&(n.stencilFunc(re,Y,ot),wt=re,Vt=Y,Bt=ot)},setOp:function(re,Y,ot){(Qt!==re||te!==Y||pe!==ot)&&(n.stencilOp(re,Y,ot),Qt=re,te=Y,pe=ot)},setLocked:function(re){k=re},setClear:function(re){xe!==re&&(n.clearStencil(re),xe=re)},reset:function(){k=!1,yt=null,wt=null,Vt=null,Bt=null,Qt=null,te=null,pe=null,xe=null}}}const a=new r,c=new s,l=new o,u=new WeakMap,h=new WeakMap;let f={},d={},p=new WeakMap,x=[],m=null,g=!1,_=null,v=null,M=null,S=null,b=null,y=null,T=null,E=new Ht(0,0,0),w=0,C=!1,L=null,B=null,R=null,I=null,N=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,H=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=H>=2);let Z=null,j={};const O=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),Q=new de().fromArray(O),lt=new de().fromArray(W);function mt(k,yt,wt,Vt){const Bt=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(k,Qt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<wt;te++)i&&(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)?n.texImage3D(yt,0,n.RGBA,1,1,Vt,0,n.RGBA,n.UNSIGNED_BYTE,Bt):n.texImage2D(yt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Bt);return Qt}const At={};At[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(At[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),It(n.DEPTH_TEST),c.setFunc(zs),bt(!1),P($a),It(n.CULL_FACE),it(ri);function It(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function rt(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function _t(k,yt){return d[k]!==yt?(n.bindFramebuffer(k,yt),d[k]=yt,i&&(k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=yt),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=yt)),!0):!1}function U(k,yt){let wt=x,Vt=!1;if(k)if(wt=p.get(yt),wt===void 0&&(wt=[],p.set(yt,wt)),k.isWebGLMultipleRenderTargets){const Bt=k.texture;if(wt.length!==Bt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,te=Bt.length;Qt<te;Qt++)wt[Qt]=n.COLOR_ATTACHMENT0+Qt;wt.length=Bt.length,Vt=!0}}else wt[0]!==n.COLOR_ATTACHMENT0&&(wt[0]=n.COLOR_ATTACHMENT0,Vt=!0);else wt[0]!==n.BACK&&(wt[0]=n.BACK,Vt=!0);Vt&&(e.isWebGL2?n.drawBuffers(wt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(wt))}function nt(k){return m!==k?(n.useProgram(k),m=k,!0):!1}const tt={[Ti]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Dh]:n.FUNC_REVERSE_SUBTRACT};if(i)tt[tc]=n.MIN,tt[ec]=n.MAX;else{const k=t.get("EXT_blend_minmax");k!==null&&(tt[tc]=k.MIN_EXT,tt[ec]=k.MAX_EXT)}const at={[Ih]:n.ZERO,[Uh]:n.ONE,[Lh]:n.SRC_COLOR,[Ko]:n.SRC_ALPHA,[Hh]:n.SRC_ALPHA_SATURATE,[Fh]:n.DST_COLOR,[zh]:n.DST_ALPHA,[Nh]:n.ONE_MINUS_SRC_COLOR,[$o]:n.ONE_MINUS_SRC_ALPHA,[Bh]:n.ONE_MINUS_DST_COLOR,[Oh]:n.ONE_MINUS_DST_ALPHA,[Gh]:n.CONSTANT_COLOR,[Vh]:n.ONE_MINUS_CONSTANT_COLOR,[Wh]:n.CONSTANT_ALPHA,[kh]:n.ONE_MINUS_CONSTANT_ALPHA};function it(k,yt,wt,Vt,Bt,Qt,te,pe,xe,re){if(k===ri){g===!0&&(rt(n.BLEND),g=!1);return}if(g===!1&&(It(n.BLEND),g=!0),k!==Ch){if(k!==_||re!==C){if((v!==Ti||b!==Ti)&&(n.blendEquation(n.FUNC_ADD),v=Ti,b=Ti),re)switch(k){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.ONE,n.ONE);break;case Ja:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qa:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ja:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qa:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,S=null,y=null,T=null,E.set(0,0,0),w=0,_=k,C=re}return}Bt=Bt||yt,Qt=Qt||wt,te=te||Vt,(yt!==v||Bt!==b)&&(n.blendEquationSeparate(tt[yt],tt[Bt]),v=yt,b=Bt),(wt!==M||Vt!==S||Qt!==y||te!==T)&&(n.blendFuncSeparate(at[wt],at[Vt],at[Qt],at[te]),M=wt,S=Vt,y=Qt,T=te),(pe.equals(E)===!1||xe!==w)&&(n.blendColor(pe.r,pe.g,pe.b,xe),E.copy(pe),w=xe),_=k,C=!1}function Ut(k,yt){k.side===Me?rt(n.CULL_FACE):It(n.CULL_FACE);let wt=k.side===qe;yt&&(wt=!wt),bt(wt),k.blending===fr&&k.transparent===!1?it(ri):it(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),c.setFunc(k.depthFunc),c.setTest(k.depthTest),c.setMask(k.depthWrite),a.setMask(k.colorWrite);const Vt=k.stencilWrite;l.setTest(Vt),Vt&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(k){L!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),L=k)}function P(k){k!==Ah?(It(n.CULL_FACE),k!==B&&(k===$a?n.cullFace(n.BACK):k===Rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),B=k}function A(k){k!==R&&(F&&n.lineWidth(k),R=k)}function q(k,yt,wt){k?(It(n.POLYGON_OFFSET_FILL),(I!==yt||N!==wt)&&(n.polygonOffset(yt,wt),I=yt,N=wt)):rt(n.POLYGON_OFFSET_FILL)}function ut(k){k?It(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function gt(k){k===void 0&&(k=n.TEXTURE0+X-1),Z!==k&&(n.activeTexture(k),Z=k)}function ft(k,yt,wt){wt===void 0&&(Z===null?wt=n.TEXTURE0+X-1:wt=Z);let Vt=j[wt];Vt===void 0&&(Vt={type:void 0,texture:void 0},j[wt]=Vt),(Vt.type!==k||Vt.texture!==yt)&&(Z!==wt&&(n.activeTexture(wt),Z=wt),n.bindTexture(k,yt||At[k]),Vt.type=k,Vt.texture=yt)}function Lt(){const k=j[Z];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(k){Q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function Mt(k){lt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),lt.copy(k))}function zt(k,yt){let wt=h.get(yt);wt===void 0&&(wt=new WeakMap,h.set(yt,wt));let Vt=wt.get(k);Vt===void 0&&(Vt=n.getUniformBlockIndex(yt,k.name),wt.set(k,Vt))}function Dt(k,yt){const Vt=h.get(yt).get(k);u.get(yt)!==Vt&&(n.uniformBlockBinding(yt,Vt,k.__bindingPointIndex),u.set(yt,Vt))}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Z=null,j={},d={},p=new WeakMap,x=[],m=null,g=!1,_=null,v=null,M=null,S=null,b=null,y=null,T=null,E=new Ht(0,0,0),w=0,C=!1,L=null,B=null,R=null,I=null,N=null,Q.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:It,disable:rt,bindFramebuffer:_t,drawBuffers:U,useProgram:nt,setBlending:it,setMaterial:Ut,setFlipSided:bt,setCullFace:P,setLineWidth:A,setPolygonOffset:q,setScissorTest:ut,activeTexture:gt,bindTexture:ft,unbindTexture:Lt,compressedTexImage2D:Et,compressedTexImage3D:Pt,texImage2D:Ft,texImage3D:Rt,updateUBOMapping:zt,uniformBlockBinding:Dt,texStorage2D:qt,texStorage3D:Xt,texSubImage2D:Nt,texSubImage3D:Gt,compressedTexSubImage2D:pt,compressedTexSubImage3D:oe,scissor:z,viewport:Mt,reset:xt}}function Bg(n,t,e,i,r,s,o){const a=r.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return d?new OffscreenCanvas(P,A):Vr("canvas")}function x(P,A,q,ut){let gt=1;if((P.width>ut||P.height>ut)&&(gt=ut/Math.max(P.width,P.height)),gt<1||A===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){const ft=A?Gs:Math.floor,Lt=ft(gt*P.width),Et=ft(gt*P.height);h===void 0&&(h=p(Lt,Et));const Pt=q?p(Lt,Et):h;return Pt.width=Lt,Pt.height=Et,Pt.getContext("2d").drawImage(P,0,0,Lt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Lt+"x"+Et+")."),Pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function m(P){return na(P.width)&&na(P.height)}function g(P){return a?!1:P.wrapS!==En||P.wrapT!==En||P.minFilter!==Ge&&P.minFilter!==cn}function _(P,A){return P.generateMipmaps&&A&&P.minFilter!==Ge&&P.minFilter!==cn}function v(P){n.generateMipmap(P)}function M(P,A,q,ut,gt=!1){if(a===!1)return A;if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ft=A;if(A===n.RED&&(q===n.FLOAT&&(ft=n.R32F),q===n.HALF_FLOAT&&(ft=n.R16F),q===n.UNSIGNED_BYTE&&(ft=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ft=n.R8UI),q===n.UNSIGNED_SHORT&&(ft=n.R16UI),q===n.UNSIGNED_INT&&(ft=n.R32UI),q===n.BYTE&&(ft=n.R8I),q===n.SHORT&&(ft=n.R16I),q===n.INT&&(ft=n.R32I)),A===n.RG&&(q===n.FLOAT&&(ft=n.RG32F),q===n.HALF_FLOAT&&(ft=n.RG16F),q===n.UNSIGNED_BYTE&&(ft=n.RG8)),A===n.RGBA){const Lt=gt?Os:fe.getTransfer(ut);q===n.FLOAT&&(ft=n.RGBA32F),q===n.HALF_FLOAT&&(ft=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ft=Lt===me?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function S(P,A,q){return _(P,q)===!0||P.isFramebufferTexture&&P.minFilter!==Ge&&P.minFilter!==cn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function b(P){return P===Ge||P===nc||P===ao?n.NEAREST:n.LINEAR}function y(P){const A=P.target;A.removeEventListener("dispose",y),E(A),A.isVideoTexture&&u.delete(A)}function T(P){const A=P.target;A.removeEventListener("dispose",T),C(A)}function E(P){const A=i.get(P);if(A.__webglInit===void 0)return;const q=P.source,ut=f.get(q);if(ut){const gt=ut[A.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&w(P),Object.keys(ut).length===0&&f.delete(q)}i.remove(P)}function w(P){const A=i.get(P);n.deleteTexture(A.__webglTexture);const q=P.source,ut=f.get(q);delete ut[A.__cacheKey],o.memory.textures--}function C(P){const A=P.texture,q=i.get(P),ut=i.get(A);if(ut.__webglTexture!==void 0&&(n.deleteTexture(ut.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(q.__webglFramebuffer[gt]))for(let ft=0;ft<q.__webglFramebuffer[gt].length;ft++)n.deleteFramebuffer(q.__webglFramebuffer[gt][ft]);else n.deleteFramebuffer(q.__webglFramebuffer[gt]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[gt])}else{if(Array.isArray(q.__webglFramebuffer))for(let gt=0;gt<q.__webglFramebuffer.length;gt++)n.deleteFramebuffer(q.__webglFramebuffer[gt]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let gt=0;gt<q.__webglColorRenderbuffer.length;gt++)q.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[gt]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let gt=0,ft=A.length;gt<ft;gt++){const Lt=i.get(A[gt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(A[gt])}i.remove(A),i.remove(P)}let L=0;function B(){L=0}function R(){const P=L;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),L+=1,P}function I(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function N(P,A){const q=i.get(P);if(P.isVideoTexture&&Ut(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){const ut=P.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,P,A);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function X(P,A){const q=i.get(P);if(P.version>0&&q.__version!==P.version){Q(q,P,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function F(P,A){const q=i.get(P);if(P.version>0&&q.__version!==P.version){Q(q,P,A);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function H(P,A){const q=i.get(P);if(P.version>0&&q.__version!==P.version){lt(q,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}const V={[Hr]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[ta]:n.MIRRORED_REPEAT},Z={[Ge]:n.NEAREST,[nc]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[af]:n.LINEAR_MIPMAP_NEAREST,[_r]:n.LINEAR_MIPMAP_LINEAR},j={[vf]:n.NEVER,[wf]:n.ALWAYS,[Mf]:n.LESS,[xu]:n.LEQUAL,[yf]:n.EQUAL,[Ef]:n.GEQUAL,[bf]:n.GREATER,[Sf]:n.NOTEQUAL};function O(P,A,q){if(q?(n.texParameteri(P,n.TEXTURE_WRAP_S,V[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,V[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,V[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Z[A.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Z[A.minFilter])):(n.texParameteri(P,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(P,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==En||A.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(P,n.TEXTURE_MAG_FILTER,b(A.magFilter)),n.texParameteri(P,n.TEXTURE_MIN_FILTER,b(A.minFilter)),A.minFilter!==Ge&&A.minFilter!==cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ut=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===Ge||A.minFilter!==ao&&A.minFilter!==_r||A.type===ni&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===Di&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(n.texParameterf(P,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function W(P,A){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",y));const ut=A.source;let gt=f.get(ut);gt===void 0&&(gt={},f.set(ut,gt));const ft=I(A);if(ft!==P.__cacheKey){gt[ft]===void 0&&(gt[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),gt[ft].usedTimes++;const Lt=gt[P.__cacheKey];Lt!==void 0&&(gt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(A)),P.__cacheKey=ft,P.__webglTexture=gt[ft].texture}return q}function Q(P,A,q){let ut=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ut=n.TEXTURE_3D);const gt=W(P,A),ft=A.source;e.bindTexture(ut,P.__webglTexture,n.TEXTURE0+q);const Lt=i.get(ft);if(ft.version!==Lt.__version||gt===!0){e.activeTexture(n.TEXTURE0+q);const Et=fe.getPrimaries(fe.workingColorSpace),Pt=A.colorSpace===mn?null:fe.getPrimaries(A.colorSpace),Nt=A.colorSpace===mn||Et===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Gt=g(A)&&m(A.image)===!1;let pt=x(A.image,Gt,!1,r.maxTextureSize);pt=bt(A,pt);const oe=m(pt)||a,qt=s.convert(A.format,A.colorSpace);let Xt=s.convert(A.type),Ft=M(A.internalFormat,qt,Xt,A.colorSpace,A.isVideoTexture);O(ut,A,oe);let Rt;const z=A.mipmaps,Mt=a&&A.isVideoTexture!==!0&&Ft!==mu,zt=Lt.__version===void 0||gt===!0,Dt=S(A,pt,oe);if(A.isDepthTexture)Ft=n.DEPTH_COMPONENT,a?A.type===ni?Ft=n.DEPTH_COMPONENT32F:A.type===Vn?Ft=n.DEPTH_COMPONENT24:A.type===Ri?Ft=n.DEPTH24_STENCIL8:Ft=n.DEPTH_COMPONENT16:A.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ci&&Ft===n.DEPTH_COMPONENT&&A.type!==Ea&&A.type!==Vn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Vn,Xt=s.convert(A.type)),A.format===vr&&Ft===n.DEPTH_COMPONENT&&(Ft=n.DEPTH_STENCIL,A.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Ri,Xt=s.convert(A.type))),zt&&(Mt?e.texStorage2D(n.TEXTURE_2D,1,Ft,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Ft,pt.width,pt.height,0,qt,Xt,null));else if(A.isDataTexture)if(z.length>0&&oe){Mt&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ft,z[0].width,z[0].height);for(let xt=0,k=z.length;xt<k;xt++)Rt=z[xt],Mt?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,qt,Xt,Rt.data):e.texImage2D(n.TEXTURE_2D,xt,Ft,Rt.width,Rt.height,0,qt,Xt,Rt.data);A.generateMipmaps=!1}else Mt?(zt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ft,pt.width,pt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt.width,pt.height,qt,Xt,pt.data)):e.texImage2D(n.TEXTURE_2D,0,Ft,pt.width,pt.height,0,qt,Xt,pt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Mt&&zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ft,z[0].width,z[0].height,pt.depth);for(let xt=0,k=z.length;xt<k;xt++)Rt=z[xt],A.format!==pn?qt!==null?Mt?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Rt.width,Rt.height,pt.depth,qt,Rt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Ft,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Rt.width,Rt.height,pt.depth,qt,Xt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Ft,Rt.width,Rt.height,pt.depth,0,qt,Xt,Rt.data)}else{Mt&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ft,z[0].width,z[0].height);for(let xt=0,k=z.length;xt<k;xt++)Rt=z[xt],A.format!==pn?qt!==null?Mt?e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,qt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Ft,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,qt,Xt,Rt.data):e.texImage2D(n.TEXTURE_2D,xt,Ft,Rt.width,Rt.height,0,qt,Xt,Rt.data)}else if(A.isDataArrayTexture)Mt?(zt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,Ft,pt.width,pt.height,pt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,qt,Xt,pt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,pt.width,pt.height,pt.depth,0,qt,Xt,pt.data);else if(A.isData3DTexture)Mt?(zt&&e.texStorage3D(n.TEXTURE_3D,Dt,Ft,pt.width,pt.height,pt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,qt,Xt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,pt.width,pt.height,pt.depth,0,qt,Xt,pt.data);else if(A.isFramebufferTexture){if(zt)if(Mt)e.texStorage2D(n.TEXTURE_2D,Dt,Ft,pt.width,pt.height);else{let xt=pt.width,k=pt.height;for(let yt=0;yt<Dt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Ft,xt,k,0,qt,Xt,null),xt>>=1,k>>=1}}else if(z.length>0&&oe){Mt&&zt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ft,z[0].width,z[0].height);for(let xt=0,k=z.length;xt<k;xt++)Rt=z[xt],Mt?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,qt,Xt,Rt):e.texImage2D(n.TEXTURE_2D,xt,Ft,qt,Xt,Rt);A.generateMipmaps=!1}else Mt?(zt&&e.texStorage2D(n.TEXTURE_2D,Dt,Ft,pt.width,pt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,qt,Xt,pt)):e.texImage2D(n.TEXTURE_2D,0,Ft,qt,Xt,pt);_(A,oe)&&v(ut),Lt.__version=ft.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function lt(P,A,q){if(A.image.length!==6)return;const ut=W(P,A),gt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const ft=i.get(gt);if(gt.version!==ft.__version||ut===!0){e.activeTexture(n.TEXTURE0+q);const Lt=fe.getPrimaries(fe.workingColorSpace),Et=A.colorSpace===mn?null:fe.getPrimaries(A.colorSpace),Pt=A.colorSpace===mn||Lt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,Gt=A.image[0]&&A.image[0].isDataTexture,pt=[];for(let xt=0;xt<6;xt++)!Nt&&!Gt?pt[xt]=x(A.image[xt],!1,!0,r.maxCubemapSize):pt[xt]=Gt?A.image[xt].image:A.image[xt],pt[xt]=bt(A,pt[xt]);const oe=pt[0],qt=m(oe)||a,Xt=s.convert(A.format,A.colorSpace),Ft=s.convert(A.type),Rt=M(A.internalFormat,Xt,Ft,A.colorSpace),z=a&&A.isVideoTexture!==!0,Mt=ft.__version===void 0||ut===!0;let zt=S(A,oe,qt);O(n.TEXTURE_CUBE_MAP,A,qt);let Dt;if(Nt){z&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,Rt,oe.width,oe.height);for(let xt=0;xt<6;xt++){Dt=pt[xt].mipmaps;for(let k=0;k<Dt.length;k++){const yt=Dt[k];A.format!==pn?Xt!==null?z?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k,0,0,yt.width,yt.height,Xt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k,Rt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k,0,0,yt.width,yt.height,Xt,Ft,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k,Rt,yt.width,yt.height,0,Xt,Ft,yt.data)}}}else{Dt=A.mipmaps,z&&Mt&&(Dt.length>0&&zt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,Rt,pt[0].width,pt[0].height));for(let xt=0;xt<6;xt++)if(Gt){z?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,pt[xt].width,pt[xt].height,Xt,Ft,pt[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Rt,pt[xt].width,pt[xt].height,0,Xt,Ft,pt[xt].data);for(let k=0;k<Dt.length;k++){const wt=Dt[k].image[xt].image;z?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k+1,0,0,wt.width,wt.height,Xt,Ft,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k+1,Rt,wt.width,wt.height,0,Xt,Ft,wt.data)}}else{z?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Xt,Ft,pt[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Rt,Xt,Ft,pt[xt]);for(let k=0;k<Dt.length;k++){const yt=Dt[k];z?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k+1,0,0,Xt,Ft,yt.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,k+1,Rt,Xt,Ft,yt.image[xt])}}}_(A,qt)&&v(n.TEXTURE_CUBE_MAP),ft.__version=gt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function mt(P,A,q,ut,gt,ft){const Lt=s.convert(q.format,q.colorSpace),Et=s.convert(q.type),Pt=M(q.internalFormat,Lt,Et,q.colorSpace);if(!i.get(A).__hasExternalTextures){const Gt=Math.max(1,A.width>>ft),pt=Math.max(1,A.height>>ft);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,ft,Pt,Gt,pt,A.depth,0,Lt,Et,null):e.texImage2D(gt,ft,Pt,Gt,pt,0,Lt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),it(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,gt,i.get(q).__webglTexture,0,at(A)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,gt,i.get(q).__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(P,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let ut=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(q||it(A)){const gt=A.depthTexture;gt&&gt.isDepthTexture&&(gt.type===ni?ut=n.DEPTH_COMPONENT32F:gt.type===Vn&&(ut=n.DEPTH_COMPONENT24));const ft=at(A);it(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,ut,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,ut,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,ut,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){const ut=at(A);q&&it(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,n.DEPTH24_STENCIL8,A.width,A.height):it(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,P)}else{const ut=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let gt=0;gt<ut.length;gt++){const ft=ut[gt],Lt=s.convert(ft.format,ft.colorSpace),Et=s.convert(ft.type),Pt=M(ft.internalFormat,Lt,Et,ft.colorSpace),Nt=at(A);q&&it(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Pt,A.width,A.height):it(A)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,Pt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);const ut=i.get(A.depthTexture).__webglTexture,gt=at(A);if(A.depthTexture.format===Ci)it(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(A.depthTexture.format===vr)it(A)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function rt(P){const A=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");It(A.__webglFramebuffer,P)}else if(q){A.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ut]),A.__webglDepthbuffer[ut]=n.createRenderbuffer(),At(A.__webglDepthbuffer[ut],P,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),At(A.__webglDepthbuffer,P,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(P,A,q){const ut=i.get(P);A!==void 0&&mt(ut.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&rt(P)}function U(P){const A=P.texture,q=i.get(P),ut=i.get(A);P.addEventListener("dispose",T),P.isWebGLMultipleRenderTargets!==!0&&(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=A.version,o.memory.textures++);const gt=P.isWebGLCubeRenderTarget===!0,ft=P.isWebGLMultipleRenderTargets===!0,Lt=m(P)||a;if(gt){q.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(a&&A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[Et]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)q.__webglFramebuffer[Et][Pt]=n.createFramebuffer()}else q.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Et=0;Et<A.mipmaps.length;Et++)q.__webglFramebuffer[Et]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ft)if(r.drawBuffers){const Et=P.texture;for(let Pt=0,Nt=Et.length;Pt<Nt;Pt++){const Gt=i.get(Et[Pt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&it(P)===!1){const Et=ft?A:[A];q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Pt=0;Pt<Et.length;Pt++){const Nt=Et[Pt];q.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Pt]);const Gt=s.convert(Nt.format,Nt.colorSpace),pt=s.convert(Nt.type),oe=M(Nt.internalFormat,Gt,pt,Nt.colorSpace,P.isXRRenderTarget===!0),qt=at(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,oe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,q.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),At(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),O(n.TEXTURE_CUBE_MAP,A,Lt);for(let Et=0;Et<6;Et++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)mt(q.__webglFramebuffer[Et][Pt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pt);else mt(q.__webglFramebuffer[Et],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);_(A,Lt)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){const Et=P.texture;for(let Pt=0,Nt=Et.length;Pt<Nt;Pt++){const Gt=Et[Pt],pt=i.get(Gt);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture),O(n.TEXTURE_2D,Gt,Lt),mt(q.__webglFramebuffer,P,Gt,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,0),_(Gt,Lt)&&v(n.TEXTURE_2D)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?Et=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Et,ut.__webglTexture),O(Et,A,Lt),a&&A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)mt(q.__webglFramebuffer[Pt],P,A,n.COLOR_ATTACHMENT0,Et,Pt);else mt(q.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,Et,0);_(A,Lt)&&v(Et),e.unbindTexture()}P.depthBuffer&&rt(P)}function nt(P){const A=m(P)||a,q=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ut=0,gt=q.length;ut<gt;ut++){const ft=q[ut];if(_(ft,A)){const Lt=P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Et=i.get(ft).__webglTexture;e.bindTexture(Lt,Et),v(Lt),e.unbindTexture()}}}function tt(P){if(a&&P.samples>0&&it(P)===!1){const A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],q=P.width,ut=P.height;let gt=n.COLOR_BUFFER_BIT;const ft=[],Lt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(P),Pt=P.isWebGLMultipleRenderTargets===!0;if(Pt)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){ft.push(n.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&ft.push(Lt);const Gt=Et.__ignoreDepthValues!==void 0?Et.__ignoreDepthValues:!1;if(Gt===!1&&(P.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),Pt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Nt]),Gt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Lt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Lt])),Pt){const pt=i.get(A[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,q,ut,0,0,q,ut,gt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Et.__webglColorRenderbuffer[Nt]);const Gt=i.get(A[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}}function at(P){return Math.min(r.maxSamples,P.samples)}function it(P){const A=i.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(P){const A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function bt(P,A){const q=P.colorSpace,ut=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===ea||q!==Xn&&q!==mn&&(fe.getTransfer(q)===me?a===!1?t.has("EXT_sRGB")===!0&&ut===pn?(P.format=ea,P.minFilter=cn,P.generateMipmaps=!1):A=vu.sRGBToLinear(A):(ut!==pn||gt!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}this.allocateTextureUnit=R,this.resetTextureUnits=B,this.setTexture2D=N,this.setTexture2DArray=X,this.setTexture3D=F,this.setTextureCube=H,this.rebindTextures=_t,this.setupRenderTarget=U,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=it}function Hg(n,t,e){const i=e.isWebGL2;function r(s,o=mn){let a;const c=fe.getTransfer(o);if(s===oi)return n.UNSIGNED_BYTE;if(s===uu)return n.UNSIGNED_SHORT_4_4_4_4;if(s===hu)return n.UNSIGNED_SHORT_5_5_5_1;if(s===cf)return n.BYTE;if(s===lf)return n.SHORT;if(s===Ea)return n.UNSIGNED_SHORT;if(s===lu)return n.INT;if(s===Vn)return n.UNSIGNED_INT;if(s===ni)return n.FLOAT;if(s===Di)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===uf)return n.ALPHA;if(s===pn)return n.RGBA;if(s===hf)return n.LUMINANCE;if(s===ff)return n.LUMINANCE_ALPHA;if(s===Ci)return n.DEPTH_COMPONENT;if(s===vr)return n.DEPTH_STENCIL;if(s===ea)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===df)return n.RED;if(s===fu)return n.RED_INTEGER;if(s===pf)return n.RG;if(s===du)return n.RG_INTEGER;if(s===pu)return n.RGBA_INTEGER;if(s===co||s===lo||s===uo||s===ho)if(c===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===co)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===uo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===co)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===lo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===uo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ho)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ic||s===rc||s===sc||s===oc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===rc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===oc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===ac||s===cc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===ac)return c===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===cc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===lc||s===uc||s===hc||s===fc||s===dc||s===pc||s===mc||s===gc||s===xc||s===_c||s===vc||s===Mc||s===yc||s===bc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===lc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===uc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===fc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===dc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===mc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_c)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===vc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===yc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===bc)return c===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===fo||s===Sc||s===Ec)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===fo)return c===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Sc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ec)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===mf||s===wc||s===Tc||s===Ac)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===fo)return a.COMPRESSED_RED_RGTC1_EXT;if(s===wc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Tc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ac)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ri?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class Gg extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Re extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vg={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Wg extends Li{constructor(t,e){super();const i=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const x=e.getContextAttributes();let m=null,g=null;const _=[],v=[],M=new vt;let S=null;const b=new tn;b.layers.enable(1),b.viewport=new de;const y=new tn;y.layers.enable(2),y.viewport=new de;const T=[b,y],E=new Gg;E.layers.enable(1),E.layers.enable(2);let w=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let W=_[O];return W===void 0&&(W=new zo,_[O]=W),W.getTargetRaySpace()},this.getControllerGrip=function(O){let W=_[O];return W===void 0&&(W=new zo,_[O]=W),W.getGripSpace()},this.getHand=function(O){let W=_[O];return W===void 0&&(W=new zo,_[O]=W),W.getHandSpace()};function L(O){const W=v.indexOf(O.inputSource);if(W===-1)return;const Q=_[W];Q!==void 0&&(Q.update(O.inputSource,O.frame,l||o),Q.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",R);for(let O=0;O<_.length;O++){const W=v[O];W!==null&&(v[O]=null,_[O].disconnect(W))}w=null,C=null,t.setRenderTarget(m),d=null,f=null,h=null,r=null,g=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){s=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(O){if(r=O,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",B),r.addEventListener("inputsourceschange",R),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(M),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const W={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,W),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new qn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let W=null,Q=null,lt=null;x.depth&&(lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=x.stencil?vr:Ci,Q=x.stencil?Ri:Vn);const mt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(mt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),g=new qn(f.textureWidth,f.textureHeight,{format:pn,type:oi,depthTexture:new Da(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});const At=t.properties.get(g);At.__ignoreDepthValues=f.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function R(O){for(let W=0;W<O.removed.length;W++){const Q=O.removed[W],lt=v.indexOf(Q);lt>=0&&(v[lt]=null,_[lt].disconnect(Q))}for(let W=0;W<O.added.length;W++){const Q=O.added[W];let lt=v.indexOf(Q);if(lt===-1){for(let At=0;At<_.length;At++)if(At>=v.length){v.push(Q),lt=At;break}else if(v[At]===null){v[At]=Q,lt=At;break}if(lt===-1)break}const mt=_[lt];mt&&mt.connect(Q)}}const I=new G,N=new G;function X(O,W,Q){I.setFromMatrixPosition(W.matrixWorld),N.setFromMatrixPosition(Q.matrixWorld);const lt=I.distanceTo(N),mt=W.projectionMatrix.elements,At=Q.projectionMatrix.elements,It=mt[14]/(mt[10]-1),rt=mt[14]/(mt[10]+1),_t=(mt[9]+1)/mt[5],U=(mt[9]-1)/mt[5],nt=(mt[8]-1)/mt[0],tt=(At[8]+1)/At[0],at=It*nt,it=It*tt,Ut=lt/(-nt+tt),bt=Ut*-nt;W.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(bt),O.translateZ(Ut),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert();const P=It+Ut,A=rt+Ut,q=at-bt,ut=it+(lt-bt),gt=_t*rt/A*P,ft=U*rt/A*P;O.projectionMatrix.makePerspective(q,ut,gt,ft,P,A),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}function F(O,W){W===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(W.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(r===null)return;E.near=y.near=b.near=O.near,E.far=y.far=b.far=O.far,(w!==E.near||C!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),w=E.near,C=E.far);const W=O.parent,Q=E.cameras;F(E,W);for(let lt=0;lt<Q.length;lt++)F(Q[lt],W);Q.length===2?X(E,b,y):E.projectionMatrix.copy(b.projectionMatrix),H(O,E,W)};function H(O,W,Q){Q===null?O.matrix.copy(W.matrixWorld):(O.matrix.copy(Q.matrixWorld),O.matrix.invert(),O.matrix.multiply(W.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(W.projectionMatrix),O.projectionMatrixInverse.copy(W.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Gr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)};let V=null;function Z(O,W){if(u=W.getViewerPose(l||o),p=W,u!==null){const Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(g,d.framebuffer),t.setRenderTarget(g));let lt=!1;Q.length!==E.cameras.length&&(E.cameras.length=0,lt=!0);for(let mt=0;mt<Q.length;mt++){const At=Q[mt];let It=null;if(d!==null)It=d.getViewport(At);else{const _t=h.getViewSubImage(f,At);It=_t.viewport,mt===0&&(t.setRenderTargetTextures(g,_t.colorTexture,f.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(g))}let rt=T[mt];rt===void 0&&(rt=new tn,rt.layers.enable(mt),rt.viewport=new de,T[mt]=rt),rt.matrix.fromArray(At.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(At.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(It.x,It.y,It.width,It.height),mt===0&&(E.matrix.copy(rt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),lt===!0&&E.cameras.push(rt)}}for(let Q=0;Q<_.length;Q++){const lt=v[Q],mt=_[Q];lt!==null&&mt!==void 0&&mt.update(lt,W,l||o)}V&&V(O,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),p=null}const j=new Au;j.setAnimationLoop(Z),this.setAnimationLoop=function(O){V=O},this.dispose=function(){}}}function kg(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,wu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,v,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*v,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Xg(n,t,e,i){let r={},s={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(_,v){const M=v.program;i.uniformBlockBinding(_,M)}function l(_,v){let M=r[_.id];M===void 0&&(p(_),M=u(_),r[_.id]=M,_.addEventListener("dispose",m));const S=v.program;i.updateUBOMapping(_,S);const b=t.render.frame;s[_.id]!==b&&(f(_),s[_.id]=b)}function u(_){const v=h();_.__bindingPointIndex=v;const M=n.createBuffer(),S=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const v=r[_.id],M=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){const T=Array.isArray(M[b])?M[b]:[M[b]];for(let E=0,w=T.length;E<w;E++){const C=T[E];if(d(C,b,E,S)===!0){const L=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let R=0;for(let I=0;I<B.length;I++){const N=B[I],X=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,L+R,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,R),R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,M,S){const b=_.value,y=v+"_"+M;if(S[y]===void 0)return typeof b=="number"||typeof b=="boolean"?S[y]=b:S[y]=b.clone(),!0;{const T=S[y];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return S[y]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function p(_){const v=_.uniforms;let M=0;const S=16;for(let y=0,T=v.length;y<T;y++){const E=Array.isArray(v[y])?v[y]:[v[y]];for(let w=0,C=E.length;w<C;w++){const L=E[w],B=Array.isArray(L.value)?L.value:[L.value];for(let R=0,I=B.length;R<I;R++){const N=B[R],X=x(N),F=M%S;F!==0&&S-F<X.boundary&&(M+=S-F),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=X.storage}}}const b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function m(_){const v=_.target;v.removeEventListener("dispose",m);const M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(const _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:g}}class Lu{constructor(t={}){const{canvas:e=Gf(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;const d=new Uint32Array(4),p=new Int32Array(4);let x=null,m=null;const g=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this._useLegacyLights=!1,this.toneMapping=si,this.toneMappingExposure=1;const v=this;let M=!1,S=0,b=0,y=null,T=-1,E=null;const w=new de,C=new de;let L=null;const B=new Ht(0);let R=0,I=e.width,N=e.height,X=1,F=null,H=null;const V=new de(0,0,I,N),Z=new de(0,0,I,N);let j=!1;const O=new js;let W=!1,Q=!1,lt=null;const mt=new jt,At=new vt,It=new G,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function _t(){return y===null?X:1}let U=i;function nt(D,K){for(let J=0;J<D.length;J++){const $=D[J],et=e.getContext($,K);if(et!==null)return et}return null}try{const D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ba}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){const K=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&K.shift(),U=nt(K,D),U===null)throw nt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let tt,at,it,Ut,bt,P,A,q,ut,gt,ft,Lt,Et,Pt,Nt,Gt,pt,oe,qt,Xt,Ft,Rt,z,Mt;function zt(){tt=new em(U),at=new Zp(U,tt,t),tt.init(at),Rt=new Hg(U,tt,at),it=new Fg(U,tt,at),Ut=new rm(U),bt=new Eg,P=new Bg(U,tt,it,bt,at,Rt,Ut),A=new $p(v),q=new tm(v),ut=new fd(U,at),z=new Yp(U,tt,ut,at),gt=new nm(U,ut,Ut,z),ft=new cm(U,gt,ut,Ut),qt=new am(U,at,P),Gt=new Kp(bt),Lt=new Sg(v,A,q,tt,at,z,Gt),Et=new kg(v,bt),Pt=new Tg,Nt=new Ig(tt,at),oe=new qp(v,A,q,it,ft,f,c),pt=new Og(v,ft,at),Mt=new Xg(U,Ut,at,it),Xt=new jp(U,tt,Ut,at),Ft=new im(U,tt,Ut,at),Ut.programs=Lt.programs,v.capabilities=at,v.extensions=tt,v.properties=bt,v.renderLists=Pt,v.shadowMap=pt,v.state=it,v.info=Ut}zt();const Dt=new Wg(v,U);this.xr=Dt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const D=tt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=tt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(D){D!==void 0&&(X=D,this.setSize(I,N,!1))},this.getSize=function(D){return D.set(I,N)},this.setSize=function(D,K,J=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,N=K,e.width=Math.floor(D*X),e.height=Math.floor(K*X),J===!0&&(e.style.width=D+"px",e.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(I*X,N*X).floor()},this.setDrawingBufferSize=function(D,K,J){I=D,N=K,X=J,e.width=Math.floor(D*J),e.height=Math.floor(K*J),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(w)},this.getViewport=function(D){return D.copy(V)},this.setViewport=function(D,K,J,$){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,K,J,$),it.viewport(w.copy(V).multiplyScalar(X).floor())},this.getScissor=function(D){return D.copy(Z)},this.setScissor=function(D,K,J,$){D.isVector4?Z.set(D.x,D.y,D.z,D.w):Z.set(D,K,J,$),it.scissor(C.copy(Z).multiplyScalar(X).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(D){it.setScissorTest(j=D)},this.setOpaqueSort=function(D){F=D},this.setTransparentSort=function(D){H=D},this.getClearColor=function(D){return D.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(D=!0,K=!0,J=!0){let $=0;if(D){let et=!1;if(y!==null){const St=y.texture.format;et=St===pu||St===du||St===fu}if(et){const St=y.texture.type,Ot=St===oi||St===Vn||St===Ea||St===Ri||St===uu||St===hu,kt=oe.getClearColor(),Yt=oe.getClearAlpha(),ee=kt.r,Zt=kt.g,Kt=kt.b;Ot?(d[0]=ee,d[1]=Zt,d[2]=Kt,d[3]=Yt,U.clearBufferuiv(U.COLOR,0,d)):(p[0]=ee,p[1]=Zt,p[2]=Kt,p[3]=Yt,U.clearBufferiv(U.COLOR,0,p))}else $|=U.COLOR_BUFFER_BIT}K&&($|=U.DEPTH_BUFFER_BIT),J&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Pt.dispose(),Nt.dispose(),bt.dispose(),A.dispose(),q.dispose(),ft.dispose(),z.dispose(),Mt.dispose(),Lt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",xe),Dt.removeEventListener("sessionend",re),lt&&(lt.dispose(),lt=null),Y.stop()};function xt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const D=Ut.autoReset,K=pt.enabled,J=pt.autoUpdate,$=pt.needsUpdate,et=pt.type;zt(),Ut.autoReset=D,pt.enabled=K,pt.autoUpdate=J,pt.needsUpdate=$,pt.type=et}function yt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function wt(D){const K=D.target;K.removeEventListener("dispose",wt),Vt(K)}function Vt(D){Bt(D),bt.remove(D)}function Bt(D){const K=bt.get(D).programs;K!==void 0&&(K.forEach(function(J){Lt.releaseProgram(J)}),D.isShaderMaterial&&Lt.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,J,$,et,St){K===null&&(K=rt);const Ot=et.isMesh&&et.matrixWorld.determinant()<0,kt=Je(D,K,J,$,et);it.setMaterial($,Ot);let Yt=J.index,ee=1;if($.wireframe===!0){if(Yt=gt.getWireframeAttribute(J),Yt===void 0)return;ee=2}const Zt=J.drawRange,Kt=J.attributes.position;let Ae=Zt.start*ee,rn=(Zt.start+Zt.count)*ee;St!==null&&(Ae=Math.max(Ae,St.start*ee),rn=Math.min(rn,(St.start+St.count)*ee)),Yt!==null?(Ae=Math.max(Ae,0),rn=Math.min(rn,Yt.count)):Kt!=null&&(Ae=Math.max(Ae,0),rn=Math.min(rn,Kt.count));const ze=rn-Ae;if(ze<0||ze===1/0)return;z.setup(et,$,kt,J,Yt);let Un,_e=Xt;if(Yt!==null&&(Un=ut.get(Yt),_e=Ft,_e.setIndex(Un)),et.isMesh)$.wireframe===!0?(it.setLineWidth($.wireframeLinewidth*_t()),_e.setMode(U.LINES)):_e.setMode(U.TRIANGLES);else if(et.isLine){let ne=$.linewidth;ne===void 0&&(ne=1),it.setLineWidth(ne*_t()),et.isLineSegments?_e.setMode(U.LINES):et.isLineLoop?_e.setMode(U.LINE_LOOP):_e.setMode(U.LINE_STRIP)}else et.isPoints?_e.setMode(U.POINTS):et.isSprite&&_e.setMode(U.TRIANGLES);if(et.isBatchedMesh)_e.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else if(et.isInstancedMesh)_e.renderInstances(Ae,ze,et.count);else if(J.isInstancedBufferGeometry){const ne=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,io=Math.min(J.instanceCount,ne);_e.renderInstances(Ae,ze,io)}else _e.render(Ae,ze)};function Qt(D,K,J){D.transparent===!0&&D.side===Me&&D.forceSinglePass===!1?(D.side=qe,D.needsUpdate=!0,le(D,K,J),D.side=li,D.needsUpdate=!0,le(D,K,J),D.side=Me):le(D,K,J)}this.compile=function(D,K,J=null){J===null&&(J=D),m=Nt.get(J),m.init(),_.push(m),J.traverseVisible(function(et){et.isLight&&et.layers.test(K.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),D!==J&&D.traverseVisible(function(et){et.isLight&&et.layers.test(K.layers)&&(m.pushLight(et),et.castShadow&&m.pushShadow(et))}),m.setupLights(v._useLegacyLights);const $=new Set;return D.traverse(function(et){const St=et.material;if(St)if(Array.isArray(St))for(let Ot=0;Ot<St.length;Ot++){const kt=St[Ot];Qt(kt,J,et),$.add(kt)}else Qt(St,J,et),$.add(St)}),_.pop(),m=null,$},this.compileAsync=function(D,K,J=null){const $=this.compile(D,K,J);return new Promise(et=>{function St(){if($.forEach(function(Ot){bt.get(Ot).currentProgram.isReady()&&$.delete(Ot)}),$.size===0){et(D);return}setTimeout(St,10)}tt.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let te=null;function pe(D){te&&te(D)}function xe(){Y.stop()}function re(){Y.start()}const Y=new Au;Y.setAnimationLoop(pe),typeof self<"u"&&Y.setContext(self),this.setAnimationLoop=function(D){te=D,Dt.setAnimationLoop(D),D===null?Y.stop():Y.start()},Dt.addEventListener("sessionstart",xe),Dt.addEventListener("sessionend",re),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(K),K=Dt.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,K,y),m=Nt.get(D,_.length),m.init(),_.push(m),mt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O.setFromProjectionMatrix(mt),Q=this.localClippingEnabled,W=Gt.init(this.clippingPlanes,Q),x=Pt.get(D,g.length),x.init(),g.push(x),ot(D,K,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(F,H),this.info.render.frame++,W===!0&&Gt.beginShadows();const J=m.state.shadowsArray;if(pt.render(J,D,K),W===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(x,D),m.setupLights(v._useLegacyLights),K.isArrayCamera){const $=K.cameras;for(let et=0,St=$.length;et<St;et++){const Ot=$[et];Ct(x,D,Ot,Ot.viewport)}}else Ct(x,D,K);y!==null&&(P.updateMultisampleRenderTarget(y),P.updateRenderTargetMipmap(y)),D.isScene===!0&&D.onAfterRender(v,D,K),z.resetDefaultState(),T=-1,E=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function ot(D,K,J,$){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)J=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||O.intersectsSprite(D)){$&&It.setFromMatrixPosition(D.matrixWorld).applyMatrix4(mt);const Ot=ft.update(D),kt=D.material;kt.visible&&x.push(D,Ot,kt,J,It.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||O.intersectsObject(D))){const Ot=ft.update(D),kt=D.material;if($&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),It.copy(D.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),It.copy(Ot.boundingSphere.center)),It.applyMatrix4(D.matrixWorld).applyMatrix4(mt)),Array.isArray(kt)){const Yt=Ot.groups;for(let ee=0,Zt=Yt.length;ee<Zt;ee++){const Kt=Yt[ee],Ae=kt[Kt.materialIndex];Ae&&Ae.visible&&x.push(D,Ot,Ae,J,It.z,Kt)}}else kt.visible&&x.push(D,Ot,kt,J,It.z,null)}}const St=D.children;for(let Ot=0,kt=St.length;Ot<kt;Ot++)ot(St[Ot],K,J,$)}function Ct(D,K,J,$){const et=D.opaque,St=D.transmissive,Ot=D.transparent;m.setupLightsView(J),W===!0&&Gt.setGlobalState(v.clippingPlanes,J),St.length>0&&dt(et,St,K,J),$&&it.viewport(w.copy($)),et.length>0&&Wt(et,K,J),St.length>0&&Wt(St,K,J),Ot.length>0&&Wt(Ot,K,J),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function dt(D,K,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;const St=at.isWebGL2;lt===null&&(lt=new qn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?Di:oi,minFilter:_r,samples:St?4:0})),v.getDrawingBufferSize(At),St?lt.setSize(At.x,At.y):lt.setSize(Gs(At.x),Gs(At.y));const Ot=v.getRenderTarget();v.setRenderTarget(lt),v.getClearColor(B),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear();const kt=v.toneMapping;v.toneMapping=si,Wt(D,J,$),P.updateMultisampleRenderTarget(lt),P.updateRenderTargetMipmap(lt);let Yt=!1;for(let ee=0,Zt=K.length;ee<Zt;ee++){const Kt=K[ee],Ae=Kt.object,rn=Kt.geometry,ze=Kt.material,Un=Kt.group;if(ze.side===Me&&Ae.layers.test($.layers)){const _e=ze.side;ze.side=qe,ze.needsUpdate=!0,ce(Ae,J,$,rn,ze,Un),ze.side=_e,ze.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(lt),P.updateRenderTargetMipmap(lt)),v.setRenderTarget(Ot),v.setClearColor(B,R),v.toneMapping=kt}function Wt(D,K,J){const $=K.isScene===!0?K.overrideMaterial:null;for(let et=0,St=D.length;et<St;et++){const Ot=D[et],kt=Ot.object,Yt=Ot.geometry,ee=$===null?Ot.material:$,Zt=Ot.group;kt.layers.test(J.layers)&&ce(kt,K,J,Yt,ee,Zt)}}function ce(D,K,J,$,et,St){D.onBeforeRender(v,K,J,$,et,St),D.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),et.onBeforeRender(v,K,J,$,D,St),et.transparent===!0&&et.side===Me&&et.forceSinglePass===!1?(et.side=qe,et.needsUpdate=!0,v.renderBufferDirect(J,K,$,et,D,St),et.side=li,et.needsUpdate=!0,v.renderBufferDirect(J,K,$,et,D,St),et.side=Me):v.renderBufferDirect(J,K,$,et,D,St),D.onAfterRender(v,K,J,$,et,St)}function le(D,K,J){K.isScene!==!0&&(K=rt);const $=bt.get(D),et=m.state.lights,St=m.state.shadowsArray,Ot=et.state.version,kt=Lt.getParameters(D,et.state,St,K,J),Yt=Lt.getProgramCacheKey(kt);let ee=$.programs;$.environment=D.isMeshStandardMaterial?K.environment:null,$.fog=K.fog,$.envMap=(D.isMeshStandardMaterial?q:A).get(D.envMap||$.environment),ee===void 0&&(D.addEventListener("dispose",wt),ee=new Map,$.programs=ee);let Zt=ee.get(Yt);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===Ot)return He(D,kt),Zt}else kt.uniforms=Lt.getUniforms(D),D.onBuild(J,kt,v),D.onBeforeCompile(kt,v),Zt=Lt.acquireProgram(kt,Yt),ee.set(Yt,Zt),$.uniforms=kt.uniforms;const Kt=$.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Kt.clippingPlanes=Gt.uniform),He(D,kt),$.needsLights=hn(D),$.lightsStateVersion=Ot,$.needsLights&&(Kt.ambientLightColor.value=et.state.ambient,Kt.lightProbe.value=et.state.probe,Kt.directionalLights.value=et.state.directional,Kt.directionalLightShadows.value=et.state.directionalShadow,Kt.spotLights.value=et.state.spot,Kt.spotLightShadows.value=et.state.spotShadow,Kt.rectAreaLights.value=et.state.rectArea,Kt.ltc_1.value=et.state.rectAreaLTC1,Kt.ltc_2.value=et.state.rectAreaLTC2,Kt.pointLights.value=et.state.point,Kt.pointLightShadows.value=et.state.pointShadow,Kt.hemisphereLights.value=et.state.hemi,Kt.directionalShadowMap.value=et.state.directionalShadowMap,Kt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Kt.spotShadowMap.value=et.state.spotShadowMap,Kt.spotLightMatrix.value=et.state.spotLightMatrix,Kt.spotLightMap.value=et.state.spotLightMap,Kt.pointShadowMap.value=et.state.pointShadowMap,Kt.pointShadowMatrix.value=et.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function Te(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=Is.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function He(D,K){const J=bt.get(D);J.outputColorSpace=K.outputColorSpace,J.batching=K.batching,J.instancing=K.instancing,J.instancingColor=K.instancingColor,J.skinning=K.skinning,J.morphTargets=K.morphTargets,J.morphNormals=K.morphNormals,J.morphColors=K.morphColors,J.morphTargetsCount=K.morphTargetsCount,J.numClippingPlanes=K.numClippingPlanes,J.numIntersection=K.numClipIntersection,J.vertexAlphas=K.vertexAlphas,J.vertexTangents=K.vertexTangents,J.toneMapping=K.toneMapping}function Je(D,K,J,$,et){K.isScene!==!0&&(K=rt),P.resetTextureUnits();const St=K.fog,Ot=$.isMeshStandardMaterial?K.environment:null,kt=y===null?v.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Xn,Yt=($.isMeshStandardMaterial?q:A).get($.envMap||Ot),ee=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Zt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Kt=!!J.morphAttributes.position,Ae=!!J.morphAttributes.normal,rn=!!J.morphAttributes.color;let ze=si;$.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(ze=v.toneMapping);const Un=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_e=Un!==void 0?Un.length:0,ne=bt.get($),io=m.state.lights;if(W===!0&&(Q===!0||D!==E)){const fn=D===E&&$.id===T;Gt.setState($,D,fn)}let Ee=!1;$.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==io.state.version||ne.outputColorSpace!==kt||et.isBatchedMesh&&ne.batching===!1||!et.isBatchedMesh&&ne.batching===!0||et.isInstancedMesh&&ne.instancing===!1||!et.isInstancedMesh&&ne.instancing===!0||et.isSkinnedMesh&&ne.skinning===!1||!et.isSkinnedMesh&&ne.skinning===!0||et.isInstancedMesh&&ne.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ne.instancingColor===!1&&et.instanceColor!==null||ne.envMap!==Yt||$.fog===!0&&ne.fog!==St||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Gt.numPlanes||ne.numIntersection!==Gt.numIntersection)||ne.vertexAlphas!==ee||ne.vertexTangents!==Zt||ne.morphTargets!==Kt||ne.morphNormals!==Ae||ne.morphColors!==rn||ne.toneMapping!==ze||at.isWebGL2===!0&&ne.morphTargetsCount!==_e)&&(Ee=!0):(Ee=!0,ne.__version=$.version);let gi=ne.currentProgram;Ee===!0&&(gi=le($,K,et));let ja=!1,Tr=!1,ro=!1;const We=gi.getUniforms(),xi=ne.uniforms;if(it.useProgram(gi.program)&&(ja=!0,Tr=!0,ro=!0),$.id!==T&&(T=$.id,Tr=!0),ja||E!==D){We.setValue(U,"projectionMatrix",D.projectionMatrix),We.setValue(U,"viewMatrix",D.matrixWorldInverse);const fn=We.map.cameraPosition;fn!==void 0&&fn.setValue(U,It.setFromMatrixPosition(D.matrixWorld)),at.logarithmicDepthBuffer&&We.setValue(U,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&We.setValue(U,"isOrthographic",D.isOrthographicCamera===!0),E!==D&&(E=D,Tr=!0,ro=!0)}if(et.isSkinnedMesh){We.setOptional(U,et,"bindMatrix"),We.setOptional(U,et,"bindMatrixInverse");const fn=et.skeleton;fn&&(at.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),We.setValue(U,"boneTexture",fn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}et.isBatchedMesh&&(We.setOptional(U,et,"batchingTexture"),We.setValue(U,"batchingTexture",et._matricesTexture,P));const so=J.morphAttributes;if((so.position!==void 0||so.normal!==void 0||so.color!==void 0&&at.isWebGL2===!0)&&qt.update(et,J,gi),(Tr||ne.receiveShadow!==et.receiveShadow)&&(ne.receiveShadow=et.receiveShadow,We.setValue(U,"receiveShadow",et.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xi.envMap.value=Yt,xi.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),Tr&&(We.setValue(U,"toneMappingExposure",v.toneMappingExposure),ne.needsLights&&jn(xi,ro),St&&$.fog===!0&&Et.refreshFogUniforms(xi,St),Et.refreshMaterialUniforms(xi,$,X,N,lt),Is.upload(U,Te(ne),xi,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Is.upload(U,Te(ne),xi,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&We.setValue(U,"center",et.center),We.setValue(U,"modelViewMatrix",et.modelViewMatrix),We.setValue(U,"normalMatrix",et.normalMatrix),We.setValue(U,"modelMatrix",et.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const fn=$.uniformsGroups;for(let oo=0,gh=fn.length;oo<gh;oo++)if(at.isWebGL2){const Za=fn[oo];Mt.update(Za,gi),Mt.bind(Za,gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gi}function jn(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function hn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(D,K,J){bt.get(D.texture).__webglTexture=K,bt.get(D.depthTexture).__webglTexture=J;const $=bt.get(D);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=J===void 0,$.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(D,K){const J=bt.get(D);J.__webglFramebuffer=K,J.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(D,K=0,J=0){y=D,S=K,b=J;let $=!0,et=null,St=!1,Ot=!1;if(D){const Yt=bt.get(D);Yt.__useDefaultFramebuffer!==void 0?(it.bindFramebuffer(U.FRAMEBUFFER,null),$=!1):Yt.__webglFramebuffer===void 0?P.setupRenderTarget(D):Yt.__hasExternalTextures&&P.rebindTextures(D,bt.get(D.texture).__webglTexture,bt.get(D.depthTexture).__webglTexture);const ee=D.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ot=!0);const Zt=bt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Zt[K])?et=Zt[K][J]:et=Zt[K],St=!0):at.isWebGL2&&D.samples>0&&P.useMultisampledRTT(D)===!1?et=bt.get(D).__webglMultisampledFramebuffer:Array.isArray(Zt)?et=Zt[J]:et=Zt,w.copy(D.viewport),C.copy(D.scissor),L=D.scissorTest}else w.copy(V).multiplyScalar(X).floor(),C.copy(Z).multiplyScalar(X).floor(),L=j;if(it.bindFramebuffer(U.FRAMEBUFFER,et)&&at.drawBuffers&&$&&it.drawBuffers(D,et),it.viewport(w),it.scissor(C),it.setScissorTest(L),St){const Yt=bt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,Yt.__webglTexture,J)}else if(Ot){const Yt=bt.get(D.texture),ee=K||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,J||0,ee)}T=-1},this.readRenderTargetPixels=function(D,K,J,$,et,St,Ot){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=bt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ot!==void 0&&(kt=kt[Ot]),kt){it.bindFramebuffer(U.FRAMEBUFFER,kt);try{const Yt=D.texture,ee=Yt.format,Zt=Yt.type;if(ee!==pn&&Rt.convert(ee)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Kt=Zt===Di&&(tt.has("EXT_color_buffer_half_float")||at.isWebGL2&&tt.has("EXT_color_buffer_float"));if(Zt!==oi&&Rt.convert(Zt)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===ni&&(at.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-$&&J>=0&&J<=D.height-et&&U.readPixels(K,J,$,et,Rt.convert(ee),Rt.convert(Zt),St)}finally{const Yt=y!==null?bt.get(y).__webglFramebuffer:null;it.bindFramebuffer(U.FRAMEBUFFER,Yt)}}},this.copyFramebufferToTexture=function(D,K,J=0){const $=Math.pow(2,-J),et=Math.floor(K.image.width*$),St=Math.floor(K.image.height*$);P.setTexture2D(K,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,D.x,D.y,et,St),it.unbindTexture()},this.copyTextureToTexture=function(D,K,J,$=0){const et=K.image.width,St=K.image.height,Ot=Rt.convert(J.format),kt=Rt.convert(J.type);P.setTexture2D(J,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,J.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,J.unpackAlignment),K.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,$,D.x,D.y,et,St,Ot,kt,K.image.data):K.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,$,D.x,D.y,K.mipmaps[0].width,K.mipmaps[0].height,Ot,K.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,$,D.x,D.y,Ot,kt,K.image),$===0&&J.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),it.unbindTexture()},this.copyTextureToTexture3D=function(D,K,J,$,et=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const St=D.max.x-D.min.x+1,Ot=D.max.y-D.min.y+1,kt=D.max.z-D.min.z+1,Yt=Rt.convert($.format),ee=Rt.convert($.type);let Zt;if($.isData3DTexture)P.setTexture3D($,0),Zt=U.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)P.setTexture2DArray($,0),Zt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,$.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,$.unpackAlignment);const Kt=U.getParameter(U.UNPACK_ROW_LENGTH),Ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),rn=U.getParameter(U.UNPACK_SKIP_PIXELS),ze=U.getParameter(U.UNPACK_SKIP_ROWS),Un=U.getParameter(U.UNPACK_SKIP_IMAGES),_e=J.isCompressedTexture?J.mipmaps[et]:J.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,D.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,D.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,D.min.z),J.isDataTexture||J.isData3DTexture?U.texSubImage3D(Zt,et,K.x,K.y,K.z,St,Ot,kt,Yt,ee,_e.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(Zt,et,K.x,K.y,K.z,St,Ot,kt,Yt,_e.data)):U.texSubImage3D(Zt,et,K.x,K.y,K.z,St,Ot,kt,Yt,ee,_e),U.pixelStorei(U.UNPACK_ROW_LENGTH,Kt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,rn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Un),et===0&&$.generateMipmaps&&U.generateMipmap(Zt),it.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?P.setTextureCube(D,0):D.isData3DTexture?P.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?P.setTexture2DArray(D,0):P.setTexture2D(D,0),it.unbindTexture()},this.resetState=function(){S=0,b=0,y=null,it.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ta?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===qs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===we?Pi:gu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Pi?we:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class qg extends Lu{}qg.prototype.isWebGL1Renderer=!0;class Ia{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new Ia(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ua extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class Yg extends Ye{constructor(t=null,e=1,i=1,r,s,o,a,c,l=Ge,u=Ge,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs extends Be{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qi=new jt,gl=new jt,_s=[],xl=new Dn,jg=new jt,Dr=new ae,Ir=new br;class jr extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qi),xl.copy(t.boundingBox).applyMatrix4(Qi),this.boundingBox.union(xl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qi),Ir.copy(t.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,r=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),t.ray.intersectsSphere(Ir)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qi),gl.multiplyMatrices(i,Qi),Dr.matrixWorld=gl,Dr.raycast(t,_s);for(let o=0,a=_s.length;o<a;o++){const c=_s[o];c.instanceId=s,c.object=this,e.push(c)}_s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Nu extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _l=new jt,sa=new Ys,vs=new br,Ms=new G;class Zg extends Ie{constructor(t=new ge,e=new Nu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vs.copy(i.boundingSphere),vs.applyMatrix4(r),vs.radius+=s,t.ray.intersectsSphere(vs)===!1)return;_l.copy(r).invert(),sa.copy(t.ray).applyMatrix4(_l);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){const m=l.getX(p);Ms.fromBufferAttribute(h,m),vl(Ms,m,c,r,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ms.fromBufferAttribute(h,p),vl(Ms,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vl(n,t,e,i,r,s,o){const a=sa.distanceSqToPoint(n);if(a<e){const c=new G;sa.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}class pi extends Ye{constructor(t,e,i,r,s,o,a,c,l){super(t,e,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let r=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new vt:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new G,r=[],s=[],o=[],a=new G,c=new jt;for(let d=0;d<=t;d++){const p=d/t;r[d]=this.getTangentAt(p,new G)}s[0]=new G,o[0]=new G;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Fe(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Fe(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class La extends In{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){const i=e||new vt,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kg extends La{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Na(){let n=0,t=0,e=0,i=0;function r(s,o,a,c){n=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return n+t*s+e*o+i*a}}}const ys=new G,Oo=new Na,Fo=new Na,Bo=new Na;class $g extends In{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new G){const i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ys.subVectors(r[0],r[1]).add(r[0]),l=ys);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ys.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ys),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Oo.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,m),Fo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,m),Bo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Fo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Bo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Oo.calc(c),Fo.calc(c),Bo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new G().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ml(n,t,e,i,r){const s=(i-t)*.5,o=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*n+e}function Jg(n,t){const e=1-n;return e*e*t}function Qg(n,t){return 2*(1-n)*n*t}function tx(n,t){return n*n*t}function Fr(n,t,e,i){return Jg(n,t)+Qg(n,e)+tx(n,i)}function ex(n,t){const e=1-n;return e*e*e*t}function nx(n,t){const e=1-n;return 3*e*e*n*t}function ix(n,t){return 3*(1-n)*n*n*t}function rx(n,t){return n*n*n*t}function Br(n,t,e,i,r){return ex(n,t)+nx(n,e)+ix(n,i)+rx(n,r)}class zu extends In{constructor(t=new vt,e=new vt,i=new vt,r=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new vt){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,r.x,s.x,o.x,a.x),Br(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sx extends In{constructor(t=new G,e=new G,i=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new G){const i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,r.x,s.x,o.x,a.x),Br(t,r.y,s.y,o.y,a.y),Br(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ou extends In{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ox extends In{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends In{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Fr(t,r.x,s.x,o.x),Fr(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ax extends In{constructor(t=new G,e=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new G){const i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Fr(t,r.x,s.x,o.x),Fr(t,r.y,s.y,o.y),Fr(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(Ml(a,c.x,l.x,u.x,h.x),Ml(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const r=t.points[e];this.points.push(new vt().fromArray(r))}return this}}var oa=Object.freeze({__proto__:null,ArcCurve:Kg,CatmullRomCurve3:$g,CubicBezierCurve:zu,CubicBezierCurve3:sx,EllipseCurve:La,LineCurve:Ou,LineCurve3:ox,QuadraticBezierCurve:Fu,QuadraticBezierCurve3:ax,SplineCurve:Bu});class cx extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oa[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const r=t.curves[e];this.curves.push(new oa[r.type]().fromJSON(r))}return this}}class yl extends cx{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ou(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){const s=new Fu(this.currentPoint.clone(),new vt(t,e),new vt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){const a=new zu(this.currentPoint.clone(),new vt(t,e),new vt(i,r),new vt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Bu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,r,s,o,a,c),this}absellipse(t,e,i,r,s,o,a,c){const l=new La(t,e,i,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wn extends ge{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let p=0;const x=[],m=i/2;let g=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function _(){const M=new G,S=new G;let b=0;const y=(e-t)/i;for(let T=0;T<=s;T++){const E=[],w=T/s,C=w*(e-t)+t;for(let L=0;L<=r;L++){const B=L/r,R=B*c+a,I=Math.sin(R),N=Math.cos(R);S.x=C*I,S.y=-w*i+m,S.z=C*N,h.push(S.x,S.y,S.z),M.set(I,y,N).normalize(),f.push(M.x,M.y,M.z),d.push(B,1-w),E.push(p++)}x.push(E)}for(let T=0;T<r;T++)for(let E=0;E<s;E++){const w=x[E][T],C=x[E+1][T],L=x[E+1][T+1],B=x[E][T+1];u.push(w,C,B),u.push(C,L,B),b+=6}l.addGroup(g,b,0),g+=b}function v(M){const S=p,b=new vt,y=new G;let T=0;const E=M===!0?t:e,w=M===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;const C=p;for(let L=0;L<=r;L++){const R=L/r*c+a,I=Math.cos(R),N=Math.sin(R);y.x=E*N,y.y=m*w,y.z=E*I,h.push(y.x,y.y,y.z),f.push(0,w,0),b.x=I*.5+.5,b.y=N*.5*w+.5,d.push(b.x,b.y),p++}for(let L=0;L<r;L++){const B=S+L,R=C+L;M===!0?u.push(R,R+1,B):u.push(R+1,R,B),T+=3}l.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends wn{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class za extends ge{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};const s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(s.slice(),3)),this.setAttribute("uv",new Jt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new G,M=new G,S=new G;for(let b=0;b<e.length;b+=3)d(e[b+0],v),d(e[b+1],M),d(e[b+2],S),c(v,M,S,_)}function c(_,v,M,S){const b=S+1,y=[];for(let T=0;T<=b;T++){y[T]=[];const E=_.clone().lerp(M,T/b),w=v.clone().lerp(M,T/b),C=b-T;for(let L=0;L<=C;L++)L===0&&T===b?y[T][L]=E:y[T][L]=E.clone().lerp(w,L/C)}for(let T=0;T<b;T++)for(let E=0;E<2*(b-T)-1;E++){const w=Math.floor(E/2);E%2===0?(f(y[T][w+1]),f(y[T+1][w]),f(y[T][w])):(f(y[T][w+1]),f(y[T+1][w+1]),f(y[T+1][w]))}}function l(_){const v=new G;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(_),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function u(){const _=new G;for(let v=0;v<s.length;v+=3){_.x=s[v+0],_.y=s[v+1],_.z=s[v+2];const M=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(M,1-S)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){const v=o[_+0],M=o[_+2],S=o[_+4],b=Math.max(v,M,S),y=Math.min(v,M,S);b>.9&&y<.1&&(v<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,v){const M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){const _=new G,v=new G,M=new G,S=new G,b=new vt,y=new vt,T=new vt;for(let E=0,w=0;E<s.length;E+=9,w+=6){_.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),b.set(o[w+0],o[w+1]),y.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),S.copy(_).add(v).add(M).divideScalar(3);const C=m(S);x(b,w+0,_,C),x(y,w+2,v,C),x(T,w+4,M,C)}}function x(_,v,M,S){S<0&&_.x===1&&(o[v]=_.x-1),M.x===0&&M.z===0&&(o[v]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.vertices,t.indices,t.radius,t.details)}}class Hu extends yl{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const r=t.holes[e];this.holes.push(new yl().fromJSON(r))}return this}}const lx={triangulate:function(n,t,e=2){const i=t&&t.length,r=i?t[0]*e:n.length;let s=Gu(n,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l,u,h,f,d;if(i&&(s=px(n,t,s,e)),n.length>80*e){a=l=n[0],c=u=n[1];for(let p=e;p<r;p+=e)h=n[p],f=n[p+1],h<a&&(a=h),f<c&&(c=f),h>l&&(l=h),f>u&&(u=f);d=Math.max(l-a,u-c),d=d!==0?32767/d:0}return kr(s,o,e,a,c,d,0),o}};function Gu(n,t,e,i,r){let s,o;if(r===wx(n,t,e,i)>0)for(s=t;s<e;s+=i)o=bl(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=bl(s,n[s],n[s+1],o);return o&&$s(o,o.next)&&(qr(o),o=o.next),o}function Ui(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($s(e,e.next)||ye(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function kr(n,t,e,i,r,s,o){if(!n)return;!o&&s&&vx(n,i,r,s);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?hx(n,i,r,s):ux(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),qr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=fx(Ui(n),t,e),kr(n,t,e,i,r,s,2)):o===2&&dx(n,t,e,i,r,s):kr(Ui(n),t,e,i,r,s,1);break}}}function ux(n){const t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;const r=t.x,s=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=r<s?r<o?r:o:s<o?s:o,h=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l;let p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&lr(r,a,s,c,o,l,p.x,p.y)&&ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hx(n,t,e,i){const r=n.prev,s=n,o=n.next;if(ye(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=u<h?u<f?u:f:h<f?h:f,x=a>c?a>l?a:l:c>l?c:l,m=u>h?u>f?u:f:h>f?h:f,g=aa(d,p,t,e,i),_=aa(x,m,t,e,i);let v=n.prevZ,M=n.nextZ;for(;v&&v.z>=g&&M&&M.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&lr(a,u,c,h,l,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&lr(a,u,c,h,l,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==r&&v!==o&&lr(a,u,c,h,l,f,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==r&&M!==o&&lr(a,u,c,h,l,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fx(n,t,e){let i=n;do{const r=i.prev,s=i.next.next;!$s(r,s)&&Vu(r,i,i.next,s)&&Xr(r,s)&&Xr(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),qr(i),qr(i.next),i=n=s),i=i.next}while(i!==n);return Ui(i)}function dx(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bx(o,a)){let c=Wu(o,a);o=Ui(o,o.next),c=Ui(c,c.next),kr(o,t,e,i,r,s,0),kr(c,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function px(n,t,e,i){const r=[];let s,o,a,c,l;for(s=0,o=t.length;s<o;s++)a=t[s]*i,c=s<o-1?t[s+1]*i:n.length,l=Gu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),r.push(yx(l));for(r.sort(mx),s=0;s<r.length;s++)e=gx(r[s],e);return e}function mx(n,t){return n.x-t.x}function gx(n,t){const e=xx(n,t);if(!e)return t;const i=Wu(e,n);return Ui(i,i.next),Ui(e,e.next)}function xx(n,t){let e=t,i=-1/0,r;const s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let u=1/0,h;e=r;do s>=e.x&&e.x>=c&&s!==e.x&&lr(o<l?s:i,o,c,l,o<l?i:s,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(s-e.x),Xr(e,n)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&_x(r,e)))&&(r=e,u=h)),e=e.next;while(e!==a);return r}function _x(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function vx(n,t,e,i){let r=n;do r.z===0&&(r.z=aa(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Mx(r)}function Mx(n){let t,e,i,r,s,o,a,c,l=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,l*=2}while(o>1);return n}function aa(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function lr(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function bx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Sx(n,t)&&(Xr(n,t)&&Xr(t,n)&&Ex(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||$s(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $s(n,t){return n.x===t.x&&n.y===t.y}function Vu(n,t,e,i){const r=Ss(ye(n,t,e)),s=Ss(ye(n,t,i)),o=Ss(ye(e,i,n)),a=Ss(ye(e,i,t));return!!(r!==s&&o!==a||r===0&&bs(n,e,t)||s===0&&bs(n,i,t)||o===0&&bs(e,n,i)||a===0&&bs(e,t,i))}function bs(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ss(n){return n>0?1:n<0?-1:0}function Sx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Vu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xr(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function Ex(n,t){let e=n,i=!1;const r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wu(n,t){const e=new ca(n.i,n.x,n.y),i=new ca(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function bl(n,t,e,i){const r=new ca(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ca(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function wx(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class pr{static area(t){const e=t.length;let i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return pr.area(t)<0}static triangulateShape(t,e){const i=[],r=[],s=[];Sl(t),El(i,t);let o=t.length;e.forEach(Sl);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,El(i,e[c]);const a=lx.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Sl(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function El(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Oa extends ge{constructor(t=new Hu([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Jt(r,3)),this.setAttribute("uv",new Jt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Tx;let v,M=!1,S,b,y,T;g&&(v=g.getSpacedPoints(u),M=!0,f=!1,S=g.computeFrenetFrames(u,!1),b=new G,y=new G,T=new G),f||(m=0,d=0,p=0,x=0);const E=a.extractPoints(l);let w=E.shape;const C=E.holes;if(!pr.isClockWise(w)){w=w.reverse();for(let U=0,nt=C.length;U<nt;U++){const tt=C[U];pr.isClockWise(tt)&&(C[U]=tt.reverse())}}const B=pr.triangulateShape(w,C),R=w;for(let U=0,nt=C.length;U<nt;U++){const tt=C[U];w=w.concat(tt)}function I(U,nt,tt){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(nt,tt)}const N=w.length,X=B.length;function F(U,nt,tt){let at,it,Ut;const bt=U.x-nt.x,P=U.y-nt.y,A=tt.x-U.x,q=tt.y-U.y,ut=bt*bt+P*P,gt=bt*q-P*A;if(Math.abs(gt)>Number.EPSILON){const ft=Math.sqrt(ut),Lt=Math.sqrt(A*A+q*q),Et=nt.x-P/ft,Pt=nt.y+bt/ft,Nt=tt.x-q/Lt,Gt=tt.y+A/Lt,pt=((Nt-Et)*q-(Gt-Pt)*A)/(bt*q-P*A);at=Et+bt*pt-U.x,it=Pt+P*pt-U.y;const oe=at*at+it*it;if(oe<=2)return new vt(at,it);Ut=Math.sqrt(oe/2)}else{let ft=!1;bt>Number.EPSILON?A>Number.EPSILON&&(ft=!0):bt<-Number.EPSILON?A<-Number.EPSILON&&(ft=!0):Math.sign(P)===Math.sign(q)&&(ft=!0),ft?(at=-P,it=bt,Ut=Math.sqrt(ut)):(at=bt,it=P,Ut=Math.sqrt(ut/2))}return new vt(at/Ut,it/Ut)}const H=[];for(let U=0,nt=R.length,tt=nt-1,at=U+1;U<nt;U++,tt++,at++)tt===nt&&(tt=0),at===nt&&(at=0),H[U]=F(R[U],R[tt],R[at]);const V=[];let Z,j=H.concat();for(let U=0,nt=C.length;U<nt;U++){const tt=C[U];Z=[];for(let at=0,it=tt.length,Ut=it-1,bt=at+1;at<it;at++,Ut++,bt++)Ut===it&&(Ut=0),bt===it&&(bt=0),Z[at]=F(tt[at],tt[Ut],tt[bt]);V.push(Z),j=j.concat(Z)}for(let U=0;U<m;U++){const nt=U/m,tt=d*Math.cos(nt*Math.PI/2),at=p*Math.sin(nt*Math.PI/2)+x;for(let it=0,Ut=R.length;it<Ut;it++){const bt=I(R[it],H[it],at);mt(bt.x,bt.y,-tt)}for(let it=0,Ut=C.length;it<Ut;it++){const bt=C[it];Z=V[it];for(let P=0,A=bt.length;P<A;P++){const q=I(bt[P],Z[P],at);mt(q.x,q.y,-tt)}}}const O=p+x;for(let U=0;U<N;U++){const nt=f?I(w[U],j[U],O):w[U];M?(y.copy(S.normals[0]).multiplyScalar(nt.x),b.copy(S.binormals[0]).multiplyScalar(nt.y),T.copy(v[0]).add(y).add(b),mt(T.x,T.y,T.z)):mt(nt.x,nt.y,0)}for(let U=1;U<=u;U++)for(let nt=0;nt<N;nt++){const tt=f?I(w[nt],j[nt],O):w[nt];M?(y.copy(S.normals[U]).multiplyScalar(tt.x),b.copy(S.binormals[U]).multiplyScalar(tt.y),T.copy(v[U]).add(y).add(b),mt(T.x,T.y,T.z)):mt(tt.x,tt.y,h/u*U)}for(let U=m-1;U>=0;U--){const nt=U/m,tt=d*Math.cos(nt*Math.PI/2),at=p*Math.sin(nt*Math.PI/2)+x;for(let it=0,Ut=R.length;it<Ut;it++){const bt=I(R[it],H[it],at);mt(bt.x,bt.y,h+tt)}for(let it=0,Ut=C.length;it<Ut;it++){const bt=C[it];Z=V[it];for(let P=0,A=bt.length;P<A;P++){const q=I(bt[P],Z[P],at);M?mt(q.x,q.y+v[u-1].y,v[u-1].x+tt):mt(q.x,q.y,h+tt)}}}W(),Q();function W(){const U=r.length/3;if(f){let nt=0,tt=N*nt;for(let at=0;at<X;at++){const it=B[at];At(it[2]+tt,it[1]+tt,it[0]+tt)}nt=u+m*2,tt=N*nt;for(let at=0;at<X;at++){const it=B[at];At(it[0]+tt,it[1]+tt,it[2]+tt)}}else{for(let nt=0;nt<X;nt++){const tt=B[nt];At(tt[2],tt[1],tt[0])}for(let nt=0;nt<X;nt++){const tt=B[nt];At(tt[0]+N*u,tt[1]+N*u,tt[2]+N*u)}}i.addGroup(U,r.length/3-U,0)}function Q(){const U=r.length/3;let nt=0;lt(R,nt),nt+=R.length;for(let tt=0,at=C.length;tt<at;tt++){const it=C[tt];lt(it,nt),nt+=it.length}i.addGroup(U,r.length/3-U,1)}function lt(U,nt){let tt=U.length;for(;--tt>=0;){const at=tt;let it=tt-1;it<0&&(it=U.length-1);for(let Ut=0,bt=u+m*2;Ut<bt;Ut++){const P=N*Ut,A=N*(Ut+1),q=nt+at+P,ut=nt+it+P,gt=nt+it+A,ft=nt+at+A;It(q,ut,gt,ft)}}}function mt(U,nt,tt){c.push(U),c.push(nt),c.push(tt)}function At(U,nt,tt){rt(U),rt(nt),rt(tt);const at=r.length/3,it=_.generateTopUV(i,r,at-3,at-2,at-1);_t(it[0]),_t(it[1]),_t(it[2])}function It(U,nt,tt,at){rt(U),rt(nt),rt(at),rt(nt),rt(tt),rt(at);const it=r.length/3,Ut=_.generateSideWallUV(i,r,it-6,it-3,it-2,it-1);_t(Ut[0]),_t(Ut[1]),_t(Ut[3]),_t(Ut[1]),_t(Ut[2]),_t(Ut[3])}function rt(U){r.push(c[U*3+0]),r.push(c[U*3+1]),r.push(c[U*3+2])}function _t(U){s.push(U.x),s.push(U.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ax(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];i.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new oa[r.type]().fromJSON(r)),new Oa(i,t.options)}}const Tx={generateTopUV:function(n,t,e,i,r){const s=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],u=t[r*3+1];return[new vt(s,o),new vt(a,c),new vt(l,u)]},generateSideWallUV:function(n,t,e,i,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[r*3],d=t[r*3+1],p=t[r*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new vt(o,1-c),new vt(l,1-h),new vt(f,1-p),new vt(x,1-g)]:[new vt(a,1-c),new vt(u,1-h),new vt(d,1-p),new vt(m,1-g)]}};function Ax(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Fa extends za{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fa(t.radius,t.detail)}}class Js extends ge{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/r,d=new G,p=new vt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){const g=s+m/i*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<r;x++){const m=x*(i+1);for(let g=0;g<i;g++){const _=g+m,v=_,M=_+i+1,S=_+i+2,b=_+1;a.push(v,M,b),a.push(M,S,b)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qs extends ge{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new G,f=new G,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){const _=[],v=g/i;let M=0;g===0&&o===0?M=.5/e:g===i&&c===Math.PI&&(M=-.5/e);for(let S=0;S<=e;S++){const b=S/e;h.x=-t*Math.cos(r+b*s)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(r+b*s)*Math.sin(o+v*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(b+M,1-v),_.push(l++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){const v=u[g][_+1],M=u[g][_],S=u[g+1][_],b=u[g+1][_+1];(g!==0||o>0)&&d.push(v,M,b),(g!==i-1||c<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kn extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sn extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const wl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Rx{constructor(t,e,i){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null}}}const Cx=new Rx;class Ba{constructor(t){this.manager=t!==void 0?t:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";class Px extends Ba{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=wl.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=Vr("img");function c(){u(),wl.add(t,this),e&&e(this),s.manager.itemEnd(t)}function l(h){u(),r&&r(h),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Dx extends Ba{constructor(t){super(t)}load(t,e,i,r){const s=new Ye,o=new Px(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}}class ku extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Ix extends ku{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ho=new jt,Tl=new G,Al=new G;class Ux{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tl),Al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Al),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Lx extends Ux{constructor(){super(new Ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nx extends ku{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Lx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zx extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Ox{constructor(t,e,i=0,r=1/0){this.ray=new Ys(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return la(t,this,i,e),i.sort(Rl),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)la(t[r],this,i,e);return i.sort(Rl),i}}function Rl(n,t){return n.distance-t.distance}function la(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){const r=n.children;for(let s=0,o=r.length;s<o;s++)la(r[s],t,e,!0)}}class Cl{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ba);const Pl={type:"change"},Go={type:"start"},Dl={type:"end"},Es=new Ys,Il=new Gn,Fx=Math.cos(70*Hf.DEG2RAD);class Bx extends Li{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hn.ROTATE,MIDDLE:Hn.DOLLY,RIGHT:Hn.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(z){z.addEventListener("keydown",Nt),this._domElementKeyEvents=z},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Nt),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(Pl),i.update(),s=r.NONE},this.update=function(){const z=new G,Mt=new ln().setFromUnitVectors(t.up,new G(0,1,0)),zt=Mt.clone().invert(),Dt=new G,xt=new ln,k=new G,yt=2*Math.PI;return function(Vt=null){const Bt=i.object.position;z.copy(Bt).sub(i.target),z.applyQuaternion(Mt),a.setFromVector3(z),i.autoRotate&&s===r.NONE&&L(w(Vt)),i.enableDamping?(a.theta+=c.theta*i.dampingFactor,a.phi+=c.phi*i.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let Qt=i.minAzimuthAngle,te=i.maxAzimuthAngle;isFinite(Qt)&&isFinite(te)&&(Qt<-Math.PI?Qt+=yt:Qt>Math.PI&&(Qt-=yt),te<-Math.PI?te+=yt:te>Math.PI&&(te-=yt),Qt<=te?a.theta=Math.max(Qt,Math.min(te,a.theta)):a.theta=a.theta>(Qt+te)/2?Math.max(Qt,a.theta):Math.min(te,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&b||i.object.isOrthographicCamera?a.radius=V(a.radius):a.radius=V(a.radius*l),z.setFromSpherical(a),z.applyQuaternion(zt),Bt.copy(i.target).add(z),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let pe=!1;if(i.zoomToCursor&&b){let xe=null;if(i.object.isPerspectiveCamera){const re=z.length();xe=V(re*l);const Y=re-xe;i.object.position.addScaledVector(M,Y),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){const re=new G(S.x,S.y,0);re.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),pe=!0;const Y=new G(S.x,S.y,0);Y.unproject(i.object),i.object.position.sub(Y).add(re),i.object.updateMatrixWorld(),xe=z.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;xe!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(xe).add(i.object.position):(Es.origin.copy(i.object.position),Es.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(Es.direction))<Fx?t.lookAt(i.target):(Il.setFromNormalAndCoplanarPoint(i.object.up,i.target),Es.intersectPlane(Il,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),pe=!0);return l=1,b=!1,pe||Dt.distanceToSquared(i.object.position)>o||8*(1-xt.dot(i.object.quaternion))>o||k.distanceToSquared(i.target)>0?(i.dispatchEvent(Pl),Dt.copy(i.object.position),xt.copy(i.object.quaternion),k.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",oe),i.domElement.removeEventListener("pointerdown",P),i.domElement.removeEventListener("pointercancel",q),i.domElement.removeEventListener("wheel",ft),i.domElement.removeEventListener("pointermove",A),i.domElement.removeEventListener("pointerup",q),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",Nt),i._domElementKeyEvents=null)};const i=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const o=1e-6,a=new Cl,c=new Cl;let l=1;const u=new G,h=new vt,f=new vt,d=new vt,p=new vt,x=new vt,m=new vt,g=new vt,_=new vt,v=new vt,M=new G,S=new vt;let b=!1;const y=[],T={};let E=!1;function w(z){return z!==null?2*Math.PI/60*i.autoRotateSpeed*z:2*Math.PI/60/60*i.autoRotateSpeed}function C(z){const Mt=Math.abs(z*.01);return Math.pow(.95,i.zoomSpeed*Mt)}function L(z){c.theta-=z}function B(z){c.phi-=z}const R=function(){const z=new G;return function(zt,Dt){z.setFromMatrixColumn(Dt,0),z.multiplyScalar(-zt),u.add(z)}}(),I=function(){const z=new G;return function(zt,Dt){i.screenSpacePanning===!0?z.setFromMatrixColumn(Dt,1):(z.setFromMatrixColumn(Dt,0),z.crossVectors(i.object.up,z)),z.multiplyScalar(zt),u.add(z)}}(),N=function(){const z=new G;return function(zt,Dt){const xt=i.domElement;if(i.object.isPerspectiveCamera){const k=i.object.position;z.copy(k).sub(i.target);let yt=z.length();yt*=Math.tan(i.object.fov/2*Math.PI/180),R(2*zt*yt/xt.clientHeight,i.object.matrix),I(2*Dt*yt/xt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(R(zt*(i.object.right-i.object.left)/i.object.zoom/xt.clientWidth,i.object.matrix),I(Dt*(i.object.top-i.object.bottom)/i.object.zoom/xt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function X(z){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=z:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function F(z){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=z:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function H(z,Mt){if(!i.zoomToCursor)return;b=!0;const zt=i.domElement.getBoundingClientRect(),Dt=z-zt.left,xt=Mt-zt.top,k=zt.width,yt=zt.height;S.x=Dt/k*2-1,S.y=-(xt/yt)*2+1,M.set(S.x,S.y,1).unproject(i.object).sub(i.object.position).normalize()}function V(z){return Math.max(i.minDistance,Math.min(i.maxDistance,z))}function Z(z){h.set(z.clientX,z.clientY)}function j(z){H(z.clientX,z.clientX),g.set(z.clientX,z.clientY)}function O(z){p.set(z.clientX,z.clientY)}function W(z){f.set(z.clientX,z.clientY),d.subVectors(f,h).multiplyScalar(i.rotateSpeed);const Mt=i.domElement;L(2*Math.PI*d.x/Mt.clientHeight),B(2*Math.PI*d.y/Mt.clientHeight),h.copy(f),i.update()}function Q(z){_.set(z.clientX,z.clientY),v.subVectors(_,g),v.y>0?X(C(v.y)):v.y<0&&F(C(v.y)),g.copy(_),i.update()}function lt(z){x.set(z.clientX,z.clientY),m.subVectors(x,p).multiplyScalar(i.panSpeed),N(m.x,m.y),p.copy(x),i.update()}function mt(z){H(z.clientX,z.clientY),z.deltaY<0?F(C(z.deltaY)):z.deltaY>0&&X(C(z.deltaY)),i.update()}function At(z){let Mt=!1;switch(z.code){case i.keys.UP:z.ctrlKey||z.metaKey||z.shiftKey?B(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(0,i.keyPanSpeed),Mt=!0;break;case i.keys.BOTTOM:z.ctrlKey||z.metaKey||z.shiftKey?B(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(0,-i.keyPanSpeed),Mt=!0;break;case i.keys.LEFT:z.ctrlKey||z.metaKey||z.shiftKey?L(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(i.keyPanSpeed,0),Mt=!0;break;case i.keys.RIGHT:z.ctrlKey||z.metaKey||z.shiftKey?L(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(-i.keyPanSpeed,0),Mt=!0;break}Mt&&(z.preventDefault(),i.update())}function It(z){if(y.length===1)h.set(z.pageX,z.pageY);else{const Mt=Rt(z),zt=.5*(z.pageX+Mt.x),Dt=.5*(z.pageY+Mt.y);h.set(zt,Dt)}}function rt(z){if(y.length===1)p.set(z.pageX,z.pageY);else{const Mt=Rt(z),zt=.5*(z.pageX+Mt.x),Dt=.5*(z.pageY+Mt.y);p.set(zt,Dt)}}function _t(z){const Mt=Rt(z),zt=z.pageX-Mt.x,Dt=z.pageY-Mt.y,xt=Math.sqrt(zt*zt+Dt*Dt);g.set(0,xt)}function U(z){i.enableZoom&&_t(z),i.enablePan&&rt(z)}function nt(z){i.enableZoom&&_t(z),i.enableRotate&&It(z)}function tt(z){if(y.length==1)f.set(z.pageX,z.pageY);else{const zt=Rt(z),Dt=.5*(z.pageX+zt.x),xt=.5*(z.pageY+zt.y);f.set(Dt,xt)}d.subVectors(f,h).multiplyScalar(i.rotateSpeed);const Mt=i.domElement;L(2*Math.PI*d.x/Mt.clientHeight),B(2*Math.PI*d.y/Mt.clientHeight),h.copy(f)}function at(z){if(y.length===1)x.set(z.pageX,z.pageY);else{const Mt=Rt(z),zt=.5*(z.pageX+Mt.x),Dt=.5*(z.pageY+Mt.y);x.set(zt,Dt)}m.subVectors(x,p).multiplyScalar(i.panSpeed),N(m.x,m.y),p.copy(x)}function it(z){const Mt=Rt(z),zt=z.pageX-Mt.x,Dt=z.pageY-Mt.y,xt=Math.sqrt(zt*zt+Dt*Dt);_.set(0,xt),v.set(0,Math.pow(_.y/g.y,i.zoomSpeed)),X(v.y),g.copy(_);const k=(z.pageX+Mt.x)*.5,yt=(z.pageY+Mt.y)*.5;H(k,yt)}function Ut(z){i.enableZoom&&it(z),i.enablePan&&at(z)}function bt(z){i.enableZoom&&it(z),i.enableRotate&&tt(z)}function P(z){i.enabled!==!1&&(y.length===0&&(i.domElement.setPointerCapture(z.pointerId),i.domElement.addEventListener("pointermove",A),i.domElement.addEventListener("pointerup",q)),qt(z),z.pointerType==="touch"?Gt(z):ut(z))}function A(z){i.enabled!==!1&&(z.pointerType==="touch"?pt(z):gt(z))}function q(z){Xt(z),y.length===0&&(i.domElement.releasePointerCapture(z.pointerId),i.domElement.removeEventListener("pointermove",A),i.domElement.removeEventListener("pointerup",q)),i.dispatchEvent(Dl),s=r.NONE}function ut(z){let Mt;switch(z.button){case 0:Mt=i.mouseButtons.LEFT;break;case 1:Mt=i.mouseButtons.MIDDLE;break;case 2:Mt=i.mouseButtons.RIGHT;break;default:Mt=-1}switch(Mt){case Hn.DOLLY:if(i.enableZoom===!1)return;j(z),s=r.DOLLY;break;case Hn.ROTATE:if(z.ctrlKey||z.metaKey||z.shiftKey){if(i.enablePan===!1)return;O(z),s=r.PAN}else{if(i.enableRotate===!1)return;Z(z),s=r.ROTATE}break;case Hn.PAN:if(z.ctrlKey||z.metaKey||z.shiftKey){if(i.enableRotate===!1)return;Z(z),s=r.ROTATE}else{if(i.enablePan===!1)return;O(z),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Go)}function gt(z){switch(s){case r.ROTATE:if(i.enableRotate===!1)return;W(z);break;case r.DOLLY:if(i.enableZoom===!1)return;Q(z);break;case r.PAN:if(i.enablePan===!1)return;lt(z);break}}function ft(z){i.enabled===!1||i.enableZoom===!1||s!==r.NONE||(z.preventDefault(),i.dispatchEvent(Go),mt(Lt(z)),i.dispatchEvent(Dl))}function Lt(z){const Mt=z.deltaMode,zt={clientX:z.clientX,clientY:z.clientY,deltaY:z.deltaY};switch(Mt){case 1:zt.deltaY*=16;break;case 2:zt.deltaY*=100;break}return z.ctrlKey&&!E&&(zt.deltaY*=10),zt}function Et(z){z.key==="Control"&&(E=!0,document.addEventListener("keyup",Pt,{passive:!0,capture:!0}))}function Pt(z){z.key==="Control"&&(E=!1,document.removeEventListener("keyup",Pt,{passive:!0,capture:!0}))}function Nt(z){i.enabled===!1||i.enablePan===!1||At(z)}function Gt(z){switch(Ft(z),y.length){case 1:switch(i.touches.ONE){case ei.ROTATE:if(i.enableRotate===!1)return;It(z),s=r.TOUCH_ROTATE;break;case ei.PAN:if(i.enablePan===!1)return;rt(z),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(i.touches.TWO){case ei.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;U(z),s=r.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;nt(z),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&i.dispatchEvent(Go)}function pt(z){switch(Ft(z),s){case r.TOUCH_ROTATE:if(i.enableRotate===!1)return;tt(z),i.update();break;case r.TOUCH_PAN:if(i.enablePan===!1)return;at(z),i.update();break;case r.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Ut(z),i.update();break;case r.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;bt(z),i.update();break;default:s=r.NONE}}function oe(z){i.enabled!==!1&&z.preventDefault()}function qt(z){y.push(z.pointerId)}function Xt(z){delete T[z.pointerId];for(let Mt=0;Mt<y.length;Mt++)if(y[Mt]==z.pointerId){y.splice(Mt,1);return}}function Ft(z){let Mt=T[z.pointerId];Mt===void 0&&(Mt=new vt,T[z.pointerId]=Mt),Mt.set(z.pageX,z.pageY)}function Rt(z){const Mt=z.pointerId===y[0]?y[1]:y[0];return T[Mt]}i.domElement.addEventListener("contextmenu",oe),i.domElement.addEventListener("pointerdown",P),i.domElement.addEventListener("pointercancel",q),i.domElement.addEventListener("wheel",ft,{passive:!1}),document.addEventListener("keydown",Et,{passive:!0,capture:!0}),this.update()}}class Hx extends Bx{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Hn.PAN,MIDDLE:Hn.DOLLY,RIGHT:Hn.ROTATE},this.touches={ONE:ei.PAN,TWO:ei.DOLLY_ROTATE}}}function Gx(n,t){const e=new Ua,i=new un({side:qe,uniforms:{uGain:{value:t?.34:1}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec3 vDir;
      uniform float uGain;
      void main() {
        float h = normalize(vDir).y;
        vec3 c = h > 0.0 ? mix(vec3(0.62, 0.76, 0.90), vec3(0.12, 0.27, 0.52), pow(h, 0.5)) : vec3(0.03, 0.09, 0.14);
        gl_FragColor = vec4(c * uGain, 1.0);
      }
    `}),r=new ae(new Qs(100,32,16),i);e.add(r);const s=new ia(n),o=s.fromScene(e);return s.dispose(),r.geometry.dispose(),i.dispose(),o}const Ul=new Map;function Ll(n){let t=Ul.get(n);if(!t){const e=new Ht(n);t=[e.r,e.g,e.b],Ul.set(n,t)}return t}const ct=(n,t,e)=>Math.max(t,Math.min(e,n)),ht=(n,t,e)=>n+(t-n)*e,ua=(n,t,e)=>{const i=ct((e-n)/(t-n),0,1);return i*i*(3-2*i)};class Vx{constructor({seed:t=1,lite:e=!1}={}){this.parts={},this.lite=e,this.stacks=[],this.radars=[],this.eye=null,this.names=[],this.flag=null,this.seed=t>>>0||1}rand(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}part(t){var e;return(e=this.parts)[t]||(e[t]={pos:[],nor:[],uv:[],col:[],idx:[]})}quad(t,e,i,r,s,o,{shade:a=1,uv:c}={}){const l=this.part(t),u=r[0]-i[0],h=r[1]-i[1],f=r[2]-i[2],d=o[0]-i[0],p=o[1]-i[1],x=o[2]-i[2],m=s[0]-i[0],g=s[1]-i[1],_=s[2]-i[2];let v=h*_-f*g+(g*x-_*p),M=f*m-u*_+(_*d-m*x),S=u*g-h*m+(m*p-g*d);const b=Math.hypot(v,M,S)||1;v/=b,M/=b,S/=b;const y=l.pos.length/3;l.pos.push(...i,...r,...s,...o);const T=Math.hypot(u,h,f),E=Math.hypot(d,p,x);c?l.uv.push(...c):l.uv.push(0,0,T,0,T,E,0,E);const[w,C,L]=Ll(e);for(let B=0;B<4;B+=1){l.nor.push(v,M,S);const R=B<2?a:1;l.col.push(w*R,C*R,L*R)}l.idx.push(y,y+1,y+2,y,y+2,y+3)}box(t,e,i,r,s,o,a,c,{tw:l=1,td:u=1,sx:h=0,sz:f=0,rx:d=0,ry:p=0,rz:x=0,shade:m=.84,bottom:g=!1}={}){const _=i/2,v=s/2;let M=[[-_,0,v],[_,0,v],[_,0,-v],[-_,0,-v],[-_*l+h,r,v*u+f],[_*l+h,r,v*u+f],[_*l+h,r,-v*u+f],[-_*l+h,r,-v*u+f]];if(d||p||x){const b=new jt().makeRotationFromEuler(new Ii(d,p,x,"YXZ"));M=M.map(y=>new G(...y).applyMatrix4(b).toArray())}M=M.map(b=>[b[0]+o,b[1]+a,b[2]+c]);const S={shade:r>.8?m:1};this.quad(t,e,M[0],M[1],M[5],M[4],S),this.quad(t,e,M[1],M[2],M[6],M[5],S),this.quad(t,e,M[2],M[3],M[7],M[6],S),this.quad(t,e,M[3],M[0],M[4],M[7],S),this.quad(t,e,M[4],M[5],M[6],M[7]),(g||d||x)&&this.quad(t,e,M[3],M[2],M[1],M[0])}prism(t,e,i,r,s,{top:o=h=>h,cap:a=t,capHex:c=e,shade:l=.84,open:u=!1}={}){const h=i.length,f=i.map(x=>o(x));for(let x=0;x<h;x+=1){const m=(x+1)%h,[g,_]=i[x],[v,M]=i[m];this.quad(t,e,[v,r,M],[g,r,_],[f[x][0],s,f[x][1]],[f[m][0],s,f[m][1]],{shade:l})}if(u)return;const d=f.reduce((x,m)=>x+m[0],0)/h,p=f.reduce((x,m)=>x+m[1],0)/h;for(let x=0;x<h;x+=1){const m=f[x],g=f[(x+1)%h],_=[d,p,g[0],g[1],m[0],m[1],d,p];this.quad(a,c,[d,s,p],[g[0],s,g[1]],[m[0],s,m[1]],[d,s,p],{uv:_})}}sheet(t,e,i,r,s,{flip:o=!1,uv:a=null,shade:c=null}={}){const l=typeof r=="number"?Array.from({length:r+1},(M,S)=>S/r):r,u=typeof s=="number"?Array.from({length:s+1},(M,S)=>S/s):s,h=this.part(t),f=h.pos.length/3,[d,p,x]=Ll(e),m=[];for(const M of u)for(const S of l)m.push(i(S,M));const g=m.map(()=>[0,0,0]),_=l.length,v=(M,S,b)=>{const y=m[M],T=m[S],E=m[b],w=T[0]-y[0],C=T[1]-y[1],L=T[2]-y[2],B=E[0]-y[0],R=E[1]-y[1],I=E[2]-y[2],N=[C*I-L*R,L*B-w*I,w*R-C*B];for(const X of[M,S,b])g[X][0]+=N[0],g[X][1]+=N[1],g[X][2]+=N[2];h.idx.push(f+M,f+S,f+b)};for(let M=0;M<u.length-1;M+=1)for(let S=0;S<_-1;S+=1){const b=M*_+S,y=b+1,T=b+_+1,E=b+_;o?(v(b,T,y),v(b,E,T)):(v(b,y,T),v(b,T,E))}m.forEach((M,S)=>{const b=g[S],y=Math.hypot(...b)||1;h.pos.push(...M),h.nor.push(b[0]/y,b[1]/y,b[2]/y);const T=l[S%_],E=u[Math.floor(S/_)],w=a?a(M,T,E):[Math.abs(M[2])+Math.abs(M[0]),M[1]];h.uv.push(w[0],w[1]);const C=c?c(M,T,E):1;h.col.push(d*C,p*C,x*C)})}cyl(t,e,i,r,s,o,a,c,{seg:l=12,sz:u=1,rx:h=0,rz:f=0,cap:d=!0}={}){const p=this.lite?Math.max(5,Math.round(l/2)):l,x=h||f?new jt().makeRotationFromEuler(new Ii(h,0,f)):null,m=(_,v,M)=>{if(x){const S=new G(_,v,M).applyMatrix4(x);return[S.x+o,S.y+a,S.z+c]}return[_+o,v+a,M+c]};if(this.sheet(t,e,(_,v)=>{const M=-_*Math.PI*2,S=ht(i,r,v);return m(Math.cos(M)*S,v*s,Math.sin(M)*S*u)},p,1,{uv:(_,v,M)=>[v*i*6.28,M*s]}),!d||r<.02)return;const g=m(0,s,0);for(let _=0;_<p;_+=1){const v=-_/p*Math.PI*2,M=-(_+1)/p*Math.PI*2;this.quad(t,e,g,m(Math.cos(v)*r,s,Math.sin(v)*r*u),m(Math.cos(M)*r,s,Math.sin(M)*r*u),g)}}bar(t,e,i,r,s=.06,o=5){const a=new G(...i),c=new G(...r),l=c.clone().sub(a).normalize(),u=new G(Math.abs(l.y)>.9?1:0,Math.abs(l.y)>.9?0:1,0).cross(l).normalize(),h=l.clone().cross(u);this.sheet(t,e,(f,d)=>{const p=f*Math.PI*2,x=Math.cos(p)*s,m=Math.sin(p)*s;return[ht(a.x,c.x,d)+u.x*x+h.x*m,ht(a.y,c.y,d)+u.y*x+h.y*m,ht(a.z,c.z,d)+u.z*x+h.z*m]},this.lite?3:o,1)}rope(t,{hex:e=14206094,r:i=.07,sag:r=0}={}){const s=t.slice(0,-1),o=s[s.length-1],a=t[t.length-1],c=r?this.lite?4:10:1;for(let l=1;l<=c;l+=1){const u=l/c;s.push([ht(o[0],a[0],u),ht(o[1],a[1],u)-r*4*u*(1-u),ht(o[2],a[2],u)])}for(let l=0;l<s.length-1;l+=1)this.bar("paint",e,s[l],s[l+1],i,6)}ball(t,e,i,r,s,o,{sx:a=1,sy:c=1,sz:l=1,seg:u=14,half:h=!1}={}){const f=this.lite?8:u;this.sheet(t,e,(d,p)=>{const x=-d*Math.PI*2,m=h?p*Math.PI/2:(p-.5)*Math.PI;return[r+Math.cos(x)*Math.cos(m)*i*a,s+Math.sin(m)*i*c,o+Math.sin(x)*Math.cos(m)*i*l]},f,Math.ceil(f/2))}rail(t,e=1.1,i="rail",r=15330800){if(!this.lite)for(let s=0;s<t.length-1;s+=1){const o=t[s],a=t[s+1],c=Math.max(1,Math.round(Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2])/1.6));this.quad(i,r,o,a,[a[0],a[1]+e,a[2]],[o[0],o[1]+e,o[2]],{uv:[0,0,c,0,c,1,0,1]})}}railBox(t,e,i,r,s,o){const a=t/2,c=e/2;this.rail([[i-a,r,s-c],[i+a,r,s-c],[i+a,r,s+c],[i-a,r,s+c],[i-a,r,s-c]],o)}pane(t,e,i,r,s,o,{mat:a,hex:c}={}){const l=a||(this.rand()<.4?"glow":"glass"),u=.04,h=r/2,f={x:[[t+u,e,i+h],[t+u,e,i-h],[t+u,e+s,i-h],[t+u,e+s,i+h]],"-x":[[t-u,e,i-h],[t-u,e,i+h],[t-u,e+s,i+h],[t-u,e+s,i-h]],z:[[t-h,e,i+u],[t+h,e,i+u],[t+h,e+s,i+u],[t-h,e+s,i+u]],"-z":[[t+h,e,i-u],[t-h,e,i-u],[t-h,e+s,i-u],[t+h,e+s,i-u]]}[o];this.quad(l,c??16777215,...f)}panes(t,e,i,r,s,o,a,c,l){const u=Math.floor((r-s*.6)/a);for(let h=0;h<u;h+=1){const f=(h-(u-1)/2)*a;c==="x"||c==="-x"?this.pane(t,e,i+f,s,o,c,l):this.pane(t+f,e,i,s,o,c,l)}}at(t,e,i,r,s=0){const o=Object.fromEntries(Object.entries(this.parts).map(([h,f])=>[h,f.pos.length])),a=[this.stacks.length,this.radars.length,this.names.length],c=Math.cos(s),l=Math.sin(s),u=r();return Object.entries(this.parts).forEach(([h,f])=>{for(let d=o[h]||0;d<f.pos.length;d+=3){const p=f.pos[d],x=f.pos[d+2],m=f.nor[d],g=f.nor[d+2];f.pos[d]=p*c+x*l+t,f.pos[d+1]+=e,f.pos[d+2]=x*c-p*l+i,f.nor[d]=m*c+g*l,f.nor[d+2]=g*c-m*l}}),[this.stacks,this.radars,this.names].forEach((h,f)=>h.slice(a[f]).forEach(d=>{const{x:p,z:x}=d;d.x=p*c+x*l+t,d.y+=e,d.z=x*c-p*l+i})),u}lamp(t,e,i,r,s=.16){this.ball("lamp",t,s,e,i,r,{seg:6})}stack(t,e,i,r=.5){this.stacks.push({x:t,y:e,z:i,r})}radar(t,e,i,r=3,s=2.4){this.cyl("paint",14278370,.16,.2,.5,t,e,i,{seg:8}),this.radars.push({x:t,y:e+.62,z:i,w:r,speed:s})}build(t){const e=new Re;for(const[i,r]of Object.entries(this.parts)){const s=new ge;s.setAttribute("position",new Jt(r.pos,3)),s.setAttribute("normal",new Jt(r.nor,3)),s.setAttribute("uv",new Jt(r.uv,2)),s.setAttribute("color",new Jt(r.col,3)),s.setIndex(r.idx);const o=new ae(s,t[i]);o.castShadow=i!=="rail"&&i!=="lamp",o.receiveShadow=i!=="lamp"&&i!=="cloth",o.name=i,e.add(o)}return this.radars.forEach(({x:i,y:r,z:s,w:o,speed:a})=>{const c=new ae(new xn(o,o*.07,o*.09),t.radar);c.position.set(i,r,s),c.userData.spinSpeed=a,c.castShadow=!0,e.add(c)}),e}}function tr(n,t,e,{metresX:i,metresY:r,srgb:s=!0}){const o=document.createElement("canvas");o.width=n,o.height=t,e(o.getContext("2d"),n,t);const a=new pi(o);return a.wrapS=a.wrapT=Hr,a.repeat.set(1/i,1/r),a.anisotropy=8,s&&(a.colorSpace=we),a}function to(n){let t=n;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function eo(n,t,e,i,r,s,o=2){for(let a=0;a<i;a+=1)n.fillStyle=s()>.5?`rgba(255,255,255,${r*s()})`:`rgba(0,0,0,${r*s()})`,n.fillRect(s()*t,s()*e,1+s()*o,1+s()*o)}function Wx(n,t,e){const i=to(7);n.fillStyle="#e6e6e4",n.fillRect(0,0,t,e);const r=5,s=5;for(let o=0;o<r;o+=1){for(let a=-1;a<s;a+=1){const c=(a+o%2*.5)*t/s,l=o*e/r;n.fillStyle=i()>.5?`rgba(255,255,255,${i()*.1})`:`rgba(20,24,28,${i()*.055})`,n.fillRect(c,l,t/s,e/r),n.fillStyle="rgba(0,0,0,.13)",n.fillRect(c,l,1.5,e/r)}n.fillStyle="rgba(0,0,0,.17)",n.fillRect(0,o*e/r,t,1.5),n.fillStyle="rgba(255,255,255,.35)",n.fillRect(0,o*e/r+1.5,t,1)}for(let o=0;o<46;o+=1){const a=i()*t,c=i()*e*.8,l=24+i()*130,u=i()>.45,h=n.createLinearGradient(0,c,0,c+l);h.addColorStop(0,u?`rgba(122,58,24,${.1+i()*.24})`:`rgba(30,32,34,${.05+i()*.12})`),h.addColorStop(1,"rgba(110,60,30,0)"),n.fillStyle=h,n.fillRect(a,c,1+i()*3.5,l)}eo(n,t,e,5e3,.09,i,3)}function kx(n,t,e){const i=to(11);n.fillStyle="#e2e2e0",n.fillRect(0,0,t,e);for(let r=0;r<60;r+=1){const s=14+i()*70,o=i()*t,a=i()*e,c=n.createRadialGradient(o,a,0,o,a,s),l=i()>.6?"110,70,45":i()>.5?"20,22,24":"255,255,255";c.addColorStop(0,`rgba(${l},${i()*.17})`),c.addColorStop(1,`rgba(${l},0)`),n.fillStyle=c,n.fillRect(o-s,a-s,s*2,s*2)}n.fillStyle="rgba(0,0,0,.12)";for(let r=0;r<4;r+=1)n.fillRect(r*t/4,0,1.5,e),n.fillRect(0,r*e/4,t,1.5);eo(n,t,e,7e3,.12,i,2)}function Xx(n,t,e){const i=to(5);for(let r=0;r<16;r+=1){const s=60+i()*9;n.fillStyle=`hsl(${30+i()*5},38%,${s}%)`,n.fillRect(r*t/16,0,t/16,e),n.fillStyle="rgba(38,26,16,.75)",n.fillRect(r*t/16,0,2.2,e),n.fillRect(r*t/16,i()*e,t/16,1.5)}eo(n,t,e,2500,.1,i,2)}function qx(n,t,e){n.fillStyle="#ececea",n.fillRect(0,0,t,e);for(let r=0;r<t;r+=16)n.fillStyle="rgba(0,0,0,.26)",n.fillRect(r,0,5,e),n.fillStyle="rgba(255,255,255,.5)",n.fillRect(r+6,0,4,e);const i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"rgba(0,0,0,.05)"),i.addColorStop(1,"rgba(40,26,16,.24)"),n.fillStyle=i,n.fillRect(0,0,t,e)}function Yx(n,t,e){n.clearRect(0,0,t,e),n.fillStyle="#fff",n.fillRect(0,0,5,e),n.fillRect(0,0,t,7),n.fillRect(0,e*.36,t,4),n.fillRect(0,e*.68,t,4)}function jx(n,t,e){n.fillStyle="#fff",eo(n,t,e,5e3,.5,to(3),5)}const Vo=new Map;function Zx(n){if(Vo.has(n))return Vo.get(n);const t=o=>new kn({vertexColors:!0,...o}),e=tr(1024,256,Wx,{metresX:48,metresY:12}),i=tr(64,64,Yx,{metresX:1,metresY:1}),r=tr(512,512,kx,{metresX:16,metresY:16}),s={hull:t({map:e,bumpMap:e,bumpScale:.6,roughness:.5,metalness:.05,side:Me}),gloss:t({roughness:.16,metalness:0,side:Me}),paint:t({roughness:.52,metalness:.02}),metal:t({roughness:.3,metalness:.85}),deck:t({map:r,roughness:.85,side:Me}),teak:t({map:tr(512,512,Xx,{metresX:1.6,metresY:4}),roughness:.75,side:Me}),box:t({map:tr(256,64,qx,{metresX:4.4,metresY:2.6}),roughness:.6,metalness:.05}),net:t({map:tr(256,256,jx,{metresX:2,metresY:2}),roughness:1}),cloth:t({roughness:.85,side:Me}),glass:t({color:1713710,roughness:.06,metalness:.55,envMapIntensity:1.5}),glow:t(n?{color:3812376,roughness:.3,emissive:16763001,emissiveIntensity:.95}:{color:2042932,roughness:.08,metalness:.5,envMapIntensity:1.5}),rail:new kn({vertexColors:!0,map:i,transparent:!0,depthWrite:!1,side:Me,roughness:.6}),lamp:new Wr({vertexColors:!0,toneMapped:!n}),radar:new kn({color:15659507,roughness:.4})};return Object.values(s).forEach(o=>{o.userData.shared=!0}),Vo.set(n,s),s}const ws=new Map;function Kx(n){if(!n)return Promise.resolve(null);if(!ws.has(n)){const t=new Dx().setCrossOrigin("anonymous");ws.set(n,t.loadAsync(`https://flagcdn.com/w320/${n}.png`).then(e=>(e.colorSpace=we,e.anisotropy=8,e)).catch(()=>(ws.delete(n),null)))}return ws.get(n)}function $x(n,{light:t=!0}={}){const e=document.createElement("canvas"),i=e.getContext("2d"),r='700 104px "Arial Narrow", "Roboto Condensed", Arial, sans-serif';i.font=r,i.letterSpacing="7px",e.width=Math.min(2048,Math.ceil(i.measureText(n).width)+24),e.height=104,i.font=r,i.letterSpacing="7px",i.fillStyle=t?"#f1f1ec":"#16222e",i.textBaseline="alphabetic",i.fillText(n,14,90,e.width-24);const s=new pi(e);return s.colorSpace=we,s.anisotropy=16,{texture:s,aspect:e.width/e.height}}const Xu={container:["Container ship",260,[100,400],[5.4,8],.32],bulker:["Bulk carrier",200,[110,340],[5.2,7.2],.38],carCarrier:["Vehicle carrier",200,[120,230],[5.2,6.8],.28],coaster:["General cargo ship",95,[38,150],[4.6,8],.38],dredger:["Dredger",90,[35,180],[3.8,7],.34],riverBarge:["Inland barge",100,[30,140],[5.5,12],.25],riverTanker:["Inland tanker",100,[30,140],[5.5,12],.25],laker:["Great Lakes self-unloader",225,[150,310],[8,10.2],.3],lakerClassic:["Classic Great Lakes freighter",210,[140,310],[8,10.2],.3],lakerBulk:["Great Lakes bulk carrier",222,[150,310],[8,10.2],.3],tugBarge:["Tug and barge",170,[80,275],[5,11.4],.32],tanker:["Tanker",180,[55,340],[5,7.2],.38],gasCarrier:["Gas carrier",230,[80,345],[5.2,7],.27],cruise:["Cruise ship",270,[120,365],[6.2,8.6],.23],ferry:["Ferry",110,[42,230],[3.8,7.4],.24],tourBoat:["Passenger boat",26,[9,55],[3.2,5.5],.22],yacht:["Motor yacht",24,[7,130],[3.1,6.6],.2],sailboat:["Sailing yacht",13,[6,60],[3,4.8],.25],catamaran:["Sailing catamaran",14,[8,32],[1.75,2.3],.1],tug:["Tug",29,[10,48],[2.3,3.5],.36],supply:["Offshore supply vessel",75,[40,170],[3.8,5.4],.3],trawler:["Fishing vessel",26,[8,130],[2.9,5.8],.4],warship:["Warship",145,[55,200],[6.6,9],.3],cutter:["Patrol ship",60,[24,130],[4.8,7.4],.3],buoyTender:["Coast Guard buoy tender",53,[18,75],[3.6,5.2],.29],iceTug:["Coast Guard icebreaking tug",42.7,[18,46],[3.2,4],.33],icebreaker:["Icebreaker",73,[30,135],[3.7,5.6],.31],pilot:["Pilot boat",16,[7,45],[2.9,4.2],.18],rescue:["Rescue boat",15,[6,45],[2.8,4],.18],patrol:["Patrol boat",16,[6,30],[3,4.6],.18],workboat:["Harbour service boat",15,[6,50],[2.6,4],.24]},ti={container:/\b(maersk|msc|cma cgm|ever [a-z]+|cosco|oocl|hmm|yang ming|ym|zim|hapag|express|one [a-z]+|x-press|gsl|seaspan|apl|wan hai|kmtc|sitc|evergreen|hyundai|cscl|tsingtao|samskip|containerships|teu)\b/,car:/\b(highway|höegh|hoegh|autoliner|car carrier|ro-?ro|vehicle|grande [a-z]+|morning [a-z]+|glovis|arc (independence|integrity|resolve)|tonsberg|leader|wallenius|ace)\b/,bulk:/\b(bulk(er)?|ore|berge|pacific [a-z]+|navios|star [a-z]+|genco|eagle)\b/,gas:/\b(lng|lpg|gas|methane|arctic (lady|princess|voyager))\b/,ferry:/\b(ferry|ferries|seaways|finlines|finn[a-z]+|viking (line|grace|glory)|stena|wsf|spirit of|pride of|queen of|isle of|connector|express|bc|mv coho|badger)\b/,sail:/\b(s\/?v|sy|s\/y|sailing|schooner|ketch|sloop|yawl|cutter rig)\b/,cat:/\b(catamaran|trimaran|s\/?cat|lagoon \d+|leopard \d+)\b/,dredge:/\b(dredg\w*|hopper|trailing suction)\b/},Jx=/^(stewart j\.? cort|edward l\.? ryerson|arthur m\.? anderson|cason j\.? callaway|philip r\.? clarke|john g\.? munson|wilfred sykes|alpena|kaye e\.? barker|lee a\.? tregurtha|herbert c\.? jackson|hon\.? james l\.? oberstar|roger blough|cuyahoga|mississagi|ojibway|saginaw|manitowoc|william a\.? irvin|split rock silver|col\.? james m\.? schoonmaker|s\.?s\.? valley camp)\b/,Qx=new Set([203,205,207,211,218,226,227,228,244,245,246,243,253,264,267,269,270,279]),Ws=n=>typeof n=="number"&&Number.isFinite(n)&&n>0?n:null;function qu(n){let t=Ws(n==null?void 0:n.length),e=Ws(n==null?void 0:n.width);return e===28&&(t===180||t===185)?[null,null]:(t&&(t<5||t>460)&&(t=null),e&&(e<1.5||e>80||t&&e>t)&&(e=null),[t,e])}function Zr(n){const t=String((n==null?void 0:n.type)||"").toLowerCase(),e=String((n==null?void 0:n.name)||"").toLowerCase().trim(),i=String((n==null?void 0:n.nav_status)||"").toLowerCase(),[r,s]=qu(n),o=r||0,a=r&&s?r/s:0,c=p=>p.test(e),l=/^(uscgc?|cgc|cg|ccgs)\b|\bcoast ?guard\b/.test(e)||/^cg[ _]?\d+/.test(e),u=l||/\b(uscgc?|cgc|cg|ccgs|guardia|kustwacht|police|polizei|politi[ea]?|customs|border|douane|zoll|sheriff)\b/.test(e),h=iu(n,l);if(h)return h[0];if(/military|navy|warship|destroyer|frigate|corvette|naval/.test(t)||/\b(uss|hms|hmcs|hnlms|fgs|hmas|hmnzs|warship|usns)\b/.test(e))return u?o>=24?"cutter":"patrol":o&&o<24?"patrol":o&&o<55?"cutter":"warship";if(/law|coast guard|patrol|police/.test(t)||l&&!/pleasure/.test(t)||u&&!/cargo|tanker|passenger|pleasure/.test(t))return o>=24?"cutter":"patrol";if(Yr(n))return"tugBarge";if(/search|rescue/.test(t))return o>=46?"cutter":"rescue";if(/pilot/.test(t))return o>45?"supply":"pilot";if(/tender/.test(t))return o>50?"supply":"workboat";if(/dredg/.test(t)||c(ti.dredge))return"dredger";if(/tug|tow|barge/.test(t))return o>48&&o<120?"supply":"tug";if(/supply|offshore|special|anti-pollution|work/.test(t))return o>40?"supply":"workboat";if(/fish|trawl/.test(t))return"trawler";if(/catamaran|trimaran/.test(t)||c(ti.cat))return o>32?"ferry":"catamaran";if(/sail/.test(t)||/pleasure|yacht/.test(t)&&(i.includes("sailing")||c(ti.sail)))return"sailboat";if(/pleasure|yacht/.test(t))return a&&a<2.3&&o>8&&o<30?"catamaran":"yacht";if(/passenger|ferry|cruise|liner/.test(t))return o&&o<42?"tourBoat":/cruise|liner/.test(t)?"cruise":/ferry/.test(t)||c(ti.ferry)||o<160?"ferry":o>205||a>7.4?"cruise":"ferry";const f=Qx.has(xh(n==null?void 0:n.mmsi))&&o>=30&&o<=140&&(s?s<=17.5:!0)&&a>6.6&&!(Ws(n==null?void 0:n.imo)>=1e6);if(/tanker|crude|oil|chemical|gas|lng|lpg/.test(t))return/gas|lng|lpg/.test(t)||c(ti.gas)?"gasCarrier":f?"riverTanker":"tanker";if(/commercial|other/.test(t)||!t)return o>130?"coaster":f?"riverBarge":o>45?"supply":"workboat";if(f)return"riverBarge";const d=ya(n);return Jx.test(e)?"lakerClassic":d?d.gear?"laker":"lakerBulk":/laker/.test(t)||(n!=null&&n.is_great_lakes||n!=null&&n.lake)&&o>=140&&a>7.7?"laker":o&&o<32?"workboat":/container/.test(t)||c(ti.container)?o&&o<100?"coaster":"container":/vehicle|ro-ro/.test(t)||c(ti.car)&&o>120?"carCarrier":/bulk|ore/.test(t)?o&&o<110?"coaster":"bulker":o&&o<125?"coaster":c(ti.bulk)?"bulker":o>300||Ws(n==null?void 0:n.sog)>16?"container":"bulker"}function Yu(n,t=Zr(n)){const[,e,[i,r],[s,o],a]=Xu[t],c=Yr(n)||ya(n),l=iu(n,!0);let[u,h]=qu(n);t==="tugBarge"?(u=c.L,h=c.B):c&&/^laker/.test(t)?(u=u||c.L,h=h||c.B):l&&l[0]===t&&([,u,h]=l);const f=ct(u||e,i,r),d=ct(h||f/((s+o)/2),f/o,f/s);return{L:f,B:d,T:/^laker/.test(t)?ct(d*.34,5.5,8.8):d*a}}const t1=90,e1=`
  attribute vec4 aStack;
  attribute vec4 aSeed;
  uniform float uTime, uDrift, uRise, uLife;
  varying vec2 vUv;
  varying float vAge, vSpin, vTone;
  void main() {
    float age = fract(uTime / uLife + aSeed.x);
    float r = aStack.w;
    vec3 p = aStack.xyz;
    float lift = 1.0 - exp(-age * 3.2);
    p.y += uRise * lift * (0.82 + aSeed.y * 0.36);
    p.z += uDrift * (age * 0.35 + age * age * 0.65);
    float wander = age * r * 3.4;
    p.x += (sin(aSeed.z * 40.0 + uTime * 0.35 + age * 5.0) * 0.6 + (aSeed.w - 0.5)) * wander;
    p.y += sin(aSeed.w * 31.0 + age * 7.0) * wander * 0.5;
    float size = r * (1.7 + age * 11.0) * (0.75 + aSeed.y * 0.5);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    mv.xy += position.xy * size * length(modelMatrix[0].xyz);
    vUv = position.xy;
    vAge = age;
    vSpin = aSeed.z * 6.283 + age * (aSeed.w - 0.5) * 2.5;
    vTone = aSeed.w;
    gl_Position = projectionMatrix * mv;
  }
`,n1=`
  uniform sampler2D uPuff;
  uniform vec3 uHot, uCool;
  uniform float uDensity;
  varying vec2 vUv;
  varying float vAge, vSpin, vTone;
  void main() {
    float c = cos(vSpin), s = sin(vSpin);
    vec2 uv = mat2(c, -s, s, c) * vUv * 0.5 + 0.5;
    float d = texture2D(uPuff, uv).r;
    float fade = smoothstep(0.0, 0.035, vAge) * pow(1.0 - vAge, 1.7);
    float a = d * fade * uDensity;
    if (a < 0.004) discard;
    // Lit from above, so each puff is paler on its upper side
    vec3 col = mix(uHot, uCool, smoothstep(0.0, 0.5, vAge)) * (0.8 + 0.28 * vUv.y + 0.16 * vTone);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;let Ts;function i1(){if(Ts)return Ts;const n=128,t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,n,n),e.globalCompositeOperation="lighter";let i=9;const r=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let s=0;s<46;s+=1){const o=r()*6.283,a=Math.sqrt(r())*n*.27,c=n*(.07+r()*.15),l=n/2+Math.cos(o)*a,u=n/2+Math.sin(o)*a,h=e.createRadialGradient(l,u,0,l,u,c);h.addColorStop(0,"rgba(255,255,255,.27)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(0,0,n,n)}return Ts=new pi(t),Ts}function r1(n,{length:t,dark:e}){const i=new zx;i.setAttribute("position",new Jt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);const r=t1*Math.min(2,n.length),s=new Float32Array(r*4),o=new Float32Array(r*4);for(let h=0;h<r;h+=1){const f=n[h%n.length];s.set([f.x,f.y,f.z,f.r],h*4),o.set([h/r,Math.random(),Math.random(),Math.random()],h*4)}i.setAttribute("aStack",new Vs(s,4)),i.setAttribute("aSeed",new Vs(o,4));const a=new un({vertexShader:e1,fragmentShader:n1,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uDrift:{value:0},uRise:{value:0},uLife:{value:9},uDensity:{value:0},uPuff:{value:i1()},uHot:{value:new Ht(e?2303530:3750976)},uCool:{value:new Ht(e?3817801:10068134)}}}),c=new ae(i,a);c.frustumCulled=!1,c.renderOrder=6;const l=Math.max(...n.map(h=>h.r));return{mesh:c,update:(h,{underway:f,speed:d})=>{const p=a.uniforms,x=f?Math.min(1,.35+(d||0)/18):0;p.uTime.value=h,p.uDrift.value=f?Math.max(t*.75,l*30)*(.45+x*.75):l*13,p.uRise.value=f?l*(17-x*6):l*24,p.uDensity.value=(f?.34+x*.2:.17)*(e?.9:1)},dispose:()=>{i.dispose(),a.dispose()}}}function Nl(n){return t=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e+=1)if(t<=n[e][0])return ht(n[e-1][1],n[e][1],ua(n[e-1][0],n[e][0],t));return n[n.length-1][1]}}function Se(n,t){const{L:e,B:i,T:r,deck:s,bulwark:o=0,rake:a=e*.03,rakePow:c=1.2,entry:l=[.3,.16],nose:u=[1.15,1.9],run:h=.22,transom:f=[.5,.86],counter:d=1.2,sternRake:p=0,tumble:x=0,topside:m,boot:g=null,bottom:_=8137250,bootTop:v=.6,stripe:M=null,mat:S="hull",deckHex:b=7155495,deckMat:y="deck",trim:T=null,offset:E=0,holeless:w=!0}=t,C=i/2,L=typeof s=="number"?()=>s:Nl(s),B=typeof o=="number"?()=>o:Nl(o),R=Math.max(L(1)+B(1),L(.5)+B(.5)),I=rt=>-e/2+a*(rt>=0?(1-ct(rt/R,0,1))**c:1+.15*(-rt/r)),N=rt=>{const _t=rt<d?e*.055*((d-rt)/(d+r))**.8:0;return e/2-_t-p*ct(rt/R,0,1)},X=(rt,_t)=>{const U=ct(_t/R,0,1),nt=U**1.25,tt=ct((rt-I(_t))/(e*ht(l[0],l[1],nt)),0,1),at=ht(u[0],u[1],nt),it=(1-(1-tt)**2)**(1/at),Ut=ct((N(_t)-rt)/(e*h),0,1),bt=_t>=0?ht(f[0],f[1],ua(0,Math.max(.5,d*1.6),_t)):f[0]*(1- -_t/r*.8),P=bt+(1-bt)*(1-(1-Ut)**2.2),A=Math.min(r*.4,C*.4),q=_t+r<A?1-.35*(1-Math.sqrt(1-Math.min(1,(A-_t-r)/A)**2)):1;return C*it*P*q*(1-x*U)},F=n.lite?22:56,H=new Set;for(let rt=0;rt<=F;rt+=1){const _t=rt/F;H.add(ht(_t,.5-.5*Math.cos(Math.PI*_t),.75))}[s,o].forEach(rt=>Array.isArray(rt)&&rt.forEach(([_t])=>_t>0&&_t<1&&H.add(_t)));const V=[...H].sort((rt,_t)=>rt-_t),Z=rt=>L(rt)+B(rt),j=(rt,_t,U)=>{const nt=ht(N(U),I(U),_t);return[rt*(X(nt,U)+E),U,nt]},O=(rt,_t,U,nt)=>{for(const tt of[-1,1])n.sheet(S,rt,(at,it)=>j(tt,at,ht(_t(at),U(at),it)),V,nt,{flip:tt<0,uv:at=>[at[2]+tt*7,at[1]],shade:S==="hull"?at=>.86+.14*ua(0,3,at[1]):null});n.sheet(S,rt,(tt,at)=>{const it=ht(_t(0),U(0),at);return[ht(-1,1,tt)*(X(N(it),it)+E),it,N(it)]},6,nt,{uv:tt=>[tt[0],tt[1]]})},W=rt=>()=>rt;O(_,W(-r),W(g?v*.35:v),4),g&&O(g,W(v*.35),W(v),1),M?(O(m,W(v),rt=>Z(rt)-M.drop-M.h,n.lite?4:8),O(M.hex,rt=>Z(rt)-M.drop-M.h,rt=>Z(rt)-M.drop,1),O(m,rt=>Z(rt)-M.drop,Z,2)):O(m,W(v),Z,n.lite?5:10);const Q=(rt,_t)=>ht(N(_t),I(_t),rt);w&&n.sheet(y,b,(rt,_t)=>{const U=L(rt),nt=Q(rt,U);return[ht(-1,1,_t)*X(nt,U)*.998,U,nt]},V,[0,.5,1],{flip:!0,uv:rt=>[rt[0],rt[2]]});const lt=(T==null?void 0:T.w)??.22;for(const rt of[-1,1])n.sheet("paint",(T==null?void 0:T.hex)??m,(_t,U)=>{const nt=Z(_t),tt=Q(_t,nt);return[rt*Math.max(0,X(tt,nt)+E+ht(.06,-lt,U)),nt+.03,tt]},V,1,{flip:rt<0});let mt=0;const At=(rt,_t,U=10,nt=6)=>{const tt=.05+.03*mt;mt+=1;for(const at of[-1,1])n.sheet("paint",rt,(it,Ut)=>{const[bt,P]=_t(it,Ut),A=ht(N(P),I(P),bt);return[at*(X(A,P)+E+tt),P,A-(bt>.97?tt:0)]},U,nt,{flip:at<0})},It=rt=>ct((e/2-rt)/e,0,1);return{L:e,B:i,T:r,D:R,half:X,zBow:I,zStern:N,paint:At,topAt:Z,deckY:rt=>L(It(rt)),topY:rt=>Z(It(rt)),edge(rt,_t,U,{inset:nt=.25,lift:tt=0,steps:at=14}={}){return Array.from({length:at+1},(it,Ut)=>{const bt=ht(_t,U,Ut/at),P=Z(It(bt));return[rt*Math.max(.02,X(bt,P)-nt),P+tt,bt]})}}}const st=15659247,Ha=15328468,he=14197322,Yn=9279389,be=2304044,hi=1184790,gn=14833436,ai=7286822,yr=3103304,ju=6976120;function Ue(n,{w:t,l:e,x:i=0,y:r,z:s,n:o,h:a=2.75,hex:c=st,win:l=[.7,.8],pitch:u=2.6,slab:h=.45,frontStep:f=0,aftStep:d=0,front:p=!0,aft:x=!0,rails:m=!0,sides:g=!0,sideStep:_=0,mat:v="paint",slabHex:M=c}){let S=r,b=s-e/2,y=s+e/2,T=t;for(let E=0;E<o;E+=1){const w=y-b,C=(b+y)/2;n.box(v,c,T,a,w,i,S,C);const L=S+a*.42;if(!n.lite||E%2===0){if(g)for(const B of[-1,1])n.panes(i+B*T/2,L,C,w,l[0],l[1],u,B<0?"-x":"x");p&&n.panes(i,L,b,T,l[0],l[1],u,"-z"),x&&n.panes(i,L,y,T,l[0],l[1],u*1.4,"z")}S+=a,n.box("paint",M,T+h*2,.16,w+h*2,i,S-.16,C,{shade:1,bottom:!0}),m&&n.railBox(T+h*2-.1,w+h*2-.1,i,S,C,1.05),b+=f,y-=d,T-=_}return S}function Ve(n,{w:t,l:e,x:i=0,y:r,z:s,wing:o=t,hex:a=st,h:c=2.8,eye:l=!0,mullion:u=1.5,roofHex:h=a,sill:f=1.05,wingL:d=e*.5}){const p=s-e/2,x=c-f-.45;if(o>t){n.box("paint",a,o,.25,d,i,r-.25,p+d/2,{bottom:!0});for(const M of[-1,1]){const S=i+M*(t+o)/4,b=(o-t)/2;n.box("paint",a,b,1.1,.12,S,r,p+.06),n.box("paint",a,b,1.1,.12,S,r,p+d-.06),n.box("paint",a,.12,1.1,d,i+M*(o/2-.06),r,p+d/2),n.bar("paint",a,[i+M*(o/2-.4),r-.2,p+d/2],[i+M*t/2,r-Math.min(3,b),p+d/2],.12),n.box("paint",Yn,.5,.35,.5,i+M*(o/2-.7),r+1.1,p+.6)}}n.box("paint",a,t,f,e,i,r,s);const m=.35;n.box("glass",16777215,t,x,e,i,r+f,s,{tw:(t+m*1.2)/t,td:(e+m*1.6)/e,shade:1});const g=Math.max(2,Math.round(t/u)),_=Math.max(2,Math.round(e/u)),v=(M,S,b,y)=>n.bar("paint",a,[M,r+f-.03,S],[M+b,r+f+x,S+y],n.lite?.09:.06,4);for(let M=0;M<=g;M+=1){const S=ht(-1,1,M/g);v(i+S*t/2,p-.02,S*m*.6,-m*.8),v(i+S*t/2,s+e/2+.02,S*m*.6,m*.8)}for(let M=1;M<_;M+=1)for(const S of[-1,1]){const b=ht(-1,1,M/_);v(i+S*(t/2+.02),s+b*e/2,S*m*.6,b*m*.8)}return n.box("paint",h,t+.9,.45,e+1.1,i,r+c-.45,s,{bottom:!0,shade:1}),n.railBox(t+.4,e+.5,i,r+c,s,1),n.lamp(16722466,i-o/2,r+.7,p+.4),n.lamp(1630304,i+o/2,r+.7,p+.4),l&&(n.eye=[i,r+Math.max(1.75,f+x*.6),p-.75]),r+c}function en(n,{x:t=0,y:e,z:i,h:r=9,hex:s=st,radar:o=3.4,domes:a=!0,w:c=1}){n.box("paint",s,.95*c,r,1.1*c,t,e,i,{tw:.45,td:.45}),n.box("paint",s,2.6*c,.14,1.8*c,t,e+r*.42,i-.7*c,{bottom:!0}),n.box("paint",s,4.6*c,.14,.24,t,e+r*.78,i,{bottom:!0}),n.radar(t,e+r*.42+.1,i-1.1*c,o,2.3),n.radar(t,e+r,i,o*.62,3.1),n.lamp(16774096,t,e+r*.66,i-.6*c);for(const l of[-1,1])n.bar("paint",13225939,[t+l*2.1*c,e+r*.78,i],[t+l*2.1*c,e+r*1.25,i],.035,4),a&&(n.cyl("paint",s,.22*c,.22*c,1*c,t+l*2.7*c,e,i+.6,{seg:8}),n.ball("gloss",16054006,.75*c,t+l*2.7*c,e+1.55*c,i+.6))}function nn(n,{x:t=0,y:e,z:i,w:r,l:s,h:o,hex:a,band:c=null,cap:l=hi,pipes:u=3,rake:h=.12,taper:f=.86,square:d=.55,smoke:p=!0}){const x=(v,M,S=0)=>(b,y)=>{const T=ht(v,M,y),E=-b*Math.PI*2,w=ht(1,f,T),C=L=>Math.sign(L)*Math.abs(L)**d;return[t+C(Math.cos(E))*(r/2*w+S),e+T*o,i+C(Math.sin(E))*(s/2*w+S)+T*o*h]},m=n.lite?12:32;n.sheet("paint",a,x(0,.86),m,1),n.sheet("paint",l,x(.86,1),m,1),c&&n.sheet("paint",c,x(.4,.68,.03),m,1);const g=i+o*h;n.sheet("paint",1842720,(v,M)=>{const S=x(1,1)(v,0);return[ht(t,S[0],M),e+o-.15,ht(g,S[2],M)]},m,1,{flip:!0});const _=Math.min(r,s)*.11;for(let v=0;v<u;v+=1){const M=u===1?0:ht(-.28,.28,v/(u-1))*s;n.cyl("paint",2895665,_,_,o*.16+.7,t,e+o-.2,g+M,{seg:10,rx:.12})}p&&n.stack(t,e+o*1.16+.6,g,Math.min(r,s)*.28)}function mi(n,t,e,i,r=8,s=gn,o=Math.sign(t)){const a=r*.17;if(n.ball("gloss",s,1,t,e+a,i,{sx:a,sy:a*.95,sz:r/2,seg:16}),n.box("gloss",s,a*1.2,a*.6,r*.42,t,e+a*1.55,i,{tw:.75,td:.85}),n.panes(t+o*a*.6,e+a*1.72,i,r*.4,.5,.25,.8,o<0?"-x":"x",{mat:"glass"}),!n.lite)for(const c of[-.33,.33]){const l=i+c*r;n.bar("paint",st,[t-o*a*1.5,e-.6,l],[t-o*a*.9,e+a*3.2,l],.14),n.bar("paint",st,[t-o*a*.9,e+a*3.2,l],[t+o*a*.2,e+a*3.3,l],.12),n.bar("paint",be,[t,e+a*3.2,l],[t,e+a*1.8,l],.04,3)}}function Zu(n,t,e,i=0){for(const s of[-1,1])n.bar("paint",st,[i+s*1.3,t+5.8,e-5],[i+s*1.3,t+2.1,e+3.4],.2),n.bar("paint",st,[i+s*1.3,t,e+2.6],[i+s*1.3,t+2.5,e+2.6],.16),n.bar("paint",st,[i+s*1.3,t,e-4.4],[i+s*1.3,t+5.6,e-4.4],.16);const r=(s,o)=>{const a=-s*Math.PI*2,c=(o-.5)*Math.PI,l=Math.cos(c),u=Math.cos(a)*l*1.35,h=Math.sin(a)*l*1.35,f=Math.sin(c)*4.6,d=.415;return[i+u,t+5.4+h*Math.cos(d)-f*Math.sin(d),e-.9+f*Math.cos(d)+h*Math.sin(d)]};n.sheet("gloss",gn,r,14,10,{flip:!0})}function fi(n,{x:t=0,y:e,z:i,h:r=10,jib:s=24,hex:o=st,dir:a=-1,up:c=.05,r:l=1.2}){n.cyl("paint",o,l,l*.92,r,t,e,i,{seg:14}),n.box("paint",o,l*2.6,l*2.4,l*3,t,e+r,i,{tw:.85,td:.8}),n.pane(t+l*.5,e+r+l*.8,i+a*l*1.45,l,l*.8,a<0?"-z":"z",{mat:"glass"});const u=e+r+l*.6,h=u+s*c;for(const d of[-1,1])n.bar("paint",o,[t+d*l*.8,u,i+a*l*1.2],[t+d*.35,h,i+a*s],.24,4);const f=Math.round(s/3);for(let d=1;d<f;d+=1){const p=d/f,x=ht(l*.8,.35,p),m=i+a*ht(l*1.2,s,p);n.bar("paint",o,[t-x,ht(u,h,p),m],[t+x,ht(u,h,p),m],.1,3)}n.bar("paint",be,[t,e+r+l*2.4,i],[t,h,i+a*s],.06,3)}function Pn(n,t,e,i,r=1,s=5073754){n.box("paint",s,3.2*r,.35*r,1.6*r,t,e,i);for(const o of[-.75,.55])n.cyl("paint",12760989,.5*r,.5*r,.9*r,t+(o+.45)*r,e+.85*r,i,{rz:Math.PI/2,seg:10});n.box("paint",s,.5*r,1.1*r,1.1*r,t-1.4*r,e+.3*r,i)}function di(n,t,e,i,r=1){n.box("paint",be,.6*r,.12*r,1.7*r,t,e,i);for(const s of[-.5,.5])n.cyl("paint",be,.2*r,.24*r,.75*r,t,e,i+s*r,{seg:8})}function $e(n,t,{s:e=1,foremast:i=!0,rails:r=!0,aftZ:s=null,foreZ:o=null,hex:a=st,anchorH:c=null}={}){const{L:l,half:u}=t,h=o??-l/2+l*.055,f=s??l/2-4*e,d=t.deckY(h),p=t.deckY(f),x=u(h,d);for(const m of[-1,1]){Pn(n,m*x*.42,d,h+3*e,e),di(n,m*x*.8,d,h+6*e,e),di(n,m*u(f,p)*.86,p,f,e);const g=c??t.topY(h)*.7,_=h+1.5*e,v=u(_,g);n.box("paint",1776927,.25*e,1.9*e,.4*e,m*(v+.05),g-1.6*e,_),n.box("paint",1776927,.35*e,.6*e,1.9*e,m*(v+.1),g-1.9*e,_)}if(Pn(n,0,p,f-1.5*e,e),i){const m=t.deckY(h);n.cyl("paint",a,.32*e,.18*e,9*e,0,m,h+1.2*e,{seg:8}),n.box("paint",a,2.2*e,.12,.8*e,0,m+6.6*e,h+.8*e,{bottom:!0}),n.lamp(16774096,0,m+8.2*e,h+.8*e,.2*e)}if(r){for(const _ of[-1,1])n.rail(t.edge(_,l/2-.4,-l/2+l*.1,{steps:26}),1.1);const m=t.topY(l/2),g=u(t.zStern(m),m)-.25;n.rail([[-g,m,l/2-.4],[g,m,l/2-.4]],1.1)}}function ha(n,t,e,i,r,s,o=.12,a=s*1.3){const c=Math.max(2,Math.round(Math.hypot(i[1]-e[1],i[2]-e[2])/a)),l=(u,h,f)=>[ht(e[0],i[0],u)+h*r/2,ht(e[1],i[1],u)+(f?s:0),ht(e[2],i[2],u)];for(const u of[-1,1])for(const h of[0,1])n.bar("paint",t,l(0,u,h),l(1,u,h),o,4);for(let u=0;u<c;u+=1){const h=u/c,f=(u+1)/c;for(const d of[-1,1])n.bar("paint",t,l(h,d,u%2),l(f,d,(u+1)%2),o*.65,3);n.lite||n.bar("paint",t,l(h,-1,1),l(h,1,1),o*.6,3)}}function Er(n,t,e,i,r=6,s=3356732,o=14242846){n.box("gloss",14672868,r*.3,r*.09,r*.88,t,e,i,{shade:1});for(const a of[-1,1])n.bar("gloss",s,[t+a*r*.17,e+r*.13,i+r*.46],[t+a*r*.17,e+r*.13,i-r*.24],r*.055,10),n.bar("gloss",s,[t+a*r*.17,e+r*.13,i-r*.24],[t,e+r*.18,i-r*.5],r*.055,10);n.box("paint",o,r*.13,r*.14,r*.2,t,e+r*.09,i+r*.05),n.box("paint",hi,r*.12,r*.2,r*.1,t,e+r*.08,i+r*.5)}function Ku(n,t,e,i,r,s=.55){i.forEach(o=>{const a=e*(t.half(o,r)+.12);n.sheet("paint",1513754,(c,l)=>{const u=c*Math.PI*2,h=l*Math.PI*2,f=s*.7+Math.cos(h)*s*.3;return[a+Math.sin(h)*s*.32,r+Math.sin(u)*f,o+Math.cos(u)*f]},n.lite?7:14,6)})}const ci=(n,t)=>t[Math.floor(n.rand()*t.length)];function $u(n,{L:t,B:e,T:i,tower:r=0,c:s}){const o=s||ci(n,[{hull:1909543,house:11547946,stack:1909543},{hull:1851750,house:st,stack:13867573},{hull:1909543,house:Ha,stack:10366759},{hull:8268324,house:st,stack:8268324},{hull:2315839,house:st,stack:13867573}]),a=t/30,c=ct(.9+t*.026,1.1,2.2),l=Se(n,{L:t,B:e,T:i,topside:o.hull,deck:[[0,c],[.45,c],[1,c+t*.055]],bulwark:[[0,.75*a],[.5,.85*a],[1,1.05*a]],rake:t*.045,entry:[.32,.24],nose:[1.6,2.1],transom:[.7,.82],counter:.8,run:.32,deckHex:8010286,bootTop:.4,trim:{hex:hi,w:.3},tumble:-.02});for(const[b,y]of[[.32*a,.3*a],[1.1*a,.2*a]])for(const T of[-1,1])n.sheet("paint",1382170,(E,w)=>{const C=ht(t/2-.1,-t/2,E),L=l.topY(C)-b,B=w*Math.PI*2,R=Math.max(C,l.zBow(L));return[T*(l.half(R,L)+.04+Math.cos(B)*y),L+Math.sin(B)*y,R+(C<=l.zBow(L)+.6?-.05:0)]},n.lite?14:34,7,{flip:T>0});const u=l.topY(-t/2);n.sheet("paint",1382170,(b,y)=>{const T=ht(-1.25,1.25,b),E=y*Math.PI*2,w=e*.24+Math.cos(E)*.42*a;return[Math.sin(T)*w*1.5,u-.6*a+Math.sin(E)*.7*a,-t/2+e*.23-Math.cos(T)*w]},18,9);for(const b of[-1,1])Ku(n,l,b,[.3,.18,.06,-.06,-.18].map(y=>y*t),c-.1,.6*a);const h=-t*.09,f=l.deckY(h),d=e*.6,p=t*.36;n.box("paint",o.house,d,2.6*a,p,0,f-.2,h);for(const b of[-1,1])n.panes(b*d/2,f+1.1*a,h,p*.86,.62*a,.62*a,1.7*a,b<0?"-x":"x"),n.pane(b*d/2,f,h+p*.42,.75*a,1.85*a,b<0?"-x":"x",{mat:"paint",hex:5916214});n.panes(0,f+1.1*a,h-p/2,d,.62*a,.62*a,1.5*a,"-z");let x=f-.2+2.6*a;n.box("paint",o.house,d+.9,.16,p+.9,0,x-.16,h,{bottom:!0}),n.railBox(d+.8,p+.8,0,x,h,1),n.box("paint",o.house,d*.7,1.7*a,p*.52,0,x,h-p*.1),x+=1.7*a,r&&(x=Ue(n,{w:d*.5,l:p*.36,y:x,z:h-p*.1,n:Math.max(1,Math.round(r/2.6)),h:2.6,slab:.15,rails:!1,hex:o.house}),n.box("paint",o.house,d*.72,.2,p*.5,0,x-.1,h-p*.1,{bottom:!0}));const m=Ve(n,{w:d*.68,l:p*.46,y:x,z:h-p*.1,h:2.6*a,sill:.7*a,mullion:1.15*a,hex:o.house,roofHex:st});n.box("paint",st,.4*a,4.6*a,.5*a,0,m,h,{tw:.5,td:.5}),n.box("paint",st,2.6*a,.1,.2,0,m+2.9*a,h,{bottom:!0}),n.radar(0,m+1.5*a,h-.8*a,1.9*a);for(let b=0;b<4;b+=1)n.lamp(16774096,0,m+(2.4+b*.6)*a,h-.3*a,.1*a);for(const b of[-1,1]){n.cyl("paint",12858922,.16*a,.16*a,.7*a,b*d*.26,m,h-p*.26,{seg:8}),n.bar("paint",12858922,[b*d*.26,m+.8*a,h-p*.24],[b*d*.28,m+1.3*a,h-p*.4],.11*a,8);const y=h+p*.32;nn(n,{x:b*d*.34,y:f+2.4*a,z:y,w:1.15*a,l:1.9*a,h:3.3*a,hex:o.stack,band:o.stack===hi?he:st,pipes:1,square:.7}),n.rail(l.edge(b,t*.12,-t*.3,{inset:.35,lift:-.02,steps:8}),.35)}const g=-t*.35,_=l.deckY(g);Pn(n,0,_,g,1.05*a,4151883),n.cyl("paint",13222312,.75*a,.75*a,1.5*a,.75*a,_+1*a,g,{rz:Math.PI/2,seg:14});for(const b of[-1,1])n.box("paint",be,.4*a,1.8*a,.5*a,b*.8*a,l.deckY(-t*.43),-t*.43);n.box("paint",be,2.4*a,.4*a,.4*a,0,l.deckY(-t*.43)+1.2*a,-t*.43,{bottom:!0}),Pn(n,0,c,t*.2,1.1*a,4151883),n.box("paint",be,.6*a,1.5*a,.6*a,0,c,t*.3),n.cyl("paint",be,.12*a,.12*a,2.2*a,1.1*a,c+1.35*a,t*.3,{rz:Math.PI/2,seg:8});for(const b of[-1,1])di(n,b*e*.34,c,t*.38,.6*a);const v=l.zBow(l.topY(-t/2)),M=l.zStern(l.topY(t/2)),S={bow:{bitt:[0,l.deckY(-t*.43)+1.6*a,-t*.43],rail:[0,l.topY(-t/2)+.12,v-.1]},stern:{bitt:[0,c+1.35*a,t*.3],rail:[0,l.topY(t/2)+.12,M+.1]}};return{hull:l,tow:S,nameH:[c*.9+.5*a,c*.9+1.25*a],nameZ:.17}}function s1(n,{L:t,B:e,T:i}){const r=ci(n,[12731935,1851750,10366759,2515279]),s=ct(1.4+t*.018,2,3.4),o=5,a=Se(n,{L:t,B:e,T:i,topside:r,deck:[[0,s],[.6,s],[.63,s+o],[1,s+o+1.4]],bulwark:[[.57,.9],[.63,.2],[.8,1.1]],rake:t*.045,entry:[.32,.22],nose:[1.25,1.8],transom:[.85,.95],counter:1,run:.12,deckHex:yr,bootTop:.6,stripe:{hex:st,h:.35,drop:.35}}),c=-t*.09,l=t/2-1.5;n.box("teak",13022364,e*.78,.12,l-c,0,s,(c+l)/2);for(const d of[-1,1])n.box("paint",r,.7,2.6,l-c-4,d*e*.42,s,(c+l)/2-2);if(!n.lite)for(let d=0;d<9;d+=1){const p=ht(c+5,l-8,n.rand()),x=(n.rand()-.5)*e*.5;n.rand()<.6?n.box("box",ci(n,[2842506,11944748,14262843,10134952]),2.4,2.5,5.8,x,s+.12,p,{ry:n.rand()<.5?0:Math.PI/2}):n.cyl("paint",ci(n,[st,14262843]),1.1,1.1,2.6,x,s+.12,p,{seg:16})}const u=-t*.235,h=s+o;let f=Ue(n,{w:e*.86,l:t*.2,y:h,z:u,n:2,slab:.4,frontStep:1.6});f=Ve(n,{w:e*.68,l:t*.11,y:f,z:u+t*.02,wing:e*.86,wingL:2.4,h:3}),en(n,{y:f,z:u+1,h:7});for(const d of[-1,1])nn(n,{x:d*e*.36,y:h,z:u+t*.125,w:1.9,l:3.2,h:6.5,hex:r,band:st,pipes:2}),mi(n,d*e*.44,h+2.9,u+t*.02,5.6);return fi(n,{x:e*.38,y:s,z:1,h:5,jib:12,r:.55,dir:1,hex:he}),$e(n,a,{s:.6,foremast:!1,rails:!1}),{hull:a}}function o1(n,{L:t,B:e,T:i}){const r=ci(n,[[1855356,st],[2315839,st],[10629927,st],[1780280,Ha],[14672607,2779792]]),s=t/30,o=ct(.9+t*.03,1.2,4),a=Se(n,{L:t,B:e,T:i,topside:r[0],deck:[[0,o],[.55,o],[.63,o+1.7*s],[1,o+3.1*s]],bulwark:[[0,.8*s],[.5,.9*s],[.66,.7*s],[1,1*s]],rake:t*.09,entry:[.36,.28],nose:[1.15,1.6],transom:[.7,.88],counter:.7,deckHex:6123366,bootTop:.4,stripe:{hex:r[1],h:.18*s,drop:.35*s},trim:{hex:r[1],w:.24}}),c=-t*.17,l=o+1.7*s,u=e*.7,h=t*.24;n.box("paint",st,u,2.4*s,h,0,l-.1,c);for(const g of[-1,1])n.panes(g*u/2,l+1*s,c,h,.55*s,.55*s,1.5*s,g<0?"-x":"x");n.box("paint",st,u+.7,.14,h+.7,0,l+2.3*s,c,{bottom:!0}),n.railBox(u+.6,h+.6,0,l+2.44*s,c,.95);const f=l+2.44*s,d=Ve(n,{w:u*.8,l:h*.55,y:f,z:c-h*.1,h:2.5*s,sill:.95*s,mullion:1*s});en(n,{y:d,z:c,h:5.4*s,w:.6*s,radar:2.2*s,domes:t>28}),nn(n,{x:u*.3,y:l+2.4*s,z:c+h*.34,w:1.1*s,l:1.6*s,h:2.9*s,hex:r[0],band:r[1],pipes:1});const p=t*.43,x=e*.74,m=6.2*s;for(const g of[-1,1])n.box("paint",he,.5*s,m,.65*s,g*x/2,o,p),n.bar("paint",he,[g*x/2,o+m*.95,p],[g*x/2,o,p-3.4*s],.15*s),n.bar("paint",be,[g*x*.36,o+m,p],[g*x*.42,o+m*.45,t/2+.2],.03,3),n.box("paint",8014380,.2*s,2*s,1.4*s,g*(e*.47),o+.4,t*.46),n.bar("paint",be,[g*.5,o+1.4*s,t*.08],[g*x*.36,o+m,p],.025,3),n.bar("paint",he,[g*e*.44,o+.9*s,c+h*.62],[g*e*.6,o+11.4*s,c+h*.95],.12*s,6),n.bar("paint",be,[g*e*.6,o+11.4*s,c+h*.95],[0,d+5.2*s,c],.03,3),n.rail(a.edge(g,t*.1,-t/2+t*.04,{inset:.15,steps:14}),.55);n.box("paint",he,x+.6*s,.6*s,.7*s,0,o+m,p,{bottom:!0});for(const[g,_]of[[t*.29,3112810],[t*.36,2910870]]){n.cyl("net",_,.85*s,.85*s,e*.46,e*.23,o+1.25*s,g,{rz:Math.PI/2,seg:18});for(const v of[-1,1])n.cyl("paint",Yn,1.15*s,1.15*s,.1*s,v*e*.235+.05*s,o+1.25*s,g,{rz:Math.PI/2,seg:18})}Pn(n,0,o,t*.08,1*s,5073754);for(let g=0;g<10&&!n.lite;g+=1)n.box("paint",ci(n,[3110824,14251823,st]),.8*s,.42*s,.55*s,e*(g%2?.3:-.3),o+.42*s*Math.floor(g/4),t*(.13+g%4*.025));for(let g=0;g<6;g+=1)n.ball("gloss",14711592,.24*s,-e*.3+g*.2*s,o+.3*s,t*.24+g%2*.3*s);return{hull:a,nameZ:.1,nameH:[o*.62+.9*s,o*.62+1.75*s]}}const bi=8358802,Us=7042685;function a1(n,{L:t,B:e,T:i}){const r=ct(2.2+t*.026,3.6,7.2),s=t/150,o=Se(n,{L:t,B:e,T:i,topside:bi,deck:[[0,r],[.2,r],[.24,r+.6*s],[1,r+3.4*s]],bulwark:[[.93,0],[.97,.5]],rake:t*.075,rakePow:1.05,entry:[.46,.4],nose:[1,1.3],transom:[.72,.86],counter:.4,deckHex:5529188,bootTop:.5,boot:1777184,bottom:7285284,trim:{hex:Us,w:.1}}),a=(_,v,M,S,b,y={})=>n.box("paint",y.hex||bi,_,v,M,y.x||0,S,b,{tw:y.tw??.88,td:y.td??.9,sz:y.sz??0,shade:.9}),c=r+.7*s,l=e*.84;a(l,6*s,t*.2,c,-t*.115,{td:.88}),a(l*.86,5*s,t*.115,c+6*s,-t*.13,{td:.8,sz:.6});const u=c+9*s,h=-t*.13-t*.0575*.93;n.box("glass",16777215,l*.804,1.15*s,t*.1035,0,u,-t*.13+.36,{tw:.972,td:.955,shade:1});for(let _=0;_<=10;_+=1)n.box("paint",bi,.18*s,1.17*s,t*.1042,ht(-1,1,_/10)*l*.385,u,-t*.13+.36,{shade:1,td:.955});n.eye=[0,u+.9*s,h-1.4*s];for(const _ of[-1,1])n.box("paint",9411490,.2,3.4*s,3.4*s,_*l*.39,c+6.4*s,-t*.152,{ry:0,rz:_*.1}),a(3.2*s,2.2*s,5*s,u-1.2*s,-t*.13,{x:_*l*.44,tw:.9});const f=c+11*s,d=-t*.115;a(4.6*s,11*s,4.6*s,f,d,{tw:.35,td:.35});for(const[_,v]of[[.45,9],[.7,7],[.92,4.4]])n.box("paint",bi,v*s,.18*s,.4*s,0,f+11*s*_,d,{bottom:!0});n.radar(0,f+4.6*s,d-2.6*s,3*s,2.6),n.radar(0,f+11*s,d,5*s,1.6);for(const _ of[-1,1])for(const v of[3,4.3])n.bar("paint",11187128,[_*v*s,f+5*s,d],[_*v*s,f+8.6*s,d],.045*s,4);a(l*.7,4.6*s,t*.24,c,t*.1,{td:.94});for(const _ of[t*.03,t*.145]){a(5.6*s,5*s,8*s,c+4.6*s,_,{tw:.76,td:.78,sz:.5*s}),n.box("paint",2304043,3.8*s,1*s,5.4*s,0,c+9.6*s,_+.5*s,{tw:.92,td:.92});for(const v of[-1.4,1.4])n.cyl("paint",1382426,.6*s,.6*s,.7*s,0,c+10.6*s,_+(.5+v)*s,{seg:10});n.stack(0,c+11.6*s,_+.5*s,.9*s)}a(2.6*s,7*s,2.6*s,c+4.6*s,t*.088,{tw:.4,td:.4}),n.radar(0,c+11.6*s,t*.088,3.4*s,2);for(const _ of[-1,1]){Er(n,_*e*.36,r+1.4*s,t*.07,7*s,2830387,bi),n.bar("paint",bi,[_*e*.3,r+.6*s,t*.09],[_*e*.36,r+5*s,t*.09],.16*s);for(const v of[0,1])for(const M of[0,1])n.cyl("paint",9411490,.38*s,.38*s,5*s,_*(1.6+0*v)*s,c+(5+M*.8)*s,t*(.0885+.0065*v)-6*s,{rz:_*1.25,seg:10})}a(l*.92,6*s,t*.09,c,t*.245,{td:.97});for(const _ of[-1,1])n.pane(_*l*.2,c+.2,t*.29,l*.3,4.4*s,"z",{mat:"paint",hex:6055789});n.cyl("paint",Us,.9*s,.9*s,.8*s,0,c+6*s,t*.245,{seg:14}),n.cyl("paint",15133162,.6*s,.6*s,1.5*s,0,c+7.3*s,t*.245,{seg:14}),n.ball("paint",15133162,.6*s,0,c+8.8*s,t*.245),n.bar("paint",be,[0,c+7.4*s,t*.245],[0,c+7.8*s,t*.245+2*s],.12*s),Ju(n,0,r+.05,t*.4,Math.min(e*.36,t*.065));for(const _ of[-1,1])n.rail(o.edge(_,t*.3,-t/2+t*.02,{inset:.2,steps:30}),1,"rail",11450300),n.sheet("net",4871257,(v,M)=>{const S=ht(t*.49,t*.31,v);return[_*(o.half(S,r)+M*1.4*s),r-.1+M*.15,S]},8,1,{flip:_<0,uv:v=>[v[0],v[2]]});const p=-t*.255,x=o.deckY(p);n.box("paint",6253168,8*s,.7*s,7*s,0,x-.1,p);for(let _=0;_<8&&!n.lite;_+=1)for(let v=0;v<4;v+=1)n.box("paint",8818580,.78*s,.07,1.35*s,(_-3.5)*.94*s,x+.6*s,p+(v-1.5)*1.6*s,{shade:1});const m=-t*.33,g=o.deckY(m);return n.cyl("paint",Us,2.1*s,2.1*s,.5*s,0,g,m,{seg:20}),n.box("paint",bi,3.4*s,2.7*s,4.6*s,0,g+.5*s,m,{tw:.62,td:.6,sz:.5*s}),n.bar("paint",6253168,[0,g+1.9*s,m-1.4*s],[0,g+2.6*s,m-8.4*s],.16*s,8),$e(n,o,{s:.7*s+.2,foremast:!1,rails:!1,anchorH:r*.9}),{hull:o,nameZ:.8,nameH:[r*.52,r*.8],flagS:1}}function Ju(n,t,e,i,r){n.sheet("paint",15330540,(o,a)=>{const c=o*Math.PI*2,l=r*(.94+a*.06);return[t+Math.cos(c)*l,e,i+Math.sin(c)*l]},40,1,{flip:!1});const s=r*.13;for(const[o,a,c]of[[-.28,s,r*.9],[.28,s,r*.9],[0,r*.5,s]])n.box("paint",15330540,a,.02,c,t+o*r,e,i,{shade:1})}function c1(n,{L:t,B:e,T:i,v:r}){const s=/usa/i.test((r==null?void 0:r.flag)||""),o=t/80,a=ct(1.4+t*.03,2,4.6),c=s?12727079:ci(n,[1854080,12727079,1854080]),l=s||n.rand()<.7?st:2047070,u=Se(n,{L:t,B:e,T:i,topside:l,deck:[[0,a],[.3,a],[.36,a+1*o],[1,a+3.2*o]],bulwark:[[.3,0],[.6,.6*o],[1,1*o]],rake:t*.08,entry:[.42,.34],nose:[1.02,1.4],transom:[.76,.88],counter:.4,deckHex:6121840,bootTop:.4,boot:1777184,trim:{hex:l,w:.12}});for(const _ of[-1,1])for(const[v,M,S]of[[-.22,.032,c],[-.182,.008,s?1854080:c]])n.sheet("paint",S,(b,y)=>{const T=ht(.45,u.topY(t*v)-.05,y),E=t*v+(b-.5)*t*M-(y-.5)*a*1.1;return[_*(u.half(E,T)+.03),T,E]},2,12,{flip:_>0});if(s&&t>40)for(const _ of[-1,1]){const v=t*.06,M=a*.42;n.names.push({text:"U.S. COAST GUARD",x:_*(u.half(v,M+1)+.12),y:M,z:v,h:a*.28,side:_,light:!1})}const h=-t*.1,f=u.deckY(h);let d=Ue(n,{w:e*.76,l:t*.28,y:f-.2,z:h,n:1,h:2.7*ct(o,.75,1.2),slab:.3,pitch:2.4});t>50&&(d=Ue(n,{w:e*.66,l:t*.2,y:d,z:h-t*.02,n:1,h:2.6,slab:.3})),d=Ve(n,{w:e*.58,l:t*.09+1,y:d,z:h-t*.05,wing:e*.84,wingL:1.8,h:2.7}),en(n,{y:d,z:h-t*.015,h:8*ct(o,.6,1.2),w:.8*ct(o,.6,1.2),radar:2.6});const p=f+2.5*ct(o,.75,1.2);nn(n,{y:p,z:h+t*.115,w:3*ct(o,.55,1.3),l:4.6*ct(o,.55,1.3),h:5.6*ct(o,.55,1.3),hex:s?he:st,band:s?null:c,pipes:2});const x=-t*.33,m=u.deckY(x),g=ct(o,.5,1.1);n.cyl("paint",Us,1.3*g,1.3*g,.4*g,0,m,x,{seg:16}),n.box("paint",14080731,2*g,1.7*g,2.8*g,0,m+.4*g,x,{tw:.66,td:.66}),n.bar("paint",be,[0,m+1.3*g,x-1*g],[0,m+1.7*g,x-4.6*g],.09*g,8);for(const _ of[-1,1])Er(n,_*e*.36,f+.9*o,h+t*.16,ct(t*.08,3.6,7),14248223,14248223),n.rail(u.edge(_,t/2-.3,-t/2+t*.02,{inset:.15,steps:28}),1);return t>50?Ju(n,0,a+.05,t*.34,e*.36):fi(n,{y:a,z:t*.24,h:2.4,jib:6,r:.3,dir:1}),$e(n,u,{s:.6*ct(o,.6,1.1),foremast:!1,rails:!1}),{hull:u,nameZ:s?.78:.62,nameH:[a*.5,a*.82]}}const l1={pilot:{hull:1780282,house:gn,deck:5595754,text:"PILOT"},rescue:{hull:1851258,house:14833436,deck:13093834,text:"RESCUE"},patrol:{hull:1850472,house:st,deck:5595754,text:"PATROL"},workboat:{hull:2304044,house:14725178,deck:7174770,text:null}};function Ur(n,{L:t,B:e,T:i,livery:r}){const s=l1[r],o=t/16,a=ct(.65+t*.04,.8,2.2),c=Se(n,{L:t,B:e,T:i,topside:s.hull,mat:"gloss",deck:[[0,a],[.4,a],[1,a*1.5]],bulwark:.08,rake:t*.12,entry:[.42,.36],nose:[1.05,1.5],transom:[.84,.88],counter:.1,run:.3,deckHex:s.deck,bootTop:.12*o,boot:r==="rescue"?13187628:st,bottom:8006693,trim:{hex:be,w:.1}});for(const m of[-1,1])n.sheet("paint",r==="rescue"?13187628:1513755,(g,_)=>{const v=ht(t/2,-t/2+.05,g),M=c.topY(v)-.16*o,S=_*Math.PI*2;return[m*(c.half(v,M)+.02+Math.cos(S)*.13*o),M+Math.sin(S)*.15*o,v]},26,7,{flip:m>0});const l=r==="workboat",u=l?-t*.16:-t*.02,h=e*.6,f=t*(l?.24:.36),d=c.deckY(u)-.05;n.box("gloss",s.house,h*1.06,.75*o,f*1.36,0,d,u-f*.1,{tw:.94,td:.9,shade:.92});const p=Ve(n,{w:h,l:f,y:d+.65*o,z:u,h:2.05*o,sill:.6*o,mullion:.95*o,hex:s.house,roofHex:l?s.house:st});n.eye=[0,d+1.95*o,u-f/2-.35*o];const x=u+f*.3;for(const m of[-1,1])n.bar("paint",st,[m*h*.34,p,x+.3*o],[m*h*.2,p+1.2*o,x],.05*o,6);n.box("paint",st,h*.56,.08*o,.4*o,0,p+1.2*o,x,{bottom:!0}),n.radar(0,p+1.25*o,x,1.2*o,3),n.bar("paint",13225939,[h*.24,p+1.2*o,x],[h*.26,p+3.6*o,x+.5*o],.018*o,4),n.lamp(r==="patrol"||r==="rescue"?2780159:16774096,0,p+2*o,x,.12*o);for(const m of[-1,1])n.rail(c.edge(m,l?t*.02:t*.46,-t/2+t*.03,{inset:.12*o,steps:20}),.85*ct(o,.7,1.3),"rail",r==="pilot"?15775020:15330800),n.stack(m*e*.28,.35*o,t/2+.05,.1*o),n.cyl("paint",be,.09*o,.09*o,.2*o,m*e*.28,.35*o,t/2-.12*o,{rx:Math.PI/2,seg:8}),l&&Ku(n,c,m,[.42,.34,.26,-.27].map(g=>g*t),a*.7,.36*o);if(l?(fi(n,{x:-e*.22,y:a,z:t*.08,h:1.8*o,jib:4.6*o,r:.24*o,dir:1,hex:14725178,up:.14}),Pn(n,.4*o,a,t*.1,.42*o),n.box("paint",ci(n,[2842506,11944748]),1.3*o,.8*o,1.6*o,e*.16,a,t*.32),di(n,0,c.deckY(-t*.4),-t*.4,.4*o)):r==="rescue"?(n.box("gloss",gn,e*.3,.5*o,t*.12,0,a,t*.33),n.bar("metal",14278112,[-e*.3,a,t*.46],[-e*.3,a+1.3*o,t*.46],.04*o),n.bar("metal",14278112,[e*.3,a,t*.46],[e*.3,a+1.3*o,t*.46],.04*o),n.bar("metal",14278112,[-e*.3,a+1.3*o,t*.46],[e*.3,a+1.3*o,t*.46],.04*o)):n.box("gloss",st,e*.34,.55*o,t*.09,0,a,t*.32),s.text)for(const m of[-1,1])n.names.push({text:s.text,x:m*(h*.53+.02),y:d+.36*o,z:u-f*.1,h:.52*o,side:m,light:s.house!==st});return{hull:c,nameZ:l?.3:.5,nameH:[a*.36,a*.78],flagS:.8}}const u1=Object.freeze(Object.defineProperty({__proto__:null,cutter:c1,launch:Ur,supply:s1,trawler:o1,tug:$u,warship:a1},Symbol.toStringTag,{value:"Module"})),Ce=(n,t)=>t[Math.floor(n.rand()*t.length)],h1=[8203042,8203042,9386536,2314878,1851238,10134952,12173762,3107661,12872228,13212219,14211539,5595498,10500146,4161432];function f1(n,{z:t,y:e,rows:i,tiers:r,len:s=12.2}){const l=Array.from({length:i},()=>Math.max(1,r-(n.rand()<.14?1+Math.floor(n.rand()*2):0)));n.rand()<.75&&l.fill(r);for(let u=0;u<i;u+=1){const h=(u-(i-1)/2)*2.52,f=h-2.44/2,d=h+2.44/2,p=t-s/2,x=t+s/2;for(let m=0;m<l[u];m+=1){const g=Ce(n,h1),_=e+m*2.6,v=_+2.6-.05;n.quad("box",g,[f,_,x],[d,_,x],[d,v,x],[f,v,x]),n.quad("box",g,[d,_,p],[f,_,p],[f,v,p],[d,v,p]),m>=(l[u+1]??0)&&n.quad("box",g,[d,_,x],[d,_,p],[d,v,p],[d,v,x]),m>=(l[u-1]??0)&&n.quad("box",g,[f,_,p],[f,_,x],[f,v,x],[f,v,p]),m===l[u]-1&&n.quad("box",g,[f,v,x],[d,v,x],[d,v,p],[f,v,p])}}}const d1=[[/maersk/i,7320009,14272931,7320009],[/^msc /i,2303787,14733216,2303787],[/^ever /i,2059079,2059079,st],[/^cma cgm/i,1847896,1847896,st],[/^one /i,11871087,11871087,st],[/^(cosco|oocl|cscl)/i,2771570,14196794,2771570],[/^hmm|^hyundai/i,1914199,10170154,st],[/^zim/i,3817800,st,2308459],[/express$/i,2303787,13854495,2308459],[/^ym /i,3883078,11611690,st]];function p1(n,{L:t,B:e,T:i,v:r}){const s=d1.find(([C])=>C.test((r==null?void 0:r.name)||"")),o=s?s[1]:Ce(n,[1915996,1587548,1843750,3112855,9187110,2842441]),a=ct(4+t*.032,5,17),c=t>150?3:2,l=Se(n,{L:t,B:e,T:i,topside:o,deck:[[.93,a],[.94,a+c]],bulwark:[[.88,0],[.96,1.6]],rake:t*.035,entry:[.36,.17],nose:[1.05,1.75],transom:[.55,.94],counter:3,deckHex:ai,bootTop:ct(t*.007,.6,2.2)}),u=t>290,h=a+1.7,f=ct(Math.round(e/5.6),3,9),d=u?-t/2+t*.32:t/2-t*.2,p=ct(t*.05,9,14),x=u?t/2-t*.24:d+p/2+ct(t*.024,4,7),m=u?13:ct(t*.045,7,11),g=C=>Math.abs(C-d)<p/2+7.6||Math.abs(C-x)<m/2+7.2,_=14.4,v=[],M=-t/2+t*.075+6,S=t/2-8;for(let C=d-p/2-7.7;C>M;C-=_)g(C)||v.push(C);let b=d+p/2+7.7;for(;b<S&&!(g(b)&&(b=Math.max(b,x+m/2+7.3),b>=S));)g(b)||v.push(b),b+=_;v.forEach(C=>{const L=Math.min(l.half(C-6,a),l.half(C+6,a)),B=ct((C+t/2)/(t*.24),0,1),R=Math.max(3,Math.min(Math.floor((e-.6)/2.52),Math.floor((L*2-.8)/2.52))),I=Math.max(2,Math.round(ht(f*.55,f,B))-(n.rand()<.3?1:0)),N=Math.max(h,l.deckY(C-6)+.6);n.box("paint",ai,R*2.52-1,N-a-.05,12.6,0,a,C),f1(n,{z:C,y:N,rows:R,tiers:I});const X=Math.min(I-1,3)*2.6+1.2,F=C+7.2,H=R*1.26;for(let V=0;V<=R;V+=n.lite?R:1)n.box("paint",Yn,.22,X,.7,-H+V*2.52,N,F);for(let V=1;V*2.6<X;V+=1)n.box("paint",Yn,H*2,.16,.9,0,N+V*2.6,F,{bottom:!0})});const y=Math.ceil((f*2.6+1.7+1.5)/2.75),T=Math.min(e*.6,26);let E=Ue(n,{w:T,l:p,y:a,z:d,n:y,slab:.5});E=Ve(n,{w:T*.92,l:p*.7,y:E,z:d-p*.1,wing:e*.99,wingL:3.4}),en(n,{y:E,z:d,h:9});const w=u?a+f*2.6-2:a+y*2.75-4;n.box("paint",st,e*.4,w-a,m,0,a,x),nn(n,{y:w,z:x,w:ct(e*.22,4,9),l:m*.8,h:ct(t*.035,6,12),hex:s?s[2]:o,band:s?s[3]:Ce(n,[st,14266940,10405846]),pipes:4});for(const C of[-1,1])mi(n,C*(T/2+2.6),a+6,d,8);return $e(n,l,{s:ct(t/170,.7,1.5)}),{hull:l}}function Ga(n,t,{L:e,B:i,D:r,z:s,n:o,w:a=i*.72,l:c=ct(e*.055,8,13),stack:l,band:u,wing:h=i,hex:f=st,radar:d}){let p=Ue(n,{w:a,l:c,y:r,z:s,n:o,frontStep:0,hex:f});p=Ve(n,{w:a*.7,l:c*.62,y:p,z:s-c*.16,wing:h,wingL:Math.min(3.4,c*.3),hex:f}),en(n,{y:p,z:s-c*.05,h:ct(e*.045,5.5,9.5),radar:d});const x=s+c/2+ct(e*.02,2.6,5),m=r+Math.max(1,o-2)*2.75;n.box("paint",f,a*.5,m-r,ct(e*.04,5,9),0,r,x),n.panes(0,r+3.4,x+ct(e*.04,5,9)/2,a*.45,1,1.4,2,"z",{mat:"paint",hex:9082009}),nn(n,{y:m,z:x,w:ct(i*.16,2.2,6),l:ct(e*.032,3.6,7.5),h:ct(e*.036,5,9.5),hex:l,band:u,pipes:3});for(const g of[-1,1])n.box("paint",15198696,1,1,1.8,g*(a/2-.8),r+2.75*2,s+c/2+.6),fi(n,{x:g*(a/2-1.4),y:r+2.75,z:x+3,h:3.2,jib:7,r:.45,dir:1,up:.1});return x}function m1(n,{L:t,B:e,T:i}){const r=Ce(n,[2106666,8071716,2047838,2773317,5726570]),s=ct(2.2+t*.026,3.4,9.5),o=Se(n,{L:t,B:e,T:i,topside:r,deck:[[.93,s],[.937,s+2.6]],bulwark:[[.93,0],[.955,1.1]],rake:t*.022,entry:[.2,.13],nose:[1.55,2],transom:[.45,.86],counter:2.5,deckHex:ai,bootTop:ct(t*.008,.7,2.4)}),a=ct(t*.055,8,13),c=t/2-t*.045-a/2-7,l=t<160?4:t<200?5:t<245?7:9,u=-t/2+t*.085,h=c-a/2-3,f=(h-u)/l,d=t<212,p=Ce(n,[8010285,9411228,4090711,9062964]);for(let m=0;m<l;m+=1){const g=u+f*(m+.5),_=f*(d?.72:.78),v=Math.min(e*.52,o.half(g-_/2,s)*1.35);n.box("paint",ai,v,1.7,_,0,s,g),n.box("paint",p,v+.7,.9,_+.6,0,s+1.7,g,{bottom:!0});for(let M=1;M<8&&!n.lite;M+=1)n.box("paint",p,v+.8,.22,.25,0,s+2.6,g-_/2+M*_/8,{shade:1});n.box("paint",be,v+.8,.05,.3,0,s+2.61,g);for(const M of[-1,1])for(let S=0;S<7&&!n.lite;S+=1)n.box("paint",ai,.7,1.6,.14,M*(v/2+.3),s,g-_/2+(S+.5)*_/7);d&&m<l-1&&fi(n,{y:s,z:g+f/2,h:10.5,jib:Math.min(25,f*.92),hex:he,r:1.35,dir:m===0?1:-1})}const x=Ce(n,[2304302,2047838,10170663,2773317]);return Ga(n,o,{L:t,B:e,D:s,z:c,n:t>230?6:5,stack:x,band:Ce(n,[st,14266940]),wing:e*.98}),Zu(n,s,t/2-5.5,0),$e(n,o,{s:ct(t/180,.7,1.4)}),{hull:o}}function g1(n,t,{L:e,B:i,D:r,lo:s,hi:o,hex:a}){const c=e>150?[-2.6,-1.6,-.6,.6,1.6,2.6]:[-1.2,-.4,.4,1.2],l=(s+o)/2,u=ct(e*.0014,.14,.38);c.forEach(d=>n.bar("paint",12041405,[d,r+1.3,s],[d,r+1.3,o],u,8));const h=e>150?9:6;for(let d=s+2;d<o;d+=h)n.box("paint",a,c[c.length-1]*2+1.6,.3,.3,0,r+.75,d),n.box("paint",a,i*.94,.4,.35,0,r,d,{shade:1});n.box("paint",Yn,1.4,.12,o-s,4.4*ct(i/32,.6,1.2),r+2.3,l,{bottom:!0});const f=4.4*ct(i/32,.6,1.2);for(const d of[-.7,.7])n.rail([[f+d,r+2.42,s],[f+d,r+2.42,o]],1.05);for(let d=s;d<o;d+=10)n.box("paint",Yn,1.2,2.3,.2,f,r,d);for(let d=0;d<6;d+=1){const p=l-5+d*2;n.bar("paint",12041405,[-i*.43,r+1.7,p],[i*.43,r+1.7,p],u*1.1,8);for(const x of[-1,1])n.cyl("paint",d%2?10498342:2973062,u*1.9,u*1.9,.35,x*i*.43,r+1.7,p,{rz:-x*Math.PI/2,seg:10})}for(const d of[-1,1]){n.box("paint",5002071,i*.07,.5,13,d*i*.43,r+.4,l),fi(n,{x:d*i*.2,y:r,z:l+9,h:ct(e*.04,5,9),jib:ct(e*.09,9,18),r:ct(e*.0042,.5,.95),dir:-1,up:.06});const p=e>150?6:5;for(let x=0;x<p;x+=1){const m=ht(s,o,(x+.5)/p);if(Math.abs(m-l)<9)continue;const g=t.half(m,r);n.cyl("paint",a,.8,.8,1,d*g*.55,r,m,{seg:12}),n.cyl("paint",13225421,.18,.18,2.6,d*g*.42,r,m+3,{seg:6}),n.cyl("paint",13225421,.34,.34,.4,d*g*.42,r+2.6,m+3,{seg:8}),n.cyl("paint",a,.4,.4,.7,d*g*.75,r,m-3,{seg:8})}}}function x1(n,{L:t,B:e,T:i}){const r=Ce(n,[1909286,8006178,2111823,2832948]),s=Ce(n,[ai,ai,yr]),o=ct(1.8+t*.023,2.6,9),a=Se(n,{L:t,B:e,T:i,topside:r,deck:[[.935,o],[.942,o+2.4]],bulwark:[[.94,0],[.96,1.1]],rake:t*.02,entry:[.19,.13],nose:[1.6,2],transom:[.45,.85],counter:2.4,deckHex:s,bootTop:ct(t*.007,.5,2)}),c=ct(t*.055,7,13),l=t/2-t*.045-c/2-ct(t*.035,3.5,8);return g1(n,a,{L:t,B:e,D:o,lo:-t/2+t*.085,hi:l-c/2-.5,hex:s}),Ga(n,a,{L:t,B:e,D:o,z:l,n:t>220?6:t>140?5:3,stack:Ce(n,[2304302,2050935,10170663,14212316]),band:Ce(n,[st,14256939,2976928]),wing:e*.98}),t>90&&Zu(n,o,t/2-5.5,0),$e(n,a,{s:ct(t/190,.6,1.4)}),{hull:a}}function _1(n,{L:t,B:e,T:i}){const r=Ce(n,[2049128,2304302,9255468]),s=ct(4+t*.03,5,13),o=8075820,a=Se(n,{L:t,B:e,T:i,topside:r,deck:[[.93,s],[.94,s+2.4]],bulwark:[[.94,0],[.96,1.1]],rake:t*.025,entry:[.26,.15],nose:[1.3,1.9],transom:[.45,.86],counter:2.6,deckHex:o,bootTop:ct(t*.007,.6,2)}),c=ct(t*.055,7,14),l=t/2-t*.05-c/2-ct(t*.035,3.5,8),u=-t/2+t*.1,h=l-c/2-2;if(t>180){const d=(h-u)/4,p=Math.min(e*.42,d*.47);for(let x=0;x<4;x+=1){const m=u+d*(x+.5);n.cyl("paint",st,p*1.03,p*1.03,3.2,0,s,m,{seg:48}),n.ball("gloss",15527660,p,0,s+3.1,m,{seg:48,half:!0,sy:.92}),n.cyl("paint",st,1.6,1.6,2.6,0,s+3+p*.9,m,{seg:12}),x&&n.box("paint",Yn,.4,s+p*.9-2,.4,0,s,m-d/2)}n.box("paint",13225421,2.4,.9,h-u-6,0,s+3.1+p*.92+1.2,(u+h)/2,{bottom:!0});for(const x of[-.9,.9])n.rail([[x,s+5.2+p*.92,u+4],[x,s+5.2+p*.92,h-4]],1.05);for(const x of[-1,1])for(let m=0;m<4;m+=1)n.bar("paint",12896456,[x*e*.45,s+1.6,-4+m*2.6],[0,s+1.6,-4+m*2.6],.3,8)}else{const d=(h-u)/2-3,p=e*.3;for(let x=0;x<2;x+=1){const m=u+(h-u)/2*(x+.5),g=s+p*.72;n.sheet("gloss",15527660,(_,v)=>{const M=-_*Math.PI*2,S=ct(Math.abs(v-.5)*2,0,1),b=S>.82?Math.sqrt(Math.max(0,1-((S-.82)/.18)**2)):1;return[Math.cos(M)*p*b,g+Math.sin(M)*p*b,m+(v-.5)*d]},28,28,{flip:!0});for(const _ of[-.3,.3])n.box("paint",o,p*1.9,p*.5,.6,0,s,m+_*d);n.box("paint",st,2.2,1.6,3,0,g+p-.2,m)}for(const x of[-.5,.2,.9])n.bar("paint",12041405,[x,s+p*1.75+1.2,u],[x,s+p*1.75+1.2,h],.16,6)}return Ga(n,a,{L:t,B:e,D:s,z:l,n:t>180?8:4,stack:15264489,band:r,wing:e*.98}),$e(n,a,{s:ct(t/190,.6,1.3)}),{hull:a}}function v1(n,{L:t,B:e,T:i}){const r=Ce(n,[2379898,2845266,9056040,3753552,13225420]),s=ct(t*.055,7,12),o=ct(t*.13,16,28),a=Se(n,{L:t,B:e,T:i,topside:r,deck:s,bulwark:0,rake:t*.045,entry:[.34,.15],nose:[1.05,1.8],transom:[.6,.98],counter:2,deckHex:yr,bootTop:1.4}),c=Ce(n,[st,Ha,st]),l=-t/2+t*.035,u=t/2-.6,h=(m,g)=>{const _=ct((m-(l+(g-s)*.25))/(t*.12),0,1);return(a.half(u-1,s)+(e/2-a.half(u-1,s))*ct((u-m)/(t*.1),0,1))*(1-(1-_)**2)**.5},f=(m,g)=>ht(u,l+(g-s)*.25,m),d=Array.from({length:41},(m,g)=>1-(1-g/40)**1.7);for(const m of[-1,1]){n.sheet("hull",c,(g,_)=>{const v=ht(s-.05,o,_),M=f(g,v);return[m*h(M,v),v,M]},d,5,{flip:m<0,uv:g=>[g[2],g[1]]});for(let g=0;g<16;g+=1)for(const _ of[o-3.4,o-7])n.box("paint",5858410,.12,.9,2.2,m*(e/2+.02),_,ht(u-t*.12,l+t*.2,g/15))}n.quad("hull",c,[-h(u,s),s,u],[h(u,s),s,u],[h(u,o),o,u],[-h(u,o),o,u]),n.sheet("deck",yr,(m,g)=>{const _=f(m,o);return[ht(-1,1,g)*h(_,o),o,_]},d,[0,.5,1],{flip:!0,uv:m=>[m[0],m[2]]});for(const m of[-1,1])n.rail(Array.from({length:24},(g,_)=>{const v=ht(u,l+t*.06,_/23);return[m*(h(v,o)-.2),o,v]}));n.box("paint",6121582,9,o-s-1,.7,e*.18,s-2,u+.4,{tw:.8});for(let m=0;m<7;m+=1)n.box("paint",8095371,8.6-m*.24,.3,.4,e*.18,s+m*(o-s-3)/7,u+.85);const p=l+t*.13;let x=Ue(n,{w:e*.7,l:t*.09,y:o,z:p+4,n:1});x=Ve(n,{w:e*.62,l:8,y:x,z:p,wing:e,wingL:3.2}),en(n,{y:x,z:p+2,h:7});for(const m of[-1,1])mi(n,m*e*.42,o+.6,p+16,8);nn(n,{x:-e*.25,y:o,z:t*.3,w:5,l:9,h:8,hex:r,band:st});for(let m=0;m<9;m+=1)for(const g of[-1,1])n.cyl("paint",st,.9,.9,1.8,g*e*.32,o,ht(-t*.18,t*.42,m/8)+g,{seg:10});return $e(n,a,{foremast:!1,rails:!1,s:.9}),{hull:a,nameH:[s*.5,s*.86]}}function Qu(n,{L:t,B:e,T:i,dredger:r=!1}){const s=Ce(n,[2180715,2304044,8006436,2906953,5069411]),o=ct(1.2+t*.02,1.8,4.5),a=Se(n,{L:t,B:e,T:i,topside:s,deck:[[0,o+1.6],[.16,o+1.6],[.17,o],[.86,o],[.875,o+2.4],[1,o+3]],bulwark:[[.16,.9],[.5,.9],[.9,1]],rake:t*.035,entry:[.24,.17],nose:[1.35,1.8],transom:[.5,.9],counter:1.4,deckHex:r?ai:yr,bootTop:.6}),c=-t/2+t*.15,l=t/2-t*.23,u=e*.76;if(r){for(const v of[-1,1])n.box("paint",12159546,.5,2.6,l-c,v*u/2,o,(c+l)/2);for(const v of[c,l])n.box("paint",12159546,u,2.6,.5,0,o,v);n.box("paint",9139536,u-.6,.5,l-c-.6,0,o+1,(c+l)/2);for(let v=1;v<6;v+=1)n.box("paint",12159546,u,.5,.6,0,o+2.6-.4,ht(c,l,v/6),{bottom:!0});ha(n,12159546,[0,o+2.6,c],[0,o+2.6,l],2,1.6);const g=e/2+.5,_=ht(c,l,.34);n.bar("paint",10104613,[g,o+1.8,l],[g,o+1.4,_],.5,10),n.box("paint",be,2,1.2,3,g,o+.6,_-1);for(const v of[.06,.5,.95]){const M=ht(_,l,v);n.bar("paint",he,[e/2-1.6,o,M],[e/2-.6,o+5.2,M],.24),n.bar("paint",he,[e/2-.6,o+5.2,M],[g,o+5.2,M],.2),n.bar("paint",be,[g,o+5.2,M],[g,o+1.8,M],.05,3)}}else{const m=Ce(n,[10134431,4090711,5533823]);n.box("paint",9213588,u,2,l-c,0,o,(c+l)/2);const g=Math.round((l-c)/6.2);for(let _=0;_<g;_+=1){const v=ht(c,l,(_+.5)/g);n.box("paint",m,u+.5,.65,(l-c)/g-.16,0,o+2,v,{bottom:!0})}for(const _ of[-1,1])for(let v=0;v<g*2&&!n.lite;v+=1)n.box("paint",8226694,.35,1.9,.16,_*(u/2+.16),o,ht(c,l,(v+.5)/(g*2)));ha(n,he,[-e*.36,o+2.7,l-3],[e*.36,o+2.7,l-3],1.4,1.2)}const h=o+1.6,f=t*.1,d=t/2-t*.155,p=t>100?3:2;let x=Ue(n,{w:e*.72,l:f,y:h,z:d,n:p,h:2.6,pitch:2.1,slab:.35});return x=Ve(n,{w:e*.56,l:f*.62,y:x,z:d-f*.14,wing:e*.9,wingL:2.2}),en(n,{y:x,z:d,h:5,w:.65,radar:2.4}),n.box("paint",st,e*.34,4.4,f*.5,0,h,d+f*.72),nn(n,{y:h+4.4,z:d+f*.72,w:ct(e*.17,1.6,3),l:f*.42,h:4,hex:s,band:Ce(n,[st,14266940]),pipes:2}),mi(n,e*.4,h+1.6,d+f*.9,5.4),$e(n,a,{s:.6,anchorH:o+1.6}),{hull:a}}function th(n,{L:t,B:e,T:i,tank:r=!1}){const s=Ce(n,[2375772,2040871,7285285,2772292,3233133]),o=1.25,a=Se(n,{L:t,B:e,T:i,topside:s,deck:[[0,o+.5],[.12,o+.35],[.2,o],[.9,o],[1,o+1.3]],bulwark:[[.93,0],[.965,.9]],rake:t*.018,entry:[.1,.07],nose:[1.9,2.2],transom:[.75,.86],counter:.6,run:.12,deckHex:r?6056560:5003861,bootTop:.3,stripe:{hex:st,h:.16,drop:.16}}),c=-t/2+t*.09,l=t/2-Math.max(17,t*.18),u=e-2.2,h=(c+l)/2;if(r){n.box("paint",9279644,u*.94,.9,l-c,0,o,h);for(const m of[-1,-.4,.4,1])n.bar("metal",13159887,[m,o+1.35,c+1],[m,o+1.35,l],.12,6);for(const m of[-1,1])for(let g=0;g<8;g+=1)n.cyl("paint",12174021,.45,.45,.8,m*u*.3,o+.9,ht(c+4,l-4,g/7),{seg:10}),n.cyl("paint",13817816,.1,.1,1.8,m*u*.18,o+.9,ht(c+6,l-6,g/7),{seg:6});for(const m of[-e*.4,e*.4])n.bar("metal",13159887,[m,o+1.4,h+2],[0,o+1.4,h+2],.13,6);fi(n,{x:0,y:o+.9,z:h+6,h:2.4,jib:7,r:.35,dir:-1})}else{for(const g of[-1,1])n.box("paint",s,.2,1.25,l-c,g*u/2,o,h);for(const g of[c,l])n.box("paint",s,u,1.25,.2,0,o,g);const m=Math.round((l-c)/6);for(let g=0;g<m;g+=1){const _=ht(c,l,g/m)+.05,v=ht(c,l,(g+1)/m)-.05,M=g%2?.12:0;n.sheet("paint",g%2?11976385:11121334,(S,b)=>[ht(-1,1,b)*(u/2+.12),o+1.2+M+Math.cos((b-.5)*2.6)*.62,ht(v,_,S)],1,8,{flip:!0});for(const[S,b]of[[_,!1],[v,!0]])n.sheet("paint",9279387,(y,T)=>[ht(-1,1,y)*(u/2+.12),o+1.2+T*(M+Math.cos((y-.5)*2.6)*.62),S],8,1,{flip:!b})}}const f=o+.4,d=Math.min(12,t*.13),p=t/2-d/2-3.2;n.box("paint",st,e*.78,1.9,d,0,f,p);for(const m of[-1,1])n.panes(m*e*.39,f+.8,p,d,1.3,.75,2.1,m<0?"-x":"x");n.panes(0,f+.8,p+d/2,e*.76,1.2,.75,2,"z"),n.box("paint",10332075,e*.84,.14,d+.6,0,f+1.9,p,{bottom:!0});const x=Ve(n,{w:e*.42,l:3.6,y:f+1.9,z:p-d/2+.4,h:2.5,sill:.85});if(n.radar(0,x,p-d/2-.4,2.2),n.bar("paint",st,[0,x,p-d/2+1],[0,x+3,p-d/2+1],.06),t>60){const m=Ce(n,[10170154,3231854,12830922,2830130]),g=f+2.04,_=p+d*.24;n.box("gloss",m,1.8,.55,4.3,-1,g+.3,_,{shade:1}),n.box("glass",16777215,1.6,.5,2.3,-1,g+.85,_+.1,{tw:.82,td:.7,shade:1}),n.box("gloss",m,1.3,.06,1.5,-1,g+1.33,_+.1);for(const v of[-.85,.85])for(const M of[-1.35,1.35])n.cyl("paint",hi,.32,.32,.2,-1+v+.1,g+.32,_+M,{rz:Math.PI/2,seg:12});fi(n,{x:e*.3,y:g,z:_+1,h:1.6,jib:6,r:.22,dir:-1})}for(const m of[-1,1])n.cyl("paint",be,.22,.2,1.7,m*e*.26,f+1.9,t/2-2.6,{seg:8}),n.stack(m*e*.26,f+3.7,t/2-2.6,.22),di(n,m*e*.42,a.deckY(c),c-1.5,.5);return Pn(n,0,a.deckY(-t/2+5),-t/2+5,.55),n.bar("paint",st,[0,a.deckY(-t/2+3),-t/2+3],[0,6,-t/2+3],.08),{hull:a,nameZ:.11,nameH:[.38,1.12]}}function Va(n,{L:t,B:e,T:i,D:r,c:s}){const o=ct(t*.125,18,32)/t,a=ct(t*.0125,2,3.6),c=s.fc==="step"?[[0,r],[1-o,r],[1-o*.86,r+a],[1,r+a+.7]]:s.fc==="swept"?[[0,r],[1-o*1.25,r],[1-o*.45,r+a*.75],[1,r+a]]:[[0,r],[.92,r],[1,r+1.6]],l=Se(n,{L:t,B:e,T:i,topside:s.topside,deckHex:7615530,deck:c,bulwark:[[.95,0],[.97,1.1]],rake:t*.008,entry:[.1,.075],nose:[1.7,1.95],transom:[.6,.85],counter:1.5,run:.14,bootTop:.9,bottom:7219747}),u=f=>l.topAt(f),h=26;if(s.bow&&l.paint(s.bow,(f,d)=>{const p=ht(1-o*.98,1,f);return[p,ht(.95,u(p)+.02,d)]},h,8),s.slash){const[f,d]=s.slash,p=(x,m,g)=>l.paint(x,(_,v)=>{const M=ht(m,g,_),S=ht(.95,u(Math.min(1,M)),v);return[Math.min(.998,M+S*.5/t),S]},14,8);p(d,1-38/t,1-18/t),p(f,1-18/t,1-12.5/t)}if(s.sheer){const f=1-o*(s.fc==="swept"?1.2:.98);l.paint(s.sheer,(d,p)=>{const x=ht(f,1,d),m=u(x);return[x,ht(Math.max(r-.5,m-ht(.5,a*.8+.6,Math.min(1,d*2.4))),m+.02,p)]},h,3),l.paint(s.sheer,(d,p)=>[ht(0,.1,d),ht(r-.8,r+.02,p)],12,2)}return l}function Wa(n,{lo:t,hi:e,w:i,D:r,hex:s}){const o=Math.round((e-t)/7.3);for(let c=0;c<o;c+=1){const l=ht(t,e,(c+.5)/o);if(n.box("paint",6040613,i,.65,3.5,0,r,l),n.box("paint",s,i+.3,.22,3.8,0,r+.65,l,{bottom:!0}),!n.lite)for(let u=1;u<9;u+=1)n.box("paint",s,.12,.1,3.8,ht(-i/2,i/2,u/9),r+.87,l)}const a=ht(t,e,.16);for(const c of[-1,1])for(const l of[-1.6,1.6])n.box("paint",he,.4,3.6,.4,c*(i/2+1),r,a+l);for(const c of[-1.6,1.6])n.box("paint",he,i+2.6,.6,.5,0,r+3.4,a+c,{bottom:!0});n.box("paint",he,1.8,1.4,2.6,-i*.2,r+3.9,a)}function eh(n,t){const e=ya(t);return e!=null&&e.fleet?ru[e.fleet]:/canada/i.test((t==null?void 0:t.flag)||"")?Ce(n,[{topside:8268324,stack:2304043,bands:[],fc:"step",sheer:st},{topside:2304043,stack:2304043,bands:[],fc:"step",sheer:st}]):Ce(n,[{topside:7285540,stack:2237994,bands:[],fc:"step"},{topside:2369837,stack:2369837,bands:[],fc:"swept",sheer:st}])}function Ls(n,t,e){nn(n,{...e,hex:t.stack,band:null});const i=e.rake??.12,r=.86,s=e.square??.55;[...t.bands,...t.cap?[[t.cap,.87,hi]]:[]].forEach(([o,a,c])=>n.sheet("paint",c,(l,u)=>{const h=ht(o,a,u),f=-l*Math.PI*2,d=ht(1,r,h),p=x=>Math.sign(x)*Math.abs(x)**s;return[(e.x||0)+p(Math.cos(f))*(e.w/2*d+.04),e.y+h*e.h,e.z+p(Math.sin(f))*(e.l/2*d+.04)+h*e.h*i]},n.lite?12:32,1))}function ka(n,{D:t,z:e,len:i,w:r,hex:s,swing:o=0}){const a=t+4.2,c=!!o,l=c?i*.13:0;if(n.box("paint",st,5,8.6,5,0,t,e,{tw:.6,td:.7}),n.at(0,0,e,()=>{ha(n,s,[0,a+.6,0],[0,a+l,-i],r,r*.86,.16),n.quad("paint",3422781,[-.9,a+1.3,0],[.9,a+1.3,0],[.9,a+l+1.3,-i],[-.9,a+l+1.3,-i]),n.quad("paint",3422781,[-.9,a+1.2,0],[-.9,a+l+1.2,-i],[.9,a+l+1.2,-i],[.9,a+1.2,0]),n.box("paint",s,r+.6,2,2.6,0,a+l-.2,-i,{bottom:!0});for(const u of[-1,1])n.bar("paint",be,[u*1.2,t+8.6,0],[u*1.2,a+l*.62+2.8,-i*.62],.05,3)},-o),!c){for(const u of[-1,1])n.box("paint",Yn,.6,a-t,.6,u*1.7,t,e-i*.86);n.box("paint",Yn,4.4,.5,.8,0,a-.5,e-i*.86,{bottom:!0})}}function nh(n,{L:t,B:e,T:i,v:r,swing:s=0,gear:o=!0}){const a=eh(n,r),c=ct(3+t*.0165,5,8.2),l=t>280,u=Va(n,{L:t,B:e,T:i,D:c,c:a}),h=ct(t*.06,13,19),f=t/2-t*.03-h/2-9,d=f-h/2-(o?10:4),p=-t/2+ct(t*.14,22,40);Wa(n,{lo:p,hi:d,w:e*.62,D:c,hex:9059118}),o&&ka(n,{D:c,z:f-h/2-3,len:Math.min(78,t*.28),w:3,hex:a.boom??14277850,swing:s});let x=Ue(n,{w:e*.84,l:h,y:c,z:f,n:l?3:2,h:2.9});x=Ue(n,{w:e*(l?.76:.62),l:h*.72,y:x,z:f-h*.1,n:2,h:2.8}),x=Ve(n,{w:e*(l?.62:.4),l:6.4,y:x,z:f-h*.2,wing:e*.98,wingL:2.8}),en(n,{y:x,z:f-h*.1,h:7});const m=f+h/2+2.4;if(n.box("paint",st,e*(l?.72:.5),7,8,0,c,m),a.twin==="wide"&&l)for(const _ of[-1,1])Ls(n,a,{x:_*e*.31,y:c+7,z:m,w:3.6,l:4.4,h:14,square:.4,rake:0,pipes:2});else if(a.twin==="pair"&&l)for(const _ of[-1,1])Ls(n,a,{x:_*3.1,y:c+7,z:m,w:4.2,l:6,h:13,rake:.14,pipes:2});else Ls(n,a,{y:c+7,z:m,w:4.6,l:6.6,h:9.5});for(const _ of[-1,1])mi(n,_*e*.38,c+6.4,f+h*.24,7);const g=-t/2+t*.045;if(n.cyl("paint",a.sheer?st:3817283,.9,.5,11,0,u.deckY(g),g,{seg:10}),n.box("paint",st,4.6,.2,.4,0,u.deckY(g)+8.4,g,{bottom:!0}),n.radar(0,u.deckY(g)+11,g,2.6),a.text)for(const _ of[-1,1])n.names.push({text:a.text,x:_*(u.half(0,c*.55)+.12),y:c*.44,z:t*.02,h:c*.24,side:_,light:!0});return $e(n,u,{s:.9,foremast:!1}),{hull:u,nameZ:.075,nameH:a.fc&&t>150?[c*.62,c*.94]:void 0}}const M1=(n,t)=>nh(n,{...t,gear:!1});function y1(n,{L:t,B:e,T:i,v:r,swing:s=0}){const o=eh(n,r),a=ct(3+t*.0165,4.6,7.6),c=Va(n,{L:t,B:e,T:i,D:a,c:{...o,fc:"step"}}),l=-t/2+t*.066,u=c.deckY(l);let h=Ue(n,{w:e*.7,l:11,y:u,z:l+2,n:1,h:2.7});h=Ue(n,{w:e*.56,l:8,y:h,z:l+1.2,n:1,h:2.7}),h=Ve(n,{w:e*.38,l:5.4,y:h,z:l+.4,wing:e*.6,wingL:2}),en(n,{y:h,z:l+1.4,h:7.5,domes:!1,w:.8});const f=15,d=t/2-t*.04-f/2-2,p=l+ct(t*.085,13,20),x=d-f/2-7;Wa(n,{lo:p,hi:x,w:e*.62,D:a,hex:9059118}),o.gear!==!1&&ka(n,{D:a,z:d-f/2-4,len:Math.min(76,t*.33),w:2.8,hex:o.boom??14277850,swing:s}),h=Ue(n,{w:e*.78,l:f,y:a,z:d,n:2,h:2.7}),Ls(n,o,{y:h,z:d+1,w:4.4,l:6,h:9.5,square:.95,rake:.1});for(const m of[-1,1])mi(n,m*e*.34,h+.4,d+4,6.4,st);return $e(n,c,{s:.85,foremast:!1}),{hull:c,nameZ:.06,nameH:[a*.66,a*.98]}}function b1(n,{L:t,B:e,T:i,v:r,swing:s=0}){const o=Yr(r),a=ru[o.fleet],c=Math.min(_h,t*.27),l=c*.24,u=t-c+l,h=-(t-u)/2,f=(t-c)/2,d=ct(2.6+u*.019,4.2,7.4),p=o.cargo==="ore",x=n.at(0,0,h,()=>{const b=Va(n,{L:u,B:e,T:i,D:d,c:{...a,fc:a.fc&&"step"}}),y=-u/2+u*.15,T=u/2-3;if(p){Wa(n,{lo:y,hi:T-14,w:e*.62,D:d,hex:9059118}),ka(n,{D:d,z:T-7,len:Math.min(70,u*.34),w:2.7,hex:a.boom,swing:s});for(const w of[-1,1])n.box("paint",st,e*.2,2.8,8,w*e*.34,d,T-6)}else{n.box("paint",12172729,e*.72,.5,T-12-y,0,d,(y+T-12)/2);for(const C of[-.2,.2])n.cyl("paint",14672866,.55,.55,T-16-y,C*e,d+1.5,y,{rx:Math.PI/2,seg:10});const w=Math.round((T-y)/12);for(let C=0;C<w;C+=1)for(const L of[-1,1])n.cyl("paint",11120300,.8,.8,.8,L*e*.3,d+.5,ht(y+3,T-16,C/(w-1)),{seg:12});n.box("paint",st,e*.5,6.4,9,0,d,u*.06),n.box("paint",14672866,e*.3,3,6,0,d+6.4,u*.06),n.bar("paint",he,[0,d+9,u*.06-4],[0,d+7,u*.06-30],.5,6)}const E=-u/2+u*.05;if(n.bar("paint",st,[0,b.deckY(E),E],[0,b.deckY(E)+8,E],.22,6),o.barge)for(const w of[-1,1])n.names.push({text:o.barge.toUpperCase(),x:w*(b.half(-u*.3,d*.6)+.14),y:d*.5,z:-u*.3,h:d*.27,side:w,light:!a.darkText});return $e(n,b,{s:.8,foremast:!1}),b}),m=n.at(0,0,f,()=>$u(n,{L:c,B:Math.min(e*.66,c/2.6),T:i*.8,tower:Math.max(2,d*.9),c:{hull:a.topside,house:st,stack:a.stack}})).hull;n.eye&&(n.eye[2]+=f);const g=h+u/2,_=x.topY(u/2);for(const b of[-1,1])[[.36,.84],[.16,.74]].forEach(([y,T])=>{const E=c*y,w=m.topY(E),C=m.half(E,w),L=x.half(x.zStern(_),_)*T;di(n,b*(C-.8),m.deckY(E),f+E,.6),n.rope([[b*(C-.8),m.deckY(E)+.4,f+E],[b*(C+.05),w+.1,f+E],[b*L,_+.1,g+.1]],{sag:.25}),n.rope([[b*L,_+.1,g+.1],[b*x.half(u/2-3.2,_)*.86,_+.4,g-3.2]])});const v=b=>b>f-c/2+l,M={...m,L:t,B:e,T:i,half:(b,y)=>v(b)?m.half(b-f,y):x.half(b-h,y),topY:b=>v(b)?m.topY(b-f):x.topY(b-h),deckY:b=>v(b)?m.deckY(b-f):x.deckY(b-h),zBow:b=>x.zBow(b)+h,zStern:b=>m.zStern(b)+f},S=m.topY(c*.2);return{hull:M,nameZ:(f+c*.04+t/2)/t,nameH:[S*.42,S*.8],tug:!0,flagS:.6}}const S1=Object.freeze(Object.defineProperty({__proto__:null,bulker:m1,carCarrier:v1,coaster:Qu,container:p1,gasCarrier:_1,laker:nh,lakerBulk:M1,lakerClassic:y1,riverBarge:th,tanker:x1,tugBarge:b1},Symbol.toStringTag,{value:"Module"})),Cn=(n,t)=>t[Math.floor(n.rand()*t.length)];function E1(n,{x:t,side:e,z0:i,z1:r,y:s,h:o,cabin:a=3}){const c=e<0?"-x":"x",l=Math.round((r-i)/a),u=(i+r)/2;n.pane(t,s+.1,u,r-i,o-.3,c,{mat:"paint",hex:12174537});for(let h=0;h<l;h+=1)n.pane(t+e*.03,s+.15,i+(h+.5)*a,a*.62,o*.72,c);if(n.box("paint",st,1.3,.2,r-i,t+e*.65,s-.1,u,{bottom:!0,shade:1}),n.box("gloss",11060944,.05,.95,r-i,t+e*1.27,s+.1,u,{shade:1}),n.box("paint",st,.09,.09,r-i,t+e*1.27,s+1.05,u,{shade:1}),!n.lite)for(let h=0;h<=l;h+=1)n.box("paint",st,1.25,o-.15,.13,t+e*.64,s,i+h*((r-i)/l),{shade:1})}function w1(n,{L:t,B:e,T:i}){const r=Cn(n,[st,st,1519695]),s=Cn(n,[1920124,12071466,2318986,14196794]),o=ct(4+t*.026,7,13),a=Se(n,{L:t,B:e,T:i,topside:r,deck:[[.86,o],[.93,o+2.8]],bulwark:[[.86,0],[.92,1.2]],rake:t*.06,rakePow:1.4,entry:[.34,.2],nose:[1,1.6],transom:[.6,.9],counter:2,sternRake:2,deckHex:3631514,bootTop:1,boot:s,bottom:8006693,stripe:{hex:s,h:.7,drop:1.4},mat:"gloss"});for(const v of[-1,1])for(const M of[o*.36,o*.62])for(let S=-t*.33;S<t*.42;S+=3)n.pane(v*a.half(S,M),M,S,1,1,v<0?"-x":"x");const c=2.85,l=ct(Math.round(t/27),6,12),u=e-3.4,h=-t/2+t*.17,f=t/2-t*.055;let d=o;n.box("paint",st,u-3.4,5.6,f-h-4,0,d,(h+f)/2);for(const v of[-1,1]){n.panes(v*(u/2-1.7),d+.7,(h+f)/2,f-h-8,2.2,1.7,3,v<0?"-x":"x");const M=Math.floor((f-h)*.66/12.4);for(let S=0;S<M;S+=1)mi(n,v*(u/2+.3),d+2.3,ht(h+t*.1,f-t*.13,S/(M-1)),10.5,gn,v);n.rail(a.edge(v,f,h-6,{steps:30}))}d+=5.6;for(let v=0;v<l;v+=1){const M=h+1.5+v*1.9,S=f-Math.max(0,v-1)*2.6,b=(M+S)/2,y=u,T=7,E=[[-y/2,S],[-y/2,M+T],[-y*.36,M+T*.32],[-y*.16,M],[y*.16,M],[y*.36,M+T*.32],[y/2,M+T],[y/2,S]];if(n.prism("paint",st,E,d,d+c),n.prism("paint",st,E.map(([w,C])=>[w*1.035,C+(C<b?-.7:1.1)]),d+c-.18,d+c,{cap:"teak",capHex:16777215,shade:1}),n.panes(0,d+.8,M,y*.32,1.7,1.4,2.3,"-z"),v===1){const w=E.map(([C,L])=>[C*1.012,L-.25]);n.prism("glass",16777215,w.slice(1,7),d+.95,d+2.2,{open:!0,shade:1});for(const C of[-1,1])n.box("paint",st,4,2.4,3,C*(e/2-.2),d,M+T+2,{bottom:!0}),n.box("glass",16777215,4.1,1,3.1,C*(e/2-.2),d+1,M+T+2,{shade:1});n.eye=[0,d+2.1,M-1.2]}for(const w of[-1,1])v<l-2?E1(n,{x:w*y/2,side:w,z0:M+T+6,z1:S-5,y:d,h:c}):n.panes(w*y/2,d+.6,b,S-M-22,2.5,1.8,2.9,w<0?"-x":"x");for(let w=-3;w<=3&&v<l-1;w+=1)n.pane(w*y*.13,d+.4,S,y*.1,2,"z");n.rail([[-y*.5,d+c,S+1],[y*.5,d+c,S+1]]),d+=c}const p=h+1.5+(l-1)*1.9,x=f-(l-2)*2.6,m=x-p,g=(p+x)/2;for(const v of[-1,1])n.box("paint",st,4,2.8,m*.62,v*(u/2-2),d,g-m*.06),n.panes(v*u/2,d+.3,g-m*.06,m*.62,2.7,2.2,3,v<0?"-x":"x",{mat:"glass"}),n.rail([[v*(u/2-.2),d+2.8,g-m*.36],[v*(u/2-.2),d+2.8,g+m*.24]]);for(const v of[g-m*.17,g+m*.04])if(n.box("paint",16119540,9,.7,14,0,d,v),n.box("glass",9430770,7.4,.06,12.4,0,d+.7,v,{shade:1}),n.box("paint",3519436,7.2,.1,12.2,0,d+.72,v,{shade:1}),!n.lite)for(const M of[-1,1])for(let S=0;S<9;S+=1)n.box("paint",S%3?2912163:st,1.7,.35,.65,M*6.6,d,v-6+S*1.5);n.box("paint",st,u*.72,3.2,m*.13,0,d,p+m*.11),n.panes(0,d+.6,p+m*.045,u*.7,2.3,2,2.7,"-z",{mat:"glass"}),en(n,{y:d+3.2,z:p+m*.12,h:9.5,w:1.3});const _=g+m*.27;n.box("paint",st,u*.5,4,m*.17,0,d,_),nn(n,{y:d+4,z:_,w:8.4,l:14,h:11,hex:s,band:st,pipes:5,rake:.34,taper:.72}),n.sheet("gloss",Cn(n,[15315507,2795448,14174266]),(v,M)=>{const S=v*Math.PI*5,b=M*Math.PI*2,y=5.6;return[Math.cos(S)*(y+Math.cos(b)*.75),d+9-v*7.6+Math.sin(b)*.75,_+m*.17+Math.sin(S)*(y+Math.cos(b)*.75)]},n.lite?30:90,8);for(const v of[-1,1])n.cyl("paint",st,.3,.3,9,v*2,d,_+m*.17,{seg:8});return $e(n,a,{s:.9,rails:!1}),{hull:a,nameH:[o*.5,o*.72]}}function T1(n,{L:t,B:e,T:i}){const r=Cn(n,[st,1785707,11939881,st,2580813]),s=r===st?Cn(n,[1854848,12597804,2580813]):r,o=ct(2+t*.036,3.4,8.5),a=Se(n,{L:t,B:e,T:i,topside:r,deck:[[.88,o],[.95,o+1.4]],bulwark:[[.86,0],[.92,1]],rake:t*.05,entry:[.32,.19],nose:[1.1,1.75],transom:[.75,.97],counter:1,deckHex:4025175,bootTop:.7,stripe:{hex:r===st?s:st,h:.6,drop:.9},run:.14}),c=t>150?5:t>85?3:2,l=2.8,u=-t/2+t*.17,h=t/2-2;let f=o;for(let g=0;g<c;g+=1){const _=u+g*2.4,v=h-g*(t>85?t*.015:2.4),M=e-.8-g*.3,S=(_+v)/2,b=e*.22,y=[[-M/2,v],[-M/2,_+b],[-M*.3,_],[M*.3,_],[M/2,_+b],[M/2,v]];if(n.prism("paint",st,y,f,f+l,{cap:"deck",capHex:yr}),g===0&&t>85)for(const T of[-1,1])for(let E=0;E<12;E+=1)n.pane(T*M/2,f+.7,ht(_+b+4,v-4,E/11),2.6,1.3,T<0?"-x":"x",{mat:"paint",hex:3884362});else for(const T of[-1,1]){const E=g===1||t<=85;n.panes(T*M/2,f+.9,S+b/2,v-_-b-3,E?2:.9,E?1.25:.9,E?2.5:2.2,T<0?"-x":"x")}n.panes(0,f+.9,_,M*.58,1.7,1.15,2.2,"-z");for(const T of[-1,1])n.rail([[T*M*.3,f+l,_+.2],[T*(M/2-.15),f+l,_+b],[T*(M/2-.15),f+l,v]]);n.rail([[-M/2,f+l,v-.1],[M/2,f+l,v-.1]]),f+=l}n.quad("paint",5727082,[-e*.3,1,t/2+.03],[e*.3,1,t/2+.03],[e*.3,o-.4,t/2+.03],[-e*.3,o-.4,t/2+.03]);const d=u+c*2.4,p=Ve(n,{w:e*.66,l:ct(t*.06,4.5,9),y:f,z:d+3,wing:e*.98,wingL:2.6});en(n,{y:p,z:d+4,h:ct(t*.05,4,8),w:ct(t/140,.5,1),radar:2.6});const x=t*.2,m=ct(t/150,.45,1.1);for(const g of t>60?[-1,1]:[0])nn(n,{x:g*e*.34,y:f,z:x,w:3.6*m,l:8*m,h:8*m,hex:s,band:st,pipes:2,rake:.24});for(const g of[-1,1])for(let _=0;_<(t>120?3:1);_+=1)mi(n,g*(e/2-.6),f-l+.4,-t*.06+_*12,t>120?9:6,gn,g);if(!n.lite)for(let g=0;g<24;g+=1)n.box("paint",Cn(n,[3108513,st,14258490]),1.8,.45,.6,(n.rand()-.5)*e*.45,f,ht(t*.02,t*.15,n.rand()));return $e(n,a,{s:ct(t/170,.45,1),rails:!1}),{hull:a,nameH:[o*.42,o*.74]}}function A1(n,{L:t,B:e,T:i}){const r=Cn(n,[st,1919602,2315839,st]),s=r===st?Cn(n,[1919602,11745836,2315839]):15262936,o=ct(.9+t*.026,1.2,2.4),a=Se(n,{L:t,B:e,T:i,topside:r,deck:[[0,o],[.6,o],[1,o+t*.026]],bulwark:[[0,.35],[.8,.4],[1,.6]],rake:t*.07,entry:[.32,.22],nose:[1.1,1.6],transom:[.8,.92],counter:.3,deckHex:8162188,bootTop:.25,stripe:{hex:s,h:.2,drop:.16},mat:"gloss",trim:{hex:2764593,w:.14}}),c=-t/2+t*.2,l=t/2-t*.07,u=e*.86,h=2.3,f=(c+l)/2;n.box("paint",st,u,h,l-c,0,o,f,{td:.985});for(const g of[-1,1])n.panes(g*u/2,o+.85,f,l-c-.6,1.55,1.05,1.8,g<0?"-x":"x");n.panes(0,o+.85,c,u-.3,1.3,1.05,1.5,"-z"),n.box("teak",16777215,e*.94,.12,l-c+1,0,o+h,f,{bottom:!0,shade:1}),n.railBox(e*.92,l-c+.9,0,o+h+.12,f,1.05);const d=o+h+.12,p=Ve(n,{w:e*.5,l:2.8,y:d,z:c+2,h:2.3,sill:.8,mullion:1.1,roofHex:s}),x=ht(c,l,.62),m=(l-c)*.36;for(const g of[-1,1])for(const _ of[-1,0,1])n.bar("paint",st,[g*u*.46,d,x+_*m/2],[g*u*.46,d+2.2,x+_*m/2],.045);n.box("cloth",s,u,.1,m+.6,0,d+2.2,x,{bottom:!0,shade:1});for(let g=c+5;g<l-1;g+=1.25)for(const _ of[-1,1])n.box("teak",16777215,u*.34,.42,.4,_*u*.24,d,g),n.box("teak",16777215,u*.34,.45,.07,_*u*.24,d+.42,g+.2);n.radar(0,p,c+2,1.3),n.bar("paint",st,[0,p,c+2.8],[0,p+2.4,c+2.8],.05),n.cyl("paint",s,.34,.3,1.9,0,d,c+4.6,{seg:12,sz:1.5}),n.cyl("paint",hi,.31,.29,.35,0,d+1.9,c+4.6,{seg:12,sz:1.5}),n.stack(0,d+2.4,c+4.6,.2);for(const g of[-1,1]){n.rail(a.edge(g,c,-t/2+.8,{inset:.12,steps:8}),.8),di(n,g*e*.34,o,t/2-1,.4);for(let _=0;_<4;_+=1){const v=ht(t*.38,t*.08,_/3);n.cyl("gloss",1777700,.16,.16,.75,g*(a.half(v,o)+.14),o-.7,v,{seg:8})}}return{hull:a,nameH:[o*.5,o*.92]}}function Lr(n,{w:t,y:e,h:i,z0:r,z1:s,hex:o=st,rake:a=1.6,aftRake:c=.6,sill:l=.42,glass:u=.4,roof:h=.5,over:f=1.4,nose:d=.75}){const p=(g,_=0)=>{const v=r+a*g-_,M=s-c*g+_,S=1-g*.07,b=t*d,y=t/2*S+_;return[[-y,M],[-y,v+b],[-y*.86,v+b*.42],[-y*.55,v+b*.1],[0,v],[y*.55,v+b*.1],[y*.86,v+b*.42],[y,v+b],[y,M]]},x=(g,_,v,M,S=0)=>{const b=p(v,S),y=p(M,S);n.prism(g,_,b,e+v*i,e+M*i,{top:T=>y[b.indexOf(T)],open:!0,shade:1})};x("gloss",o,0,l),x("glass",16777215,l,l+u,.015),x("gloss",o,l+u,1);const m=p(1).map(([g,_],v,M)=>[g*1.06,_+(v===0||v===M.length-1?f:-.35)]);return n.prism("gloss",o,m,e+i,e+i+h*.35,{shade:1}),n.prism("gloss",o,m.map(g=>g).reverse().reverse(),e+i-.05,e+i,{shade:1}),e+i+h*.35}function R1(n,{L:t,B:e,T:i}){const r=Cn(n,[st,st,1583164,9345181,st]),s=r===st,o=t/45,a=ct(1+t*.036,1.25,4.6),c=Se(n,{L:t,B:e,T:i,topside:r,mat:"gloss",deck:[[0,a*.5],[.075,a*.5],[.082,a],[.5,a*1.04],[1,a*1.42]],bulwark:[[.13,0],[.16,t*.013],[1,t*.017]],rake:t*.11,rakePow:1.25,entry:[.42,.34],nose:[1,1.32],transom:[.82,.86],counter:.2,sternRake:t*.01,deckMat:"teak",deckHex:16777215,bootTop:.12+t*.004,boot:s?1782608:14672868,bottom:2042424,trim:{hex:st,w:.12}});for(const f of[-1,1]){const d=a*.5,p=a*.72;n.sheet("glass",16777215,(x,m)=>{const g=ht(t*.16,-t*.2,x),_=ht(d,p,m);return[f*(c.half(g,_)+.02),_,g]},18,1,{flip:f<0})}const l=ct(t*.052,1.55,2.55),u=-t/2;let h;if(t>24){h=Lr(n,{w:e*.78,y:a,h:l,z0:u+t*.3,z1:u+t*.8,rake:t*.03,over:t*.08}),n.rail([[-e*.4,h,u+t*.87],[e*.4,h,u+t*.87]],.95);const f=h;if(h=Lr(n,{w:e*.68,y:f,h:l*.96,z0:u+t*.36,z1:u+t*.68,rake:t*.035,over:t*.07}),n.eye=[0,f+l*.66,u+t*.355],t>40){const p=h;h=Lr(n,{w:e*.5,y:p,h:l*.9,z0:u+t*.44,z1:u+t*.58,rake:t*.03,over:t*.05}),n.rail([[-e*.34,p,u+t*.75],[e*.34,p,u+t*.75]],.95)}const d=u+t*.55;n.box("gloss",st,e*.2,l*1.3,t*.045,0,h,d,{tw:.5,td:.5,sz:t*.022}),n.box("gloss",st,e*.5,.14,t*.02,0,h+l*.75,d+t*.014,{bottom:!0});for(const p of[-1,1])n.ball("gloss",15988213,.42*ct(o,.6,1.4),p*e*.2,h+l*.75+.55*ct(o,.6,1.4),d+t*.014);n.radar(0,h+l*1.3,d+t*.02,1.7);for(let p=0;p<4;p+=1)n.box("cloth",15261644,e*.13,.35,t*.04,ht(-e*.27,e*.27,p/3),f,u+t*.82);n.cyl("gloss",st,e*.1,e*.1,.55,0,c.deckY(u+t*.22),u+t*.22,{seg:20}),n.cyl("glass",9430770,e*.085,e*.085,.03,0,c.deckY(u+t*.22)+.55,u+t*.22,{seg:20}),n.box("cloth",15261644,e*.42,.4,t*.05,0,c.deckY(u+t*.28),u+t*.285);for(const p of[-1,1])n.stack(p*e*.26,.5,t/2-t*.02,.18)}else{h=Lr(n,{w:e*.76,y:a,h:l,z0:u+t*.3,z1:u+t*.7,rake:t*.09,over:t*.14,nose:.55}),n.eye=[0,h+1.2,u+t*.47],n.box("gloss",st,e*.6,.6,t*.05,0,h,u+t*.46,{td:.6}),n.box("glass",16777215,e*.58,.42,.06,0,h+.58,u+t*.45,{sz:.25,shade:1});for(const f of[-1,1])n.box("cloth",15261644,e*.2,.75,t*.045,f*e*.15,h,u+t*.54),n.bar("metal",14936041,[f*e*.3,h,u+t*.72],[f*e*.26,h+1.7,u+t*.67],.05),n.stack(f*e*.26,.3,t/2-.1,.09);n.box("gloss",st,e*.56,.09,t*.16,0,h+1.7,u+t*.61,{bottom:!0}),n.radar(0,h+1.8,u+t*.62,.9),n.rail([[-e*.36,h,u+t*.55],[-e*.36,h,u+t*.82],[e*.36,h,u+t*.82],[e*.36,h,u+t*.55]],.75,"rail",15988471),n.box("cloth",15261644,e*.6,.45,t*.05,0,a,u+t*.86)}for(const f of[-1,1])n.rail(c.edge(f,u+t*.55,u+t*.015,{inset:.1,steps:16}),ct(t*.02,.55,.9),"rail",15988471);return n.box("teak",16777215,e*.76,.1,t*.045,0,.32,t/2+t*.018,{bottom:!0}),t>45&&Er(n,e*.24,c.deckY(u+t*.16)+.1,u+t*.17,5.4),{hull:c,nameZ:.68,nameH:[a*.5,a*.82],flagZ:u+t*.955,flagY:a*.5}}function zl(n,t,e,i,r,s=15855590){n.sheet("cloth",s,(o,a)=>{const c=1-a,l=Math.sin(a*Math.PI)*.06*(t[2]-e[2]),u=[0,1,2].map(h=>ht(ht(t[h],e[h],o),i[h],a));return[u[0]+Math.sin(o*Math.PI*.86)*r*(.35+c*.65)*Math.min(1,c*6),u[1],u[2]-l*o]},12,20,{shade:(o,a,c)=>Math.abs(c*7%1-.5)>.47?.86:1})}function ih(n,{L:t,y:e,z:i,h:r,boomY:s,boomL:o,bowZ:a,bowY:c,beam:l,sails:u,jibFoot:h=.94}){const f=e+r;n.cyl("metal",14278112,.0065*r+.03,.004*r+.02,r,0,e,i,{seg:10,sz:1.5});for(const x of[.36,.66])n.box("metal",14278112,l*(1-x*.5)*.72,.05,.12,0,e+r*x,i,{bottom:!0});n.bar("metal",14278112,[0,s,i+.1],[0,s+.12,i+o],.08,8);const d=.012+t*4e-4,p=(x,m)=>n.bar("metal",12568266,x,m,d,3);p([0,c,a],[0,f-.2,i]),p([0,e*.6,t/2-.4],[0,f,i]);for(const x of[-1,1])p([x*l*.46,e*.8,i+.35],[x*l*.72*.82/2,e+r*.36,i]),p([x*l*.72*.82/2,e+r*.36,i],[x*l*.72*.67/2,e+r*.66,i]),p([x*l*.72*.67/2,e+r*.66,i],[0,f-.3,i]);if(n.lamp(16774096,0,f+.12,i,.07),u){zl(n,[0,s+.22,i+.18],[-o*.1,s+.26,i+o*.96],[0,f-.3,i+.16],-o*.12);const x=[0,c+.7,a+.25];zl(n,x,[-l*.24,c+1.1,ht(a,i,h)],[0,ht(c,f,.9),ht(a,i,.89)],-o*.14)}else n.sheet("cloth",1915484,(x,m)=>{const g=m*Math.PI*2,_=.19*(1-x*.35)*ct(t/14,.7,2);return[Math.cos(g)*_*.75,s+.2+Math.sin(g)*_,i+.2+x*o*.94]},8,10),n.bar("cloth",15526625,[0,c+.6,a+.15],[0,ht(c,f,.9),ht(a,i,.89)],.05+t*.0022,7)}function C1(n,{L:t,B:e,T:i,sails:r}){const s=Cn(n,[st,st,1781578,8137512,2507834]),o=.55+t*.052,a=Se(n,{L:t,B:e,T:Math.min(i,t*.05),topside:s,mat:"gloss",deck:[[0,o*.88],[.5,o*.92],[1,o*1.12]],bulwark:.06,rake:t*.05,rakePow:1,entry:[.62,.6],nose:[1,1.12],run:.5,transom:[.52,.72],counter:.15,sternRake:-t*.012,deckMat:"teak",deckHex:16777215,bootTop:.12,boot:s===st?1782608:st,bottom:2042424,stripe:{hex:s===st?1782608:st,h:.05,drop:.12},trim:{hex:st,w:.07}}),c=-t*.06,l=o*.92,u=e*.5,h=.34+t*.008,f=[[-u*.5,t*.16],[-u*.52,-t*.04],[-u*.34,-t*.2],[0,-t*.24],[u*.34,-t*.2],[u*.52,-t*.04],[u*.5,t*.16]];n.prism("gloss",st,f,l,l+h,{top:([d,p])=>[d*.86,p+(p<0?.35:0)],shade:.95});for(const d of[-1,1])n.sheet("glass",16777215,(p,x)=>{const m=ht(t*.13,-t*.03,p);return[d*(u*ht(.5,.52,p)*ht(.965,.895,x)+.015),l+h*ht(.3,.76,x),m]},4,1,{flip:d<0});for(const d of[-t*.13,-t*.29])n.box("glass",16777215,.55,.05,.55,0,d>-t*.2?l+h:a.deckY(d),d,{shade:1});n.box("teak",12169380,u*.9,.05,t*.2,0,l+.02,t*.29);for(const d of[-1,1])n.box("gloss",st,.28,.32,t*.24,d*u*.55,l,t*.28),n.cyl("metal",14278112,.11,.09,.2,d*u*.55,l+.32,t*.24,{seg:10}),n.rail(a.edge(d,t/2-.2,-t/2+t*.03,{inset:.08,steps:18}),.62,"rail",15988471);return n.sheet("metal",14278112,(d,p)=>{const x=d*Math.PI*2,m=p*Math.PI*2,g=.55+Math.cos(m)*.025;return[Math.cos(x)*g,l+.75+Math.sin(x)*g,t*.37+Math.sin(m)*.025]},24,5),n.box("gloss",st,.24,.85,.24,0,l,t*.355),n.sheet("cloth",1915484,(d,p)=>{const x=d*Math.PI;return[Math.cos(x)*u*.52,l+h*.8+Math.sin(x)*.62*(.35+.65*p),t*.1+p*t*.07]},12,4),ih(n,{L:t,y:l+h*.8,z:c,h:t*1.24,boomY:l+h+.75,boomL:t*.36,bowZ:-t/2+t*.02,bowY:a.deckY(-t/2),beam:e,sails:r}),n.eye=[u*.5,l+1.75,t*.395],{hull:a,nameZ:.62,nameH:[o*.42,o*.74],flagZ:t/2-.15,flagS:.8}}function P1(n,{L:t,B:e,T:i,sails:r}){const s=.75+t*.055,o=e*.17,a=e/2-o/2;let c;for(const p of[-1,1]){const x=n.parts,m=n.parts={};c=Se(n,{L:t,B:o,T:Math.min(i,1.1),topside:st,mat:"gloss",deck:[[0,s*.42],[.075,s*.42],[.085,s*.94],[1,s*1.05]],bulwark:0,rake:t*.008,entry:[.5,.42],nose:[1,1.35],transom:[.6,.86],counter:.15,deckHex:14672866,bootTop:.12,boot:2840694,bottom:2042424,trim:{hex:st,w:.05}}),n.sheet("glass",16777215,(g,_)=>{const v=ht(t*.2,-t*.18,g),M=ht(s*.55,s*.74,_);return[p*(c.half(v,M)+.015),M,v]},10,1,{flip:p<0}),n.parts=x;for(const[g,_]of Object.entries(m)){const v=n.part(g),M=v.pos.length/3;for(let S=0;S<_.pos.length;S+=3)v.pos.push(_.pos[S]+p*a,_.pos[S+1],_.pos[S+2]);for(const S of["nor","uv","col"])for(const b of _[S])v[S].push(b);for(const S of _.idx)v.idx.push(M+S)}}const l=-t*.17,u=t*.36,h=s*.94;n.box("gloss",st,e-o,s*.42,u-l,0,s*.54,(l+u)/2,{bottom:!0}),n.box("teak",16777215,e-o*1.4,.03,t*.2,0,h+.02,u-t*.1),n.box("metal",14278112,e-o,.2,.24,0,s*.86,-t/2+t*.05,{bottom:!0}),n.sheet("net",3817797,(p,x)=>[ht(-1,1,x)*(a-o*.35),s*.9,ht(l,-t/2+t*.055,p)],1,1,{flip:!0,uv:p=>[p[0],p[2]]});const f=Lr(n,{w:e*.74,y:h,h:1.55,z0:l+.2,z1:t*.16,rake:1,over:t*.2,sill:.3,glass:.45,nose:.42});for(const p of[-1,1])n.bar("gloss",st,[p*e*.36,h,u-.2],[p*e*.36,f,u-.3],.07),n.rail([[p*(e/2-.1),h,u],[p*(e/2-.1),s,-t/2+.6]],.62,"rail",15988471);return n.box("gloss",st,1.1,.75,.4,-e*.2,f,t*.1),n.box("cloth",15261644,1.3,.7,.6,-e*.2,f,t*.17),n.box("cloth",15261644,e*.5,.45,.8,0,h,u-.6),ih(n,{L:t,y:f-.1,z:-t*.03,h:t*1.22,boomY:f+1,boomL:t*.42,bowZ:-t/2+t*.055,bowY:s*.95,beam:e*.55,sails:r,jibFoot:.9}),n.eye=[-e*.2,f+1.6,t*.1],{hull:{...c,half:(p,x)=>a+c.half(p,x),B:e},nameZ:.68,nameH:[s*.6,s*.86],noStern:!0,flagX:a,flagZ:u+.15,flagY:h,flagS:.8}}const D1=Object.freeze(Object.defineProperty({__proto__:null,catamaran:P1,cruise:w1,ferry:T1,sailboat:C1,tourBoat:A1,yacht:R1},Symbol.toStringTag,{value:"Module"})),rh=12789535,sh=2051983,ks=1382427;function Xa(n,{at:t,wide:e,main:i,thin:r=st,last:s=sh,lean:o=.5}){const{L:a,B:c,bootLine:l=.5}=n,u=(h,f,d)=>n.paint(h,(p,x)=>{const m=f+(p-.5)*d,g=n.topAt(ct(m,0,1))-.04,_=ht(l,g,x);return[ct(m+(_-l)*o/a,0,.995),_]},6,8);return u(i,t,e),r!==null&&u(r,t-e/2-.0065,.011),s!==null&&u(s,t-e/2-.017,.012),c}function qa(n,t,e,i,r){for(const s of[-1,1]){const o=t.deckY(i)*.42;n.names.push({text:e,x:s*(t.half(i,o+r)+.12),y:o,z:i,h:r,side:s,light:!0})}}function fa(n,{x:t=0,y:e,z:i,h:r,len:s,dir:o,rise:a=.5,r:c}){n.cyl("paint",he,c*1.25,c,r,t,e,i,{seg:14}),n.box("paint",he,c*2.6,c*2,c*3.2,t,e+r,i,{tw:.8,td:.75});const l=[t,e+r+c,i],u=[t,e+r+c+s*a,i+o*s*Math.sqrt(1-a*a)];n.bar("paint",he,l,u,c*.42,6),n.bar("paint",he,[t,l[1]-c*.4,i+o*c],[t,ht(l[1],u[1],.42),ht(l[2],u[2],.42)],c*.22,5),n.bar("paint",be,u,[u[0],e+2.4,u[2]],.05,3),n.ball("paint",be,c*.35,u[0],e+2.2,u[2],{seg:8})}function Ol(n,t,e,i,r,s){n.cyl("paint",s,1.15*r,1.15*r,1.1*r,t,e,i,{seg:14}),n.cyl("paint",s,.7*r,.22*r,2.3*r,t,e+1.1*r,i,{seg:6}),n.lamp(16774096,t,e+3.55*r,i,.16*r)}function I1(n,{L:t,B:e,T:i}){const r=t/60,s=ct(1+t*.026,1.4,2.8),o=2*r,a=Se(n,{L:t,B:e,T:i,topside:ks,deck:[[0,s+1.5*r],[.53,s+1.5*r],[.56,s],[.77,s],[.8,s+o],[1,s+o+1.2*r]],bulwark:[[0,.1],[.53,.1],[.56,.5*r],[.77,.5*r],[.8,.3*r],[.9,.9*r]],rake:t*.055,entry:[.34,.24],nose:[1.25,1.8],transom:[.75,.9],counter:.6,deckHex:ju,bootTop:.35,trim:{hex:ks,w:.14}});Xa(a,{at:.84,wide:.052,main:rh}),qa(n,a,"U.S. COAST GUARD",t*.2,1.15*r);const c=-t*.165,l=s+1.5*r;if(n.box("paint",8088141,e*.8,.12,t*.2,0,s,c),Ol(n,-e*.22,s+.12,c-t*.03,.95*r,12070954),Ol(n,e*.2,s+.12,c+t*.05,.95*r,2849355),!n.lite)for(let m=0;m<3;m+=1)n.box("paint",11119784,1.5*r,.9*r,1.5*r,e*(-.28+m*.13),s+.12,c+t*.075);const u=-t*.292,h=a.deckY(u);fa(n,{y:h,z:u,h:2.6*r,len:t*.21,dir:1,rise:.52,r:.85*r});const f=t*.085,d=t*.25,p=2.5*ct(r,.6,1.1);let x=Ue(n,{w:e*.84,l:d,y:l,z:f,n:1,h:p,slab:.25,pitch:2.2});x=Ue(n,{w:e*.72,l:d*.62,y:x,z:f-d*.15,n:1,h:p,slab:.25,pitch:2.2}),x=Ve(n,{w:e*.66,l:t*.075,y:x,z:f-d*.24,wing:e*.92,wingL:1.6*r,h:2.6*ct(r,.7,1)}),en(n,{y:x,z:f-d*.18,h:7.5*r,w:.75*r,hex:he,radar:2.4*r,domes:t>45}),nn(n,{y:l+p,z:f+d*.32,w:3.6*r,l:4.4*r,h:4.4*r,hex:he,pipes:2,square:.4,taper:.92});for(const m of[-1,1])Er(n,m*e*.36,l+.7*r,t*.31,ct(t*.1,3.4,6.6),gn,gn),n.rail(a.edge(m,t/2-.3,-t*.03,{inset:.15,steps:18}),1),n.rail(a.edge(m,-t*.33,-t/2+t*.03,{inset:.15,steps:8}),.9);return Pn(n,0,l,t*.42,.8*r,he),n.bar("paint",he,[0,a.deckY(-t*.45),-t*.45],[0,a.deckY(-t*.45)+7.5*r,-t*.46],.12*r,6),{hull:a,nameZ:.68,nameH:[l*.76,l*.95],flagS:1.2}}function U1(n,{L:t,B:e,T:i}){const r=t/42,s=ct(.7+t*.026,1.1,1.8),o=Se(n,{L:t,B:e,T:i,topside:ks,deck:[[0,s],[.4,s],[.75,s+.8*r],[1,s+2.1*r]],bulwark:[[0,.75*r],[.5,.8*r],[1,1*r]],rake:t*.085,entry:[.4,.28],nose:[1.3,1.9],transom:[.55,.8],counter:.6,run:.3,deckHex:ju,bootTop:.3,trim:{hex:ks,w:.2}});Xa(o,{at:.8,wide:.085,main:rh}),qa(n,o,"U.S. COAST GUARD",t*.02,.95*r);const a=t*.01,c=t*.46,l=o.deckY(a-c/2)-.1,u=2.5*ct(r,.7,1.05);let h=Ue(n,{w:e*.66,l:c,y:l,z:a,n:1,h:u,slab:.2,pitch:2.6,win:[.55,.6]});const f=h;h=Ue(n,{w:e*.56,l:c*.44,y:h,z:a-c*.24,n:1,h:1.6*r,slab:.15,pitch:2.6,win:[.5,.5]}),h=Ve(n,{w:e*.52,l:t*.1,y:h,z:a-c*.32,h:2.5*ct(r,.7,1),wing:e*.6,wingL:1.4*r}),en(n,{y:h,z:a-c*.2,h:7.5*r,w:.6*r,hex:he,radar:2*r,domes:!1}),nn(n,{y:f,z:a+c*.2,w:2.9*r,l:3.6*r,h:3.6*r,hex:he,pipes:2,square:.6,taper:.94}),n.bar("paint",he,[0,f,a+c*.42],[0,f+5*r,a+c*.42],.13*r,6),n.bar("paint",he,[0,f+.8*r,a+c*.42],[0,f+3.4*r,t*.38],.1*r,6);for(const d of[-1,1])Er(n,d*e*.2,f+.5*r,a+c*.36,3.8*r,gn,gn),di(n,d*e*.3,s,t*.4,.6*r);return Pn(n,0,s,t*.33,.8*r,5989996),n.box("paint",be,.5*r,1.4*r,.5*r,0,s,t*.41),Pn(n,0,o.deckY(-t*.34),-t*.34,.6*r,5989996),{hull:o,nameZ:.72,nameH:[s*.75,s*1.15],flagS:1.2}}function L1(n,{L:t,B:e,T:i,v:r}){const s=/canada/i.test((r==null?void 0:r.flag)||"")||/^ccgs/i.test((r==null?void 0:r.name)||""),o=t/100,a=ct(o,.6,1.15),c=ct(2+t*.03,3,6),l=s?12592941:11019818,u=Se(n,{L:t,B:e,T:i,topside:l,deck:[[0,c],[.72,c],[.78,c+2*a],[1,c+3.2*a]],bulwark:[[.7,.1],[.8,.5*a],[1,1*a]],rake:t*.085,entry:[.32,.22],nose:[1.5,2],transom:[.78,.92],counter:.8,deckHex:s?5073752:8208440,bootTop:.5,bottom:5055264,trim:{hex:l,w:.16}});Xa(u,s?{at:.72,wide:.07,main:st,thin:null,last:null,lean:.7}:{at:.8,wide:.07,main:st,thin:null,last:sh,lean:.5}),qa(n,u,s?"COAST GUARD  GARDE CÔTIÈRE":"U.S. COAST GUARD",t*.12,(s?1.25:1.4)*a);const h=-t*.07,f=t*.2,d=2.7;let p=Ue(n,{w:e*.86,l:f,y:c,z:h,n:t>90?3:2,h:d,slab:.3,pitch:2.8});p=Ve(n,{w:e*.72,l:t*.06+2,y:p,z:h-f*.24,wing:e*1.02,wingL:2.2,h:2.9}),en(n,{y:p,z:h-f*.1,h:9*a,w:1.1*a,hex:s?he:2764595,radar:3*a});const x=Ue(n,{w:e*.7,l:t*.13,y:c,z:h+f*.5+t*.075,n:1,h:d,slab:.3});nn(n,{y:x,z:h+f*.5+t*.07,w:4.6*a,l:6.4*a,h:6.6*a,hex:s?st:he,band:s?12592941:null,cap:s?12592941:hi,pipes:3,square:.4,taper:.94}),fa(n,{x:e*.22,y:u.deckY(-t*.32),z:-t*.32,h:2.6*a,len:t*.14,dir:1,rise:.25,r:.9*a});for(const _ of[-1,1])Er(n,_*e*.38,c+2.9,h+f*.62,7*a,gn,gn),n.rail(u.edge(_,t/2-.4,-t*.2,{inset:.15,steps:26}),1.05);const m=t*.39,g=Math.min(e*.4,t*.085);n.sheet("paint",15330540,(_,v)=>{const M=_*Math.PI*2,S=g*(.94+v*.06);return[Math.cos(M)*S,c+.06,m+Math.sin(M)*S]},36,1);for(const[_,v,M]of[[-.28,.13,.9],[.28,.13,.9],[0,.5,.13]])n.box("paint",15330540,v*g,.02,M*g,_*g,c+.05,m,{shade:1});return fa(n,{x:-e*.36,y:c,z:t*.27,h:3*a,len:t*.11,dir:1,rise:.3,r:.6*a}),$e(n,u,{s:.7*a,foremast:!1,rails:!1}),{hull:u,nameZ:.86,nameH:[c*.5,c*.76],flagS:1.1}}const N1=Object.freeze(Object.defineProperty({__proto__:null,buoyTender:I1,iceTug:U1,icebreaker:L1},Symbol.toStringTag,{value:"Module"})),z1={...S1,...D1,...u1,...N1,dredger:(n,t)=>Qu(n,{...t,dredger:!0}),riverTanker:(n,t)=>th(n,{...t,tank:!0}),pilot:(n,t)=>Ur(n,{...t,livery:"pilot"}),rescue:(n,t)=>Ur(n,{...t,livery:"rescue"}),patrol:(n,t)=>Ur(n,{...t,livery:"patrol"}),workboat:(n,t)=>Ur(n,{...t,livery:"workboat"})};function Fl(n,t){const{texture:e,aspect:i}=$x(n,{light:t});return{mat:new kn({map:e,transparent:!0,depthWrite:!1,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),aspect:i}}function Wo(n,t,e=24,i=4){const r=[],s=[],o=[];for(let l=0;l<=i;l+=1)for(let u=0;u<=e;u+=1)r.push(...n(u/e,l/i)),s.push(u/e,l/i);for(let l=0;l<i;l+=1)for(let u=0;u<e;u+=1){const h=l*(e+1)+u,f=h+1,d=f+e+1,p=d-1;o.push(h,f,d,h,d,p)}const a=new ge;a.setAttribute("position",new Jt(r,3)),a.setAttribute("uv",new Jt(s,2)),a.setIndex(o),a.computeVertexNormals();const c=new ae(a,t);return c.receiveShadow=!0,c.renderOrder=2,c}function O1(n,t){const e=n.parts.hull||n.parts.gloss;let i=null,r=1/0;for(let s=0;s<e.pos.length;s+=3){const o=Math.abs(e.pos[s+2]+t*.3)+Math.abs(e.pos[s+1]-n.nameAt)*6;o<r&&(r=o,i=s)}return e.col[i]*.3+e.col[i+1]*.59+e.col[i+2]*.11<.3}const F1=new Set(["container","bulker","carCarrier","coaster","dredger","riverBarge","riverTanker","laker","lakerBulk","lakerClassic","tanker","gasCarrier"]);function oh(n,t,e){var r;const{draught:i}=vh(n);return!i||!(F1.has(t)||t==="tugBarge"&&!((r=Yr(n))!=null&&r.aft))?0:ct(e-i,-.07*e,.4*e)}function B1(n,{dark:t=!1,lite:e=!1,swing:i=0}={}){const r=Zr(n),s=Yu(n,r),o=!su(n),a=new Vx({seed:Math.abs(Number(n==null?void 0:n.mmsi)||1)*7919,lite:e});for(let j=0;j<5;j+=1)a.rand();const c=z1[r](a,{...s,v:n,swing:i,sails:o}),{hull:l}=c,{L:u,B:h}=l,f=[],d=a.build(Zx(t)),p=new Re,x=new Re,m=oh(n,r,s.T);p.position.y=m,x.add(p),p.add(d);const g=String((n==null?void 0:n.name)||"").trim().toUpperCase(),_=-u/2+u*(c.nameZ??.13),v=l.topY(_),[M,S]=c.nameH||[Math.max(.6,v*.48),Math.max(.6,v*.48)+v*.3];a.nameAt=(M+S)/2;const b=O1(a,u);if(g){const{mat:j,aspect:O}=Fl(g,b);f.push(j,j.map);const W=u*(1-(c.nameZ??.13))*(c.nameZ>.4?.82:.42),Q=Math.min(S-M,W/O),lt=Q*O,mt=(M+S-Q)/2;for(const At of[-1,1])p.add(Wo((It,rt)=>{const _t=mt+rt*Q,U=At<0?ht(_,_+lt,It):ht(_+lt,_,It);return[At*(l.half(U,_t)+.05+h*.0045),_t,U]},j));if(!e&&!c.noStern){const At=l.topY(u/2),It=l.half(l.zStern(At*.6),At*.6),rt=Math.min(At*.3,It*1.5/O),_t=rt*O,U=At*.56;p.add(Wo((nt,tt)=>{const at=U+tt*rt;return[(nt-.5)*_t,at,l.zStern(at)+.06+h*.001]},j))}}a.names.forEach(j=>{const{mat:O,aspect:W}=Fl(j.text,j.light);f.push(O,O.map);const Q=j.h*W;p.add(Wo((lt,mt)=>[j.x,j.y+mt*j.h,j.z+(j.side<0?lt-.5:.5-lt)*Q],O,1,1))});const y=Mh(n),T=ct(.55+u*.0135,.75,4.2)*(c.flagS??1),E=T*2,w=new Re,C=c.flagZ??u/2-ct(u*.004,.15,.8);w.position.set(c.flagX??0,c.flagY??l.topY(C),C),w.rotation.x=.2;const L=new ae(new wn(T*.018,T*.026,E,8),new kn({color:15131610,roughness:.5}));L.position.y=E/2,L.castShadow=!0,w.add(L),f.push(L.material),p.add(w);let B=null,R=!1;y&&Kx(y).then(j=>{if(!j||R)return;const O=ct(j.image.width/j.image.height,1,2),W=new ui(T*O,T,e?8:22,e?3:8);W.translate(T*O/2,0,0);const Q=new kn({map:j,side:Me,roughness:.85});f.push(Q);const lt=new ae(W,Q);lt.position.y=E-T/2-T*.06,lt.rotation.y=-Math.PI/2,lt.castShadow=!0,w.add(lt),B={mesh:lt,base:Float32Array.from(W.attributes.position.array),w:T*O}});const I=a.stacks.length?r1(a.stacks,{length:u,dark:t}):null;I&&p.add(I.mesh);const N=l.zBow(-m),X=l.zStern(-m),F={z0:N,z1:X,half:Float32Array.from({length:24},(j,O)=>ct(l.half(ht(N,X,O/23),-m)||0,0,h/2))},H=a.rand()*20,V=d.children.filter(j=>j.userData.spinSpeed),Z=new Dn().setFromObject(d).max.y;return{group:x,waterline:F,key:r,ride:m,label:Xu[r][0],iso:y,L:u,B:h,T:s.T,height:Z+m,eye:(([j,O,W])=>[j,O+m,W])(a.eye||[0,Z*.7,-u*.2]),bowZ:l.zBow(0),sternZ:l.zStern(0),hull:l,deck:p,tow:c.tow||null,update(j,O,{underway:W,speed:Q,calm:lt}){if(!lt){const U=j+H,nt=(W?1:.45)*(9/(9+h)),tt=2.6/Math.sqrt(1+h/6);p.position.y=m+Math.sin(U*tt*.8)*.12*nt,p.rotation.z=Math.sin(U*tt)*.028*nt,p.rotation.x=Math.sin(U*tt*.63+1)*.35*nt/Math.max(20,u)}if(I==null||I.update(j,{underway:W,speed:Q}),V.forEach(U=>{U.rotation.y+=O*U.userData.spinSpeed}),!B||e)return;const mt=B.mesh.geometry.attributes.position,At=mt.array,{base:It,w:rt}=B,_t=W?ct(.45+(Q||0)/22,.45,1.15):.4;for(let U=0;U<At.length;U+=3){const nt=Math.max(0,It[U]/rt),tt=nt*7.5-j*(3+_t*4.4)+It[U+1]/T,at=(1-Math.min(1,_t))*nt*nt*rt*.75;At[U]=It[U]*(1-.1*(1.2-_t)*nt),At[U+1]=It[U+1]-at-Math.sin(tt*.6)*.03*T*nt,At[U+2]=Math.sin(tt)*.13*T*nt**.8}mt.needsUpdate=!0,B.mesh.geometry.computeVertexNormals()},dispose(){R=!0,I==null||I.dispose(),p.traverse(j=>{j.isMesh&&j.geometry.dispose()}),f.forEach(j=>j.dispose())}}}const n2=[{value:"quarter",label:"Quarter"},{value:"alongside",label:"Alongside"},{value:"above",label:"Above"},{value:"bridge",label:"Bridge"}],As=32,H1=650,G1=n=>n<.5?4*n**3:1-(-2*n+2)**3/2;function V1(n,{reduced:t=()=>!1,rise:e=0}={}){const i=new tn(As,1,.5,2600),r={view:"quarter",theta:0,phi:1.2,zoom:1,yaw:0,pitch:0,fov:58};let s=1,o=null,a=null,c=0,l=1;const u={p:new G,q:new ln,fov:As},h=new jt,f=new G(0,1,0),d=new G,p=new G,x=new ln,m=new ln,g=new Ii(0,0,0,"YXZ"),_=()=>i.aspect>1.05,v=F=>{Object.assign(r,{view:F,zoom:1,yaw:0,pitch:-.13,fov:_()?58:74}),F==="quarter"&&Object.assign(r,{theta:.62*s,phi:1.33-e}),F==="alongside"&&Object.assign(r,{theta:Math.PI/2*s,phi:1.475-e*.4}),F==="above"&&Object.assign(r,{theta:_()?Math.PI/2:0,phi:.02})},M=()=>{const F=Math.tan(As*Math.PI/360),H=F*i.aspect*l,V=o.L*o.u,Z=o.height*o.u,j=o.B*o.u;if(r.view==="above")return Math.max((_()?V:j)*.58/H,(_()?V*.82:V*.6)/F)+Z;const O=V*(r.view==="quarter"?.5:.56);return Math.max(O/H+(r.view==="quarter"?V*.24+j*.75:j/2),(Z*.62+V*.03)/F)},S=F=>{if(r.view==="bridge")return d.set(...o.eye).applyMatrix4(F),x.setFromRotationMatrix(F).multiply(m.setFromEuler(g.set(r.pitch,r.yaw,0))),r.fov;const H=M()*r.zoom;return p.set(0,r.view==="above"?0:o.height*o.u*.4,0),d.set(Math.sin(r.phi)*Math.sin(r.theta),Math.cos(r.phi),Math.sin(r.phi)*Math.cos(r.theta)).multiplyScalar(H).add(p),d.y=Math.max(.55,d.y),x.setFromRotationMatrix(h.lookAt(d,p,f)),As},b=(F,H=!1)=>{u.p.copy(i.position),u.q.copy(i.quaternion),u.fov=i.fov,v(F),a=H||t()?null:performance.now()},y=(F,H)=>{r.view==="bridge"?(r.yaw=ct(r.yaw+F*.0035*(r.fov/58),-1.9,1.9),r.pitch=ct(r.pitch+H*.0035*(r.fov/58),-.75,.5)):(r.theta-=F*.006,r.phi=ct(r.phi-H*.006,.02,1.535))},T=F=>{r.view==="bridge"?r.fov=ct(r.fov*F,14,80):r.zoom=ct(r.zoom*F,.16,7)},E=new Map;let w=0;const C=()=>{const[F,H]=[...E.values()];return Math.hypot(F.x-H.x,F.y-H.y)},L=F=>{F.button||(n.setPointerCapture(F.pointerId),E.set(F.pointerId,{x:F.clientX,y:F.clientY}),E.size===2&&(w=C()))},B=F=>{const H=E.get(F.pointerId);if(!H)return;const V=F.clientX-H.x,Z=F.clientY-H.y;if(H.x=F.clientX,H.y=F.clientY,E.size===1)y(V,Z);else if(E.size===2){const j=C();j>0&&w>0&&T(w/j),w=j}},R=F=>E.delete(F.pointerId),X=[["pointerdown",L],["pointermove",B],["pointerup",R],["pointercancel",R],["wheel",F=>{F.preventDefault(),T(Math.exp(ct(F.deltaY,-160,160)*.0012))}],["keydown",F=>{const H={ArrowLeft:[30,0],ArrowRight:[-30,0],ArrowUp:[0,22],ArrowDown:[0,-22]}[F.key];if(H)y(...H);else if(F.key==="+"||F.key==="=")T(.88);else if(F.key==="-")T(1.14);else if(F.key==="Home")b(r.view);else return;F.preventDefault()}]];return X.forEach(([F,H])=>n.addEventListener(F,H,F==="wheel"?{passive:!1}:void 0)),v("quarter"),{camera:i,go:b,get view(){return r.view},setShip(F){o=F},setSide(F){s=F},resize(F,H){const V=_();i.aspect=F/H,V!==_()&&r.view==="above"&&v("above")},update(F,H,V,Z,j){l=ct(1-c/H,.4,1);const O=S(F),W=a===null?1:Math.min(1,(performance.now()-a)/H1),Q=G1(W);W<1?(i.position.lerpVectors(u.p,d,Q),i.position.y+=Math.sin(Math.PI*Q)*o.height*o.u*.9,i.quaternion.slerpQuaternions(u.q,x,Q)):(a=null,i.position.copy(d),i.quaternion.copy(x)),i.fov=ht(u.fov,O,Q),W===1&&(u.fov=O),i.near=r.view==="bridge"||W<1?.03:.5,c+=(Z-c)*Math.min(1,j*9);const lt=r.view==="bridge"?0:V*.045;i.setViewOffset(H,V,-c/2,lt,H,V)},dispose(){X.forEach(([F,H])=>n.removeEventListener(F,H))}}}function W1(n){if(!n)return{fwdM:0,stbdM:0};const t=Number(n.to_bow??n.dim_a),e=Number(n.to_stern??n.dim_b),i=Number(n.to_port??n.dim_c),r=Number(n.to_starboard??n.dim_d);let s=0,o=0;return Number.isFinite(t)&&Number.isFinite(e)&&t>=0&&e>=0&&t+e>=5&&(s=(e-t)/2),Number.isFinite(i)&&Number.isFinite(r)&&i>=0&&r>=0&&i+r>=2&&(o=(i-r)/2),{fwdM:s,stbdM:o}}function k1(n,t){var r;const{fwdM:e,stbdM:i}=W1(n);return{antX:i*t,antZ:((((r=Yr(n))==null?void 0:r.aft)||0)-e)*t}}const X1={drop:0,land:()=>0,water:()=>0,geometry:()=>null},da=[-84.3484,-84.345],ah=-84.3605,q1=[[-90,46.5015,da[0],da[1]],[46.5015,46.50255,-84.35265],[46.50255,46.5033,-84.35471],[46.5033,46.5044,-84.3535],[46.5044,46.5053,-84.3549],[46.5053,46.5056,-84.352],[46.5056,46.50575,-84.3507],[46.50575,46.5067,-84.3493],[46.5067,46.512,ah,-84.346],[46.512,46.5136,-84.35096],[46.5136,90,-84.3476]];function Y1(n){if(n.id!=="sault")return X1;const t=c=>n.toXZ(n.lat,c)[0],e=c=>Math.abs(c)===90?-Math.sign(c)*6e4:n.toXZ(c,n.lon)[1],i=(c,l,u)=>Ke*(1-Math.max(0,Math.min(1,(c-l)/(u-l)))),[r,s]=da.map(t),o=t(ah),a=q1.map(([c,l,u,h])=>({z0:e(l),z1:e(c),end:t(u),foot:h?t(h):null}));return{drop:Ke,land:c=>i(c,r,s),water(c,l){const u=a.find(h=>l>=h.z0&&l<h.z1);return!u||c<=u.end?Ke:u.foot?i(c,u.end,u.foot):0},geometry(){const c=[],l=[],u=(d,p,x)=>{const m=[d];let g=x;for(;Math.abs(p-m[m.length-1])>g*1.5;)m.push(m[m.length-1]+Math.sign(p-d)*g),g*=1.5;return m.push(p),m},h=u(o,-6e4,400).reverse();a.forEach(d=>{const p=[...h];d.end>o&&p.push(...u(o,d.end,300).slice(1)),d.foot&&p.push(...u(d.end,d.foot,300).slice(1));const x=d.z0<-5e4?u(d.z1,d.z0,400).reverse():d.z1>5e4?u(d.z0,d.z1,400):[d.z0,d.z1],m=c.length/3,g=p.length;x.forEach(_=>p.forEach(v=>c.push(v,v<=d.end?Ke:i(v,d.end,d.foot),_)));for(let _=1;_<x.length;_+=1)for(let v=1;v<g;v+=1){const M=m+(_-1)*g+v-1,S=M+g;l.push(M,S,M+1,M+1,S,S+1)}});const f=new ge;return f.setAttribute("position",new Jt(c,3)),f.setIndex(l),f}}}const Rs=111320;function ko(n,t){const e=new Array(n.length/2);let i=0,r=0;for(let s=0;s<e.length;s+=1)i+=n[s*2],r+=n[s*2+1],e[s]=[i*t,-r*t];return e}function ur(n){let t=1/0,e=1/0,i=-1/0,r=-1/0;return n.forEach(([s,o])=>{s<t&&(t=s),s>i&&(i=s),o<e&&(e=o),o>r&&(r=o)}),[t,e,i,r]}const Bl=n=>{let t=0;for(let e=0,i=n.length-1;e<n.length;i=e,e+=1)t+=n[i][0]*n[e][1]-n[e][0]*n[i][1];return t/2};function Ns(n){const t=new Path2D;return n.forEach(e=>{e.forEach(([i,r],s)=>s?t.lineTo(i,r):t.moveTo(i,r)),t.closePath()}),t}const ii=new Map,ch=n=>(ii.set(n.id,n),ii.size>6&&ii.delete(ii.keys().next().value),n);async function j1(n,t){if(ii.has(n))return ii.get(n);const e=await fetch(`./ports/${n}.bin`,{signal:t});if(!e.ok)throw new Error(`Port data ${e.status}`);return ch(ma(n,await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json()))}function Hl({lat:n,lon:t}){const e=i=>[[-i,-i,2*i,0,0,2*i,-2*i,0]];return{lat:n,lon:t,unit:1,box:[-3e3,-3e3,3e3,3e3],water:[e(3200)],far:[e(6e4)],shore:[],buildings:[],cover:[],ways:[],farCover:[],farWays:[],cranes:[],tanks:[],piers:[],bridges:[],marks:[],terminals:[],near:"",open:!0}}async function Z1(n,t){if(ii.has(n.id))return ii.get(n.id);const e=new Worker(new URL(""+new URL("place.worker-fa0626b5.js",import.meta.url).href,self.location),{type:"module"});let i=0;try{const r=await new Promise((s,o)=>{i=setTimeout(()=>o(new Error("Map data took too long")),25e3),t.addEventListener("abort",()=>o(new Error("Cancelled")),{once:!0}),e.onmessage=({data:a})=>a.error?o(new Error(a.error)):s(a),e.onerror=a=>o(new Error(a.message||"Map worker failed")),e.postMessage({lat:n.lat,lon:n.lon})});return ch(ma(n.id,r.open?Hl(n):r))}catch(r){if(t.aborted)throw r;return console.warn(r),{...ma(n.id,Hl(n)),lost:!0}}finally{clearTimeout(i),e.terminate()}}function K1(n,t){const e=t.B*1.5+9,i=t.L*.62+10,r=Math.cos(t.rot),s=Math.sin(t.rot),o=Array.from({length:40},(u,h)=>{const f=h/40*Math.PI*2,d=m=>Math.sign(m)*Math.sqrt(Math.abs(m)),p=d(Math.cos(f))*e,x=d(Math.sin(f))*i;return[t.x+p*r+x*s,t.z-p*s+x*r]}),a=ur(o),c=u=>u[0]>a[2]||u[2]<a[0]||u[1]>a[3]||u[3]<a[1],l={...n,water:[...n.water,{path:Ns([o]),box:a}],buildings:n.buildings.filter(u=>c(u.box))};return l.isWater=lh(l),l.shore=[...n.shore,[...o,o[0]]].flatMap(u=>uh(u,l.isWater)),l.shorePaths=l.shore.map(pa),l}const pa=n=>{const t=new Path2D;return n.forEach(([e,i],r)=>r?t.lineTo(e,i):t.moveTo(e,i)),{path:t,box:ur(n)}};function ma(n,t){const e=t.unit,i=Math.cos(t.lat*Math.PI/180),r=l=>ko(l,e),s=l=>{const u=l.map(r);return{path:Ns(u),box:ur(u.flat())}},o=l=>l.map(([u,h])=>{const f=h.map(d=>ko(d,1));return{kind:u,path:Ns(f),box:ur(f.flat())}}),a=l=>l.map(([u,h,f])=>({kind:u,width:h,...pa(ko(f,.5))})),c={id:n,lat:t.lat,lon:t.lon,near:t.near||"",open:!!t.open,toXZ:(l,u)=>[(u-t.lon)*i*Rs,(t.lat-l)*Rs],toLatLon:(l,u)=>[t.lat-u/Rs,t.lon+l/(i*Rs)],box:[t.box[0],-t.box[3],t.box[2],-t.box[1]],water:t.water.map(s),far:t.far.map(s),cover:o(t.cover),farCover:o(t.farCover),ways:a(t.ways),farWays:a(t.farWays),shore:t.shore.map(r),buildings:t.buildings.map(([l,u,h,f])=>{const d=f.map(r);return d.forEach(p=>{const x=p[0],m=p[p.length-1];p.length>3&&Math.hypot(x[0]-m[0],x[1]-m[1])<.3&&p.pop()}),{h:l,base:u,guess:h,rings:d.filter(p=>p.length>2),box:ur(d[0]),area:Math.abs(Bl(d[0]))}}).filter(l=>l.rings.length),piers:t.piers.map(([l,u,h])=>{const f=r(h),d=u===0&&f.length>3,p=d?Math.abs(Bl(f)):0;return{kind:l,width:u||4,pts:f,closed:d,area:p,big:d&&l!==2&&p>500,box:ur(f),path:d?Ns([f]):null}}),cranes:t.cranes.map(([l,u,h,f,d,p])=>({x:l,z:-u,type:h,height:f,ang:d,size:p})),tanks:t.tanks.map(([l,u,h,f,d])=>({x:l,z:-u,r:h,h:f,silo:d})),marks:t.marks.map(([l,u,h,f,d])=>({kind:l,x:u,z:-h,h:f,name:d})),bridges:t.bridges.map(([l,u,h,f,d])=>({name:l,kind:u,lanes:h,layer:f,pts:r(d)})),terminals:t.terminals.filter(l=>!/hanjin/i.test(l.name)).map(l=>({...l,x:l.at[0],z:-l.at[1]}))};return c.levels=Y1(c),c.isWater=lh(c),c.shore=c.shore.flatMap(l=>uh(l,c.isWater)),c.shorePaths=c.shore.map(pa),c}function lh(n){const[t,e,i,r]=n.box,s=3,o=Math.ceil((i-t)/s),a=Math.ceil((r-e)/s),c=document.createElement("canvas");c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});l.setTransform(1/s,0,0,1/s,-t/s,-e/s),l.fillStyle="#fff",n.water.forEach(f=>l.fill(f.path,"evenodd")),l.fillStyle="#000",n.piers.forEach(f=>{f.big&&l.fill(f.path)});const u=l.getImageData(0,0,o,a).data,h=new Uint8Array(o*a);for(let f=0;f<h.length;f+=1)h[f]=u[f*4]>127?1:0;return(f,d)=>{const p=Math.floor((f-t)/s),x=Math.floor((d-e)/s);return p>=0&&x>=0&&p<o&&x<a?h[x*o+p]===1:null}}function uh(n,t){const e=[];let i=[];const r=()=>{i.length>1&&e.push(i),i=[]};for(let s=1;s<n.length;s+=1){const[o,a]=n[s-1],[c,l]=n[s],u=Math.hypot(c-o,l-a),h=Math.max(1,Math.ceil(u/40)),f=-(l-a)/(u||1)*5,d=(c-o)/(u||1)*5;for(let p=0;p<h;p+=1){const x=[o+(c-o)*p/h,a+(l-a)*p/h],m=[o+(c-o)*(p+1)/h,a+(l-a)*(p+1)/h],g=(x[0]+m[0])/2,_=(x[1]+m[1])/2;if(t(g+f,_+d)&&t(g-f,_-d)){r();continue}i.length||i.push(x),p===h-1||t(g,_)===null?i.push(m):i[i.length>1&&p>0?i.length-1:i.length]=m}}return r(),e}function Gl(n){const t=new Map,e=120,i=(s,o)=>{const a=t.get(s);a?a.push(o):t.set(s,[o])};return[...n.shore,...n.piers.filter(s=>s.big).map(s=>s.pts)].forEach(s=>{for(let o=1;o<s.length;o+=1){const[a,c]=s[o-1],[l,u]=s[o],h=Math.max(1,Math.ceil(Math.hypot(l-a,u-c)/e)),f=new Set;for(let d=0;d<=h;d+=1){const p=`${Math.floor((a+(l-a)*d/h)/e)},${Math.floor((c+(u-c)*d/h)/e)}`;f.has(p)||(f.add(p),i(p,[a,c,l,u]))}}}),(s,o)=>{let a=null,c=170;const l=Math.floor(s/e),u=Math.floor(o/e);for(let h=-1;h<=1;h+=1)for(let f=-1;f<=1;f+=1)(t.get(`${l+f},${u+h}`)||[]).forEach(([d,p,x,m])=>{const g=x-d,_=m-p,v=Math.hypot(g,_);if(v<8)return;const M=Math.max(0,Math.min(1,((s-d)*g+(o-p)*_)/(v*v))),S=d+g*M,b=p+_*M,y=Math.hypot(s-S,o-b);if(y>=c)return;let T=-_/v,E=g/v;const w=n.isWater(S+T*14,b+E*14),C=n.isWater(S-T*14,b-E*14);w!==C&&(C&&(T=-T,E=-E),c=y,a={x:S,z:b,nx:T,nz:E,d:y,onWater:(s-S)*T+(o-b)*E>0})});return a}}const $1=(n,t,e)=>`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${n}/${t}/${e}.png`,sr=12,er=256,nr=512,De=2.8,Vl=(n,t)=>n/2**t*360-180,Wl=(n,t)=>180/Math.PI*Math.atan(Math.sinh(Math.PI-2*Math.PI*n/2**t)),kl=(n,t)=>(n+180)/360*2**t,Xl=(n,t)=>{const e=n*Math.PI/180;return(1-Math.asinh(Math.tan(e))/Math.PI)/2*2**t};function J1(n){return new Promise((t,e)=>{const i=new Image;i.crossOrigin="anonymous",i.onload=()=>t(i),i.onerror=()=>e(new Error("tile")),i.src=n})}async function Q1(n){const t=Math.floor(kl(n.lon,sr)),e=Math.floor(Xl(n.lat,sr)),i=2,r=i*2+1,s=document.createElement("canvas");s.width=s.height=r*er;const o=s.getContext("2d",{willReadFrequently:!0});let a=0;await Promise.all(Array.from({length:r*r},(p,x)=>{const m=x%r,g=Math.floor(x/r);return J1($1(sr,t-i+m,e-i+g)).then(_=>{o.drawImage(_,m*er,g*er),a+=1}).catch(()=>{})}));const c=r*er,l=new Float32Array(c*c);if(a){const p=o.getImageData(0,0,c,c).data;for(let x=0;x<l.length;x+=1)l[x]=p[x*4+3]?p[x*4]*256+p[x*4+1]+p[x*4+2]/256-32768:0}const u=new Float32Array(l.length);for(let p=0;p<2;p+=1){for(let x=0;x<c;x+=1)for(let m=0;m<c;m+=1){const g=Math.max(0,m-1),_=Math.min(c-1,m+1);u[x*c+m]=(l[x*c+g]+l[x*c+m]+l[x*c+_])/3}for(let x=0;x<c;x+=1)for(let m=0;m<c;m+=1){const g=Math.max(0,x-1),_=Math.min(c-1,x+1);l[x*c+m]=(u[g*c+m]+u[x*c+m]+u[_*c+m])/3}}const h=(p,x)=>{const[m,g]=n.toLatLon(p,x),_=Math.max(0,Math.min(c-1.01,(kl(g,sr)-(t-i))*er-.5)),v=Math.max(0,Math.min(c-1.01,(Xl(m,sr)-(e-i))*er-.5)),M=Math.floor(_),S=Math.floor(v),b=_-M,y=v-S,T=S*c+M;return(l[T]*(1-b)+l[T+1]*b)*(1-y)+(l[T+c]*(1-b)+l[T+c+1]*b)*y},f=n.shore.flatMap(p=>p.filter((x,m)=>m%6===0)).map(([p,x])=>h(p,x)).sort((p,x)=>p-x),d=f.length?f[Math.floor(f.length*.12)]:h(0,0);return{height:(p,x)=>De+n.levels.land(p,x)+Math.max(0,h(p,x)-d-7),cx:t,cy:e,R:i}}const Xo={base:"#cbd9b9",0:"#bfd2a9",1:"#97b9a0",2:"#ece5d1",3:"#d5dbb6",4:"#adc9b6",5:"#cfd9c0",6:"#d6d9d1",7:"#b3d0a2",8:"#cbc5b8",road:"#eeeee7",kerb:"#aeb6ab",rail:"#8f9793",runway:"#c0c3be",quay:"#dcdad0",coping:"#f3f2ec",line:"#5d6c6c"},Si=(n,t)=>n[0]<t[2]&&n[2]>t[0]&&n[1]<t[3]&&n[3]>t[1];function t_(n){const[t,e,i,r]=n.box,s=4,o=Math.ceil((i-t)/s),a=Math.ceil((r-e)/s),c=document.createElement("canvas");c.width=o,c.height=a;const l=c.getContext("2d",{willReadFrequently:!0});l.setTransform(1/s,0,0,1/s,-t/s,-e/s);const u=f=>`rgb(${f*8},0,0)`;l.fillStyle=u(20),l.fillRect(t,e,i-t,r-e),[...n.yards,...n.cover].forEach(f=>{l.fillStyle=u(f.kind),l.fill(f.path,"evenodd")}),l.strokeStyle=l.fillStyle=u(30),n.ways.forEach(f=>{l.lineWidth=f.width+7,l.stroke(f.path)}),l.lineWidth=9,n.buildings.forEach(f=>{const d=new Path2D;f.rings[0].forEach(([p,x],m)=>m?d.lineTo(p,x):d.moveTo(p,x)),d.closePath(),l.fill(d),l.stroke(d)}),n.water.forEach(f=>{l.fill(f.path,"evenodd"),l.stroke(f.path)}),n.piers.forEach(f=>{f.path&&l.fill(f.path)});const h=l.getImageData(0,0,o,a).data;return(f,d)=>{const p=Math.floor((f-t)/s),x=Math.floor((d-e)/s);if(p<0||x<0||p>=o||x>=a)return null;const m=h[(x*o+p)*4],g=Math.round(m/8);return m%8||g===30?null:g}}function e_(n){if(!n)return Xo;const t={line:0,rail:.1,road:0,runway:.2,kerb:.4,quay:.5,coping:.7,6:.55,8:.6,1:.72},e=new Ht("#f2f6f8"),i=new Ht;return Object.fromEntries(Object.entries({...Xo,road:n>.3?"#cdd3d4":Xo.road}).map(([r,s])=>[r,`#${i.set(s).lerp(e,(t[r]??.88)*n).getHexString()}`]))}function n_(n,t,e,{maxZoom:i=17,dark:r=!1,glow:s=null,snow:o=0,onFirst:a}={}){const c=e_(o),l=new Re;e.add(l);const u=r?5070712:16777215,h=R=>{s&&(R.uniforms.uGlow={value:s.texture},R.uniforms.uGlowBox={value:s.box},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPlan;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPlan = position.xz;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uGlow;
uniform vec4 uGlowBox;
varying vec2 vPlan;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.9, 1.3, 0.75) * texture2D(uGlow, (vPlan - uGlowBox.xy) / (uGlowBox.zw - uGlowBox.xy)).r;`))};let f=0,d=0,p=!1;const x=[],[m,g,_,v]=n.box,M=(R,I,N)=>{const[X,F]=n.toXZ(Wl(N,R),Vl(I,R)),[H,V]=n.toXZ(Wl(N+1,R),Vl(I+1,R));return{z:R,x:I,y:N,box:[X,F,H,V],size:H-X,ready:!1,kids:null,mesh:null,used:0}},S=[];for(let R=t.cy-t.R;R<=t.cy+t.R;R+=1)for(let I=t.cx-t.R;I<=t.cx+t.R;I+=1)S.push(M(sr,I,R));const b=R=>{const[I,N,X,F]=R.box,H=document.createElement("canvas");H.width=H.height=nr;const V=H.getContext("2d"),Z=nr/(X-I),j=nr/(F-N),O=1/Z;V.fillStyle=c.base,V.fillRect(0,0,nr,nr),V.setTransform(Z,0,0,j,-I*Z,-N*j),V.lineJoin=V.lineCap="round";const W=(mt,At,It,rt)=>{mt.forEach(nt=>{Si(nt.box,R.box)&&(V.fillStyle=c[nt.kind],V.fill(nt.path,"evenodd"))});const _t=At.filter(nt=>Si(nt.box,R.box)&&nt.width>O*.7);O<5&&_t.forEach(nt=>{nt.kind===0&&nt.width>2&&(V.strokeStyle=c.kerb,V.lineWidth=nt.width+Math.max(1,O*1.6),V.stroke(nt.path))}),_t.forEach(nt=>{V.strokeStyle=nt.kind===1?c.rail:nt.kind===2?c.runway:c.road,V.lineWidth=nt.kind===1?Math.max(1.1,O):Math.max(nt.width,O),V.stroke(nt.path),nt.kind===1&&O<.9&&(V.lineCap="butt",V.setLineDash([.5,2]),V.lineWidth=3,V.stroke(nt.path),V.setLineDash([]),V.lineCap="round")});const U=It.filter(nt=>Si(nt.box,R.box));if(rt){const nt=n.shorePaths.filter(tt=>Si(tt.box,R.box));for(const[tt,at]of[[c.line,Math.max(6.4,O*3)],[c.coping,Math.max(5,O*1.6)]])V.strokeStyle=tt,V.lineWidth=at,nt.forEach(it=>V.stroke(it.path))}V.globalCompositeOperation="destination-out",V.fillStyle="#000",U.forEach(nt=>V.fill(nt.path,"evenodd")),V.globalCompositeOperation="source-over",rt&&n.piers.forEach(nt=>{nt.big&&Si(nt.box,R.box)&&(V.fillStyle=c.quay,V.fill(nt.path),V.strokeStyle=c.line,V.lineWidth=Math.max(.7,O),V.stroke(nt.path))})},Q=I>=m&&N>=g&&X<=_&&F<=v;if(!Q){V.save();const mt=new Path2D;mt.rect(I-10,N-10,X-I+20,F-N+20),mt.rect(m,g,_-m,v-g),V.clip(mt,"evenodd"),W(n.farCover,n.farWays,n.far,!1),V.restore()}if(Si(R.box,n.box)){if(V.save(),!Q){const mt=new Path2D;mt.rect(m,g,_-m,v-g),V.clip(mt)}W([...n.yards,...n.cover],n.ways,n.water,!0),V.restore()}const lt=new pi(H);return lt.flipY=!1,lt.colorSpace=we,lt.anisotropy=8,lt},y=R=>{const[I,N,X,F]=R.box,H=R.z<14?32:12,V=H+1,Z=new Float32Array(V*V*3),j=new Float32Array(V*V*2),O=[];for(let lt=0;lt<V;lt+=1)for(let mt=0;mt<V;mt+=1){const At=lt*V+mt,It=I+(X-I)*mt/H,rt=N+(F-N)*lt/H;Z.set([It,t.height(It,rt),rt],At*3),j.set([mt/H,lt/H],At*2),mt<H&&lt<H&&O.push(At,At+V,At+1,At+1,At+V,At+V+1)}const W=new ge;W.setAttribute("position",new Be(Z,3)),W.setAttribute("uv",new Be(j,2)),W.setIndex(O),W.computeVertexNormals(),R.tex=b(R);const Q=new Sn({map:R.tex,alphaTest:.5,color:u});Q.onBeforeCompile=h,Q.customProgramCacheKey=()=>`land${r}`,R.mesh=new ae(W,Q),R.mesh.receiveShadow=!0,R.mesh.visible=!1,l.add(R.mesh),R.ready=!0,d+=1},T=R=>{R.kids&&R.kids.forEach(T),R.kids=null,R.mesh&&(l.remove(R.mesh),R.mesh.geometry.dispose(),R.mesh.material.dispose(),R.tex.dispose(),R.mesh=null,R.ready=!1,d-=1)},E=new G,w=new js,C=new jt,L=new Dn,B=(R,I)=>{const[N,X,F,H]=R.box,V=Math.hypot(Math.max(N-E.x,0,E.x-F),E.y-De,Math.max(X-E.z,0,E.z-H));L.min.set(N,-5,X),L.max.set(F,900,H);const Z=w.intersectsBox(L);if(R.ready||x.push([V+(Z?0:1e5)-1e6,R]),R.used=f,R.z<(Si(R.box,n.box)?i:13)&&Z&&V<R.size*I){if(R.kids||(R.kids=[0,1,2,3].map(j=>M(R.z+1,R.x*2+(j&1),R.y*2+(j>>1)))),R.kids.every(j=>j.ready)){R.kids.forEach(j=>B(j,I));return}R.kids.forEach(j=>{j.ready||x.push([V-j.z,j])})}R.mesh&&(R.mesh.visible=!0)};return{group:l,update(R,I){f+=1,E.copy(R.position),w.setFromProjectionMatrix(C.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),l.children.forEach(F=>{F.visible=!1}),x.length=0;const N=I/2/Math.tan(R.fov*Math.PI/360)/(nr*1.1);S.forEach(F=>B(F,N)),x.sort((F,H)=>F[0]-H[0]);const X=performance.now();for(let F=0;F<x.length&&performance.now()-X<(p?9:40);F+=1)x[F][1].ready||y(x[F][1]);if(!p&&S.every(F=>F.ready)&&(p=!0,a==null||a()),d>170&&f%60===0){const F=H=>{H.kids&&(H.kids.forEach(F),H.kids.every(V=>!V.kids&&f-V.used>200)&&(H.kids.forEach(T),H.kids=null))};S.forEach(F)}},get stats(){return{live:d,waiting:x.length}},dispose(){S.forEach(T),e.remove(l)}}}function i_(n,{dark:t,samples:e}){const i=new qn(2,2,{samples:e,type:Di,depthTexture:new Da(2,2,Vn)}),r=new un({depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:i.texture},tDepth:{value:i.depthTexture},uPx:{value:new vt},uWide:{value:1},uNear:{value:1},uFar:{value:2},uAngle:{value:1},uInk:{value:new Ht(t?330771:2767424)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
      uniform sampler2D tColor, tDepth;
      uniform vec2 uPx;
      uniform float uNear, uFar, uAngle, uWide;
      uniform vec3 uInk;
      varying vec2 vUv;
      // One over distance is linear across any flat surface on screen, so its second difference is zero except at an edge
      float inv(vec2 o) { return mix(1.0 / uNear, 1.0 / uFar, texture2D(tDepth, vUv + o * uPx).x); }
      void main() {
        vec4 col = texture2D(tColor, vUv);
        float w = uWide, c = inv(vec2(0.0));
        vec4 k = 2.0 * c - vec4(inv(vec2(w, 0.0)) + inv(vec2(-w, 0.0)), inv(vec2(0.0, w)) + inv(vec2(0.0, -w)), inv(vec2(w)) + inv(vec2(-w)), inv(vec2(w, -w)) + inv(vec2(-w, w)));
        // Full ink on the near side of an edge and only a little on the far side keeps the line one pen-stroke wide
        k = max(k, -0.3 * k) * vec4(1.0, 1.0, 0.7, 0.7);
        float e = max(max(k.x, k.y), max(k.z, k.w));
        float d = 1.0 / c;
        float line = smoothstep(0.7, 2.6, e * d / (uAngle * w)) * mix(0.78, 0.0, smoothstep(250.0, 4200.0, d));
        gl_FragColor = vec4(mix(col.rgb, uInk, line), 1.0);
        #include <colorspace_fragment>
      }`}),s=new Ua,o=new Ca,a=new ae(new ui(2,2),r);a.frustumCulled=!1,s.add(a);const c=new vt;return{render(l,u){n.getDrawingBufferSize(c),(i.width!==c.x||i.height!==c.y)&&i.setSize(c.x,c.y);const h=r.uniforms;h.uPx.value.set(1/c.x,1/c.y),h.uWide.value=Math.max(1,n.getPixelRatio()*.75),h.uNear.value=u.near,h.uFar.value=u.far,h.uAngle.value=2*Math.tan(u.fov*Math.PI/360)/c.y,n.setRenderTarget(i),n.render(l,u),n.setRenderTarget(null),n.render(s,o)},dispose(){i.depthTexture.dispose(),i.dispose(),r.dispose(),a.geometry.dispose()}}}function wr(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new ge;let l=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=ql(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);const p=ql(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function ql(n){let t,e,i,r=-1,s=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.array.length}const o=new t(s);let a=0;for(let l=0;l<n.length;++l)o.set(n[l].array,a),a+=n[l].array.length;const c=new Be(o,e,i);return r!==void 0&&(c.gpuType=r),c}const ir=n=>{const t=Math.sin(n*91.7+4.1)*43758.5453;return t-Math.floor(t)},Ya=(n,t)=>{const e=new Ht(t),i=n.attributes.position.count,r=new Float32Array(i*3);for(let s=0;s<i;s+=1)r.set([e.r,e.g,e.b],s*3);return n.setAttribute("color",new Be(r,3)),n.deleteAttribute("uv"),n.index?n.toNonIndexed():n},Cs=(n,t,e,i,r)=>{const s=new Fa(n,r);return s.scale(1,.92,1),s.translate(t,e,i),Ya(s,16777215)},Ps=(n,t,e,i)=>{const r=new Ks(n,t,i);return r.translate(0,e,0),Ya(r,14871780)},Yl=(n,t,e)=>{const i=new wn(n*.7,n,t,e);return i.translate(0,t/2,0),Ya(i,9075304)},r_={leafy:[()=>[Yl(.035,.42,5),Cs(.3,0,.62,0,1),Cs(.21,.17,.5,.08,1),Cs(.2,-.15,.52,-.1,1)],()=>[Cs(.36,0,.6,0,0)]],fir:[()=>[Yl(.03,.2,5),Ps(.23,.45,.36,8),Ps(.17,.4,.58,8),Ps(.11,.34,.83,8)],()=>[Ps(.2,.88,.55,5)]]},s_=[12168866,11379351,12761260,10853523,11839645],o_=new Ht(16054264),a_=[8827027,8104073,9615251,7315076,10140565];function c_(n,t,e,{dark:i,limit:r,snow:s=0,bare:o=!1}){const a=new Re,c=[],l=new Map,u=[],[h,f,d,p]=n.box,x=13,m={0:.1,1:.85,3:.006,4:.06,5:.26,20:.035};let g=0;for(let B=f;B<p;B+=x)for(let R=h;R<d;R+=x){g+=1;const I=R+ir(g)*x,N=B+ir(g+.5)*x,X=e(I,N),F=m[X];F&&ir(g+.25)<F*(Math.hypot(I,N)>3800?.6:1)&&u.push([I,N,X,ir(g+.75)])}const _=Math.min(1,r/u.length),v=Math.abs(n.lat)>44?.55:Math.abs(n.lat)>36?.25:.08;u.forEach(([B,R,I,N],X)=>{if(ir(X+.33)>_)return;const F=ir(X+.9)<(I===1?v:v*.35)?"fir":"leafy",H=`${F},${Math.floor(B/1100)},${Math.floor(R/1100)}`;l.has(H)||l.set(H,[]),l.get(H).push([B,R,(I===1?11:8)+N*7,X])});const M={};Object.entries(r_).forEach(([B,R])=>{M[B]=R.map(I=>{const N=wr(I());return c.push(N),N})});const S=new Sn({vertexColors:!0});c.push(S);const b=new jt,y=new ln,T=new G(0,1,0),E=new G,w=new G,C=new Ht,L=[];return l.forEach((B,R)=>{const[I,N,X]=R.split(","),F=M[I].map(H=>new jr(H,S,B.length));B.forEach(([H,V,Z,j],O)=>{b.compose(E.set(H,t.height(H,V),V),y.setFromAxisAngle(T,j),w.set(Z,Z*(I==="fir"?1.35:1),Z)),C.set((o&&I!=="fir"&&n.lat>30?s_:a_)[j%5]).lerp(o_,s*(I==="fir"?.42:.4)).multiplyScalar((i?.55:1)*(I==="fir"?.86:1)),F.forEach(W=>{W.setMatrixAt(O,b),W.setColorAt(O,C)})}),F.forEach(H=>{H.castShadow=!0,H.computeBoundingSphere(),a.add(H)}),L.push({lods:F,x:(Number(N)+.5)*1100,z:(Number(X)+.5)*1100})}),{root:a,count:Math.round(u.length*_),update(B){L.forEach(R=>{const I=Math.hypot(B.position.x-R.x,B.position.y,B.position.z-R.z)<1900;R.lods[0].visible=I,R.lods[1].visible=!I})},dispose(){L.forEach(B=>B.lods.forEach(R=>R.dispose())),c.forEach(B=>B.dispose())}}}function l_(n){const t=new Re,e=[],i=n?12176342:2372667,r=new Wr({color:i,side:Me,transparent:!0,opacity:.85,depthWrite:!1});e.push(r);const s=o=>{e.push(o);const a=new ae(o,r);return a.rotation.x=-Math.PI/2,a.renderOrder=1,a};t.add(s(new Js(.994,1,180)));for(let o=0;o<360;o+=10){const a=o%30===0,c=new ui(a?.008:.005,a?.06:.032);c.translate(0,1-(a?.03:.016),0),c.rotateZ(-o*Math.PI/180),t.add(s(c))}return["N","E","S","W"].forEach((o,a)=>{const c=document.createElement("canvas");c.width=c.height=128;const l=c.getContext("2d");l.font="800 104px Archivo, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillStyle=`#${i.toString(16).padStart(6,"0")}`,l.fillText(o,64,68);const u=new pi(c),h=new ui(.11,.11),f=new Wr({map:u,transparent:!0,depthWrite:!1,side:Me});u.colorSpace=we,u.anisotropy=8,e.push(u,f,h);const d=new ae(h,f),p=a*Math.PI/2;d.rotation.set(-Math.PI/2,0,-p),d.position.set(Math.sin(p)*1.08,0,-Math.cos(p)*1.08),d.renderOrder=1,t.add(d)}),t.position.y=.9,t.visible=!1,{root:t,around(o){if(t.visible=!!o,!o)return;t.position.x=o.x,t.position.y=Math.min(.9,Math.max(.15,o.L*.012))+(o.y||0),t.position.z=o.z;const a=Math.max(5,o.L*.85);t.scale.set(a,1,a)},dispose(){e.forEach(o=>o.dispose())}}}const an=256;let qo=null;function u_(){let n=7;const t=()=>(n=n*16807%2147483647,n/2147483647),e=[];for(;e.length<52;){const _=Math.round((t()*2-1)*22),v=Math.round((t()*2-1)*22),M=Math.hypot(_,v);M<2.5||M>22||t()>(_/M)**2+.12||e.push([_,v,M**-1.55,t()*Math.PI*2])}const i=an*an,r=new Float32Array(i),s=new Float32Array(i),o=new Float32Array(i),a=Math.PI*2/an;let c=0,l=0;const u=Float32Array.from({length:4096},(_,v)=>Math.sin(v/4096*Math.PI*2)),h=_=>u[_/(Math.PI*2)*4096&4095];for(let _=0;_<an;_+=1)for(let v=0;v<an;v+=1){const M=_*an+v;for(const[S,b,y,T]of e){const E=(S*v+b*_)*a+T+400*Math.PI,w=h(E+Math.PI/2)*y;r[M]+=h(E)*y,s[M]+=w*S,o[M]+=w*b}c+=s[M]**2+o[M]**2,l+=r[M]**2}c=Math.sqrt(c/i)*3.2,l=Math.sqrt(l/i)*3;const f=(_,v)=>{const M=Array.from({length:_*_},()=>[t(),t()]);return(S,b)=>{const y=S/an*_,T=b/an*_,E=Math.floor(y),w=Math.floor(T);let C=9,L=9;for(let B=-1;B<=1;B+=1)for(let R=-1;R<=1;R+=1){const I=M[(w+B+_)%_*_+(E+R+_)%_],N=Math.hypot(E+R+I[0]-y,w+B+I[1]-T);N<C?(L=C,C=N):N<L&&(L=N)}return Math.max(0,1-(L-C)*v)}},d=f(9,1.5),p=f(21,1.4),x=new Uint8Array(i*4),m=_=>Math.max(0,Math.min(255,Math.round((_*.5+.5)*255)));for(let _=0;_<an;_+=1)for(let v=0;v<an;v+=1){const M=_*an+v;x.set([m(s[M]/c),m(o[M]/c),m(r[M]/l),Math.min(255,255*(d(v,_)*.55+p(v,_)*.45))],M*4)}const g=new Yg(x,an,an,pn);return g.wrapS=g.wrapT=Hr,g.magFilter=cn,g.minFilter=_r,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}const h_=()=>(qo=qo||u_(),qo),hh=`
  uniform float uTime, uHaze, uIce, uSea, uMirrorOn, uPlane;
  uniform vec3 uSheet, uCrack, uDeep, uShallow, uCrest, uFoam, uHorizon, uZenith, uSun, uGlint;
  uniform vec4 uBox, uLampBox;
  uniform vec2 uDrift; // how far the water has run past a ship that is held in place
  uniform sampler2D uShore, uLamps, uWaves, uMirror;
  uniform mat4 uMirrorAt;
  varying vec3 vP;
  vec2 hash(vec2 p) { p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453) * 2.0 - 1.0; }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(dot(hash(i), f), dot(hash(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
               mix(dot(hash(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y);
  }
  // Ice floes: distance to the edge of the nearest cell, and that cell's own number
  vec3 floes(vec2 p) {
    vec2 n = floor(p), f = fract(p); float a = 8.0, b = 8.0, id = 0.0;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(i, j), h = hash(n + g) * 0.5 + 0.5; float d = length(g + h * 0.86 - f);
      if (d < a) { b = a; a = d; id = h.x; } else if (d < b) b = d;
    }
    return vec3(b - a, id, a);
  }
  // One train of waves: the patch laid down \`size\` metres across, turned, and running at the speed waves that long travel
  vec3 train(vec2 p, float size, float turn, float speed) {
    float c = cos(turn), s = sin(turn);
    vec2 q = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);
    vec3 t = texture2D(uWaves, vec2(q.x - uTime * speed, q.y) / size).xyz * 2.0 - 1.0;
    return vec3(c * t.x - s * t.y, s * t.x + c * t.y, t.z);
  }
  float lace(vec2 p) { return texture2D(uWaves, p / 13.0).a * 0.6 + texture2D(uWaves, p.yx / 5.3 + 0.37).a * 0.4; }
  float froth(float amount, float net) { float t = mix(0.92, 0.06, amount); return smoothstep(t, t + 0.42, net) * smoothstep(0.0, 0.08, amount); }
  vec4 mirrored(vec2 o) {
    vec4 q = uMirrorAt * vec4(vP.x, uPlane, vP.z, 1.0);
    return texture2D(uMirror, q.xy / q.w + o);
  }
  vec3 shade(vec2 more, float foam, float calm, float dim, float cut, vec2 at_) {
    vec3 to = cameraPosition - vP;
    float d = length(to);
    vec3 V = to / d;
    vec2 p = vP.xz, w = p - uDrift, uv = (p - uBox.xy) / (uBox.zw - uBox.xy);
    bool inside_ = uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0;
    float open = inside_ ? texture2D(uShore, uv).r : 1.0;
    // Gusts roughen the water in patches; quays and beaches shelter it
    float gust = noise(w / 620.0 + uTime * 0.004) + noise(w / 170.0 - uTime * 0.01) * 0.6;
    float sea = uSea * (0.82 + gust * 0.75) * mix(0.35, 1.0, smoothstep(0.5, 1.0, open));
    vec3 a = train(w, 173.0, 0.35, 4.6), b = train(w + 31.0, 61.0, -0.25, 2.8), c = train(w, 23.0, 0.7, 1.7), e = train(w - 17.0, 9.7, -0.6, 1.1);
    vec2 wind = (a.xy * 0.15 + b.xy * 0.19 * calm + c.xy * 0.21 * calm + e.xy * 0.15 * calm) * sea;
    float swell = (a.z * 0.5 + b.z * 0.35 + c.z * 0.15) * sea;
    vec2 slope = wind * mix(0.35, 1.0, calm) + more;
    vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
    // Far off, only the faces turned towards you are seen, so water never quite becomes a mirror
    float face = max(dot(N, V), 0.0), lift = sea * 0.11 * smoothstep(60.0, 1500.0, d);
    float sheen = 0.025 + 0.975 * pow(1.0 - clamp(face + lift, 0.0, 1.0), 4.2);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y) + lift;
    vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.5));
    if (uMirrorOn > 0.01 && abs(vP.y - uPlane) < 2.6) {
      // Ripples smear a reflection down towards you
      vec2 o = vec2(slope.x * V.z - slope.y * V.x, slope.x * V.x + slope.y * V.z) * vec2(0.10, 0.22) * clamp(70.0 / d + 0.12, 0.0, 1.0);
      float run = 0.006 + 0.02 * sea * clamp(120.0 / d, 0.0, 1.0);
      vec4 m = mirrored(o) * 0.4 + mirrored(o * 1.3 + vec2(0.0, run)) * 0.35 + mirrored(o * 0.7 + vec2(0.0, run * 2.2)) * 0.25;
      sky = mix(sky, m.rgb / max(m.a, 0.001), m.a * uMirrorOn);
      sheen = mix(sheen, max(sheen, 0.34), m.a * uMirrorOn);
    }
    float lit = dot(N, uSun);
    vec3 body = mix(uDeep, uShallow, 1.0 - smoothstep(0.55, 0.98, open));
    // Light comes through the thin tops of the waves
    body = mix(body, uCrest, clamp(0.16 + swell * 0.42 + (lit - uSun.y) * 1.3, 0.0, 1.0) * 0.62);
    vec3 col = mix(body, sky, sheen);
    float spark = pow(max(dot(R, uSun), 0.0), mix(260.0, 40.0, smoothstep(50.0, 1200.0, d)));
    col += uGlint * spark * (0.16 - 0.08 * smoothstep(50.0, 1500.0, d));
    col *= 1.0 - dim;
    float net = lace(at_ + slope * 1.5);
    // Whitecaps where a gust steepens the crests
    foam = max(foam, smoothstep(0.52, 0.95, swell + b.z * 0.25 * sea) * smoothstep(0.75, 1.15, sea) * 0.55 * calm);
    // Scattered small caps and flecks, near enough to see: what the eye follows as a ship sails past them
    float fleck = noise(w / vec2(6.0, 11.0) + uTime * 0.05) + noise(w / 41.0) * 0.55 + b.z * 0.12;
    foam = max(foam, smoothstep(0.29, 0.52, fleck) * 0.8 * calm * smoothstep(0.75, 1.0, open) * smoothstep(0.45, 0.85, sea) * exp(-d / 900.0));
    if (inside_) {
      float edge = 0.55 + 0.05 * sin(uTime * 0.7 + p.x * 0.05) + 0.12 * noise(p / 14.0 + uTime * 0.1);
      foam = max(foam, (1.0 - smoothstep(edge - 0.05, edge + 0.16, open)) * 0.72);
    }
    float white = froth(clamp(foam, 0.0, 1.0), net);
    col = mix(col, uCrest, clamp(foam, 0.0, 1.0) * 0.4);
    col = mix(col, uFoam * (0.72 + 0.16 * net + 0.16 * lit), white * 0.92);
    if (uIce > 0.01) {
      float shoreward = inside_ ? 1.0 - smoothstep(0.5, 1.0, open) : 0.0;
      // Freezes from the banks out; open leads follow a slow noise. A ship's track stays broken.
      float lead = noise(p / 420.0) * 0.8 + noise(p / 130.0) * 0.35, cover = uIce * 1.25 - 0.5 + shoreward * uIce * 1.1;
      float firm = smoothstep(-0.05, 0.12, cover - lead * 0.9) * (1.0 - cut);
      vec2 q = p + vec2(noise(p / 19.0), noise(p / 19.0 + 9.0)) * 7.0;
      vec3 big = floes(q / 46.0), small = floes(q / 13.0);
      float near = exp(-d / 2600.0), gap = mix(0.10, 0.02, firm);
      float plate = mix(1.0, smoothstep(gap, gap + 0.07, big.x), near) * mix(1.0, smoothstep(gap * 1.4, gap * 1.4 + 0.12, small.x) * 0.55 + 0.45, exp(-d / 900.0) * (1.0 - firm * 0.7));
      // Thinner cover breaks into separate floes
      plate *= mix(step(big.y, 0.25 + uIce * 0.9), 1.0, firm);
      vec3 sheet = mix(uSheet, uCrack, (0.10 + 0.22 * big.y) * 0.7 + noise(p / 38.0) * 0.12);
      float laid = smoothstep(-0.32, 0.0, cover - lead * 0.9) * (1.0 - cut * mix(1.0, 0.3, step(0.62, small.y)));
      col = mix(col, mix(uCrack, sheet, plate), laid * mix(0.92, 1.0, firm) * mix(plate, 1.0, firm));
    }
    #ifdef LAMPS
      vec2 away = normalize(p - cameraPosition.xz), lit_ = p + slope * 90.0;
      float lamp = 0.0;
      for (int i = 0; i < 5; i++) lamp += texture2D(uLamps, (lit_ + away * float(i) * 45.0 - uLampBox.xy) / (uLampBox.zw - uLampBox.xy)).r;
      col += vec3(1.0, 0.7, 0.38) * lamp * 0.035 * (0.7 + c.z * 0.5);
    #endif
    return mix(col, uHorizon, 1.0 - exp(-pow(d * uHaze, 2.0)));
  }`;function f_(n,t,e,{mobile:i}){const r=new qn(2,2,{type:Di,samples:0}),s=new tn,o=new vt,a=new jt,c=new jt().makeScale(-1,1,1),l=new Gn,u=new G(0,1,0),h=new de,f=new de,d=new Ht,p=new jt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return e.uMirror.value=r.texture,s.layers.set(1),s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1,{render(x,m,g){if(e.uMirrorOn.value=g,e.uPlane.value=m,g<.01)return;n.getDrawingBufferSize(o).multiplyScalar(i?.35:.5).floor(),(r.width!==o.x||r.height!==o.y)&&r.setSize(o.x,o.y),a.set(1,0,0,0,0,-1,0,2*m,0,0,1,0,0,0,0,1),s.matrixWorldInverse.copy(c).multiply(x.matrixWorldInverse).multiply(a),s.matrixWorld.copy(s.matrixWorldInverse).invert(),s.projectionMatrix.copy(x.projectionMatrix),s.projectionMatrix.elements[8]*=-1,e.uMirrorAt.value.copy(p).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),l.set(u,-m-.02).applyMatrix4(s.matrixWorldInverse),h.set(l.normal.x,l.normal.y,l.normal.z,l.constant);const _=s.projectionMatrix.elements;f.set((Math.sign(h.x)+_[8])/_[0],(Math.sign(h.y)+_[9])/_[5],-1,(1+_[10])/_[14]),h.multiplyScalar(2/h.dot(f)),_[2]=h.x,_[6]=h.y,_[10]=h.z+1,_[14]=h.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();const v=n.shadowMap.autoUpdate,M=n.getClearAlpha();n.getClearColor(d),n.shadowMap.autoUpdate=!1,n.setClearColor(0,0),n.setRenderTarget(r),n.clear(),n.render(t,s),n.setRenderTarget(null),n.setClearColor(d,M),n.shadowMap.autoUpdate=v},dispose(){r.dispose()}}}const fh=12046562;function d_(n){const[t,e,i,r]=n.box,s=1024,o=h=>{const f=document.createElement("canvas");return f.width=f.height=h,f},a=o(s),c=a.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,s,s),c.setTransform(s/(i-t),0,0,s/(r-e),-t*s/(i-t),-e*s/(r-e)),c.fillStyle="#fff",n.water.forEach(h=>c.fill(h.path,"evenodd")),c.fillStyle="#000",n.piers.forEach(h=>{h.big&&c.fill(h.path)}),c.strokeStyle="#fff",c.lineWidth=60,n.water.forEach(h=>{const f=h.box[2]-h.box[0],d=h.box[3]-h.box[1];Math.min(f,d)<90&&Math.max(f,d)<330&&c.stroke(h.path)});const l=o(256);l.getContext("2d").drawImage(a,0,0,256,256),c.setTransform(1,0,0,1,0,0),c.globalAlpha=.5,c.drawImage(l,0,0,s,s);const u=new pi(a);return u.flipY=!1,u}function p_(n,{dark:t,horizon:e,haze:i,sunDir:r,glow:s,ice:o=0}){const a=d_(n),c=g=>({value:new Ht(g)}),l={uTime:{value:0},uDrift:{value:new vt},uSea:{value:n.open?1.15:.8},uShore:{value:a},uBox:{value:new de(...n.box)},uHaze:{value:i},uHorizon:c(e),uZenith:c(t?661030:fh),uDeep:c(t?662571:4156032),uShallow:c(t?1520713:8826294),uCrest:c(t?2379882:9419976),uFoam:c(t?8363186:16514557),uSun:{value:r},uGlint:c(t?2767436:16773330),uWaves:{value:h_()},uMirror:{value:null},uMirrorAt:{value:new jt},uMirrorOn:{value:0},uPlane:{value:0},uIce:{value:o},uSheet:c(t?7177367:15857142),uCrack:c(t?2835802:10467526),uLamps:{value:(s==null?void 0:s.texture)||null},uLampBox:{value:(s==null?void 0:s.box)||new de(0,0,1,1)}},u=s?{LAMPS:1}:{},h=new un({uniforms:l,defines:u,vertexShader:"varying vec3 vP; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`${hh}
      void main() {
        gl_FragColor = vec4(shade(vec2(0.0), 0.0, 1.0, 0.0, 0.0, vP.xz - uDrift), 1.0);
        #include <colorspace_fragment>
      }`}),f=new Js(0,1,48,14),d=f.attributes.position;for(let g=0;g<d.count;g+=1){const _=Math.hypot(d.getX(g),d.getY(g)),v=_?64e3*(4**(_*7)-1)/(4**7-1)/_:0;d.setXY(g,d.getX(g)*v,d.getY(g)*v)}const p=new ae(f.rotateX(-Math.PI/2),h);p.frustumCulled=!1;const x=n.levels.geometry(),m=x&&new ae(x,h);return m&&(m.frustumCulled=!1),{mesh:p,upper:m,uniforms:l,defines:u,dispose(){a.dispose(),x==null||x.dispose(),p.geometry.dispose(),h.dispose()}}}function m_(n,t,e){const i=new un({side:qe,depthWrite:!1,depthTest:!1,uniforms:{uSun:{value:t},uH:{value:new Ht(e)},uZ:{value:new Ht(n?661030:fh)}},vertexShader:"varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
      uniform vec3 uSun, uH, uZ;
      varying vec3 vD;
      void main() {
        vec3 d = normalize(vD);
        vec3 c = mix(uH, uZ, pow(clamp(d.y, 0.0, 1.0), 0.55));
        c += vec3(1.0, 0.9, 0.7) * ${n?"0.0":"pow(max(dot(d, uSun), 0.0), 900.0) * 1.5 + vec3(1.0, 0.9, 0.75) * pow(max(dot(d, uSun), 0.0), 9.0) * 0.12"};
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`}),r=new ae(new Qs(100,32,20),i);return r.frustumCulled=!1,r.renderOrder=-10,{mesh:r,dispose(){r.geometry.dispose(),i.dispose()}}}const Rn=(n,t,e,i,r,s,o)=>{const a=new xn(n,t,e).translate(i,r,s).toNonIndexed(),c=a.attributes.position.count,l=new Ht(o),u=new Float32Array(c*3);for(let h=0;h<c;h+=1)u.set([l.r,l.g,l.b],h*3);return a.setAttribute("color",new Be(u,3)),a.deleteAttribute("uv"),a},Ei=De+1.1,Ds=-5-Ke;function g_(n){const t=[Rn(1.3,Ei-Ds,n,0,(Ei+Ds)/2,n/2,6126194),Rn(2,.25,n,0,Ei+.1,n/2,14277846)],e=Math.max(3,Math.round(n/3));for(let r=0;r<=e;r+=1){t.push(Rn(1.9,Ei-Ds-1,.35,0,(Ei+Ds+1)/2,r/e*n,5006943));for(const s of[-.9,.9])t.push(Rn(.12,1.1,.12,s,Ei+.75,r/e*n,15055164))}for(const r of[-.9,.9])t.push(Rn(.12,.12,n,r,Ei+1.3,n/2,15055164));const i=wr(t);return t.forEach(r=>r.dispose()),i}function x_(n,{dark:t,water:e}){const i=new Re,r=[],s=[],o=yh[n.id]||[];if(!o.length)return{root:i,chambers:[],level:()=>null,guide(){},set(){},update(){},dispose(){}};const a=new Sn({vertexColors:!0,color:t?8885411:16777215});r.push(a);const c=(f,d=i)=>{r.push(f);const p=new ae(f,a);return p.castShadow=p.receiveShadow=!0,d.add(p),p};i.position.y=Ke;const l=new Re;l.position.y=-Ke,i.add(l);const u=o.map(({name:f,small:d,gates:p},x)=>{const m=p.map(([I,N,X,F,H,V])=>[n.toXZ(I,N),n.toXZ(X,F),n.toXZ(H,V)]),g=m[1][1][0]-m[0][1][0],_=m[1][1][1]-m[0][1][1],v=Math.hypot(g,_),M=g/v,S=_/v;m.forEach(([I,N,X],F)=>{const H=[I,X].map(V=>{const Z=N[0]-V[0],j=N[1]-V[1],O=Math.hypot(Z,j),W=new Re;W.position.set(V[0],0,V[1]),c(g_(O),W),i.add(W);const Q=Math.atan2(Z,j),lt=(Math.atan2(-M,-S)-Q+Math.PI*3)%(Math.PI*2)-Math.PI;return W.rotation.y=Q,{hinge:W,shut:Q,turn:lt*.97}});s.push({leaves:H,x:N[0],z:N[1],ux:M,uz:S,wide:Math.hypot(X[0]-I[0],X[1]-I[1]),open:0,want:0,near:!1,upper:F===0,n:x})});for(const I of[0,2]){const N=m[0][I],X=m[1][I],F=new Re,H=(N[0]-m[0][1][0])*-S+(N[1]-m[0][1][1])*M>0?1:-1,V=X[0]-N[0],Z=X[1]-N[1],j=Math.hypot(V,Z)+(d?20:90),O=[Rn(d?1.4:3.2,.5,j,H*(d?1:2.2),De+.2,0,15131866),Rn(.4,.55,j,H*.5,De+.22,0,15055164)],W=d?14:24;for(let lt=-j/2+6;lt<j/2;lt+=W)O.push(Rn(.7,1,.7,H*2.6,De+.9,lt,3951182)),!d&&Math.round((lt+j/2-6)/W)%3===1&&O.push(Rn(.35,13,.35,H*7,De+6.5,lt,11187123),Rn(2.4,.3,.7,H*6,De+13,lt,11187123));const Q=wr(O);O.forEach(lt=>lt.dispose()),c(Q,F),F.position.set((N[0]+X[0])/2,0,(N[1]+X[1])/2),F.rotation.y=Math.atan2(M,S),i.add(F)}const b=(I,N)=>{const X=new ge,F=[];for(let V=1;V<I.length-1;V+=1){const[Z,j,O]=[I[0],I[V],I[V+1]];((j[1]-Z[1])*(O[0]-Z[0])-(j[0]-Z[0])*(O[1]-Z[1])>0?[Z,j,O]:[Z,O,j]).forEach(Q=>F.push(Q[0],0,Q[1]))}X.setAttribute("position",new Jt(F,3)),r.push(X);const H=new ae(X,e);return H.position.y=N,H.frustumCulled=!1,l.add(H),H},[[y,T,E],[w,C,L]]=m,B=[(T[0]+C[0])/2+12,(T[1]+C[1])/2],R=b([B,y,T,E,L,C,w,y],Ke);for(const I of[y,E])b([T,I,[T[0],I[1]]],Ke);return{name:f,x:(m[0][1][0]+m[1][1][0])/2,z:(m[0][1][1]+m[1][1][1])/2,len:v,wide:Math.hypot(E[0]-y[0],E[1]-y[1]),ux:M,uz:S,from:m[0][1],pool:R,level:Ke,want:Ke,done:0,led:!1}}),h=(f,d)=>{for(const p of u){const x=f-p.from[0],m=d-p.from[1],g=x*p.ux+m*p.uz,_=x*-p.uz+m*p.ux;if(g>=0&&g<=p.len&&Math.abs(_)<p.wide/2+14)return{c:p,a:g,b:_}}return null};return{root:i,chambers:u,gates:s,level(f,d){var p;return((p=h(f,d))==null?void 0:p.c.level)??null},guide(f){const d=h(f.x,f.z);if(f.locked=!!d,!d)return;const{c:p}=d,x=Math.max(0,p.wide/2-f.B/2-1),m=Math.max(-x,Math.min(x,d.b)),g=f.L/2+8,_=f.still&&g*2<p.len?Math.max(g,Math.min(p.len-g,d.a)):d.a;f.x=p.from[0]+p.ux*_-p.uz*m,f.z=p.from[1]+p.uz*_+p.ux*m;const v=Math.atan2(-p.ux,-p.uz);f.L>p.wide&&(f.rot=Math.cos(f.rot-v)>=0?v:v+Math.PI)},set(f){u.forEach(d=>{d.done=0,d.led=!1}),f.forEach(d=>{const p=bh(d.v),x=p&&u[p.lock];!x||x.led||(x.led=!0,x.want=p.level*Ke,(p.phase==="level"||p.phase==="leaving")&&(x.done=p.dir))}),s.forEach(d=>{const p=u[d.n],x=d.upper?-1:1;d.near=!1,f.forEach(m=>{const g=m.x-d.x,_=m.z-d.z,v=(g*d.ux+_*d.uz)*x;if(Math.abs(g*-d.uz+_*d.ux)>d.wide*.6)return;const S=Math.abs(v)-m.L/2;S<d.wide*.6&&(d.near=!0),!p.led&&v>0&&S<150&&(p.led=!0,p.want=d.upper?Ke:0)})})},update(f,d){s.forEach(p=>{const x=u[p.n],m=p.upper?Ke:0,g=_=>Math.abs(_-m)<.05;p.want=g(x.want)&&(d||g(x.level))&&(p.near||x.done===(p.upper?-1:1))?1:0}),u.forEach((p,x)=>{const m=d?Ke:s.some(g=>g.n===x&&g.open>.01)?0:f*.12;p.level+=Math.max(-m,Math.min(m,p.want-p.level)),p.pool.position.y=Math.max(.04,p.level)}),s.forEach(p=>{if(p.open===p.want)return;p.open=d?p.want:p.want>p.open?Math.min(p.want,p.open+f*.12):Math.max(p.want,p.open-f*.12);const x=p.open*p.open*(3-2*p.open);p.leaves.forEach(m=>{m.hinge.rotation.y=m.shut+m.turn*x})})},dispose(){r.forEach(f=>f.dispose())}}}const hr=n=>{const t=Math.sin(n*127.1+11.7)*43758.5453;return t-Math.floor(t)},__=[14474454,13620179,13160401,14538698,12766416,14080213],v_=[15130578,14472132,15394524,14076861,14343386,13489368],jl=[12087388,11100239,12615272,8885921,7636111,9872299,11762278,10456962],M_=[14672091,13883092,15131868,13488850];function y_(n,t){let e=null;for(let i=0;i<n.length;i+=1){const[r,s]=n[i],[o,a]=n[(i+1)%n.length],c=Math.hypot(o-r,a-s);if(c<1.5)continue;const l=(o-r)/c,u=(a-s)/c;let h=1/0,f=-1/0,d=1/0,p=-1/0;n.forEach(([M,S])=>{const b=M*l+S*u,y=-M*u+S*l;h=Math.min(h,b),f=Math.max(f,b),d=Math.min(d,y),p=Math.max(p,y)});const x=(f-h)*(p-d);if(e&&x>=e.size)continue;const m=(h+f)/2,g=(d+p)/2,_=(f-h)/2,v=(p-d)/2;e={size:x,x:m*l-g*u,z:m*u+g*l,..._>=v?{ux:l,uz:u,w:_,d:v}:{ux:-u,uz:l,w:v,d:_}}}return e&&(e.fit=t/e.size),e}function b_(n,t,e,i){const r=new Ht(16185850),s=[],o=[],a=new Ht,c=(...u)=>u.forEach(h=>{s.push(...h),o.push(a.r,a.g,a.b)});n.buildings.forEach((u,h)=>{const f=t.height((u.box[0]+u.box[2])/2,(u.box[1]+u.box[3])/2)+u.h,d=hr(h+5),p=y_(u.rings[0],u.area),x=(v,M,S)=>[p.x+v*p.ux-M*p.uz,f+S,p.z+v*p.uz+M*p.ux];if(p&&u.area<480&&u.h<15&&p.fit>.6&&u.rings[0].length<14){const v=hr(Math.floor(p.x/260)*31+Math.floor(p.z/260)*17)*.55+d*.45;a.set(v>.42?jl[[0,1,2,6,7][Math.floor(hr(h)*5)]]:jl[3+Math.floor(hr(h)*3)]).lerp(r,i*(.62+d*.25)).multiplyScalar(e);const M=p.w+.6,S=p.d+.6,b=Math.min(4.2,S*.62),y=M-S*.85,T=x(-M,-S,0),E=x(M,-S,0),w=x(M,S,0),C=x(-M,S,0),L=x(-y,0,b),B=x(y,0,b);c(T,B,E,T,L,B,w,L,C,w,B,L,E,B,w,C,L,T);return}a.set(M_[Math.floor(d*4)]).lerp(r,i*.8).multiplyScalar(e);const m=u.rings.map(v=>v.map(([M,S])=>new vt(M,S))),g=u.rings.flat();if(pr.triangulateShape(m[0],m.slice(1)).forEach(([v,M,S])=>{const b=(g[M][0]-g[v][0])*(g[S][1]-g[v][1])-(g[M][1]-g[v][1])*(g[S][0]-g[v][0])<0;c(...(b?[v,M,S]:[v,S,M]).map(y=>[g[y][0],f,g[y][1]]))}),!p||p.fit<.86||u.area<1500||u.h>28)return;a.set(15922417).multiplyScalar(e);const _=Math.min(7,Math.max(2,Math.round(p.w/16)));for(let v=0;v<_;v+=1){const M=((v+.5)/_-.5)*2*p.w,S=.9,b=(E,w,C)=>x(M+E*1.1,w*p.d*.62,C),y=[b(-1,-1,S),b(1,-1,S),b(1,1,S),b(-1,1,S)],T=[b(-1,-1,0),b(1,-1,0),b(1,1,0),b(-1,1,0)];c(y[0],y[2],y[1],y[0],y[3],y[2]);for(let E=0;E<4;E+=1){const w=(E+1)%4;c(T[E],y[E],y[w],T[E],y[w],T[w])}}});const l=new ge;return l.setAttribute("position",new Jt(s,3)),l.setAttribute("color",new Jt(o,3)),l.computeVertexNormals(),l}function S_(n){const t=[],e=[],i=[],r=[],s=[],o=[];n.forEach(({pts:c,y0:l,y1:u,color:h,style:f,seed:d,closed:p,lift:x=()=>0})=>{const m=p?c.length:c.length-1;let g=0;for(let _=0;_<m;_+=1){const[v,M]=c[_],[S,b]=c[(_+1)%c.length],y=Math.hypot(S-v,b-M);if(y<.05)continue;const T=-(b-M)/y,E=(S-v)/y,w=t.length/3,C=typeof u=="function"?u(v,M):u,L=typeof u=="function"?u(S,b):u;t.push(v,l,M,S,l,b,S,L,b,v,C,M);const B=x(v,M),R=x(S,b);i.push(g,-B,g+y,-R,g+y,L-l-R,g,C-l-B);for(let I=0;I<4;I+=1)e.push(T,0,E),r.push(h.r,h.g,h.b),s.push(f,d);o.push(w,w+1,w+2,w,w+2,w+3),g+=y}});const a=new ge;return a.setAttribute("position",new Jt(t,3)),a.setAttribute("normal",new Jt(e,3)),a.setAttribute("uv",new Jt(i,2)),a.setAttribute("color",new Jt(r,3)),a.setAttribute("kind",new Jt(s,2)),a.setIndex(o),a}function E_(n){const t=new Sn({vertexColors:!0,side:Me});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 kind;
varying vec2 vWall;
varying vec2 vKind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWall = uv;
vKind = kind;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vWall;
      varying vec2 vKind;
      float h2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <color_fragment>",`#include <color_fragment>
      float far = clamp(length(fwidth(vWall)) * 1.2, 0.0, 1.0);
      vec3 lit = vec3(0.0);
      if (vKind.x > 2.5) {
        float fender = step(fract(vWall.x / 14.0), 0.09) * smoothstep(1.4, 1.7, vWall.y);
        float wet = 1.0 - smoothstep(3.6, 4.5, vWall.y);
        float cope = smoothstep(6.1, 6.25, vWall.y);
        diffuseColor.rgb *= mix(1.0, 0.42, wet) * mix(1.0, 0.25, fender * (1.0 - far)) * mix(1.0, 1.35, cope);
      } else if (vKind.x > 1.5) {
        vec2 cell = vec2(3.4, 3.3), g = vWall / cell, f = fract(g);
        float glass = step(0.22, f.x) * step(f.x, 0.8) * step(0.3, f.y) * step(f.y, 0.82);
        float r = h2(floor(g) + vKind.y * 91.0);
        vec3 pane = mix(vec3(0.24, 0.31, 0.37), vec3(0.5, 0.59, 0.66), r * 0.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, pane, mix(glass, 0.2, far) * 0.85);
        lit = vec3(1.0, 0.78, 0.45) * step(0.66, r) * mix(glass, 0.3, far);
      } else if (vKind.x > 0.5) {
        diffuseColor.rgb *= 1.0 - 0.1 * (1.0 - far) * step(0.5, fract(vWall.x / 1.1));
        float bay = step(fract(vWall.x / 9.0 + vKind.y), 0.45) * step(vWall.y, 4.6);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5, bay * 0.8);
        lit = vec3(1.0, 0.8, 0.5) * step(fract(vWall.x / 18.0 + vKind.y), 0.05) * step(vWall.y, 5.2);
      }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += lit * ${n?"0.85":"0.0"};`)},t}function mr(n,t,e,i){const r=new jr(n,t,e.length),s=new jt;return e.forEach((o,a)=>{i(s,o,a),r.setMatrixAt(a,s)}),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r}function ga(n,t,e,i){const r=[],s=[];n.forEach(([c,l],u)=>{const h=n[Math.max(0,u-1)],f=n[Math.min(n.length-1,u+1)],d=Math.hypot(f[0]-h[0],f[1]-h[1])||1,p=-(f[1]-h[1])/d,x=(f[0]-h[0])/d,m=e(u);if(r.push(c+p*t,m,l+x*t,c-p*t,m,l-x*t,c+p*t,m-i,l+x*t,c-p*t,m-i,l-x*t),!u)return;const g=(u-1)*4,_=u*4;s.push(g,_,g+1,g+1,_,_+1,g,g+2,_,_,g+2,_+2,g+1,_+1,g+3,g+3,_+1,_+3,g+2,g+3,_+2,_+2,g+3,_+3)});const o=new ge;o.setAttribute("position",new Jt(r,3)),o.setIndex(s);const a=o.toNonIndexed();return a.computeVertexNormals(),o.dispose(),a}const dh=[[46.779,-92.0929,"Aerial Lift Bridge"],[46.75,-92.1015,"Blatnik Bridge"],[46.73,-92.143,"Bong Bridge"],[42.3118,-83.0742,"Ambassador Bridge"],[42.289,-83.0985,"Gordie Howe International Bridge"],[42.9986,-82.4236,"Blue Water Bridge"],[46.5085,-84.36,"Sault International Bridge"],[43.3,-79.7955,"Burlington Skyway"],[41.718,-87.542,"Chicago Skyway"],[53.52,9.939,"Köhlbrandbrücke"],[49.3153,-123.1387,"Lions Gate Bridge"],[22.3262,114.1178,"Stonecutters Bridge"],[35.6366,139.7637,"Rainbow Bridge"]],Zl=[[/Blue Water/i,{clear:46}],[/Sault International/i,{clear:38}],[/Burlington|Chicago Skyway/i,{clear:37}],[/Aerial Lift/i,{clear:5,tower:69,span:118,lift:!0}],[/Long Beach International Gateway|Gerald Desmond/i,{clear:62,tower:157,span:305,stay:!0}],[/Vincent Thomas/i,{clear:56,tower:111,span:457}],[/Ambassador Bridge/i,{clear:46,tower:118,span:564}],[/Gordie Howe/i,{clear:46,tower:220,span:853,stay:!0}],[/Lions Gate/i,{clear:61,tower:111,span:473}],[/K(ö|oe)hlbrand/i,{clear:53,tower:135,span:325,stay:!0}],[/Ravenel/i,{clear:57,tower:175,span:471,stay:!0}],[/Talmadge/i,{clear:56,tower:128,span:335,stay:!0}],[/Stonecutters|昂船洲/i,{clear:73,tower:298,span:1018,stay:!0}],[/Rainbow Bridge|レインボーブリッジ/i,{clear:52,tower:126,span:570}],[/Macdonald Bridge/i,{clear:47,tower:103,span:441}],[/MacKay/i,{clear:47,tower:96,span:426}],[/Bayonne Bridge/i,{clear:65}],[/Goethals/i,{clear:43}],[/Coronado/i,{clear:61}],[/Bridge of the Americas|Puente de las Am/i,{clear:61}],[/Crescent City Connection/i,{clear:52}],[/Blatnik|Bong/i,{clear:37}],[/West Seattle/i,{clear:43}],[/Schuyler|Heim/i,{clear:14}]],xa=24,w_={duluth:[[46.7509,-92.13769,46.74611,-92.13117,20],[46.7521,-92.13515,46.74758,-92.12887,20]],"two-harbors":[[47.01667,-91.67674,47.01476,-91.67144,17],[47.01719,-91.67608,47.01539,-91.67096,18]],marquette:[[46.58026,-87.389,46.57753,-87.38575,19],[46.54117,-87.39064,46.53989,-87.38738,18]]},ph=n=>(w_[n.id]||[]).map(([t,e,i,r,s])=>{const o=n.toXZ(t,e),a=n.toXZ(i,r),c=Math.hypot(a[0]-o[0],a[1]-o[1]);return{p:o,q:a,w:s,len:c,ux:(a[0]-o[0])/c,uz:(a[1]-o[1])/c}});function T_(n,t){const e={body:[],frame:[],spout:[]},i=[],r=ph(n);r.forEach((p,x)=>{const m=Math.atan2(p.ux,p.uz),g=new jt().makeRotationY(m).setPosition(p.p[0],0,p.p[1]),_=(v,M,S,b,y,T,E,w=0)=>v.push(g.clone().multiply(new jt().makeRotationZ(w).setPosition(y,T,E)).multiply(new jt().makeScale(M,S,b)));_(e.body,p.w*.78,10,p.len,0,18,p.len/2),_(e.frame,p.w*.92,.9,p.len,0,xa-.4,p.len/2);for(const v of[-1,1])_(e.frame,.3,1.1,p.len,v*p.w*.45,xa+.6,p.len/2);for(let v=2;v<p.len;v+=7.3){for(const M of[-1,0,1])_(e.frame,1.1,11,1.1,M*p.w*.36,De+5.4,v);_(e.frame,p.w*.8,1.2,1.1,0,De+9.8,v);for(const M of[-1,1])i.push({dock:x,base:g,s:M,z:v+3.6,x:M*p.w*.4,down:0,want:0,reach:10.5})}});const s=new xn(1,1,1),o=new Re,a=new jt,c=new jt,l=new jt,u=14,h=i.length?new jr(s,t.spout,i.length):null,f=(p,x)=>{const m=p.down*p.down*(3-2*p.down),g=p.s*(.12+m*2.05);l.makeScale(.5+m*.9,p.reach,2).setPosition(0,p.reach/2,0),a.copy(p.base).multiply(c.makeRotationZ(-g).setPosition(p.x,u,p.z)).multiply(l),h.setMatrixAt(x,a)};h&&(i.forEach(f),h.frustumCulled=!1,h.castShadow=!0,o.add(h)),Object.entries(e).forEach(([p,x])=>{x.length&&o.add(mr(s,t[p],x,(m,g)=>m.copy(g)))});const d=p=>{for(let x=0;x<r.length;x+=1){const m=r[x],g=p.x-m.p[0],_=p.z-m.p[1],v=g*m.ux+_*m.uz,M=g*m.uz-_*m.ux;if(Math.abs(Math.sin(p.rot-Math.atan2(m.ux,m.uz)))<.2&&v>-p.L*.3&&v<m.len+p.L*.3&&Math.abs(M)<m.w/2+p.B/2+28)return{dock:x,side:Math.sign(M),z:v}}return null};return{root:o,g:s,dockOf:d,set(p){i.forEach(x=>{x.want=0}),p.forEach(x=>{const m=x.loading&&d(x);m&&i.forEach(g=>{g.dock===m.dock&&g.s===m.side&&Math.abs(g.z-m.z)<x.L*.33&&(g.want=1)})})},update(p,x){let m=!1;i.forEach((g,_)=>{g.down!==g.want&&(g.down=x?g.want:g.want>g.down?Math.min(1,g.down+p*.4):Math.max(0,g.down-p*.4),f(g,_),m=!0)}),m&&(h.instanceMatrix.needsUpdate=!0)},dispose(){h==null||h.dispose()}}}function A_(n,t,e){const i=ph(n),r=[],s=[],o=[],a=[],c=([_,v])=>`${Math.round(_/3)},${Math.round(v/3)}`,l=dh.map(([_,v,M])=>[...n.toXZ(_,v),M]).filter(([_,v])=>Math.hypot(_,v)<6500),u=_=>{var v;return _.name||_.kind!=="rail"&&((v=l.find(([M,S,b])=>{const y=Zl.find(([T])=>T.test(b))[1];return _.pts.some((T,E)=>{const w=_.pts[Math.min(E+1,_.pts.length-1)];return Math.hypot((T[0]+w[0])/2-M,(T[1]+w[1])/2-S)<(y.span||300)*.6+40})}))==null?void 0:v[2])||""},h=n.bridges.map(_=>{var S;const v=[_.pts[0]];for(let b=1;b<_.pts.length;b+=1){const[y,T]=_.pts[b-1],[E,w]=_.pts[b],C=Math.max(1,Math.ceil(Math.hypot(E-y,w-T)/25));for(let L=1;L<=C;L+=1)v.push([y+(E-y)*L/C,T+(w-T)*L/C])}let M=0;return v.forEach(([b,y])=>{n.isWater(b,y)&&(M+=25)}),{..._,pts:v,wet:M,known:(S=Zl.find(([b])=>b.test(u(_))))==null?void 0:S[1]}}),f=new Map;h.forEach(_=>[_.pts[0],_.pts[_.pts.length-1]].forEach(v=>{const M=c(v),S=f.get(M)||{ways:[],d:1/0};S.ways.push(_),f.set(M,S)}));const d=[];f.forEach(_=>{_.ways.length===1&&(_.d=0,d.push(_))});const p=_=>_.pts.reduce((v,M,S)=>S?v+Math.hypot(M[0]-_.pts[S-1][0],M[1]-_.pts[S-1][1]):0,0);for(h.forEach(_=>{_.len=p(_)});d.length;){d.sort((v,M)=>M.d-v.d);const _=d.pop();_.ways.forEach(v=>[v.pts[0],v.pts[v.pts.length-1]].forEach(M=>{const S=f.get(c(M));S!==_&&_.d+v.len<S.d&&(S.d=_.d+v.len,d.push(S))}))}const x=new Map;h.forEach(_=>f.get(c(_.pts[0])).ways.concat(f.get(c(_.pts[_.pts.length-1])).ways).forEach(v=>{x.set(_,Math.max(x.get(_)||0,_.wet,v.wet))})),h.forEach(_=>{var R;const v=_.kind==="rail",M=x.get(_)||0,S=v&&i.some(I=>_.pts.some(([N,X])=>{const F=(N-I.p[0])*I.ux+(X-I.p[1])*I.uz;return F>-60&&F<I.len+30&&Math.abs((N-I.p[0])*-I.uz+(X-I.p[1])*I.ux)<I.w})),b=S?xa-De-.4:((R=_.known)==null?void 0:R.clear)??(M>260&&!v?18:M>60?6:5.6*Math.max(1,_.layer)),y=S?.09:v?.018:.045,T=Math.min(1e5,f.get(c(_.pts[0])).d),E=Math.min(1e5,f.get(c(_.pts[_.pts.length-1])).d);let w=0;const C=_.pts.map((I,N)=>{N&&(w+=Math.hypot(I[0]-_.pts[N-1][0],I[1]-_.pts[N-1][1]));const X=Math.min(b,Math.min(T+w,E+_.len-w)*y);return Math.max(t.height(...I)+.35,n.levels.land(...I)+De+.5+X)}),L=v?2.7:Math.max(2,_.lanes||2)*1.85+1.2,B=b>20?3:1.4;if(_.y=C,r.push(ga(_.pts,L,I=>C[I],B)),!v)for(const I of[-1,1]){const N=_.pts.map(([X,F],H)=>{const V=_.pts[Math.max(0,H-1)],Z=_.pts[Math.min(_.pts.length-1,H+1)],j=Math.hypot(Z[0]-V[0],Z[1]-V[1])||1;return[X-(Z[1]-V[1])/j*(L-.2)*I,F+(Z[0]-V[0])/j*(L-.2)*I]});r.push(ga(N,.2,X=>C[X]+.95,.95))}_.pts.forEach((I,N)=>{N%2===1&&C[N]-t.height(...I)>4&&s.push({x:I[0],z:I[1],y:C[N]-B,w:L,known:_.known})})}),new Set(h.filter(_=>{var v;return(v=_.known)==null?void 0:v.tower}).map(_=>_.known)).forEach(_=>{const v=h.filter(O=>O.known===_).flatMap(O=>O.pts.map((W,Q)=>[W[0],W[1],O.y[Q]])),M=v.reduce((O,W)=>O+W[0],0)/v.length,S=v.reduce((O,W)=>O+W[1],0)/v.length;let b=0,y=1,T=0;v.forEach(([O,W])=>{const Q=Math.hypot(O-M,W-S);Q>b&&(b=Q,y=(O-M)/Q,T=(W-S)/Q)});const E=v.map(([O,W,Q])=>[(O-M)*y+(W-S)*T,O,W,Q]).sort((O,W)=>O[0]-W[0]);let w=[0,0],C=null,L=null;if(E.forEach(([O,W,Q])=>{n.isWater(W,Q)&&((C===null||O-L>45)&&(C=O),L=O,L-C>w[1]-w[0]&&(w=[C,L]))}),w[1]-w[0]<60)return;const B=(w[0]+w[1])/2,R=O=>E.reduce((W,Q)=>Math.abs(Q[0]-O)<Math.abs(W[0]-O)?Q:W),I=O=>{const W=E.filter(lt=>Math.abs(lt[0]-O)<30),Q=W.map(lt=>-(lt[1]-M)*T+(lt[2]-S)*y);return W.length?[Math.min(...Q),Math.max(...Q)]:[0,0]},N=(O,W)=>[M+y*O-T*W,S+T*O+y*W],[X,F]=I(B),H=[X-10,F+10],V=B-_.span/2,Z=B+_.span/2;for(const O of[V,Z]){for(const W of H)a.push({p:N(O,W),h:_.tower});for(const W of[_.tower*.97,_.tower*.72])o.push([[...N(O,H[0])],W,[...N(O,H[1])],W,1.4])}const j=O=>R(O)[3];for(const O of H)if(_.stay)for(const W of[V,Z])for(let Q=1;Q<=9;Q+=1)for(const lt of[-1,1]){const mt=W+lt*Q*_.span/20;mt>E[0][0]&&mt<E[E.length-1][0]&&o.push([N(W,O),_.tower-4-(9-Q)*4,N(mt,O),j(mt),.22])}else if(_.lift){o.push([N(V,O),_.tower-2,N(Z,O),_.tower-2,1.1],[N(V,O),_.tower-10,N(Z,O),_.tower-10,1.1],[N(V,O),_.clear+13,N(Z,O),_.clear+13,.9]);for(let W=0;W<8;W+=1){const Q=V+_.span*W/8,lt=Q+_.span/8;o.push([N(Q,O),W%2?_.tower-2:_.tower-10,N(lt,O),W%2?_.tower-10:_.tower-2,.5],[N(Q,O),W%2?_.clear:_.clear+13,N(lt,O),W%2?_.clear+13:_.clear,.6])}}else{const W=Q=>Q<V?j(Q)+(_.tower-j(Q))*Math.max(0,1-(V-Q)/(_.span*.42))**1.4:Q>Z?j(Q)+(_.tower-j(Q))*Math.max(0,1-(Q-Z)/(_.span*.42))**1.4:_.clear+9+(_.tower-_.clear-9)*((Q-B)/(_.span/2))**2;for(let Q=V-_.span*.42;Q<Z+_.span*.42;Q+=18)Q<E[0][0]||Q>E[E.length-1][0]||o.push([N(Q,O),W(Q),N(Q+18,O),W(Q+18),.6],[N(Q,O),W(Q),N(Q,O),j(Q),.14])}for(let O=s.length-1;O>=0;O-=1){const W=s[O],Q=(W.x-M)*y+(W.z-S)*T;W.known===_&&Q>V-5&&Q<Z+5&&s.splice(O,1)}});const m=new Re,g=[];if(r.length){const _=wr(r);r.forEach(M=>M.dispose()),g.push(_);const v=new ae(_,e.deck);v.castShadow=v.receiveShadow=!0,m.add(v)}if(s.length){const _=new wn(1,1,1,8);g.push(_),m.add(mr(_,e.concrete,s,(v,M)=>{const S=M.y+5;v.makeScale(Math.min(2.6,M.w*.35),S,Math.min(2.6,M.w*.35)).setPosition(M.x,S/2-5,M.z)}))}if(a.length){const _=new xn(5.5,1,6.5);g.push(_),m.add(mr(_,e.tower,a,(v,M)=>v.makeScale(1,M.h+5,1).setPosition(M.p[0],M.h/2-2.5,M.p[1])))}if(o.length){const _=new wn(1,1,1,5),v=new G(0,1,0),M=new ln,S=new G,b=new G,y=new G;g.push(_),m.add(mr(_,e.tower,o,(T,[E,w,C,L,B])=>{S.set(E[0],w,E[1]),b.set(C[0],L,C[1]),y.subVectors(b,S);const R=Math.max(.1,y.length());M.setFromUnitVectors(v,y.normalize()),T.compose(S.add(b).multiplyScalar(.5),M,new G(B,R,B))}))}return{root:m,own:g}}function R_(n,t,{dark:e=!1,snow:i=0,water:r}={}){const s=new Re,o=[],a=[],c=e?.42:1,l=y=>(o.push(y),y),u=y=>l(new Sn({color:new Ht(y).multiplyScalar(e?.6:1),side:Me})),h={deck:l(new Sn({color:e?5068125:13817298,side:Me})),concrete:l(new Sn({color:e?6054762:13355711})),tower:l(new Sn({color:e?8358540:12173501})),timber:l(new Sn({color:e?5196613:13616822,side:Me}))},f=[],d=new Ht;n.buildings.forEach((y,T)=>{const E=hr(T+1),w=t.height((y.box[0]+y.box[2])/2,(y.box[1]+y.box[3])/2),C=y.area>3500||y.area>900&&y.h<22,L=d.set((C?__:v_)[Math.floor(E*6)]).multiplyScalar(c*(.88+hr(T+9)*.16)).clone();y.rings.forEach(B=>f.push({pts:B,closed:!0,y0:y.base>0?w+y.base:w-3,y1:w+y.h,color:L,style:C?1:y.area>60&&y.h>5?2:0,seed:E}))});const p=new Ht(12895161).multiplyScalar(c),x=n.levels.land;n.shore.forEach(y=>f.push({pts:y,y0:-4,y1:(T,E)=>Math.min(t.height(T,E),x(T,E)+De+2),lift:x,color:p,style:3,seed:0})),n.piers.forEach(y=>{y.big&&f.push({pts:y.pts,closed:!0,y0:-4,y1:(T,E)=>x(T,E)+De,lift:x,color:p,style:3,seed:0})});const m=new ae(l(S_(f)),l(E_(e)));m.castShadow=m.receiveShadow=!0;const g=new ae(l(b_(n,t,c,i)),l(new Sn({vertexColors:!0,side:Me})));g.castShadow=g.receiveShadow=!0,s.add(m,g);const _={timber:[],stone:[]};if(n.piers.forEach(y=>{if(y.big||y.pts.length<2)return;const T=n.levels.water(...y.pts[0])+(y.kind===1?2.2:y.kind===2||y.width<5?.75:De);if(y.closed){const E=new Hu(y.pts.map(([C,L])=>new vt(C,-L))),w=new Oa(E,{depth:.9,bevelEnabled:!1});w.rotateX(-Math.PI/2),w.translate(0,T-.9,0),w.deleteAttribute("uv"),_.timber.push(w.index?w.toNonIndexed():w)}else _[y.kind===1?"stone":"timber"].push(ga(y.pts,y.width/2,()=>T,y.kind===1?5:.8))}),Object.entries(_).forEach(([y,T])=>{if(!T.length)return;const E=new ae(l(wr(T)),y==="stone"?h.concrete:h.timber);T.forEach(w=>w.dispose()),E.castShadow=E.receiveShadow=!0,s.add(E)}),n.tanks.length){const y=l(new wn(1,1,1,36,1)),T=l(new Ks(1,1,36,1,!0)),E=u(15526626),w=u(14474196),C=L=>L.h||(L.silo?28:L.r>14?14.5:L.r>6?11:8);s.add(mr(y,E,n.tanks,(L,B)=>{const R=C(B),I=t.height(B.x,B.z);L.makeScale(B.r,R,B.r).setPosition(B.x,I+R/2,B.z)})),s.add(mr(T,w,n.tanks,(L,B)=>{const R=C(B),I=t.height(B.x,B.z),N=Math.max(.4,B.r*.09);L.makeScale(B.r*1.01,N,B.r*1.01).setPosition(B.x,I+R+N/2,B.z)}))}const v=[];n.marks.forEach(y=>{const T=t.height(y.x,y.z),E=new Re,w=(C,L,B,R,I=B/2)=>{const N=new ae(l(new wn(C,L,B,16)),R);return N.position.y=I,N.castShadow=!0,E.add(N),N};if(y.kind==="chimney"){const C=y.h||45;w(C*.028,C*.045,C,u(12892587)),a.push([y.x,T+C,y.z,1])}if(y.kind==="water_tower"){const C=y.h||34;w(1.6,2.2,C*.75,u(14672866)),w(6,5,C*.25,u(14672866),C*.87)}if(y.kind==="lighthouse"){const C=y.h||14;w(1.8,2.7,C*.82,u(16053230)),w(1.5,1.5,C*.14,u(2832704),C*.89),w(.1,1.9,C*.08,u(11022890),C),a.push([y.x,T+C*.9,y.z,2])}if(y.kind==="turbine"){const C=y.h>60?y.h:85,L=u(15856626);w(1.3,2.2,C,L);const B=new Re,R=l(new xn(2.2,C*.5,.5));R.translate(0,C*.25,0);for(let I=0;I<3;I+=1){const N=new ae(R,L);N.rotation.z=I*Math.PI*2/3,B.add(N)}B.position.set(0,C,3),E.add(B),v.push(B),a.push([y.x,T+C+2,y.z,1])}E.position.set(y.x,T,y.z),s.add(E)});const M=T_(n,{body:u(11569784),frame:u(13223354),spout:u(9674917)});s.add(M.root),o.push(M.g);const S=A_(n,t,h);s.add(S.root),o.push(...S.own);const b=x_(n,{dark:e,water:r});return s.add(b.root),o.push(b,M),{root:s,lamps:a,ore:M,locks:b,spin(y){v.forEach(T=>{T.rotation.z-=y*1.1})},dispose(){o.forEach(y=>y.dispose())}}}const ue=[],ve=[],C_=new G(0,1,0);function se(n,t,e,i,r,s,o,a=0){const c=new xn(t,e,i);a&&c.rotateX(a),c.translate(r,s,o),n.push(c)}function Qe(n,t,e,i,r=5){const s=new G(...t),o=new G(...e),a=o.clone().sub(s),c=a.length(),l=new wn(i,i,c,r,1);l.applyQuaternion(new ln().setFromUnitVectors(C_,a.normalize())),l.translate((s.x+o.x)/2,(s.y+o.y)/2,(s.z+o.z)/2),n.push(l)}function no(){return[ue,ve].map(t=>{const e=t.length?wr(t.map(i=>i.toNonIndexed())):null;return t.forEach(i=>i.dispose()),t.length=0,e})}function Kl(n){for(const f of[-9,9]){for(const d of[-15,15]){se(ue,1.7,42,1.9,f,42/2+1.5,d),se(ve,1.4,1.6,5.2,f,.9,d);for(const p of[-1.7,-.6,.6,1.7])se(ve,.8,.8,.7,f+p,.4,d)}se(ue,1.3,2,15*2,f,16,0),se(ue,1.4,2.4,15*2+4,f,42,0),Qe(ue,[f,17,-15],[f,42-1,15],.55),Qe(ue,[f,42,15],[f*.35,72,15-4],.75),Qe(ue,[f,42,-15],[f*.35,72,15-4],.5)}for(const f of[-15,15])se(ue,9*2+1.7,2.2,1.6,0,7,f),se(ue,9*2+1.7,2.6,1.7,0,42,f);se(ue,7.5,1.6,1.6,0,72,15-4);for(const f of[-3,3])se(ue,1.2,2.6,15*2+20,f,42+1.6,-9);se(ue,7,1.2,1,0,42+1.6,-15-13),se(ue,8.4,5.2,12,0,42+5.8,-15-1),se(ve,8.8,.4,12.6,0,42+8.6,-15-1),Qe(ve,[0,72,15-4],[0,42+3,-15-14],.28);const s=58,o=n?1.38:0,a=42+1.6,c=15+1,l=(f,d=0)=>[a+Math.sin(o)*f+Math.cos(o)*d,c+Math.cos(o)*f-Math.sin(o)*d];for(const f of[-3,3]){const[d,p]=l(s/2);se(ue,1.1,2.3,s,f,d,p,-o)}for(let f=6;f<=s;f+=8.6){const[d,p]=l(f,.6);se(ue,6.4,.6,.6,0,d,p)}for(const f of[30,54]){const[d,p]=l(f,1);if(n)Qe(ve,[0,d,p],[0,72,15-4],.16);else for(const x of[-3,3])Qe(ve,[x,d,p],[x*.8,72,15-4],.26)}const u=n?2:15+24;se(ve,6.4,1.4,5,0,42-.4,u),se(ue,2.4,2.6,3,3.6,42-3,u+1);const h=n?20:25;for(const f of[-2.6,2.6])Qe(ve,[f,42-1,u],[f,h,u],.07,3);se(ve,12.2,.7,2.4,0,h,u);for(let f=0;f<9;f+=1)se(ve,2,.15,3,-9-2,4+f*4.4,-15+(f%2?1.2:-1.2));for(const f of[-15-2.6,-15+2.6])se(ve,.2,42,.2,-9-2.9,42/2,f);return no()}function P_(){for(const n of[-11.8,11.8])for(const t of[-5,5])se(ue,1,20,1,n,11,t),se(ve,1.2,1.6,2.2,n,.8,t);for(const n of[-11.8,11.8])se(ue,1.1,1.3,11,n,2.2,0);for(const n of[-3.4,3.4])se(ue,25,1.7,1,0,21,n);for(const n of[-11.8,11.8])se(ue,1.1,1.3,11,n,20.4,0);se(ve,4,2,7.6,-3,22.6,0),se(ue,2,2.4,2,-1,18.6,2.6);for(const n of[-1.4,1.4])Qe(ve,[-3,21,n],[-3,11,n],.06,3);return se(ve,2.4,.6,12.2,-3,11,0),no()}function D_(){for(const t of[-5,5])for(const e of[-5,5])Qe(ue,[t,1,e],[t*.5,13,e*.5],.65,6),se(ve,1,1.2,3.4,t,.6,e);se(ue,7,1.4,7,0,13.4,0);const n=new wn(1.7,2.1,9,12);n.translate(0,18.5,0),ue.push(n),se(ue,5.4,4.6,9.5,0,25,-2.6),se(ve,5,2.6,2.6,0,24.2,-8.4),se(ve,2,2.4,2.4,3.4,25.4,2.4);for(const t of[-1.5,1.5])Qe(ue,[t,25,1.6],[0,47,28],.42),Qe(ue,[t,27,-4],[0,39,-1],.36);for(let t=1;t<7;t+=1){const e=t/7,i=1.5*(1-e);Qe(ue,[-i,25+22*e,1.6+26.4*e],[i,25+22*e,1.6+26.4*e],.2,4)}return Qe(ve,[0,39,-1],[0,47,28],.13,4),Qe(ve,[0,47,28],[0,13,28],.07,3),se(ve,1.2,1.6,1.2,0,12.6,28),no()}function I_(){for(const n of[-4,4])for(const t of[-5,5])se(ue,.6,9,.6,n,5,t),se(ve,.8,1.4,1.6,n,.7,t);for(const n of[-4,4])se(ue,.7,.8,11,n,9.4,0);return se(ue,8.6,.8,.7,0,9.4,-5),no()}const $l=[3108264,13159888,12075055,4030348,14262315,2903932],U_=15856366,L_=new Set(["san-diego","sault"]),N_=[11821391,5210015,6262905,14276299,13212245,9280163,10115683,4154501];function z_(n,t,e,i){const r=[],s=new Set;if(n.forEach(u=>{const h=Math.sin(u.rot),f=Math.cos(u.rot);for(let d=62;d<330;d+=27)for(let p=-34;p<=34;p+=13.4){const x=u.x-h*d+f*p,m=u.z-f*d-h*p,g=`${Math.round(x/15)},${Math.round(m/20)}`;if(!(s.has(g)||![[0,0],[7,9],[-7,9],[7,-9],[-7,-9]].every(([v,M])=>{const S=e(x+f*v-h*M,m-h*v-f*M);return S===6||S===20}))){s.add(g);for(let v=0;v<6;v+=1){const M=1+Math.floor(Math.abs(Math.sin(x*12.9+m*7.3+v*3.1))*4);for(let S=0;S<M;S+=1)r.push([x-h*(v-2.5)*2.7,S*2.6+1.3,m-f*(v-2.5)*2.7,u.rot,Math.floor(Math.abs(Math.sin(x*3.7+v*5.3+S*9.1))*8)])}}}}),!r.length)return null;const o=r.slice(0,4e4),a=new jr(new xn(12.2,2.55,2.44),new Sn,o.length),c=new jt,l=new Ht;return o.forEach(([u,h,f,d,p],x)=>{a.setMatrixAt(x,c.makeRotationY(d).setPosition(u,t.height(u,f)+h,f)),a.setColorAt(x,l.set(N_[p]).multiplyScalar(i?.55:1))}),a.castShadow=a.receiveShadow=!0,a.computeBoundingSphere(),a}function O_(n,t,e){const i=n.cranes.map(r=>[r.x,r.z]);return e.filter(r=>r.L>=150&&Zr(r.v)==="container").forEach(r=>[-.35,0,.35].forEach(s=>i.push([r.x+Math.sin(r.rot)*r.L*s,r.z+Math.cos(r.rot)*r.L*s]))),i.map(([r,s])=>t(r,s)).filter(r=>r&&r.d<80).map(r=>{const s=[];let o=40;for(;o<480&&n.isWater(r.x-r.nx*o,r.z-r.nz*o)===!1;)o+=20;[[-260,0],[260,0],[260,o],[-260,o]].forEach(([u,h])=>s.push([r.x+r.nz*u-r.nx*h,r.z-r.nx*u-r.nz*h]));const a=new Path2D,c=s.map(u=>u[0]),l=s.map(u=>u[1]);return s.forEach(([u,h],f)=>f?a.lineTo(u,h):a.moveTo(u,h)),a.closePath(),{kind:6,path:a,box:[Math.min(...c),Math.min(...l),Math.max(...c),Math.max(...l)]}})}function F_(n,t,e,i,{kindAt:r,dark:s}){const o={up:[],down:[],yard:[],portal:[],lift:[]},a=(b,y)=>i.some(T=>Math.hypot(T.x-b,T.z-y)<Math.max(90,T.L*.55)),c=b=>[30,60,90].every(y=>n.isWater(b.x+b.nx*y,b.z+b.nz*y)!==!1),l=b=>n.cranes.filter(y=>Math.hypot(y.x-b.x,y.z-b.z)<330).length;n.cranes.forEach(b=>{const y=e(b.x,b.z),T=y&&(y.d<62||y.onWater),E=b.type;let w=T?"sts":"yard";/travel|mobile/.test(E)?w="lift":L_.has(n.id)||/tower|pedestal|slew|jib/.test(E)?w="portal":b.height&&b.height<14?w="lift":T&&!/^(gantry|rail|container|sts)/.test(E)&&(!c(y)||l(b)<3)&&(w="portal");let{x:C,z:L}=b,B;w==="sts"?(C=y.x-y.nx*19,L=y.z-y.nz*19,B=Math.atan2(y.nx,y.nz),w=a(y.x+y.nx*25,y.z+y.nz*25)?"down":"up"):w==="portal"&&y?B=Math.atan2(y.nx,y.nz)+(C*7+L*3)%1.4-.7:B=b.ang!==null&&b.ang!==void 0?-b.ang:y?Math.atan2(y.nx,y.nz):0,o[w].push({x:C,z:L,rot:B})});let u=0;i.filter(b=>b.L>=150&&Zr(b.v)==="container").forEach(b=>{const y=[...o.up,...o.down].filter(C=>Math.hypot(C.x-b.x,C.z-b.z)<b.L*.75);if(y.length>1)return;const T=Math.max(2,Math.min(5,Math.round(b.L/75))),E=Math.sin(b.rot),w=Math.cos(b.rot);for(let C=0;C<T;C+=1){const L=((C+.5)/T-.5)*b.L*.72,B=e(b.x+E*L,b.z+w*L);!B||B.d>b.B/2+32||n.isWater(B.x-B.nx*34,B.z-B.nz*34)!==!1||y.some(R=>Math.hypot(R.x-B.x,R.z-B.z)<42)||(o.down.push({x:B.x-B.nx*19,z:B.z-B.nz*19,rot:Math.atan2(B.nx,B.nz)}),u+=1)}});const h=new Re,f=[],d=[],p=new kn({roughness:.55,metalness:.15}),x=new kn({color:5002072,roughness:.6,metalness:.35});f.push(p,x);const m=[],g=b=>{if(n.id==="oakland")return U_;let y=m.find(T=>T.list.some(E=>Math.hypot(E.x-b.x,E.z-b.z)<260));return y||(y={list:[],color:$l[m.length%$l.length]},m.push(y)),y.list.push(b),y.color},_={up:()=>Kl(!0),down:()=>Kl(!1),yard:P_,portal:D_,lift:I_},v=new jt,M=new Ht;Object.entries(o).forEach(([b,y])=>{y.length&&(_[b]().forEach((T,E)=>{if(!T)return;f.push(T);const w=new jr(T,E?x:p,y.length);y.forEach((C,L)=>{v.makeRotationY(C.rot).setPosition(C.x,t.height(C.x,C.z),C.z),w.setMatrixAt(L,v),E||w.setColorAt(L,M.set(g(C)))}),w.castShadow=w.receiveShadow=!0,w.frustumCulled=!1,h.add(w)}),y.forEach(T=>d.push([T.x,De+(b==="up"||b==="down"?40:18),T.z])))});const S=z_([...o.up,...o.down],t,r,s);return S&&(h.add(S),f.push(S.geometry,S.material)),{root:h,lamps:d,estimated:u,berths:[...o.up,...o.down],counts:{quay:o.up.length+o.down.length,yard:o.yard.length,other:o.portal.length+o.lift.length},dispose(){f.forEach(b=>b.dispose())}}}const Jl=9.81,B_=1600,Ql=`
  uniform float uHalf[24];
  uniform vec4 uShip;  // length on the waterline, beam, bow wave height, how far under way (0 to 1)
  uniform vec4 uFlow;  // waves per metre of the wake, water run past the hull, clock, ice
  // Half the hull's width so far aft of the stem
  float side(float z) {
    float t = clamp(z / uShip.x, 0.0, 1.0) * 23.0; int i = int(min(floor(t), 22.0));
    return mix(uHalf[i], uHalf[i + 1], t - float(i));
  }
  float off(vec2 q) {
    float x = abs(q.x), z = q.y;
    return z < 0.0 ? length(vec2(x, z)) : z > uShip.x ? length(vec2(max(x - side(z), 0.0), z - uShip.x)) : x - side(z);
  }
  // The line of the bow wave: pressed against the hull at the stem, then falling away from it
  float crest(float z) { float A = uShip.z; return side(min(z, uShip.x * 0.4)) + 0.25 + A * 0.5 + max(z - uShip.y * 0.35, 0.0) * 0.2; }
  float wide(float z) { return 0.7 + uShip.z * 1.2 + max(z, 0.0) * 0.045; }
  float rise(vec2 q, float px) {
    float x = abs(q.x), z = q.y, L = uShip.x, B = uShip.y, A = uShip.z, s = off(q);
    float y = 0.028 * (1.0 - uShip.w) * sin(s * 2.4 + uFlow.z * 1.7 + sin(q.y * 0.21) * 1.4) * exp(-max(s, 0.0) / 6.0) * (1.0 - smoothstep(0.6, 1.4, px));
    if (A < 0.01) return y;
    float w = wide(z), front = smoothstep(-1.6 - A * 1.5, 0.4 + A, z), d = (x - crest(z)) / w;
    y += A * front * exp(-max(z, 0.0) / (B * 1.1 + A * 16.0)) * exp(-d * d * (d > 0.0 ? 2.2 : 0.8));
    float h = (x - crest(z) + w * 2.1) / (w * 1.5);
    y -= A * 0.42 * front * smoothstep(0.0, B * 0.5, z) * exp(-max(z, 0.0) / (B * 2.0 + A * 24.0)) * exp(-h * h);
    // Waves fanning out from bow and stern, and those that follow her
    float k = uFlow.x, len = 6.2832 / k, fine = 1.0 - smoothstep(0.12, 0.3, px / len);
    if (fine > 0.0) for (int i = 0; i < 2; i++) {
      float zz = z - float(i) * L * 0.94, xx = max(x - B * 0.3, 0.0);
      if (zz <= 0.0) continue;
      float r = zz / len, e = (xx - zz * 0.325) / (zz * 0.075 + len * 0.3);
      float fade = exp(-zz / (L * 1.8 + len * 6.0)) * smoothstep(0.15, 0.9, r) / sqrt(1.0 + r * 0.7) * fine;
      y += A * (1.5 - 0.5 * float(i)) * fade * exp(-e * e) * sin(1.5 * k * (zz * 0.816 - xx * 0.577));
      if (i == 1) y += A * 0.42 * fade * (1.0 - smoothstep(0.2, 0.36, xx / zz)) * cos(k * zz);
    }
    return y;
  }`;function H_(n,t,{mobile:e,levelAt:i}){const r=new Map,s=new G,o=(h,f)=>new ui(2,1,h,f).rotateX(-Math.PI/2).translate(0,0,.5),a=e?o(56,110):o(96,220),c=o(24,48),l=()=>{const h={uHalf:{value:new Float32Array(24)},uShip:{value:new de(1,1,0,0)},uFlow:{value:new de(1,0,0,0)},uSpan:{value:new de(1,1,1,0)},uCells:{value:new vt(1,1)}},f=new un({uniforms:{...t.uniforms,...h},defines:t.defines,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`${Ql}
        uniform vec4 uSpan; // metres ahead, whole length, half width at the stem, how it opens aft
        uniform vec2 uCells;
        varying vec3 vP; varying vec2 vQ, vE;
        void main() {
          float u = position.x, v = position.z, z = uSpan.y * pow(v, 1.6) - uSpan.x, half_ = uSpan.z + uSpan.w * max(z, 0.0);
          vQ = vec2(u * (0.45 + 0.55 * abs(u)) * half_, z);
          vE = vec2(u, v);
          // Where the sheet is too coarse to carry a wave it stays flat, and shading alone draws it
          float cell = max(uSpan.y * 1.6 * pow(max(v, 0.001), 0.6) / uCells.y, half_ * 2.0 / uCells.x);
          float y = rise(vQ, cell * 0.8) * (1.0 - smoothstep(0.7, 1.0, max(abs(u), v)));
          vec4 p = modelMatrix * vec4(vQ.x, max(y, 0.0) + 0.03, vQ.y, 1.0);
          vP = p.xyz;
          gl_Position = projectionMatrix * viewMatrix * p;
        }`,fragmentShader:`${hh}${Ql}
        uniform mat4 modelMatrix;
        varying vec2 vQ, vE;
        void main() {
          vec2 q = vQ;
          float x = abs(q.x), z = q.y, L = uShip.x, B = uShip.y, A = uShip.z, go = uShip.w, s = off(q);
          float px = max(length(dFdx(q)), length(dFdy(q))), e = clamp(px, 0.12, 1.5);
          float y = rise(q, px);
          vec2 g = (vec2(rise(q + vec2(e, 0.0), px), rise(q + vec2(0.0, e), px)) - y) / e;
          vec2 more = (mat3(modelMatrix) * vec3(g.x, 0.0, g.y)).xz;
          vec2 past = vec2(q.x, z - uFlow.y); // a point fixed in the water as she runs through it
          float rough = noise(past / vec2(3.1, 5.5)) + 0.6 * noise(past / 1.3 + 7.0), slow = noise(past / vec2(9.0, 26.0));

          // Lying still: a thin broken line of foam where the ripples meet the plating
          float near = exp(-max(s, 0.0) / (0.5 + B * 0.012));
          float foam = (1.0 - go) * 0.5 * smoothstep(0.75 + 0.2 * sin(uFlow.z * 1.1 + z * 0.13), 0.2, s + rough * 0.35);
          float calm = 1.0 - (1.0 - go) * 0.55 * exp(-max(s, 0.0) / (B * 0.5 + 3.0));
          float dim = 0.42 * near * (1.0 - go * 0.5), cut = 0.0;

          if (go > 0.01) {
            float w = wide(z), front = smoothstep(-1.2 - A, 0.3 + A * 0.5, z), power = smoothstep(0.06, 0.6, A);
            // The bow wave breaks along its top and spills outwards
            float c = (x - crest(z) - 0.15 * w + rough * w * 0.45) / (w * 0.85);
            float curl = front * exp(-c * c) * exp(-max(z, 0.0) / (B * 2.6 + A * 30.0)) * (0.35 + 0.65 * power);
            // Churned water sliding aft along her side
            float skin = 0.5 + A * 0.7 + max(z, 0.0) * 0.009, run = step(0.0, z) * smoothstep(L * 1.06, L * 0.96, z) * smoothstep(skin * 2.4, 0.0, s + (rough + slow) * skin) * (0.58 + 0.3 * power) * (0.45 + 0.55 * exp(-max(z, 0.0) / (L * 0.4))) * (0.85 + slow * 0.9);
            // Spilled foam thinning between the crest and the hull
            float inner = front * smoothstep(L * 2.4, L * 0.7, z) * smoothstep(crest(z) + w * 0.4, crest(z) - w * 0.6, x) * exp(-max(z, 0.0) / (B * 3.0 + 20.0)) * 0.42;
            // The propeller's wash: white and boiling, then lace, then only a smooth road
            float t = z - L * 0.985, spread = B * 0.36 + max(t, 0.0) * 0.035, body = smoothstep(-1.0, B * 0.25, t) * smoothstep(spread * 1.12, spread * 0.72, x + (rough * 0.12 + slow * 0.3) * spread);
            float wash = body * ((0.62 + 0.4 * rough) * exp(-max(t, 0.0) / (L * 0.4 + 30.0)) + (0.34 + 0.3 * slow) * exp(-max(t, 0.0) / (L * 1.5 + 90.0)));
            float rim = (x - spread) / (spread * 0.16 + 0.8);
            wash = max(wash, smoothstep(0.0, B, t) * exp(-rim * rim) * 0.5 * exp(-max(t, 0.0) / (L * 1.1 + 70.0)) * (0.8 + slow));
            foam = max(foam, go * max(max(curl, run), max(inner, wash)));
            float road = body * go * exp(-max(t, 0.0) / (L * 3.0 + 200.0));
            calm = min(calm, 1.0 - road * 0.75);
            more *= 1.0 - road * 0.5;
            cut = go * step(0.0, z) * smoothstep(max(spread, B * 0.5) * 1.35, max(spread, B * 0.5) * 1.1, x + rough * 1.5);
          }
          float ice = 1.0 - uFlow.w * 0.75;
          more *= ice;
          foam *= ice;
          float edge = smoothstep(1.0, 0.8, abs(vE.x)) * smoothstep(1.0, 0.72, vE.y) * smoothstep(0.0, 0.02, vE.y);
          float a = edge * smoothstep(0.0, 0.05, foam + length(more) * 1.5 + dim + (1.0 - calm) * 0.6 + cut * uFlow.w);
          if (a < 0.004) discard;
          // Foam near her is drawn out along the flow
          vec2 net = vec2(past.x, past.y * mix(1.0, 0.45, go));
          gl_FragColor = vec4(shade(more, foam, calm, dim, cut, net), a);
          #include <colorspace_fragment>
        }`}),d=new ae(c,f);return d.renderOrder=1,d.frustumCulled=!1,n.add(d),{mesh:d,own:h,go:0,U:0,run:0,tail:0}},u=h=>{const f=r.get(h);n.remove(f.mesh),f.mesh.material.dispose(),r.delete(h)};return{count:()=>r.size,update(h,f,d){const p=new Set;d.getWorldPosition(s),h.forEach(x=>{const m=x.speed>1.2,g=Math.hypot(x.x-s.x,x.z-s.z,s.y-x.y),_=r.get(x.id);if(!m&&g>B_&&!((_==null?void 0:_.go)>.02))return;_||r.set(x.id,l());const v=r.get(x.id),{own:M,mesh:S}=v,b=_?Math.min(1,f*.8):1;p.add(x.id),v.go+=((m?Math.min(1,.35+x.speed/14):0)-v.go)*b,v.U+=((m?x.speed*.5144:0)-v.U)*b,v.run=(v.run+v.U*f)%2700;const{z0:y,z1:T,half:E}=x.line,w=T-y,C=x.B,L=v.U,B=Math.cos(x.rot),R=Math.sin(x.rot),I=Math.min(.45*L*L/(2*Jl),.3+w*.006,2),N=5+C*.6+I*4,X=x.x+R*y,F=x.z+B*y;let H=w*(.12+v.go*3)+8+v.go*110;if(i&&v.go>.02)for(let Z=0;Z<=16;Z+=1){const j=w+H*Z/16;if(Math.abs(i(X+R*j,F+B*j)-x.y)>.05){H=Math.max(4,H*(Z-1)/16);break}}S.geometry=g<700+w*2?a:c;const V=S.geometry.parameters||{};M.uCells.value.set(V.widthSegments||24,V.heightSegments||48),S.position.set(X,x.y,F),S.rotation.y=x.rot,M.uHalf.value=E,M.uShip.value.set(w,C,I,v.go),M.uFlow.value.set(Jl/Math.max(L*L,2.5),v.run,t.uniforms.uTime.value,t.uniforms.uIce.value),M.uSpan.value.set(N,N+w+H,C*.5+6+C*.7+I*6,v.go>.02?.42*Math.min(1,v.go*2):0)}),[...r.keys()].forEach(x=>{p.has(x)||u(x)})},dispose(){[...r.keys()].forEach(u),a.dispose(),c.dispose()}}}const Yo=22,yn=6,G_=14206094,_a=(n,t,e)=>Math.max(t,Math.min(e,n));function V_(n){const t=String((n==null?void 0:n.nav_status)||"").toLowerCase(),e=(n==null?void 0:n.nav_status_code)==null?NaN:Number(n.nav_status_code);return e===11||/towing astern/.test(t)?"astern":e===12||/pushing ahead|towing alongside/.test(t)?"alongside":""}function mh(n,t){const e=t.ship.group,i=n.x-e.position.x,r=n.z-e.position.z,s=Math.cos(e.rotation.y),o=Math.sin(e.rotation.y);return Math.hypot(Math.max(0,Math.abs(i*s-r*o)-t.ship.B/2),Math.max(0,Math.abs(i*o+r*s)-t.ship.L/2))}function W_(n,t,e=!1){const i=n.slot,r=t.slot;if(i===r||i.still||r.still||i.locked||r.locked||t.ship.tow||r.L<40||r.L<i.L*1.3)return 1/0;const s=V_(i.v),o=e?1.5:1;if(Math.abs((or(i.v)||0)-(or(r.v)||0))>(s?2:.9)*o)return 1/0;const a=Ka(i.v),c=Ka(r.v);if(a!==null&&c!==null&&Math.abs((a-c+540)%360-180)>(s?45:25)*o)return 1/0;const l=Math.max(0,mh(n.ship.group.position,t)-n.ship.L/2);return l<=(s==="astern"?350:s?90:60)*o?l:1/0}function k_(n,t,e){const{L:i}=n,r=(u,h)=>{const f=n.topY(h);return[u*Math.max(.3,n.half(h,f)-.1),f+.1,h]},s=n.zBow(n.topY(-i/2)),o=n.zStern(n.topY(i/2));if(e<s)return[-1,1].map(u=>r(u,s+i*.012+.8));if(e>o)return[-1,1].map(u=>r(u,o-i*.006-.4));const a=Math.sign(t)||1,c=_a(e,s+i*.12,o-i*.08),l=Math.min(9,i*.05);return Math.abs(t)<n.half(_a(e,s,o),n.topY(e))+.2?null:[-l,l].map(u=>r(a,c+u))}function X_(n,t){const e=n.ship.group,i=t.ship.group,r=e.position.x-i.position.x,s=e.position.z-i.position.z,o=Math.cos(i.rotation.y),a=Math.sin(i.rotation.y),c=r*o-s*a,l=r*a+s*o,u=e.rotation.y-i.rotation.y,h=Math.abs(Math.cos(u)),f=Math.abs(Math.sin(u)),d=(t.ship.B+h*n.ship.B+f*n.ship.L)/2+1.5-Math.abs(c),p=(t.ship.L+f*n.ship.B+h*n.ship.L)/2+1.5-Math.abs(l);if(d<=0||p<=0)return null;const x=d<p?d*(Math.sign(c)||1):0,m=d<p?0:p*(Math.sign(l)||1);return[x*o+m*a,m*o-x*a]}function q_(n,t=()=>!0){const e=new kn({color:G_,roughness:.9}),i=new Map,r=new G,s=new G,o=new G,a=new G,c=new G,l=new G,u=new G,h=Array.from({length:Yo+2},()=>new G),f=()=>{const x=new ge,m=[],g=h.length*yn;x.setAttribute("position",new Be(new Float32Array(g*3),3).setUsage(Pc)),x.setAttribute("normal",new Be(new Float32Array(g*3),3).setUsage(Pc));for(let v=0;v<h.length-1;v+=1)for(let M=0;M<yn;M+=1){const S=v*yn+M,b=v*yn+(M+1)%yn;m.push(S,b,S+yn,b,b+yn,S+yn)}x.setIndex(m);const _=new ae(x,e);return _.frustumCulled=!1,_.castShadow=!0,_.layers.enable(1),n.add(_),_},d=x=>{var m;(m=i.get(x))==null||m.meshes.forEach(g=>{n.remove(g),g.geometry.dispose()}),i.delete(x)},p=(x,m,g)=>{const _=s.distanceTo(o),v=Math.min(_*.045,Math.max(0,(Math.min(s.y,o.y)-m)*.7));h[0].copy(a);for(let y=0;y<=Yo;y+=1){const T=y/Yo;h[y+1].lerpVectors(s,o,T).y-=v*4*T*(1-T)}const M=_a(g.position.distanceTo(r.lerpVectors(s,o,.5))*6e-4,.09,.8),S=x.geometry.attributes.position,b=x.geometry.attributes.normal;h.forEach((y,T)=>{c.subVectors(h[Math.min(T+1,h.length-1)],h[Math.max(T-1,0)]).normalize(),l.set(c.z,0,-c.x),l.lengthSq()<1e-6&&l.set(1,0,0),l.normalize(),u.crossVectors(c,l);for(let E=0;E<yn;E+=1){const w=E/yn*Math.PI*2,C=Math.cos(w),L=Math.sin(w),B=T*yn+E,R=l.x*C+u.x*L,I=l.y*C+u.y*L,N=l.z*C+u.z*L;b.setXYZ(B,R,I,N),S.setXYZ(B,y.x+R*M,y.y+I*M,y.z+N*M)}}),S.needsUpdate=!0,b.needsUpdate=!0};return{lines:i,pair(x){x.forEach((m,g)=>{var S;if(!m.ship.tow)return;const _=(S=i.get(g))==null?void 0:S.to;let v=null,M=1/0;x.forEach((b,y)=>{const T=W_(m,b,y===_)-(y===_?25:0);T<M&&(M=T,v=y)}),v===null?d(g):_?i.get(g).to=v:i.set(g,{to:v,meshes:[f(),f()],eased:0})})},update(x,m,g=1){i.forEach((_,v)=>{const{to:M,meshes:S}=_,b=x.get(v),y=x.get(M);if(!(b!=null&&b.ship.tow)||!y){d(v);return}const T=X_(b,y),E=b.ship.group.position;_.eased=Math.min(1,_.eased+g/2),T&&t(E.x+T[0],E.z+T[1])!==!1&&(E.x+=T[0]*_.eased,E.z+=T[1]*_.eased),b.ship.deck.updateWorldMatrix(!0,!1),y.ship.deck.updateWorldMatrix(!0,!1);const w=["bow","stern"].map(L=>{const{bitt:B,rail:R}=b.ship.tow[L];return{bitt:B,rail:R,d:mh(r.set(...R).applyMatrix4(b.ship.deck.matrixWorld),y)}}).sort((L,B)=>L.d-B.d)[0];a.set(...w.bitt).applyMatrix4(b.ship.deck.matrixWorld),s.set(...w.rail).applyMatrix4(b.ship.deck.matrixWorld),r.copy(s),y.ship.deck.worldToLocal(r);const C=k_(y.ship.hull,r.x,r.z);S.forEach((L,B)=>{L.visible=!!C,C&&(o.set(...C[B]).applyMatrix4(y.ship.deck.matrixWorld),p(L,y.ship.group.position.y+.4,m))})})},dispose(){[...i.keys()].forEach(d),e.dispose()}}}const tu=(n,t,e)=>{const i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},eu={snow:0,ice:0,bare:!1,depth:0},jo=new Map;function Y_({depth:n,days:t,fresh:e}){const i=e?0:-1.8;let r=0;t.forEach(a=>{Number.isFinite(a)&&(r=Math.max(0,r+i-a))});const s=t.slice(-10).filter(Number.isFinite),o=s.reduce((a,c)=>a+c,0)/(s.length||1);return{depth:n,snow:n>=.01?.45+.55*tu(.01,.1,n):0,ice:tu(e?30:180,e?260:600,r),bare:s.length>0&&o<6}}async function j_(n,t,e){var o,a;if(jo.has(n.id))return jo.get(n.id);if(Math.abs(n.lat)<33)return eu;const i=new AbortController,r=()=>i.abort(),s=setTimeout(r,3500);e.addEventListener("abort",r);try{const c=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${n.lat.toFixed(2)}&longitude=${n.lon.toFixed(2)}&current=snow_depth&daily=temperature_2m_mean&past_days=60&forecast_days=1&timezone=UTC`,{signal:i.signal});if(!c.ok)throw new Error(`Weather ${c.status}`);const l=await c.json(),u=Y_({depth:Number((o=l.current)==null?void 0:o.snow_depth)||0,days:((a=l.daily)==null?void 0:a.temperature_2m_mean)||[],fresh:t});return jo.set(n.id,u),u}catch{return eu}finally{clearTimeout(s),e.removeEventListener("abort",r)}}const va=Math.PI/180,Tn=(n,t,e)=>Math.max(t,Math.min(e,n)),Z_=n=>1-(1-n)**3,K_={snow:0,ice:0,bare:!1,depth:0},$_=5200;function nu(n,t,e,i=!1){const[r,s]=t.toXZ(n.lat,n.lon);if(!i&&Math.hypot(r,s)>$_)return null;const o=su(n),a=Zr(n),c=Yu(n,a),{L:l,B:u}=c;let h=wh(n);if(h===null){const b=o&&e(r,s);h=b?(Math.atan2(-b.nz,b.nx)/va+360)%360:0}const f=-h*va,d=Math.cos(f),p=Math.sin(f),{antX:x,antZ:m}=k1(n,1);let g=r-(x*d+m*p),_=s-(-x*p+m*d),v=!o&&t.isWater(g,_)===!1,M=0;const S=(b,y)=>{let T=0;for(const E of[-.48,-.25,0,.25,.48])for(const w of[-.5,0,.5]){const C=w*u,L=E*l;t.isWater(g+b+C*d+L*p,_+y-C*p+L*d)===!1&&(T+=1)}return T};if(o){let b=S(0,0),y=[0,0];if(b){const T=Math.max(24,u*1.6);for(let E=3;E<=T&&b;E+=3)for(let w=0;w<12;w+=1){const C=[Math.cos(w*Math.PI/6)*E,Math.sin(w*Math.PI/6)*E],L=S(...C);L<b&&(b=L,y=C)}if(b>8&&!i)return null;v=b>8,v||(g+=y[0],_+=y[1])}}if(v&&i)t:for(let b=6;b<=260;b+=6)for(let y=0;y<24;y+=1){const T=Math.cos(y*Math.PI/12)*b,E=Math.sin(y*Math.PI/12)*b;if(!S(T,E)){g+=T,_+=E,M=b,v=!1;break t}}return{v:n,x:g,z:_,rot:f,L:l,B:u,still:o,key:a,T:c.T,ashore:v,moved:M}}function J_(n){const[t,e,i,r]=n.box,s=document.createElement("canvas"),o=1024;s.width=s.height=o;const a=s.getContext("2d"),c=o/(i-t),l=o/(r-e);a.fillStyle="#000",a.fillRect(0,0,o,o),a.globalCompositeOperation="lighter";const u=(f,d,p,x)=>{const m=a.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,`rgba(255,255,255,${x})`),m.addColorStop(.5,`rgba(255,255,255,${x*.35})`),m.addColorStop(1,"rgba(255,255,255,0)"),a.setTransform(p*c,0,0,p*l,(f-t)*c,(d-e)*l),a.fillStyle=m,a.fillRect(-1,-1,2,2)};n.cranes.forEach(f=>u(f.x,f.z,230,.3)),n.terminals.forEach(f=>u(f.x,f.z,Math.min(700,Math.max(180,f.span*1.2)),.42)),n.tanks.forEach(f=>u(f.x,f.z,70,.12)),n.buildings.forEach(f=>u((f.box[0]+f.box[2])/2,(f.box[1]+f.box[3])/2,45+Math.sqrt(f.area)*.9,f.area>2500?.3:.13));const h=new pi(s);return h.flipY=!1,{texture:h,box:new de(t,e,i,r)}}const Ma=(n,t=0)=>{const e=Math.cos(n.rot),i=Math.sin(n.rot),r=n.B/2+t,s=n.L/2+t;return[[-r,-s],[r,-s],[r,s],[-r,s]].map(([o,a])=>[n.x+o*e+a*i,n.z-o*i+a*e])};function Q_(n,t){const e=Ma(n),i=Ma(t,1.5);return![n.rot,n.rot+Math.PI/2,t.rot,t.rot+Math.PI/2].some(r=>{const s=Math.cos(r),o=-Math.sin(r),a=u=>u.map(h=>h[0]*s+h[1]*o),c=a(e),l=a(i);return Math.max(...c)<Math.min(...l)||Math.max(...l)<Math.min(...c)})}function t2(n,t){const e=[];return n.slice().sort((i,r)=>r.L-i.L).forEach(i=>{if(i.still){const r=s=>e.some(o=>o.still&&Math.hypot(o.x-s.x,o.z-s.z)<(o.L+s.L)/2+4&&Q_(s,o));if(r(i))t:for(let s=5;s<=70;s+=5)for(let o=0;o<12;o+=1){const a={...i,x:i.x+Math.cos(o*Math.PI/6)*s,z:i.z+Math.sin(o*Math.PI/6)*s};if(!Ma(a).some(([c,l])=>t.isWater(c,l)===!1)&&!r(a)){i.x=a.x,i.z=a.z;break t}}}e.push(i)}),e}async function i2({info:n,canvas:t,dark:e,vessels:i,calm:r,mobile:s,signal:o,onReady:a,onLabels:c,hero:l=null,onMissing:u,onStray:h,focus:f=null,inset:d=()=>0}){let p=await(n.live?Z1(n,o):j1(n.id,o)),x=Gl(p),m=!1,g=0;if(l){const Y=i().find(Ct=>String(Ct.mmsi)===l.id()),ot=Y&&nu(Y,p,x,!0);m=!!(ot!=null&&ot.ashore),g=(ot==null?void 0:ot.moved)||0,m&&(p=K1(p,ot),x=Gl(p))}const _=Sh(n)||Eh(n),[v,M]=await Promise.all([Q1(p),p.open?K_:j_(n,_,o)]);if(o.aborted)return null;const S=new Ua,b=e?2242122:15397104,y=1/9e3;S.fog=new Ia(b,y);const T=new Lu({canvas:t,antialias:!1,powerPreference:"high-performance"});T.setPixelRatio(Math.min(window.devicePixelRatio,s?1.6:2)),T.shadowMap.enabled=!0,T.shadowMap.type=au;const E=i_(T,{dark:e,samples:s?2:4}),w=new tn(38,1,5,42e3),C=n.lat>=0?1:-1,L=new G(.5,.95,.62*C).normalize(),B=Gx(T,e);S.environment=B.texture;const R=new Nx(e?10336477:16774886,e?.9:1.6);R.castShadow=!0,R.shadow.mapSize.set(s?2048:4096,s?2048:4096),R.shadow.bias=-6e-4,R.shadow.normalBias=.6,S.add(R,R.target,new Ix(e?8230840:16054524,e?2240060:14869726,e?1.6:1.95));const I=m_(e,L,b),N=e?J_(p):null,X=p_(p,{dark:e,horizon:b,haze:y,sunDir:L,glow:N,ice:M.ice}),F=f_(T,S,X.uniforms,{mobile:s});S.add(I.mesh,X.mesh),X.upper&&S.add(X.upper);let H=!1;const V=s?24:50,Z=()=>{const Y=l&&l.id(),ot=i().map(Ct=>nu(Ct,p,x,String(Ct.mmsi)===Y)).filter(Boolean).sort((Ct,dt)=>dt.L-Ct.L);return t2(ot.filter((Ct,dt)=>dt<V||String(Ct.v.mmsi)===Y),p)};p.yards=O_(p,x,Z().filter(Y=>Y.still));const j=n_(p,v,S,{maxZoom:s?16:17,dark:e,glow:N,snow:M.snow,onFirst:()=>{H=!0,a()}}),O=t_(p),W=R_(p,v,{dark:e,snow:M.snow,water:X.mesh.material}),Q=(Y,ot)=>W.locks.level(Y,ot)??p.levels.water(Y,ot),lt=F_(p,v,x,Z().filter(Y=>Y.still&&Y.L>90),{kindAt:O,dark:e}),mt=c_(p,v,O,{dark:e,limit:s?6e3:16e3,snow:M.snow,bare:M.bare}),At=l_(e);S.add(W.root,lt.root,mt.root,At.root);const It=Y=>Y.traverse(ot=>ot.layers.enable(1));if(S.traverse(Y=>{Y.isLight&&Y.layers.enable(1)}),s||[W.root,lt.root].forEach(It),e){const Y=[...lt.lamps.map(He=>[...He,0]),...W.lamps],ot=[],Ct=[];Y.forEach(([He,Je,jn,hn])=>{ot.push(He,Je,jn),Ct.push(...hn===1?[1,.15,.1]:hn===2?[1,1,.9]:[1,.82,.55])});const dt=new ge;dt.setAttribute("position",new Jt(ot,3)),dt.setAttribute("color",new Jt(Ct,3));const Wt=document.createElement("canvas");Wt.width=Wt.height=64;const ce=Wt.getContext("2d"),le=ce.createRadialGradient(32,32,0,32,32,32);le.addColorStop(0,"#fff"),le.addColorStop(.15,"rgba(255,255,255,.75)"),le.addColorStop(.45,"rgba(255,255,255,.12)"),le.addColorStop(1,"rgba(255,255,255,0)"),ce.fillStyle=le,ce.fillRect(0,0,64,64);const Te=new Zg(dt,new Nu({map:new pi(Wt),size:46,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zo,fog:!1}));Te.frustumCulled=!1,S.add(Te)}const rt=H_(S,X,{mobile:s,levelAt:p.levels.drop?Q:null}),_t=Y=>{if(Y.swing=0,Y.loading=!1,Y.locked||!Y.still||Y.L<130||!/^laker|^tugBarge$/.test(Y.key))return;if(W.ore.dockOf(Y)){Y.loading=!0;return}if(Y.key==="lakerBulk"||oh(Y.v,Y.key,Y.T)>Y.T*.2)return;const ot=x(Y.x,Y.z);if(!ot||Math.hypot(ot.x-Y.x,ot.z-Y.z)>Y.B/2+26)return;const Ct=ot.nx*Math.cos(Y.rot)-ot.nz*Math.sin(Y.rot)<0?1:-1,dt=Ct*1.2,Wt=Y.L*.26,ce=Y.L*.36,le=Math.sin(dt)*Wt,Te=ce-Math.cos(dt)*Wt,He=Math.cos(Y.rot),Je=Math.sin(Y.rot);p.isWater(Y.x+le*He+Te*Je,Y.z-le*Je+Te*He)===!1&&(Y.swing=dt)},U=new Map,nt=q_(S,p.isWater);let tt=[],at=!1,it=null;const Ut=()=>{tt=Z(),tt.forEach(W.locks.guide),tt.forEach(_t),W.ore.set(tt),W.locks.set(tt);const Y=new Set(tt.map(ot=>String(ot.v.mmsi)));U.forEach((ot,Ct)=>{const dt=tt.find(Wt=>String(Wt.v.mmsi)===Ct);Y.has(Ct)&&(ot===it||dt.swing===ot.slot.swing)||(S.remove(ot.ship.group),ot.ship.dispose(),U.delete(Ct))}),tt.forEach(ot=>{const Ct=U.get(String(ot.v.mmsi));Ct&&(Ct.slot=ot)})};Ut();const bt=Y=>{const ot=tt.find(dt=>Y?String(dt.v.mmsi)===Y:!U.has(String(dt.v.mmsi)));if(!ot)return;const Ct=B1(ot.v,{dark:e,lite:!Y,swing:ot.swing});Ct.group.position.set(ot.x,Q(ot.x,ot.z),ot.z),Ct.group.rotation.y=ot.rot,U.set(String(ot.v.mmsi),{ship:Ct,slot:ot}),It(Ct.group),S.add(Ct.group)},P=(Y,ot)=>{const Ct=Y.ship.group,dt=Y.slot,Wt=(or(dt.v)||0)*.5144,ce=-Math.sin(Ct.rotation.y),le=-Math.cos(Ct.rotation.y),Te=dt.x-Ct.position.x,He=dt.z-Ct.position.z,Je=Math.hypot(Te,He),jn=-(Te*ce+He*le);if(Je>Wt*(Y===it?720:300)+dt.L+200){Ct.position.x=dt.x,Ct.position.z=dt.z;return}if(Bt%15===0||Y.clear===void 0){const hn=dt.L/2+25+Wt*8,D=dt.B/2;Y.clear=jn<Wt*(Y===it?600:240)&&Math.hypot(Ct.position.x,Ct.position.z)<4800&&[.4,.7,1].every(K=>[-D,0,D].every(J=>p.isWater(Ct.position.x+ce*hn*K-le*J,Ct.position.z+le*hn*K+ce*J)!==!1))}if(Y.way=(Y.way??1)+((Y.clear?1:0)-(Y.way??1))*Math.min(1,ot*.7),Ct.position.x+=ce*Wt*Y.way*ot,Ct.position.z+=le*Wt*Y.way*ot,Je>.5&&(Y.clear||jn>0)&&Date.now()-(Th(dt.v)||0)<115e3){const hn=Math.min(Je,Math.max(.3,Wt*.25)*Math.min(1,Je/20)*ot)/Je;Ct.position.x+=Te*hn,Ct.position.z+=He*hn}Y===it&&(X.uniforms.uDrift.value.x-=ce*Wt*(1-Y.way)*ot,X.uniforms.uDrift.value.y-=le*Wt*(1-Y.way)*ot)},A=new Hx(w,t);A.enabled=!l,Object.assign(A,{enableDamping:!0,dampingFactor:.09,minDistance:90,maxDistance:9e3,maxPolarAngle:1.5,zoomToCursor:!0,screenSpacePanning:!1,zoomSpeed:1.6});let q=null;const ut=l?V1(l.el,{reduced:()=>r,rise:.05}):null,gt=new jt;let ft="";const Lt=()=>{const Y=l.id(),ot=U.get(Y);if(!(Y!==ft)&&ot===it)return!!it;if(ot&&(S.remove(ot.ship.group),ot.ship.dispose(),U.delete(Y)),Ut(),bt(Y),it=U.get(Y)||null,!it)return!1;ft&&it.slot.ashore&&(h==null||h()),ft=Y,it.ship.u=1;const dt=it.slot,Wt=x(dt.x,dt.z);return ut.setSide(Wt&&Wt.nx*Math.cos(dt.rot)-Wt.nz*Math.sin(dt.rot)<0?-1:1),ut.setShip(it.ship),ut.go(l.view(),!0),!0},Et=(Y,ot,Ct,dt,Wt)=>({x:Y,z:ot,dist:Ct,azimuth:dt,tilt:Wt}),Pt=Y=>{const ot=De+p.levels.land(Y.x,Y.z);A.target.set(Y.x,ot,Y.z),w.position.set(Y.x+Math.sin(Y.azimuth)*Math.cos(Y.tilt)*Y.dist,ot+Math.sin(Y.tilt)*Y.dist,Y.z+Math.cos(Y.azimuth)*Math.cos(Y.tilt)*Y.dist)},Nt=()=>{const Y=w.position.clone().sub(A.target),ot=Y.length();return Et(A.target.x,A.target.z,ot,Math.atan2(Y.x,Y.z),Math.asin(Tn(Y.y/ot,0,1)))},Gt=(Y,ot=1300)=>{if(r){Pt(Y),A.update();return}const Ct=Nt(),dt=(Y.azimuth-Ct.azimuth+Math.PI*3)%(Math.PI*2)-Math.PI;q={from:Ct,to:{...Y,azimuth:Ct.azimuth+dt},t:0,ms:ot}},pt=(Y,ot,Ct)=>{const dt=x(Y,ot);return Et(dt?dt.x:Y,dt?dt.z:ot,Ct,(dt?Math.atan2(dt.nx,dt.nz):Math.PI*.8)+.75,.31)},qt=f?Et(...p.toXZ(f.lat,f.lon),f.dist*(s?1.5:1),f.azimuth,f.tilt):(()=>{const Y=[...lt.berths.map(dt=>[dt.x,dt.z,1]),...tt.filter(dt=>dt.L>40&&p.isWater(dt.x,dt.z)&&x(dt.x,dt.z)).map(dt=>[dt.x,dt.z,dt.L/110]),...p.terminals.map(dt=>[dt.x,dt.z,/container/i.test(dt.name+dt.kind)?1:.3]),...dh.map(([dt,Wt,ce])=>[...p.toXZ(dt,Wt),/Lift/.test(ce)?1.4:.5]).filter(([dt,Wt])=>Math.hypot(dt,Wt)<4500),...p.piers.filter(dt=>dt.big&&dt.kind===0&&dt.area>2500&&Math.hypot(dt.box[2]-dt.box[0],dt.box[3]-dt.box[1])>170).map(dt=>[(dt.box[0]+dt.box[2])/2,(dt.box[1]+dt.box[3])/2,Math.min(.45,Math.hypot(dt.box[2]-dt.box[0],dt.box[3]-dt.box[1])/900)])];let ot=[0,0],Ct=-1;if(Y.forEach(([dt,Wt])=>{const ce=Y.reduce((le,Te)=>le+Te[2]*Math.exp(-((Math.hypot(Te[0]-dt,Te[1]-Wt)/420)**2)),0)*Math.exp(-Math.hypot(dt,Wt)/6e3);ce>Ct&&(Ct=ce,ot=[dt,Wt])}),Ct<0)t:for(let dt=0;dt<3200;dt+=80)for(let Wt=0;Wt<24;Wt+=1){const ce=x(Math.cos(Wt*Math.PI/12)*dt,Math.sin(Wt*Math.PI/12)*dt);if(ce){ot=[ce.x,ce.z];break t}}return pt(...ot,s?1500:1250)})();Pt(r||l?qt:{...qt,dist:6200,tilt:.85,azimuth:qt.azimuth-.5}),A.update();let Xt=null;const Ft=tt.filter(Y=>Y.L>60).map(Y=>[Math.hypot(Y.x-qt.x,Y.z-qt.z)-Y.L,Y]).sort((Y,ot)=>Y[0]-ot[0])[0];Ft&&(Xt=String(Ft[1].v.mmsi));const Rt=()=>{q=null};t.addEventListener("pointerdown",Rt),t.addEventListener("wheel",Rt,{passive:!0});const z={w:1,h:1},Mt=()=>{const Y=t.parentElement.clientWidth,ot=t.parentElement.clientHeight;!Y||!ot||(Object.assign(z,{w:Y,h:ot}),T.setSize(Y,ot,!1),w.aspect=Y/ot,ut==null||ut.resize(Y,ot),w.fov=Y<ot?52:38,!l&&d()&&w.setViewOffset(Y,ot,-d()/2,0,Y,ot),w.updateProjectionMatrix())},zt=new ResizeObserver(Mt);zt.observe(t.parentElement),Mt();const Dt=new G,xt=new G,k=new G,yt=r?.3:1;let wt=0,Vt=performance.now(),Bt=0,Qt=r||!!l,te=Vt;const pe=(Y,ot,Ct)=>(Dt.set(Y,ot,Ct).project(w),Dt.z>1?null:{x:(Dt.x+1)*.5*z.w,y:(1-Dt.y)*.5*z.h}),xe=Y=>{wt=requestAnimationFrame(xe);const ot=Math.min(.1,(Y-Vt)/1e3),Ct=Y/1e3;if(Vt=Y,Bt+=1,H&&!Qt&&(Qt=!0,Gt(qt,2600)),q){q.t=Math.min(1,q.t+ot*1e3/q.ms);const J=Z_(q.t),$=q.from,et=q.to,St=(Ot,kt)=>Ot+(kt-Ot)*J;Pt(Et(St($.x,et.x),St($.z,et.z),Math.exp(St(Math.log($.dist),Math.log(et.dist))),St($.azimuth,et.azimuth),St($.tilt,et.tilt))),q.t>=1&&(q=null)}if(l){if(!Lt()){cancelAnimationFrame(wt),u==null||u();return}const J=it.ship.group,$=l.view();J.updateMatrixWorld(),A.target.copy(J.position),ut.view!==$&&ut.go($),ut.update(gt,z.w,z.h,l.inset(),ot),w.position.copy(ut.camera.position).applyMatrix4(J.matrixWorld),w.quaternion.copy(J.quaternion).multiply(ut.camera.quaternion),w.fov=ut.camera.fov,w.view=ut.camera.view}else A.update();A.target.x=Tn(A.target.x,-7e3,7e3),A.target.z=Tn(A.target.z,-7e3,7e3);const{x:dt,z:Wt}=w.position;w.position.y=Math.max(w.position.y,l&&p.isWater(dt,Wt)?Q(dt,Wt)+1.6:v.height(dt,Wt)+(l?2:6));const ce=w.position.distanceTo(A.target);w.near=l?ut.view==="bridge"?.8:Tn(ce*.02,.8,60):Tn(ce*.02,2,60),w.updateProjectionMatrix(),w.updateMatrixWorld();const le=Tn(ce*.8,260,2600),Te=le*2/R.shadow.mapSize.x;xt.crossVectors(L,Ie.DEFAULT_UP).normalize(),k.crossVectors(xt,L);const He=A.target,Je=Math.round(He.dot(xt)/Te)*Te,jn=Math.round(He.dot(k)/Te)*Te,hn=He.dot(L);R.target.position.set(0,0,0).addScaledVector(xt,Je).addScaledVector(k,jn).addScaledVector(L,hn),R.position.copy(R.target.position).addScaledVector(L,3200);const D=R.shadow.camera;Math.abs(D.right-le)>le*.02&&(Object.assign(D,{left:-le,right:le,top:le,bottom:-le,near:100,far:7e3}),D.updateProjectionMatrix()),Y-te>2e3&&(te=Y,Ut(),nt.pair(U)),Bt%3===0&&bt(),U.forEach(J=>{const $=J.ship.group,et=1-Math.exp(-ot*1.5),St=J.slot;!r&&!St.still&&!St.locked&&!St.ashore&&(or(St.v)||0)>1.2?P(J,ot):($.position.x+=(St.x-$.position.x)*et,$.position.z+=(St.z-$.position.z)*et),$.position.y=Q($.position.x,$.position.z),$.rotation.y+=((St.rot-$.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*et,J.ship.update(Ct,ot,{underway:!St.still,speed:or(St.v)||0,calm:r})}),nt.update(U,w,ot),W.spin(ot),W.ore.update(ot,r||!at),W.locks.update(ot,r||!at),at=!0,rt.update([...U.entries()].map(([J,{ship:$,slot:et}])=>({id:J,x:$.group.position.x,z:$.group.position.z,y:$.group.position.y,rot:$.group.rotation.y,line:$.waterline,L:$.L,B:$.B,speed:et.still?0:or(et.v)||0})),ot*yt,w);const K=l?it:U.get(Xt);At.around(K?{x:K.ship.group.position.x,z:K.ship.group.position.z,y:K.ship.group.position.y,L:K.slot.L}:null),mt.update(w),X.uniforms.uTime.value+=ot*yt,X.mesh.position.set(w.position.x,0,w.position.z),j.update(w,z.h*T.getPixelRatio()),F.render(w,l?it.ship.group.position.y:Q(A.target.x,A.target.z),l?1:1-Tn((ce-2200)/1400,0,1)),E.render(S,w),Bt%2===0&&c({size:z,bearing:Math.atan2(A.target.x-w.position.x,w.position.z-A.target.z)/va,ships:[...U.values()].map(J=>{const $=J.ship.group.position,et=w.position.distanceTo($);return{id:`s${J.slot.v.mmsi}`,v:J.slot.v,d:et,L:J.slot.L,p:pe($.x,$.y+J.ship.height+4,$.z)}}),places:p.terminals.map((J,$)=>({id:`t${$}`,d:w.position.distanceTo(Dt.set(J.x,De,J.z)),p:pe(J.x,De+48,J.z)}))})};wt=requestAnimationFrame(xe);const re=new Ox;return{port:p,ashore:m,moved:g,scene:S,camera:w,slots:Z,winter:M,wakes:rt,towlines:nt,water:X,structures:W,controls:A,ground:j,cranes:lt,renderer:T,pick(Y,ot){re.setFromCamera(new vt(Y/z.w*2-1,1-ot/z.h*2),w);let Ct=null,dt=1/0;return U.forEach(Wt=>{const ce=new Dn().setFromObject(Wt.ship.group).expandByScalar(4),le=re.ray.intersectBox(ce,Dt);le&&le.distanceTo(re.ray.origin)<dt&&(dt=le.distanceTo(re.ray.origin),Ct=Wt.slot.v)}),Ct},goTo(Y,ot,Ct=400){Gt(pt(Y,ot,Tn(Ct*2.2,550,1700)))},goToShip(Y){const ot=U.get(String(Y));ot&&(Xt=String(Y)),ot&&Gt(Et(ot.ship.group.position.x,ot.ship.group.position.z,Tn(ot.slot.L*2.6,130,900),Nt().azimuth,.32))},home(){Gt(qt)},zoom(Y){const ot=Nt();Gt({...ot,dist:Tn(ot.dist*Y,100,9e3)},420)},turn(Y){const ot=Nt();Gt({...ot,azimuth:ot.azimuth+Y},520)},pan(Y,ot){const Ct=Nt(),dt=Math.sin(Ct.azimuth),Wt=Math.cos(Ct.azimuth),ce=Ct.dist*.22;Gt({...Ct,x:Ct.x+(Y*Wt+ot*dt)*ce,z:Ct.z+(-Y*dt+ot*Wt)*ce},300)},north(){Gt({...Nt(),azimuth:0},700)},dispose(){cancelAnimationFrame(wt),zt.disconnect(),t.removeEventListener("pointerdown",Rt),t.removeEventListener("wheel",Rt),A.dispose(),ut==null||ut.dispose(),U.forEach(Y=>Y.ship.dispose()),j.dispose(),W.dispose(),mt.dispose(),At.dispose(),rt.dispose(),nt.dispose(),E.dispose(),lt.dispose(),F.dispose(),X.dispose(),N==null||N.texture.dispose(),I.dispose(),B.dispose(),R.dispose(),T.dispose()}}}function r2({tags:n,limit:t,onShown:e,skip:i=()=>!1,top:r=100,left:s=()=>6}){let o="";return({size:a,ships:c,places:l})=>{const u=c.filter(x=>x.p&&x.L>20&&x.d<1200+x.L*14&&!i(x.v)).sort((x,m)=>m.L/m.d-x.L/x.d).slice(0,t),h=u.map(x=>x.id).sort().join();h!==o&&(o=h,e(u.map(x=>x.v)));const f=[],d=s(a.w),p=(x,m,g)=>{const _=n.current.get(x);if(!_)return;const v=_.offsetWidth||Number(_.dataset.w)||120,M=40;_.offsetWidth&&(_.dataset.w=_.offsetWidth);const S=g&&m&&m.x>v/2+d&&m.x<a.w-v/2-6&&m.y>r&&m.y<a.h-20&&!f.some(b=>Math.abs(b.x-m.x)<(b.w+v)/2+4&&Math.abs(b.y-m.y)<M*.8);_.style.visibility=S?"visible":"hidden",S&&(f.push({x:m.x,y:m.y,w:v}),_.style.left=`${m.x.toFixed(1)}px`,_.style.top=`${m.y.toFixed(1)}px`)};l.slice().sort((x,m)=>x.d-m.d).forEach(x=>p(x.id,x.p,x.d<7500)),u.forEach(x=>p(x.id,x.p,!0))}}export{Xu as M,n2 as V,r2 as a,i2 as c,Zr as s};
