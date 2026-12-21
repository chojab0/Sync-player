(()=>{var Nc="160";var yp=0,Kh=1,xp=2;var Gf=1,_p=2,di=3,Tn=0,ln=1,Ot=2;var Ci=0,ks=1,Jn=2,Jh=3,Qh=4,vp=5,$i=100,Mp=101,Ep=102,eu=103,tu=104,bp=200,Tp=201,Sp=202,wp=203,Yl=204,ql=205,Ap=206,Rp=207,Cp=208,Pp=209,Lp=210,Ip=211,Dp=212,Up=213,Np=214,Bp=0,Op=1,kp=2,Fo=3,Hp=4,Fp=5,zp=6,Gp=7,Vf=0,Vp=1,Wp=2,$n=0,Xp=1,Yp=2,qp=3,Zp=4,jp=5,$p=6,nu="attached",Kp="detached",Wf=300,zs=301,Gs=302,Hr=303,Zl=304,xa=306,Pn=1e3,dn=1001,Fr=1002,Wt=1003,zo=1004;var Ir=1005;var Pt=1006,Bc=1007;var Pi=1008;var Kn=1009,Jp=1010,Qp=1011,Oc=1012,Xf=1013,Ai=1014,pi=1015,ns=1016,Yf=1017,qf=1018,Qi=1020,e0=1021,mn=1023,t0=1024,n0=1025,es=1026,Vs=1027,i0=1028,Zf=1029,s0=1030,jf=1031,$f=1033,cl=33776,hl=33777,ul=33778,fl=33779,iu=35840,su=35841,ru=35842,ou=35843,Kf=36196,au=37492,lu=37496,cu=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,yu=37816,xu=37817,_u=37818,vu=37819,Mu=37820,Eu=37821,dl=36492,bu=36494,Tu=36495,r0=36283,Su=36284,wu=36285,Au=36286;var Ws=2300,is=2301,pl=2302,Ru=2400,Cu=2401,Pu=2402,o0=2500;var Jf=0,_a=1,Jr=2,Qf=3e3,ts=3001,a0=3200,l0=3201,ed=0,c0=1,gn="",ft="srgb",Yt="srgb-linear",kc="display-p3",va="display-p3-linear",Go="linear",Ct="srgb",Vo="rec709",Wo="p3";var ms=7680;var Lu=519,h0=512,u0=513,f0=514,td=515,d0=516,p0=517,m0=518,g0=519,jl=35044;var Iu="300 es",$l=1035,mi=2e3,Xo=2001,Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Dr=Math.PI/180,Xs=180/Math.PI;function Vn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Hc(s,e){return(s%e+e)%e}function y0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function x0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ur(s,e,t){return(1-t)*s+t*e}function _0(s,e,t,n){return Ur(s,e,1-Math.exp(-t*n))}function v0(s,e=1){return e-Math.abs(Hc(s,e*2)-e)}function M0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function E0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function b0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function T0(s,e){return s+Math.random()*(e-s)}function S0(s){return s*(.5-Math.random())}function w0(s){s!==void 0&&(Du=s);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(s){return s*Dr}function R0(s){return s*Xs}function Kl(s){return(s&s-1)===0&&s!==0}function C0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function P0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var nd={DEG2RAD:Dr,RAD2DEG:Xs,generateUUID:Vn,clamp:Xt,euclideanModulo:Hc,mapLinear:y0,inverseLerp:x0,lerp:Ur,damp:_0,pingpong:v0,smoothstep:M0,smootherstep:E0,randInt:b0,randFloat:T0,randFloatSpread:S0,seededRandom:w0,degToRad:A0,radToDeg:R0,isPowerOfTwo:Kl,ceilPowerOfTwo:C0,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:P0,normalize:Et,denormalize:jn},pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],y=i[0],m=i[3],d=i[6],x=i[1],_=i[4],M=i[7],T=i[2],E=i[5],w=i[8];return r[0]=o*y+a*x+l*T,r[3]=o*m+a*_+l*E,r[6]=o*d+a*M+l*w,r[1]=c*y+h*x+u*T,r[4]=c*m+h*_+u*E,r[7]=c*d+h*M+u*w,r[2]=f*y+p*x+g*T,r[5]=f*m+p*_+g*E,r[8]=f*d+p*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ml.makeScale(e,t)),this}rotate(e){return this.premultiply(ml.makeRotation(-e)),this}translate(e,t){return this.premultiply(ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ml=new rt;function id(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function L0(){let s=zr("canvas");return s.style.display="block",s}var Uu={};function Nr(s){s in Uu||(Uu[s]=!0,console.warn(s))}var Nu=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bu=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ao={[Yt]:{transfer:Go,primaries:Vo,toReference:s=>s,fromReference:s=>s},[ft]:{transfer:Ct,primaries:Vo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[va]:{transfer:Go,primaries:Wo,toReference:s=>s.applyMatrix3(Bu),fromReference:s=>s.applyMatrix3(Nu)},[kc]:{transfer:Ct,primaries:Wo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Bu),fromReference:s=>s.applyMatrix3(Nu).convertLinearToSRGB()}},I0=new Set([Yt,va]),pt={enabled:!0,_workingColorSpace:Yt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!I0.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=ao[e].toReference,i=ao[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return ao[s].primaries},getTransfer:function(s){return s===gn?Go:ao[s].transfer}};function Hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gs,qo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=zr("canvas")),gs.width=e.width,gs.height=e.height;let n=gs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hs(t[n]/255)*255):t[n]=Hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,Zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Vn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yl(i[o].image)):r.push(yl(i[o]))}else r=yl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function yl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U0=0,sn=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=dn,i=dn,r=Pt,o=Pi,a=mn,l=Kn,c=s.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Vn(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ts?ft:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ft?ts:Qf}set encoding(e){Nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ts?ft:gn}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Wf;sn.DEFAULT_ANISOTROPY=1;var gt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(p+1)/2,T=(d+1)/2,E=(h+f)/4,w=(u+y)/4,I=(g+m)/4;return _>M&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=w/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=w/r,i=I/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ts?ft:gn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ql=class extends sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*y,x=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let T=Math.sqrt(_),E=Math.atan2(T,d*x);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let M=a*x;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+y*M,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new N,Ou=new Sn,Ln=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),co.subVectors(this.max,Er),ys.subVectors(e.a,Er),xs.subVectors(e.b,Er),_s.subVectors(e.c,Er),Ei.subVectors(xs,ys),bi.subVectors(_s,xs),Xi.subVectors(ys,_s);let t=[0,-Ei.z,Ei.y,0,-bi.z,bi.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,bi.z,0,-bi.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-bi.y,bi.x,0,-Xi.y,Xi.x,0];return!_l(t,ys,xs,_s,co)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,ys,xs,_s,co))?!1:(ho.crossVectors(Ei,bi),t=[ho.x,ho.y,ho.z],_l(t,ys,xs,_s,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ai=[new N,new N,new N,new N,new N,new N,new N,new N],Hn=new N,lo=new Ln,ys=new N,xs=new N,_s=new N,Ei=new N,bi=new N,Xi=new N,Er=new N,co=new N,ho=new N,Yi=new N;function _l(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);let a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var N0=new Ln,br=new N,vl=new N,wn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(vl)),this.expandByPoint(br.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new N,Ml=new N,uo=new N,Ti=new N,El=new N,fo=new N,bl=new N,ss=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ml.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(uo),a=Ti.dot(this.direction),l=-Ti.dot(uo),c=Ti.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ml).addScaledVector(uo,f),p}intersectSphere(e,t){li.subVectors(e.center,this.origin);let n=li.dot(this.direction),i=li.dot(li)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,i,r){El.subVectors(t,e),fo.subVectors(n,e),bl.crossVectors(El,fo);let o=this.direction.dot(bl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let l=a*this.direction.dot(fo.crossVectors(Ti,fo));if(l<0)return null;let c=a*this.direction.dot(El.cross(Ti));if(c<0||l+c>o)return null;let h=-a*Ti.dot(bl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,p,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,p,g,y,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,p,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,O0)}lookAt(e,t,n){let i=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Si.crossVectors(n,En),Si.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Si.crossVectors(n,En)),Si.normalize(),po.crossVectors(En,Si),i[0]=Si.x,i[4]=po.x,i[8]=En.x,i[1]=Si.y,i[5]=po.y,i[9]=En.y,i[2]=Si.z,i[6]=po.z,i[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],x=n[3],_=n[7],M=n[11],T=n[15],E=i[0],w=i[4],I=i[8],b=i[12],A=i[1],z=i[5],X=i[9],ee=i[13],L=i[2],G=i[6],P=i[10],U=i[14],O=i[3],D=i[7],B=i[11],F=i[15];return r[0]=o*E+a*A+l*L+c*O,r[4]=o*w+a*z+l*G+c*D,r[8]=o*I+a*X+l*P+c*B,r[12]=o*b+a*ee+l*U+c*F,r[1]=h*E+u*A+f*L+p*O,r[5]=h*w+u*z+f*G+p*D,r[9]=h*I+u*X+f*P+p*B,r[13]=h*b+u*ee+f*U+p*F,r[2]=g*E+y*A+m*L+d*O,r[6]=g*w+y*z+m*G+d*D,r[10]=g*I+y*X+m*P+d*B,r[14]=g*b+y*ee+m*U+d*F,r[3]=x*E+_*A+M*L+T*O,r[7]=x*w+_*z+M*G+T*D,r[11]=x*I+_*X+M*P+T*B,r[15]=x*b+_*ee+M*U+T*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],d=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*p-n*l*p)+y*(+t*l*p-t*c*f+r*o*f-i*o*p+i*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],d=e[15],x=u*m*c-y*f*c+y*l*p-a*m*p-u*l*d+a*f*d,_=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,M=h*y*c-g*u*c+g*a*p-o*y*p-h*a*d+o*u*d,T=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,E=t*x+n*_+i*M+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=x*w,e[1]=(y*f*r-u*m*r-y*i*p+n*m*p+u*i*d-n*f*d)*w,e[2]=(a*m*r-y*l*r+y*i*c-n*m*c-a*i*d+n*l*d)*w,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*p-n*l*p)*w,e[4]=_*w,e[5]=(h*m*r-g*f*r+g*i*p-t*m*p-h*i*d+t*f*d)*w,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*d-t*l*d)*w,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*p+t*l*p)*w,e[8]=M*w,e[9]=(g*u*r-h*y*r-g*n*p+t*y*p+h*n*d-t*u*d)*w,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*d+t*a*d)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*w,e[12]=T*w,e[13]=(h*y*i-g*u*i+g*n*f-t*y*f-h*n*m+t*u*m)*w,e[14]=(g*a*i-o*y*i-g*n*l+t*y*l+o*n*m-t*a*m)*w,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,y=o*h,m=o*u,d=a*u,x=l*c,_=l*h,M=l*u,T=n.x,E=n.y,w=n.z;return i[0]=(1-(y+d))*T,i[1]=(p+M)*T,i[2]=(g-_)*T,i[3]=0,i[4]=(p-M)*E,i[5]=(1-(f+d))*E,i[6]=(m+x)*E,i[7]=0,i[8]=(g+_)*w,i[9]=(m-x)*w,i[10]=(1-(f+y))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=vs.set(i[0],i[1],i[2]).length(),o=vs.set(i[4],i[5],i[6]).length(),a=vs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Fn.copy(this);let c=1/r,h=1/o,u=1/a;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=mi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(a===mi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Xo)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=mi){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,p=(n+i)*h,g,y;if(a===mi)g=(o+r)*u,y=-2*u;else if(a===Xo)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new N,Fn=new We,B0=new N(0,0,0),O0=new N(1,1,1),Si=new N,po=new N,En=new N,ku=new We,Hu=new Sn,Ys=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,Fu=new N,Ms=new Sn,ci=new We,mo=new N,Tr=new N,H0=new N,F0=new Sn,zu=new N(1,0,0),Gu=new N(0,1,0),Vu=new N(0,0,1),z0={type:"added"},G0={type:"removed"},Rt=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Ys,n=new Sn,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new We},normalMatrix:{value:new rt}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Tr,mo,this.up):ci.lookAt(mo,Tr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(ci),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(z0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Rt.DEFAULT_UP=new N(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new N,hi=new N,Tl=new N,ui=new N,Es=new N,bs=new N,Wu=new N,Sl=new N,wl=new N,Al=new N,go=!1,Ji=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){zn.subVectors(i,t),hi.subVectors(n,t),Tl.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(hi),l=zn.dot(Tl),c=hi.dot(hi),h=hi.dot(Tl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(e,t,n,i,r,o,a,l){return go===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),go=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),hi.subVectors(e,t),zn.cross(hi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return go===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),go=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Es.subVectors(i,n),bs.subVectors(r,n),Sl.subVectors(e,n);let l=Es.dot(Sl),c=bs.dot(Sl);if(l<=0&&c<=0)return t.copy(n);wl.subVectors(e,i);let h=Es.dot(wl),u=bs.dot(wl);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Es,o);Al.subVectors(e,r);let p=Es.dot(Al),g=bs.dot(Al);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(bs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Wu.subVectors(r,i),a=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Wu,a);let d=1/(m+y+f);return o=y*d,a=f*d,t.copy(n).addScaledVector(Es,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Hc(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rl(o,r,e+1/3),this.g=Rl(o,r,e),this.b=Rl(o,r,e-1/3)}return pt.toWorkingColorSpace(this,i),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}copyLinearToSRGB(e){return this.r=gl(e.r),this.g=gl(e.g),this.b=gl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return pt.fromWorkingColorSpace(an.copy(this),e),Math.round(Xt(an.r*255,0,255))*65536+Math.round(Xt(an.g*255,0,255))*256+Math.round(Xt(an.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=ft){pt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(yo);let n=Ur(wi.h,yo.h,t),i=Ur(wi.s,yo.s,t),r=Ur(wi.l,yo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ce;Ce.NAMES=sd;var V0=0,yn=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=ks,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=ql,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==ql&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},je=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new N,xo=new pe,Vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jl&&(e.usage=this.usage),e}};var $o=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ko=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var W0=0,Cn=new We,Cl=new Rt,Ts=new N,bn=new Ln,Sr=new Ln,en=new N,qt=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(id(e)?Ko:$o)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new bt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(bn.min,Sr.min),bn.expandByPoint(en),en.addVectors(bn.max,Sr.max),bn.expandByPoint(en)):(bn.expandByPoint(Sr.min),bn.expandByPoint(Sr.max))}bn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(e,c),en.add(Ts)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new N,h[A]=new N;let u=new N,f=new N,p=new N,g=new pe,y=new pe,m=new pe,d=new N,x=new N;function _(A,z,X){u.fromArray(i,A*3),f.fromArray(i,z*3),p.fromArray(i,X*3),g.fromArray(o,A*2),y.fromArray(o,z*2),m.fromArray(o,X*2),f.sub(u),p.sub(u),y.sub(g),m.sub(g);let ee=1/(y.x*m.y-m.x*y.y);isFinite(ee)&&(d.copy(f).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(ee),x.copy(p).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(ee),c[A].add(d),c[z].add(d),c[X].add(d),h[A].add(x),h[z].add(x),h[X].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,z=M.length;A<z;++A){let X=M[A],ee=X.start,L=X.count;for(let G=ee,P=ee+L;G<P;G+=3)_(n[G+0],n[G+1],n[G+2])}let T=new N,E=new N,w=new N,I=new N;function b(A){w.fromArray(r,A*3),I.copy(w);let z=c[A];T.copy(z),T.sub(w.multiplyScalar(w.dot(z))).normalize(),E.crossVectors(I,z);let ee=E.dot(h[A])<0?-1:1;l[A*4]=T.x,l[A*4+1]=T.y,l[A*4+2]=T.z,l[A*4+3]=ee}for(let A=0,z=M.length;A<z;++A){let X=M[A],ee=X.start,L=X.count;for(let G=ee,P=ee+L;G<P;G+=3)b(n[G+0]),b(n[G+1]),b(n[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Vt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new We,qi=new ss,_o=new wn,Yu=new N,Ss=new N,ws=new N,As=new N,Pl=new N,vo=new N,Mo=new pe,Eo=new pe,bo=new pe,qu=new N,Zu=new N,ju=new N,To=new N,So=new N,J=class extends Rt{constructor(e=new qt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Pl.fromBufferAttribute(u,e),o?vo.addScaledVector(Pl,h):vo.addScaledVector(Pl.sub(t),h))}t.add(vo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(_o.containsPoint(qi.origin)===!1&&(qi.intersectSphere(_o,Yu)===null||qi.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,T=_;M<T;M+=3){let E=a.getX(M),w=a.getX(M+1),I=a.getX(M+2);i=wo(this,d,e,n,c,h,u,E,w,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);i=wo(this,o,e,n,c,h,u,x,_,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],d=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=x,T=_;M<T;M+=3){let E=M,w=M+1,I=M+2;i=wo(this,d,e,n,c,h,u,E,w,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=m,_=m+1,M=m+2;i=wo(this,o,e,n,c,h,u,x,_,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function X0(s,e,t,n,i,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Tn,a),l===null)return null;So.copy(a),So.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:s}}function wo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ss),s.getVertexPosition(l,ws),s.getVertexPosition(c,As);let h=X0(s,e,t,n,Ss,ws,As,To);if(h){i&&(Mo.fromBufferAttribute(i,a),Eo.fromBufferAttribute(i,l),bo.fromBufferAttribute(i,c),h.uv=Ji.getInterpolation(To,Ss,ws,As,Mo,Eo,bo,new pe)),r&&(Mo.fromBufferAttribute(r,a),Eo.fromBufferAttribute(r,l),bo.fromBufferAttribute(r,c),h.uv1=Ji.getInterpolation(To,Ss,ws,As,Mo,Eo,bo,new pe),h.uv2=h.uv1),o&&(qu.fromBufferAttribute(o,a),Zu.fromBufferAttribute(o,l),ju.fromBufferAttribute(o,c),h.normal=Ji.getInterpolation(To,Ss,ws,As,qu,Zu,ju,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Ji.getNormal(Ss,ws,As,u.normal),h.face=u}return h}var V=class s extends qt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(u,2));function g(y,m,d,x,_,M,T,E,w,I,b){let A=M/w,z=T/I,X=M/2,ee=T/2,L=E/2,G=w+1,P=I+1,U=0,O=0,D=new N;for(let B=0;B<P;B++){let F=B*z-ee;for(let Q=0;Q<G;Q++){let k=Q*A-X;D[y]=k*x,D[m]=F*_,D[d]=L,c.push(D.x,D.y,D.z),D[y]=0,D[m]=0,D[d]=E>0?1:-1,h.push(D.x,D.y,D.z),u.push(Q/w),u.push(1-B/I),U+=1}}for(let B=0;B<I;B++)for(let F=0;F<w;F++){let Q=f+F+G*B,k=f+F+G*(B+1),q=f+(F+1)+G*(B+1),se=f+(F+1)+G*B;l.push(Q,k,se),l.push(k,q,se),O+=6}a.addGroup(p,O,b),p+=O,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(s){let e={};for(let t=0;t<s.length;t++){let n=qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Y0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rd(s){return s.getRenderTarget()===null?s.outputColorSpace:pt.workingColorSpace}var nr={clone:qs,merge:fn},q0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zs=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends Zs{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Cs=1,ec=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(Rs,Cs,e,t);i.layers=this.layers,this.add(i);let r=new zt(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let o=new zt(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let a=new zt(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let l=new zt(Rs,Cs,e,t);l.layers=this.layers,this.add(l);let c=new zt(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jo=class extends sn{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:zs,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ts?ft:gn),this.texture=new Jo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new V(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ci});r.uniforms.tEquirect.value=t;let o=new J(i,r),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Pt),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ll=new N,j0=new N,$0=new rt,Gn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ll.subVectors(n,t).cross(j0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$0.getNormalMatrix(e),i=this.coplanarPoint(Ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new wn,Ao=new N,Vr=class{constructor(e=new Gn,t=new Gn,n=new Gn,i=new Gn,r=new Gn,o=new Gn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],p=i[8],g=i[9],y=i[10],m=i[11],d=i[12],x=i[13],_=i[14],M=i[15];if(n[0].setComponents(l-r,f-c,m-p,M-d).normalize(),n[1].setComponents(l+r,f+c,m+p,M+d).normalize(),n[2].setComponents(l+o,f+h,m+g,M+x).normalize(),n[3].setComponents(l-o,f-h,m-g,M-x).normalize(),n[4].setComponents(l-a,f-u,m-y,M-_).normalize(),t===mi)n[5].setComponents(l+a,f+u,m+y,M+_).normalize();else if(t===Xo)n[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ao.x=i.normal.x>0?e.max.x:e.min.x,Ao.y=i.normal.y>0?e.max.y:e.min.y,Ao.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function od(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function K0(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,p=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),c.onUploadCallback();let y;if(u instanceof Float32Array)y=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=s.SHORT;else if(u instanceof Uint32Array)y=s.UNSIGNED_INT;else if(u instanceof Int32Array)y=s.INT;else if(u instanceof Int8Array)y=s.BYTE;else if(u instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let y=0,m=g.length;y<m;y++){let d=g[y];t?s.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):s.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}p.count!==-1&&(t?s.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):s.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var we=class s extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],y=[],m=[];for(let d=0;d<h;d++){let x=d*f-o;for(let _=0;_<c;_++){let M=_*u-r;g.push(M,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){let _=x+c*d,M=x+c*(d+1),T=x+1+c*(d+1),E=x+1+c*d;p.push(_,M,E),p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,fm=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`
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
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fg=`#ifdef USE_MORPHNORMALS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,sy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,_y=`#define PHONG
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
}`,vy=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,by=`#define TOON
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
}`,Ty=`#define TOON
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
}`,Sy=`uniform float size;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:J0,alphahash_pars_fragment:Q0,alphamap_fragment:em,alphamap_pars_fragment:tm,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:fm,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:ym,color_pars_fragment:xm,color_pars_vertex:_m,color_vertex:vm,common:Mm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:bm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Am,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Im,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Xm,envmap_vertex:Um,fog_vertex:Nm,fog_pars_vertex:Bm,fog_fragment:Om,fog_pars_fragment:km,gradientmap_pars_fragment:Hm,lightmap_fragment:Fm,lightmap_pars_fragment:zm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Wm,lights_toon_fragment:Ym,lights_toon_pars_fragment:qm,lights_phong_fragment:Zm,lights_phong_pars_fragment:jm,lights_physical_fragment:$m,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:eg,logdepthbuf_fragment:tg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:og,map_particle_fragment:ag,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphcolor_vertex:ug,morphnormal_vertex:fg,morphtarget_pars_vertex:dg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:yg,normal_pars_vertex:xg,normal_vertex:_g,normalmap_pars_fragment:vg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:bg,iridescence_pars_fragment:Tg,opaque_fragment:Sg,packing:wg,premultiplied_alpha_fragment:Ag,project_vertex:Rg,dithering_fragment:Cg,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ug,shadowmap_vertex:Ng,shadowmask_pars_fragment:Bg,skinbase_vertex:Og,skinning_pars_vertex:kg,skinning_vertex:Hg,skinnormal_vertex:Fg,specularmap_fragment:zg,specularmap_pars_fragment:Gg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:Yg,uv_pars_fragment:qg,uv_pars_vertex:Zg,uv_vertex:jg,worldpos_vertex:$g,background_vert:Kg,background_frag:Jg,backgroundCube_vert:Qg,backgroundCube_frag:ey,cube_vert:ty,cube_frag:ny,depth_vert:iy,depth_frag:sy,distanceRGBA_vert:ry,distanceRGBA_frag:oy,equirect_vert:ay,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:hy,meshbasic_vert:uy,meshbasic_frag:fy,meshlambert_vert:dy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:yy,meshnormal_frag:xy,meshphong_vert:_y,meshphong_frag:vy,meshphysical_vert:My,meshphysical_frag:Ey,meshtoon_vert:by,meshtoon_frag:Ty,points_vert:Sy,points_frag:wy,shadow_vert:Ay,shadow_frag:Ry,sprite_vert:Cy,sprite_frag:Py},xe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Zn={basic:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:fn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:fn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:fn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:fn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:fn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:fn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:fn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:fn([xe.lights,xe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Zn.physical={uniforms:fn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ro={r:0,b:0,g:0};function Ly(s,e,t,n,i,r,o){let a=new Ce(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(m,d){let x=!1,_=d.isScene===!0?d.background:null;_&&_.isTexture&&(_=(d.backgroundBlurriness>0?t:e).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),x=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===xa)?(h===void 0&&(h=new J(new V(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:qs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=pt.getTransfer(_.colorSpace)!==Ct,(u!==_||f!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new J(new we(2,2),new xn({name:"BackgroundMaterial",uniforms:qs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=pt.getTransfer(_.colorSpace)!==Ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,d){m.getRGB(Ro,rd(s)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(m,d=1){a.set(m),l=d,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:g}}function Iy(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(L,G,P,U,O){let D=!1;if(o){let B=y(U,P,G);c!==B&&(c=B,p(c.object)),D=d(L,U,P,O),D&&x(L,U,P,O)}else{let B=G.wireframe===!0;(c.geometry!==U.id||c.program!==P.id||c.wireframe!==B)&&(c.geometry=U.id,c.program=P.id,c.wireframe=B,D=!0)}O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(D||h)&&(h=!1,I(L,G,P,U),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function y(L,G,P){let U=P.wireframe===!0,O=a[L.id];O===void 0&&(O={},a[L.id]=O);let D=O[G.id];D===void 0&&(D={},O[G.id]=D);let B=D[U];return B===void 0&&(B=m(f()),D[U]=B),B}function m(L){let G=[],P=[],U=[];for(let O=0;O<i;O++)G[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:P,attributeDivisors:U,object:L,attributes:{},index:null}}function d(L,G,P,U){let O=c.attributes,D=G.attributes,B=0,F=P.getAttributes();for(let Q in F)if(F[Q].location>=0){let q=O[Q],se=D[Q];if(se===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;B++}return c.attributesNum!==B||c.index!==U}function x(L,G,P,U){let O={},D=G.attributes,B=0,F=P.getAttributes();for(let Q in F)if(F[Q].location>=0){let q=D[Q];q===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),O[Q]=se,B++}c.attributes=O,c.attributesNum=B,c.index=U}function _(){let L=c.newAttributes;for(let G=0,P=L.length;G<P;G++)L[G]=0}function M(L){T(L,0)}function T(L,G){let P=c.newAttributes,U=c.enabledAttributes,O=c.attributeDivisors;P[L]=1,U[L]===0&&(s.enableVertexAttribArray(L),U[L]=1),O[L]!==G&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,G),O[L]=G)}function E(){let L=c.newAttributes,G=c.enabledAttributes;for(let P=0,U=G.length;P<U;P++)G[P]!==L[P]&&(s.disableVertexAttribArray(P),G[P]=0)}function w(L,G,P,U,O,D,B){B===!0?s.vertexAttribIPointer(L,G,P,O,D):s.vertexAttribPointer(L,G,P,U,O,D)}function I(L,G,P,U){if(n.isWebGL2===!1&&(L.isInstancedMesh||U.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let O=U.attributes,D=P.getAttributes(),B=G.defaultAttributeValues;for(let F in D){let Q=D[F];if(Q.location>=0){let k=O[F];if(k===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let q=k.normalized,se=k.itemSize,_e=t.get(k);if(_e===void 0)continue;let me=_e.buffer,Pe=_e.type,Oe=_e.bytesPerElement,Ne=n.isWebGL2===!0&&(Pe===s.INT||Pe===s.UNSIGNED_INT||k.gpuType===Xf);if(k.isInterleavedBufferAttribute){let Qe=k.data,Y=Qe.stride,Ht=k.offset;if(Qe.isInstancedInterleavedBuffer){for(let De=0;De<Q.locationSize;De++)T(Q.location+De,Qe.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Qe.meshPerAttribute*Qe.count)}else for(let De=0;De<Q.locationSize;De++)M(Q.location+De);s.bindBuffer(s.ARRAY_BUFFER,me);for(let De=0;De<Q.locationSize;De++)w(Q.location+De,se/Q.locationSize,Pe,q,Y*Oe,(Ht+se/Q.locationSize*De)*Oe,Ne)}else{if(k.isInstancedBufferAttribute){for(let Qe=0;Qe<Q.locationSize;Qe++)T(Q.location+Qe,k.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Qe=0;Qe<Q.locationSize;Qe++)M(Q.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,me);for(let Qe=0;Qe<Q.locationSize;Qe++)w(Q.location+Qe,se/Q.locationSize,Pe,q,se*Oe,se/Q.locationSize*Qe*Oe,Ne)}}else if(B!==void 0){let q=B[F];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(Q.location,q);break;case 3:s.vertexAttrib3fv(Q.location,q);break;case 4:s.vertexAttrib4fv(Q.location,q);break;default:s.vertexAttrib1fv(Q.location,q)}}}}E()}function b(){X();for(let L in a){let G=a[L];for(let P in G){let U=G[P];for(let O in U)g(U[O].object),delete U[O];delete G[P]}delete a[L]}}function A(L){if(a[L.id]===void 0)return;let G=a[L.id];for(let P in G){let U=G[P];for(let O in U)g(U[O].object),delete U[O];delete G[P]}delete a[L.id]}function z(L){for(let G in a){let P=a[G];if(P[L.id]===void 0)continue;let U=P[L.id];for(let O in U)g(U[O].object),delete U[O];delete P[L.id]}}function X(){ee(),h=!0,c!==l&&(c=l,p(c.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:X,resetDefaultState:ee,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:z,initAttributes:_,enableAttribute:M,disableUnusedAttributes:E}}function Dy(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,g;if(i)p=s,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Uy(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),d=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=o||e.has("OES_texture_float"),T=_&&M,E=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:d,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:T,maxSamples:E}}function Ny(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Gn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,M=d.clippingState||null;l.value=M,M=h(g,f,_,p);for(let T=0;T!==_;++T)M[T]=t[T];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=p+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,M=p;_!==y;++_,M+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function By(s){let e=new WeakMap;function t(o,a){return a===Hr?o.mapping=zs:a===Zl&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hr||a===Zl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tc(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var js=class extends Zs{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bs=4,$u=[.125,.215,.35,.446,.526,.582],Ki=20,Il=new js,Ku=new Ce,Dl=null,Ul=0,Nl=0,ji=(1+Math.sqrt(5))/2,Ps=1/ji,Ju=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,ji,Ps),new N(0,ji,-Ps),new N(Ps,0,ji),new N(-Ps,0,ji),new N(ji,Ps,0),new N(-ji,Ps,0)],$s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Ul,Nl),e.scissorTest=!1,Co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pt,minFilter:Pt,generateMipmaps:!1,type:ns,format:mn,colorSpace:Yt,depthBuffer:!1},i=Qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(r)),this._blurMaterial=ky(r,e,t)}return i}_compileMaterial(e){let t=new J(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,n,i){let a=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ku),h.toneMapping=$n,h.autoClear=!1;let p=new je({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new J(new V,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(Ku),y=!0);for(let d=0;d<6;d++){let x=d%3;x===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):x===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let _=this._cubeSize;Co(i,x*_,d>2?_:0,_,_),h.setRenderTarget(i),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===zs||e.mapping===Gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Co(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Il)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Ju[(i-1)%Ju.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new J(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let d=[],x=0;for(let w=0;w<Ki;++w){let I=w/y,b=Math.exp(-I*I/2);d.push(b),w===0?x+=b:w<m&&(x+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let M=this._sizeLods[i],T=3*M*(i>_-Bs?i-_+Bs:0),E=4*(this._cubeSize-M);Co(t,T,E,3*M,2*M),l.setRenderTarget(t),l.render(u,Il)}};function Oy(s){let e=[],t=[],n=[],i=s,r=s-Bs+1+$u.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Bs?l=$u[o-s+Bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,d=1,x=new Float32Array(y*g*p),_=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,I=E>2?0:-1,b=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];x.set(b,y*g*E),_.set(f,m*g*E);let A=[E,E,E,E,E,E];M.set(A,d*g*E)}let T=new qt;T.setAttribute("position",new Vt(x,y)),T.setAttribute("uv",new Vt(_,m)),T.setAttribute("faceIndex",new Vt(M,d)),e.push(T),i>Bs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qu(s,e,t){let n=new pn(s,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Co(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ky(s,e,t){let n=new Float32Array(Ki),i=new N(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function ef(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function tf(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function Hy(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Hr||l===Zl,h=l===zs||l===Gs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new $s(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new $s(s));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zy(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,d=y.length;m<d;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let m=0,d=y.length;m<d;m++)e.update(y[m],s.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let _=0,M=x.length;_<M;_+=3){let T=x[_+0],E=x[_+1],w=x[_+2];f.push(T,E,E,w,w,T)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,M=x.length/3-1;_<M;_+=3){let T=_+0,E=_+1,w=_+2;f.push(T,E,E,w,w,T)}}else return;let m=new(id(f)?Ko:$o)(f,1);m.version=y;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gy(s,e,t,n){let i=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){s.drawElements(r,g,a,p*l),t.update(g,r,1)}function u(p,g,y){if(y===0)return;let m,d;if(i)m=s,d="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[d](r,g,a,p*l,y),t.update(g,r,y)}function f(p,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<y;d++)this.render(p[d]/l,g[d]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,y);let d=0;for(let x=0;x<y;x++)d+=g[x];t.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function Vy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Wy(s,e){return s[0]-e[0]}function Xy(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Yy(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new gt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,y=r.get(h);if(y===void 0||y.count!==g){let L=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",L)};y!==void 0&&y.texture.dispose();let x=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],I=0;x===!0&&(I=1),_===!0&&(I=2),M===!0&&(I=3);let b=h.attributes.position.count*I,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let z=new Float32Array(b*A*4*g),X=new jo(z,b,A,g);X.type=pi,X.needsUpdate=!0;let ee=I*4;for(let G=0;G<g;G++){let P=T[G],U=E[G],O=w[G],D=b*A*4*G;for(let B=0;B<P.count;B++){let F=B*ee;x===!0&&(o.fromBufferAttribute(P,B),z[D+F+0]=o.x,z[D+F+1]=o.y,z[D+F+2]=o.z,z[D+F+3]=0),_===!0&&(o.fromBufferAttribute(U,B),z[D+F+4]=o.x,z[D+F+5]=o.y,z[D+F+6]=o.z,z[D+F+7]=0),M===!0&&(o.fromBufferAttribute(O,B),z[D+F+8]=o.x,z[D+F+9]=o.y,z[D+F+10]=o.z,z[D+F+11]=O.itemSize===4?o.w:1)}}y={count:g,texture:X,size:new pe(b,A)},r.set(h,y),h.addEventListener("dispose",L)}let m=0;for(let x=0;x<f.length;x++)m+=f[x];let d=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",d),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let p=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let _=0;_<p;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<p;_++){let M=g[_];M[0]=_,M[1]=f[_]}g.sort(Xy);for(let _=0;_<8;_++)_<p&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Wy);let y=h.morphAttributes.position,m=h.morphAttributes.normal,d=0;for(let _=0;_<8;_++){let M=a[_],T=M[0],E=M[1];T!==Number.MAX_SAFE_INTEGER&&E?(y&&h.getAttribute("morphTarget"+_)!==y[T]&&h.setAttribute("morphTarget"+_,y[T]),m&&h.getAttribute("morphNormal"+_)!==m[T]&&h.setAttribute("morphNormal"+_,m[T]),i[_]=E,d+=E):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let x=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(s,"morphTargetBaseInfluence",x),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function qy(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Qo=class extends sn{constructor(e,t,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:es,h!==es&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=Ai),n===void 0&&h===Vs&&(n=Qi),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ad=new sn,ld=new Qo(1,1);ld.compareFunction=td;var cd=new jo,hd=new Ql,ud=new Jo,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function ir(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=nf[i];if(r===void 0&&(r=new Float32Array(i),nf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function jt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ma(s,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Zy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2fv(this.addr,e),jt(t,e)}}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;s.uniform3fv(this.addr,e),jt(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4fv(this.addr,e),jt(t,e)}}function Jy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;af.set(n),s.uniformMatrix2fv(this.addr,!1,af),jt(t,n)}}function Qy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;of.set(n),s.uniformMatrix3fv(this.addr,!1,of),jt(t,n)}}function ex(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Zt(t,n))return;rf.set(n),s.uniformMatrix4fv(this.addr,!1,rf),jt(t,n)}}function tx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2iv(this.addr,e),jt(t,e)}}function ix(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3iv(this.addr,e),jt(t,e)}}function sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4iv(this.addr,e),jt(t,e)}}function rx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;s.uniform2uiv(this.addr,e),jt(t,e)}}function ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;s.uniform3uiv(this.addr,e),jt(t,e)}}function lx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;s.uniform4uiv(this.addr,e),jt(t,e)}}function cx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?ld:ad;t.setTexture2D(e||r,i)}function hx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||hd,i)}function ux(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ud,i)}function fx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||cd,i)}function dx(s){switch(s){case 5126:return Zy;case 35664:return jy;case 35665:return $y;case 35666:return Ky;case 35674:return Jy;case 35675:return Qy;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}function px(s,e){s.uniform1fv(this.addr,e)}function mx(s,e){let t=ir(e,this.size,2);s.uniform2fv(this.addr,t)}function gx(s,e){let t=ir(e,this.size,3);s.uniform3fv(this.addr,t)}function yx(s,e){let t=ir(e,this.size,4);s.uniform4fv(this.addr,t)}function xx(s,e){let t=ir(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function _x(s,e){let t=ir(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function vx(s,e){let t=ir(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Mx(s,e){s.uniform1iv(this.addr,e)}function Ex(s,e){s.uniform2iv(this.addr,e)}function bx(s,e){s.uniform3iv(this.addr,e)}function Tx(s,e){s.uniform4iv(this.addr,e)}function Sx(s,e){s.uniform1uiv(this.addr,e)}function wx(s,e){s.uniform2uiv(this.addr,e)}function Ax(s,e){s.uniform3uiv(this.addr,e)}function Rx(s,e){s.uniform4uiv(this.addr,e)}function Cx(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ad,r[o])}function Px(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||hd,r[o])}function Lx(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ud,r[o])}function Ix(s,e,t){let n=this.cache,i=e.length,r=Ma(t,i);Zt(n,r)||(s.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||cd,r[o])}function Dx(s){switch(s){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return yx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return Mx;case 35667:case 35671:return Ex;case 35668:case 35672:return bx;case 35669:case 35673:return Tx;case 5125:return Sx;case 36294:return wx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Ix}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dx(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dx(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function lf(s,e){s.seq.push(e),s.map[e.id]=e}function Ux(s,e,t){let n=s.name,i=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),o=Bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){lf(t,c===void 0?new nc(a,s,e):new ic(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new sc(a),lf(t,u)),t=u}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Ux(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function cf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Nx=37297,Bx=0;function Ox(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function kx(s){let e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(s),n;switch(e===t?n="":e===Wo&&t===Vo?n="LinearDisplayP3ToLinearSRGB":e===Vo&&t===Wo&&(n="LinearSRGBToLinearDisplayP3"),s){case Yt:case va:return[n,"LinearTransferOETF"];case ft:case kc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function hf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Ox(s.getShaderSource(e),o)}else return i}function Hx(s,e){let t=kx(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Fx(s,e){let t;switch(e){case Xp:t="Linear";break;case Yp:t="Reinhard";break;case qp:t="OptimizedCineon";break;case Zp:t="ACESFilmic";break;case $p:t="AgX";break;case jp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function zx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Os).join(`
`)}function Gx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Os).join(`
`)}function Vx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Os(s){return s!==""}function uf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(s){return s.replace(Xx,qx)}var Yx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function qx(s,e){let t=Je[e];if(t===void 0){let n=Yx.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(s){return s.replace(Zx,jx)}function jx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pf(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $x(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Kx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zs:case Gs:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Qx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vf:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function e_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function t_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=$x(t),c=Kx(t),h=Jx(t),u=Qx(t),f=e_(t),p=t.isWebGL2?"":zx(t),g=Gx(t),y=Vx(r),m=i.createProgram(),d,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Os).join(`
`),d.length>0&&(d+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Os).join(`
`),x.length>0&&(x+=`
`)):(d=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),x=[p,pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Je.tonemapping_pars_fragment:"",t.toneMapping!==$n?Fx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),o=rc(o),o=uf(o,t),o=ff(o,t),a=rc(a),a=uf(a,t),a=ff(a,t),o=df(o),a=df(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=_+d+o,T=_+x+a,E=cf(i,i.VERTEX_SHADER,M),w=cf(i,i.FRAGMENT_SHADER,T);i.attachShader(m,E),i.attachShader(m,w),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function I(X){if(s.debug.checkShaderErrors){let ee=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(E).trim(),G=i.getShaderInfoLog(w).trim(),P=!0,U=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,w);else{let O=hf(i,E,"vertex"),D=hf(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+O+`
`+D)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(L===""||G==="")&&(U=!1);U&&(X.diagnostics={runnable:P,programLog:ee,vertexShader:{log:L,prefix:d},fragmentShader:{log:G,prefix:x}})}i.deleteShader(E),i.deleteShader(w),b=new Fs(i,m),A=Wx(i,m)}let b;this.getUniforms=function(){return b===void 0&&I(this),b};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=i.getProgramParameter(m,Nx)),z},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=w,this}var n_=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ac(e),t.set(e,n)),n}},ac=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function i_(s,e,t,n,i,r,o){let a=new Gr,l=new oc,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return b===0?"uv":`uv${b}`}function m(b,A,z,X,ee){let L=X.fog,G=ee.geometry,P=b.isMeshStandardMaterial?X.environment:null,U=(b.isMeshStandardMaterial?t:e).get(b.envMap||P),O=U&&U.mapping===xa?U.image.height:null,D=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let B=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,F=B!==void 0?B.length:0,Q=0;G.morphAttributes.position!==void 0&&(Q=1),G.morphAttributes.normal!==void 0&&(Q=2),G.morphAttributes.color!==void 0&&(Q=3);let k,q,se,_e;if(D){let cn=Zn[D];k=cn.vertexShader,q=cn.fragmentShader}else k=b.vertexShader,q=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),_e=l.getFragmentShaderID(b);let me=s.getRenderTarget(),Pe=ee.isInstancedMesh===!0,Oe=ee.isBatchedMesh===!0,Ne=!!b.map,Qe=!!b.matcap,Y=!!U,Ht=!!b.aoMap,De=!!b.lightMap,ke=!!b.bumpMap,Ae=!!b.normalMap,_t=!!b.displacementMap,ze=!!b.emissiveMap,C=!!b.metalnessMap,S=!!b.roughnessMap,Z=b.anisotropy>0,ce=b.clearcoat>0,ae=b.iridescence>0,te=b.sheen>0,ge=b.transmission>0,fe=Z&&!!b.anisotropyMap,Ee=ce&&!!b.clearcoatMap,Le=ce&&!!b.clearcoatNormalMap,qe=ce&&!!b.clearcoatRoughnessMap,he=ae&&!!b.iridescenceMap,Mt=ae&&!!b.iridescenceThicknessMap,ot=te&&!!b.sheenColorMap,Xe=te&&!!b.sheenRoughnessMap,Be=!!b.specularMap,Re=!!b.specularColorMap,Ke=!!b.specularIntensityMap,vt=ge&&!!b.transmissionMap,Nt=ge&&!!b.thicknessMap,it=!!b.gradientMap,ye=!!b.alphaMap,H=b.alphaTest>0,ve=!!b.alphaHash,Me=!!b.extensions,Ge=!!G.attributes.uv1,He=!!G.attributes.uv2,Tt=!!G.attributes.uv3,St=$n;return b.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(St=s.toneMapping),{isWebGL2:h,shaderID:D,shaderType:b.type,shaderName:b.name,vertexShader:k,fragmentShader:q,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:_e,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Oe,instancing:Pe,instancingColor:Pe&&ee.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Yt,map:Ne,matcap:Qe,envMap:Y,envMapMode:Y&&U.mapping,envMapCubeUVHeight:O,aoMap:Ht,lightMap:De,bumpMap:ke,normalMap:Ae,displacementMap:f&&_t,emissiveMap:ze,normalMapObjectSpace:Ae&&b.normalMapType===c0,normalMapTangentSpace:Ae&&b.normalMapType===ed,metalnessMap:C,roughnessMap:S,anisotropy:Z,anisotropyMap:fe,clearcoat:ce,clearcoatMap:Ee,clearcoatNormalMap:Le,clearcoatRoughnessMap:qe,iridescence:ae,iridescenceMap:he,iridescenceThicknessMap:Mt,sheen:te,sheenColorMap:ot,sheenRoughnessMap:Xe,specularMap:Be,specularColorMap:Re,specularIntensityMap:Ke,transmission:ge,transmissionMap:vt,thicknessMap:Nt,gradientMap:it,opaque:b.transparent===!1&&b.blending===ks,alphaMap:ye,alphaTest:H,alphaHash:ve,combine:b.combine,mapUv:Ne&&y(b.map.channel),aoMapUv:Ht&&y(b.aoMap.channel),lightMapUv:De&&y(b.lightMap.channel),bumpMapUv:ke&&y(b.bumpMap.channel),normalMapUv:Ae&&y(b.normalMap.channel),displacementMapUv:_t&&y(b.displacementMap.channel),emissiveMapUv:ze&&y(b.emissiveMap.channel),metalnessMapUv:C&&y(b.metalnessMap.channel),roughnessMapUv:S&&y(b.roughnessMap.channel),anisotropyMapUv:fe&&y(b.anisotropyMap.channel),clearcoatMapUv:Ee&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Le&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&y(b.sheenRoughnessMap.channel),specularMapUv:Be&&y(b.specularMap.channel),specularColorMapUv:Re&&y(b.specularColorMap.channel),specularIntensityMapUv:Ke&&y(b.specularIntensityMap.channel),transmissionMapUv:vt&&y(b.transmissionMap.channel),thicknessMapUv:Nt&&y(b.thicknessMap.channel),alphaMapUv:ye&&y(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ae||Z),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:Ge,vertexUv2s:He,vertexUv3s:Tt,pointsUvs:ee.isPoints===!0&&!!G.attributes.uv&&(Ne||ye),fog:!!L,useFog:b.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ee.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Q,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ne&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ot,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:Me&&b.extensions.derivatives===!0,extensionFragDepth:Me&&b.extensions.fragDepth===!0,extensionDrawBuffers:Me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let z in b.defines)A.push(z),A.push(b.defines[z]);return b.isRawShaderMaterial===!1&&(x(A,b),_(A,b),A.push(s.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function x(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function _(b,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function M(b){let A=g[b.type],z;if(A){let X=Zn[A];z=nr.clone(X.uniforms)}else z=b.uniforms;return z}function T(b,A){let z;for(let X=0,ee=c.length;X<ee;X++){let L=c[X];if(L.cacheKey===A){z=L,++z.usedTimes;break}}return z===void 0&&(z=new t_(s,A,b,r),c.push(z)),z}function E(b){if(--b.usedTimes===0){let A=c.indexOf(b);c[A]=c[c.length-1],c.pop(),b.destroy()}}function w(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:I}}function s_(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function r_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function mf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,p,g,y,m){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=y,d.group=m),e++,d}function a(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?n.push(d):p.transparent===!0?i.push(d):t.push(d)}function l(u,f,p,g,y,m){let d=o(u,f,p,g,y,m);p.transmission>0?n.unshift(d):p.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||r_),n.length>1&&n.sort(f||mf),i.length>1&&i.sort(f||mf)}function h(){for(let u=e,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function o_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new gf,s.set(n,[o])):i>=r.length?(o=new gf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function a_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ce};break;case"SpotLight":t={position:new N,direction:new N,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function l_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var c_=0;function h_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function u_(s,e){let t=new a_,n=l_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);let r=new N,o=new We,a=new We;function l(h,u){let f=0,p=0,g=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let y=0,m=0,d=0,x=0,_=0,M=0,T=0,E=0,w=0,I=0,b=0;h.sort(h_);let A=u===!0?Math.PI:1;for(let X=0,ee=h.length;X<ee;X++){let L=h[X],G=L.color,P=L.intensity,U=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=G.r*P*A,p+=G.g*P*A,g+=G.b*P*A;else if(L.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(L.sh.coefficients[D],P);b++}else if(L.isDirectionalLight){let D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity*A),L.castShadow){let B=L.shadow,F=n.get(L);F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.directionalShadow[y]=F,i.directionalShadowMap[y]=O,i.directionalShadowMatrix[y]=L.shadow.matrix,M++}i.directional[y]=D,y++}else if(L.isSpotLight){let D=t.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(G).multiplyScalar(P*A),D.distance=U,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,i.spot[d]=D;let B=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,B.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[d]=B.matrix,L.castShadow){let F=n.get(L);F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.spotShadow[d]=F,i.spotShadowMap[d]=O,E++}d++}else if(L.isRectAreaLight){let D=t.get(L);D.color.copy(G).multiplyScalar(P),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=D,x++}else if(L.isPointLight){let D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity*A),D.distance=L.distance,D.decay=L.decay,L.castShadow){let B=L.shadow,F=n.get(L);F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=L.shadow.matrix,T++}i.point[m]=D,m++}else if(L.isHemisphereLight){let D=t.get(L);D.skyColor.copy(L.color).multiplyScalar(P*A),D.groundColor.copy(L.groundColor).multiplyScalar(P*A),i.hemi[_]=D,_++}}x>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=g;let z=i.hash;(z.directionalLength!==y||z.pointLength!==m||z.spotLength!==d||z.rectAreaLength!==x||z.hemiLength!==_||z.numDirectionalShadows!==M||z.numPointShadows!==T||z.numSpotShadows!==E||z.numSpotMaps!==w||z.numLightProbes!==b)&&(i.directional.length=y,i.spot.length=d,i.rectArea.length=x,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=E+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=b,z.directionalLength=y,z.pointLength=m,z.spotLength=d,z.rectAreaLength=x,z.hemiLength=_,z.numDirectionalShadows=M,z.numPointShadows=T,z.numSpotShadows=E,z.numSpotMaps=w,z.numLightProbes=b,i.version=c_++)}function c(h,u){let f=0,p=0,g=0,y=0,m=0,d=u.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let M=h[x];if(M.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),f++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),g++}else if(M.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),a.identity(),o.copy(M.matrixWorld),o.premultiply(d),a.extractRotation(o),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(d),m++}}}return{setup:l,setupView:c,state:i}}function yf(s,e){let t=new u_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new yf(s,e),t.set(r,[l])):o>=a.length?(l=new yf(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var lc=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=a0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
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
}`;function m_(s,e,t){let n=new Vr,i=new pe,r=new pe,o=new gt,a=new lc({depthPacking:l0}),l=new cc,c={},h=t.maxTextureSize,u={[Tn]:ln,[ln]:Tn,[Ot]:Ot},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new J(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gf;let d=this.type;this.render=function(E,w,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Ci),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let ee=d!==di&&this.type===di,L=d===di&&this.type!==di;for(let G=0,P=E.length;G<P;G++){let U=E[G],O=U.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let D=O.getFrameExtents();if(i.multiply(D),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/D.x),i.x=r.x*D.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/D.y),i.y=r.y*D.y,O.mapSize.y=r.y)),O.map===null||ee===!0||L===!0){let F=this.type!==di?{minFilter:Wt,magFilter:Wt}:{};O.map!==null&&O.map.dispose(),O.map=new pn(i.x,i.y,F),O.map.texture.name=U.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let B=O.getViewportCount();for(let F=0;F<B;F++){let Q=O.getViewport(F);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),X.viewport(o),O.updateMatrices(U,F),n=O.getFrustum(),M(w,I,O.camera,U,this.type)}O.isPointLightShadow!==!0&&this.type===di&&x(O,I),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(b,A,z)};function x(E,w){let I=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pn(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(w,null,I,f,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(w,null,I,p,y,null)}function _(E,w,I,b){let A=null,z=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(z!==void 0)A=z;else if(A=I.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let X=A.uuid,ee=w.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let G=L[ee];G===void 0&&(G=A.clone(),L[ee]=G,w.addEventListener("dispose",T)),A=G}if(A.visible=w.visible,A.wireframe=w.wireframe,b===di?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:u[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let X=s.properties.get(A);X.light=I}return A}function M(E,w,I,b,A){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===di)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let ee=e.update(E),L=E.material;if(Array.isArray(L)){let G=ee.groups;for(let P=0,U=G.length;P<U;P++){let O=G[P],D=L[O.materialIndex];if(D&&D.visible){let B=_(E,D,b,A);E.onBeforeShadow(s,E,w,I,ee,B,O),s.renderBufferDirect(I,null,ee,B,E,O),E.onAfterShadow(s,E,w,I,ee,B,O)}}}else if(L.visible){let G=_(E,L,b,A);E.onBeforeShadow(s,E,w,I,ee,G,null),s.renderBufferDirect(I,null,ee,G,E,null),E.onAfterShadow(s,E,w,I,ee,G,null)}}let X=E.children;for(let ee=0,L=X.length;ee<L;ee++)M(X[ee],w,I,b,A)}function T(E){E.target.removeEventListener("dispose",T);for(let I in c){let b=c[I],A=E.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function g_(s,e,t){let n=t.isWebGL2;function i(){let H=!1,ve=new gt,Me=null,Ge=new gt(0,0,0,0);return{setMask:function(He){Me!==He&&!H&&(s.colorMask(He,He,He,He),Me=He)},setLocked:function(He){H=He},setClear:function(He,Tt,St,Jt,cn){cn===!0&&(He*=Jt,Tt*=Jt,St*=Jt),ve.set(He,Tt,St,Jt),Ge.equals(ve)===!1&&(s.clearColor(He,Tt,St,Jt),Ge.copy(ve))},reset:function(){H=!1,Me=null,Ge.set(-1,0,0,0)}}}function r(){let H=!1,ve=null,Me=null,Ge=null;return{setTest:function(He){He?Oe(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(He){ve!==He&&!H&&(s.depthMask(He),ve=He)},setFunc:function(He){if(Me!==He){switch(He){case Bp:s.depthFunc(s.NEVER);break;case Op:s.depthFunc(s.ALWAYS);break;case kp:s.depthFunc(s.LESS);break;case Fo:s.depthFunc(s.LEQUAL);break;case Hp:s.depthFunc(s.EQUAL);break;case Fp:s.depthFunc(s.GEQUAL);break;case zp:s.depthFunc(s.GREATER);break;case Gp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=He}},setLocked:function(He){H=He},setClear:function(He){Ge!==He&&(s.clearDepth(He),Ge=He)},reset:function(){H=!1,ve=null,Me=null,Ge=null}}}function o(){let H=!1,ve=null,Me=null,Ge=null,He=null,Tt=null,St=null,Jt=null,cn=null;return{setTest:function(wt){H||(wt?Oe(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(wt){ve!==wt&&!H&&(s.stencilMask(wt),ve=wt)},setFunc:function(wt,hn,qn){(Me!==wt||Ge!==hn||He!==qn)&&(s.stencilFunc(wt,hn,qn),Me=wt,Ge=hn,He=qn)},setOp:function(wt,hn,qn){(Tt!==wt||St!==hn||Jt!==qn)&&(s.stencilOp(wt,hn,qn),Tt=wt,St=hn,Jt=qn)},setLocked:function(wt){H=wt},setClear:function(wt){cn!==wt&&(s.clearStencil(wt),cn=wt)},reset:function(){H=!1,ve=null,Me=null,Ge=null,He=null,Tt=null,St=null,Jt=null,cn=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},p={},g=new WeakMap,y=[],m=null,d=!1,x=null,_=null,M=null,T=null,E=null,w=null,I=null,b=new Ce(0,0,0),A=0,z=!1,X=null,ee=null,L=null,G=null,P=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,D=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=D>=1):B.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=D>=2);let F=null,Q={},k=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),se=new gt().fromArray(k),_e=new gt().fromArray(q);function me(H,ve,Me,Ge){let He=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(H,Tt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let St=0;St<Me;St++)n&&(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)?s.texImage3D(ve,0,s.RGBA,1,1,Ge,0,s.RGBA,s.UNSIGNED_BYTE,He):s.texImage2D(ve+St,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,He);return Tt}let Pe={};Pe[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pe[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Oe(s.DEPTH_TEST),l.setFunc(Fo),ze(!1),C(Kh),Oe(s.CULL_FACE),Ae(Ci);function Oe(H){f[H]!==!0&&(s.enable(H),f[H]=!0)}function Ne(H){f[H]!==!1&&(s.disable(H),f[H]=!1)}function Qe(H,ve){return p[H]!==ve?(s.bindFramebuffer(H,ve),p[H]=ve,n&&(H===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=ve),H===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=ve)),!0):!1}function Y(H,ve){let Me=y,Ge=!1;if(H)if(Me=g.get(ve),Me===void 0&&(Me=[],g.set(ve,Me)),H.isWebGLMultipleRenderTargets){let He=H.texture;if(Me.length!==He.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,St=He.length;Tt<St;Tt++)Me[Tt]=s.COLOR_ATTACHMENT0+Tt;Me.length=He.length,Ge=!0}}else Me[0]!==s.COLOR_ATTACHMENT0&&(Me[0]=s.COLOR_ATTACHMENT0,Ge=!0);else Me[0]!==s.BACK&&(Me[0]=s.BACK,Ge=!0);Ge&&(t.isWebGL2?s.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function Ht(H){return m!==H?(s.useProgram(H),m=H,!0):!1}let De={[$i]:s.FUNC_ADD,[Mp]:s.FUNC_SUBTRACT,[Ep]:s.FUNC_REVERSE_SUBTRACT};if(n)De[eu]=s.MIN,De[tu]=s.MAX;else{let H=e.get("EXT_blend_minmax");H!==null&&(De[eu]=H.MIN_EXT,De[tu]=H.MAX_EXT)}let ke={[bp]:s.ZERO,[Tp]:s.ONE,[Sp]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[Lp]:s.SRC_ALPHA_SATURATE,[Cp]:s.DST_COLOR,[Ap]:s.DST_ALPHA,[wp]:s.ONE_MINUS_SRC_COLOR,[ql]:s.ONE_MINUS_SRC_ALPHA,[Pp]:s.ONE_MINUS_DST_COLOR,[Rp]:s.ONE_MINUS_DST_ALPHA,[Ip]:s.CONSTANT_COLOR,[Dp]:s.ONE_MINUS_CONSTANT_COLOR,[Up]:s.CONSTANT_ALPHA,[Np]:s.ONE_MINUS_CONSTANT_ALPHA};function Ae(H,ve,Me,Ge,He,Tt,St,Jt,cn,wt){if(H===Ci){d===!0&&(Ne(s.BLEND),d=!1);return}if(d===!1&&(Oe(s.BLEND),d=!0),H!==vp){if(H!==x||wt!==z){if((_!==$i||E!==$i)&&(s.blendEquation(s.FUNC_ADD),_=$i,E=$i),wt)switch(H){case ks:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.ONE,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ks:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,T=null,w=null,I=null,b.set(0,0,0),A=0,x=H,z=wt}return}He=He||ve,Tt=Tt||Me,St=St||Ge,(ve!==_||He!==E)&&(s.blendEquationSeparate(De[ve],De[He]),_=ve,E=He),(Me!==M||Ge!==T||Tt!==w||St!==I)&&(s.blendFuncSeparate(ke[Me],ke[Ge],ke[Tt],ke[St]),M=Me,T=Ge,w=Tt,I=St),(Jt.equals(b)===!1||cn!==A)&&(s.blendColor(Jt.r,Jt.g,Jt.b,cn),b.copy(Jt),A=cn),x=H,z=!1}function _t(H,ve){H.side===Ot?Ne(s.CULL_FACE):Oe(s.CULL_FACE);let Me=H.side===ln;ve&&(Me=!Me),ze(Me),H.blending===ks&&H.transparent===!1?Ae(Ci):Ae(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let Ge=H.stencilWrite;c.setTest(Ge),Ge&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Z(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Oe(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function ze(H){X!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),X=H)}function C(H){H!==yp?(Oe(s.CULL_FACE),H!==ee&&(H===Kh?s.cullFace(s.BACK):H===xp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),ee=H}function S(H){H!==L&&(O&&s.lineWidth(H),L=H)}function Z(H,ve,Me){H?(Oe(s.POLYGON_OFFSET_FILL),(G!==ve||P!==Me)&&(s.polygonOffset(ve,Me),G=ve,P=Me)):Ne(s.POLYGON_OFFSET_FILL)}function ce(H){H?Oe(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function ae(H){H===void 0&&(H=s.TEXTURE0+U-1),F!==H&&(s.activeTexture(H),F=H)}function te(H,ve,Me){Me===void 0&&(F===null?Me=s.TEXTURE0+U-1:Me=F);let Ge=Q[Me];Ge===void 0&&(Ge={type:void 0,texture:void 0},Q[Me]=Ge),(Ge.type!==H||Ge.texture!==ve)&&(F!==Me&&(s.activeTexture(Me),F=Me),s.bindTexture(H,ve||Pe[H]),Ge.type=H,Ge.texture=ve)}function ge(){let H=Q[F];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function fe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qe(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xe(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ke(H){se.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),se.copy(H))}function vt(H){_e.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),_e.copy(H))}function Nt(H,ve){let Me=u.get(ve);Me===void 0&&(Me=new WeakMap,u.set(ve,Me));let Ge=Me.get(H);Ge===void 0&&(Ge=s.getUniformBlockIndex(ve,H.name),Me.set(H,Ge))}function it(H,ve){let Ge=u.get(ve).get(H);h.get(ve)!==Ge&&(s.uniformBlockBinding(ve,Ge,H.__bindingPointIndex),h.set(ve,Ge))}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},F=null,Q={},p={},g=new WeakMap,y=[],m=null,d=!1,x=null,_=null,M=null,T=null,E=null,w=null,I=null,b=new Ce(0,0,0),A=0,z=!1,X=null,ee=null,L=null,G=null,P=null,se.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Oe,disable:Ne,bindFramebuffer:Qe,drawBuffers:Y,useProgram:Ht,setBlending:Ae,setMaterial:_t,setFlipSided:ze,setCullFace:C,setLineWidth:S,setPolygonOffset:Z,setScissorTest:ce,activeTexture:ae,bindTexture:te,unbindTexture:ge,compressedTexImage2D:fe,compressedTexImage3D:Ee,texImage2D:Be,texImage3D:Re,updateUBOMapping:Nt,uniformBlockBinding:it,texStorage2D:ot,texStorage3D:Xe,texSubImage2D:Le,texSubImage3D:qe,compressedTexSubImage2D:he,compressedTexSubImage3D:Mt,scissor:Ke,viewport:vt,reset:ye}}function y_(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):zr("canvas")}function y(C,S,Z,ce){let ae=1;if((C.width>ce||C.height>ce)&&(ae=ce/Math.max(C.width,C.height)),ae<1||S===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let te=S?Yo:Math.floor,ge=te(ae*C.width),fe=te(ae*C.height);u===void 0&&(u=g(ge,fe));let Ee=Z?g(ge,fe):u;return Ee.width=ge,Ee.height=fe,Ee.getContext("2d").drawImage(C,0,0,ge,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+ge+"x"+fe+")."),Ee}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function m(C){return Kl(C.width)&&Kl(C.height)}function d(C){return a?!1:C.wrapS!==dn||C.wrapT!==dn||C.minFilter!==Wt&&C.minFilter!==Pt}function x(C,S){return C.generateMipmaps&&S&&C.minFilter!==Wt&&C.minFilter!==Pt}function _(C){s.generateMipmap(C)}function M(C,S,Z,ce,ae=!1){if(a===!1)return S;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let te=S;if(S===s.RED&&(Z===s.FLOAT&&(te=s.R32F),Z===s.HALF_FLOAT&&(te=s.R16F),Z===s.UNSIGNED_BYTE&&(te=s.R8)),S===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(te=s.R8UI),Z===s.UNSIGNED_SHORT&&(te=s.R16UI),Z===s.UNSIGNED_INT&&(te=s.R32UI),Z===s.BYTE&&(te=s.R8I),Z===s.SHORT&&(te=s.R16I),Z===s.INT&&(te=s.R32I)),S===s.RG&&(Z===s.FLOAT&&(te=s.RG32F),Z===s.HALF_FLOAT&&(te=s.RG16F),Z===s.UNSIGNED_BYTE&&(te=s.RG8)),S===s.RGBA){let ge=ae?Go:pt.getTransfer(ce);Z===s.FLOAT&&(te=s.RGBA32F),Z===s.HALF_FLOAT&&(te=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(te=ge===Ct?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function T(C,S,Z){return x(C,Z)===!0||C.isFramebufferTexture&&C.minFilter!==Wt&&C.minFilter!==Pt?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){return C===Wt||C===zo||C===Ir?s.NEAREST:s.LINEAR}function w(C){let S=C.target;S.removeEventListener("dispose",w),b(S),S.isVideoTexture&&h.delete(S)}function I(C){let S=C.target;S.removeEventListener("dispose",I),z(S)}function b(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Z=C.source,ce=f.get(Z);if(ce){let ae=ce[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&A(C),Object.keys(ce).length===0&&f.delete(Z)}n.remove(C)}function A(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let Z=C.source,ce=f.get(Z);delete ce[S.__cacheKey],o.memory.textures--}function z(C){let S=C.texture,Z=n.get(C),ce=n.get(S);if(ce.__webglTexture!==void 0&&(s.deleteTexture(ce.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(Z.__webglFramebuffer[ae]))for(let te=0;te<Z.__webglFramebuffer[ae].length;te++)s.deleteFramebuffer(Z.__webglFramebuffer[ae][te]);else s.deleteFramebuffer(Z.__webglFramebuffer[ae]);Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer[ae])}else{if(Array.isArray(Z.__webglFramebuffer))for(let ae=0;ae<Z.__webglFramebuffer.length;ae++)s.deleteFramebuffer(Z.__webglFramebuffer[ae]);else s.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let ae=0;ae<Z.__webglColorRenderbuffer.length;ae++)Z.__webglColorRenderbuffer[ae]&&s.deleteRenderbuffer(Z.__webglColorRenderbuffer[ae]);Z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let ae=0,te=S.length;ae<te;ae++){let ge=n.get(S[ae]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(S[ae])}n.remove(S),n.remove(C)}let X=0;function ee(){X=0}function L(){let C=X;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),X+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function P(C,S){let Z=n.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let ce=C.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(Z,C,S);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+S)}function U(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){se(Z,C,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+S)}function O(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){se(Z,C,S);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+S)}function D(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){_e(Z,C,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+S)}let B={[Pn]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[Fr]:s.MIRRORED_REPEAT},F={[Wt]:s.NEAREST,[zo]:s.NEAREST_MIPMAP_NEAREST,[Ir]:s.NEAREST_MIPMAP_LINEAR,[Pt]:s.LINEAR,[Bc]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},Q={[h0]:s.NEVER,[g0]:s.ALWAYS,[u0]:s.LESS,[td]:s.LEQUAL,[f0]:s.EQUAL,[m0]:s.GEQUAL,[d0]:s.GREATER,[p0]:s.NOTEQUAL};function k(C,S,Z){if(Z?(s.texParameteri(C,s.TEXTURE_WRAP_S,B[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,B[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,B[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,F[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,F[S.minFilter])):(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==dn||S.wrapT!==dn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,s.TEXTURE_MAG_FILTER,E(S.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,E(S.minFilter)),S.minFilter!==Wt&&S.minFilter!==Pt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ce=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Wt||S.minFilter!==Ir&&S.minFilter!==Pi||S.type===pi&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===ns&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(C,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function q(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",w));let ce=S.source,ae=f.get(ce);ae===void 0&&(ae={},f.set(ce,ae));let te=G(S);if(te!==C.__cacheKey){ae[te]===void 0&&(ae[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ae[te].usedTimes++;let ge=ae[C.__cacheKey];ge!==void 0&&(ae[C.__cacheKey].usedTimes--,ge.usedTimes===0&&A(S)),C.__cacheKey=te,C.__webglTexture=ae[te].texture}return Z}function se(C,S,Z){let ce=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=s.TEXTURE_3D);let ae=q(C,S),te=S.source;t.bindTexture(ce,C.__webglTexture,s.TEXTURE0+Z);let ge=n.get(te);if(te.version!==ge.__version||ae===!0){t.activeTexture(s.TEXTURE0+Z);let fe=pt.getPrimaries(pt.workingColorSpace),Ee=S.colorSpace===gn?null:pt.getPrimaries(S.colorSpace),Le=S.colorSpace===gn||fe===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let qe=d(S)&&m(S.image)===!1,he=y(S.image,qe,!1,i.maxTextureSize);he=ze(S,he);let Mt=m(he)||a,ot=r.convert(S.format,S.colorSpace),Xe=r.convert(S.type),Be=M(S.internalFormat,ot,Xe,S.colorSpace,S.isVideoTexture);k(ce,S,Mt);let Re,Ke=S.mipmaps,vt=a&&S.isVideoTexture!==!0&&Be!==Kf,Nt=ge.__version===void 0||ae===!0,it=T(S,he,Mt);if(S.isDepthTexture)Be=s.DEPTH_COMPONENT,a?S.type===pi?Be=s.DEPTH_COMPONENT32F:S.type===Ai?Be=s.DEPTH_COMPONENT24:S.type===Qi?Be=s.DEPTH24_STENCIL8:Be=s.DEPTH_COMPONENT16:S.type===pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===es&&Be===s.DEPTH_COMPONENT&&S.type!==Oc&&S.type!==Ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Ai,Xe=r.convert(S.type)),S.format===Vs&&Be===s.DEPTH_COMPONENT&&(Be=s.DEPTH_STENCIL,S.type!==Qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=Qi,Xe=r.convert(S.type))),Nt&&(vt?t.texStorage2D(s.TEXTURE_2D,1,Be,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Be,he.width,he.height,0,ot,Xe,null));else if(S.isDataTexture)if(Ke.length>0&&Mt){vt&&Nt&&t.texStorage2D(s.TEXTURE_2D,it,Be,Ke[0].width,Ke[0].height);for(let ye=0,H=Ke.length;ye<H;ye++)Re=Ke[ye],vt?t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Re.width,Re.height,ot,Xe,Re.data):t.texImage2D(s.TEXTURE_2D,ye,Be,Re.width,Re.height,0,ot,Xe,Re.data);S.generateMipmaps=!1}else vt?(Nt&&t.texStorage2D(s.TEXTURE_2D,it,Be,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,ot,Xe,he.data)):t.texImage2D(s.TEXTURE_2D,0,Be,he.width,he.height,0,ot,Xe,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,Be,Ke[0].width,Ke[0].height,he.depth);for(let ye=0,H=Ke.length;ye<H;ye++)Re=Ke[ye],S.format!==mn?ot!==null?vt?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Re.width,Re.height,he.depth,ot,Re.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,Be,Re.width,Re.height,he.depth,0,Re.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Re.width,Re.height,he.depth,ot,Xe,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,Be,Re.width,Re.height,he.depth,0,ot,Xe,Re.data)}else{vt&&Nt&&t.texStorage2D(s.TEXTURE_2D,it,Be,Ke[0].width,Ke[0].height);for(let ye=0,H=Ke.length;ye<H;ye++)Re=Ke[ye],S.format!==mn?ot!==null?vt?t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,Re.width,Re.height,ot,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,Be,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Re.width,Re.height,ot,Xe,Re.data):t.texImage2D(s.TEXTURE_2D,ye,Be,Re.width,Re.height,0,ot,Xe,Re.data)}else if(S.isDataArrayTexture)vt?(Nt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,it,Be,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ot,Xe,he.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Be,he.width,he.height,he.depth,0,ot,Xe,he.data);else if(S.isData3DTexture)vt?(Nt&&t.texStorage3D(s.TEXTURE_3D,it,Be,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ot,Xe,he.data)):t.texImage3D(s.TEXTURE_3D,0,Be,he.width,he.height,he.depth,0,ot,Xe,he.data);else if(S.isFramebufferTexture){if(Nt)if(vt)t.texStorage2D(s.TEXTURE_2D,it,Be,he.width,he.height);else{let ye=he.width,H=he.height;for(let ve=0;ve<it;ve++)t.texImage2D(s.TEXTURE_2D,ve,Be,ye,H,0,ot,Xe,null),ye>>=1,H>>=1}}else if(Ke.length>0&&Mt){vt&&Nt&&t.texStorage2D(s.TEXTURE_2D,it,Be,Ke[0].width,Ke[0].height);for(let ye=0,H=Ke.length;ye<H;ye++)Re=Ke[ye],vt?t.texSubImage2D(s.TEXTURE_2D,ye,0,0,ot,Xe,Re):t.texImage2D(s.TEXTURE_2D,ye,Be,ot,Xe,Re);S.generateMipmaps=!1}else vt?(Nt&&t.texStorage2D(s.TEXTURE_2D,it,Be,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Xe,he)):t.texImage2D(s.TEXTURE_2D,0,Be,ot,Xe,he);x(S,Mt)&&_(ce),ge.__version=te.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function _e(C,S,Z){if(S.image.length!==6)return;let ce=q(C,S),ae=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Z);let te=n.get(ae);if(ae.version!==te.__version||ce===!0){t.activeTexture(s.TEXTURE0+Z);let ge=pt.getPrimaries(pt.workingColorSpace),fe=S.colorSpace===gn?null:pt.getPrimaries(S.colorSpace),Ee=S.colorSpace===gn||ge===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Le=S.isCompressedTexture||S.image[0].isCompressedTexture,qe=S.image[0]&&S.image[0].isDataTexture,he=[];for(let ye=0;ye<6;ye++)!Le&&!qe?he[ye]=y(S.image[ye],!1,!0,i.maxCubemapSize):he[ye]=qe?S.image[ye].image:S.image[ye],he[ye]=ze(S,he[ye]);let Mt=he[0],ot=m(Mt)||a,Xe=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),Re=M(S.internalFormat,Xe,Be,S.colorSpace),Ke=a&&S.isVideoTexture!==!0,vt=te.__version===void 0||ce===!0,Nt=T(S,Mt,ot);k(s.TEXTURE_CUBE_MAP,S,ot);let it;if(Le){Ke&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,Re,Mt.width,Mt.height);for(let ye=0;ye<6;ye++){it=he[ye].mipmaps;for(let H=0;H<it.length;H++){let ve=it[H];S.format!==mn?Xe!==null?Ke?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,0,0,ve.width,ve.height,Xe,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,Re,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,0,0,ve.width,ve.height,Xe,Be,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H,Re,ve.width,ve.height,0,Xe,Be,ve.data)}}}else{it=S.mipmaps,Ke&&vt&&(it.length>0&&Nt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Nt,Re,he[0].width,he[0].height));for(let ye=0;ye<6;ye++)if(qe){Ke?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,he[ye].width,he[ye].height,Xe,Be,he[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,he[ye].width,he[ye].height,0,Xe,Be,he[ye].data);for(let H=0;H<it.length;H++){let Me=it[H].image[ye].image;Ke?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,0,0,Me.width,Me.height,Xe,Be,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,Re,Me.width,Me.height,0,Xe,Be,Me.data)}}else{Ke?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Xe,Be,he[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Re,Xe,Be,he[ye]);for(let H=0;H<it.length;H++){let ve=it[H];Ke?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,0,0,Xe,Be,ve.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,H+1,Re,Xe,Be,ve.image[ye])}}}x(S,ot)&&_(s.TEXTURE_CUBE_MAP),te.__version=ae.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function me(C,S,Z,ce,ae,te){let ge=r.convert(Z.format,Z.colorSpace),fe=r.convert(Z.type),Ee=M(Z.internalFormat,ge,fe,Z.colorSpace);if(!n.get(S).__hasExternalTextures){let qe=Math.max(1,S.width>>te),he=Math.max(1,S.height>>te);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,te,Ee,qe,he,S.depth,0,ge,fe,null):t.texImage2D(ae,te,Ee,qe,he,0,ge,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Ae(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ce,ae,n.get(Z).__webglTexture,0,ke(S)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ce,ae,n.get(Z).__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(C,S,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let ce=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Z||Ae(S)){let ae=S.depthTexture;ae&&ae.isDepthTexture&&(ae.type===pi?ce=s.DEPTH_COMPONENT32F:ae.type===Ai&&(ce=s.DEPTH_COMPONENT24));let te=ke(S);Ae(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,ce,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,te,ce,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,ce,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let ce=ke(S);Z&&Ae(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,s.DEPTH24_STENCIL8,S.width,S.height):Ae(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{let ce=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ae=0;ae<ce.length;ae++){let te=ce[ae],ge=r.convert(te.format,te.colorSpace),fe=r.convert(te.type),Ee=M(te.internalFormat,ge,fe,te.colorSpace),Le=ke(S);Z&&Ae(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,Ee,S.width,S.height):Ae(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,Ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),P(S.depthTexture,0);let ce=n.get(S.depthTexture).__webglTexture,ae=ke(S);if(S.depthTexture.format===es)Ae(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(S.depthTexture.format===Vs)Ae(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ne(C){let S=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Oe(S.__webglFramebuffer,C)}else if(Z){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]=s.createRenderbuffer(),Pe(S.__webglDepthbuffer[ce],C,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),Pe(S.__webglDepthbuffer,C,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(C,S,Z){let ce=n.get(C);S!==void 0&&me(ce.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Ne(C)}function Y(C){let S=C.texture,Z=n.get(C),ce=n.get(S);C.addEventListener("dispose",I),C.isWebGLMultipleRenderTargets!==!0&&(ce.__webglTexture===void 0&&(ce.__webglTexture=s.createTexture()),ce.__version=S.version,o.memory.textures++);let ae=C.isWebGLCubeRenderTarget===!0,te=C.isWebGLMultipleRenderTargets===!0,ge=m(C)||a;if(ae){Z.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(a&&S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[fe]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)Z.__webglFramebuffer[fe][Ee]=s.createFramebuffer()}else Z.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)Z.__webglFramebuffer[fe]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(te)if(i.drawBuffers){let fe=C.texture;for(let Ee=0,Le=fe.length;Ee<Le;Ee++){let qe=n.get(fe[Ee]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Ae(C)===!1){let fe=te?S:[S];Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ee=0;Ee<fe.length;Ee++){let Le=fe[Ee];Z.__webglColorRenderbuffer[Ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ee]);let qe=r.convert(Le.format,Le.colorSpace),he=r.convert(Le.type),Mt=M(Le.internalFormat,qe,he,Le.colorSpace,C.isXRRenderTarget===!0),ot=ke(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,Mt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,ce.__webglTexture),k(s.TEXTURE_CUBE_MAP,S,ge);for(let fe=0;fe<6;fe++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)me(Z.__webglFramebuffer[fe][Ee],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee);else me(Z.__webglFramebuffer[fe],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);x(S,ge)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){let fe=C.texture;for(let Ee=0,Le=fe.length;Ee<Le;Ee++){let qe=fe[Ee],he=n.get(qe);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),k(s.TEXTURE_2D,qe,ge),me(Z.__webglFramebuffer,C,qe,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,0),x(qe,ge)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?fe=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(fe,ce.__webglTexture),k(fe,S,ge),a&&S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)me(Z.__webglFramebuffer[Ee],C,S,s.COLOR_ATTACHMENT0,fe,Ee);else me(Z.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,fe,0);x(S,ge)&&_(fe),t.unbindTexture()}C.depthBuffer&&Ne(C)}function Ht(C){let S=m(C)||a,Z=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ce=0,ae=Z.length;ce<ae;ce++){let te=Z[ce];if(x(te,S)){let ge=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,fe=n.get(te).__webglTexture;t.bindTexture(ge,fe),_(ge),t.unbindTexture()}}}function De(C){if(a&&C.samples>0&&Ae(C)===!1){let S=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],Z=C.width,ce=C.height,ae=s.COLOR_BUFFER_BIT,te=[],ge=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=n.get(C),Ee=C.isWebGLMultipleRenderTargets===!0;if(Ee)for(let Le=0;Le<S.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Le=0;Le<S.length;Le++){te.push(s.COLOR_ATTACHMENT0+Le),C.depthBuffer&&te.push(ge);let qe=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(qe===!1&&(C.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),Ee&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,fe.__webglColorRenderbuffer[Le]),qe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ge]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ge])),Ee){let he=n.get(S[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,Z,ce,0,0,Z,ce,ae,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ee)for(let Le=0;Le<S.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,fe.__webglColorRenderbuffer[Le]);let qe=n.get(S[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function ke(C){return Math.min(i.maxSamples,C.samples)}function Ae(C){let S=n.get(C);return a&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ze(C,S){let Z=C.colorSpace,ce=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===$l||Z!==Yt&&Z!==gn&&(pt.getTransfer(Z)===Ct?a===!1?e.has("EXT_sRGB")===!0&&ce===mn?(C.format=$l,C.minFilter=Pt,C.generateMipmaps=!1):S=qo.sRGBToLinear(S):(ce!==mn||ae!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}this.allocateTextureUnit=L,this.resetTextureUnits=ee,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=D,this.rebindTextures=Qe,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ae}function x_(s,e,t){let n=t.isWebGL2;function i(r,o=gn){let a,l=pt.getTransfer(o);if(r===Kn)return s.UNSIGNED_BYTE;if(r===Yf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===qf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Jp)return s.BYTE;if(r===Qp)return s.SHORT;if(r===Oc)return s.UNSIGNED_SHORT;if(r===Xf)return s.INT;if(r===Ai)return s.UNSIGNED_INT;if(r===pi)return s.FLOAT;if(r===ns)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===e0)return s.ALPHA;if(r===mn)return s.RGBA;if(r===t0)return s.LUMINANCE;if(r===n0)return s.LUMINANCE_ALPHA;if(r===es)return s.DEPTH_COMPONENT;if(r===Vs)return s.DEPTH_STENCIL;if(r===$l)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===i0)return s.RED;if(r===Zf)return s.RED_INTEGER;if(r===s0)return s.RG;if(r===jf)return s.RG_INTEGER;if(r===$f)return s.RGBA_INTEGER;if(r===cl||r===hl||r===ul||r===fl)if(l===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===fl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ul)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===fl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===iu||r===su||r===ru||r===ou)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===iu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===su)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ru)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ou)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===au||r===lu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===au)return l===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===lu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===cu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu||r===gu||r===yu||r===xu||r===_u||r===vu||r===Mu||r===Eu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===cu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===du)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_u)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Eu)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===dl||r===bu||r===Tu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===dl)return l===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Tu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===r0||r===Su||r===wu||r===Au)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===dl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Su)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Au)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Qi?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var hc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(__)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uc=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,y=t.getContextAttributes(),m=null,d=null,x=[],_=[],M=new pe,T=null,E=new zt;E.layers.enable(1),E.viewport=new gt;let w=new zt;w.layers.enable(2),w.viewport=new gt;let I=[E,w],b=new hc;b.layers.enable(1),b.layers.enable(2);let A=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let q=x[k];return q===void 0&&(q=new Br,x[k]=q),q.getTargetRaySpace()},this.getControllerGrip=function(k){let q=x[k];return q===void 0&&(q=new Br,x[k]=q),q.getGripSpace()},this.getHand=function(k){let q=x[k];return q===void 0&&(q=new Br,x[k]=q),q.getHandSpace()};function X(k){let q=_.indexOf(k.inputSource);if(q===-1)return;let se=x[q];se!==void 0&&(se.update(k.inputSource,k.frame,c||o),se.dispatchEvent({type:k.type,data:k.inputSource}))}function ee(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",L);for(let k=0;k<x.length;k++){let q=_[k];q!==null&&(_[k]=null,x[k].disconnect(q))}A=null,z=null,e.setRenderTarget(m),p=null,f=null,u=null,i=null,d=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(k){if(i=k,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",L),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let q={antialias:i.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new pn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let q=null,se=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=y.stencil?Vs:es,se=y.stencil?Qi:Ai);let me={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(me),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new pn(f.textureWidth,f.textureHeight,{format:mn,type:Kn,depthTexture:new Qo(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let Pe=e.properties.get(d);Pe.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(k){for(let q=0;q<k.removed.length;q++){let se=k.removed[q],_e=_.indexOf(se);_e>=0&&(_[_e]=null,x[_e].disconnect(se))}for(let q=0;q<k.added.length;q++){let se=k.added[q],_e=_.indexOf(se);if(_e===-1){for(let Pe=0;Pe<x.length;Pe++)if(Pe>=_.length){_.push(se),_e=Pe;break}else if(_[Pe]===null){_[Pe]=se,_e=Pe;break}if(_e===-1)break}let me=x[_e];me&&me.connect(se)}}let G=new N,P=new N;function U(k,q,se){G.setFromMatrixPosition(q.matrixWorld),P.setFromMatrixPosition(se.matrixWorld);let _e=G.distanceTo(P),me=q.projectionMatrix.elements,Pe=se.projectionMatrix.elements,Oe=me[14]/(me[10]-1),Ne=me[14]/(me[10]+1),Qe=(me[9]+1)/me[5],Y=(me[9]-1)/me[5],Ht=(me[8]-1)/me[0],De=(Pe[8]+1)/Pe[0],ke=Oe*Ht,Ae=Oe*De,_t=_e/(-Ht+De),ze=_t*-Ht;q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ze),k.translateZ(_t),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let C=Oe+_t,S=Ne+_t,Z=ke-ze,ce=Ae+(_e-ze),ae=Qe*Ne/S*C,te=Y*Ne/S*C;k.projectionMatrix.makePerspective(Z,ce,ae,te,C,S),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function O(k,q){q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(i===null)return;b.near=w.near=E.near=k.near,b.far=w.far=E.far=k.far,(A!==b.near||z!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,z=b.far);let q=k.parent,se=b.cameras;O(b,q);for(let _e=0;_e<se.length;_e++)O(se[_e],q);se.length===2?U(b,E,w):b.projectionMatrix.copy(E.projectionMatrix),D(k,b,q)};function D(k,q,se){se===null?k.matrix.copy(q.matrixWorld):(k.matrix.copy(se.matrixWorld),k.matrix.invert(),k.matrix.multiply(q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Xs*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)};let B=null;function F(k,q){if(h=q.getViewerPose(c||o),g=q,h!==null){let se=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let _e=!1;se.length!==b.cameras.length&&(b.cameras.length=0,_e=!0);for(let me=0;me<se.length;me++){let Pe=se[me],Oe=null;if(p!==null)Oe=p.getViewport(Pe);else{let Qe=u.getViewSubImage(f,Pe);Oe=Qe.viewport,me===0&&(e.setRenderTargetTextures(d,Qe.colorTexture,f.ignoreDepthValues?void 0:Qe.depthStencilTexture),e.setRenderTarget(d))}let Ne=I[me];Ne===void 0&&(Ne=new zt,Ne.layers.enable(me),Ne.viewport=new gt,I[me]=Ne),Ne.matrix.fromArray(Pe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Pe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),me===0&&(b.matrix.copy(Ne.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),_e===!0&&b.cameras.push(Ne)}}for(let se=0;se<x.length;se++){let _e=_[se],me=x[se];_e!==null&&me!==void 0&&me.update(_e,q,c||o)}B&&B(k,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Q=new od;Q.setAnimationLoop(F),this.setAnimationLoop=function(k){B=k},this.dispose=function(){}}};function v_(s,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,rd(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,x,_,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,x,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===ln&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===ln&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=e.get(d).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap){m.lightMap.value=d.lightMap;let _=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=d.lightMapIntensity*_,t(d.lightMap,m.lightMapTransform)}d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),e.get(d).envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&m.clearcoatNormalScale.value.negate())),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let x=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function M_(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,_){let M=_.program;n.uniformBlockBinding(x,M)}function c(x,_){let M=i[x.id];M===void 0&&(g(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(x,T);let E=e.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function h(x){let _=u();x.__bindingPointIndex=_;let M=s.createBuffer(),T=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=i[x.id],M=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,w=M.length;E<w;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,A=I.length;b<A;b++){let z=I[b];if(p(z,E,b,T)===!0){let X=z.__offset,ee=Array.isArray(z.value)?z.value:[z.value],L=0;for(let G=0;G<ee.length;G++){let P=ee[G],U=y(P);typeof P=="number"||typeof P=="boolean"?(z.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,X+L,z.__data)):P.isMatrix3?(z.__data[0]=P.elements[0],z.__data[1]=P.elements[1],z.__data[2]=P.elements[2],z.__data[3]=0,z.__data[4]=P.elements[3],z.__data[5]=P.elements[4],z.__data[6]=P.elements[5],z.__data[7]=0,z.__data[8]=P.elements[6],z.__data[9]=P.elements[7],z.__data[10]=P.elements[8],z.__data[11]=0):(P.toArray(z.__data,L),L+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,_,M,T){let E=x.value,w=_+"_"+M;if(T[w]===void 0)return typeof E=="number"||typeof E=="boolean"?T[w]=E:T[w]=E.clone(),!0;{let I=T[w];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[w]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(x){let _=x.uniforms,M=0,T=16;for(let w=0,I=_.length;w<I;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let A=0,z=b.length;A<z;A++){let X=b[A],ee=Array.isArray(X.value)?X.value:[X.value];for(let L=0,G=ee.length;L<G;L++){let P=ee[L],U=y(P),O=M%T;O!==0&&T-O<U.boundary&&(M+=T-O),X.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=U.storage}}}let E=M%T;return E>0&&(M+=T-E),x.__size=M,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function d(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Wr=class{constructor(e={}){let{canvas:t=L0(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,d=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this._useLegacyLights=!1,this.toneMapping=$n,this.toneMappingExposure=1;let _=this,M=!1,T=0,E=0,w=null,I=-1,b=null,A=new gt,z=new gt,X=null,ee=new Ce(0),L=0,G=t.width,P=t.height,U=1,O=null,D=null,B=new gt(0,0,G,P),F=new gt(0,0,G,P),Q=!1,k=new Vr,q=!1,se=!1,_e=null,me=new We,Pe=new pe,Oe=new N,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Qe(){return w===null?U:1}let Y=n;function Ht(R,W){for(let $=0;$<R.length;$++){let K=R[$],j=t.getContext(K,W);if(j!==null)return j}return null}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nc}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",ve,!1),Y===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),Y=Ht(W,R),Y===null)throw Ht(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Y instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Y.getShaderPrecisionFormat===void 0&&(Y.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let De,ke,Ae,_t,ze,C,S,Z,ce,ae,te,ge,fe,Ee,Le,qe,he,Mt,ot,Xe,Be,Re,Ke,vt;function Nt(){De=new Fy(Y),ke=new Uy(Y,De,e),De.init(ke),Re=new x_(Y,De,ke),Ae=new g_(Y,De,ke),_t=new Vy(Y),ze=new s_,C=new y_(Y,De,Ae,ze,ke,Re,_t),S=new By(_),Z=new Hy(_),ce=new K0(Y,ke),Ke=new Iy(Y,De,ce,ke),ae=new zy(Y,ce,_t,Ke),te=new qy(Y,ae,ce,_t),ot=new Yy(Y,ke,C),qe=new Ny(ze),ge=new i_(_,S,Z,De,ke,Ke,qe),fe=new v_(_,ze),Ee=new o_,Le=new f_(De,ke),Mt=new Ly(_,S,Z,Ae,te,f,l),he=new m_(_,te,ke),vt=new M_(Y,_t,ke,Ae),Xe=new Dy(Y,De,_t,ke),Be=new Gy(Y,De,_t,ke),_t.programs=ge.programs,_.capabilities=ke,_.extensions=De,_.properties=ze,_.renderLists=Ee,_.shadowMap=he,_.state=Ae,_.info=_t}Nt();let it=new uc(_,Y);this.xr=it,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=De.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=De.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(G,P,!1))},this.getSize=function(R){return R.set(G,P)},this.setSize=function(R,W,$=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,P=W,t.width=Math.floor(R*U),t.height=Math.floor(W*U),$===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(G*U,P*U).floor()},this.setDrawingBufferSize=function(R,W,$){G=R,P=W,U=$,t.width=Math.floor(R*$),t.height=Math.floor(W*$),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(B)},this.setViewport=function(R,W,$,K){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,W,$,K),Ae.viewport(A.copy(B).multiplyScalar(U).floor())},this.getScissor=function(R){return R.copy(F)},this.setScissor=function(R,W,$,K){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,W,$,K),Ae.scissor(z.copy(F).multiplyScalar(U).floor())},this.getScissorTest=function(){return Q},this.setScissorTest=function(R){Ae.setScissorTest(Q=R)},this.setOpaqueSort=function(R){O=R},this.setTransparentSort=function(R){D=R},this.getClearColor=function(R){return R.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(R=!0,W=!0,$=!0){let K=0;if(R){let j=!1;if(w!==null){let Se=w.texture.format;j=Se===$f||Se===jf||Se===Zf}if(j){let Se=w.texture.type,Ie=Se===Kn||Se===Ai||Se===Oc||Se===Qi||Se===Yf||Se===qf,Fe=Mt.getClearColor(),Ve=Mt.getClearAlpha(),et=Fe.r,Ye=Fe.g,Ze=Fe.b;Ie?(p[0]=et,p[1]=Ye,p[2]=Ze,p[3]=Ve,Y.clearBufferuiv(Y.COLOR,0,p)):(g[0]=et,g[1]=Ye,g[2]=Ze,g[3]=Ve,Y.clearBufferiv(Y.COLOR,0,g))}else K|=Y.COLOR_BUFFER_BIT}W&&(K|=Y.DEPTH_BUFFER_BIT),$&&(K|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ee.dispose(),Le.dispose(),ze.dispose(),S.dispose(),Z.dispose(),te.dispose(),Ke.dispose(),vt.dispose(),ge.dispose(),it.dispose(),it.removeEventListener("sessionstart",cn),it.removeEventListener("sessionend",wt),_e&&(_e.dispose(),_e=null),hn.stop()};function ye(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=_t.autoReset,W=he.enabled,$=he.autoUpdate,K=he.needsUpdate,j=he.type;Nt(),_t.autoReset=R,he.enabled=W,he.autoUpdate=$,he.needsUpdate=K,he.type=j}function ve(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Me(R){let W=R.target;W.removeEventListener("dispose",Me),Ge(W)}function Ge(R){He(R),ze.remove(R)}function He(R){let W=ze.get(R).programs;W!==void 0&&(W.forEach(function($){ge.releaseProgram($)}),R.isShaderMaterial&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,$,K,j,Se){W===null&&(W=Ne);let Ie=j.isMesh&&j.matrixWorld.determinant()<0,Fe=dp(R,W,$,K,j);Ae.setMaterial(K,Ie);let Ve=$.index,et=1;if(K.wireframe===!0){if(Ve=ae.getWireframeAttribute($),Ve===void 0)return;et=2}let Ye=$.drawRange,Ze=$.attributes.position,Ft=Ye.start*et,Mn=(Ye.start+Ye.count)*et;Se!==null&&(Ft=Math.max(Ft,Se.start*et),Mn=Math.min(Mn,(Se.start+Se.count)*et)),Ve!==null?(Ft=Math.max(Ft,0),Mn=Math.min(Mn,Ve.count)):Ze!=null&&(Ft=Math.max(Ft,0),Mn=Math.min(Mn,Ze.count));let Qt=Mn-Ft;if(Qt<0||Qt===1/0)return;Ke.setup(j,K,Fe,$,Ve);let oi,Ut=Xe;if(Ve!==null&&(oi=ce.get(Ve),Ut=Be,Ut.setIndex(oi)),j.isMesh)K.wireframe===!0?(Ae.setLineWidth(K.wireframeLinewidth*Qe()),Ut.setMode(Y.LINES)):Ut.setMode(Y.TRIANGLES);else if(j.isLine){let st=K.linewidth;st===void 0&&(st=1),Ae.setLineWidth(st*Qe()),j.isLineSegments?Ut.setMode(Y.LINES):j.isLineLoop?Ut.setMode(Y.LINE_LOOP):Ut.setMode(Y.LINE_STRIP)}else j.isPoints?Ut.setMode(Y.POINTS):j.isSprite&&Ut.setMode(Y.TRIANGLES);if(j.isBatchedMesh)Ut.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)Ut.renderInstances(Ft,Qt,j.count);else if($.isInstancedBufferGeometry){let st=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,rl=Math.min($.instanceCount,st);Ut.renderInstances(Ft,Qt,rl)}else Ut.render(Ft,Qt)};function Tt(R,W,$){R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,oo(R,W,$),R.side=Tn,R.needsUpdate=!0,oo(R,W,$),R.side=Ot):oo(R,W,$)}this.compile=function(R,W,$=null){$===null&&($=R),m=Le.get($),m.init(),x.push(m),$.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),R!==$&&R.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights(_._useLegacyLights);let K=new Set;return R.traverse(function(j){let Se=j.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){let Fe=Se[Ie];Tt(Fe,$,j),K.add(Fe)}else Tt(Se,$,j),K.add(Se)}),x.pop(),m=null,K},this.compileAsync=function(R,W,$=null){let K=this.compile(R,W,$);return new Promise(j=>{function Se(){if(K.forEach(function(Ie){ze.get(Ie).currentProgram.isReady()&&K.delete(Ie)}),K.size===0){j(R);return}setTimeout(Se,10)}De.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let St=null;function Jt(R){St&&St(R)}function cn(){hn.stop()}function wt(){hn.start()}let hn=new od;hn.setAnimationLoop(Jt),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(R){St=R,it.setAnimationLoop(R),R===null?hn.stop():hn.start()},it.addEventListener("sessionstart",cn),it.addEventListener("sessionend",wt),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,w),m=Le.get(R,x.length),m.init(),x.push(m),me.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k.setFromProjectionMatrix(me),se=this.localClippingEnabled,q=qe.init(this.clippingPlanes,se),y=Ee.get(R,d.length),y.init(),d.push(y),qn(R,W,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(O,D),this.info.render.frame++,q===!0&&qe.beginShadows();let $=m.state.shadowsArray;if(he.render($,R,W),q===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Mt.render(y,R),m.setupLights(_._useLegacyLights),W.isArrayCamera){let K=W.cameras;for(let j=0,Se=K.length;j<Se;j++){let Ie=K[j];Xh(y,R,Ie,Ie.viewport)}}else Xh(y,R,W);w!==null&&(C.updateMultisampleRenderTarget(w),C.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(_,R,W),Ke.resetDefaultState(),I=-1,b=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,d.pop(),d.length>0?y=d[d.length-1]:y=null};function qn(R,W,$,K){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){K&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(me);let Ie=te.update(R),Fe=R.material;Fe.visible&&y.push(R,Ie,Fe,$,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){let Ie=te.update(R),Fe=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Oe.copy(Ie.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(me)),Array.isArray(Fe)){let Ve=Ie.groups;for(let et=0,Ye=Ve.length;et<Ye;et++){let Ze=Ve[et],Ft=Fe[Ze.materialIndex];Ft&&Ft.visible&&y.push(R,Ie,Ft,$,Oe.z,Ze)}}else Fe.visible&&y.push(R,Ie,Fe,$,Oe.z,null)}}let Se=R.children;for(let Ie=0,Fe=Se.length;Ie<Fe;Ie++)qn(Se[Ie],W,$,K)}function Xh(R,W,$,K){let j=R.opaque,Se=R.transmissive,Ie=R.transparent;m.setupLightsView($),q===!0&&qe.setGlobalState(_.clippingPlanes,$),Se.length>0&&fp(j,Se,W,$),K&&Ae.viewport(A.copy(K)),j.length>0&&ro(j,W,$),Se.length>0&&ro(Se,W,$),Ie.length>0&&ro(Ie,W,$),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function fp(R,W,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Se=ke.isWebGL2;_e===null&&(_e=new pn(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")?ns:Kn,minFilter:Pi,samples:Se?4:0})),_.getDrawingBufferSize(Pe),Se?_e.setSize(Pe.x,Pe.y):_e.setSize(Yo(Pe.x),Yo(Pe.y));let Ie=_.getRenderTarget();_.setRenderTarget(_e),_.getClearColor(ee),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear();let Fe=_.toneMapping;_.toneMapping=$n,ro(R,$,K),C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e);let Ve=!1;for(let et=0,Ye=W.length;et<Ye;et++){let Ze=W[et],Ft=Ze.object,Mn=Ze.geometry,Qt=Ze.material,oi=Ze.group;if(Qt.side===Ot&&Ft.layers.test(K.layers)){let Ut=Qt.side;Qt.side=ln,Qt.needsUpdate=!0,Yh(Ft,$,K,Mn,Qt,oi),Qt.side=Ut,Qt.needsUpdate=!0,Ve=!0}}Ve===!0&&(C.updateMultisampleRenderTarget(_e),C.updateRenderTargetMipmap(_e)),_.setRenderTarget(Ie),_.setClearColor(ee,L),_.toneMapping=Fe}function ro(R,W,$){let K=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Se=R.length;j<Se;j++){let Ie=R[j],Fe=Ie.object,Ve=Ie.geometry,et=K===null?Ie.material:K,Ye=Ie.group;Fe.layers.test($.layers)&&Yh(Fe,W,$,Ve,et,Ye)}}function Yh(R,W,$,K,j,Se){R.onBeforeRender(_,W,$,K,j,Se),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(_,W,$,K,R,Se),j.transparent===!0&&j.side===Ot&&j.forceSinglePass===!1?(j.side=ln,j.needsUpdate=!0,_.renderBufferDirect($,W,K,j,R,Se),j.side=Tn,j.needsUpdate=!0,_.renderBufferDirect($,W,K,j,R,Se),j.side=Ot):_.renderBufferDirect($,W,K,j,R,Se),R.onAfterRender(_,W,$,K,j,Se)}function oo(R,W,$){W.isScene!==!0&&(W=Ne);let K=ze.get(R),j=m.state.lights,Se=m.state.shadowsArray,Ie=j.state.version,Fe=ge.getParameters(R,j.state,Se,W,$),Ve=ge.getProgramCacheKey(Fe),et=K.programs;K.environment=R.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(R.isMeshStandardMaterial?Z:S).get(R.envMap||K.environment),et===void 0&&(R.addEventListener("dispose",Me),et=new Map,K.programs=et);let Ye=et.get(Ve);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Ie)return Zh(R,Fe),Ye}else Fe.uniforms=ge.getUniforms(R),R.onBuild($,Fe,_),R.onBeforeCompile(Fe,_),Ye=ge.acquireProgram(Fe,Ve),et.set(Ve,Ye),K.uniforms=Fe.uniforms;let Ze=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=qe.uniform),Zh(R,Fe),K.needsLights=mp(R),K.lightsStateVersion=Ie,K.needsLights&&(Ze.ambientLightColor.value=j.state.ambient,Ze.lightProbe.value=j.state.probe,Ze.directionalLights.value=j.state.directional,Ze.directionalLightShadows.value=j.state.directionalShadow,Ze.spotLights.value=j.state.spot,Ze.spotLightShadows.value=j.state.spotShadow,Ze.rectAreaLights.value=j.state.rectArea,Ze.ltc_1.value=j.state.rectAreaLTC1,Ze.ltc_2.value=j.state.rectAreaLTC2,Ze.pointLights.value=j.state.point,Ze.pointLightShadows.value=j.state.pointShadow,Ze.hemisphereLights.value=j.state.hemi,Ze.directionalShadowMap.value=j.state.directionalShadowMap,Ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ze.spotShadowMap.value=j.state.spotShadowMap,Ze.spotLightMatrix.value=j.state.spotLightMatrix,Ze.spotLightMap.value=j.state.spotLightMap,Ze.pointShadowMap.value=j.state.pointShadowMap,Ze.pointShadowMatrix.value=j.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function qh(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Fs.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Zh(R,W){let $=ze.get(R);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function dp(R,W,$,K,j){W.isScene!==!0&&(W=Ne),C.resetTextureUnits();let Se=W.fog,Ie=K.isMeshStandardMaterial?W.environment:null,Fe=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Yt,Ve=(K.isMeshStandardMaterial?Z:S).get(K.envMap||Ie),et=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ze=!!$.morphAttributes.position,Ft=!!$.morphAttributes.normal,Mn=!!$.morphAttributes.color,Qt=$n;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Qt=_.toneMapping);let oi=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ut=oi!==void 0?oi.length:0,st=ze.get(K),rl=m.state.lights;if(q===!0&&(se===!0||R!==b)){let Rn=R===b&&K.id===I;qe.setState(K,R,Rn)}let Bt=!1;K.version===st.__version?(st.needsLights&&st.lightsStateVersion!==rl.state.version||st.outputColorSpace!==Fe||j.isBatchedMesh&&st.batching===!1||!j.isBatchedMesh&&st.batching===!0||j.isInstancedMesh&&st.instancing===!1||!j.isInstancedMesh&&st.instancing===!0||j.isSkinnedMesh&&st.skinning===!1||!j.isSkinnedMesh&&st.skinning===!0||j.isInstancedMesh&&st.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&st.instancingColor===!1&&j.instanceColor!==null||st.envMap!==Ve||K.fog===!0&&st.fog!==Se||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==qe.numPlanes||st.numIntersection!==qe.numIntersection)||st.vertexAlphas!==et||st.vertexTangents!==Ye||st.morphTargets!==Ze||st.morphNormals!==Ft||st.morphColors!==Mn||st.toneMapping!==Qt||ke.isWebGL2===!0&&st.morphTargetsCount!==Ut)&&(Bt=!0):(Bt=!0,st.__version=K.version);let Vi=st.currentProgram;Bt===!0&&(Vi=oo(K,W,j));let jh=!1,Mr=!1,ol=!1,rn=Vi.getUniforms(),Wi=st.uniforms;if(Ae.useProgram(Vi.program)&&(jh=!0,Mr=!0,ol=!0),K.id!==I&&(I=K.id,Mr=!0),jh||b!==R){rn.setValue(Y,"projectionMatrix",R.projectionMatrix),rn.setValue(Y,"viewMatrix",R.matrixWorldInverse);let Rn=rn.map.cameraPosition;Rn!==void 0&&Rn.setValue(Y,Oe.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&rn.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&rn.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Mr=!0,ol=!0)}if(j.isSkinnedMesh){rn.setOptional(Y,j,"bindMatrix"),rn.setOptional(Y,j,"bindMatrixInverse");let Rn=j.skeleton;Rn&&(ke.floatVertexTextures?(Rn.boneTexture===null&&Rn.computeBoneTexture(),rn.setValue(Y,"boneTexture",Rn.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(rn.setOptional(Y,j,"batchingTexture"),rn.setValue(Y,"batchingTexture",j._matricesTexture,C));let al=$.morphAttributes;if((al.position!==void 0||al.normal!==void 0||al.color!==void 0&&ke.isWebGL2===!0)&&ot.update(j,$,Vi),(Mr||st.receiveShadow!==j.receiveShadow)&&(st.receiveShadow=j.receiveShadow,rn.setValue(Y,"receiveShadow",j.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Wi.envMap.value=Ve,Wi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Mr&&(rn.setValue(Y,"toneMappingExposure",_.toneMappingExposure),st.needsLights&&pp(Wi,ol),Se&&K.fog===!0&&fe.refreshFogUniforms(Wi,Se),fe.refreshMaterialUniforms(Wi,K,U,P,_e),Fs.upload(Y,qh(st),Wi,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Fs.upload(Y,qh(st),Wi,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&rn.setValue(Y,"center",j.center),rn.setValue(Y,"modelViewMatrix",j.modelViewMatrix),rn.setValue(Y,"normalMatrix",j.normalMatrix),rn.setValue(Y,"modelMatrix",j.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Rn=K.uniformsGroups;for(let ll=0,gp=Rn.length;ll<gp;ll++)if(ke.isWebGL2){let $h=Rn[ll];vt.update($h,Vi),vt.bind($h,Vi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Vi}function pp(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function mp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,W,$){ze.get(R.texture).__webglTexture=W,ze.get(R.depthTexture).__webglTexture=$;let K=ze.get(R);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||De.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,W){let $=ze.get(R);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,$=0){w=R,T=W,E=$;let K=!0,j=null,Se=!1,Ie=!1;if(R){let Ve=ze.get(R);Ve.__useDefaultFramebuffer!==void 0?(Ae.bindFramebuffer(Y.FRAMEBUFFER,null),K=!1):Ve.__webglFramebuffer===void 0?C.setupRenderTarget(R):Ve.__hasExternalTextures&&C.rebindTextures(R,ze.get(R.texture).__webglTexture,ze.get(R.depthTexture).__webglTexture);let et=R.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);let Ye=ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?j=Ye[W][$]:j=Ye[W],Se=!0):ke.isWebGL2&&R.samples>0&&C.useMultisampledRTT(R)===!1?j=ze.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?j=Ye[$]:j=Ye,A.copy(R.viewport),z.copy(R.scissor),X=R.scissorTest}else A.copy(B).multiplyScalar(U).floor(),z.copy(F).multiplyScalar(U).floor(),X=Q;if(Ae.bindFramebuffer(Y.FRAMEBUFFER,j)&&ke.drawBuffers&&K&&Ae.drawBuffers(R,j),Ae.viewport(A),Ae.scissor(z),Ae.setScissorTest(X),Se){let Ve=ze.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ve.__webglTexture,$)}else if(Ie){let Ve=ze.get(R.texture),et=W||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ve.__webglTexture,$||0,et)}I=-1},this.readRenderTargetPixels=function(R,W,$,K,j,Se,Ie){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){Ae.bindFramebuffer(Y.FRAMEBUFFER,Fe);try{let Ve=R.texture,et=Ve.format,Ye=Ve.type;if(et!==mn&&Re.convert(et)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ze=Ye===ns&&(De.has("EXT_color_buffer_half_float")||ke.isWebGL2&&De.has("EXT_color_buffer_float"));if(Ye!==Kn&&Re.convert(Ye)!==Y.getParameter(Y.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===pi&&(ke.isWebGL2||De.has("OES_texture_float")||De.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-K&&$>=0&&$<=R.height-j&&Y.readPixels(W,$,K,j,Re.convert(et),Re.convert(Ye),Se)}finally{let Ve=w!==null?ze.get(w).__webglFramebuffer:null;Ae.bindFramebuffer(Y.FRAMEBUFFER,Ve)}}},this.copyFramebufferToTexture=function(R,W,$=0){let K=Math.pow(2,-$),j=Math.floor(W.image.width*K),Se=Math.floor(W.image.height*K);C.setTexture2D(W,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,$,0,0,R.x,R.y,j,Se),Ae.unbindTexture()},this.copyTextureToTexture=function(R,W,$,K=0){let j=W.image.width,Se=W.image.height,Ie=Re.convert($.format),Fe=Re.convert($.type);C.setTexture2D($,0),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment),W.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,K,R.x,R.y,j,Se,Ie,Fe,W.image.data):W.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,K,R.x,R.y,W.mipmaps[0].width,W.mipmaps[0].height,Ie,W.mipmaps[0].data):Y.texSubImage2D(Y.TEXTURE_2D,K,R.x,R.y,Ie,Fe,W.image),K===0&&$.generateMipmaps&&Y.generateMipmap(Y.TEXTURE_2D),Ae.unbindTexture()},this.copyTextureToTexture3D=function(R,W,$,K,j=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Se=R.max.x-R.min.x+1,Ie=R.max.y-R.min.y+1,Fe=R.max.z-R.min.z+1,Ve=Re.convert(K.format),et=Re.convert(K.type),Ye;if(K.isData3DTexture)C.setTexture3D(K,0),Ye=Y.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)C.setTexture2DArray(K,0),Ye=Y.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,K.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,K.unpackAlignment);let Ze=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ft=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Mn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Qt=Y.getParameter(Y.UNPACK_SKIP_ROWS),oi=Y.getParameter(Y.UNPACK_SKIP_IMAGES),Ut=$.isCompressedTexture?$.mipmaps[j]:$.image;Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ut.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ut.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,R.min.x),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,R.min.y),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,R.min.z),$.isDataTexture||$.isData3DTexture?Y.texSubImage3D(Ye,j,W.x,W.y,W.z,Se,Ie,Fe,Ve,et,Ut.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Y.compressedTexSubImage3D(Ye,j,W.x,W.y,W.z,Se,Ie,Fe,Ve,Ut.data)):Y.texSubImage3D(Ye,j,W.x,W.y,W.z,Se,Ie,Fe,Ve,et,Ut),Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ze),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ft),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Mn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Qt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,oi),j===0&&K.generateMipmaps&&Y.generateMipmap(Ye),Ae.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?C.setTextureCube(R,0):R.isData3DTexture?C.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?C.setTexture2DArray(R,0):C.setTexture2D(R,0),Ae.unbindTexture()},this.resetState=function(){T=0,E=0,w=null,Ae.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===kc?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===va?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ft?ts:Qf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ts?ft:Yt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},fc=class extends Wr{};fc.prototype.isWebGL1Renderer=!0;var ea=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new N,rs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),i=Et(i,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qn=class extends yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ls,wr=new N,Is=new N,Ds=new N,Us=new pe,Ar=new pe,fd=new We,Po=new N,Rr=new N,Lo=new N,xf=new pe,Ol=new pe,_f=new pe,gi=class extends Rt{constructor(e=new Qn){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Js(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new rs(n,3,0,!1)),Ls.setAttribute("uv",new rs(n,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),fd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ds.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Io(Po.set(-.5,-.5,0),Ds,o,Is,i,r),Io(Rr.set(.5,-.5,0),Ds,o,Is,i,r),Io(Lo.set(.5,.5,0),Ds,o,Is,i,r),xf.set(0,0),Ol.set(1,0),_f.set(1,1);let a=e.ray.intersectTriangle(Po,Rr,Lo,!1,wr);if(a===null&&(Io(Rr.set(-.5,.5,0),Ds,o,Is,i,r),Ol.set(0,1),a=e.ray.intersectTriangle(Po,Lo,Rr,!1,wr),a===null))return;let l=e.ray.origin.distanceTo(wr);l<e.near||l>e.far||t.push({distance:l,point:wr.clone(),uv:Ji.getInterpolation(wr,Po,Rr,Lo,xf,Ol,_f,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Io(s,e,t,n,i,r){Us.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ar.x=r*Us.x-i*Us.y,Ar.y=i*Us.x+r*Us.y):Ar.copy(Us),s.copy(e),s.x+=Ar.x,s.y+=Ar.y,s.applyMatrix4(fd)}var vf=new N,Mf=new gt,Ef=new gt,E_=new N,bf=new We,Do=new N,kl=new wn,Tf=new We,Hl=new ss,ta=class extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nu,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Do),this.boundingSphere.expandByPoint(Do)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1&&(Tf.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Mf.fromBufferAttribute(i.attributes.skinIndex,e),Ef.fromBufferAttribute(i.attributes.skinWeight,e),vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ef.getComponent(r);if(o!==0){let a=Mf.getComponent(r);bf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(E_.copy(vf).applyMatrix4(bf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Xr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},dc=class extends sn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Wt,h=Wt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sf=new We,b_=new We,na=class s{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:b_;Sf.multiplyMatrices(a,t[r]),Sf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dc(t,e,e,mn,pi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Xr),this.bones.push(o),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},os=class extends Vt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new We,wf=new We,Uo=[],Af=new Ln,T_=new We,Cr=new J,Pr=new wn,ia=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,T_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Af.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Pr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ns),wf.multiplyMatrices(n,Ns),Cr.matrixWorld=wf,Cr.raycast(e,Uo);for(let o=0,a=Uo.length;o<a;o++){let l=Uo[o];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Yr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rf=new N,Cf=new N,Pf=new We,Fl=new ss,No=new wn,Qs=class extends Rt{constructor(e=new qt,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rf.fromBufferAttribute(t,i-1),Cf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rf.distanceTo(Cf);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(i),No.radius+=r,e.ray.intersectsSphere(No)===!1)return;Pf.copy(i).invert(),Fl.copy(e.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new N,h=new N,u=new N,f=new N,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let d=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let _=d,M=x-1;_<M;_+=p){let T=g.getX(_),E=g.getX(_+1);if(c.fromBufferAttribute(m,T),h.fromBufferAttribute(m,E),Fl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let I=e.ray.origin.distanceTo(f);I<e.near||I>e.far||t.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let d=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let _=d,M=x-1;_<M;_+=p){if(c.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),Fl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(f);E<e.near||E>e.far||t.push({distance:E,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Lf=new N,If=new N,sa=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Lf.fromBufferAttribute(t,i),If.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Lf.distanceTo(If);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ra=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new We,pc=new ss,Bo=new wn,Oo=new N,oa=class extends Rt{constructor(e=new qt,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(i),Bo.radius+=r,e.ray.intersectsSphere(Bo)===!1)return;Df.copy(i).invert(),pc.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){let m=c.getX(g);Oo.fromBufferAttribute(u,m),Uf(Oo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,y=p;g<y;g++)Oo.fromBufferAttribute(u,g),Uf(Oo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(s,e,t,n,i,r,o){let a=pc.distanceSqToPoint(s);if(a<t){let l=new N;pc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var In=class extends sn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(o-h)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new pe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,i=[],r=[],o=[],a=new N,l=new We;for(let p=0;p<=e;p++){let g=p/e;i[p]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Xt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends Dn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new pe,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mc=class extends Zr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ko=new N,zl=new zc,Gl=new zc,Vl=new zc,gc=class extends Dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ko.subVectors(i[0],i[1]).add(i[0]),c=ko);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ko.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),zl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),Gl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),Vl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Vl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(zl.calc(l),Gl.calc(l),Vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function S_(s,e){let t=1-s;return t*t*e}function w_(s,e){return 2*(1-s)*s*e}function A_(s,e){return s*s*e}function Or(s,e,t,n){return S_(s,e)+w_(s,t)+A_(s,n)}function R_(s,e){let t=1-s;return t*t*t*e}function C_(s,e){let t=1-s;return 3*t*t*s*e}function P_(s,e){return 3*(1-s)*s*s*e}function L_(s,e){return s*s*s*e}function kr(s,e,t,n,i){return R_(s,e)+C_(s,t)+P_(s,n)+L_(s,i)}var aa=class extends Dn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,i.x,r.x,o.x,a.x),kr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends Dn{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(e,i.x,r.x,o.x,a.x),kr(e,i.y,r.y,o.y,a.y),kr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Dn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Dn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Dn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,i.x,r.x,o.x),Or(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Dn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,i.x,r.x,o.x),Or(e,i.y,r.y,o.y),Or(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Nf(a,l.x,c.x,h.x,u.x),Nf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:gc,CubicBezierCurve:aa,CubicBezierCurve3:yc,EllipseCurve:Zr,LineCurve:la,LineCurve3:xc,QuadraticBezierCurve:ca,QuadraticBezierCurve3:_c,SplineCurve:ha}),vc=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Bf[i.type]().fromJSON(i))}return this}},Mc=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ca(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new aa(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Zr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ec=class s extends qt{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,f=new pe,p=new N,g=new N,y=new N,m=0,d=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let x=0;x<=t;x++){let _=n+x*h*i,M=Math.sin(_),T=Math.cos(_);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*M,u.y=e[E].y,u.z=e[E].x*T,o.push(u.x,u.y,u.z),f.x=x/t,f.y=E/(e.length-1),a.push(f.x,f.y);let w=l[3*E+0]*M,I=l[3*E+1],b=l[3*E+0]*T;c.push(w,I,b)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let M=_+x*e.length,T=M,E=M+e.length,w=M+e.length+1,I=M+1;r.push(T,E,I),r.push(w,I,E)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Wn=class s extends Ec{constructor(e=1,t=1,n=4,i=8){let r=new Mc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},yi=class s extends qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ue=class s extends qt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,y=[],m=n/2,d=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(p,2));function x(){let M=new N,T=new N,E=0,w=(t-e)/n;for(let I=0;I<=r;I++){let b=[],A=I/r,z=A*(t-e)+e;for(let X=0;X<=i;X++){let ee=X/i,L=ee*l+a,G=Math.sin(L),P=Math.cos(L);T.x=z*G,T.y=-A*n+m,T.z=z*P,u.push(T.x,T.y,T.z),M.set(G,w,P).normalize(),f.push(M.x,M.y,M.z),p.push(ee,1-A),b.push(g++)}y.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){let A=y[b][I],z=y[b+1][I],X=y[b+1][I+1],ee=y[b][I+1];h.push(A,z,ee),h.push(z,X,ee),E+=6}c.addGroup(d,E,0),d+=E}function _(M){let T=g,E=new pe,w=new N,I=0,b=M===!0?e:t,A=M===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,m*A,0),f.push(0,A,0),p.push(.5,.5),g++;let z=g;for(let X=0;X<=i;X++){let L=X/i*l+a,G=Math.cos(L),P=Math.sin(L);w.x=b*P,w.y=m*A,w.z=b*G,u.push(w.x,w.y,w.z),f.push(0,A,0),E.x=G*.5+.5,E.y=P*.5*A+.5,p.push(E.x,E.y),g++}for(let X=0;X<i;X++){let ee=T+X,L=z+X;M===!0?h.push(L,L+1,ee):h.push(L+1,L,ee),I+=3}c.addGroup(d,I,M===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class s extends qt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let x=[],_=d/n,M=0;d===0&&o===0?M=.5/t:d===n&&l===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(E+M,1-_),x.push(c++)}h.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let _=h[d][x+1],M=h[d][x],T=h[d+1][x],E=h[d+1][x+1];(d!==0||o>0)&&p.push(_,M,E),(d!==n-1||l<Math.PI)&&p.push(M,T,E)}this.setIndex(p),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class s extends qt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let y=g/i*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let y=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,d=(i+1)*(p-1)+g,x=(i+1)*p+g;o.push(y,m,x),o.push(m,d,x)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var de=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ed,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends de{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ho(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function I_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function D_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Of(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function dd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ii=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Pu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,l=2*n-t;break;case Pu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,d=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,M=p*m-p*y;for(let T=0;T!==a;++T)r[T]=d*o[h+T]+x*o[c+T]+_*o[l+T]+M*o[u+T];return r}},Tc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Sc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ho(t,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ho(e.times,Array),values:Ho(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&I_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=is;var Di=class extends Nn{};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ws;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Nn{};ua.prototype.ValueTypeName="color";var xi=class extends Nn{};xi.prototype.ValueTypeName="number";var wc=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ei=class extends Nn{InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};ei.prototype.ValueTypeName="quaternion";ei.prototype.DefaultInterpolation=is;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Nn{};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ws;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Nn{};_i.prototype.ValueTypeName="vector";var fa=class{constructor(e,t=-1,n,i=o0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(N_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=D_(l);l=Of(l,1,h),c=Of(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new xi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,y){if(p.length!==0){let m=[],d=[];dd(p,m,d,g),m.length!==0&&y.push(new u(f,m,d))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)p[f[g].morphTargets[y]]=-1;for(let y in p){let m=[],d=[];for(let x=0;x!==f[g].morphTargets.length;++x){let _=f[g];m.push(_.time),d.push(_.morphTarget===y?1:0)}i.push(new xi(".morphTargetInfluence["+y+"]",m,d))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(_i,p+".position",f,"pos",i),n(ei,p+".quaternion",f,"rot",i),n(_i,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function U_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return ua;case"quaternion":return ei;case"bool":case"boolean":return Di;case"string":return Ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function N_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=U_(s.type);if(s.times===void 0){let t=[],n=[];dd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ri={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ac=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},B_=new Ac,vi=class{constructor(e){this.manager=e!==void 0?e:B_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},Rc=class extends Error{constructor(e,t){super(e),this.response=t}},$r=class extends vi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ri.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:i});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fi[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=f?parseInt(f):0,g=p!==0,y=0,m=new ReadableStream({start(d){x();function x(){u.read().then(({done:_,value:M})=>{if(_)d.close();else{y+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:p});for(let E=0,w=h.length;E<w;E++){let I=h[E];I.onProgress&&I.onProgress(T)}d.enqueue(M),x()}})}}});return new Response(m)}else throw new Rc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ri.add(e,c);let h=fi[e];delete fi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Cc=class extends vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=zr("img");function l(){h(),Ri.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var er=class extends vi{constructor(e){super(e)}load(e,t,n,i){let r=new sn,o=new Cc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},as=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},da=class extends as{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wl=new We,kf=new N,Hf=new N,Kr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pc=class extends Kr{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},tr=class extends as{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Pc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ff=new We,Lr=new N,Xl=new N,Lc=class extends Kr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Xl.copy(n.position),Xl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xl),n.updateMatrixWorld(),i.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff)}},ti=class extends as{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ic=class extends Kr{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends as{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Ic}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ma=class extends as{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ni=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ga=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ri.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ri.add(e,l),r.manager.itemStart(e)}};var Gc="\\[\\]\\.:\\/",O_=new RegExp("["+Gc+"]","g"),Vc="[^"+Gc+"]",k_="[^"+Gc.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",Vc),F_=/(WCOD+)?/.source.replace("WCOD",k_),z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),V_=new RegExp("^"+H_+F_+z_+G_+"$"),W_=["material","materials","bones","map"],Dc=class{constructor(e,t,n){let i=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O_,"")}static parseTrackName(e){let t=V_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);W_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Dc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var ya=class{constructor(e,t,n=0,i=1/0){this.ray=new ss(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Uc(e,this,n,t),n.sort(zf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Uc(e[i],this,n,t);return n.sort(zf),n}};function zf(s,e){return s.distance-e.distance}function Uc(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Uc(i[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);function Wc(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new qt,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let g=pd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function pd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<s.length;++c)o.set(s[c].array,a),a+=s[c].array.length;let l=new Vt(o,t,n);return i!==void 0&&(l.gpuType=i),l}function Xc(s,e){if(e===Jf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Jr||e===_a){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Jr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ea=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jc(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new rh(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ni.extractUrlBase(e);o=Ni.resolveURL(c,this.path)}else o=Ni.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $r(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_d){try{o[at.KHR_BINARY_GLTF]=new fh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[at.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _h(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case at.KHR_MATERIALS_UNLIT:o[u]=new $c;break;case at.KHR_DRACO_MESH_COMPRESSION:o[u]=new dh(r,this.dracoLoader);break;case at.KHR_TEXTURE_TRANSFORM:o[u]=new ph;break;case at.KHR_MESH_QUANTIZATION:o[u]=new mh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function X_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var at={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},jc=class{constructor(e){this.parser=e,this.name=at.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ti(h),c.distance=u;break;case"spot":c=new tr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},$c=class{constructor(){this.name=at.KHR_MATERIALS_UNLIT}getMaterialType(){return je}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(i)}},Kc=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Jc=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},Qc=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Yt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],Yt),Promise.all(r)}},ih=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],Yt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ft)),Promise.all(r)}},rh=class{constructor(e){this.parser=e,this.name=at.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},oh=class{constructor(e){this.parser=e,this.name=at.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ah=class{constructor(e){this.parser=e,this.name=at.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},lh=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ch=class{constructor(e){this.parser=e,this.name=at.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hh=class{constructor(e){this.name=at.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}},uh=class{constructor(e){this.name=at.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Bn.TRIANGLES&&c.mode!==Bn.TRIANGLE_STRIP&&c.mode!==Bn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let y=new We,m=new N,d=new Sn,x=new N(1,1,1),_=new ia(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,y.compose(m,d,x));for(let M in l)if(M==="_COLOR_0"){let T=l[M];_.instanceColor=new os(T.array,T.itemSize,T.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);Rt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},_d="glTF",eo=12,md={JSON:1313821514,BIN:5130562},fh=class{constructor(e){this.name=at.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,eo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-eo,r=new DataView(e,eo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===md.JSON){let c=new Uint8Array(e,eo+o,a);this.content=n.decode(c)}else if(l===md.BIN){let c=eo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=at.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=yh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=yh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=sr[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let y=p.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(p)},a,c,Yt,f)})})}},ph=class{constructor(){this.name=at.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mh=class{constructor(){this.name=at.KHR_MESH_QUANTIZATION}},ba=class extends Ii{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,y=g-c,m=-2*p+3*f,d=p-f,x=1-m,_=d-f+u;for(let M=0;M!==a;M++){let T=o[y+M+a],E=o[y+M+l]*h,w=o[g+M+a],I=o[g+M]*h;r[M]=x*T+_*E+m*w+d*I}return r}},Y_=new Sn,gh=class extends ba{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Y_.fromArray(r).normalize().toArray(r),r}},Bn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gd={9728:Wt,9729:Pt,9984:zo,9985:Bc,9986:Ir,9987:Pi},yd={33071:dn,33648:Fr,10497:Pn},Yc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},q_={CUBICSPLINE:void 0,LINEAR:is,STEP:Ws},qc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new de({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Tn})),s.DefaultMaterial}function ls(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function j_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function $_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function K_(s){let e,t=s.extensions&&s.extensions[at.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zc(t.attributes):e=s.indices+":"+Zc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Zc(s.targets[n]);return e}function Zc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function xh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function J_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Q_=new We,_h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new X_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new er(this.options.manager):this.textureLoader=new ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $r(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ls(r,a,i),Oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[at.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ni.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Yc[i.type],a=sr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Vt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Yc[i.type],c=sr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(p&&p!==u){let d=Math.floor(f/p),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+d+":"+i.count,_=t.cache.get(x);_||(y=new c(a,d*p,i.count*p/h),_=new Js(y,p/h),t.cache.add(x,_)),m=new rs(_,l,f%p/h,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),m=new Vt(y,l,g);if(i.sparse!==void 0){let d=Yc.SCALAR,x=sr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,T=new x(o[1],_,i.sparse.count*d),E=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new Vt(m.array.slice(),m.itemSize,m.normalized));for(let w=0,I=T.length;w<I;w++){let b=T[w];if(m.setX(b,E[w*l]),l>=2&&m.setY(b,E[w*l+1]),l>=3&&m.setZ(b,E[w*l+2]),l>=4&&m.setW(b,E[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=gd[f.magFilter]||Pt,h.minFilter=gd[f.minFilter]||Pi,h.wrapS=yd[f.wrapS]||Pn,h.wrapT=yd[f.wrapT]||Pn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new sn(y);m.needsUpdate=!0,f(m)}),t.load(Ni.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||J_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[at.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[at.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[at.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new qr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Yr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return de}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[at.KHR_MATERIALS_UNLIT]){let u=i[at.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Yt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);let h=r.alphaMode||qc.OPAQUE;if(h===qc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==je&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==je&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==je){let u=r.emissiveFactor;a.emissive=new Ce().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&o!==je&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ft)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ls(i,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[at.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=K_(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[at.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=xd(new qt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Z_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let y=h[p],m=o[p],d,x=c[p];if(m.mode===Bn.TRIANGLES||m.mode===Bn.TRIANGLE_STRIP||m.mode===Bn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new ta(y,x):new J(y,x),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Bn.TRIANGLE_STRIP?d.geometry=Xc(d.geometry,_a):m.mode===Bn.TRIANGLE_FAN&&(d.geometry=Xc(d.geometry,Jr));else if(m.mode===Bn.LINES)d=new sa(y,x);else if(m.mode===Bn.LINE_STRIP)d=new Qs(y,x);else if(m.mode===Bn.LINE_LOOP)d=new ra(y,x);else if(m.mode===Bn.POINTS)d=new oa(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&$_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Oi(d,r),m.extensions&&ls(i,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ls(i,u[0],r),u[0];let f=new tt;r.extensions&&ls(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(nd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new js(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new We;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new na(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let p=i.channels[u],g=i.samplers[p.sampler],y=p.target,m=y.node,d=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],y=u[3],m=u[4],d=[];for(let x=0,_=f.length;x<_;x++){let M=f[x],T=p[x],E=g[x],w=y[x],I=m[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let b=n._createAnimationTracks(M,T,E,w,I);if(b)for(let A=0;A<b.length;A++)d.push(b[A])}return new fa(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Q_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Xr:c.length>1?h=new tt:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Oi(h,r),r.extensions&&ls(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new tt;n.name&&(r.name=i.createUniqueName(n.name)),Oi(r,n),n.extensions&&ls(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of i.associations)(f instanceof yn||f instanceof sn)&&u.set(f,p);return h.traverse(f=>{let p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Bi[r.path]===Bi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Bi[r.path]){case Bi.weights:c=xi;break;case Bi.rotation:c=ei;break;case Bi.position:case Bi.scale:c=_i;break;default:switch(n.itemSize){case 1:c=xi;break;case 2:case 3:default:c=_i;break}break}let h=i.interpolation!==void 0?q_[i.interpolation]:is,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Bi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ei?gh:ba;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ev(s,e,t){let n=e.attributes,i=new Ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=xh(sr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let y=xh(sr[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new wn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function xd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=yh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return pt.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),Oi(s,e),ev(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?j_(s,e.targets,t):s})}var tv=typeof location<"u"&&location.protocol==="file:",Ta=typeof window<"u"&&window.__SE_EMBEDDED__||null;function cs(s){return tv&&Ta&&Ta.files&&Ta.files[s]?Ta.files[s]:"./"+s}var vd=["concourse_floor","platform_wall","wall_white_tiles","restroom_tiles","tactile_tiles","ceiling","concrete_wall","metal_plate","rust_metal","shutter","seat_fabric","moquette","tunnel_wet"],Md=["vending_red","vending_blue","poster_platform","poster_train","poster_lasttrain"],rr=["footsteps","footsteps_alt","jump","land","train_door","chime","vending_drop","vend_coin","vend_coins","breath_heavy","breath_panic","breath_heavy2","monster_breath","heartbeat","metal_creak","metal_creak2","metal_scrape","thud_knock","thud_low","pipe_thud","flicker","flicker_on","fluorescent_hum","metal_bang","door_bang","gate_hit","bang_echo","power_cut","power_down","switch_click","monster_growl","monster_growl2","monster_growl3","monster_growl_long","ambience_station","train_arrive","brake","jumpscare","train_ride","rail_clack","wind_night","ui_beep","ui_click","booth_door","heart_thump","breath_gasp","clock_tick","ending_crossing","laugh1","laugh2","laugh3","chase_loop","chase_sting"],nv=["ko","ja","en"],iv=["chase1","chase2","chase3","chase4","chase5","chase6","hide","vend","flash","train","search","blocked"];for(let s of nv)for(let e of iv)rr.push(`v_${s}_${e}`);function sv(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var rv={concourse_floor:{base:[128,128,124],style:"tile",grout:[72,72,70],tile:4,rough:.82},platform_wall:{base:[150,150,146],style:"tile",grout:[90,90,88],tile:3,rough:.86},wall_white_tiles:{base:[210,210,205],style:"tile",grout:[120,122,120],tile:3,rough:.55},restroom_tiles:{base:[140,102,90],style:"tile",grout:[64,48,44],tile:4,rough:.6},tactile_tiles:{base:[205,168,40],style:"stud",grout:[110,92,30],tile:3,rough:.75},ceiling:{base:[190,190,184],style:"concrete",grout:[150,150,146],tile:2,rough:.9},concrete_wall:{base:[128,128,122],style:"concrete",grout:[80,80,76],tile:2,rough:.92},metal_plate:{base:[165,170,174],style:"metal",grout:[120,124,128],tile:3,rough:.45},rust_metal:{base:[132,92,62],style:"concrete",grout:[70,48,32],tile:2,rough:.8},shutter:{base:[150,154,156],style:"metal",grout:[100,104,106],tile:2,rough:.55},seat_fabric:{base:[48,122,82],style:"fabric",grout:[30,80,54],tile:4,rough:.92},moquette:{base:[128,128,130],style:"fabric",grout:[80,80,84],tile:4,rough:.93},tunnel_wet:{base:[70,76,72],style:"concrete",grout:[40,46,42],tile:2,rough:.55}};function ov(s){let e=rv[s]||{base:[128,128,128],style:"concrete",grout:[80,80,80],tile:2,rough:.8},t=256,n=sv(s.split("").reduce((c,h)=>c+h.charCodeAt(0),7)),i=new Float32Array(t*t),r=c=>{let h=document.createElement("canvas");h.width=h.height=t;let u=h.getContext("2d");return c(u,h),h},o,a,l;if(e.style==="tile"||e.style==="stud"){let c=e.tile;o=r(u=>{u.fillStyle=`rgb(${e.grout.join(",")})`,u.fillRect(0,0,t,t);let f=t/c;for(let p=0;p<c;p++)for(let g=0;g<c;g++){let y=(n()-.5)*16;if(u.fillStyle=`rgb(${e.base.map(m=>Math.max(0,Math.min(255,m+y))).join(",")})`,u.fillRect(g*f+2,p*f+2,f-4,f-4),e.style==="stud")for(let m=0;m<4;m++)for(let d=0;d<4;d++)u.fillStyle="rgba(255,255,255,0.25)",u.beginPath(),u.arc(g*f+f*(.25+d*.17),p*f+f*(.25+m*.17),f*.045,0,6.3),u.fill()}for(let p=0;p<500;p++)u.fillStyle=`rgba(0,0,0,${n()*.06})`,u.fillRect(n()*t,n()*t,n()*20,n()*20)}),a=r(u=>{u.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,u.fillRect(0,0,t,t);let f=t/c;for(let p=0;p<c;p++)for(let g=0;g<c;g++){let y=e.rough+(n()-.5)*.15,m=Math.round(Math.max(0,Math.min(1,y))*255);u.fillStyle=`rgb(${m},${m},${m})`,u.fillRect(g*f+3,p*f+3,f-6,f-6),i[(p*f+f/2)*t+(g*f+f/2)]=1}});for(let u=0;u<t;u++)for(let f=0;f<t;f++){let p=f%(t/c)/(t/c),g=u%(t/c)/(t/c),y=Math.min(p,1-p,g,1-g);i[u*t+f]=y>.04?.8+n()*.15:.2}l=r(u=>{let f=u.createImageData(t,t);for(let p=0;p<t;p++)for(let g=0;g<t;g++){let y=i[p*t+(g-1+t)%t],m=i[p*t+(g+1)%t],d=i[(p-1+t)%t*t+g],x=i[(p+1)%t*t+g],_=(y-m)*2.2,M=(d-x)*2.2,T=1,E=Math.hypot(_,M,T),w=(p*t+g)*4;f.data[w]=Math.round((_/E*.5+.5)*255),f.data[w+1]=Math.round((M/E*.5+.5)*255),f.data[w+2]=Math.round((T/E*.5+.5)*255),f.data[w+3]=255}u.putImageData(f,0,0)})}else if(e.style==="metal"||e.style==="fabric")o=r((c,h)=>{c.fillStyle=`rgb(${e.base.join(",")})`,c.fillRect(0,0,t,t);for(let u=0;u<(e.style==="metal"?900:3e3);u++){let f=n()*(e.style==="metal"?.1:.16);c.fillStyle=(n()>.5?"rgba(255,255,255,":"rgba(0,0,0,")+f+")",e.style==="metal"?c.fillRect(0,n()*t,t,1+n()*1.5):c.fillRect(n()*t,n()*t,2+n()*5,1+n()*3)}}),a=r(c=>{c.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,c.fillRect(0,0,t,t);for(let h=0;h<1200;h++){let u=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.25))*255);c.fillStyle=`rgb(${u},${u},${u})`,c.fillRect(n()*t,n()*t,3,1)}}),l=r(c=>{c.fillStyle="rgb(128,128,255)",c.fillRect(0,0,t,t);for(let h=0;h<900;h++){let u=128+Math.round((n()-.5)*60);c.fillStyle=`rgb(${u},${u},255)`,e.style==="metal"?c.fillRect(0,n()*t,t,1):c.fillRect(n()*t,n()*t,4,2)}});else{o=r(h=>{h.fillStyle=`rgb(${e.base.join(",")})`,h.fillRect(0,0,t,t);for(let u=0;u<9e3;u++){let f=n()>.5?255:0,p=n()*.07;h.fillStyle=`rgba(${f},${f},${f},${p})`;let g=1+n()*14;h.fillRect(n()*t,n()*t,g,g)}for(let u=0;u<26;u++){h.strokeStyle=`rgba(0,0,0,${.05+n()*.08})`,h.lineWidth=1+n()*2,h.beginPath();let f=n()*t,p=n()*t;h.moveTo(f,p),h.lineTo(f+(n()-.5)*60,p+n()*90),h.stroke()}}),a=r(h=>{h.fillStyle=`rgb(${Math.round(e.rough*255)},${Math.round(e.rough*255)},${Math.round(e.rough*255)})`,h.fillRect(0,0,t,t);for(let u=0;u<4e3;u++){let f=Math.round(Math.max(0,Math.min(1,e.rough+(n()-.5)*.3))*255);h.fillStyle=`rgb(${f},${f},${f})`,h.fillRect(n()*t,n()*t,3+n()*6,3+n()*6)}});for(let h=0;h<t*t;h++)i[h]=n();let c=new Float32Array(t*t);for(let h=0;h<t;h++)for(let u=0;u<t;u++){let f=0;for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)f+=i[(h+p+t)%t*t+(u+g+t)%t];c[h*t+u]=f/9}l=r(h=>{let u=h.createImageData(t,t);for(let f=0;f<t;f++)for(let p=0;p<t;p++){let g=c[f*t+(p-1+t)%t],y=c[f*t+(p+1)%t],m=c[(f-1+t)%t*t+p],d=c[(f+1)%t*t+p],x=(g-y)*6,_=(m-d)*6,M=1,T=Math.hypot(x,_,M),E=(f*t+p)*4;u.data[E]=Math.round((x/T*.5+.5)*255),u.data[E+1]=Math.round((_/T*.5+.5)*255),u.data[E+2]=Math.round((M/T*.5+.5)*255),u.data[E+3]=255}h.putImageData(u,0,0)})}return{diff:o,nor:l,rough:a}}function av(s){let e=document.createElement("canvas");e.width=512,e.height=768;let t=e.getContext("2d");if(s.startsWith("vending")){let n=s==="vending_blue";t.fillStyle=n?"#1c3f9e":"#c21b1b",t.fillRect(0,0,512,768),t.fillStyle="#f2f4f8",t.fillRect(46,44,420,300);for(let i=0;i<3;i++)for(let r=0;r<12;r++)t.fillStyle=["#d22","#2a6","#29c","#e90","#333","#6ac"][Math.floor(Math.random()*6)],t.fillRect(58+r*33,80+i*86,24,62);t.fillStyle="#1b1d24",t.fillRect(46,520,420,110),t.fillStyle="#e8e8ee",t.font="bold 34px sans-serif",t.textAlign="center",t.fillText("DRINK  \u3064\u3081\u305F\u301C\u3044",256,400)}else{let n=t.createLinearGradient(0,0,0,768);n.addColorStop(0,"#1b2733"),n.addColorStop(.55,"#0e141b"),n.addColorStop(1,"#05070a"),t.fillStyle=n,t.fillRect(0,0,512,768),t.strokeStyle="#3c4d5e",t.lineWidth=3;for(let i=0;i<24;i++)t.beginPath(),t.moveTo(0,180+i*22),t.lineTo(512,220+i*22),t.stroke();t.fillStyle="#f0f0ea",t.font="bold 46px sans-serif",t.textAlign="center",t.fillText(s==="poster_platform"?"\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5":s==="poster_train"?"\u5730\u4E0B\u9244\u306E\u5B89\u5168":"\u7D42\u96FB LAST TRAIN",256,640)}return e}var Sa=class{constructor(e){this.renderer=e,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.tex={},this.single={},this.loaded=0,this.total=vd.length*3+Md.length,this.failed=[],this._pending=[]}_configure(e,t){e.wrapS=e.wrapT=Pn,e.anisotropy=this.maxAniso,e.colorSpace=t?ft:gn,e.needsUpdate=!0}init(e){let t=new er,n=[];for(let i of vd){let r=ov(i),o={};for(let a of["diff","nor","rough"]){let l=new In(r[a]);this._configure(l,a==="diff"),o[a]=l;let c=cs(`assets/textures/${i}_${a}.jpg`);n.push(new Promise(h=>{t.load(c,u=>{l.image=u.image,l.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),h(!0)},void 0,()=>{this.failed.push(`${i}_${a}`),this.loaded++,e&&e(this.loaded,this.total),h(!1)})}))}this.tex[i]=o}for(let i of Md){let r=av(i),o=new In(r);o.colorSpace=ft,o.anisotropy=this.maxAniso,o.needsUpdate=!0,this.single[i]=o;let a=cs(`assets/img/${i}.jpg`);n.push(new Promise(l=>{t.load(a,c=>{o.image=c.image,o.needsUpdate=!0,this.loaded++,e&&e(this.loaded,this.total),l(!0)},void 0,()=>{this.failed.push(i),this.loaded++,e&&e(this.loaded,this.total),l(!1)})}))}return Promise.all(n)}};var lv={footsteps:["noiseThump",140,60,.11,.5],footsteps_alt:["noiseThump",120,55,.11,.5],jump:["sweep",180,340,.18,.25],land:["thump",110,45,.18,.9],thud_low:["thump",70,32,.35,1],thud_knock:["knock",90,45,.28,.9],pipe_thud:["knock",130,70,.5,.8],train_door:["hiss",900,300,1.2,.4],chime:["chime",660,880,1.6,.35],vending_drop:["drop",160,55,.5,.9],vend_coin:["chime",1200,1500,.25,.3],vend_coins:["coins",900,400,.8,.5],breath_heavy:["breath",.5,0,1.4,.5],breath_panic:["breath",.65,0,1,.55],breath_heavy2:["breath",.5,0,1.4,.5],monster_breath:["breath",.22,0,1.8,.6],heartbeat:["heartbeat",0,0,.9,.8],metal_creak:["creak",320,180,1.4,.5],metal_creak2:["creak",420,220,1,.5],metal_scrape:["creak",700,260,1.2,.45],flicker:["flicker",0,0,.9,.5],flicker_on:["flicker",0,0,.7,.5],fluorescent_hum:["hum",100,0,2,.25],metal_bang:["bang",170,70,.5,.9],door_bang:["bang",120,50,.45,.9],gate_hit:["bang",240,90,.4,.8],bang_echo:["bang",140,60,.9,.9],power_cut:["powerdown",220,40,.9,.8],power_down:["powerdown",260,45,.9,.8],switch_click:["click",1500,600,.07,.6],monster_growl:["growl",95,55,1.2,.7],monster_growl2:["growl",80,48,1.4,.7],monster_growl3:["growl",110,60,.9,.7],monster_growl_long:["growl",70,38,2.6,.85],ambience_station:["hum",55,0,3,.35],train_arrive:["rumble",70,35,3,.5],brake:["creak",950,420,2,.4],jumpscare:["scream",520,1300,.9,.9],train_ride:["rumble",70,35,3,.5],rail_clack:["knock",420,180,.18,.55],wind_night:["hiss",520,300,2,.35],ui_beep:["chime",880,1320,.25,.35],ui_click:["click",1200,600,.08,.45],booth_door:["creak",380,180,.9,.5],heart_thump:["heartbeat",0,0,.65,.85],breath_gasp:["breath",.6,0,1.2,.55],clock_tick:["click",1800,900,.04,.5]};function cv(s){let e=s.indexOf(",");if(e<0)throw new Error("bad data uri");let t=s.slice(0,e),n=s.slice(e+1),i;/;base64/i.test(t)?i=atob(n):i=decodeURIComponent(n);let r=i.length,o=new Uint8Array(r);for(let a=0;a<r;a++)o[a]=i.charCodeAt(a)&255;return o.buffer}function or(s,e,t){return s<e?e:s>t?t:s}var wa=class{constructor(){this.clips={},this.unlocked=!1,this.ctx=null,this.listener={x:0,y:0,z:0},this.failed=[],this.loops=[],this.masterVolume=1,this.playingCount=0,this.decodedCount=0,this.synthFallbackCount=0,this.activeVoices=new Set,this.pendingLoops=new Set,this.clockTick=null,this.flickerBed=null,this.chaseBed=null,this.endingBed=null,this.duckUntil=0,this.lastVoice=null,this.lastPlayed=null,this.maxVoices=64,this.preloadDone=!1,this._primed=!1,this._gestureInstalled=!1}_createContext(){if(this.ctx)return this.ctx;try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e}catch{this.ctx=null}return this._installGestureResume(),this.ctx}_resumeCtx(){let e=this.ctx;if(!e)return null;let t=e.state;if(t==="suspended"||t==="interrupted")try{let n=e.resume();if(n&&n.then)return n.then(()=>{this._flushPending()}).catch(()=>{})}catch{}return null}_installGestureResume(){if(this._gestureInstalled||typeof window>"u")return;this._gestureInstalled=!0;let e=()=>{this.ctx&&this.ctx.state!=="running"&&this._resumeCtx()};["pointerdown","touchstart","touchend","mousedown","keydown","click"].forEach(t=>{try{window.addEventListener(t,e,{passive:!0,capture:!0})}catch{}});try{document.addEventListener("visibilitychange",()=>{document.hidden||e()})}catch{}}_fetchArrayBuffer(e){if(typeof e=="string"&&e.startsWith("data:"))try{return Promise.resolve(cv(e))}catch{}return typeof fetch!="function"?Promise.reject(new Error("no fetch")):fetch(e).then(t=>{if(!t.ok)throw new Error("HTTP "+t.status);return t.arrayBuffer()})}_decode(e,t){return new Promise((n,i)=>{let r;try{r=e.decodeAudioData(t,n,o=>i(o||new Error("decode error")))}catch(o){i(o);return}r&&typeof r.then=="function"&&r.then(n,i)})}preload(e){let t=this._createContext(),n=rr.length,i=0;this.decodedCount=0,this.failed=[],this.preloadDone=!1;let r=async c=>{let h=cs(`assets/sounds/${c}.mp3`),u=!1,f=null,p=null;if(!t)p="no AudioContext";else try{let g=await this._fetchArrayBuffer(h);f=await this._decode(t,g),u=!!f&&f.length>0&&f.duration>0,u||(p="empty buffer")}catch(g){p=String(g&&g.message||g)}if(this.clips[c]={ok:u,buffer:u?f:null,duration:u?f.duration:0,err:p},u?this.decodedCount++:(this.failed.push(c),console.warn("[audio] decode failed:",c,p)),i++,e)try{e(i,n)}catch{}},o=0,a=async()=>{for(;o<n;){let c=rr[o++];await r(c)}},l=[];for(let c=0;c<Math.min(6,n);c++)l.push(a());return Promise.all(l).then(()=>(this.preloadDone=!0,this._flushPending(),{total:n,decoded:this.decodedCount,failed:this.failed.slice()}))}unlock(){let e=this._createContext(),t=!this.unlocked;if(this.unlocked=!0,e){if(!this._primed||t){this._primed=!0;try{let n=e.createBuffer(1,1,e.sampleRate||44100),i=e.createBufferSource();i.buffer=n,i.connect(e.destination),i.start(0)}catch{}}this._resumeCtx()}this._flushPending()}_flushPending(){if(!(!this.ctx||this.ctx.state!=="running")){for(let e of Array.from(this.pendingLoops))e._pendingStart&&!e.src&&!e.stopped&&e._begin(e.clip);this.clockTick&&!this.clockTick.src&&this._beginClockTick(this.clockTick),this.flickerBed&&!this.flickerBed.src&&this._beginFlickerBed(this.flickerBed),this.chaseBed&&!this.chaseBed.src&&this._beginChaseBed(this.chaseBed),this.endingBed&&!this.endingBed.src&&this._beginEndingBed(this.endingBed),this.train&&!this.train.src&&this._beginTrain(this.train),this.wind&&!this.wind.src&&this._beginWind(this.wind)}}setListener(e,t,n){this.listener.x=e,this.listener.y=t,this.listener.z=n}resume(){this._createContext(),this._resumeCtx(),this._flushPending()}stopVoices(e=null,t=.15){let n=this.ctx;for(let i of Array.from(this.activeVoices)){if(e&&i.name!==e)continue;this.activeVoices.delete(i),this.playingCount=Math.max(0,this.playingCount-1);let r=i.src,o=i.g;r.onended=()=>{try{o.disconnect()}catch{}};try{if(n&&t>0){let a=n.currentTime;o.gain.cancelScheduledValues(a),o.gain.setValueAtTime(o.gain.value,a),o.gain.linearRampToValueAtTime(1e-4,a+t),r.stop(a+t+.02)}else r.stop()}catch{}}}_getClip(e){let t=this.clips[e];return t||{ok:!1,buffer:null}}_playBuffer(e,t,n,i){let r=this.ctx;if(!r||!e||!e.ok||!e.buffer)return!1;if(r.state!=="running"&&this._resumeCtx(),this.activeVoices.size>=this.maxVoices)return!0;try{let o=r.createBufferSource();o.buffer=e.buffer,o.playbackRate.value=or(n,.55,2.2);let a=r.createGain();a.gain.value=or(t,0,1.5),o.connect(a),a.connect(r.destination);let l={src:o,g:a,name:i||null};return this.playingCount++,this.activeVoices.add(l),o.onended=()=>{this.activeVoices.has(l)&&(this.playingCount=Math.max(0,this.playingCount-1),this.activeVoices.delete(l));try{a.disconnect()}catch{}},o.start(0),!0}catch{return!1}}play(e,t={}){if(!this.unlocked)return!1;let n=t.volume!==void 0?t.volume:1,i=t.rate!==void 0?t.rate:1,r=n,o=0;if(t.pos){let l=t.pos.x-this.listener.x,c=t.pos.y-this.listener.y,h=t.pos.z-this.listener.z,u=Math.hypot(l,c,h);o=u;let f=t.range||20;if(u>f)return!1;let p=Math.max(0,1-u/f);if(t.voice?r*=Math.max(.62,Math.pow(p,.55)):r*=Math.pow(p,1.5),r<.012)return!1;i*=1-Math.min(t.voice?.02:.08,u*.002)}r=Math.max(0,Math.min(1,r*this.masterVolume));let a=this._getClip(e);return a.ok&&a.buffer&&this._playBuffer(a,r,i,e)?(this.lastPlayed={name:e,gain:+r.toFixed(3),rate:+i.toFixed(3),dist:+o.toFixed(2),at:this.ctx?+this.ctx.currentTime.toFixed(2):0},!0):(this.synthFallbackCount++,this.synth(e,{volume:r,rate:i}),!0)}play3d(e,t,n={}){this.play(e,{...n,pos:t})}makeLoop(e,t={}){let n=t.volume!==void 0?t.volume:.5,i=t.rate!==void 0?t.rate:1,r=this._getClip(e),o=!1,a={name:e,clip:r,src:null,gain:null,targetVol:0,targetRate:i,curVol:0,_initialVol:n,stopped:!1,started:!1,_pendingStart:!1,setVolume:l=>{a.targetVol=Math.max(0,Math.min(1.5,l))},setRate:l=>{a.targetRate=l},start:()=>{a.started||(a.started=!0,a._pendingStart=!0,a._begin(r))},stop:()=>{o=!0,a.stopped=!0,a._pendingStart=!1,this.pendingLoops.delete(a);let l=a.src,c=a.gain;if(a.src=null,a.gain=null,l){l.onended=null;try{l.stop()}catch{}}if(c)try{c.disconnect()}catch{}},update:l=>{if(o||(a._pendingStart&&!a.src&&a._begin(r),!a.src||!a.gain))return;let c=a.curVol,h=c+(a.targetVol-c)*Math.min(1,l*6);a.curVol=h;try{a.gain.gain.value=Math.max(0,Math.min(1,h*this.masterVolume))}catch{}let u=or(a.targetRate,.5,2.2);if(Math.abs(a.src.playbackRate.value-u)>.005)try{a.src.playbackRate.value=u}catch{}},_begin:l=>{if(a.src||a.stopped)return;let c=this._getClip(a.name);c&&c.ok&&(l=c);let h=this.ctx;if(!h||h.state!=="running"||!l||!l.ok||!l.buffer){a._pendingStart&&this.pendingLoops.add(a);return}try{let u=h.createBufferSource();u.buffer=l.buffer,u.loop=!0,u.playbackRate.value=or(a.targetRate,.5,2.2);let f=h.createGain();f.gain.value=Math.max(0,Math.min(1,a.curVol*this.masterVolume)),u.connect(f),f.connect(h.destination),u.start(0),a.src=u,a.gain=f,this.pendingLoops.delete(a)}catch{a._pendingStart&&this.pendingLoops.add(a)}}};return this.loops.push(a),a}startTrainRumble(){if(this.train)return;let t={clip:this._getClip("train_ride"),src:null,gain:null,level:1,phase:0,on:!0,targetVol:.48,targetRate:1.14,curVol:0,curRate:1};this.train=t,this.setTrainSpeed(1),this._beginTrain(t)}_beginTrain(e){if(!e||e.src||!this.train||this.train!==e)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0,n.playbackRate.value=or(e.curRate,.55,2.2);let i=t.createGain();i.gain.value=Math.max(0,Math.min(1,e.curVol*this.masterVolume)),n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}setTrainSpeed(e){if(!this.train)return;let t=this.train;e=Math.max(0,Math.min(1,e)),t.level=e,t.targetVol=Math.max(0,Math.min(1,.05+.43*e)),t.targetRate=.74+.4*e}stopTrainRumble(){if(!this.train)return;let e=this.train;e.on=!1,e.targetVol=0,e.stopAt=performance.now()+1100,this.train=null;let t=this.ctx;if(e.src&&t){let n=e.src,i=e.gain;e.src=null,e.gain=null;try{let r=t.currentTime,o=i.gain;o.cancelScheduledValues(r),o.setValueAtTime(o.value,r),o.linearRampToValueAtTime(1e-4,r+.35),n.stop(r+.4),n.onended=()=>{try{i.disconnect()}catch{}}}catch{try{n.stop()}catch{}try{i.disconnect()}catch{}}}else if(e.src)try{e.src.stop()}catch{}}_railClack(e){this.unlocked&&(!this.train||!this.train.on||this.play("rail_clack",{volume:Math.max(.05,Math.min(1,e*1.6)),rate:.85+Math.random()*.3}))}startWind(){if(this.wind)return;let t={clip:this._getClip("wind_night"),src:null,gain:null,targetVol:.34,on:!0,curVol:0,stopAt:0};this.wind=t,this._beginWind(t)}_beginWind(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}stopWind(){if(!this.wind)return;let e=this.wind;e.on=!1,e.targetVol=0,e.stopAt=performance.now()+1400}startClockTick(e={}){let t=e.volume!==void 0?e.volume:.55;if(this.clockTick){this.clockTick.on=!0,this.clockTick.targetVol=t,this.clockTick.stopAt=0;return}let n=this._getClip("clock_tick");this.clockTick={clip:n,src:null,gain:null,targetVol:t,curVol:0,on:!0,stopAt:0},this._beginClockTick(this.clockTick)}_beginClockTick(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}stopClockTick(e=!1){let t=this.clockTick;t&&(t.on=!1,t.targetVol=0,t.stopAt=e?0:performance.now()+600)}startFlickerBed(e={}){let t=e.volume!==void 0?e.volume:.7;if(this.flickerBed){this.flickerBed.on=!0,this.flickerBed.targetVol=t,this.flickerBed.stopAt=0;return}let n=this._getClip("flicker");this.flickerBed={clip:n,src:null,gain:null,targetVol:t,curVol:0,on:!0,stopAt:0},this._beginFlickerBed(this.flickerBed)}_beginFlickerBed(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}setFlickerBed(e,t){let n=this.flickerBed;n&&(n.targetVol=t!==void 0?t:e?.14:.03)}stopFlickerBed(e=!1){let t=this.flickerBed;t&&(t.on=!1,t.targetVol=0,t.stopAt=e?0:performance.now()+500)}startChaseBed(e={}){let t=e.volume!==void 0?e.volume:0;if(this.chaseBed){this.chaseBed.on=!0,this.chaseBed.stopAt=0;return}let n=this._getClip("chase_loop");this.chaseBed={clip:n,src:null,gain:null,targetVol:t,curVol:0,on:!0,stopAt:0},this._beginChaseBed(this.chaseBed)}_beginChaseBed(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}setChaseBed(e){let t=this.chaseBed;if(t&&(e=Math.max(0,Math.min(1,e)),t.targetVol=.72*e,t.src))try{t.src.playbackRate.value=.94+.14*e}catch{}}stopChaseBed(e=!1){let t=this.chaseBed;t&&(t.on=!1,t.targetVol=0,t.stopAt=e?0:performance.now()+2200)}startEndingBed(e={}){let t=e.volume!==void 0?e.volume:.9;if(this.endingBed){this.endingBed.on=!0,this.endingBed.targetVol=t,this.endingBed.stopAt=0;return}let n=this._getClip("ending_crossing");this.endingBed={clip:n,src:null,gain:null,targetVol:t,curVol:0,on:!0,stopAt:0},this._beginEndingBed(this.endingBed)}_beginEndingBed(e){if(!e||e.src)return;let t=this.ctx;if(!(!t||t.state!=="running"||!e.clip||!e.clip.ok||!e.clip.buffer))try{let n=t.createBufferSource();n.buffer=e.clip.buffer,n.loop=!0;let i=t.createGain();i.gain.value=0,n.connect(i),i.connect(t.destination),n.start(0),e.src=n,e.gain=i}catch{}}stopEndingBed(e=!1){let t=this.endingBed;t&&(t.on=!1,t.targetVol=0,t.stopAt=e?0:performance.now()+500)}playVoice(e,t,n,i={}){let r=`v_${e||"ko"}_${t}`,o={volume:i.volume!==void 0?i.volume:1.3,range:i.range||26,rate:i.rate||1,voice:!0},a=n?this.play(r,{...o,pos:n}):this.play(r,o),l=this.lastPlayed&&this.lastPlayed.name===r?this.lastPlayed:null;if(this.lastVoice={name:r,played:!!a,gain:a&&l?l.gain:0,dist:l?l.dist:null,at:this.ctx?+this.ctx.currentTime.toFixed(2):0},a){let c=this._getClip(r),h=Math.min(8,(c&&c.duration?c.duration:3)+.4);this.duckUntil=performance.now()+h*1e3}return a}synth(e,t={}){this.ctx||this._createContext();let n=this.ctx;if(!n)return;n.state==="suspended"&&this._resumeCtx();let i=lv[e]||["thump",120,60,.2,.5],[r,o,a,l,c]=i,h=Math.max(0,Math.min(1,c*(t.volume!==void 0?Math.min(1,t.volume):1)*.5)),u=t.rate||1,f=n.currentTime;try{if(r==="chime"){[0,.28,.56].forEach((y,m)=>{let d=n.createOscillator(),x=n.createGain();d.type="sine",d.frequency.value=[o,a,o*1.25][m],x.gain.setValueAtTime(1e-4,f+y),x.gain.exponentialRampToValueAtTime(h*.5,f+y+.02),x.gain.exponentialRampToValueAtTime(1e-4,f+y+.7),d.connect(x),x.connect(n.destination),d.start(f+y),d.stop(f+y+.75)});return}if(r==="heartbeat"){[0,.24].forEach((y,m)=>{let d=n.createOscillator(),x=n.createGain();d.type="sine",d.frequency.setValueAtTime(m?52:62,f+y),d.frequency.exponentialRampToValueAtTime(34,f+y+.16),x.gain.setValueAtTime(1e-4,f+y),x.gain.exponentialRampToValueAtTime(h*(m?.65:1),f+y+.015),x.gain.exponentialRampToValueAtTime(1e-4,f+y+.2),d.connect(x),x.connect(n.destination),d.start(f+y),d.stop(f+y+.22)});return}if(r==="noiseThump"||r==="thump"||r==="knock"||r==="bang"||r==="drop"||r==="click"||r==="hiss"||r==="rumble"||r==="flicker"||r==="breath"||r==="scream"||r==="powerdown"||r==="coins"){let y=Math.ceil(n.sampleRate*l),m=n.createBuffer(1,y,n.sampleRate),d=m.getChannelData(0);for(let T=0;T<y;T++){let E=T/y,w=r==="breath"?Math.sin(Math.PI*E)*(.6+.4*Math.sin(E*20)):r==="flicker"?(Math.random()>.55?1:.1)*(1-E):r==="scream"?E<.1?E*10:Math.max(0,1-E):Math.exp(-E*(r==="bang"||r==="knock"?7:16));d[T]=(Math.random()*2-1)*w}let x=n.createBufferSource();x.buffer=m,x.playbackRate.value=u;let _=n.createBiquadFilter();_.type=r==="hiss"||r==="breath"||r==="flicker"||r==="scream"?"bandpass":"lowpass",_.frequency.value=r==="hiss"?2200:r==="breath"?o*700:r==="rumble"?140:r==="knock"?520:r==="bang"?320:r==="click"?2400:360,_.Q.value=1.2;let M=n.createGain();if(M.gain.value=h,x.connect(_),_.connect(M),M.connect(n.destination),x.start(f),["noiseThump","thump","knock","bang","drop","powerdown"].includes(r)){let T=n.createOscillator(),E=n.createGain();T.type="sine",T.frequency.setValueAtTime(o*u,f),T.frequency.exponentialRampToValueAtTime(Math.max(20,a*u),f+l*.9),E.gain.setValueAtTime(h*.9,f),E.gain.exponentialRampToValueAtTime(1e-4,f+l),T.connect(E),E.connect(n.destination),T.start(f),T.stop(f+l+.02)}if(r==="drop"){let T=f+.12,E=n.createOscillator(),w=n.createGain();E.type="triangle",E.frequency.setValueAtTime(o,T),E.frequency.exponentialRampToValueAtTime(a,T+.18),w.gain.setValueAtTime(h,T),w.gain.exponentialRampToValueAtTime(1e-4,T+.25),E.connect(w),w.connect(n.destination),E.start(T),E.stop(T+.28)}if(r==="coins")for(let T=0;T<5;T++){let E=f+T*.09+Math.random()*.03,w=n.createOscillator(),I=n.createGain();w.type="square",w.frequency.value=1600+Math.random()*2200,I.gain.setValueAtTime(h*.35,E),I.gain.exponentialRampToValueAtTime(1e-4,E+.09),w.connect(I),I.connect(n.destination),w.start(E),w.stop(E+.1)}return}let p=n.createOscillator(),g=n.createGain();if(r==="growl"){p.type="sawtooth",p.frequency.setValueAtTime(o*u,f),p.frequency.linearRampToValueAtTime(a*u,f+l);let y=n.createOscillator(),m=n.createGain();y.frequency.value=18,m.gain.value=16,y.connect(m),m.connect(p.frequency),y.start(f),y.stop(f+l);let d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=480,g.gain.setValueAtTime(1e-4,f),g.gain.exponentialRampToValueAtTime(h,f+.08),g.gain.exponentialRampToValueAtTime(1e-4,f+l),p.connect(d),d.connect(g),g.connect(n.destination)}else if(r==="creak"){p.type="sawtooth",p.frequency.setValueAtTime(o*u,f),p.frequency.linearRampToValueAtTime(a*u,f+l);let y=n.createBiquadFilter();y.type="bandpass",y.frequency.value=1100,y.Q.value=6,g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(h*.5,f+l*.2),g.gain.linearRampToValueAtTime(1e-4,f+l),p.connect(y),y.connect(g),g.connect(n.destination)}else p.type="sine",p.frequency.setValueAtTime(o*u,f),p.frequency.linearRampToValueAtTime(a*u||o,f+l),g.gain.setValueAtTime(1e-4,f),g.gain.linearRampToValueAtTime(h,f+Math.min(.05,l*.3)),g.gain.exponentialRampToValueAtTime(1e-4,f+l),p.connect(g),g.connect(n.destination);p.start(f),p.stop(f+l+.05)}catch{}}uiBeep(e=880,t=.08,n=.15){if(!this.unlocked)return;let i=Math.max(.05,Math.min(1,n*5.5));e<=300?this.play("ui_click",{volume:i*.85,rate:.72}):e<1200?this.play("ui_beep",{volume:i,rate:Math.max(.7,Math.min(1.35,e/880))}):this.play("ui_beep",{volume:i*.9,rate:Math.min(1.6,e/1100)})}update(e){for(let t of this.loops)t.update(e);if(this.train&&this.train.on){let t=this.train;if(t.src||this._beginTrain(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*6),t.curRate+=(t.targetRate-t.curRate)*Math.min(1,e*6);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}try{t.src.playbackRate.value=or(t.curRate,.55,2.2)}catch{}}if(t.phase+=e*(1.1+4.4*t.level),t.phase>=1){t.phase-=1;let n=(.12+.42*t.level)*(.85+Math.random()*.3);t.level>.03&&this._railClack(n),t.level>.25&&setTimeout(()=>{this._railClack(n*.7)},78)}}if(this.flickerBed){let t=this.flickerBed;if(t.src||this._beginFlickerBed(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*14);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>=(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.flickerBed=null}}if(this.clockTick){let t=this.clockTick;if(t.src||this._beginClockTick(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*8);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>=(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.clockTick=null}}if(this.chaseBed){let t=this.chaseBed;if(t.src||this._beginChaseBed(t),t.src&&t.gain){let n=performance.now()<(this.duckUntil||0),i=t.targetVol*(n?.3:1),r=i>t.curVol?7:n?5:.9;t.curVol+=(i-t.curVol)*Math.min(1,e*r);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>=(t.stopAt||0)&&t.curVol<.004){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.chaseBed=null}}if(this.endingBed){let t=this.endingBed;if(t.src||this._beginEndingBed(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*1.6);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>=(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.endingBed=null}}if(this.wind){let t=this.wind;if(t.src||this._beginWind(t),t.src&&t.gain){t.curVol+=(t.targetVol-t.curVol)*Math.min(1,e*2.5);try{t.gain.gain.value=Math.max(0,Math.min(1,t.curVol*this.masterVolume))}catch{}}if(!t.on&&performance.now()>(t.stopAt||0)){if(t.src){t.src.onended=null;try{t.src.stop()}catch{}}if(t.gain)try{t.gain.disconnect()}catch{}this.wind=null}}}};var Ed=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,hv=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tScene;
uniform sampler2D tHist;
uniform vec2 uRes;
uniform float uTime;
uniform float uChroma;      // chromatic aberration (exhaustion)
uniform float uChromaBase;
uniform vec2 uBlur;         // directional motion blur vector (uv units)
uniform float uRadial;      // radial zoom blur while moving forward
uniform float uTrail;       // previous frame blend 0..1
uniform float uDanger;      // monster proximity 0..1
uniform float uChase;       // hunted / chased 0..1 (first-person tension)
uniform float uHeart;       // heartbeat thump 0..1.3 (double-beat pulse)
uniform float uExhaust;     // exhaustion 0..1
uniform float uFlash;       // damage flash 0..1
uniform float uBuff;        // vending buff 0..1
uniform float uGlitch;      // glitch intensity 0..1
uniform float uWhite;       // white fade 0..1 (win)
uniform float uBlack;       // black fade 0..1 (intro / death)
uniform float uPower;       // blackout 0..1 (1 = lights out)
uniform float uExposure;
uniform float uTaps;        // motion-blur sample count (desktop 6, mobile 3)

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 sampleScene(vec2 uv) {
  // tape wobble (subtle row jitter)
  uv.x += sin(uv.y * 55.0 + uTime * 2.1) * 0.00040;
  uv.x += sin(uv.y * 9.0 - uTime * 0.6) * 0.00070;
  // glitch tearing bands (bounded so the view stays readable)
  if (uGlitch > 0.001) {
    float band = floor(uv.y * 30.0 + uTime * 16.0);
    float bn = hash(vec2(band, floor(uTime * 19.0)));
    float jump = step(0.90 - uGlitch * 0.14, bn) * (bn - 0.5) * 0.022 * uGlitch;
    uv.x = fract(uv.x + jump);
  }
  return texture2D(tScene, clamp(uv, 0.002, 0.998)).rgb;
}

void main() {
  vec2 uv = vUv;
  vec3 col = vec3(0.0);

  // ---- motion blur (directional + radial), with chroma split per tap ----
  float ca = uChromaBase + uChroma * (0.55 + 0.45 * length(uv - 0.5) * 1.3);
  float pulse = uChroma * 0.22 * sin(uTime * 36.0);
  float exhShift = uExhaust * 0.00055 * sin(uv.y * 9.0 + uTime * 10.0);
  const int TAPS = 6;
  // When the view is still (no blur / radial kick) every tap samples the same point,
  // so collapse to a single tap \u2014 keeps the sharper 720p+ portrait buffer cheap on phones.
  float tapSpan = abs(uBlur.x) + abs(uBlur.y) + abs(uRadial);
  int maxTaps = int(clamp(uTaps + 0.5, 1.0, float(TAPS)));
  float taps = 0.0;
  for (int i = 0; i < TAPS; i++) {
    if (i >= maxTaps) break;
    if (i > 0 && tapSpan < 0.00015) break;
    float t = maxTaps == 1 ? 0.0 : (float(i) / float(maxTaps - 1)) - 0.5;
    vec2 duv = uv + uBlur * t + (uv - 0.5) * uRadial * t;
    duv.x += exhShift;
    vec2 coff = vec2(ca + pulse * 0.5, 0.0);
    vec3 s;
    s.r = sampleScene(duv + coff).r;
    s.g = sampleScene(duv).g;
    s.b = sampleScene(duv - coff).b;
    col += s;
    taps += 1.0;
  }
  col /= max(taps, 1.0);

  // ---- exposure + soft filmic shoulder (linear) ----
  col *= uExposure;
  col = col / (1.0 + col * 0.17);
  // desaturate slightly & cold VHS cast
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(vec3(lum), col, 0.84);
  col *= vec3(0.965, 1.0, 0.985);
  col += vec3(-0.003, 0.004, 0.008) * (1.0 - smoothstep(0.0, 0.5, lum));

  // ---- gamma encode to display space ----
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));

  // ---- temporal blend with previous composite frame (afterimage trail) ----
  vec3 hist = texture2D(tHist, uv).rgb;
  col = mix(col, hist, clamp(uTrail, 0.0, 0.72));

  // ---- VHS / 2000s phone camera artifacts (display space) ----
  // Scanlines: fixed to the classic 480-line cadence (240 dark rows) so they stay the
  // same subtle on-screen size instead of aliasing into moire at 720p+ internal buffers.
  float scan = 0.5 + 0.5 * sin(uv.y * 480.0 * 3.14159265);
  col *= 1.0 - 0.055 * scan;
  // Film grain / tape snow: sampled on a resolution-independent ~720-row grid so the
  // grain keeps its on-screen size on a tall portrait phone buffer and on desktop.
  vec2 gpx = floor(uv * vec2(uRes.x * (720.0 / uRes.y), 720.0));
  float g1 = hash(gpx + fract(uTime * 13.7) * 311.0);
  float g2 = hash(gpx * 0.5 + fract(uTime * 7.3) * 97.0);
  float grain = (g1 - 0.5) * 0.040 + (g2 - 0.5) * 0.022;
  float darkBoost = 1.0 + (1.0 - smoothstep(0.0, 0.35, lum)) * 0.45;
  col += grain * (0.85 + uPower * 0.55 + uGlitch * 0.8) * darkBoost;
  // moving tracking band (VHS head-switch / tape noise)
  float bandY = fract(uv.y * 0.9 - uTime * 0.09);
  float band = smoothstep(0.030, 0.0, abs(bandY - 0.5));
  col += band * (hash(vec2(gpx.x * 0.5, floor(uTime * 30.0))) - 0.46) * 0.040;
  // static snow when glitching
  if (uGlitch > 0.01) {
    float snow = hash(gpx * 1.7 + floor(uTime * 40.0) * 59.0);
    col = mix(col, vec3(snow), uGlitch * 0.075 * step(0.62, snow));
  }
  // vignette + danger / exhaustion edges
  float r = length((uv - 0.5) * vec2(1.15, 1.0));
  float vig = smoothstep(0.34, 0.90, r);
  col *= 1.0 - vig * 0.50;
  col = mix(col, vec3(0.13, 0.005, 0.005), vig * (uExhaust * 0.42 + uDanger * 0.26 * (0.6 + 0.4 * sin(uTime * 5.0))));
  // ---- hunted / chased (first-person, no text): heartbeat-locked peripheral throb ----
  // The centre of the view stays clean; the frame squeezes and pulses crimson on every beat.
  float chaseEdge = smoothstep(0.28, 0.96, r);
  col *= 1.0 - chaseEdge * uChase * (0.10 + 0.22 * uHeart);
  col = mix(col, vec3(0.42, 0.012, 0.010), chaseEdge * uChase * (0.07 + 0.44 * uHeart));
  col *= 1.0 - smoothstep(0.52, 1.0, r) * uChase * (0.04 + 0.09 * uHeart);
  // slight tape jitter / extra grain while prey is being run down
  if (uChase > 0.01) {
    float jit = (hash(vec2(floor(uv.y * 90.0), floor(uTime * 24.0))) - 0.5) * 0.0016 * uChase * (0.35 + uHeart);
    col += vec3(jit);
  }
  // buff edge glow \u2014 cool white rim
  col += vec3(0.16, 0.18, 0.19) * uBuff * smoothstep(0.36, 0.82, r) * 0.55;
  // damage flash \u2014 edge-biased red, center of view stays readable
  float edge = smoothstep(0.12, 0.72, r);
  col = mix(col, vec3(0.62, 0.035, 0.02), clamp(uFlash, 0.0, 1.0) * (0.16 + 0.56 * edge));
  // power-loss slight crush
  col *= 1.0 - uPower * 0.07;
  // fades
  col = mix(col, vec3(0.0), clamp(uBlack, 0.0, 1.0));
  col = mix(col, vec3(1.0, 0.985, 0.965), clamp(uWhite, 0.0, 1.0));

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,uv=`
precision highp float;
varying vec2 vUv;
uniform sampler2D tComp;
void main() {
  gl_FragColor = vec4(texture2D(tComp, vUv).rgb, 1.0);
}
`,Aa=class{constructor(e,t={}){this.renderer=e,this.minShort=t.minShort||720,this.maxLong=t.maxLong||1560,this.taps=t.taps||6,this.lowW=4,this.lowH=4,this.sceneRT=new pn(4,4,{minFilter:Pt,magFilter:Pt,type:Kn,format:mn,depthBuffer:!0,stencilBuffer:!1}),this.compRT=[new pn(4,4,{minFilter:Pt,magFilter:Pt,depthBuffer:!1}),new pn(4,4,{minFilter:Pt,magFilter:Pt,depthBuffer:!1})],this.cur=0,this.uniforms={tScene:{value:this.sceneRT.texture},tHist:{value:this.compRT[1].texture},uRes:{value:new pe(4,4)},uTime:{value:0},uChroma:{value:0},uChromaBase:{value:65e-5},uBlur:{value:new pe(0,0)},uRadial:{value:0},uTrail:{value:0},uDanger:{value:0},uChase:{value:0},uHeart:{value:0},uExhaust:{value:0},uFlash:{value:0},uBuff:{value:0},uGlitch:{value:0},uWhite:{value:0},uBlack:{value:0},uPower:{value:0},uExposure:{value:1},uTaps:{value:this.taps}},this.quadGeo=new we(2,2),this.compMat=new xn({vertexShader:Ed,fragmentShader:hv,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}),this.blitMat=new xn({vertexShader:Ed,fragmentShader:uv,uniforms:{tComp:{value:null}},depthTest:!1,depthWrite:!1}),this.quadMesh=new J(this.quadGeo,this.compMat),this.quadMesh.frustumCulled=!1,this.quadScene=new Ks,this.quadScene.add(this.quadMesh),this.quadCam=new Zs}setSize(e,t){let n=Math.max(1,e),i=Math.max(1,t),r=n/i,o,a;r>=1?(a=this.minShort,o=Math.round(a*r)):(o=this.minShort,a=Math.round(o/r));let l=Math.max(o,a);if(l>this.maxLong){let c=this.maxLong/l;o=Math.round(o*c),a=Math.round(a*c)}o=Math.max(16,o),a=Math.max(16,a),this.lowW=o,this.lowH=a,this.sceneRT.setSize(o,a),this.compRT[0].setSize(o,a),this.compRT[1].setSize(o,a),this.uniforms.uRes.value.set(o,a),this.renderer.setSize(n,i,!1)}getSize(){return{w:this.lowW,h:this.lowH}}render(e,t,n){let i=this.renderer;i.setRenderTarget(this.sceneRT),i.clear(),i.render(e,t);let r=1-this.cur,o=this.uniforms;o.tHist.value=this.compRT[this.cur].texture,o.uTime.value=n.time,o.uChroma.value=n.chroma,o.uBlur.value.set(n.blurX,n.blurY),o.uRadial.value=n.radial,o.uTrail.value=n.trail,o.uDanger.value=n.danger||0,o.uChase.value=n.chase||0,o.uHeart.value=n.heart||0,o.uExhaust.value=n.exhaust,o.uFlash.value=n.flash,o.uBuff.value=n.buff,o.uGlitch.value=n.glitch,o.uWhite.value=n.white,o.uBlack.value=n.black,o.uPower.value=n.power,o.uExposure.value=n.exposure,o.uTaps.value=this.taps,this.quadMesh.material=this.compMat,i.setRenderTarget(this.compRT[r]),i.render(this.quadScene,this.quadCam),this.blitMat.uniforms.tComp.value=this.compRT[r].texture,this.quadMesh.material=this.blitMat,i.setRenderTarget(null),i.render(this.quadScene,this.quadCam),this.cur=r}resetHistory(){let e=this.renderer,t=e.getRenderTarget();for(let n of this.compRT)e.setRenderTarget(n),e.setClearColor(0,1),e.clear();e.setRenderTarget(t)}};var ar=class s extends J{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new zt;let n=this,i=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Gn,u=new N,f=new N,p=new N,g=new We,y=new N(0,0,-1),m=new gt,d=new N,x=new N,_=new gt,M=new We,T=this.camera,E=new pn(r,o,{samples:c,type:ns}),w=new xn({name:l.name!==void 0?l.name:"unspecified",uniforms:nr.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=E.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(I,b,A){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(A.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),d.subVectors(f,p),d.dot(u)>0)return;d.reflect(u).negate(),d.add(f),g.extractRotation(A.matrixWorld),y.set(0,0,-1),y.applyMatrix4(g),y.add(p),x.subVectors(f,y),x.reflect(u).negate(),x.add(f),T.position.copy(d),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(u),T.lookAt(x),T.far=A.far,T.updateMatrixWorld(),T.projectionMatrix.copy(A.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(T.projectionMatrix),M.multiply(T.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(T.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let z=T.projectionMatrix;_.x=(Math.sign(m.x)+z.elements[8])/z.elements[0],_.y=(Math.sign(m.y)+z.elements[9])/z.elements[5],_.z=-1,_.w=(1+z.elements[10])/z.elements[14],m.multiplyScalar(2/m.dot(_)),z.elements[2]=m.x,z.elements[6]=m.y,z.elements[10]=m.z+1-a,z.elements[14]=m.w,n.visible=!1;let X=I.getRenderTarget(),ee=I.xr.enabled,L=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(E),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(b,T),I.xr.enabled=ee,I.shadowMap.autoUpdate=L,I.setRenderTarget(X);let G=A.viewport;G!==void 0&&I.state.viewport(G),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};ar.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ki=typeof window<"u"&&typeof navigator<"u"&&(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>0);function ut(s,e,t){let n=new We,i=new Sn,r=new Ys,o=new N,a=new N,l=e.map(u=>{let f=u.geo;return r.set(u.rx||0,u.ry||0,u.rz||0),i.setFromEuler(r),o.set(u.x||0,u.y||0,u.z||0),a.set(u.sx||1,u.sy||1,u.sz||1),n.compose(o,i,a),f.applyMatrix4(n),f}),c=l.length===1?l[0]:Wc(l,!1);if(l.length>1)for(let u of l)u.dispose();let h=new J(c,t);return s.add(h),h}function fv(s,e,t){let n=s.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)*e,n.getY(i)*t);return s}function dt(s,e,t=1,n=1){let i=new we(s,e);return fv(i,s/t,e/n)}function _n(s,e,t,n=1){let i=new V(s,e,t),r=i.attributes.uv,o=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]];for(let a=0;a<6;a++){let[l,c]=o[a];for(let h=0;h<4;h++){let u=a*4+h;r.setXY(u,r.getX(u)*l/n,r.getY(u)*c/n)}}return i}function It(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e;let i=n.getContext("2d");t(i,s,e);let r=new In(n);r.colorSpace=ft,r.anisotropy=4;let o=a=>(a&a-1)===0;return(!o(s)||!o(e))&&(r.generateMipmaps=!1,r.minFilter=Pt),r}var lt='"Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic","Hiragino Sans",sans-serif';function wd(s){let e=s|0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bd(s,e){let t=e==="green",n=t?"#3dff8a":"#ff3b30",i=t?"#04140b":"#1c0505";return It(512,160,(r,o,a)=>{r.fillStyle=i,r.fillRect(0,0,o,a),r.fillStyle=n,r.fillRect(0,0,o,10),r.fillRect(0,a-10,o,10),r.beginPath(),r.arc(84,80,52,0,6.3),r.fillStyle=n,r.fill(),r.fillStyle=i,r.font=`900 66px ${lt}`,r.textAlign="center",r.textBaseline="middle",r.fillText(String(s),84,84),r.fillStyle=n,r.textAlign="left",r.font=`900 50px ${lt}`,r.fillText(e==="red"?"\u51FA\u53E3 \u5C01\u9396":"\u51FA\u53E3  EXIT",158,56),r.fillStyle="#ffffff",r.font=`700 42px ${lt}`,r.fillText(e==="red"?`${s}\uBC88 \uCD9C\uAD6C \uBD09\uC1C4`:`${s}\uBC88 \uCD9C\uAD6C`,158,112)})}function dv(){return It(1024,220,(s,e,t)=>{s.fillStyle="#0c1630",s.fillRect(0,0,e,t),s.fillStyle="#1fa85c",s.fillRect(0,t-44,e,22),s.fillStyle="#ffd54a",s.fillRect(0,t-22,e,8),s.fillStyle="#ffffff",s.textAlign="left",s.textBaseline="middle",s.font=`900 78px ${lt}`,s.fillText("\uC544\uC624\uBC14\uC5ED",48,86),s.font=`700 44px ${lt}`,s.fillStyle="#dfe8ff",s.fillText("\u9752\u8449\u99C5  AOBA STATION",420,78),s.font=`600 32px ${lt}`,s.fillStyle="#9fb4d8",s.fillText("M-12  \xB7  SUBWAY LINE",48,152)})}function pv(s,e){return It(1024,150,(t,n,i)=>{t.fillStyle="#101418",t.fillRect(0,0,n,i),t.strokeStyle="#2c343c",t.lineWidth=6,t.strokeRect(3,3,n-6,i-6),t.fillStyle="#f5f5f0",t.textAlign="center",t.textBaseline="middle",t.font=`800 54px ${lt}`,t.fillText(s,n/2,56),t.fillStyle="#a9c7e8",t.font=`600 34px ${lt}`,t.fillText(e,n/2,112)})}function mv(){return It(256,256,(s,e)=>{s.clearRect(0,0,e,e),s.beginPath(),s.arc(128,128,120,0,6.3),s.fillStyle="#e9e7df",s.fill(),s.lineWidth=10,s.strokeStyle="#15181c",s.stroke(),s.fillStyle="#15181c";for(let n=0;n<12;n++){let i=n/12*Math.PI*2;s.beginPath(),s.arc(128+Math.sin(i)*98,128-Math.cos(i)*98,n%3===0?8:4,0,6.3),s.fill()}let t=(n,i,r)=>{s.save(),s.translate(128,128),s.rotate(n),s.beginPath(),s.moveTo(0,14),s.lineTo(0,-i),s.lineWidth=r,s.lineCap="round",s.strokeStyle="#15181c",s.stroke(),s.restore()};t(.28/12*Math.PI*2,58,10),t(17/60*Math.PI*2,88,6),s.beginPath(),s.arc(128,128,9,0,6.3),s.fillStyle="#b32020",s.fill()})}function Eh(s){return It(128,128,(e,t)=>{let n=e.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,s),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,t,t)})}function vh(){let s=It(256,64,(e,t,n)=>{e.fillStyle="#16140c",e.fillRect(0,0,t,n),e.fillStyle="#d9b21c";for(let i=-64;i<t+64;i+=48)e.beginPath(),e.moveTo(i,n),e.lineTo(i+24,n),e.lineTo(i+24+32,0),e.lineTo(i+32,0),e.closePath(),e.fill();for(let i=0;i<160;i++)e.fillStyle=`rgba(10,10,8,${.15+Math.random()*.35})`,e.fillRect(Math.random()*t,Math.random()*n,2+Math.random()*6,1+Math.random()*3)});return s.wrapS=s.wrapT=Pn,s}function Ad(){let s=wd(20040817),e=It(1024,256,(t,n,i)=>{let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"#070a0f"),r.addColorStop(.5,"#10161d"),r.addColorStop(1,"#05070a"),t.fillStyle=r,t.fillRect(0,0,n,i);for(let l=0;l<4;l++){let c=l*256+52,h=t.createLinearGradient(c-40,0,c+70,0);h.addColorStop(0,"rgba(60,68,78,0)"),h.addColorStop(.5,"rgba(105,116,128,0.55)"),h.addColorStop(1,"rgba(30,36,44,0)"),t.fillStyle=h,t.fillRect(c-40,0,110,i),t.fillStyle="rgba(170,184,196,0.28)",t.fillRect(c+4,20,4,i-40)}for(let l=0;l<5;l++)t.fillStyle=`rgba(${70+l*16},${78+l*16},${86+l*16},0.65)`,t.fillRect(0,14+l*8,n,2+l%2);for(let l=0;l<90;l++){let c=24+s()*(i-60),h=90+s()*260,u=s()*n,f=.04+s()*.12,p=t.createLinearGradient(u,0,u+h,0);p.addColorStop(0,"rgba(190,205,220,0)"),p.addColorStop(.7,`rgba(190,205,220,${f})`),p.addColorStop(1,"rgba(190,205,220,0)"),t.fillStyle=p,t.fillRect(u,c,h,1+s()*2)}let o=(l,c,h,u,f,p)=>{for(let g of[0,-n,n]){let y=t.createLinearGradient(l+g-h,0,l+g+h*.35,0);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(.78,f.replace("A",String(p))),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.fillRect(l+g-h,c,h*1.35,u);let m=t.createRadialGradient(l+g,c+u/2,1,l+g,c+u/2,u*5);m.addColorStop(0,f.replace("A",String(p))),m.addColorStop(.4,f.replace("A",String(p*.45))),m.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=m,t.fillRect(l+g-u*5,c+u/2-u*5,u*10,u*10)}};for(let l=0;l<9;l++)o(Math.floor(s()*n),20+s()*56,110+s()*150,7+s()*8,s()>.35?"rgba(205,224,242,A)":"rgba(255,214,150,A)",.95);for(let l=0;l<4;l++)o(Math.floor(s()*n),150+s()*44,70+s()*80,8,"rgba(255,186,120,A)",.55);o(420,68,130,12,"rgba(255,70,50,A)",1);let a=t.createLinearGradient(0,0,n,0);a.addColorStop(0,"rgba(150,160,170,0.08)"),a.addColorStop(.5,"rgba(205,216,228,0.6)"),a.addColorStop(1,"rgba(150,160,170,0.08)"),t.fillStyle=a,t.fillRect(0,220,n,3),t.fillStyle="rgba(140,150,162,0.28)",t.fillRect(0,238,n,4)});return e.wrapS=Pn,e.wrapT=dn,e}var Mh=[{name:"COLA",c1:"#c81f1f",c2:"#f4f4f0",fg:"#ffffff"},{name:"METRIC",c1:"#e9e4d2",c2:"#b32020",fg:"#1c1c1c"},{name:"\u7DD1\u8336",c1:"#2f7a3c",c2:"#d6e9b8",fg:"#f4f4e6"},{name:"COFFEE",c1:"#2a1a12",c2:"#c9a15a",fg:"#f4e2b8"},{name:"AQUA",c1:"#1f6fc8",c2:"#d9f0ff",fg:"#ffffff"},{name:"ENERGY",c1:"#c8b21c",c2:"#191919",fg:"#ffffff"},{name:"ORANGE",c1:"#e07a1a",c2:"#ffe7b8",fg:"#ffffff"},{name:"CIDER",c1:"#1f9a8a",c2:"#eaf6f0",fg:"#ffffff"}];function Rd(s){let e=Mh[s%Mh.length];return It(128,128,(t,n,i)=>{t.fillStyle=e.c1,t.fillRect(0,0,n,i),t.fillStyle=e.c2,t.fillRect(0,14,n,12),t.fillRect(0,i-22,n,10),t.fillStyle="#c4c8cc",t.fillRect(0,0,n,12),t.fillRect(0,i-12,n,12),t.fillStyle="rgba(0,0,0,0.22)",t.fillRect(0,11,n,2),t.fillRect(0,i-14,n,2),t.fillStyle=e.c1,t.fillRect(n*.42,18,n*.16,i-40),t.fillStyle=e.fg,t.textAlign="center",t.textBaseline="middle",t.font=`900 ${e.name.length>5?19:25}px ${lt}`,t.save(),t.translate(n/2,i/2),t.rotate(-Math.PI/2),t.fillText(e.name,0,0),t.restore(),t.fillStyle="rgba(255,255,255,0.22)",t.fillRect(10,12,9,i-24),t.fillStyle="rgba(0,0,0,0.2)",t.fillRect(n-16,12,16,i-24)})}function gv(){let s=wd(1200);return It(1024,512,(e,t,n)=>{e.fillStyle="#eceae2",e.fillRect(0,0,t,n),e.fillStyle="#0f1a2c",e.fillRect(0,0,t,84),e.fillStyle="#ffffff",e.font=`900 40px ${lt}`,e.textAlign="left",e.textBaseline="middle",e.fillText("\uB178\uC120\uB3C4  ROUTE MAP",28,44),e.font=`700 22px ${lt}`,e.fillStyle="#9fc0e8",e.fillText("\uC544\uC624\uBC14 \uC2DC\uC601 \uC9C0\uD558\uCCA0  \xB7  AOBA MUNICIPAL SUBWAY",400,46);let i=[{col:"#1f9a5c",pts:[[70,150],[250,150],[330,230],[560,230],[650,310],[940,310]]},{col:"#c83030",pts:[[90,400],[220,400],[300,320],[520,320],[600,230],[860,230],[940,150]]},{col:"#2860c8",pts:[[88,250],[330,250],[420,170],[700,170],[780,250],[950,250]]},{col:"#d3901c",pts:[[160,460],[330,460],[420,370],[640,370],[720,430],[930,430]]}];for(let r of i){e.strokeStyle=r.col,e.lineWidth=9,e.lineJoin="round",e.lineCap="round",e.beginPath(),r.pts.forEach(([o,a],l)=>l?e.lineTo(o,a):e.moveTo(o,a)),e.stroke();for(let[o,a]of r.pts)e.fillStyle="#ffffff",e.beginPath(),e.arc(o,a,9,0,6.3),e.fill(),e.strokeStyle=r.col,e.lineWidth=4,e.stroke(),e.fillStyle="#1b1b1b",e.font=`600 15px ${lt}`,e.textAlign="center",e.fillText(["\uC544\uC624\uBC14","\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uBBF8\uB098\uBBF8","\uCD94\uC624"][Math.floor(s()*8)],o,a-18)}e.fillStyle="#c83030",e.beginPath(),e.arc(560,230,17,0,6.3),e.fill(),e.fillStyle="#191919",e.font=`900 24px ${lt}`,e.textAlign="left",e.fillText("\u2190 \uD604\uC7AC \uC704\uCE58  \uC544\uC624\uBC14\uC5ED (Aoba)",590,262),e.strokeStyle="#b9b6ac",e.lineWidth=3,e.strokeRect(8,8,t-16,n-16)})}function yv(s){let e=["\u304D\u3063\u3077 \u5238\u58F2\u6A5F","\u5B9A\u671F\u5238 \u3046\u308A\u3070","\u30C1\u30E3\u30FC\u30B8 Charges"];return It(256,384,(t,n,i)=>{t.fillStyle=s===1?"#1c2b48":"#1a2a3a",t.fillRect(0,0,n,i),t.fillStyle="#0b1622",t.fillRect(18,20,n-36,150),t.fillStyle="#79c8e8",t.font=`800 20px ${lt}`,t.textAlign="center",t.textBaseline="top",t.fillText(e[s],n/2,30);for(let r=0;r<4;r++)t.strokeStyle=["#3dff8a","#ff8a5a","#5aa8ff","#ffd24a"][r],t.lineWidth=3,t.beginPath(),t.moveTo(32,78+r*18),t.lineTo(n-32,64+r*22),t.stroke();t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(18,20,n-36,60);for(let r=0;r<3;r++)for(let o=0;o<3;o++)t.fillStyle="#26405c",t.fillRect(20+o*76,188+r*44,64,34),t.fillStyle="#cfe3f2",t.font="700 16px Consolas,monospace",t.textAlign="center",t.fillText(["\xA5130","\xA5210","\xA5320","\xA5160","\xA5260","\xA5380","\xA5200","\xA5300","\xA5450"][r*3+o],52+o*76,198+r*44);t.fillStyle="#0a0f16",t.fillRect(26,336,86,26),t.fillStyle="#ff9a4a",t.font="700 16px Consolas,monospace",t.textAlign="center",t.textBaseline="middle",t.fillText("\xA5 000",69,350),t.fillStyle="#9aa3ad",t.fillRect(178,330,48,8),t.fillStyle="#111",t.fillRect(180,340,44,4),t.strokeStyle="rgba(180,220,240,0.35)",t.lineWidth=2,t.strokeRect(6,6,n-12,i-12)})}function xv(s,e,t){return It(512,128,(n,i,r)=>{n.fillStyle="#15171a",n.fillRect(0,0,i,r),n.strokeStyle=t||"#6b7a84",n.lineWidth=5,n.strokeRect(4,4,i-8,r-8),n.fillStyle="#e8e6de",n.font=`900 50px ${lt}`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,i/2,46),n.fillStyle=t||"#9fb0ba",n.font=`600 26px ${lt}`,n.fillText(e,i/2,98)})}function _v(){return It(512,256,(s,e,t)=>{s.clearRect(0,0,e,t),s.strokeStyle="rgba(228,226,214,0.72)",s.lineWidth=5,s.lineCap="round",s.lineJoin="round",s.font=`900 92px ${lt}`,s.fillStyle="rgba(228,226,214,0.72)",s.save(),s.translate(52,130),s.rotate(-.1),s.fillText("\u5E30\u308C",0,0),s.restore(),s.font=`900 52px ${lt}`,s.save(),s.translate(232,196),s.rotate(-.06),s.fillText("HELP ME",0,0),s.restore(),s.beginPath(),s.moveTo(390,66),s.lineTo(462,96),s.lineTo(394,122),s.stroke();for(let n=0;n<5;n++)s.beginPath(),s.moveTo(60+n*24,188),s.lineTo(70+n*24,232),s.stroke();s.beginPath(),s.moveTo(46,218),s.lineTo(190,198),s.stroke(),s.fillStyle="rgba(140,20,16,0.35)";for(let n=0;n<7;n++)s.fillRect(250+n*16,128+n*9,6,70-n*7)})}function vv(){return It(256,384,(s,e,t)=>{s.fillStyle="#d8b21c",s.fillRect(0,0,e,t),s.fillStyle="#17150d",s.fillRect(0,0,e,62),s.fillStyle="#d8b21c",s.font=`900 32px ${lt}`,s.textAlign="center",s.textBaseline="middle",s.fillText("CAUTION",e/2,32),s.strokeStyle="#17150d",s.lineWidth=12,s.lineCap="round",s.beginPath(),s.arc(140,122,17,0,6.3),s.fillStyle="#17150d",s.fill(),s.beginPath(),s.moveTo(134,146),s.lineTo(112,208),s.lineTo(150,236),s.stroke(),s.beginPath(),s.moveTo(130,164),s.lineTo(182,168),s.moveTo(126,176),s.lineTo(78,196),s.stroke(),s.beginPath(),s.moveTo(112,210),s.lineTo(72,252),s.stroke(),s.fillStyle="#17150d",s.font=`900 44px ${lt}`,s.fillText("\u8DB3\u5143\u6CE8\u610F",e/2,302),s.font=`700 22px ${lt}`,s.fillText("WET FLOOR \xB7 \uBBF8\uB044\uB7FC \uC8FC\uC758",e/2,344)})}function Mv(){return It(512,384,(s,e,t)=>{s.fillStyle="#e9e7df",s.fillRect(0,0,e,t),s.fillStyle="#172230",s.fillRect(0,0,e,60),s.fillStyle="#ffffff",s.font=`800 26px ${lt}`,s.textAlign="left",s.textBaseline="middle",s.fillText("\u6642\u523B\u8868  TIMETABLE \xB7 \uC544\uC624\uBC14\uC5ED",18,31),s.fillStyle="#1f9a5c",s.fillRect(0,60,e,6);let n=["17","18","19","20","21","22","23","00"];for(let i=0;i<n.length;i++){let r=92+i*32;s.fillStyle=i===7?"#a02a22":"#333a42",s.font="700 20px monospace",s.textAlign="left",s.fillText(n[i],20,r),s.fillStyle=i===7?"#a02a22":"#3c444c",s.font="600 17px monospace",s.fillText(i===7?"17":["06 19 31 44 52","04 18 29 41 55","03 17 28 39 51","05 20 34 47 58","06 21 36 49 57","02 16 30 45 54","01 15 28 43 56"][i],70,r),s.fillStyle="rgba(60,70,80,0.25)",s.fillRect(16,r+17,e-32,1)}s.fillStyle="#a02a22",s.font=`800 19px ${lt}`,s.textAlign="left",s.fillText("\u203B 00:17 \uCD5C\uC885 \uC5F4\uCC28 \u2014 \uC774\uD6C4 \uC6B4\uD589 \uC5C6\uC74C",18,t-22)})}var Ra={name:"WetFloorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uTileUv:{value:new pe(25,28/2.4)}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    varying vec3 vWorld;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vPlaneUv = uv;
      vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    precision highp float;
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    varying vec3 vWorld;

    float hash(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.7); return fract(p.x * p.y); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; }
      return s;
    }

    void main() {
      vec2 wp = vWorld.xz;
      // puddle mask \u2014 large damp patches + fine wet film
      float big = fbm(wp * 0.13 + vec2(3.1, 7.3));
      float wet = smoothstep(0.38, 0.66, big);
      float film = 0.35 + 0.25 * vnoise(wp * 0.9);
      float wetness = clamp(wet + film * 0.5, 0.0, 1.0);

      // reflection with subtle ripple distortion (stronger inside puddles)
      vec2 ruv = vUv.xy / vUv.w;
      float rip = (0.0012 + 0.0022 * wetness);
      ruv.x += (sin(wp.y * 2.1 + uTime * 0.8) + sin(wp.x * 1.3 - uTime * 0.5)) * rip;
      ruv.y += (cos(wp.x * 1.8 + uTime * 0.6) + sin((wp.x + wp.y) * 1.1 + uTime * 0.4)) * rip * 0.8;
      vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.002, 0.998)).rgb;

      // dark wet concrete base so the floor never reads as a pure mirror
      vec3 base = vec3(0.035, 0.040, 0.046) * (0.65 + 0.35 * vnoise(wp * 2.2));
      // reflection strength: puddles mirror strongly, damp film softly
      float k = mix(0.16, 0.78, wet) * (0.55 + 0.45 * wetness);
      vec3 col = base + refl * color * k;

      // faint fluorescent shimmer band across the puddles
      float shimmer = smoothstep(0.72, 0.98, wet) * 0.05 * (0.5 + 0.5 * sin(wp.x * 3.0 + uTime * 1.3));
      col += vec3(0.7, 0.78, 0.85) * shimmer;

      gl_FragColor = vec4(col, 1.0);
    }`},Ca={name:"DirtyMirrorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vPlaneUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    precision highp float;
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    varying vec4 vUv;
    varying vec2 vPlaneUv;
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main() {
      vec2 uv = vUv.xy / vUv.w;
      uv.x += sin(uv.y * 90.0 + uTime * 0.7) * 0.0005;
      uv.y += sin(uv.x * 70.0 - uTime * 0.5) * 0.0004;
      vec3 refl = texture2D(tDiffuse, clamp(uv, 0.002, 0.998)).rgb;
      vec3 col = refl * color * 1.18;
      // water spots & grime
      float spots = hash(floor(vPlaneUv * vec2(130.0, 58.0))) * 0.55 + hash(floor(vPlaneUv * vec2(26.0, 12.0))) * 0.45;
      float grime = smoothstep(0.66, 0.94, spots);
      col = mix(col, col * 0.6 + vec3(0.012), grime * 0.22);
      // darker, stained edges
      float ex = smoothstep(0.0, 0.05, vPlaneUv.x) * smoothstep(0.0, 0.05, 1.0 - vPlaneUv.x);
      float ey = smoothstep(0.0, 0.10, vPlaneUv.y) * smoothstep(0.0, 0.10, 1.0 - vPlaneUv.y);
      col *= mix(0.72, 1.0, ex * ey);
      gl_FragColor = vec4(col, 1.0);
    }`};function Cd(s,e,t,n){let i={colliders:[],lamps:[],vending:[],exits:[],waypoints:[],graph:[],phoneBooths:[],hideSpots:[],gatedLights:[],restroom:{minX:-29.9,maxX:-21.2,minZ:30.2,maxZ:43},mirror:null,wetFloor:null,tunnel:null,trainDoor:null,doorCollider:null,stationSignMat:null,proxy:null,monitorMats:[],exitPortalMats:[]},r=(d,x,_,M,T,E,w)=>{let I={minX:d,maxX:x,minY:_,maxY:M,minZ:T,maxZ:E,enabled:!0,tag:w||""};return i.colliders.push(I),I},o=(d,x={})=>{let _=new de({map:e.tex[d].diff,normalMap:e.tex[d].nor,roughnessMap:e.tex[d].rough,color:x.color!==void 0?x.color:16777215,roughness:x.roughness!==void 0?x.roughness:1,metalness:x.metalness!==void 0?x.metalness:.04,normalScale:new pe(x.normalScale||1,x.normalScale||1),side:x.side!==void 0?x.side:Tn});return x.env&&n&&(_.envMap=n,_.envMapIntensity=x.env),_},a={floorConcourse:o("concourse_floor",{color:12171442,roughness:.9}),floorPlatform:o("platform_wall",{color:10263446,roughness:.62,metalness:.18,normalScale:1.2}),wallWhite:o("wall_white_tiles",{color:13223614,roughness:.72}),wallWainscot:o("restroom_tiles",{color:5133660,roughness:.55,metalness:.1}),restroomTile:o("restroom_tiles",{color:10133668,roughness:.6}),tactile:o("tactile_tiles",{color:15909430,roughness:.8}),ceiling:o("ceiling",{color:9407880,roughness:1}),ceilingDark:o("ceiling",{color:4869198,roughness:1}),concrete:o("concrete_wall",{color:9079172,roughness:1}),concreteDark:o("concrete_wall",{color:4145216,roughness:1}),metal:o("metal_plate",{color:10660013,roughness:.42,metalness:.86,env:.9}),metalDark:o("metal_plate",{color:3356733,roughness:.46,metalness:.78,env:.7}),metalGreen:o("metal_plate",{color:2917472,roughness:.45,metalness:.6,env:.7}),rust:o("rust_metal",{color:9337446,roughness:.95,metalness:.3}),rustDark:o("rust_metal",{color:5523002,roughness:.95,metalness:.3}),shutter:o("shutter",{color:9212566,roughness:.5,metalness:.6,env:.6}),shutterRust:o("shutter",{color:8019016,roughness:.8,metalness:.35}),seat:o("moquette",{color:2849372,roughness:.96,metalness:0,normalScale:1.7}),seatRed:o("moquette",{color:10107452,roughness:.96,metalness:0,normalScale:1.7}),moquette:o("moquette",{color:2780760,roughness:.96,metalness:0,normalScale:1.8}),moquetteRed:o("moquette",{color:9385016,roughness:.96,metalness:0,normalScale:1.8}),tunnelWet:o("tunnel_wet",{color:10135198,roughness:.62,metalness:.14,normalScale:1.35}),pillarMetal:o("metal_plate",{color:10134184,roughness:.3,metalness:.9,env:.95,normalScale:.7}),trainBody:o("metal_plate",{color:13094354,roughness:.3,metalness:.88,env:.95}),trainFloor:new de({color:2303787,roughness:.45,metalness:.25}),trainCeil:new de({color:13356496,roughness:.7,metalness:.05}),trainPanel:new de({color:10133155,roughness:.55,metalness:.15}),dark:new de({color:395016,roughness:1}),glass:new de({color:11064028,transparent:!0,opacity:.13,roughness:.05,metalness:.2,side:Ot,depthWrite:!1}),trainGlass:new de({color:793126,roughness:.15,metalness:.5,emissive:660768,emissiveIntensity:.6}),white:new de({color:14474712,roughness:.45,metalness:.05}),yellowLine:new de({color:14199068,roughness:.8}),ceramic:new de({color:15000802,roughness:.2,metalness:.02}),redPaint:new de({color:10691102,roughness:.55,metalness:.2}),frame:new de({color:1579807,roughness:.5,metalness:.55}),greenPaint:new de({color:2055750,roughness:.55,metalness:.3}),puddle:new de({color:329482,roughness:.05,metalness:.9,transparent:!0,opacity:.55})},l=(d,x,_,M,T,E=0,w=0,I=0,b=s)=>{let A=new J(d,x);return A.position.set(_,M,T),A.rotation.set(E,w,I),b.add(A),A},c=d=>new je({map:d,toneMapped:!1,side:Ot});l(dt(88,8,2,2),a.floorPlatform,0,0,4,-Math.PI/2),l(dt(88,.7,.7,.7),a.tactile,0,.013,.85,-Math.PI/2),l(dt(88,.14,.14,.14),a.yellowLine,0,.016,.3,-Math.PI/2);for(let[d,x,_,M,T]of[[-12.5,3.3,2.6,1.4,.3],[6.5,5.2,3.2,1.6,-.2],[18.5,2.9,2.2,1.2,.1],[-24,5.4,2,1.1,-.4],[-37.5,4.8,2.8,1.5,-.3],[36.2,3.4,2.4,1.3,.2],[41,5.6,1.8,1,.1]])l(new yi(1,20),a.puddle,d,.018,x,-Math.PI/2,0,T).scale.set(_/2,M/2,1);l(dt(88,8,2.4,2.4),a.ceiling,0,5,4,Math.PI/2),ut(s,(()=>{let d=[];for(let x=-42;x<=42;x+=6)d.push({geo:new V(.28,.34,8),x,y:4.8,z:4});return d})(),a.concreteDark);for(let[d,x,_,M]of[[7.25,4.84,.075,a.rust],[6.85,4.86,.05,a.metalDark],[6.5,4.84,.11,a.rustDark],[2.2,4.86,.05,a.metalDark]])l(new Ue(_,_,87,10),M,0,x,d,0,0,Math.PI/2);ut(s,(()=>{let d=[];for(let x=-40;x<=40;x+=4)d.push({geo:new V(.06,.24,.24),x,y:4.9,z:7.25}),d.push({geo:new V(.06,.3,.3),x,y:4.9,z:6.5});return d})(),a.metalDark);let h=[[-44,-27.5],[-20,20],[27.5,44]];for(let[d,x]of h){let _=x-d,M=(d+x)/2;l(dt(_,5,2.2,2.2),a.wallWhite,M,2.5,7.94,0,Math.PI),l(dt(_,1.05,1.6,1.05),a.wallWainscot,M,.53,7.92,0,Math.PI),l(new V(_,.06,.05),a.metalDark,M,1.07,7.91),r(d,x,0,5,7.76,8.2)}l(dt(8,5,2.4,2.4),a.tunnelWet,-43.94,2.5,4,0,Math.PI/2),l(dt(8,5,2.4,2.4),a.tunnelWet,43.94,2.5,4,0,-Math.PI/2),r(-44.4,-43.9,0,5,0,8),r(43.9,44.4,0,5,0,8),r(-44,-14.5,0,5,-.6,-.05,"edge"),r(14.5,44,0,5,-.6,-.05,"edge"),l(dt(88,4.6,2.4,2.4),a.concreteDark,0,-1.15,-2.25,-Math.PI/2),l(dt(88,4.6,2.4,2.4),a.dark,0,5,-2.25,Math.PI/2),l(dt(88,6.4,3.2,3.2),a.tunnelWet,0,1.9,-4.5,0,0);for(let d of[-1.05,-2.35])l(new V(87,.14,.1),a.metalDark,0,-.86,d);for(let d=0;d<44;d++)l(new V(3.2,.1,.24),a.concreteDark,-43+d*2,-1.06,-1.7);Iv(s,a,i,l,r),t?bv(s,a,e,i,t,l,r,dt,_n,c):Tv(s,a,e,i,l,r,dt,_n,c),Td(s,a,i,l,r,dt,_n,-23.75),Td(s,a,i,l,r,dt,_n,23.75),l(dt(60,28,2.4,2.4),a.floorConcourse,0,4.985,30,-Math.PI/2),Ev(s,e,i);let u=l(dt(60,28,2.4,2.4),new de({map:e.tex.concourse_floor.diff,normalMap:e.tex.concourse_floor.nor,roughnessMap:e.tex.concourse_floor.rough,color:9607328,roughness:.42,metalness:.3,transparent:!0,opacity:.6,depthWrite:!1}),0,5.012,30,-Math.PI/2);u.renderOrder=1,l(dt(60,28,2.4,2.4),a.ceilingDark,0,10.2,30,Math.PI/2),l(dt(7.6,8,2.4,2.4),a.ceilingDark,-23.75,10.2,12,Math.PI/2),l(dt(7.6,8,2.4,2.4),a.ceilingDark,23.75,10.2,12,Math.PI/2),ut(s,[...[-24,-12,0,12,24].map(d=>({geo:new V(.35,.4,28),x:d,y:10,z:30})),...[20,29,38].map(d=>({geo:new V(60,.32,.35),x:0,y:10.02,z:d}))],a.concreteDark);for(let[d,x]of[[-30,-27.5],[-20,20],[27.5,30]]){let _=x-d,M=(d+x)/2;l(dt(_,5.2,2.2,2.2),a.wallWhite,M,7.6,16.06),l(dt(_,1.25,1.6,1.25),a.wallWainscot,M,5.62,16.04),l(new V(_,.07,.06),a.metalDark,M,6.26,16.02),r(d,x,5,10.2,15.8,16.25)}for(let[d,x]of[[-30,-15],[-11,-2],[2,11],[15,30]]){let _=x-d,M=(d+x)/2;l(dt(_,5.2,2.2,2.2),a.wallWhite,M,7.6,43.94,0,Math.PI),l(dt(_,1.25,1.6,1.25),a.wallWainscot,M,5.62,43.92,0,Math.PI),l(new V(_,.07,.06),a.metalDark,M,6.26,43.9),r(d,x,5,10.2,43.75,44.2)}for(let[d,x]of[[16,22],[26,44]]){let _=x-d,M=(d+x)/2;l(dt(_,5.2,2.2,2.2),a.wallWhite,-29.94,7.6,M,0,Math.PI/2),l(dt(_,1.25,1.6,1.25),a.wallWainscot,-29.92,5.62,M,0,Math.PI/2),l(new V(.06,.07,_),a.metalDark,-29.9,6.26,M),r(-30.2,-29.75,5,10.2,d,x)}for(let[d,x]of[[30,32],[36,44]]){let _=x-d,M=(d+x)/2;l(dt(_,5.2,2.2,2.2),a.wallWhite,29.94,7.6,M,0,-Math.PI/2),l(dt(_,1.25,1.6,1.25),a.wallWainscot,29.92,5.62,M,0,-Math.PI/2),l(new V(.06,.07,_),a.metalDark,29.9,6.26,M),r(29.75,30.2,5,10.2,d,x)}let f=(d,x,_,M)=>l(new Ue(_,_,59.4,10),M,0,x,d,0,0,Math.PI/2);f(16.55,9.8,.085,a.rust),f(16.95,9.86,.055,a.metalDark),f(17.35,9.84,.05,a.metal),f(17.75,9.82,.12,a.rustDark),f(43.4,9.8,.09,a.rustDark),f(42.95,9.86,.055,a.metal),f(42.55,9.84,.045,a.redPaint);let p=(d,x,_,M)=>l(new Ue(_,_,27.4,10),M,d,x,30,Math.PI/2,0,0);p(-28.9,9.84,.07,a.rust),p(28.9,9.84,.07,a.rust),p(-6.1,9.88,.05,a.metalDark),p(6.1,9.88,.05,a.metalDark);{let d=[];for(let x=-27;x<=27;x+=4.5)d.push({geo:new V(.07,.3,.7),x,y:9.9,z:17.15}),d.push({geo:new V(.07,.3,.55),x,y:9.9,z:42.95}),d.push({geo:new Ue(.14,.14,.07,10),x:x+1.7,y:9.82,z:17.75,rz:Math.PI/2}),d.push({geo:new V(.04,.34,.04),x:Math.max(-28,Math.min(28,Math.round(x/7)*7)),y:9.86,z:29.2});ut(s,d,a.metalDark)}l(new V(59,.06,.36),a.metalDark,0,9.72,29.2);let g=new de({map:vh(),roughness:.7,metalness:.15});for(let d of[-18,-11.5,11.5,18])for(let x of[24,35])l(_n(.9,4.1,.9,1.4),a.pillarMetal,d,8.15,x),l(new V(.94,.72,.94),g,d,5.52,x),l(_n(1,.95,1,1.4),a.metalDark,d,6.38,x),l(_n(1.08,.26,1.08,1),a.metalDark,d,5.13,x),l(_n(1.08,.24,1.08,1),a.metalDark,d,10.02,x),l(_n(.94,.22,.94,1),a.metalDark,d,8.2,x),r(d-.5,d+.5,5,10.2,x-.5,x+.5);Sv(s,a,e,i,l,r,dt,_n,c,_v),Dv(s,a,e,i,l,r,dt,_n,c);let y=[{id:1,axis:"x",dir:-1,c:24,guard:{x:-32.6,z:24,yaw:Math.PI/2}},{id:2,axis:"z",dir:1,c:-13,guard:{x:-13,z:46,yaw:Math.PI}},{id:3,axis:"z",dir:1,c:0,guard:{x:0,z:46,yaw:Math.PI}},{id:4,axis:"z",dir:1,c:13,guard:{x:13,z:46,yaw:Math.PI}},{id:5,axis:"x",dir:1,c:34,guard:{x:32.6,z:34,yaw:-Math.PI/2}}];for(let d of y)i.exits.push(wv(s,a,i,d,l,r,dt,_n,c));let m=[{x:-11.2,y:0,z:7.58,ry:Math.PI,variant:"red"},{x:9.6,y:0,z:7.58,ry:Math.PI,variant:"blue"},{x:-15,y:5,z:16.4,ry:0,variant:"blue"},{x:14,y:5,z:16.4,ry:0,variant:"red"},{x:45.5,y:5,z:25.4,ry:-Math.PI/2,variant:"red"}];for(let d of m)i.vending.push(Cv(s,a,e,d,l,r,_n,Eh,Rd));return Pv(s,a,i,l),Lv(s,a,e,i,l,r,dt,_n,c,{stationSignTex:dv,dirSignTex:pv,clockTex:mv,hazardTex:vh,routeMapTex:gv,ticketFrontTex:yv,shutterSignTex:xv,wetFloorSignTex:vv,timetableTex:Mv}),Uv(s,i),Nv(i),i}function Ev(s,e,t){let n=new we(60,28),i={name:Ra.name,uniforms:nr.clone(Ra.uniforms),vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader},r=new ar(n,{clipBias:.004,textureWidth:ki?256:384,textureHeight:ki?144:216,color:16777215,shader:i,multisample:0});r.visible=!1,r.material.uniforms.color.value.set(14673646),r.rotation.x=-Math.PI/2,r.position.set(0,5,30),r.renderOrder=0,s.add(r),t.wetFloor=r,t.wetFloorTime=0}function bv(s,e,t,n,i,r,o,a,l,c){let h=i.scene;h.position.set(-1.55,-1.74,-1.45),h.rotation.y=Math.PI/2,h.updateMatrixWorld(!0);let g=new de({color:10466493,transparent:!0,opacity:.22,roughness:.08,metalness:.4,side:Ot,depthWrite:!1}),y=null,m=null,d=null,x=e.trainBody.envMap||null;h.traverse(P=>{if(!P.isMesh)return;let U=P.material;if(!U)return;let O=U.name||"";if(O==="glass"||U.transmission!==void 0&&U.transmission>0){P.material=g,P.renderOrder=3;return}U.side=Tn,O==="lamp"?(U.emissiveIntensity=1.8,y=U):O==="ceiling"?(U.emissiveIntensity=.95,m=U):O==="screen"?(U.emissiveIntensity=1.5,d=U):O==="beacon"||O==="red"?(U.emissiveIntensity=1.3,U.emissive.setHex(16734752)):O==="body"&&(U.color.setHex(11450304),U.metalness=.92,U.roughness=.4,x&&(U.envMap=x,U.envMapIntensity=.9),U.needsUpdate=!0)}),s.add(h),h.updateMatrixWorld(!0),r(l(17.7,.06,.42,.42),e.moquette,-1.35,.515,-2.605),r(l(17.7,.44,.06,.42),e.moquette,-1.35,.77,-2.775,-.14,0,0),r(l(8.95,.06,.42,.42),e.moquetteRed,-5.65,.515,-.345),r(l(8.95,.44,.06,.42),e.moquetteRed,-5.65,.77,-.175,.14,0,0),r(l(6.3,.06,.42,.42),e.moquetteRed,4.3,.515,-.345),r(l(6.3,.44,.06,.42),e.moquetteRed,4.3,.77,-.175,.14,0,0);let _=h.getObjectByName("door_R2b"),M=h.getObjectByName("door_R2a"),T=new tt;T.position.set(-.475,0,0);let E=new tt;E.position.set(.475,0,0),s.add(T,E),s.updateMatrixWorld(!0),_&&T.attach(_),M&&E.attach(M),n.trainDoor={left:T,right:E,open:0,target:0,openAmount:0,setOpen(P){this.target=P}},n.doorCollider=o(-.66,.66,0,2.2,-.3,.1,"trainDoor");let w=Ad(),I=new je({map:w,toneMapped:!1,color:2106410,side:Ot});n.tunnel={mat:I,speed:0,tex:w,baseColor:new Ce(2106410),doorMats:[]},n.trainScrims=[new J(new we(26,3.3),I),new J(new we(26,3.3),I)],n.trainScrims[0].position.set(-1.5,1.75,-.015),n.trainScrims[0].rotation.y=Math.PI,n.trainScrims[1].position.set(-1.5,1.75,-2.92);for(let P of n.trainScrims)P.renderOrder=1,P.visible=!1,s.add(P);n.trainStraps=[];let b=new de({color:14999762,roughness:.65,metalness:.05}),A=Wc([new Ue(.008,.008,.15,5).translate(0,-.075,0),new jr(.058,.012,5,12).translate(0,-.19,0)],!1);for(let P of[-1.05,-1.95]){let U=new J(new Ue(.02,.02,11.6,8),e.metal);U.rotation.z=Math.PI/2,U.position.set(-.8,2.06,P),s.add(U);for(let O=0;O<7;O++){let D=-4.6+O*1.45;if(Math.abs(D)<.6)continue;let B=new tt;B.position.set(D,2.05,P),B.add(new J(A,b)),s.add(B),n.trainStraps.push({pivot:B,phase:O*.9+P})}}let z=It(512,82,(P,U,O)=>{P.fillStyle="#05070a",P.fillRect(0,0,U,O),P.fillStyle="#ff9a2e",P.font=`900 36px ${lt}`,P.textAlign="center",P.textBaseline="middle",P.fillText("\u5404\u99C5\u505C\u8ECA  \u9752\u8449  \u7D42\u70B9",U/2,30),P.fillStyle="#59ff9c",P.font="700 17px monospace",P.fillText("AOBA  \u2190  LOCAL  00:17",U/2,65);for(let D=0;D<O;D+=4)P.fillStyle="rgba(0,0,0,0.35)",P.fillRect(0,D,U,1)}),X=new je({map:z,toneMapped:!1}),ee=new we(.5607,.09);for(let P of[-8,-4,0,4]){let U=new J(ee,X);U.position.set(P,1.9813,-.2334),U.rotation.y=Math.PI,s.add(U)}let L=It(128,160,(P,U,O)=>{P.fillStyle="#e8c81e",P.fillRect(0,0,U,O),P.strokeStyle="#151515",P.lineWidth=8,P.strokeRect(4,4,U-8,O-8),P.fillStyle="#151515",P.font=`900 28px ${lt}`,P.textAlign="center",P.fillText("\u30C9\u30A2",U/2,44),P.fillText("\u6CE8\u610F",U/2,80),P.font=`800 18px ${lt}`,P.fillText("\uCD9C\uC785\uBB38 \uC8FC\uC758",U/2,120),P.font="700 14px monospace",P.fillText("CAUTION",U/2,144)}),G=new je({map:L,toneMapped:!1});for(let[P,U]of[[T,.2],[E,-.2]]){let O=new J(new we(.17,.22),G);O.position.set(U,1.42,-.101),O.rotation.y=Math.PI,P.add(O)}y&&n.lamps.push({mat:y,light:null,baseIntensity:0,baseEmissive:1.8,group:"train",name:"trainLamp"}),m&&n.lamps.push({mat:m,light:null,baseIntensity:0,baseEmissive:.95,group:"train",name:"trainCeil"}),o(-11.6,-.66,0,3.4,-.3,.06,"train"),o(.66,8.5,0,3.4,-.3,.06,"train"),o(-11.6,8.5,0,3.4,-2.95,-2.62,"train"),o(-11.7,-10.35,0,3.4,-2.95,.06,"trainEnd"),o(7.15,8.6,0,3.4,-2.95,.06,"trainEnd"),o(-11.4,-.95,0,.75,-.78,-.32,"bench"),o(.95,8.2,0,.75,-.78,-.32,"bench"),o(-11.4,8.2,0,.75,-2.62,-2.16,"bench"),o(-14.5,-11.3,0,5,-.6,-.05,"edge"),o(8.25,14.5,0,5,-.6,-.05,"edge")}function Tv(s,e,t,n,i,r,o,a,l){i(o(29,3.4,2.2,2.2),e.trainBody,0,1.7,.03),i(new V(29,.22,.03),e.metalGreen,0,1.05,.06),i(new V(29,.1,.03),new de({color:14198048,roughness:.5}),0,1.25,.06),i(new V(29,.16,.035),e.dark,0,.45,.06);for(let E=-2;E<=2;E++)for(let w of[-2.4,2.4]){if(E===0)continue;let I=E*7+w,b=e.trainGlass.clone();b.side=Ot,i(new we(2.6,.95),b,I,1.95,.045)}for(let E of[-14,-7,7,14])i(new we(1.9,2.05),new de({color:13094096,roughness:.4,metalness:.5}),E,1.08,.046),i(new we(.7,.9),e.trainGlass.clone(),E-.45,1.55,.052),i(new we(.7,.9),e.trainGlass.clone(),E+.45,1.55,.052),i(new V(.04,2.05,.02),e.metalDark,E,1.08,.056);i(new V(2.05,.16,.1),e.metalDark,0,2.12,.04),i(new V(.12,2.1,.1),e.metalDark,-1,1.05,.04),i(new V(.12,2.1,.1),e.metalDark,1,1.05,.04),i(new V(29,.3,2.5),e.trainBody,0,3.55,-1.5),i(new V(29,.7,2.2),e.metalDark,0,-.35,-1.6),i(new V(.2,3.4,3),e.trainBody,-29/2,1.7,-1.5),i(new V(.2,3.4,3),e.trainBody,29/2,1.7,-1.5);let u=Ad(),f=new je({map:u,toneMapped:!1,color:2106410});n.tunnel={mat:f,speed:0,tex:u,baseColor:new Ce(2106410)};let p=new de({color:13225682,roughness:.3,metalness:.85,envMap:e.trainBody.envMap||null,envMapIntensity:.9}),g=E=>{let w=new tt,I=new J(new V(.95,2.05,.07),p);I.position.set(0,1.025,0),w.add(I);let b=new je({map:u,toneMapped:!1,color:2106410});n.tunnel.doorMats=n.tunnel.doorMats||[],n.tunnel.doorMats.push(b);let A=new J(new we(.62,.95),b);A.position.set(0,1.5,.04),w.add(A);let z=A.clone();z.position.z=-.04,z.rotation.y=Math.PI,w.add(z);let X=new J(new V(.68,1.01,.02),e.metalDark);X.position.set(0,1.5,.035),w.add(X);let ee=new J(new V(.06,2,.012),e.yellowLine);return ee.position.set(-E*.43,1.04,.042),w.add(ee),w.position.set(E*.475,0,0),s.add(w),w},y=g(-1),m=g(1);n.trainDoor={left:y,right:m,open:0,target:0,openAmount:0,setOpen(E){this.target=E}},n.doorCollider=r(-1,1,0,2.2,-.25,.08,"trainDoor");let d=3.8;i(o(d*2,2.95,1.5,1.5),e.trainFloor,0,.02,-1.5,-Math.PI/2),i(o(d*2,2.95,2,2),e.trainCeil,0,2.42,-1.5,Math.PI/2),i(new V(2.2,.1,.7),e.metalDark,0,2.36,-1.15);for(let E=0;E<6;E++)i(new V(.26,.02,.04),e.metal,-1+E*.4,2.305,-1.15);i(o(d*2-.1,2.42,2,2),e.trainPanel,0,1.21,-2.94),i(o(2.95,2.42,2,2),e.trainPanel,-3.75,1.21,-1.5,0,Math.PI/2),i(o(2.95,2.42,2,2),e.trainPanel,3.75,1.21,-1.5,0,-Math.PI/2);for(let E of[-2.25,2.25])i(new we(2.3,1),f,E,1.72,-2.9),i(new V(2.42,.07,.05),e.metalDark,E,1.19,-2.88),i(new V(2.42,.07,.05),e.metalDark,E,2.25,-2.88),i(new V(.07,1.06,.05),e.metalDark,E-1.19,1.72,-2.88),i(new V(.07,1.06,.05),e.metalDark,E+1.19,1.72,-2.88);i(o(d-.95,2.42,2,2),e.trainPanel,-(.95+d)/2,1.21,-.06,0,Math.PI),i(o(d-.95,2.42,2,2),e.trainPanel,(.95+d)/2,1.21,-.06,0,Math.PI),i(o(1.9,.37,1,1),e.trainPanel,0,2.235,-.06,0,Math.PI);for(let E of[-2.42,2.42])i(new we(1.85,1.05),f,E,1.66,-.075,0,Math.PI),i(new V(1.97,.075,.05),e.metalDark,E,1.1,-.082),i(new V(1.97,.075,.05),e.metalDark,E,2.22,-.082),i(new V(.075,1.12,.05),e.metalDark,E-.95,1.66,-.082),i(new V(.075,1.12,.05),e.metalDark,E+.95,1.66,-.082),i(new Ue(.022,.022,1.8,8),e.metal,E,1.02,-.12,0,0,Math.PI/2);i(new V(.1,2.1,.12),e.metalDark,-.98,1.05,-.05),i(new V(.1,2.1,.12),e.metalDark,.98,1.05,-.05),i(new V(2.06,.1,.12),e.metalDark,0,2.1,-.05);let x=new de({map:t.single.poster_train,roughness:.5,emissive:1381653});i(new we(1.9,.44),x,-2.25,.86,-2.91),i(new we(1.9,.44),x,2.25,.86,-2.91),i(new we(1.6,.22),l(It(512,72,(E,w,I)=>{E.fillStyle="#e9e7df",E.fillRect(0,0,w,I),E.strokeStyle="#1f9a5c",E.lineWidth=8,E.beginPath(),E.moveTo(16,I/2),E.lineTo(w-16,I/2),E.stroke();for(let b=0;b<9;b++){let A=24+b*(w-48)/8;E.fillStyle=b===7?"#c83030":"#f4f4f0",E.beginPath(),E.arc(A,I/2,b===7?10:7,0,6.3),E.fill(),E.strokeStyle="#1a1a1a",E.lineWidth=2,E.stroke(),E.fillStyle="#222",E.font=`600 12px ${lt}`,E.textAlign="center",E.fillText(["\uBBF8\uB3C4\uB9AC","\uC0AC\uCFE0\uB77C","\uB2C8\uC2DC","\uD788\uAC00\uC2DC","\uD0A4\uD0C0","\uCD94\uC624","\uBBF8\uB098\uBBF8","\uC544\uC624\uBC14","\uC885\uC810"][b],A,b%2?14:I-5)}})),0,2.34,-.068,0,Math.PI);let _=(E,w,I,b,A)=>{i(a(E,.12,w,1),e.seat,I,.46,b),i(a(E,.55,.08,1),e.seat,I,.78,A),i(a(E,.4,w*.85,1),e.metalDark,I,.2,b)};_(6.6,.55,0,-2.55,-2.8),_(2.5,.55,-2.45,-.48,-.2),_(2.5,.55,2.45,-.48,-.2),i(new we(.34,.2),l(It(128,76,(E,w,I)=>{E.fillStyle="#e7e5dd",E.fillRect(0,0,w,I),E.fillStyle="#1f6fc8",E.font=`900 22px ${lt}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u512A\u5148\u5E2D",w/2,26),E.fillStyle="#333",E.font="600 14px sans-serif",E.fillText("PRIORITY SEAT",w/2,56)})),1.2,1.22,-2.8);for(let E of[-1.25,1.25,-3.2,3.2])i(new Ue(.028,.028,2.4,8),e.metal,E,1.21,-.72);i(new Ue(.025,.025,7.2,8),e.metal,0,2.22,-1.55,0,0,Math.PI/2);let M=new de({color:14473416,roughness:.7});for(let E=0;E<10;E++){let w=-3.3+E*.73;i(new jr(.07,.013,6,12),M,w,2.04,-1.55),i(new Ue(.008,.008,.12,5),M,w,2.13,-1.55)}let T=new de({color:16777215,emissive:16182488,emissiveIntensity:1.9,roughness:.4});i(new V(1.7,.04,.2),T,-1.7,2.39,-1.5),i(new V(1.7,.04,.2),T,1.7,2.39,-1.5),n.lamps.push({mat:T,light:null,baseIntensity:0,baseEmissive:1.9,group:"train",name:"trainStrip"}),r(-29/2,-1,0,3.4,-.25,.1,"train"),r(1,29/2,0,3.4,-.25,.1,"train"),r(-29/2-.2,-29/2+.1,0,3.4,-3.2,.1,"train"),r(29/2-.1,29/2+.2,0,3.4,-3.2,.1,"train"),r(-4.15,-3.7,0,2.6,-3,0,"trainInner"),r(3.7,4.15,0,2.6,-3,0,"trainInner"),r(-3.4,3.4,0,.6,-2.9,-2.25,"bench"),r(-3.7,-1.2,0,.6,-.8,-.2,"bench"),r(1.2,3.7,0,.6,-.8,-.2,"bench")}function Td(s,e,t,n,i,r,o,a){let f=.16666666666666666,p=8/30,g=[],y=[];for(let x=0;x<30;x++){let _=(x+1)*f,M=8+(x+.5)*p;g.push({geo:o(7.5,_,p+.01,1.4),x:a,y:_/2,z:M}),y.push({geo:new V(7.5-.1,.03,.07),x:a,y:_+.016,z:M-p/2+.035})}ut(s,g,e.concrete),ut(s,y,e.yellowLine);let m=10.2;n(r(8,m,2.4,2.4),e.wallWhite,a-7.5/2,m/2,12,0,Math.PI/2),n(r(8,m,2.4,2.4),e.wallWhite,a+7.5/2,m/2,12,0,-Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a-7.5/2+.02,.65,12,0,Math.PI/2),n(r(8,1.3,1.5,1.3),e.wallWainscot,a+7.5/2-.02,.65,12,0,-Math.PI/2),i(a-7.5/2-.35,a-7.5/2,0,m,8,16),i(a+7.5/2,a+7.5/2+.35,0,m,8,16);for(let x of[-1,1]){let _=n(new Ue(.032,.032,9.6,8),e.metal,a+x*3.61,4.4,12);_.rotation.x=Math.atan2(5,8)*-1;for(let M=0;M<5;M++){let T=M/4,E=8+T*8,w=T*5+.95;n(new V(.05,.9,.05),e.metalDark,a+x*(7.5/2-.1),w-.4,E)}}let d=new de({color:16777215,emissive:16772552,emissiveIntensity:1.15,roughness:.5});for(let x of[10,14])for(let _ of[-1,1])n(new V(.1,.06,.9),d,a+_*(7.5/2-.06),(x-8)/8*5+1.5,x);t.lamps.push({mat:d,light:null,baseIntensity:0,baseEmissive:1.15,group:"stair",name:"stairStrip"})}function Sv(s,e,t,n,i,r,o,a,l,c){i(o(8.8,12.9,1.4,1.4),e.restroomTile,-25.5,5+.02,36.55,-Math.PI/2);for(let[I,b,A,z]of[[-24.5,36.8,2.4,1.5],[-27,33.2,1.6,1],[-24,39.6,1.8,1.2]])i(new yi(1,18),e.puddle,I,5+.028,b,-Math.PI/2).scale.set(A/2,z/2,1);let d=e.wallWhite;i(a(.22,3,4,1.9),d,-21.1,5+3/2,32),i(a(.22,3,6,1.9),d,-21.1,5+3/2,40),i(a(.22,.7,3,1.9),d,-21.1,8-.35,35.5),i(a(8.9,3,.22,1.9),d,-25.55,5+3/2,30.1),i(o(4,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,32,0,Math.PI/2),i(o(6,1.1,1.4,1.1),e.wallWainscot,-20.97,5+.55,40,0,Math.PI/2),i(o(8.9,1.1,1.4,1.1),e.wallWainscot,-25.55,5+.55,30.24),i(o(8.9,3,2,2),e.restroomTile,-25.55,5+1.5,42.9,0,Math.PI),i(o(8.9,3,2,2),e.restroomTile,-29.9,5+1.5,36.55,0,Math.PI/2),i(o(13,3,2,2),e.restroomTile,-25.5,5+1.5,30.24,0,0),i(o(8.9,13,2,2),e.ceiling,-25.5,8,36.55,Math.PI/2),r(-21.3,-20.9,5,8,30,34,"restroom"),r(-21.3,-20.9,5,8,37,43,"restroom"),r(-21.3,-20.9,8-.7,8,34,37,"restroom"),r(-30,-21,5,8,29.99,30.22,"restroom"),i(new V(.14,2.3,.12),e.frame,-21.1,5+1.15,34),i(new V(.14,2.3,.12),e.frame,-21.1,5+1.15,37),i(new V(.14,.12,3.1),e.frame,-21.1,5+2.3,35.5),i(new we(2.4,.66),l(It(512,140,(I,b,A)=>{I.fillStyle="#0e1a2c",I.fillRect(0,0,b,A),I.fillStyle="#4aa3ff",I.fillRect(0,0,150,A),I.fillStyle="#ff7c8a",I.fillRect(b-150,0,150,A),I.fillStyle="#fff",I.font=`900 54px ${lt}`,I.textAlign="center",I.textBaseline="middle",I.fillText("WC",75,74),I.fillText("WC",b-75,74),I.font=`900 46px ${lt}`,I.fillText("\uD654\uC7A5\uC2E4 \u304A\u624B\u6D17\u3044",b/2,48),I.font=`600 28px ${lt}`,I.fillText("RESTROOM",b/2,98)})),-20.96,5+2.75,35.5,0,Math.PI/2),i(a(.75,.82,6.2,1.2),e.metal,-29.5,5+.41,36.5),i(a(.85,.07,6.4,1.2),e.ceramic,-29.5,5+.85,36.5),r(-29.95,-29.05,5,5+.95,33.3,39.7,"sink");for(let I of[34.4,36.5,38.6])i(new V(.46,.14,.52),e.ceramic,-29.45,5+.94,I),i(new V(.36,.05,.4),e.dark,-29.45,5+1.01,I),i(new Ue(.025,.025,.26,8),e.metal,-29.78,5+1.1,I),i(new V(.2,.035,.035),e.metal,-29.68,5+1.22,I);i(new V(.1,.22,.14),e.white,-29.78,5+1.42,35.45),i(new V(.18,.32,.26),new de({color:12567236,roughness:.4,metalness:.5}),-29.7,5+1.55,37.55),i(new V(.16,.2,.36),new de({color:13159116,roughness:.4,metalness:.5}),-29.72,5+1.45,33.1);let x=5,_=1.32,M={name:Ca.name,uniforms:nr.clone(Ca.uniforms),vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader},T=new ar(new we(x,_),{clipBias:.003,textureWidth:ki?256:384,textureHeight:ki?160:240,color:16777215,shader:M,multisample:0});T.visible=!1,T.material.uniforms.color.value.set(13949396),T.position.set(-29.83,5+1.64,36.5),T.rotation.y=Math.PI/2,s.add(T),n.mirror=T,i(new V(.08,_+.18,x+.18),e.frame,-29.88,5+1.64,36.5),i(new V(.06,.12,x+.3),e.metal,-29.82,5+1.64+_/2+.09,36.5);let E=new de({color:16777215,emissive:14349055,emissiveIntensity:1,roughness:.5});i(new V(.07,.055,x),E,-29.75,5+2.54,36.5),n.lamps.push({mat:E,light:null,baseIntensity:0,baseEmissive:1,group:"restroom",name:"mirrorBar",flickerProne:!0}),i(new we(2.4,1.2),new je({map:c(),transparent:!0,depthWrite:!1,toneMapped:!1}),-25.2,5+1.75,30.26);for(let I of[-28.6,-26.6,-24.6,-22.6])i(a(.08,2,1.55,1.2),e.shutter,I,6,42.28);r(-26.68,-26.52,5,7,41.45,43,"stallWall"),r(-24.68,-24.52,5,7,41.45,43,"stallWall"),r(-28.9,-26.68,5,7,41.42,41.58,"stallFront"),r(-24.52,-22.3,5,7,41.42,41.58,"stallFront"),r(-30,-21,5,8,42.72,43,"restroom");for(let I of[-27.6,-23.6])i(a(1,1.9,.05,1),e.shutterRust,I,5+.98,41.44,0,.04,0);i(a(6.4,.36,.09,1.2),e.shutter,-25.6,5+2.12,41.45);let w=new tt;w.position.set(-26.05,5,41.45),s.add(w);{let I=new J(a(.88,1.86,.05,1),e.shutterRust);I.position.set(.44,.98,0),w.add(I);let b=new J(new V(.03,.16,.04),e.metal);b.position.set(.78,1.02,.045),w.add(b);let A=new J(new V(.12,.03,.05),e.metalDark);A.position.set(.78,1.02,-.04),w.add(A)}i(new Ue(.19,.14,.38,12),e.ceramic,-25.25,5+.19,42.55),i(new Ue(.21,.2,.06,12),e.ceramic,-25.25,5+.41,42.55),i(new Ue(.15,.15,.03,12),e.dark,-25.25,5+.445,42.55),i(new V(.42,.42,.18),e.ceramic,-25.25,5+.72,42.78),i(new Ue(.025,.025,.04,8),e.metal,-25.25+.17,5+.8,42.68),r(-25.25-.22,-25.25+.22,5,5+.45,42.55-.22,42.55+.22,"toilet"),n.hideSpots.push({id:3,type:"stall",x:-25.85,z:42.3,yaw:Math.PI,frontX:-25.85,frontZ:41.3,standX:-25.85,standZ:41,insideX:-25.85,insideZ:42.35,insideYaw:0,collider:null,door:{pivot:w,open:-1.18,closed:0,cur:-1.18}}),i(new Ue(.16,.13,.34,12),e.yellowLine,-22.2,5+.17,30.8),i(new Ue(.02,.02,1.3,6),e.rust,-22.1,6,30.85,0,0,.14)}function wv(s,e,t,n,i,r,o,a,l){let f=n.axis==="z"?n.c:n.dir<0?-30:30,p=n.axis==="z"?44:n.c,g=n.dir,y=10.5,m=(L,G,P)=>n.axis==="z"?[n.c+L,P,44+g*G]:[(n.dir<0?-30:30)+g*G,P,n.c+L];if(n.axis==="z"){i(o(4.4,y,1.6,1.6),e.tunnelWet,n.c,5+.01,44+g*y/2,-Math.PI/2),i(o(4.4,y,1.6,1.6),e.concreteDark,n.c,8.4,44+g*y/2,Math.PI/2);for(let L of[-2.2,2.2])i(o(y,3.4,1.8,1.8),e.tunnelWet,n.c+L,5+3.4/2,44+g*y/2,0,L<0?Math.PI/2:-Math.PI/2),i(o(y,1,1.4,1),e.wallWainscot,n.c+L*.985,5+.5,44+g*y/2,0,L<0?Math.PI/2:-Math.PI/2),r(n.c+L-.25,n.c+L+.25,5,8.4+2,Math.min(44,44+g*y),Math.max(44,44+g*y),"exitWall")}else{i(o(y,4.4,1.6,1.6),e.tunnelWet,(n.dir<0?-30:30)+g*y/2,5+.01,n.c,-Math.PI/2),i(o(y,4.4,1.6,1.6),e.concreteDark,(n.dir<0?-30:30)+g*y/2,8.4,n.c,Math.PI/2);let L=n.dir<0?-30:30;for(let G of[-2.2,2.2])i(o(y,3.4,1.8,1.8),e.tunnelWet,L+g*y/2,5+3.4/2,n.c+G,0,G<0?0:Math.PI),i(o(y,1,1.4,1),e.wallWainscot,L+g*y/2,5+.5,n.c+G*.985,0,G<0?0:Math.PI),r(Math.min(L,L+g*y),Math.max(L,L+g*y),5,8.4+2,n.c+G-.25,n.c+G+.25,"exitWall")}if(n.axis==="z")i(o(4,10.2-8.4,2,2),e.wallWhite,n.c,(8.4+10.2)/2,43.9,0,Math.PI);else{let L=n.dir<0?-29.9:29.9;i(o(4,10.2-8.4,2,2),e.concrete,L,(8.4+10.2)/2,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let d=28,x=5/d,_=9/d;for(let L=0;L<d;L++){let G=1+(L+.5)*_,P=5+(L+1)*x,[U,,O]=m(0,G,0);i(a(4.1,.2,_+.02,1.4),e.concrete,U,P-.1,O,0,n.axis==="x"?Math.PI/2:0);let[D,,B]=m(0,G,0);i(new V(n.axis==="z"?4:.07,.03,n.axis==="z"?.07:4),e.yellowLine,D,P+.002,B,0,0,0)}for(let L of[-2,2])if(n.axis==="z"){let G=i(new Ue(.03,.03,10.4,8),e.metal,m(L,5.5,7.85)[0],7.85,m(L,5.5,0)[2]);G.rotation.x=Math.PI/2-Math.atan2(5,9)*g,i(new Ue(.02,.02,10.4,6),e.rustDark,m(-L,5.5,5+3.15)[0],5+3.15,m(-L,5.5,0)[2]).rotation.x=Math.PI/2-Math.atan2(5,9)*g}else{let G=i(new Ue(.03,.03,10.4,8),e.metal,m(L,5.5,7.85)[0],7.85,m(L,5.5,0)[2]);G.rotation.z=Math.PI/2+Math.atan2(5,9)*g,i(new Ue(.02,.02,10.4,6),e.rustDark,m(-L,5.5,5+3.15)[0],5+3.15,m(-L,5.5,0)[2]).rotation.z=Math.PI/2+Math.atan2(5,9)*g}let M=new je({color:13623538,toneMapped:!1,side:Ot});t.exitPortalMats.push(M);{let[L,,G]=m(0,5.4,0);i(new we(3.95,1.78),M,L,5+2.54,G,0,n.axis==="z"?Math.PI:n.dir<0?Math.PI/2:-Math.PI/2)}n.axis==="z"?r(n.c-2.2,n.c+2.2,5,8.4+2,44+g*7.2,44+g*7.6,"exitStop"):r((n.dir<0?-30:30)+g*7.2,(n.dir<0?-30:30)+g*7.6,5,8.4+2,n.c-2.2,n.c+2.2,"exitStop");let T=e.metalDark;if(n.axis==="z"){for(let L of[-1.85,1.85])i(new V(.35,3.4,.4),T,n.c+L,5+3.4/2,44);i(new V(4.05,.3,.4),T,n.c,8.4-.15,44)}else{let L=n.dir<0?-30:30;for(let G of[-1.85,1.85])i(new V(.4,3.4,.35),T,L,5+3.4/2,n.c+G);i(new V(.4,.3,4.05),T,L,8.4-.15,n.c)}{let[L,,G]=m(0,.55,0);i(new we(3.6,.34),new de({map:vh(),roughness:.8}),L,5+.03,G,-Math.PI/2,n.axis==="z"?0:Math.PI/2,0)}let E=bd(n.id,"green"),w=bd(n.id,"red"),I=new je({map:E,toneMapped:!1}),b=3.4,A=1.06,z=8.4+.66;if(n.axis==="z")i(new V(b+.12,A+.12,.12),e.frame,n.c,z,43.86),i(new we(b,A),I,n.c,z,43.78,0,Math.PI),i(new V(1.9,.34,.06),e.frame,n.c,8.4+.02,43.74);else{let L=n.dir<0?-29.86:29.86;i(new V(.12,A+.12,b+.12),e.frame,L,z,n.c),i(new we(b,A),I,n.dir<0?L+.08:L-.08,z,n.c,0,n.dir<0?Math.PI/2:-Math.PI/2)}let X=new de({color:16777215,emissive:13172696,emissiveIntensity:1.7,roughness:.5});{let[L,,G]=m(0,2.2,0);i(new V(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),X,L,8.4-.06,G);let[P,,U]=m(0,4.6,0);i(new V(n.axis==="z"?1.6:.22,.08,n.axis==="z"?.22:1.6),X,P,8.4-.06,U)}let ee;return n.axis==="z"?ee={minX:n.c-1.75,maxX:n.c+1.75,minZ:Math.min(44.55,44+g*1.3),maxZ:Math.max(44.55,44+g*1.3)}:ee={minX:Math.min((n.dir<0?-30:30)+g*.55,(n.dir<0?-30:30)+g*1.4),maxX:Math.max((n.dir<0?-30:30)+g*.55,(n.dir<0?-30:30)+g*1.3),minZ:n.c-1.75,maxZ:n.c+1.75},{id:n.id,axis:n.axis,dir:n.dir,c:n.c,cx:n.axis==="z"?n.c:n.dir<0?-30:30,cz:n.axis==="z"?44:n.c,guard:n.guard,trigger:ee,signMat:I,texGreen:E,texRed:w,lampMat:X,portalMat:M,lampBaseEmissive:1.7,hasMonster:!1,blocked:!1,discovered:!1}}var Pa=null;function Av(){return Pa||(Pa=Mh.map((s,e)=>{let t=Rd(e);return new de({map:t,emissiveMap:t,emissive:16777215,emissiveIntensity:.5,roughness:.32,metalness:.35,color:16777215})}),Pa)}function Rv(s,e){let t=s.single[e?"vending_red":"vending_blue"]&&s.single[e?"vending_red":"vending_blue"].image,n=document.createElement("canvas");n.width=600,n.height=420;let i=n.getContext("2d");try{if(t&&t.width)i.drawImage(t,0,t.height*.762,t.width,t.height*.238,0,0,600,420);else throw new Error("no image")}catch{i.fillStyle=e?"#a91f1a":"#1c3f9e",i.fillRect(0,0,600,420)}i.fillStyle=e?"#8f1a16":"#17337f",i.fillRect(0,358,600,62),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(0,358,600,4);let r=new In(n);return r.colorSpace=ft,r.anisotropy=4,r.generateMipmaps=!1,r.minFilter=Pt,r}function Cv(s,e,t,n,i,r,o,a,l){let c=new tt;c.position.set(n.x,n.y,n.z),c.rotation.y=n.ry,s.add(c);let h=n.variant==="red",u=h?11542554:1851294,f=new de({map:t.tex.metal_plate.diff,normalMap:t.tex.metal_plate.nor,roughnessMap:t.tex.metal_plate.rough,color:u,metalness:.5,roughness:.42}),p=new J(o(1.02,1.86,.66,1),f);p.position.set(0,.93,0),c.add(p);let g=new J(new V(1.06,.06,.7),e.metalDark);g.position.set(0,.03,0),c.add(g);for(let te of[-.5,.5]){let ge=new J(new V(.03,1.8,.05),new de({color:15000798,roughness:.4,metalness:.4}));ge.position.set(te,.95,.325),c.add(ge)}let y=.86,m=1.79,d=0,x=.9,_=new de({color:1316378,roughness:.6,metalness:.3}),M=x,T=m-y,E=new je({color:9675956,toneMapped:!1}),w=new J(new we(M-.03,T-.04),E);w.position.set(0,(y+m)/2,.337),c.add(w);for(let te of[-1,1]){let ge=new J(new V(.02,T,.08),_);ge.position.set(te*(M/2),(y+m)/2,.374),c.add(ge)}let I=new J(new V(M,.02,.08),_);I.position.set(0,m,.374),c.add(I);let b=new J(new V(M,.02,.08),_);b.position.set(0,y,.374),c.add(b);let A=Av(),z=T/3,X=new Ue(.04,.04,.125,12),ee=[],L=[],G=[],P=new Map;for(let te=0;te<3;te++){let ge=y+.045+te*z;L.push({geo:new V(M-.02,.016,.075),x:0,y:ge,z:.373});for(let fe=0;fe<6;fe++){let Ee=-.375+fe*.15,Le=(te*3+fe*5+(h?0:3))%A.length;P.has(Le)||P.set(Le,[]),P.get(Le).push({geo:X.clone(),x:Ee+(te%2?.02:0),y:ge+.07,z:.377,ry:fe*.7+te*1.3})}G.push({geo:new V(M-.02,.02,.012),x:0,y:ge-.005,z:.414})}ut(c,L,new de({color:8291724,roughness:.4,metalness:.55})),ut(c,G,new je({color:14411502,toneMapped:!1}));for(let[te,ge]of P)ee.push(ut(c,ge,A[te]));X.dispose();let U=new de({color:13625074,transparent:!0,opacity:.1,roughness:.04,metalness:.4,depthWrite:!1}),O=new J(new we(M,T),U);O.position.set(0,(y+m)/2,.424),c.add(O);let D=new J(new we(.18,T*1.1),new je({color:16777215,transparent:!0,opacity:.07,depthWrite:!1}));D.position.set(-.2,(y+m)/2,.426),D.rotation.z=-.38,c.add(D);let B=e.frame,F=[[M+.06,.035,.09,0,m+.015,.395],[M+.06,.035,.09,0,y-.015,.395],[.035,T+.06,.09,-(M/2+.015),(y+m)/2,.395],[.035,T+.06,.09,M/2+.015,(y+m)/2,.395]];ut(c,F.map(([te,ge,fe,Ee,Le,qe])=>({geo:new V(te,ge,fe),x:Ee,y:Le,z:qe})),B);let Q=new de({color:16777215,emissive:h?16768208:13624575,emissiveIntensity:2,roughness:.4}),k=new J(new V(.94,.045,.07),Q);k.position.set(0,1.845,.36),c.add(k);let q=new Qn({map:a(h?"rgba(255,190,150,0.5)":"rgba(150,200,255,0.5)"),blending:Jn,transparent:!0,depthWrite:!1,opacity:.42}),se=new gi(q);se.scale.set(2.4,2.7,1),se.position.set(0,1.1,.62),c.add(se);let _e=new J(new V(.94,.34,.02),new de({color:1842980,roughness:.45,metalness:.5}));_e.position.set(0,.64,.339),c.add(_e);{let te=[],ge=[];for(let fe=0;fe<2;fe++)for(let Ee=0;Ee<8;Ee++)((Ee+fe)%3!==0?te:ge).push({geo:new V(.052,.036,.012),x:-.36+Ee*.072,y:.72-fe*.07,z:.352});ut(c,te,new je({color:14674158,toneMapped:!1})),ut(c,ge,new je({color:5264988,toneMapped:!1}))}let me=new J(new V(.14,.14,.02),new de({color:10133670,roughness:.3,metalness:.8}));me.position.set(.31,.62,.352),c.add(me);let Pe=new J(new V(.014,.06,.012),e.dark);Pe.position.set(.31,.63,.363),c.add(Pe);let Oe=new J(new V(.2,.05,.015),new de({color:3817284,roughness:.4,metalness:.5}));Oe.position.set(.31,.51,.352),c.add(Oe);let Ne=new J(new we(.13,.05),new je({map:It(128,48,(te,ge,fe)=>{te.fillStyle="#120c04",te.fillRect(0,0,ge,fe),te.fillStyle="#ffb648",te.font="700 26px monospace",te.textAlign="center",te.textBaseline="middle",te.fillText("\xA5130",ge/2,fe/2+1)}),toneMapped:!1}));Ne.position.set(-.31,.55,.353),c.add(Ne);let Qe=Rv(t,h),Y=new de({map:Qe,emissiveMap:Qe,emissive:16777215,emissiveIntensity:.16,roughness:.5,metalness:.15}),Ht=new J(new we(1,.44),Y);Ht.position.set(0,.25,.336),c.add(Ht);let De=new J(new V(.74,.2,.06),e.dark);De.position.set(0,.3,.36),c.add(De),ut(c,[{geo:new V(.76,.025,.16),x:0,y:.2,z:.415},{geo:new V(.03,.2,.16),x:-.375,y:.3,z:.415},{geo:new V(.03,.2,.16),x:.375,y:.3,z:.415},{geo:new V(.78,.025,.17),x:0,y:.41,z:.41}],e.metalDark);let ke=new tt;ke.position.set(0,.405,.485),c.add(ke);let Ae=new J(new we(.7,.17),new de({color:1184792,roughness:.5,metalness:.3,side:Ot,transparent:!0,opacity:.92}));Ae.rotation.x=-Math.PI/2,Ae.position.z=-.08,ke.add(Ae);let _t=A[h?0:4],ze=new J(new Ue(.036,.036,.12,12),_t);ze.position.set(0,.78,.4),ze.visible=!1,c.add(ze);let C=Math.abs(Math.sin(n.ry))>.5,S=C?.4:.56,Z=C?.56:.4;r(n.x-S,n.x+S,n.y,n.y+1.9,n.z-Z,n.z+Z,"vending");let ce=Math.sin(n.ry),ae=Math.cos(n.ry);return{x:n.x,z:n.z,y:n.y,ry:n.ry,frontX:n.x+ce*.74,frontZ:n.z+ae*.74,frontDirX:ce,frontDirZ:ae,group:c,frontMat:Y,glowMat:q,glow:se,can:ze,topMat:Q,lightPanelMat:E,flap:ke,showcaseCans:ee,cooldownUntil:0,canTimer:0,dispenseAnim:0,variant:n.variant}}function Pv(s,e,t,n){t.hemi=new da(8360877,790034,.3),s.add(t.hemi),t.ambient=new ma(3818576,.3),s.add(t.ambient);let i=(f,p=2)=>new de({color:16777215,emissive:f,emissiveIntensity:p,roughness:.4,metalness:.1}),r=e.metalDark,o=(f,p,g,y=1.9,m="concourse",d=null,x=0,_=16773590,M=!1)=>{let T=new tt;T.position.set(f,p,g),T.rotation.y=x,s.add(T);let E=new J(new V(y+.15,.09,.36),r);E.position.y=.03,T.add(E);let w=i(_,M?.08:2),I=new J(new V(y,.05,.28),w);I.position.y=-.035,T.add(I);for(let A of[-y/2+.15,y/2-.15]){let z=new J(new Ue(.012,.012,.28,5),r);z.position.set(A,.16,0),T.add(z)}let b=null;return d&&!M&&(b=new ti(d.color||16771268,d.intensity,d.distance||22,2),b.position.set(f,p-.35,g),s.add(b),t.gatedLights.push({light:b,zone:m})),t.lamps.push({mat:w,light:b,baseIntensity:d?d.intensity:0,baseEmissive:M?.08:2,group:m,name:`${m}@${f},${g}`,flicker:0,flickerProne:d?!!d.prone:!1}),{mat:w,light:b}};for(let f of[-39,-28,-15.5,-5.2,5.2,15.5,28,39])o(f,4.82,4,2.2,"platform",f===-15.5?{intensity:17,distance:18,color:16771528,prone:!0}:f===5.2?{intensity:19,distance:19,color:16770754}:null);o(34.2,10.02,23,2.2,"wing",{intensity:26,distance:24,color:16771270,prone:!0}),o(42.6,10.02,23,2.2,"wing",{intensity:24,distance:24,color:16771270},0,16773590,!1);let a=new Set(["-24,21","24,21","0,21","-12,39","12,39"]),l=new Set(["-24,21","0,21","12,30","24,39"]);for(let f of[21,30,39])for(let p of[-24,-12,0,12,24]){let g=`${p},${f}`,y=a.has(g),m=p===-12&&f===21||p===12&&f===21||p===-12&&f===39||p===12&&f===39,d=y?{intensity:34,distance:28,color:16771270,prone:l.has(g)}:null;o(p,10.02,f,2.4,"concourse",d,0,16773590,m)}o(-25.5,7.84,36.5,1.6,"restroom",{intensity:12.5,distance:11,color:13822207,prone:!0},Math.PI/2,14676735);for(let f of[-23.75,23.75])o(f,10.02,10.6,1.8,"stair",f<0?{intensity:11,distance:13,color:16772559,prone:!0}:null,0);let c=new de({color:14673646,emissive:13623538,emissiveIntensity:1.25,roughness:.5}),h=[[-19.2,9.2,16.13,0],[19.2,9.2,16.13,0],[-24,9.3,43.87,Math.PI],[7,9.4,43.87,Math.PI],[24,9.3,43.87,Math.PI],[-29.87,9.2,20.5,Math.PI/2],[29.87,9.2,28,-Math.PI/2],[-19.2,4.4,7.87,Math.PI],[19.2,4.4,7.87,Math.PI],[-14.5,4.4,7.87,Math.PI],[14.5,4.4,7.87,Math.PI]];for(let[f,p,g,y]of h){let m=n(new V(.5,.16,.14),e.metalDark,f,p,g,0,y);n(new V(.36,.07,.05),c,f+Math.sin(y)*.07,p-.02,g+Math.cos(y)*.07,0,y)}t.lamps.push({mat:c,light:null,baseIntensity:0,baseEmissive:1.25,group:"emergency",name:"emergencyLamps"}),t.emergencyLights=[];for(let[f,p,g,y,m]of[[0,8.4,27,5,24]]){let d=new ti(12571882,y,m,2);d.position.set(f,p,g),s.add(d),t.emergencyLights.push({light:d,base:y}),t.gatedLights.push({light:d,zone:"emergency"})}let u=new ti(16773592,5.5,6.5,2);u.position.set(0,2.1,-1.45),s.add(u),t.trainLight=u,t.gatedLights.push({light:u,zone:"train"})}function Lv(s,e,t,n,i,r,o,a,l,c){let h=l(c.stationSignTex());n.stationSignMat=h;let u=(P,U,O,D,B,F,Q,k=.39)=>{if(i(new V(U+.08,O+.08,.06),e.frame,D,B,F),i(new we(U,O),P,D,B,F+.033),i(new we(U,O),P,D,B,F-.033,0,Math.PI),Q>0){let q=B+O/2+.02;for(let se of[-1,1])i(new Ue(.018,.018,Q,6),e.metalDark,D+se*U*k,q+Q/2,F)}};for(let P of[-7.5,7.5])u(h,4.4,.95,P,3.95,4.2,.57);i(new we(4.2,.9),h,0,4.15,7.915,0,Math.PI),i(new we(4.2,.9),h,12,8.5,16.085),i(new we(4.2,.9),h,-7,8.5,16.085);let f=l(c.dirSignTex("\u2190 1\uBC88 \uCD9C\uAD6C \xB7 2\uBC88 \uCD9C\uAD6C \u2193","\u51FA\u53E3 1 / \u51FA\u53E3 2  |  \uC548\uC804\uAD6C\uC5ED\uC740 \uC911\uC559"));u(f,4.6,.68,-9,9.2,30,.66);let p=l(c.dirSignTex("3\uBC88 \uCD9C\uAD6C \u2193 \xB7 4\uBC88 \uCD9C\uAD6C \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5  |  \uD654\uC7A5\uC2E4 \u2192"));u(p,4.6,.68,9,9.2,30,.66);let g=l(c.dirSignTex("\uB300\uD569\uC2E4 CONCOURSE \u2191  \u51FA\u53E3 1~5","\u5168\u51FA\u53E3\u306F\u4E0A\u306E\u968E"));u(g,3.6,.55,-23.75,4.3,7.82,.44),u(g,3.6,.55,23.75,4.3,7.82,.44);let y=l(c.dirSignTex("\u2190 1 \xB7 2\uBC88 \uCD9C\uAD6C      \uB300\uD569\uC2E4 CONCOURSE \u2191      3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C \u2192","\u51FA\u53E3 1 / \u51FA\u53E3 2                    STAIRS                   \u51FA\u53E3 3 / \u51FA\u53E3 4 / \u51FA\u53E3 5"));i(new V(4.86,.72,.05),e.frame,0,3,7.915),i(new we(4.8,.66),y,0,3,7.886,0,Math.PI);let m=P=>It(512,160,(U,O,D)=>{U.clearRect(0,0,O,D),U.fillStyle="rgba(216,178,32,0.92)",U.strokeStyle="rgba(216,178,32,0.92)",U.lineWidth=14,U.lineCap="square",U.font=`900 64px ${lt}`,U.textAlign="center",U.textBaseline="middle",P<0?(U.beginPath(),U.moveTo(150,80),U.lineTo(48,80),U.moveTo(86,40),U.lineTo(44,80),U.lineTo(86,120),U.stroke(),U.fillText("1 \xB7 2\uBC88 \uCD9C\uAD6C",330,82)):(U.beginPath(),U.moveTo(O-150,80),U.lineTo(O-48,80),U.moveTo(O-86,40),U.lineTo(O-44,80),U.lineTo(O-86,120),U.stroke(),U.fillText("3 \xB7 4 \xB7 5\uBC88 \uCD9C\uAD6C",O-330,82))}),d=i(new we(2.4,.75),new je({map:m(-1),transparent:!0,depthWrite:!1,opacity:.85}),-4.2,.03,2.1,-Math.PI/2,0,0),x=i(new we(2.4,.75),new je({map:m(1),transparent:!0,depthWrite:!1,opacity:.85}),4.2,.03,2.1,-Math.PI/2,0,0);d.renderOrder=2,x.renderOrder=2;let _=(P,U,O,D,B,F,Q=0,k=.26)=>{let q=t.single[P],se=new de({map:q,emissiveMap:q,emissive:16777215,emissiveIntensity:k,roughness:.45});i(new V(U+.14,O+.14,.07),e.frame,D,B,F,0,Q);let _e=Math.sin(Q)*.048,me=Math.cos(Q)*.048;i(new we(U,O),se,D+_e,B,F+me,0,Q)};_("poster_platform",1.7,1,-15.5,1.72,7.9,Math.PI,.3),_("poster_lasttrain",1.5,1.05,15.5,1.72,7.9,Math.PI,.3),_("poster_train",1.6,1.15,3,1.8,7.9,Math.PI,.24),_("poster_platform",1.5,.95,-12.6,1.7,7.9,Math.PI,.3),_("poster_train",1.6,1.15,12.6,1.75,7.9,Math.PI,.3),_("poster_train",1.9,1.4,45.86,7.35,20.4,-Math.PI/2,.28),_("poster_platform",1.9,1.1,29.9,7.3,40.8,-Math.PI/2,.28);let M=(P,U,O,D,B,F,Q)=>{let k=new tt;k.position.set(P,5,U),k.rotation.y=O,s.add(k);let q=new J(a(D,B,.08,1.6),F);q.position.set(0,B/2,0),k.add(q);let se=new J(new V(D+.2,.34,.24),e.metalDark);se.position.set(0,B+.17,.08),k.add(se);for(let me of[-D/2-.05,D/2+.05]){let Pe=new J(new V(.12,B+.2,.14),e.metalDark);Pe.position.set(me,(B+.2)/2,.07),k.add(Pe)}if(Q){let me=new J(new we(Math.min(D,2.8),Math.min(D,2.8)*.25),l(Q));me.position.set(0,B+.62,.106),k.add(me);let Pe=new J(new V(Math.min(D,2.8)+.1,Math.min(D,2.8)*.25+.1,.05),e.frame);Pe.position.set(0,B+.62,.075),k.add(Pe)}let _e=new J(new V(D,.14,.1),e.dark);_e.position.set(0,.07,.02),k.add(_e)};M(-23.2,43.84,Math.PI,4.6,2.9,e.shutterRust,c.shutterSignTex("\u58F2\u5E97 KIOSK","\u55B6\u696D\u7D42\u4E86 \xB7 CLOSED","#8a6a52")),M(-6.4,43.84,Math.PI,3.6,2.9,e.shutter,c.shutterSignTex("\u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC","COIN LOCKERS \xB7 \u5229\u7528\u505C\u6B62","#6b8a9a")),M(6.4,43.84,Math.PI,3.6,2.9,e.shutterRust,c.shutterSignTex("\u30E9\u30FC\u30E1\u30F3 \u9752\u8449","CLOSED \xB7 \u6DF1\u591C\u55B6\u696D\u4E2D\u6B62","#a07050")),M(21.5,43.84,Math.PI,4.6,2.9,e.shutter,c.shutterSignTex("\u4E0D\u52D5\u7523 \u99C5\u524D\u6848\u5185","CLOSED \xB7 00:00 \u9589\u5E97","#6b7a84")),M(-18.2,16.12,0,2.6,2.9,e.shutterRust,c.shutterSignTex("\u5B9A\u671F\u5238\u3046\u308A\u3070","TICKETS \xB7 \u55B6\u696D\u7D42\u4E86","#8a6a52")),M(17.3,16.1,0,2.4,2.9,e.shutter,c.shutterSignTex("\u5FD8\u308C\u7269\u9810\u304B\u308A\u6240","LOST & FOUND \xB7 CLOSED","#6b8a9a"));{let P=new tt;P.position.set(10.6,5,16.1),s.add(P);let U=new J(new V(1.1,2.2,.08),new de({color:5067864,roughness:.5,metalness:.45}));U.position.set(0,1.1,0),P.add(U);let O=new J(new V(1.26,2.32,.05),e.frame);O.position.set(0,1.14,-.03),P.add(O);let D=new J(new Ue(.035,.035,.1,8),e.metal);D.position.set(.4,1.05,.07),D.rotation.x=Math.PI/2,P.add(D);let B=new J(new we(.7,.24),l(c.shutterSignTex("\uAD00\uACC4\uC790 \uC678 \uCD9C\uC785\uAE08\uC9C0","STAFF ONLY","#9aa6ae")));B.position.set(0,1.75,.05),P.add(B)}for(let P=0;P<3;P++){let U=5.35+P*1.12,O=16.42,D=new tt;D.position.set(U,5,O),s.add(D);let B=new J(new V(1,1.78,.6),new de({color:3949385,roughness:.45,metalness:.5}));B.position.set(0,.89,0),D.add(B);let F=new J(new we(.92,1.68),new de({map:c.ticketFrontTex(P),emissiveMap:c.ticketFrontTex(P),emissive:16777215,emissiveIntensity:.55,roughness:.4}));F.position.set(0,.9,.306),D.add(F);let Q=new J(new V(.9,.05,.06),new de({color:16777215,emissive:14216447,emissiveIntensity:1.8}));Q.position.set(0,1.82,.3),D.add(Q),r(U-.52,U+.52,5,6.8,16.1,16.74,"ticket")}{let P=new tt;P.position.set(-11.9,7.3,16.1),s.add(P);let U=new J(new V(3.4,1.75,.08),e.frame);U.position.set(0,0,0),P.add(U);let O=new J(new we(3.24,1.6),new de({map:c.routeMapTex(),emissiveMap:c.routeMapTex(),emissive:16777215,emissiveIntensity:.45,roughness:.5}));O.position.set(0,0,.05),P.add(O);let D=new J(new V(2.4,.05,.1),new de({color:16777215,emissive:16773848,emissiveIntensity:1.4}));D.position.set(0,.905,.06),P.add(D)}{let P=new tt;P.position.set(-17.9,2.25,7.9),P.rotation.y=Math.PI,s.add(P);let U=new J(new V(2.8,1.45,.08),e.frame);P.add(U);let O=new J(new we(2.66,1.32),new de({map:c.routeMapTex(),emissive:16777215,emissiveIntensity:.35,roughness:.5}));O.material.emissiveMap=O.material.map,O.position.set(0,0,.05),P.add(O)}let T=[{x:-2,z:17.35,yaw:0},{x:28.1,z:18.6,yaw:0},{x:9.4,z:42.45,yaw:Math.PI}],E=new de({color:12574936,transparent:!0,opacity:.16,roughness:.08,metalness:.2,side:Ot,depthWrite:!1}),w={};T.forEach((P,U)=>{let{x:O,z:D,yaw:B}=P,F=new tt;F.position.set(O,5,D),F.rotation.y=B,s.add(F);let Q=new V(.07,2.3,.07),k=ut(F,[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]].map(([Ee,Le])=>({geo:Q.clone(),x:Ee,y:1.15,z:Le})),e.metalDark),q=new J(new V(.96,.05,.96),new de({color:3883078,roughness:.7,metalness:.4}));q.position.y=.03,F.add(q);let se=new J(new V(1.06,.14,1.06),e.greenPaint);se.position.set(0,2.36,0),F.add(se);let _e=new J(new V(1.14,.06,1.14),e.metalDark);_e.position.set(0,2.46,0),F.add(_e);let me=new J(new we(.86,1.9),E);me.rotation.y=Math.PI/2,me.position.set(-.44,1.25,0),F.add(me);let Pe=me.clone();Pe.position.x=.44,F.add(Pe);let Oe=new J(new V(.86,2,.05),e.greenPaint);Oe.position.set(0,1.2,-.45),F.add(Oe);let Ne=new J(new we(.82,1.5),E);Ne.position.set(0,1.62,.45),F.add(Ne);let Qe=new J(new V(.92,.07,.06),e.metalDark);Qe.position.set(0,.86,.45),F.add(Qe);let Y=new J(new V(.05,.86,.05),e.metal);Y.position.set(-.44,.44,.45),F.add(Y);let Ht=Y.clone();Ht.position.x=.44,F.add(Ht);let De=new de({color:10133668,roughness:.4,metalness:.6}),ke=new J(new V(.36,.5,.16),De);ke.position.set(0,1.35,-.34),F.add(ke);let Ae=new J(new V(.08,.26,.08),e.frame);Ae.position.set(-.24,1.4,-.28),F.add(Ae);let _t=new J(new Ue(.012,.012,.32,5),e.frame);_t.position.set(-.24,1.2,-.3),_t.rotation.z=.15,F.add(_t);let ze=new J(new we(.1,.14),new de({color:7304312,roughness:.55,metalness:.3}));ze.position.set(.02,1.28,-.255),F.add(ze);let C=new J(new V(.8,.04,.2),e.metalDark);C.position.set(0,.98,-.32),F.add(C);let S=new J(new V(.7,.035,.1),new de({color:16777215,emissive:14674404,emissiveIntensity:1.5,roughness:.5}));S.position.set(0,2.24,.05),F.add(S);let Z=w.t||(w.t=l(c.shutterSignTex("\u516C\u8846\u96FB\u8A71","PUBLIC TELEPHONE \xB7 2004","#7aa89a"))),ce=new J(new we(.9,.2),Z);ce.position.set(0,2.05,.47),F.add(ce);let ae=r(O-.52,O+.52,5,7.5,D-.52,D+.52,"payphone"),te=Math.sin(B),ge=Math.cos(B),fe={id:U,type:"phone",x:O,z:D,yaw:B,frontX:O+te*.95,frontZ:D+ge*.95,standX:O+te*.86,standZ:D+ge*.86,insideX:O-te*.1,insideZ:D-ge*.1,insideYaw:B+Math.PI,collider:ae};n.phoneBooths.push(fe),n.hideSpots.push(fe)});let I=(P,U,O=0,D=e.seat)=>{let B=new tt;B.position.set(P,0,U),B.rotation.y=O,s.add(B);let F=new J(a(2.6,.1,.46,1),D);F.position.y=.46,B.add(F);let Q=new J(a(2.6,.5,.08,1),D);Q.position.set(0,.8,-.22),B.add(Q);for(let k of[-1.05,1.05]){let q=new J(new V(.08,.44,.4),e.metalDark);q.position.set(k,.22,0),B.add(q)}};I(-4.2,7.5),I(4.2,7.5),r(-5.6,-2.8,0,.9,7.15,7.85,"bench"),r(2.8,5.6,0,.9,7.15,7.85,"bench");let b=(P,U,O,D,B)=>{let F=new tt;F.position.set(P,U,O),F.rotation.y=D,s.add(F);let Q=new J(a(2.6,.1,.46,1),B);Q.position.y=.46,F.add(Q);let k=new J(a(2.6,.5,.08,1),B);k.position.set(0,.8,.22),F.add(k);for(let q of[-1.05,1.05]){let se=new J(new V(.08,.44,.4),e.metalDark);se.position.set(q,.22,0),F.add(se)}};b(-8.4,5,16.55,0,e.seat),r(-9.75,-7.05,5,5.9,16.3,16.85,"bench"),b(8.4,5,16.55,0,e.seatRed),r(7.05,9.75,5,5.9,16.3,16.85,"bench"),b(-6.4,5,43.1,Math.PI,e.seat),r(-7.75,-5.05,5,5.9,42.8,43.4,"bench"),b(6.4,5,43.1,Math.PI,e.seatRed),r(5.05,7.75,5,5.9,42.8,43.4,"bench");for(let[P,U,O]of[[-9.3,0,7.5],[7.8,0,7.5],[-17.6,5,16.5],[12.6,5,16.5],[-20.3,5,43.2],[20.3,5,43.2]])i(new Ue(.24,.2,.78,12),e.metal,P,U+.39,O),i(new Ue(.26,.26,.06,12),e.metalDark,P,U+.8,O),i(new Ue(.19,.19,.02,12),e.dark,P,U+.84,O),r(P-.28,P+.28,U,U+.85,O-.28,O+.28,"bin");let A=new de({map:c.wetFloorSignTex(),roughness:.6,emissive:16777215,emissiveIntensity:.12}),z=(P,U,O,D)=>{let B=new tt;B.position.set(P,U,O),B.rotation.y=D,s.add(B);let F=new J(new we(.44,.66),A);F.position.set(0,.34,.1),F.rotation.x=-.2,B.add(F);let Q=new J(new we(.44,.66),A);Q.position.set(0,.34,-.1),Q.rotation.x=.2,Q.rotation.y=Math.PI,B.add(Q);for(let k of[-1,1]){let q=new J(new we(.2,.66),new de({color:13215258,roughness:.6,side:Ot}));q.rotation.y=Math.PI/2,q.position.set(k*.21,.34,0),B.add(q)}};z(-20.2,5,35.5,Math.PI/2),z(-19.6,5,36.9,Math.PI/2),z(1.4,0,4.6,.4);let X=new de({color:9071688,roughness:.95}),ee=new de({color:7099448,roughness:.95}),L=(P,U,O,D,B,F,Q,k)=>{i(new V(D,B,F),k,P,U+B/2,O,0,Q,0),r(P-Math.max(D,F)/2,P+Math.max(D,F)/2,U,U+B,O-Math.max(D,F)/2,O+Math.max(D,F)/2,"boxes")};L(-29,5,27.2,.8,.7,.7,.2,X),L(-28.6,5.7,27.3,.6,.5,.55,-.15,ee),L(28.9,0,2,.9,.8,.7,.1,X),L(29,5,30.3,.7,.6,.7,.3,ee),L(-20.4,5,31,.6,.55,.6,.5,X);{i(new V(.7,.5,.9),e.yellowLine,-20.2,5.55,38.2,0,.1,0),i(new V(.72,.06,.92),new de({color:2763823,roughness:.6}),-20.2,5.82,38.2,0,.1,0);for(let[O,D]of[[-.28,-.36],[.28,-.36],[-.28,.36],[.28,.36]])i(new Ue(.04,.04,.05,8),e.dark,-20.2+O,5.05,38.2+D),i(new Ue(.015,.015,.9,6),e.metal,-20.2+O,5.5,38.2+D);i(new Ue(.02,.02,1.4,6),e.rust,-20.2+.1,6.45,38.2-.2,0,0,.2),r(-20.2-.45,-20.2+.45,5,6.2,38.2-.55,38.2+.55,"cart")}let G=new je({map:c.clockTex(),transparent:!0,toneMapped:!1});for(let[P,U,O,D]of[[9.35,33.5,.82,9.86],[4.05,6,.74,4.85]]){let B=i(new yi(.42,32),G,0,P,U+.012),F=i(new yi(.42,32),G,0,P,U-.012,0,Math.PI);i(new Ue(.012,.012,O,6),e.metalDark,0,D,U)}for(let[P,U,O,D]of[[-19.4,.45,7.83,Math.PI],[19.3,5.45,16.17,0],[-20.92,5.45,40.5,Math.PI/2],[45.72,5.45,27.6,-Math.PI/2]])i(new V(.7,.9,.22),e.redPaint,P,U,O,0,D),i(new we(.5,.66),l(It(128,160,(B,F,Q)=>{B.fillStyle="#b32420",B.fillRect(0,0,F,Q),B.strokeStyle="#f2f2ec",B.lineWidth=4,B.strokeRect(6,6,F-12,Q-12),B.fillStyle="#f2f2ec",B.font=`900 26px ${lt}`,B.textAlign="center",B.fillText("\u6D88\u706B\u5668",F/2,62),B.font=`700 20px ${lt}`,B.fillText("FIRE",F/2,100)})),P+Math.sin(D)*.115,U,O+Math.cos(D)*.115,0,D);for(let[P,U,O]of[[-12,4.6,2.2],[12,4.6,6.5],[-10,9.9,26],[10,9.9,38],[0,9.9,20],[-27,9.9,34]])i(new Xn(.14,10,8),e.dark,P,U,O),i(new Ue(.06,.06,.1,8),e.metalDark,P,U+.12,O);i(new Ue(.2,.18,.55,12),e.metal,-9.9,.3,7.55),r(-10.15,-9.65,0,.9,7.3,7.8,"bin")}function Iv(s,e,t,n){let i=new de({color:16773320,emissive:16751134,emissiveIntensity:2.3,roughness:.42}),r=new de({color:16771248,emissive:16747028,emissiveIntensity:1.5,roughness:.5}),o=Eh("rgba(255,170,60,0.9)"),a=(d,x,_,M,T,E)=>{let w=new Qn({map:o,blending:Jn,transparent:!0,depthWrite:!1,opacity:E}),I=new gi(w);return I.position.set(d,x,_),I.scale.set(M,T,1),I.renderOrder=2,s.add(I),I},l=[],c=[],h=[],u=[],f=[],p=[],g=[],y=[];for(let d=-40;d<=40;d+=10)l.push({geo:new V(.55,.24,.14),x:d,y:2.85,z:-4.4}),c.push({geo:new V(.42,.14,.06),x:d,y:2.85,z:-4.31}),a(d,2.85,-4.18,3.4,3.4,.5);for(let d=-42;d<=42;d+=11.5)h.push({geo:new V(.42,6.2,.34),x:d,y:1.9,z:-4.32});n(dt(88,1.1,3.2,1.1),e.tunnelWet,0,-.55,-4.46,0,0),ut(s,h,e.concreteDark),ut(s,l,e.metalDark),ut(s,c,i);for(let[d,x,_]of[[3.55,.045,e.dark],[3.72,.03,e.rustDark],[3.42,.025,e.metalDark],[4.05,.05,e.dark]])n(new Ue(x,x,87,6),_,0,d,-4.4,0,0,Math.PI/2);for(let d of[-33,-11,11,33])u.push({geo:new V(.36,.5,.16),x:d,y:3.85,z:-4.34}),f.push({geo:new V(.05,.05,.03),x:d+.1,y:4,z:-4.25});ut(s,u,e.metalDark),ut(s,f,new je({color:16724e3,toneMapped:!1}));let m=[[-42.5,-28.2],[-19.2,19.2],[28.2,42.5]];for(let[d,x]of m){let _=(d+x)/2,M=x-d;n(new Ue(.035,.035,M,6),e.dark,_,3.55,7.87,0,0,Math.PI/2),n(new Ue(.022,.022,M,6),e.rustDark,_,3.45,7.87,0,0,Math.PI/2),n(new Ue(.04,.04,M,6),e.metalDark,_,3.85,7.9,0,0,Math.PI/2)}for(let d of[-40,-31,31,40])p.push({geo:new V(.46,.2,.12),x:d,y:4.05,z:7.9}),g.push({geo:new V(.36,.11,.05),x:d,y:4.05,z:7.84}),a(d,4.05,7.72,1.9,1.9,.4);for(let d of[-38,-30,30,38])y.push({geo:new V(.3,.42,.14),x:d,y:3.1,z:7.88});ut(s,p,e.metalDark),ut(s,g,r),ut(s,y,e.metalDark),t.lamps.push({mat:i,light:null,baseIntensity:0,baseEmissive:2.3,group:"platform",name:"tunnelLamps",flickerProne:!0}),t.lamps.push({mat:r,light:null,baseIntensity:0,baseEmissive:1.5,group:"platform",name:"tunnelWallLamps",flickerProne:!0})}function Sd(s,e,t,n,i,r,o){let a=new tt;a.position.set(o.x,5,o.z),a.rotation.y=o.yaw,s.add(a);let l=3,c=4,h=.92,u=.44,f=.56,p=l*h+.12,g=c*u+.14,y=e.metalDark,m=new J(r(p,g,f,1.1),y);m.position.set(0,g/2+.04,0),a.add(m);let d=new J(new V(p*.86,.05,.08),new je({color:16773848,toneMapped:!1}));d.position.set(0,g+1.02,f/2+.12),a.add(d);let x=new J(new V(p*.9,.09,.14),e.metalDark);x.position.set(0,g+1.06,f/2+.07),a.add(x);let _=e.metal.clone();_.color.setHex(12107974),_.roughness=.34,_.metalness=.85;let M=new de({color:329223,roughness:1}),T=It(256,64,(B,F,Q)=>{B.fillStyle="#20262c",B.fillRect(0,0,F,Q),B.fillStyle="#e8e4d2",B.font=`900 34px ${lt}`,B.textAlign="center",B.textBaseline="middle",B.fillText("\u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC",F/2,22),B.fillStyle="#9fc4e0",B.font="700 17px monospace",B.fillText("COIN LOCKERS  \xB7  \xA5300",F/2,50)}),E=new J(new we(2.5,.62),new je({map:T,toneMapped:!1}));E.position.set(0,g+.52,f/2+.03),a.add(E);let w=new J(new V(2.6,.72,.05),e.frame);w.position.set(0,g+.52,f/2),a.add(w);let I=null,b=[],A=[],z=[],X=new de({color:13156512,roughness:.6});for(let B=0;B<c;B++)for(let F=0;F<l;F++){let Q=(F-(l-1)/2)*h,k=.08+B*u+u/2;if(F===o.hideCol&&B===o.hideRow){let se=new J(new V(h-.06,u-.06,.5),M);se.position.set(Q,k,-.02),a.add(se),I=new tt,I.position.set(Q-(h-.08)/2,k,f/2+.02),a.add(I);let _e=new J(r(h-.08,u-.07,.035,.6),_);_e.position.set((h-.08)/2,0,0),I.add(_e);let me=new J(new Ue(.022,.022,.05,8),e.dark);me.rotation.x=Math.PI/2,me.position.set(h-.2,0,.04),I.add(me);let Pe=[];for(let Oe=-1;Oe<=1;Oe++)Pe.push({geo:new V(h-.32,.016,.012),x:(h-.08)/2,y:.06+Oe*.05,z:.024});ut(I,Pe,e.dark),I.rotation.y=o.doorOpen!==void 0?o.doorOpen:-1.35}else b.push({geo:r(h-.08,u-.07,.03,.6),x:Q,y:k,z:f/2+.01}),A.push({geo:new Ue(.018,.018,.04,6),x:Q+h*.32,y:k,z:f/2+.04,rx:Math.PI/2}),z.push({geo:new V(.16,.05,.01),x:Q,y:k+.1,z:f/2+.03})}b.length&&ut(a,b,_),A.length&&ut(a,A,e.dark),z.length&&ut(a,z,X);let ee=Math.abs(Math.sin(o.yaw))>.5,L=ee?f/2+.02:p/2,G=ee?p/2:f/2+.02,P=i(o.x-L,o.x+L,5,5+g+.1,o.z-G,o.z+G,"locker"),U=Math.sin(o.yaw),O=Math.cos(o.yaw),D={id:o.id,type:"locker",x:o.x,z:o.z,yaw:o.yaw,frontX:o.x+U*.95,frontZ:o.z+O*.95,standX:o.x+U*.86,standZ:o.z+O*.86,insideX:o.x-U*.2,insideZ:o.z-O*.2,insideYaw:o.yaw+Math.PI,collider:P,door:I?{pivot:I,open:o.doorOpen!==void 0?o.doorOpen:-1.35,closed:0,cur:o.doorOpen!==void 0?o.doorOpen:-1.35}:null};return t.hideSpots.push(D),D}function Dv(s,e,t,n,i,r,o,a,l){let M=new de({map:t.tex.concourse_floor.diff,normalMap:t.tex.concourse_floor.nor,roughnessMap:t.tex.concourse_floor.rough,color:9870500,roughness:.3,metalness:.42,envMap:e.metal.envMap||null,envMapIntensity:.4});i(o(16,14,2.4,2.4),M,38,5,23,-Math.PI/2);for(let[k,q,se,_e,me]of[[36.5,21.5,3.4,1.8,.2],[41.5,26.2,2.6,1.4,-.3],[44.2,19.5,1.9,1.1,.1]])i(new yi(1,20),e.puddle,k,5.018,q,-Math.PI/2,0,me).scale.set(se/2,_e/2,1);i(o(16,14,2.4,2.4),e.ceilingDark,38,10.2,23,Math.PI/2),ut(s,[...[34,38,42,45].map(k=>({geo:new V(.32,.36,14),x:k,y:10.02,z:23})),{geo:new V(16,.3,.32),x:38,y:10.04,z:23}],e.concreteDark),i(new Ue(.075,.075,16-.4,8),e.rust,38,9.82,16.6,0,0,Math.PI/2),i(new Ue(.055,.055,16-.4,8),e.metalDark,38,9.86,17,0,0,Math.PI/2),i(new Ue(.05,.05,16-.4,8),e.metalDark,38,9.84,29.2,0,0,Math.PI/2),i(new V(16-.4,.06,.34),e.metalDark,38,9.72,23.2),i(o(16,5.2,2.2,2.2),e.wallWhite,38,5+5.2/2,16+.06),i(o(16,1.25,1.6,1.25),e.wallWainscot,38,5+.62,16+.04),i(new V(16,.07,.06),e.metalDark,38,5+1.26,16+.02),r(30,46,5,10.2,16-.2,16+.25),i(o(14,5.2,2.2,2.2),e.wallWhite,46-.06,5+5.2/2,23,0,-Math.PI/2),i(o(14,1.25,1.6,1.25),e.wallWainscot,46-.04,5+.62,23,0,-Math.PI/2),i(new V(.06,.07,14),e.metalDark,46-.02,5+1.26,23),r(46-.25,46+.2,5,10.2,16,30),i(o(16,5.2,2.2,2.2),e.wallWhite,38,5+5.2/2,30-.06,0,Math.PI),i(o(16,1.25,1.6,1.25),e.wallWainscot,38,5+.62,30-.04,0,Math.PI),i(new V(16,.07,.06),e.metalDark,38,5+1.26,30-.02),r(30,46,5,10.2,30-.25,30+.2),i(new V(.5,.5,14),e.concreteDark,30,10.2-.25,23),i(o(6.2,.55,.55,.55),e.tactile,29.2,5.013,23.1,-Math.PI/2);let T=32.45,E=e.metal,w=e.frame,I=new je({color:5111708,toneMapped:!1}),b=new je({color:16728112,toneMapped:!1}),A=new de({color:8837375,transparent:!0,opacity:.34,roughness:.1,metalness:.2,side:Ot,depthWrite:!1}),z=new je({color:4164863,toneMapped:!1}),X=[17.35,20.2,23.25,26.2,28.65],ee=[],L=[],G=[],P=[],U=[],O=[],D=[],B=[];X.forEach((k,q)=>{ee.push({geo:new V(.82,1.02,.52),x:T,y:5+.51,z:k}),L.push({geo:new V(.86,.07,.56),x:T,y:5+1.055,z:k});let se=q%2===0?P:G;se.push({geo:new V(.54,.045,.11),x:T,y:5+1.1,z:k+.17}),se.push({geo:new V(.54,.045,.11),x:T,y:5+1.1,z:k-.17}),B.push({geo:new V(.2,.025,.24),x:T+.12,y:5+1.1,z:k});for(let _e of[-.44,.44])U.push({geo:new V(.03,.42,.42),x:T+_e,y:5+.78,z:k+.04,ry:_e<0?.35:-.35});O.push({geo:new V(.02,.72,.36),x:T-.42,y:5+.5,z:k}),O.push({geo:new V(.02,.72,.36),x:T+.42,y:5+.5,z:k}),D.push({geo:new V(.84,.06,.05),x:T,y:5+1.01,z:k+.27}),r(T-.47,T+.47,5,5+1.16,k-.4,k+.4,"gate")}),ut(s,ee,E),ut(s,L,w),G.length&&ut(s,G,I),P.length&&ut(s,P,b),ut(s,U,A),ut(s,O,e.dark),ut(s,D,e.yellowLine),ut(s,B,z);let F=It(768,160,(k,q,se)=>{k.fillStyle="#0d1b2e",k.fillRect(0,0,q,se),k.fillStyle="#2f9cff",k.fillRect(0,se-16,q,8),k.fillStyle="#ffffff",k.font=`900 62px ${lt}`,k.textAlign="center",k.textBaseline="middle",k.fillText("\u6539\u672D\u53E3  \u5317\u53E3",q/2,60),k.fillStyle="#9fc4e8",k.font="700 30px monospace",k.fillText("TICKET GATES  \xB7  NORTH EXIT",q/2,116)});i(new V(3.6,.86,.07),e.frame,T,8.35,23.1),i(new we(3.48,.76),new je({map:F,toneMapped:!1}),T,8.35,23.14),i(new we(3.48,.76),new je({map:F,toneMapped:!1}),T,8.35,23.06,0,Math.PI);for(let k of[21.5,24.7])i(new Ue(.018,.018,1.4,6),e.metalDark,T,9.5,k);Sd(s,e,n,i,r,a,{id:4,x:39.6,z:16.42,yaw:0,hideCol:1,hideRow:1}),Sd(s,e,n,i,r,a,{id:5,x:-17.8,z:43.56,yaw:Math.PI,hideCol:1,hideRow:1});{let k=new tt;k.position.set(43.2,5,28.4),k.rotation.y=Math.PI,s.add(k);let q=new J(a(2.6,.1,.46,.45),e.moquette);q.position.y=.46,k.add(q);let se=new J(a(2.6,.5,.08,.45),e.moquette);se.position.set(0,.8,.22),k.add(se);for(let _e of[-1.05,1.05]){let me=new J(new V(.08,.44,.4),e.metalDark);me.position.set(_e,.22,0),k.add(me)}r(41.85,44.55,5,5.9,28.05,28.72,"bench")}let Q=new de({map:t.single.poster_lasttrain,emissiveMap:t.single.poster_lasttrain,emissive:16777215,emissiveIntensity:.3,roughness:.45});i(new V(1.9,1.34,.07),e.frame,38.6,7.35,29.9,0,Math.PI),i(new we(1.76,1.2),Q,38.6,7.35,29.85,0,Math.PI),i(new V(.95,1.7,.55),new de({color:3949385,roughness:.42,metalness:.55,envMap:e.metal.envMap||null,envMapIntensity:.5}),36.6,5.85,29.35),i(new we(.8,.5),new je({color:10474751,toneMapped:!1}),36.6,6.35,29.35-.285,0,Math.PI),i(new we(.8,.5),new de({color:793130,roughness:.3}),36.6,6.35,29.35-.29,0,Math.PI),i(new V(.8,.05,.06),new je({color:16769184,toneMapped:!1}),36.6,6.83,29.35-.28),r(36.6-.5,36.6+.5,5,6.75,29.35-.3,29.35+.32,"ticket"),i(new Ue(.24,.2,.78,12),e.metal,31.1,5.39,29.1),i(new Ue(.26,.26,.06,12),e.metalDark,31.1,5.8,29.1),r(30.8,31.4,5,5.85,28.8,29.4,"bin")}function Uv(s,e){let t=new tt,n=new de({color:3818317,roughness:.8,emissive:1975598,emissiveIntensity:1}),i=new de({color:2435891,roughness:.86,emissive:1185307,emissiveIntensity:.85}),r=new de({color:14074540,roughness:.6,emissive:4865844,emissiveIntensity:.75}),o=new de({color:1709844,roughness:.75,emissive:789e3,emissiveIntensity:.6}),a=new je({color:16774098,toneMapped:!1}),l=new je({color:5929620,transparent:!0,opacity:.35,side:ln,blending:Jn,depthWrite:!1});for(let z of[-.11,.11]){let X=new J(new Wn(.085,.62,4,8),i);X.position.set(z,.42,0),t.add(X);let ee=new J(new V(.14,.09,.28),o);ee.position.set(z,.05,.04),t.add(ee)}let c=new J(new Wn(.21,.42,4,10),n);c.scale.set(1.08,1,.72),c.position.y=1.1,t.add(c);let h=new J(new Wn(.225,.44,4,10),l);h.scale.set(1.1,1,.75),h.position.y=1.1,t.add(h);let u=new J(new Ue(.13,.17,.1,10),new de({color:2896440,roughness:.8}));u.position.y=1.44,t.add(u);let f=new tt;f.position.set(-.27,1.36,0);let p=new J(new Wn(.062,.46,4,8),n);p.position.y=-.28,f.add(p);let g=new J(new Xn(.05,8,6),r);g.position.y=-.56,f.add(g),t.add(f);let y=new tt;y.position.set(.27,1.36,0);let m=new J(new Wn(.062,.46,4,8),n);m.position.set(0,-.24,.06),m.rotation.x=.9,y.add(m);let d=new J(new Wn(.05,.34,4,8),n);d.position.set(-.02,-.26,.34),d.rotation.x=1.5,y.add(d);let x=new J(new Xn(.05,8,6),r);x.position.set(-.03,-.26,.54),y.add(x);let _=new J(new Ue(.028,.034,.22,10),o);_.rotation.x=Math.PI/2,_.position.set(-.03,-.24,.68),y.add(_);let M=new J(new yi(.036,12),a);M.position.set(-.03,-.24,.795),y.add(M);let T=new Qn({map:Eh("rgba(255,238,200,0.95)"),blending:Jn,transparent:!0,depthWrite:!1,opacity:.85}),E=new gi(T);E.scale.set(.55,.55,1),E.position.set(-.03,-.24,.82),y.add(E),t.add(y);let w=new tt;w.position.y=1.6;let I=new J(new Xn(.115,14,12),r);I.scale.set(.92,1.08,.96),w.add(I);let b=new J(new Xn(.122,14,10,0,Math.PI*2,0,Math.PI*.58),o);b.position.y=.012,b.rotation.x=-.16,w.add(b);let A=new J(new Xn(.127,14,10),l);A.scale.set(.94,1.1,.98),w.add(A),t.add(w),t.traverse(z=>{z.layers.set(1)}),t.position.set(0,0,-1.5),s.add(t),e.proxy={group:t,armL:f,armR:y,head:w,torso:c,torchGlow:E}}function Nv(s){let e=[[-25,4],[-15,4],[-5,4],[5,4],[15,4],[25,4],[-23.7,6.5],[-23.7,10.5],[-23.7,14.5],[-23.7,18.2],[23.7,6.5],[23.7,10.5],[23.7,14.5],[23.7,18.2],[-15,19.5],[-8,19.5],[8,19.5],[15,19.5],[-15,26],[-8,26],[0,26.6],[8,26],[15,26],[25,26],[-17,31],[-8,31],[0,31],[8,31],[15,31],[25,31],[-17,37],[-8,37],[0,37.5],[8,37],[15,37],[25,37],[-15,41.3],[-8,41.3],[0,42.2],[8,41.3],[15,41.3],[-23,24.5],[27.2,34],[-13,41.9],[0,43],[13,41.9],[-37,4],[37,4],[33,22.5],[38.5,18.9],[43.2,22.5],[38.5,27.2],[33,27.2]],t=[[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[7,8],[8,9],[5,10],[10,11],[11,12],[12,13],[9,14],[13,17],[14,15],[15,16],[16,17],[18,19],[19,20],[20,21],[21,22],[22,23],[24,25],[25,26],[26,27],[27,28],[28,29],[30,31],[31,32],[32,33],[33,34],[34,35],[36,37],[37,38],[38,39],[39,40],[14,18],[15,19],[16,21],[17,22],[18,24],[19,25],[20,26],[21,27],[22,28],[23,29],[24,30],[25,31],[26,32],[27,33],[28,34],[29,35],[30,36],[31,37],[32,38],[33,39],[34,40],[41,18],[42,29],[42,35],[43,36],[43,37],[44,38],[45,40],[45,39],[46,0],[47,5],[48,23],[48,49],[49,50],[50,51],[51,52],[52,48],[52,23]];s.waypoints=e.map(([n,i])=>({x:n,z:i})),s.graph=e.map(()=>[]);for(let[n,i]of t)s.graph[n].push(i),s.graph[i].push(n)}function ni(s,e,t){return t<8?t<-.1&&(e<-14.6||e>14.6)?-1.15:0:t<16?e>=-27.6&&e<=-19.9||e>=19.9&&e<=27.6?Math.max(0,Math.min(5,(t-8)/8*5)):0:5}function La(s,e,t,n,i,r,o){let a=e.x+t;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||a+i>c.minX&&a-i<c.maxX&&e.z+i>c.minZ&&e.z-i<c.maxZ&&(t>0?a=c.minX-i:t<0&&(a=c.maxX+i)));e.x=a;let l=e.z+n;for(let c of s.colliders)c.enabled&&(o+r<=c.minY+.05||o+.35>=c.maxY||e.x+i>c.minX&&e.x-i<c.maxX&&l+i>c.minZ&&l-i<c.maxZ&&(n>0?l=c.minZ-i:n<0&&(l=c.maxZ+i)));e.z=l}function bh(s,e,t,n,i,r,o){let a=i-e,l=r-t,c=o-n,h=Math.hypot(a,c),u=Math.max(2,Math.ceil(h/.8));for(let f=1;f<u;f++){let p=f/u,g=e+a*p,y=t+l*p,m=n+c*p;for(let d of s.colliders)if(d.enabled&&!(d.tag==="edge"||d.tag==="vending"||d.tag==="bench"||d.tag==="bin"||d.tag==="counter"||d.tag==="ticket"||d.tag==="boxes"||d.tag==="cart")&&g>d.minX&&g<d.maxX&&y>d.minY&&y<d.maxY&&m>d.minZ&&m<d.maxZ)return!1}return!0}function Pd(s){let e=new Map,t=new Map,n=s.clone();return Ld(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ld(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Ld(s.children[n],e.children[n],t)}var lr=2.25,Id=2,Bv=.9435,Ua=null;function Ud(s){Ua=s}function Dd(s){let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,s),n.addColorStop(.35,s.replace(/[\d.]+\)$/,"0.55)")),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let i=new In(e);return i.colorSpace=ft,i}var Ia=null,Da=null;function Ov(s){let e=s==="guardian";Ia||(Ia=Dd("rgba(255,60,40,0.95)")),Da||(Da=Dd("rgba(196,255,224,0.92)"));let t=new tt,n=e?1.57:1.41;t.scale.setScalar(n);let i=null,r=null,o={},a=null,l=null,c=null,h=null;if(Ua&&Ua.scene){let d=Pd(Ua.scene);d.traverse(x=>{if(x.isBone&&(o[x.name]=x),x.isSkinnedMesh){r=x,x.frustumCulled=!1;let _=x.material.clone();_.name="clown_"+s,_.metalness=.08,_.roughness=.86,_.normalScale=new pe(1.1,1.1),e?(_.color.setHex(10126472),_.emissive=new Ce(2753799),_.emissiveIntensity=.6):(_.color.setHex(15262940),_.emissive=new Ce(659476),_.emissiveIntensity=.5),x.material=_}}),i=new tt,i.add(d),i.position.y=Bv,t.add(i),a=o.Head||null}else{i=new tt;let d=new de({color:e?8006186:14209736,roughness:.8}),x=new J(new Wn(.35,.9,4,10),d);x.position.y=1.25,i.add(x);let _=new J(new Xn(.3,14,12),d);_.position.y=2,i.add(_),a=new Rt,a.position.set(0,2,.2),i.add(a),o={Head:a},t.add(i)}let u=[[.058,.148,.152],[-.058,.148,.152]];l=new Qn({map:e?Ia:Da,blending:Jn,transparent:!0,depthWrite:!1,opacity:.5});let f=a||t,p=d=>{let x=new gi(l);return x.position.set(d[0],d[1],d[2]),x.scale.set(e?.28:.22,e?.15:.125,1),x.renderOrder=4,f.add(x),x};c=p(u[0]),h=p(u[1]);let g=new Qn({map:e?Ia:Da,blending:Jn,transparent:!0,depthWrite:!1,opacity:0}),y=new gi(g);y.position.set(0,.145,.16),y.scale.set(.64,.46,1),y.renderOrder=3,f.add(y);let m=o.Hips?o.Hips.position.y:-.3;return{group:t,body:i,skinned:r,bones:o,headBone:a,glowMat:l,haloMat:g,halo:y,glowL:c,glowR:h,scale:n,hipsRestY:m,kind:s}}var cr=class{constructor(e,t,n={}){if(this.world=t,this.kind=n.kind||"roamer",this.guardian=this.kind==="guardian",this.exit=n.exit||null,this.rig=Ov(this.kind),this.mesh=this.rig.group,this.eyeGlow=this.rig.glowL,this.glowMat=this.rig.glowMat,e.add(this.mesh),this.time=Math.random()*100,this.search=null,this.seed=Math.random()*6.283,this.phase=Math.random()*6,this.jawCur=.08,this.armReach=0,this.scareT=0,this.twitchT=0,this.nextTwitch=1.2+Math.random()*3.5,this.dark=0,this.eyeTarget=1,this.laughT=0,this.voiceCd=0,this.guardian)this.x=this.exit.guard.x,this.z=this.exit.guard.z,this.y=5,this.homeX=this.x,this.homeZ=this.z,this.homeYaw=this.exit.guard.yaw,this.yaw=this.homeYaw,this.state="guard",this.alerted=!1,this.lungeCd=0,this.lungeT=0,this.attackCd=0,this.exhausted=!1,this.radius=.55,this.speed=0,this.aggro=0;else{let i=n.start||t.waypoints[n.startNode||0];this.node=n.startNode||0,this.x=i.x+(Math.random()-.5)*.6,this.z=i.z+(Math.random()-.5)*.6,this.y=ni(t,this.x,this.z),this.yaw=Math.random()*Math.PI*2,this.targetNode=t.graph[this.node][Math.floor(Math.random()*t.graph[this.node].length)]||this.node,this.prevNode=this.node,this.state="wander",this.radius=.5,this.speed=0,this.growlT=2+Math.random()*6,this.footT=0,this.detectT=0,this.lostT=0,this.stuckT=0,this.lastX=this.x,this.lastZ=this.z,this.attackCd=0,this.lungeAnim=0,this.returnNode=null}this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}headWorld(e){let t=this.rig;this.mesh.updateMatrixWorld(!0);let n=e||new N;return t.headBone?(n.set(0,.145,.14),t.headBone.localToWorld(n),n):(n.set(this.x,this.y+2.7,this.z),n)}_face(e,t,n,i=8){if(Math.abs(e)+Math.abs(t)<1e-4)return;let o=Math.atan2(e,t)-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,n*i)}_moveToward(e,t,n,i){let r=e-this.x,o=t-this.z,a=Math.hypot(r,o);if(a<.001)return this.speed=0,a;let l=r/a,c=o/a,h=Math.min(a,n*i),u={x:this.x,z:this.z};La(this.world,u,l*h,c*h,this.radius,2.5,this.y),u.z<lr&&(this.y<.35&&this.z>=lr?u.z=lr:u.z=Math.max(u.z,lr));let f=Math.hypot(u.x-this.x,u.z-this.z);return this.x=u.x,this.z=u.z,this.y=ni(this.world,this.x,this.z),this._face(r,o,i,this.state==="chase"?10:5),this.speed=i>0?f/i:0,a}scare(){this.scareT=1,this.jawCur=.85,this._applyPose(.016)}beginSearch(e){this.search={booth:e,phase:"approach",t:0,soundT:.6},this.state="search",this.speed=2.9,this.attackCd=0,this.lostT=0}endSearch(e){this.search&&(this.search.phase="leave",this.search.t=0,this.search.success=!!e,this.speed=0,e&&(this.state="return",this.returnNode=null,this.lostT=0,this.growlT=1.5))}_updateSearch(e,t){let n=this.search;if(!n)return;let i=n.booth;if(n.t+=e,n.soundT-=e,n.phase==="approach")this._moveToward(i.standX,i.standZ,3,e)<.32&&(n.phase="inspect",n.t=0,this.speed=0,this._face(i.x-this.x,i.z-this.z,e,14),t.cb&&t.cb.onGrowl&&t.cb.onGrowl(this,!1));else if(n.phase==="inspect")this.speed=0,this._face(i.x-this.x,i.z-this.z,e,7),n.soundT<=0&&(n.soundT=2.2+Math.random()*1.8,t.cb&&t.cb.onGrowl&&t.cb.onGrowl(this,!1));else if(n.phase==="leave")if(this.speed=0,n.success){let o=Math.atan2(i.x-this.x,i.z-this.z)+Math.PI+Math.sin(n.t*1.4)*.5-this.yaw;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.yaw+=o*Math.min(1,e*2.2),n.t>1.3&&(this.search=null,this.state="return",this.returnNode=null,this.lostT=0)}else n.t>.45&&(this.search=null)}_applyPose(e){let t=this.rig,n=t.bones,i=this.guardian,r=this.state==="chase"||this.state==="lunge"||this.state==="retreat",o=this.scareT>0,a=this.phase;this.time+=e;let l=this.time,c=this.seed||0,h=Math.sin(a),u=Math.cos(a),f=Math.min(1.4,this.speed/1.5),p=this.search,g=!!(p&&p.phase==="inspect"),y=!!(p&&p.phase==="leave");this.nextTwitch-=e,this.nextTwitch<=0&&(this.nextTwitch=1+Math.random()*4,this.twitchT=.14+Math.random()*.24),this.twitchT>0&&(this.twitchT-=e);let m=this.twitchT>0,d=(B,F,Q,k)=>{let q=n[B];q&&q.rotation.set(F,Q,k)},x=r?.44:.3,_=i?.86:.68;d("ThighL",h*x*f-(r?.08:.02),0,-.02),d("ThighR",-h*x*_*f-(r?.05:0),0,.03),d("ShinL",Math.max(0,-h)*(r?.62:.46)*f+.05+(r?.14:0)),d("ShinR",Math.max(0,h)*(r?.52:.32)*f+.16+(r?.12:0)),d("FootL",-Math.max(0,h)*.22*f-(r?.04:0),0,0),d("FootR",.2-Math.max(0,-h)*.06*f,0,0);let M=Math.abs(u)*(r?.05:.032)*f,T=Math.sin(l*1.4+c)*.012;n.Hips&&(n.Hips.position.y=t.hipsRestY+M+T-(r?i?.02:.04:0),n.Hips.rotation.set(r?.06:.01,-h*.14*f,h*(i?.06:.1)*f+(i?0:.05)+Math.sin(l*.7+c)*.03)),d("Spine",(r?.1:.02)+h*.02*f,h*.05*f,h*.05*f);let E=(i?.06:.05)+Math.sin(l*.9+c)*.03+f*.05*(i?1:.8),w=h*(r?.18:.1)*f,I=(i?.02:.08)+h*(i?.07:.1)*f+Math.sin(l*.6+c)*.04;r&&(E+=i?.19:.22),g&&(E=.2+Math.sin(l*1.2)*.03,w=Math.sin(l*.9)*.1,I=Math.sin(l*.7+c)*.07),y&&(E=.04),o&&(E=-.05,w=Math.sin(l*51)*.04,I=Math.sin(l*47)*.04),d("Chest",E,w,I);let b,A,z,X,ee,L;if(g)b=.2+Math.sin(l*1.1)*.05,z=Math.sin(l*.9+c)*.24+(m?Math.cos(l*55)*.12:0),A=Math.sin(l*1.4+c)*.2,X=-.1+Math.sin(l*.8)*.06,L=-.18+Math.sin(l*1.6+c)*.26+(m?Math.sin(l*70)*.2:0),ee=Math.sin(l*2.1+c)*.3;else if(y)b=.08,z=p&&p.success?.26:.08,A=Math.sin(l*2.4)*.34,X=.02,L=p&&p.success?.24:.12,ee=Math.sin(l*3.1)*.4;else if(o)b=-.1+Math.sin(l*62)*.03,z=(i?.04:-.1)+Math.sin(l*62)*.04,A=Math.sin(l*51)*.07,X=-.14+Math.sin(l*73)*.04,L=(i?.04:-.08)+Math.cos(l*67)*.07,ee=Math.sin(l*88)*.1;else if(r)b=.16+Math.sin(l*9)*.05,z=(i?.08:-.14)+Math.sin(a)*.08,A=Math.sin(a*.5)*.1,X=-.22+Math.sin(l*13)*.06,L=(i?.08:-.16)+Math.sin(l*9)*.1+(m?Math.sin(l*80)*.18:0),ee=Math.sin(l*15)*.12;else{let B=i?.1:.3;b=(i?.06:.14)+Math.sin(l*.8+c)*.08+(m?Math.sin(l*70)*.08:0),z=B+Math.sin(l*.47+c)*(i?.06:.12)+(m?Math.cos(l*60)*.14:0),A=Math.sin(l*.6+c)*.22,X=.05+Math.sin(l*1.1)*.05,L=(i?.04:.26)+Math.sin(l*.43+c)*.1+(m?Math.cos(l*75)*.24:0),ee=Math.sin(l*.63+c)*(i?.18:.26)+(this.alerted&&i?.18:0)}d("Neck",b,A,z),d("Head",X,ee,L);let G=o?1:r?.95:this.alerted&&i?.5:0;this.armReach+=(G-this.armReach)*Math.min(1,e*7);let P=this.armReach;if(g){let B=Math.sin(l*2.6+c)*.06;d("UpperArmL",-.42+B,0,.2+Math.sin(l*1.7)*.05),d("UpperArmR",-.42-B,0,-.2+Math.sin(l*1.7)*.05),d("ForearmL",-.18+Math.sin(l*1.9)*.08,0,.05),d("ForearmR",-.18+Math.cos(l*2.1)*.08,0,-.05),d("HandL",-.18+Math.sin(l*5.2)*.14,0,Math.sin(l*2.3)*.12),d("HandR",-.18+Math.cos(l*4.7)*.14,0,Math.cos(l*2.1)*.12)}else if(o){let B=Math.sin(l*55)*.05;d("UpperArmL",-.42+B,0,.26),d("UpperArmR",-.42-B,0,-.26),d("ForearmL",-.2,0,.06),d("ForearmR",-.2,0,-.06),d("HandL",-.25+Math.sin(l*47)*.1,0,0),d("HandR",-.25+Math.cos(l*45)*.1,0,0)}else if(r){let B=Math.sin(a);d("UpperArmL",-.34+B*.16,0,.13+Math.abs(B)*.05),d("UpperArmR",-.34-B*.16,0,-.13-Math.abs(B)*.05),d("ForearmL",-.2-(1-B)*.05,0,.04),d("ForearmR",-.2-(1+B)*.05,0,-.04),d("HandL",-.1+Math.sin(l*15)*.1,0,0),d("HandR",-.1+Math.cos(l*13)*.1,0,0)}else{let B=Math.sin(a-.7)*.2*f,F=Math.sin(l*1.25+c)*.04,Q=(i?.07:.045)+P*.1+Math.sin(l*.8+c)*.03;d("UpperArmL",B*(1-P)+F+-.28*P,0,Q),d("UpperArmR",-B*(1-P)+(F+Math.sin(l*.9)*.03)+-.28*P,0,-Q),d("ForearmL",-.05-P*.2+Math.sin(a*.5)*.03,0,.02),d("ForearmR",-.08-P*.18+Math.sin(a*.5+1.2)*.03,0,-.02),d("HandL",-.06-P*.15+Math.sin(l*1.7)*.06,0,Math.sin(l*1.1)*.05),d("HandR",-.08-P*.15+Math.cos(l*1.5)*.06,0,Math.cos(l*1.3)*.05)}let U=(this.alerted?1:0)+(r?1:0)+(o?1:0)+(g?1:0),O=this.dark||0,D=i?.5:.42;if(this.glowMat){this.glowMat.opacity=Math.min(1,D+U*.3+O*.3+Math.sin(l*5)*.05);let B=1+O*.6+U*.35+(o?.4:0);t.glowL&&t.glowL.scale.set((i?.28:.22)*B,(i?.15:.125)*B,1),t.glowR&&t.glowR.scale.copy(t.glowL.scale)}if(t.haloMat){t.haloMat.opacity=Math.min(.75,(r?.28:0)+(o?.5:0)+(g?.16:0)+O*.12+Math.sin(l*7)*.04);let B=(i?.72:.6)*(1+(o?.35:0)+Math.sin(l*9)*.04);t.halo&&t.halo.scale.set(B,B*.72,1)}}_animate(e){let t=this.speed>.15,n=this.state==="chase"||this.state==="lunge";this.phase+=e*(t?(n?11.6:6.4)*Math.min(1.4,.55+this.speed*.24):1.35),this._applyPose(e)}update(e,t){let n=t.player,i=t.cb,r=!!n.hidden,o=n.x,a=n.y,l=n.z,c=l<Id&&a<1;this.dark=t.dark||0;let h=Math.hypot(o-this.x,l-this.z);if(this.lungeAnim=Math.max(0,this.lungeAnim-e),this.attackCd>0&&(this.attackCd-=e),this.frozen){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.scareT>0){this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.search){this._updateSearch(e,t),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}if(this.guardian){let m=h<25&&bh(this.world,this.x,7.55,this.z,o,a+1.5,l);if(this.lungeCd>0&&(this.lungeCd-=e),this.state==="guard")if(!r&&h<9.6&&m)this.alerted||(this.alerted=!0,this.eyeTarget=3,i.onBlocked(this.exit),i.onGrowl(this,!0)),this._face(o-this.x,l-this.z,e,4),h<6.4&&this.lungeCd<=0?(this.state="lunge",this.lungeT=1.25,this.lungeCd=2.6,this.lungeAnim=1,i.onGrowl(this,!1)):h>14&&(this.alerted=!1),this.speed=0;else{let d=this.homeX-this.x,x=this.homeZ-this.z;Math.hypot(d,x)>.15?this._moveToward(this.homeX,this.homeZ,2.9,e):(this.speed=0,this._face(Math.sin(this.homeYaw),Math.cos(this.homeYaw),e,3)),this.alerted&&h>14&&(this.alerted=!1)}else if(this.state==="lunge"){r&&(this.state="retreat"),this.lungeT-=e;let d=o-this.x,x=l-this.z,_=Math.hypot(d,x)||1,M=1.6,T;if(_>M+.04?T=this._moveToward(this.x+d/_*(_-M),this.z+x/_*(_-M),6.15,e):(this.speed=0,this._face(d,x,e,10),T=_),T<2.02&&this.attackCd<=0&&!c&&!r){let E=(o-this.x)/(T||1),w=(l-this.z)/(T||1);i.onAttack(38,E,w,"guardian",this),this.attackCd=1.5,this.lungeT=.2}(this.lungeT<=0||T<1.25)&&(this.state="retreat")}else this.state==="retreat"&&this._moveToward(this.homeX,this.homeZ,3.9,e)<.4&&(this.state="guard",this.eyeTarget=this.alerted?3:1);this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw;return}let u=this.y+2.05;this.detectT-=e,this.growlT-=e,this.footT-=e,this.voiceCd>0&&(this.voiceCd-=e),this.detectT<=0&&(this.detectT=.18,this._los=!c&&h<26?bh(this.world,this.x,u,this.z,o,a+1.4,l):!1,this._distP=h);let f=this._distP!==void 0?this._distP:h,p=10.5+(n.sprinting?3.2:0)+(n.exhausted?1.5:0),g=!c&&!r&&f<p&&this._los;if(this.state==="wander"||this.state==="return"?(g||!c&&!r&&f<2.4)&&(this.state="chase",this.lostT=0,i.onChaseStart&&i.onChaseStart(this),i.onGrowl(this,!1)):this.state==="chase"&&(r?(this.state="return",this.returnNode=null,this.lostT=0):g?this.lostT=0:this.lostT+=e,!r&&(f>24||this.lostT>4.5)&&(this.state="return",this.returnNode=null,this.lostT=0)),this.state==="wander"||this.state==="return"){let y,m=x=>{let _=this.world.waypoints[x];return!!_&&_.z<8&&Math.abs(_.x)<12},d=x=>{let _=(this.world.graph[x]||[0]).filter(E=>!m(E));_.length||(_=[x]);let M=_.filter(E=>E!==this.prevNode),T=M.length?M:_;return T[Math.floor(Math.random()*T.length)]};if(this.state==="return"&&this.returnNode===null){let x=0,_=1e9;for(let M=0;M<this.world.waypoints.length;M++){let T=this.world.waypoints[M];if(T.z<16&&this.y>2.5)continue;let E=(T.x-this.x)**2+(T.z-this.z)**2;E<_&&!m(M)&&(_=E,x=M)}this.returnNode=x,this.targetNode=x}this.state==="wander"?((this.targetNode===void 0||this.targetNode===null||m(this.targetNode))&&(this.targetNode=d(this.node)),y=this.world.waypoints[this.targetNode],this._moveToward(y.x,y.z,1.7,e)<.65&&(this.prevNode=this.node,this.node=this.targetNode,this.targetNode=d(this.node))):(y=this.world.waypoints[this.returnNode],this._moveToward(y.x,y.z,2.8,e)<.8&&(this.node=this.returnNode,this.targetNode=d(this.node),this.returnNode=null,this.state="wander"))}else if(this.state==="chase"){let m=o,d=l<lr?lr:l,x=m-this.x,_=d-this.z,M=Math.hypot(x,_);if(M>1.52+.04){let T=(M-1.52)/M;this._moveToward(this.x+x*T,this.z+_*T,4.95,e)}else this.speed=0,this._face(x,_,e,10);if(!r&&h<1.98&&this.attackCd<=0&&!c&&l>=Id){let T=(o-this.x)/(h||1),E=(l-this.z)/(h||1);i.onAttack(26,T,E,"roamer",this),this.attackCd=1.6,this.lungeAnim=.6,this.speed=0}}if(this.stuckT+=e,this.stuckT>1.2){if(Math.hypot(this.x-this.lastX,this.z-this.lastZ)<.25)if(this.state==="wander"){let m=this.world.graph[this.node]||[0];this.targetNode=m[Math.floor(Math.random()*m.length)]}else this.state==="return"&&this.returnNode!==null&&(this.returnNode=null);this.lastX=this.x,this.lastZ=this.z,this.stuckT=0}this.growlT<=0&&h<20&&(this.growlT=4.5+Math.random()*5.5,i.onGrowl(this,!1)),this.footT<=0&&this.speed>.4&&(this.footT=this.state==="chase"?.32:.52,h<16&&i.onFootstep(this)),this._animate(e),this.mesh.position.set(this.x,this.y,this.z),this.mesh.rotation.y=this.yaw}};var to=["ko","ja","en"];var Nd="se_ui_lang",Bd="se_voice_lang";function Od(s,e){try{let t=localStorage.getItem(s);if(to.includes(t))return t}catch{}return e}var ii=Od(Nd,"ko"),hr=Od(Bd,ii),kd=[];function Hd(s){kd.push(s)}function Fd(){for(let s of kd)try{s()}catch{}}function ur(){return ii}function Oa(){return hr}function Na(s){if(!(!to.includes(s)||s===ii)){ii=s;try{localStorage.setItem(Nd,s)}catch{}zd(),Fd()}}function Ba(s){if(!(!to.includes(s)||s===hr)){hr=s;try{localStorage.setItem(Bd,s)}catch{}Fd()}}var kv={"doc.title":{ko:"\uC9C0\uD558\uCCA0 \uD0C8\uCD9C \xB7 SUBWAY ESCAPE",ja:"\u5730\u4E0B\u9244\u8131\u51FA \xB7 SUBWAY ESCAPE",en:"SUBWAY ESCAPE"},"title.brand":{ko:"\uC9C0\uD558\uCCA0 \uD0C8\uCD9C",ja:"\u5730\u4E0B\u9244\u8131\u51FA",en:"SUBWAY ESCAPE"},"title.kicker":{ko:"VHS-C \xB7 2004.08.17 \xB7 00:17 AM",ja:"VHS-C \xB7 2004.08.17 \xB7 00:17 AM",en:"VHS-C \xB7 2004.08.17 \xB7 00:17 AM"},"title.desc":{ko:"\uB9C9\uCC28\uAC00 \uB5A0\uB09C <b>\uC544\uC624\uBC14\uC5ED(\u9752\u8449\u99C5)</b>. \uB300\uD569\uC2E4\uC5D0\uB294 <b>1\uBC88~5\uBC88 \uCD9C\uAD6C</b>\uAC00 \uC788\uACE0, \uADF8\uC911 <b>3\uACF3\uC740 \uAD34\uBB3C\uC774 \uB9C9\uACE0 \uC788\uB2E4.</b><br>\uC9C4\uC9DC \uD0C8\uCD9C\uAD6C <b>2\uACF3</b>\uC744 \uCC3E\uC544\uB77C. \uAD34\uBB3C\uC5D0\uAC8C \uCAD3\uAE30\uBA74 <b>\uACF5\uC911\uC804\uD654 \uBD80\uC2A4 \xB7 \uD654\uC7A5\uC2E4 \uCE78 \xB7 \uCF54\uC778 \uB77D\uCEE4</b>\uC5D0 \uC228\uC5B4 \uC228\uC744 \uCC38\uC544 \uC218\uC0C9\uC744 \uB530\uB3CC\uB9AC\uACE0, <b>\uC77C\uBCF8 \uC790\uD310\uAE30</b>\uC758 \uC5D0\uB108\uC9C0 \uB4DC\uB9C1\uD06C\uB97C \uD65C\uC6A9\uD574\uB77C.",ja:"\u7D42\u96FB\u304C\u53BB\u3063\u305F<b>\u9752\u8449\u99C5</b>\u3002\u30B3\u30F3\u30B3\u30FC\u30B9\u306B\u306F<b>1\u301C5\u756A\u51FA\u53E3</b>\u304C\u3042\u308A\u3001\u305D\u306E\u3046\u3061<b>3\u304B\u6240\u306F\u602A\u7269\u304C\u3075\u3055\u3044\u3067\u3044\u308B\u3002</b><br>\u672C\u7269\u306E\u51FA\u53E3<b>2\u304B\u6240</b>\u3092\u898B\u3064\u3051\u51FA\u305B\u3002\u8FFD\u308F\u308C\u305F\u3089<b>\u516C\u8846\u96FB\u8A71\u30FB\u30C8\u30A4\u30EC\u306E\u500B\u5BA4\u30FB\u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC</b>\u306B\u96A0\u308C\u3066\u606F\u3092\u6B62\u3081\u3001\u635C\u7D22\u3092\u3084\u308A\u904E\u3054\u305B\u3002<b>\u65E5\u672C\u306E\u81EA\u8CA9\u6A5F</b>\u306E\u30A8\u30CA\u30B8\u30FC\u30C9\u30EA\u30F3\u30AF\u3082\u6D3B\u7528\u3057\u308D\u3002",en:"The last train has left <b>Aoba Station</b>. The concourse has <b>Exits 1\u20135</b>, and <b>three of them are blocked by monsters.</b><br>Find the <b>two real exits</b>. When chased, hide in a <b>phone booth, toilet stall or coin locker</b> and hold your breath to outlast the search \u2014 and use the <b>Japanese vending machines</b> for an energy drink."},"title.key.move":{ko:"\uC774\uB3D9",ja:"\u79FB\u52D5",en:"MOVE"},"title.key.sprint":{ko:"\uC2A4\uD504\uB9B0\uD2B8 \xB7 \uC18C\uC9C4 \uC2DC \uD0C8\uC9C4",ja:"\u30B9\u30D7\u30EA\u30F3\u30C8\u30FB\u4F7F\u3044\u5207\u308B\u3068\u75B2\u52B4",en:"SPRINT \xB7 exhausts stamina"},"title.key.jump":{ko:"\uC810\uD504",ja:"\u30B8\u30E3\u30F3\u30D7",en:"JUMP"},"title.key.look":{ko:"\uC2DC\uC120 (\uD3EC\uC778\uD130 \uB77D)",ja:"\u8996\u70B9\uFF08\u30DD\u30A4\u30F3\u30BF\u30ED\u30C3\u30AF\uFF09",en:"LOOK (pointer lock)"},"title.key.use":{ko:"\uC790\uD310\uAE30 \xB7 \uC228\uAE30",ja:"\u81EA\u8CA9\u6A5F\u30FB\u96A0\u308C\u308B",en:"VEND \xB7 HIDE"},"title.key.pause":{ko:"\uC77C\uC2DC\uC815\uC9C0",ja:"\u4E00\u6642\u505C\u6B62",en:"PAUSE"},"title.key.touch":{ko:"\uBAA8\uBC14\uC77C \uC790\uB3D9 \uC9C0\uC6D0",ja:"\u30E2\u30D0\u30A4\u30EB\u81EA\u52D5\u5BFE\u5FDC",en:"TOUCH supported"},"title.start":{ko:"\u25B6  \uAC8C\uC784 \uC2DC\uC791",ja:"\u25B6  \u30B2\u30FC\u30E0\u958B\u59CB",en:"\u25B6  START GAME"},"title.foot":{ko:"\u{1F3A7} \uD5E4\uB4DC\uD3F0 \uAD8C\uC7A5 \xB7 2000\uB144\uB300 \uD734\uB300\uD3F0 / VHS \uBC14\uB514\uCEA0 \xB7 \uAD34\uBB3C 3\uB9C8\uB9AC \uC21C\uCC30 \uC911",ja:"\u{1F3A7} \u30D8\u30C3\u30C9\u30DB\u30F3\u63A8\u5968 \xB7 2000\u5E74\u4EE3\u306E\u643A\u5E2F / VHS \u30DC\u30C7\u30A3\u30AB\u30E0 \xB7 \u602A\u72693\u4F53\u304C\u5DE1\u56DE\u4E2D",en:"\u{1F3A7} Headphones recommended \xB7 2000s phone / VHS bodycam \xB7 3 monsters patrolling"},"settings.uiLang":{ko:"UI \uC5B8\uC5B4",ja:"UI\u8A00\u8A9E",en:"UI language"},"settings.voiceLang":{ko:"\uAD34\uBB3C \uBAA9\uC18C\uB9AC",ja:"\u602A\u7269\u306E\u58F0",en:"Monster voice"},"hud.hp":{ko:"\uCCB4\uB825 HP",ja:"\u4F53\u529B HP",en:"HP"},"hud.stamina":{ko:"\uC2A4\uD0DC\uBBF8\uB098 STAMINA",ja:"\u30B9\u30BF\u30DF\u30CA STAMINA",en:"STAMINA"},"hud.exhausted":{ko:"\uD0C8\uC9C4 \u2014 \uD68C\uBCF5 \uC911",ja:"\u75B2\u52B4 \u2014 \u56DE\u5FA9\u4E2D",en:"EXHAUSTED \u2014 recovering"},"hud.sprinting":{ko:"\uC2A4\uD504\uB9B0\uD2B8",ja:"\u30B9\u30D7\u30EA\u30F3\u30C8",en:"SPRINT"},"hud.vendRecharge":{ko:"\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804",ja:"\u81EA\u8CA9\u6A5F \u518D\u5145\u586B",en:"VENDING RECHARGE"},"hud.objective":{ko:"\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C",ja:"\u51FA\u53E31\u301C5\u306E\u3046\u3061\u602A\u7269\u304C\u3044\u306A\u30442\u304B\u6240\u3092\u898B\u3064\u3051\u3066\u8131\u51FA\u3057\u308D",en:"Find the 2 exits without a monster among 1\u20135 and escape"},"prompt.vendCool":{ko:"\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804 \uC911 \xB7 <b>{n}\uCD08</b>",ja:"\u81EA\u8CA9\u6A5F \u518D\u5145\u586B\u4E2D \xB7 <b>{n}\u79D2</b>",en:"Vending recharging \xB7 <b>{n}s</b>"},"prompt.vendUse":{ko:"<kbd>E</kbd> \uC790\uD310\uAE30\uC5D0\uC11C \uC74C\uB8CC \uBF51\uAE30",ja:"<kbd>E</kbd> \u81EA\u8CA9\u6A5F\u3067\u98F2\u307F\u7269\u3092\u8CB7\u3046",en:"<kbd>E</kbd> Get a drink from the vending machine"},"prompt.hidePhone":{ko:"<kbd>E</kbd> \uACF5\uC911\uC804\uD654 \uBD80\uC2A4\uC5D0 \uC228\uAE30",ja:"<kbd>E</kbd> \u516C\u8846\u96FB\u8A71\u30DC\u30C3\u30AF\u30B9\u306B\u96A0\u308C\u308B",en:"<kbd>E</kbd> Hide in the phone booth"},"prompt.hideStall":{ko:"<kbd>E</kbd> \uD654\uC7A5\uC2E4 \uCE78\uC5D0 \uC228\uAE30",ja:"<kbd>E</kbd> \u30C8\u30A4\u30EC\u306E\u500B\u5BA4\u306B\u96A0\u308C\u308B",en:"<kbd>E</kbd> Hide in the toilet stall"},"prompt.hideLocker":{ko:"<kbd>E</kbd> \uCF54\uC778 \uB77D\uCEE4\uC5D0 \uC228\uAE30",ja:"<kbd>E</kbd> \u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC\u306B\u96A0\u308C\u308B",en:"<kbd>E</kbd> Hide in the coin locker"},"prompt.hintHidePhone":{ko:"HIDE \xB7 \u516C\u8846\u96FB\u8A71",ja:"HIDE \xB7 \u516C\u8846\u96FB\u8A71",en:"HIDE \xB7 PUBLIC PHONE"},"prompt.hintHideStall":{ko:"HIDE \xB7 \u5316\u7CA7\u5BA4",ja:"HIDE \xB7 \u5316\u7CA7\u5BA4",en:"HIDE \xB7 RESTROOM"},"prompt.hintHideLocker":{ko:"HIDE \xB7 \u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC",ja:"HIDE \xB7 \u30B3\u30A4\u30F3\u30ED\u30C3\u30AB\u30FC",en:"HIDE \xB7 COIN LOCKER"},"prompt.hideBreathe":{ko:"\uC228\uC744 \uC8FD\uC5EC\uB77C\u2026",ja:"\u606F\u3092\u6BBA\u305B\u2026",en:"Hold your breath\u2026"},"prompt.hideApproach":{ko:"\uADF8\uAC00 \uAC00\uAE4C\uC774 \uC628\uB2E4",ja:"\u5974\u304C\u8FD1\u3065\u3044\u3066\u304F\u308B",en:"It is coming closer"},"prompt.leave":{ko:"<kbd>E</kbd> \uC740\uC2E0\uCC98\uC5D0\uC11C \uB098\uC624\uAE30",ja:"<kbd>E</kbd> \u96A0\u308C\u5834\u6240\u304B\u3089\u51FA\u308B",en:"<kbd>E</kbd> Leave the hiding spot"},"prompt.hintLeave":{ko:"LEAVE",ja:"LEAVE",en:"LEAVE"},"btn.use":{ko:"\uC0AC\uC6A9",ja:"\u4F7F\u3046",en:"USE"},"btn.hold":{ko:"\uC228 \uCC38\uAE30",ja:"\u606F\u6B62\u3081",en:"HOLD"},"btn.leave":{ko:"\uB098\uC624\uAE30",ja:"\u51FA\u308B",en:"LEAVE"},"btn.jump":{ko:"\uC810\uD504",ja:"\u30B8\u30E3\u30F3\u30D7",en:"JUMP"},"btn.sprint":{ko:"\uB2EC\uB9AC\uAE30",ja:"\u30C0\u30C3\u30B7\u30E5",en:"RUN"},"rhythm.hint":{ko:"\uB9C1\uC774 \uD558\uC597\uAC8C \uBE5B\uB0A0 \uB54C <kbd>SPACE</kbd> / \uD654\uBA74 \uD0ED",ja:"\u30EA\u30F3\u30B0\u304C\u767D\u304F\u5149\u3063\u305F\u3089 <kbd>SPACE</kbd> / \u753B\u9762\u30BF\u30C3\u30D7",en:"When the ring flashes white <kbd>SPACE</kbd> / tap screen"},"toast.restart":{ko:"\uB2E4\uC2DC \uB3C4\uC804 \u2014 \uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544\uB77C",ja:"\u518D\u6311\u6226 \u2014 \u51FA\u53E31\u301C5\u306E\u3046\u3061\u602A\u7269\u304C\u3044\u306A\u30442\u304B\u6240\u3092\u63A2\u305B",en:"Try again \u2014 find the 2 exits without a monster among 1\u20135"},"toast.introEnd":{ko:"\uCD9C\uAD6C 1~5 \xB7 \uAD34\uBB3C\uC774 \uB9C9\uC740 \uCD9C\uAD6C\uB294 \uBD09\uC1C4 \xB7 \uC740\uC2E0\uCC98(E)\uC5D0 \uC228\uAE30 \xB7 \uC790\uD310\uAE30(E) \uAC15\uD654",ja:"\u51FA\u53E31\u301C5 \xB7 \u602A\u7269\u304C\u3075\u3055\u3050\u51FA\u53E3\u306F\u5C01\u9396 \xB7 \u96A0\u308C\u5834\u6240(E)\u306B\u96A0\u308C\u308B \xB7 \u81EA\u8CA9\u6A5F(E)\u3067\u5F37\u5316",en:"Exits 1\u20135 \xB7 blocked exits are sealed \xB7 hide in a hiding spot (E) \xB7 vending machine (E) boosts you"},"toast.recovered":{ko:"\uC228\uC744 \uB3CC\uB838\uB2E4 \u2014 \uB2E4\uC2DC \uB2EC\uB9B4 \uC218 \uC788\uB2E4",ja:"\u606F\u304C\u6574\u3063\u305F \u2014 \u307E\u305F\u8D70\u308C\u308B",en:"Caught your breath \u2014 you can sprint again"},"toast.exhausted":{ko:"\uD0C8\uC9C4 \u2014 \uC644\uC804\uD788 \uD68C\uBCF5\uB420 \uB54C\uAE4C\uC9C0 \uB2EC\uB9B4 \uC218 \uC5C6\uB2E4",ja:"\u75B2\u52B4 \u2014 \u5B8C\u5168\u306B\u56DE\u5FA9\u3059\u308B\u307E\u3067\u8D70\u308C\u306A\u3044",en:"Exhausted \u2014 cannot sprint until fully recovered"},"toast.vendCool":{ko:"\uC790\uD310\uAE30 \uC7AC\uCDA9\uC804\uAE4C\uC9C0 {n}\uCD08 \uB0A8\uC74C",ja:"\u81EA\u8CA9\u6A5F\u306E\u518D\u5145\u586B\u307E\u3067\u3042\u3068{n}\u79D2",en:"Vending machine recharging \u2014 {n}s left"},"toast.vendBuff":{ko:"\uC5D0\uB108\uC9C0 \uB4DC\uB9C1\uD06C \uD68D\uB4DD \u2014 10\uCD08\uAC04 \uCCB4\uB825\xB7\uC2A4\uD504\uB9B0\uD2B8\xB7\uD68C\uBCF5 \xD71.5",ja:"\u30A8\u30CA\u30B8\u30FC\u30C9\u30EA\u30F3\u30AF\u5165\u624B \u2014 10\u79D2\u9593 \u4F53\u529B\u30FB\u30B9\u30D7\u30EA\u30F3\u30C8\u30FB\u56DE\u5FA9 \xD71.5",en:"Energy drink acquired \u2014 HP, sprint & recovery \xD71.5 for 10s"},"intro1.main":{ko:"2004.08.17  00:17 \u2014 \uC544\uC624\uBC14\uD589 \uB9C9\uCC28",ja:"2004.08.17  00:17 \u2014 \u9752\u8449\u884C\u304D\u7D42\u96FB",en:"2004.08.17  00:17 \u2014 Last train to Aoba"},"intro1.sub":{ko:"\uC5B4\uB450\uC6B4 \uD130\uB110\uC744 \uB2EC\uB9AC\uACE0 \uC788\uB2E4. \uAC1D\uCC28\uAC00 \uB35C\uCEF9\uAC70\uB9B0\uB2E4...",ja:"\u6697\u3044\u30C8\u30F3\u30CD\u30EB\u3092\u8D70\u3063\u3066\u3044\u308B\u3002\u8ECA\u4E21\u304C\u63FA\u308C\u308B\u2026",en:"Racing through a dark tunnel. The car rattles..."},"intro2.main":{ko:"\xAB\uB2E4\uC74C \uC5ED\uC740 \uC544\uC624\uBC14\uC5ED. \uC544\uC624\uBC14\uC5ED \uC885\uCC29\uC5ED\uC785\uB2C8\uB2E4.\xBB",ja:"\u300C\u307E\u3082\u306A\u304F\u9752\u8449\u3001\u9752\u8449\u7D42\u70B9\u3067\u3059\u3002\u300D",en:"\u201CNext stop is Aoba. This is the final stop.\u201D"},"intro2.sub":{ko:"\uC18D\uB3C4\uAC00 \uC904\uC5B4\uB4E4\uBA70 \uBC14\uAE65 \uBD88\uBE5B\uC774 \uB290\uB824\uC9C4\uB2E4...",ja:"\u901F\u5EA6\u304C\u843D\u3061\u3001\u7A93\u306E\u5149\u304C\u3086\u3063\u304F\u308A\u306B\u306A\u3063\u3066\u3044\u304F\u2026",en:"The train slows, the lights outside drag past..."},"intro3.main":{ko:"\uC544\uC624\uBC14\uC5ED \u9752\u8449\u99C5 \u2014 00:17 AM",ja:"\u9752\u8449\u99C5 \u2014 00:17 AM",en:"AOBA STATION \u9752\u8449\u99C5 \u2014 00:17 AM"},"intro3.sub":{ko:"\uCD5C\uC885 \uC5F4\uCC28\uAC00 \uB9C9 \uB3C4\uCC29\uD588\uB2E4. \uBB38\uC774 \uC5F4\uB9AC\uACE0 \uC788\uB2E4...",ja:"\u7D42\u96FB\u304C\u5230\u7740\u3057\u305F\u3002\u30C9\u30A2\u304C\u958B\u3044\u3066\u3044\u304F\u2026",en:"The last train has just arrived. The doors are opening..."},"intro4.main":{ko:"\uBB38\uC774 \uC5F4\uB838\uB2E4 \u2014 \uC2B9\uAC15\uC7A5\uC73C\uB85C \uB0B4\uB824\uAC00\uB77C",ja:"\u30C9\u30A2\u304C\u958B\u3044\u305F \u2014 \u30DB\u30FC\u30E0\u3078\u964D\u308A\u308D",en:"The doors are open \u2014 step out onto the platform"},"intro4.sub":{ko:"\uCD9C\uAD6C 1~5 \uC911 \uAD34\uBB3C\uC774 \uC5C6\uB294 2\uACF3\uC744 \uCC3E\uC544 \uD0C8\uCD9C\uD558\uB77C",ja:"\u51FA\u53E31\u301C5\u306E\u3046\u3061\u602A\u7269\u304C\u3044\u306A\u30442\u304B\u6240\u3092\u898B\u3064\u3051\u3066\u8131\u51FA\u3057\u308D",en:"Find the 2 exits without a monster among 1\u20135 and escape"},"pause.kicker":{ko:"PAUSED \xB7 00:17 AM",ja:"PAUSED \xB7 00:17 AM",en:"PAUSED \xB7 00:17 AM"},"pause.title":{ko:"\uC77C\uC2DC\uC815\uC9C0",ja:"\u4E00\u6642\u505C\u6B62",en:"PAUSED"},"pause.desc":{ko:"\uD654\uBA74\uC744 \uB2E4\uC2DC \uD074\uB9AD\uD558\uBA74 \uACC4\uC18D\uB429\uB2C8\uB2E4.<br>\uAD34\uBB3C\uB4E4\uC774 \uB2F9\uC2E0\uC744 \uAE30\uB2E4\uB9AC\uACE0 \uC788\uB2E4...",ja:"\u753B\u9762\u3092\u3082\u3046\u4E00\u5EA6\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u518D\u958B\u3057\u307E\u3059\u3002<br>\u602A\u7269\u305F\u3061\u304C\u5F85\u3063\u3066\u3044\u308B\u2026",en:"Click the screen again to resume.<br>The monsters are waiting for you..."},"pause.resume":{ko:"\uACC4\uC18D\uD558\uAE30",ja:"\u518D\u958B",en:"RESUME"},"pause.restart":{ko:"\uB2E4\uC2DC \uC2DC\uC791",ja:"\u6700\u521D\u304B\u3089",en:"RESTART"},"death.kicker":{ko:"SIGNAL LOST \xB7 \uC544\uC624\uBC14\uC5ED",ja:"SIGNAL LOST \xB7 \u9752\u8449\u99C5",en:"SIGNAL LOST \xB7 AOBA STATION"},"death.title":{ko:"\uC0AC\uB9DD",ja:"\u6B7B\u4EA1",en:"YOU DIED"},"death.desc":{ko:"\uB2F9\uC2E0\uC740 \uC544\uC624\uBC14\uC5ED\uC5D0\uC11C \uBC1C\uACAC\uB418\uC5C8\uB2E4.",ja:"\u3042\u306A\u305F\u306F\u9752\u8449\u99C5\u3067\u898B\u3064\u304B\u3063\u305F\u3002",en:"You were found in Aoba Station."},"death.retry":{ko:"\uB2E4\uC2DC \uB3C4\uC804",ja:"\u30EA\u30C8\u30E9\u30A4",en:"TRY AGAIN"},"stats.survive":{ko:"\uC0DD\uC874 \uC2DC\uAC04",ja:"\u751F\u5B58\u6642\u9593",en:"Survived"},"stats.blocked":{ko:"\uBC1C\uACAC\uD55C \uBD09\uC1C4 \uCD9C\uAD6C",ja:"\u898B\u3064\u3051\u305F\u5C01\u9396\u51FA\u53E3",en:"Blocked exits found"},"stats.blockedV":{ko:"{n}\uACF3",ja:"{n}\u304B\u6240",en:"{n}"},"stats.vend":{ko:"\uC790\uD310\uAE30 \uC0AC\uC6A9",ja:"\u81EA\u8CA9\u6A5F\u306E\u4F7F\u7528",en:"Vending machines used"},"stats.vendV":{ko:"{n}\uD68C",ja:"{n}\u56DE",en:"{n}"},"stats.exitV":{ko:"{n}\uBC88 \uCD9C\uAD6C",ja:"{n}\u756A\u51FA\u53E3",en:"Exit {n}"},"win.kicker":{ko:"ESCAPED \xB7 00:17 AM",ja:"ESCAPED \xB7 00:17 AM",en:"ESCAPED \xB7 00:17 AM"},"win.title":{ko:"\uD0C8\uCD9C \uC131\uACF5",ja:"\u8131\u51FA\u6210\u529F",en:"ESCAPED"},"win.desc":{ko:"\uACC4\uB2E8 \uB05D\uC5D0\uC11C \uCC28\uAC00\uC6B4 \uBC24\uACF5\uAE30\uAC00 \uC3DF\uC544\uC838 \uB4E4\uC5B4\uC628\uB2E4.<br>\uB2F9\uC2E0\uC740 \uC544\uC624\uBC14\uC5ED\uC744 \uBE60\uC838\uB098\uC654\uB2E4.",ja:"\u968E\u6BB5\u306E\u5148\u304B\u3089\u51B7\u305F\u3044\u591C\u98A8\u304C\u5439\u304D\u8FBC\u3093\u3067\u304F\u308B\u3002<br>\u3042\u306A\u305F\u306F\u9752\u8449\u99C5\u3092\u629C\u3051\u51FA\u3057\u305F\u3002",en:"Cold night air pours down the stairs.<br>You made it out of Aoba Station."},"win.again":{ko:"\uB2E4\uC2DC \uD558\uAE30",ja:"\u3082\u3046\u4E00\u5EA6",en:"PLAY AGAIN"},"stats.time":{ko:"\uD0C8\uCD9C \uC2DC\uAC04",ja:"\u8131\u51FA\u6642\u9593",en:"Escape time"},"stats.exit":{ko:"\uD0C8\uCD9C\uD55C \uCD9C\uAD6C",ja:"\u8131\u51FA\u3057\u305F\u51FA\u53E3",en:"Exit used"},"stats.hp":{ko:"\uB0A8\uC740 \uCCB4\uB825",ja:"\u6B8B\u308A\u4F53\u529B",en:"HP left"}};function Te(s,e){let t=kv[s],n=t?t[ii]||t.ko:s;if(e)for(let i in e)n=n.replace(new RegExp("\\{"+i+"\\}","g"),String(e[i]));return n}var Th={chase1:{ko:"\uC5B4\uB514 \uC228\uC5C8\uB2C8...?",ja:"\u3069\u3053\u306B\u96A0\u308C\u305F\u2026\uFF1F",en:"Where are you hiding...?"},chase2:{ko:"\uC7A1\uC558\uB2E4...!",ja:"\u898B\u3064\u3051\u305F\u305E\u2026\uFF01",en:"Got you...!"},chase3:{ko:"\uB3C4\uB9DD\uCCD0 \uBD24\uC790 \uC18C\uC6A9\uC5C6\uC5B4...",ja:"\u9003\u3052\u3066\u3082\u7121\u99C4\u3060\u2026",en:"Running won't help you..."},chase4:{ko:"\uC774\uB9AC \uC640... \uB0B4\uAC00 \uCC3E\uC544\uC904\uAC8C...",ja:"\u3053\u3063\u3061\u3078\u304A\u3044\u3067\u2026\u898B\u3064\u3051\u3066\u3042\u3052\u308B\u2026",en:"Come here... I'll find you..."},chase5:{ko:"\uB108 \uAC70\uAE30 \uC788\uAD6C\uB098...?",ja:"\u305D\u3053\u306B\u3044\u308B\u306A\u2026\uFF1F",en:"I know you're hiding in there..."},chase6:{ko:"\uB6F0\uC5B4\uBD24\uC790 \uB0B4 \uC190\uBC14\uB2E5 \uC548\uC774\uC57C!",ja:"\u9003\u3052\u3066\u3082\u4FFA\u306E\u624B\u306E\u3072\u3089\u306E\u4E2D\u3060\uFF01",en:"You're still in the palm of my hand!"},hide:{ko:"\uC5B4\uB514 \uC228\uC5C8\uB098~ \uC228\uC18C\uB9AC \uB2E4 \uB4E4\uB9AC\uB294\uB370~",ja:"\u3069\u3053\u306B\u96A0\u308C\u305F\u301C\uFF1F\u606F\u3065\u304B\u3044\u304C\u805E\u3053\u3048\u308B\u305E\u301C",en:"Where did you hide~? I can hear you breathing~"},vend:{ko:"\uBAA9\uB9C8\uB978\uAC00 \uBCF4\uB124~ \uCC9C\uCC9C\uD788 \uB9C8\uC154~",ja:"\u5589\u304C\u6E07\u3044\u305F\u304B\u301C\uFF1F\u3086\u3063\u304F\u308A\u98F2\u3081\u301C",en:"Thirsty, huh~? Drink up, nice and slow~"},flash:{ko:"\uB208\uBD80\uC2DC\uB124~",ja:"\u307E\u3076\u3057\u3044\u306A\u301C",en:"So bright~"},train:{ko:"\uAC70\uAE30 \uC228\uC73C\uBA74 \uBABB \uCC3E\uC744 \uC904 \uC54C\uC558\uC9C0?",ja:"\u305D\u3053\u306B\u96A0\u308C\u308C\u3070\u898B\u3064\u304B\u3089\u306A\u3044\u3068\u601D\u3063\u305F\u304B\uFF1F",en:"You thought hiding there would keep me away?"},search:{ko:"\uB098\uC640... \uB098\uC640!",ja:"\u51FA\u3066\u3053\u3044\u3088\u2026\u51FA\u3066\u3053\u3044\uFF01",en:"Come out... come out!"},blocked:{ko:"\uAEBC\uC838...!",ja:"\u5E30\u308C\u2026\uFF01",en:"Turn back...!"}},ka=["chase1","chase2","chase3","chase4","chase5","chase6"];function fr(s,e){let t=Th[s];return t?t[e]||t.ko:""}var Hv=!1;function zd(){if(typeof document>"u")return;document.documentElement.lang=ii==="ja"?"ja":ii==="en"?"en":"ko";let s=document.querySelector("title");s&&(s.textContent=Te("doc.title")),document.querySelectorAll("[data-i18n]").forEach(e=>{let t=e.getAttribute("data-i18n"),n=Te(t);e.hasAttribute("data-i18n-html")?e.innerHTML=n:e.textContent=n,e.classList.contains("brand-title")&&e.setAttribute("data-text",e.textContent)}),document.querySelectorAll("[data-i18n-aria]").forEach(e=>e.setAttribute("aria-label",Te(e.getAttribute("data-i18n-aria")))),document.querySelectorAll("[data-i18n-kbd]").forEach(e=>{e.innerHTML=Te(e.getAttribute("data-i18n-kbd"))});for(let e of["sel-ui-lang","sel-ui-lang-p"]){let t=document.getElementById(e);t&&t.value!==ii&&(t.value=ii)}for(let e of["sel-voice-lang","sel-voice-lang-p"]){let t=document.getElementById(e);t&&t.value!==hr&&(t.value=hr)}Hv=!0}function Gd(){let s=[["sel-ui-lang",Na],["sel-ui-lang-p",Na],["sel-voice-lang",Ba],["sel-voice-lang-p",Ba]];for(let[e,t]of s){let n=document.getElementById(e);n&&(n.value=e.startsWith("sel-ui")?ii:hr,n.addEventListener("change",()=>{t(n.value),Fv()}))}zd()}function Fv(){typeof window<"u"&&window.__SE_UI_BEEP__&&window.__SE_UI_BEEP__()}var $e=(s,e,t)=>Math.max(e,Math.min(t,s));var Lt=(s,e,t,n)=>s+(e-s)*Math.min(1,n*t),yt=(s,e)=>s+Math.random()*(e-s),ne=s=>document.getElementById(s),zv=s=>1-Math.pow(1-$e(s,0,1),3);function qa(s){s=Math.max(0,Math.floor(s));let e=Math.floor(s/60),t=s%60;return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}var el={until:0},Ha=0,Fa=0,Za=s=>s[Math.floor(Math.random()*s.length)];function Gv(s,e){let t=ne("monster-sub");if(!t)return;let n=ne("monster-sub-main"),i=ne("monster-sub-tr");n&&(n.textContent=fr(s,e)),i&&(i.textContent=e!==ur()?fr(s,ur()):""),t.classList.add("on");let r=`v_${e}_${s}`,o=oe&&oe.clips?oe.clips[r]:null,a=Math.min(8,(o&&o.duration?o.duration:3)+.5);el.until=be+a}function Vv(){let s=ne("monster-sub");s&&s.classList.remove("on"),el.until=0}function vn(s,e,t={}){if(ue!=="playing")return;let n=Oa(),i=t.range||30;if(s){if(Math.hypot(s.x-v.x,s.z-v.z)>i)return;oe.playVoice(n,e,{x:s.x,y:s.y+(s.guardian?2.4:2.1),z:s.z},{volume:t.volume!==void 0?t.volume:1.3,range:i})}else oe.playVoice(n,e,null,{volume:t.volume!==void 0?t.volume:1});Gv(e,n)}function no(s,e=26){if(ue!=="playing")return;let t=Za(["laugh1","laugh2","laugh3"]);oe.play3d(t,{x:s.x,y:s.y+2.2,z:s.z},{volume:1.1,range:e,rate:yt(.92,1.04)})}function $d(s,e,t=30){let n=null,i=t;for(let r of ct){if(r.guardian)continue;let o=Math.hypot(r.x-s,r.z-e);o<i&&(i=o,n=r)}return n}var Wv=3.35,Xv=6.7,Ph=1.5,Yv=20,qv=6.3,us=1.65,Zv=.36,jv=1.8,yr=150,$v=9,Kv=34,xr=100,Bh=60,Kd=10,Ga=74,Jv=84,Qv=.46,Jd=ki?1.5:2,e1=ki?{minShort:540,maxLong:1080,taps:3}:{minShort:720,maxLong:1560,taps:6},fs=Ga;function Qd(s){if(s>=1)return Ga;let e=$e((1-s)/(1-Qv),0,1);return Ga+(Jv-Ga)*e}var kt={BRAKE:1.6,STOP:6.6,CHIME:6.9,DOOR:7.7,UNLOCK:8.2,TIMEOUT:99999};function Oh(s){if(s<kt.BRAKE)return 27;if(s>=kt.STOP)return 0;let e=$e((s-kt.BRAKE)/(kt.STOP-kt.BRAKE),0,1);return 27*(1-e*e*(3-2*e))}var zi=ne("gl");zi.addEventListener("webglcontextlost",s=>{s.preventDefault()});zi.addEventListener("webglcontextrestored",()=>{try{nn.traverse(s=>{let e=s.material?Array.isArray(s.material)?s.material:[s.material]:[];for(let t of e)for(let n of["map","emissiveMap"]){let i=t[n];i&&i.image&&typeof i.image.getContext=="function"&&(i.needsUpdate=!0)}})}catch{}});var Dt=new Wr({canvas:zi,antialias:!1,powerPreference:"high-performance",stencil:!1});Dt.setPixelRatio(Math.min(window.devicePixelRatio||1,Jd));Dt.outputColorSpace=ft;Dt.toneMapping=$n;Dt.autoClear=!0;function t1(){let s=document.createElement("canvas");s.width=64,s.height=32;let e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,32);t.addColorStop(0,"#10151c"),t.addColorStop(.42,"#232c36"),t.addColorStop(.5,"#4a5866"),t.addColorStop(.56,"#0e1216"),t.addColorStop(1,"#04060a"),e.fillStyle=t,e.fillRect(0,0,64,32),e.fillStyle="rgba(255,226,180,0.95)";for(let i of[5,21,39,55])e.fillRect(i,4,8,2);e.fillStyle="rgba(255,150,60,0.9)";for(let i of[13,31,49])e.fillRect(i,24,6,2);e.fillStyle="rgba(160,200,255,0.55)";for(let i of[0,22,44])e.fillRect(i,15,6,1.5);let n=new In(s);n.mapping=Hr,n.colorSpace=ft;try{let i=new $s(Dt);i.compileEquirectangularShader();let r=i.fromEquirectangular(n).texture;return i.dispose(),n.dispose(),r}catch{return null}}var n1=t1(),nn=new Ks;nn.background=new Ce(131844);nn.fog=new ea(263690,.017);var ht=new zt(Qd(window.innerWidth/Math.max(1,window.innerHeight)),window.innerWidth/Math.max(1,window.innerHeight),.05,110);ht.rotation.order="YXZ";nn.add(ht);var ds=new tr(16771528,30,28,Math.PI/5.6,.62,1.45);ds.position.set(.22,-.16,.05);ds.target.position.set(0,-.1,-6);ht.add(ds);ht.add(ds.target);var ja=new ti(16770764,.55,4.5,2);ja.position.set(0,0,.1);ht.add(ja);var ri=new Aa(Dt,e1),Vd=new Sa(Dt),oe=new wa;function _r(){let s=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),t=s/e;ht.aspect=t,fs=Qd(t),ht.fov=fs,ht.updateProjectionMatrix();let n=Math.min(window.devicePixelRatio||1,Jd);Dt.getPixelRatio()!==n&&Dt.setPixelRatio(n),ri.setSize(s,e),ri.resetHistory()}window.addEventListener("resize",_r);window.addEventListener("orientationchange",()=>{_r(),setTimeout(_r,180)});window.addEventListener("pageshow",()=>_r());_r();var ue="loading",On=!1,be=0,$t=0,Lh=performance.now()/1e3,re=null,ct=[],Ih=new Set,kh={},kn=!1,ep=!1,dr=[],xt={startTime:0,blockedFound:0,vendUses:0,escapeTime:0,escapeExit:0,escapeHp:100,escapeMaxHp:100},Yn={active:!1,monster:null,t:0},An={active:!1,exit:null,fromX:0,fromY:0,fromZ:0,yaw:0,dirX:0,dirZ:0},v={x:0,y:0,z:-1.05,vx:0,vz:0,vy:0,yaw:Math.PI,pitch:0,onGround:!0,hp:xr,maxHp:xr,stamina:yr,maxStamina:yr,exhausted:!1,buffUntil:0,sprinting:!1,bob:0,bobAmt:0,dmgFlash:0,shake:0,lastDamageT:-100,footT:0,yawVel:0,pitchVel:0,prevYaw:Math.PI,prevPitch:0,exhaustFx:0,speedCur:0,rollZ:0,fallV:0,deadT:0,winT:0,introT:0,introSway:1,deadYaw:0,deadPitch:0},le={mode:"on",nextOutage:24,flickerSeq:[],flickerIdx:0,flickerTimer:0,flickerOn:!0,offT:0,restoreT:0,restoreDur:2.6,factor:{platform:1,concourse:1,wing:1,restroom:1,stair:1,booth:1,train:1,emergency:1},lampRestoreDelay:new Map,blackoutSmoothed:0,restoreTick:0},nt={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,chase:0,heart:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:0,power:0,exposure:1},Hi=0,mt=0,Va=0,hs=0,pr=0,Wa=0,Mi={need:4,period:1.05,winStart:.7,winEnd:1.08},ie={active:!1,booth:null,baseYaw:0,search:null,mini:null,safeUntil:0,cooldownUntil:0,uiMode:"idle"},Fi=null,tn={},si={x:0,y:0},$a=!1,Dh=null,so=!1,Wd=.0022;function tl(){for(let s in tn)tn[s]=!1;if(si.x=0,si.y=0,$a=!1,Dh)try{Dh()}catch{}}window.addEventListener("keydown",s=>{if(s.code==="Space"&&s.preventDefault(),s.code==="Space"&&ie.mini&&ie.mini.active){Gi();return}tn[s.code]=!0,s.code==="KeyE"&&Wh()});window.addEventListener("pointerdown",s=>{ie.mini&&ie.mini.active&&(s.cancelable&&s.preventDefault(),Gi())},!0);window.addEventListener("touchstart",s=>{ie.mini&&ie.mini.active&&(s.cancelable&&s.preventDefault(),Gi())},{capture:!0,passive:!1});window.addEventListener("click",s=>{ie.mini&&ie.mini.active&&(s.preventDefault(),Gi())},!0);window.addEventListener("keyup",s=>{tn[s.code]=!1});function Xd(){if(oe.unlock(),kn){ps(!1);return}ps(!1),(ue==="playing"||ue==="intro")&&nl()}function tp(){tl(),re&&(oe.resume(),!kn&&(ue==="playing"||ue==="intro")&&!so&&ps(!0))}window.addEventListener("blur",()=>{tl()});window.addEventListener("pagehide",()=>{tl()});document.addEventListener("visibilitychange",()=>{document.hidden?tl():tp()});window.addEventListener("focus",()=>{tp()});document.addEventListener("pointerlockchange",()=>{so=document.pointerLockElement===zi,!kn&&ue==="playing"&&ps(!so)});document.addEventListener("pointerlockerror",()=>{});zi.addEventListener("click",()=>{document.hidden||(oe.resume(),!kn&&(ue==="playing"||ue==="intro")&&!so&&!On&&nl())});zi.addEventListener("touchstart",()=>{document.hidden||oe.resume()},{passive:!0});document.addEventListener("mousemove",s=>{so&&(ue!=="playing"&&ue!=="intro"||(v.yaw-=s.movementX*Wd,v.pitch-=s.movementY*Wd,v.pitch=$e(v.pitch,-1.45,1.45)))});function nl(){if(!kn&&!window.__SE_NOLOCK__)try{let s=zi.requestPointerLock&&zi.requestPointerLock();s&&s.catch&&s.catch(()=>{})}catch{}}function Kt(s,e){dr.push({t:be+s,fn:e})}var i1=0;function mr(s,e=3.2,t=""){let n=ne("toast-wrap");if(!n)return;let i=document.createElement("div");for(i.className="toast "+t,i.textContent=s,n.appendChild(i),i1++;n.children.length>4;)n.removeChild(n.firstChild);dr.push({t:be+e,fn:()=>{i.classList.add("out"),setTimeout(()=>i.remove(),500)}})}function Ka(s,e){let t=ne(s);t&&(t.innerHTML=e.map(([n,i])=>`<div class="row"><span>${n}</span><b>${i}</b></div>`).join(""))}function il(){Ih=new Set;for(let e of re.exits)e.hasMonster=!1,e.blocked=!1,e.discovered=!1,e.signMat.map=e.texGreen,e.signMat.needsUpdate=!0,e.lampMat.emissive.setHex(13172696),e.lampMat.emissiveIntensity=e.lampBaseEmissive;let s=[1,2,3,4,5];for(let e=s.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[s[e],s[t]]=[s[t],s[e]]}for(let e=0;e<3;e++){Ih.add(s[e]);let t=kh[s[e]];t.hasMonster=!0}}function sl(){for(let e of ct)nn.remove(e.mesh);ct=[];for(let e of re.exits){if(!e.hasMonster)continue;let t=new cr(nn,re,{kind:"guardian",exit:e});t.exitIndex=e.id,e.guardian=t,ct.push(t)}let s=[46,20,47];for(let e of s){let t=new cr(nn,re,{kind:"roamer",startNode:e});ct.push(t)}}function Hh(){ne("death").classList.remove("on"),ne("win").classList.remove("on"),ne("pause").classList.remove("on"),ne("title").classList.remove("on");let s=ne("exit-tracker");if(s){s.innerHTML="";for(let t=1;t<=5;t++){let n=document.createElement("span");n.className="exit-chip",n.id="exit-chip-"+t,n.textContent=t,s.appendChild(n)}}let e=ne("letterbox");e&&e.classList.remove("on")}function Fh(s){oe.stopTrainRumble(),oe.stopWind(),oe.stopEndingBed(!0),oe.stopClockTick(!0),oe.stopFlickerBed(!0),oe.stopVoices(null,.08),oe.stopChaseBed(!0),Vv(),v.hp=xr,v.maxHp=xr,v.stamina=yr,v.maxStamina=yr,v.exhausted=!1,v.buffUntil=0,v.sprinting=!1,v.vx=v.vz=v.vy=0,v.onGround=!0,v.dmgFlash=0,v.shake=0,v.lastDamageT=-100,v.exhaustFx=0,v.deadT=0,v.winT=0,v.introT=0,v.introSway=1,v.pitch=0,v.rollZ=0,s||(v.x=0,v.y=0,v.z=-1.05,v.yaw=Math.PI),ht.fov=fs,ht.updateProjectionMatrix(),dr=[],le.mode="on",le.nextOutage=be+24,le.flickerSeq=[],le.flickerIdx=0,le.flickerTimer=0,le.flickerOn=!0,le.offT=0,le.restoreT=0,le.factor={platform:1,concourse:1,wing:1,restroom:1,stair:1,booth:1,train:1,emergency:1},le.blackoutSmoothed=0,Hi=0,mt=0,Va=0,hs=0,pr=0,Wa=0,nt.chase=0,nt.heart=0,Yn={active:!1,monster:null,t:0},An.active=!1,xt.startTime=0,xt.blockedFound=0,xt.vendUses=0;for(let i of re.vending)i.cooldownUntil=0,i.can.visible=!1,i.dispenseAnim=0,i.flap&&(i.flap.rotation.x=0);if(Gh=null,re.doorCollider.enabled=!0,re.trainDoor.open=0,re.trainDoor.target=0,re.trainDoor.openAmount=0,re.trainDoor.left.position.x=-.475,re.trainDoor.right.position.x=.475,re.tunnel){re.tunnel.tex.offset.x=0,re.tunnel.mat.color.setScalar(.18);for(let i of re.tunnel.doorMats||[])i.color.setScalar(.18)}re.mirror&&(re.mirror.visible=!0),ne("toast-wrap").innerHTML="",ip();let e=ne("letterbox");e&&e.classList.remove("on"),ne("buff-bar").classList.remove("on"),ne("vend-bar").classList.remove("on"),ne("prompt").classList.remove("on"),ie.active&&zh(),ie.search=null,ie.mini=null,ie.safeUntil=0,ie.cooldownUntil=0,ie.uiMode="idle";let t=ne("hide-ui");t&&(t.classList.remove("on"),t.classList.remove("rhythm-on")),document.body.classList.remove("hiding");let n=ne("stamina-box");n&&(n.classList.add("is-full"),n.classList.remove("exhausted"))}function zh(){ie.active=!1,ie.booth=null,ie.mini=null,ie.search=null,document.body.classList.remove("hiding");let s=ne("hide-ui");s&&(s.classList.remove("on"),s.classList.remove("rhythm-on"),s.classList.remove("safe"));let e=ne("rhythm");e&&e.classList.remove("hitflash");let t=ne("btn-use");t&&(t.textContent=Te("btn.use"),t.classList.remove("ready"))}function s1(){ue="title",ne("loading").classList.remove("on"),ne("title").classList.add("on"),ne("hud").classList.remove("on"),ne("touch-ui").classList.remove("on"),re.mirror&&(re.mirror.visible=!0),ri.resetHistory()}function np(){oe.unlock(),oe.uiBeep(660,.1),Hh(),Fh(!1),il(),sl(),ue="intro",v.introT=0,hs=1,ne("title").classList.remove("on"),ne("hud").classList.add("on"),kn&&ne("touch-ui").classList.add("on"),nl();let s=ne("letterbox");s&&s.classList.add("on"),oe.play("train_arrive",{volume:.55}),(window.__SE_DBG__||{}).noAudio||oe.startTrainRumble(),re.trainLight&&(re.trainLight.intensity=3.4),za(Te("intro1.main"),Te("intro1.sub"),2.7),Kt(2.9,()=>za(Te("intro2.main"),Te("intro2.sub"),3.5)),Kt(kt.BRAKE,()=>oe.play("brake",{volume:.68})),Kt(kt.STOP,()=>{oe.stopTrainRumble(),oe.stopVoices("brake",.4),oe.stopVoices("train_arrive",.8),za(Te("intro3.main"),Te("intro3.sub"),2)}),Kt(kt.DOOR,()=>{re.trainDoor.setOpen(1),re.doorCollider.enabled=!1,oe.play("train_door",{volume:.95}),mt=.22,s&&s.classList.remove("on"),za(Te("intro4.main"),Te("intro4.sub"),4.2)})}var Uh=0;function za(s,e,t){let n=ne("intro-main"),i=ne("intro-sub"),r=ne("intro-text");if(!n)return;n.textContent=s,i.textContent=e||"",r.classList.add("on"),oe.startClockTick({volume:.55});let o=++Uh;Kt(t||3,()=>{o===Uh&&(r.classList.contains("on")&&r.classList.remove("on"),oe.stopClockTick())})}function ip(){let s=ne("intro-text");s&&s.classList.remove("on"),Uh++,oe.stopClockTick()}function r1(){if(oe.unlock(),Hh(),Fh(!1),il(),sl(),ue="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,re.doorCollider.enabled=!1,re.trainDoor.open=1,re.trainDoor.target=1,re.trainDoor.openAmount=1,re.trainDoor.left.position.x=-.475-.95,re.trainDoor.right.position.x=.475+.95,hs=0,re.tunnel){re.tunnel.mat.color.setScalar(.18);for(let s of re.tunnel.doorMats||[])s.color.setScalar(.18)}ne("title").classList.remove("on"),ne("hud").classList.add("on"),kn&&ne("touch-ui").classList.add("on")}function Xa(){if(oe.unlock(),Hh(),Fh(!1),il(),sl(),ue="playing",v.x=0,v.y=0,v.z=2.4,v.yaw=Math.PI,re.doorCollider.enabled=!1,re.trainDoor.open=1,re.trainDoor.target=1,re.trainDoor.openAmount=1,re.trainDoor.left.position.x=-.475-.95,re.trainDoor.right.position.x=.475+.95,re.tunnel){re.tunnel.mat.color.setScalar(.18);for(let s of re.tunnel.doorMats||[])s.color.setScalar(.18)}hs=.8,xt.startTime=be,ne("hud").classList.add("on"),kn&&ne("touch-ui").classList.add("on"),nl(),hp("hud.objective"),mr(Te("toast.restart"),4)}function ps(s){if(ue!=="playing"&&ue!=="intro"){On=!1;return}On=s,ne("pause").classList.toggle("on",s)}function Nh(s,e){if(ue!=="playing"&&ue!=="intro")return;(ie.active||ie.mini||ie.search)&&zh(),ue="dead",v.deadT=0,ne("hud").classList.remove("on"),mt=.6,v.dmgFlash=1,oe.play("jumpscare",{volume:1}),oe.play("power_down",{volume:.55}),oe.stopChaseBed();try{document.exitPointerLock&&document.exitPointerLock()}catch{}let t=be-(xt.startTime||be);if(Ka("stats-death",[[Te("stats.survive"),qa(t)],[Te("stats.blocked"),Te("stats.blockedV",{n:xt.blockedFound})],[Te("stats.vend"),Te("stats.vendV",{n:xt.vendUses})]]),Yn={active:!1,monster:null,t:0},e&&e.mesh){let n=v.x-e.x,i=v.z-e.z,r=Math.hypot(n,i)||1,o=n/r,a=i/r;e.yaw=Math.atan2(o,a),e.mesh.rotation.y=e.yaw,e.mesh.position.set(e.x,e.y,e.z),e.scare();let l=e.headWorld(),c=l.x-v.x,h=l.z-v.z,u=Math.hypot(c,h),f=e.guardian?1.02:.92,p=u-f;Math.abs(p)>.01&&(e.x+=o*p,e.z+=a*p,e.mesh.position.set(e.x,e.y,e.z),e.mesh.updateMatrixWorld(!0));let g=e.headWorld();e.y=v.y+us-(g.y-e.y)-.05,e.mesh.position.set(e.x,e.y,e.z),e.mesh.updateMatrixWorld(!0);let y=e.headWorld(),m=y.x-v.x,d=y.z-v.z,x=Math.hypot(m,d)||.3;v.deadYaw=Math.atan2(-m,-d),v.deadPitch=Math.atan2(y.y-(v.y+us),x),Yn={active:!0,monster:e,t:0}}else v.deadYaw=v.yaw,v.deadPitch=v.pitch;ne("death").classList.remove("on")}function o1(s){v.deadT+=s;let e=Yn;if(e.active&&e.monster){e.t+=s;let o=e.monster,a=$e(e.t/.5,0,1),l=v.x-o.x,c=v.z-o.z,h=Math.hypot(l,c)||1,u=l/h,f=c/h;if(e.t<1.05){o.x+=u*s*.34,o.z+=f*s*.34,o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(u,f),o.update(s,{player:{x:v.x,y:v.y,z:v.z},cb:{}}),o.mesh.position.set(o.x,o.y,o.z),o.mesh.rotation.y=Math.atan2(u,f);let p=o.headWorld(),g=p.x-v.x,y=p.z-v.z,m=Math.hypot(g,y)||.3;v.deadYaw=Math.atan2(-g,-y),v.deadPitch=Math.atan2(p.y-(v.y+us),m),mt=Math.max(mt,.55+.35*Math.sin(e.t*31)),v.dmgFlash=Math.max(v.dmgFlash,e.t<.14?1:.25+.2*Math.sin(e.t*27))}else o.mesh.visible=!1}let t=v.y+us-Math.min(1.25,Math.max(0,v.deadT-1)*1.9),n=0,i=0,r=0;if(Yn.active&&Yn.t<1.1){let o=1-Math.max(0,Yn.t-.7)/.4;n=(Math.random()-.5)*.16*o,i=(Math.random()-.5)*.14*o,r=(Math.random()-.5)*.12*o;let a=$e(Yn.t*7,0,1);ht.fov=fs-26*a}else ht.fov=fs;ht.updateProjectionMatrix(),ht.position.set(v.x+n,t+i,v.z),ht.rotation.set(v.deadPitch,v.deadYaw+(Yn.active&&Yn.t<1.1?(Math.random()-.5)*.08:0),r),v.deadT>1.55&&!ne("death").classList.contains("on")&&ne("death").classList.add("on")}function sp(s){if(ue!=="playing")return;(ie.active||ie.mini||ie.search)&&zh(),ue="win",v.winT=0,ne("hud").classList.remove("on"),mt=.25;try{document.exitPointerLock&&document.exitPointerLock()}catch{}let e=kh[s];xt.escapeTime=be-(xt.startTime||be),xt.escapeExit=s,xt.escapeHp=Math.ceil(v.hp),xt.escapeMaxHp=Math.round(v.maxHp);let t=e.cx+(e.axis==="x"?e.dir*1:0),n=e.cz+(e.axis==="z"?e.dir*1:0);An={active:!0,exit:e,fromX:t,fromY:5,fromZ:n,yaw:v.yaw,dirX:e.axis==="x"?e.dir:0,dirZ:e.axis==="z"?e.dir:0},oe.startEndingBed(),v.yaw=Math.atan2(-An.dirX,-An.dirZ),An.yaw=v.yaw,v.pitch=.1,oe.stopChaseBed(),Ka("stats-win",[[Te("stats.time"),qa(xt.escapeTime)],[Te("stats.exit"),Te("stats.exitV",{n:s})],[Te("stats.vend"),Te("stats.vendV",{n:xt.vendUses})],[Te("stats.hp"),`${xt.escapeHp} / ${xt.escapeMaxHp}`],[Te("stats.blocked"),Te("stats.blockedV",{n:xt.blockedFound})]]),ne("win").classList.remove("on")}function a1(s){v.winT+=s;let e=v.winT,t=An.exit;if(An.active&&t){let n=zv($e(e/2.1,0,1)),i=1.55*n,r=Math.min(5,i/7*5),o=An.fromX+An.dirX*i,a=An.fromZ+An.dirZ*i,l=Math.sin(e*13.5)*.035*(1-.5*n);ht.position.set(o,5+us+r+l,a),ht.rotation.set(.06+.3*n+Math.sin(e*2.2)*.025,An.yaw,Math.sin(e*7.5)*.018*(1-n)),ht.fov=fs+9*n,ht.updateProjectionMatrix(),e<2.1&&Math.floor((e-s)/.3)!==Math.floor(e/.3)&&oe.play("footsteps",{volume:.34,rate:yt(.88,1.04)})}e>2.35&&!ne("win").classList.contains("on")&&ne("win").classList.add("on")}function rp(){if(le.mode!=="on")return;le.mode="flicker";let s=[],e=0,t=0;for(;e<1.5&&t++<30;){let n=yt(.035,.13)+(s.length>4?.02:.05),i=yt(.045,.16)+(s.length>8?.08:0);s.push({on:!0,d:n},{on:!1,d:i}),e+=n+i}le.flickerSeq=s,le.flickerIdx=0,le.flickerTimer=s[0].d,le.flickerOn=!0,le.sparkCd=0,oe.play("flicker_on",{volume:.42}),oe.startFlickerBed({volume:.12})}function Yd(s){let e=le.factor;if(ue==="playing"||ue==="intro"){if(le.mode==="on")ue==="playing"&&be>le.nextOutage&&rp();else if(le.mode==="flicker"){if(le.flickerTimer-=s,le.flickerTimer<=0)if(le.flickerIdx++,le.flickerIdx>=le.flickerSeq.length)le.mode="off",le.offT=yt(8.5,13.5),le.flickerOn=!1,oe.stopFlickerBed(),oe.play("power_cut",{volume:1}),oe.play("power_down",{volume:.7}),mt=.4,pr=Math.max(pr,.35);else{let i=le.flickerSeq[le.flickerIdx];le.flickerOn=i.on,le.flickerTimer=i.d,oe.setFlickerBed(i.on,i.on?yt(.1,.16):yt(.02,.04)),i.on&&be>(le.sparkCd||0)&&(le.sparkCd=be+yt(.07,.17),oe.play("switch_click",{volume:yt(.09,.18),rate:yt(1.15,1.55)})),mt=Math.max(mt,.08)}}else if(le.mode==="off"){if(le.offT-=s,le.offT<=0){le.mode="restore",le.restoreT=0,le.restoreDur=2.7,le.restoreTick=0,le.lampRestoreDelay=new Map;for(let i of re.lamps)le.lampRestoreDelay.set(i,yt(0,1.9));oe.play("flicker_on",{volume:.55}),oe.startFlickerBed({volume:.1})}}else if(le.mode==="restore"){if(le.restoreT+=s,le.restoreTick-=s,le.restoreTick<=0){le.restoreTick=.16;let i=0;for(let r of re.lamps){let o=le.lampRestoreDelay.get(r)??.5;le.restoreT>=o&&le.restoreT<o+.18&&i++}i>0&&Math.random()<.8&&oe.play("switch_click",{volume:.22,rate:yt(.9,1.1)})}le.restoreT>le.restoreDur&&(le.mode="on",le.nextOutage=be+yt(20,36),oe.stopFlickerBed())}}if(le.mode==="off")e.platform=e.concourse=e.wing=e.restroom=e.stair=e.booth=0;else if(le.mode==="flicker"){let i=le.flickerOn?1:.012;e.platform=e.concourse=e.wing=e.restroom=e.stair=e.booth=i}else le.mode==="restore"?e.platform=e.concourse=e.wing=e.restroom=e.stair=e.booth=0:e.platform=e.concourse=e.wing=e.restroom=e.stair=e.booth=1;e.train=1,e.emergency=1;for(let i of re.lamps){let r;if(i.group==="emergency")r=le.mode==="flicker"?le.flickerOn?1:.35:1;else if(i.group==="train")r=1;else if(le.mode==="restore"){let o=le.lampRestoreDelay.get(i)??.5;le.restoreT<o?r=0:r=Math.sin(be*83+o*31)>.15||le.restoreT>o+.55?1:.08}else le.mode==="flicker"?(r=le.flickerOn?1:.012,r>.5&&Math.random()<.05&&(r*=.35),le.flickerOn&&Math.sin(be*47+i.name.length*2.3)<-.86&&(r=.25)):r=e[i.group]??1;if(i.localFlicker>0)i.localFlicker-=s,Math.random()>.55&&(r*=.15);else if(ue==="playing"&&le.mode==="on"&&i.flickerProne&&Math.random()<s*.32){i.localFlicker=yt(.15,.5);let o=/@(-?[\d.]+),(-?[\d.]+)/.exec(i.name||""),a=i.light?i.light.position:o?{x:+o[1],y:4,z:+o[2]}:null;a&&oe.play3d("switch_click",a,{volume:yt(.08,.16),range:8,rate:yt(1.1,1.5)})}i.light&&(i.light.intensity=i.baseIntensity*r),i.mat.emissiveIntensity=Math.max(.03,i.baseEmissive*r)}for(let i of re.exits)i.blocked?(i.lampMat.emissive.setHex(16726560),i.lampMat.emissiveIntensity=1.6+(le.mode==="off"?-.4:0),i.portalMat&&i.portalMat.color.setHex(8003864)):(i.lampMat.emissiveIntensity=i.lampBaseEmissive*Math.max(.08,e.concourse),i.portalMat&&i.portalMat.color.setHex(13623538));let t=le.mode==="off"?1:le.mode==="flicker"?.55:le.mode==="restore"?Math.max(0,.6-le.restoreT*.35):0;le.blackoutSmoothed=Lt(le.blackoutSmoothed,t,8,s);let n=le.blackoutSmoothed;for(let i of re.emergencyLights||[]){let r=.3+n*1;le.mode==="flicker"&&(r*=le.flickerOn?1:.45),i.light.intensity=i.base*r}ds.intensity=(30+n*20)*(ue==="dead"?.45:ue==="intro"||ue==="title"?.55:1),ja.intensity=.6+n*.3,ds.visible=!ie.active,ja.visible=!0}function Ya(s,e,t,n){if(!re||!re.gatedLights)return;let i=n==="playing"||n==="dead",r=n==="title"||n==="intro";for(let o of re.gatedLights){let a=!0;switch(o.zone){case"platform":a=r||i&&t<14;break;case"concourse":a=i&&t>11;break;case"wing":a=i&&s>27&&t<32;break;case"restroom":a=i&&s<-18&&t>27;break;case"stair":a=r||i&&t<17;break;case"emergency":a=le.blackoutSmoothed>.15&&i;break;case"train":a=r;break;default:a=!0}o.light.visible=a}}function l1(){Ya(v.x,v.y,v.z,ue)}function c1(s){if(ue!=="intro")return;let e=v.introT,t=Oh(e),n=re.tunnel,i=window.__SE_DBG__||{};if(i.noAudio||oe.setTrainSpeed(t/27),n&&!i.noScroll&&(n.tex.offset.x=(n.tex.offset.x+t*s*.052)%1),n&&!i.noColor){let r=e<kt.STOP?.72+.28*Math.min(1,t/27):.17;n.bright=Lt(n.bright===void 0?r:n.bright,r,4,s),n.mat.color.setScalar(n.bright);for(let o of n.doorMats||[])o.color.setScalar(n.bright)}if(!i.noLamp)for(let r of re.lamps){if(r.group!=="train")continue;let o=1;e<kt.STOP?(o=.78+.22*Math.sin(be*31)*Math.sin(be*7.3),Math.random()<s*2.4&&(o=.18),e>kt.BRAKE+.3&&e<kt.STOP&&(o*=Math.random()>.45?1:.28)):e<kt.DOOR+.8&&(o=.9+.1*Math.sin(be*9)),r.mat.emissiveIntensity=r.baseEmissive*Math.max(.1,o),re.trainLight&&(re.trainLight.intensity=(ue==="intro"?3.3:2.8)*(.6+.4*o))}}var gr=null,Gh=null;function h1(s){let e=le.mode==="off"||le.mode==="flicker"&&!le.flickerOn||le.mode==="restore"&&le.restoreT<1;for(let l of re.vending){let c=be<v.buffUntil;if(l.showcaseLight&&(l.showcaseLight.intensity=(e?.9:2.3)+Math.sin(be*2.1+l.x)*.16+(c?.35*Math.sin(be*7):0)),l.lightPanelMat&&l.lightPanelMat.color.setScalar(e?.28:.66),l.topMat&&(l.topMat.emissiveIntensity=(e?.9:2)+(c?.4*Math.sin(be*9):0)),l.glowMat&&(l.glowMat.opacity=(e?.26:.4)+(c?.14*Math.sin(be*7):0)+Math.sin(be*2.3+l.x)*.04),l.frontMat&&(l.frontMat.emissiveIntensity=e?.05:.16),l.dispenseAnim>0){l.dispenseAnim=Math.max(0,l.dispenseAnim-s);let h=2.7-l.dispenseAnim;if(h>=.38)if(l.can.visible=!0,h<.8){let u=(h-.38)/.42;l.can.position.set(0,.8-.52*u*u,.4),l.can.rotation.set(u*.25,0,Math.sin(h*42)*.07)}else if(h<1.08){let u=(h-.8)/.28;l.can.position.set(0,.285+Math.sin(u*Math.PI)*.048,.425),l.can.rotation.set(.15*Math.sin(u*Math.PI)*(1-u),0,.2*(1-u))}else l.can.position.set(0,.285,.435),l.can.rotation.set(0,0,.16);if(l.flap){let u=$e(1-Math.abs(h-.62)/.36,0,1);l.flap.rotation.x=u*1.15}l.dispenseAnim<=0&&(l.can.visible=!1,l.flap&&(l.flap.rotation.x=0))}else l.flap&&l.flap.rotation.x!==0&&(l.flap.rotation.x=0)}gr=null,Fi=null;let t=ne("prompt"),n=ne("btn-use");if(ue!=="playing"||!v.onGround){t.classList.remove("on"),n&&n.classList.remove("ready"),Sh();return}if(ie.active){vr(),Sh();return}let i=-Math.sin(v.yaw),r=-Math.cos(v.yaw),o=null,a=2.7;for(let l of re.vending){if(Math.abs(v.y-l.y)>1.2)continue;let c=l.frontX-v.x,h=l.frontZ-v.z,u=Math.hypot(c,h);u<a&&(c/(u||1)*i+h/(u||1)*r>.2||u<1.15)&&(o=l,a=u)}if(gr=o,!o){let l=null,c=1.7;if(be>=ie.cooldownUntil)for(let h of re.hideSpots){if(Math.abs(v.y-5)>1.2)continue;let u=h.frontX-v.x,f=h.frontZ-v.z,p=Math.hypot(u,f);p<c&&(u/(p||1)*i+f/(p||1)*r>-.1||p<1)&&(l=h,c=p)}Fi=l}if(o){let l=o.cooldownUntil-be;t.classList.add("on"),l>0?(t.innerHTML=Te("prompt.vendCool",{n:Math.ceil(l)})+`<span class="cdwrap"><i style="width:${$e(l/Bh*100,0,100)}%"></i></span>`,t.classList.remove("ready")):(t.innerHTML=`${Te("prompt.vendUse")} <span class="hint">${o.variant==="red"?"\u3064\u3081\u305F\u301C\u3044":"DRINK"} \xB7 \xA5130</span>`,t.classList.add("ready")),n&&n.classList.toggle("ready",l<=0)}else if(Fi){let l=Fi.type==="stall"?["prompt.hideStall","prompt.hintHideStall"]:Fi.type==="locker"?["prompt.hideLocker","prompt.hintHideLocker"]:["prompt.hidePhone","prompt.hintHidePhone"];t.innerHTML=`${Te(l[0])} <span class="hint">${Te(l[1])}</span>`,t.classList.add("on","ready"),n&&n.classList.add("ready")}else t.classList.remove("on"),n&&n.classList.remove("ready");Sh()}function vr(){let s=ne("prompt"),e=ne("btn-use");s&&(ie.mini&&ie.mini.active?(s.classList.remove("on"),e&&(e.textContent=Te("btn.hold"),e.classList.add("ready"))):ie.search?(s.innerHTML=`${Te("prompt.hideBreathe")} <span class="hint">${Te("prompt.hideApproach")}</span>`,s.classList.add("on"),s.classList.remove("ready"),e&&(e.textContent=Te("btn.use"),e.classList.remove("ready"))):(s.innerHTML=`${Te("prompt.leave")} <span class="hint">${Te("prompt.hintLeave")}</span>`,s.classList.add("on","ready"),e&&(e.textContent=Te("btn.leave"),e.classList.add("ready"))))}function u1(s){ie.active=!0,ie.booth=s,ie.baseYaw=s.insideYaw,ie.search=null,ie.mini=null,ie.uiMode="hidden",v.x=s.insideX,v.z=s.insideZ,v.y=5,v.yaw=ie.baseYaw,v.pitch=0,v.vx=v.vz=v.vy=0,v.onGround=!0,v.sprinting=!1;let e=null,t=99;for(let r of ct){if(r.guardian)continue;let o=Math.hypot(r.x-s.x,r.z-s.z),a=(r.state==="chase"||r.state==="search")&&o<22,l=o<8.5&&Math.abs((r.y||5)-5)<2.5;(a||l)&&o<t&&(t=o,e=r)}if(e)ie.search={monster:e,started:!1},e.beginSearch(s),oe.play("monster_growl",{volume:.9,rate:.82}),Kt(.45,()=>{ie.active&&ie.search&&ie.search.monster===e&&vn(e,"hide",{range:30})});else{ie.safeUntil=be+5;let r=$d(s.x,s.z,22);r&&Kt(.5,()=>{ie.active&&!ie.search&&no(r,20)})}s.type==="locker"?(oe.play("gate_hit",{volume:.55,rate:1.35}),oe.play("switch_click",{volume:.6,rate:.8})):oe.play("booth_door",{volume:.85,rate:s.type==="stall"?1.05:1}),mt=Math.max(mt,.16),document.body.classList.add("hiding");let n=ne("hide-ui");n&&(n.classList.add("on"),n.classList.remove("rhythm-on"));let i=ne("btn-use");i&&(i.textContent=Te("btn.leave")),vr()}function f1(){if(!ie.active)return;let s=ie.booth;ie.active=!1,ie.booth=null,ie.mini=null,ie.search=null,ie.cooldownUntil=be+1.2;let e=Math.sin(s.yaw),t=Math.cos(s.yaw);v.x=s.frontX+e*.28,v.z=s.frontZ+t*.28,v.y=5,v.yaw=s.yaw+Math.PI,v.pitch=0,document.body.classList.remove("hiding");let n=ne("hide-ui");n&&(n.classList.remove("on"),n.classList.remove("rhythm-on"));let i=ne("btn-use");i&&(i.textContent=Te("btn.use")),oe.play("booth_door",{volume:s.type==="locker"?.35:.75,rate:s.type==="locker"?1.25:.92}),mt=Math.max(mt,.1)}function d1(){ie.mini={hits:0,phase:0,active:!0,resultT:0,result:""},ie.search.started=!0,oe.play("heart_thump",{volume:1,rate:.92});let s=ne("hide-ui");s&&(s.classList.add("rhythm-on"),s.classList.remove("fail"));let e=ne("btn-use");e&&(e.textContent=Te("btn.hold"),e.classList.add("ready")),vr(),Vh()}function Vh(){let s=ie.mini;if(!s)return;let e=ne("rhythm-ring"),t=ne("rhythm-target"),n=s.phase>=Mi.winStart&&s.phase<Mi.winEnd;if(e){let c=1.78-.78*Math.min(1,s.phase);e.style.transform=`translate(-50%,-50%) scale(${c.toFixed(3)})`,e.classList.toggle("hot",n)}t&&t.classList.toggle("hot",n);let i=document.querySelectorAll("#rhythm-dots i");for(let l=0;l<i.length;l++)i[l].classList.toggle("on",l<s.hits);let r=ne("rhythm-fill");r&&(r.style.width=s.hits/Mi.need*100+"%");let o=ne("rhythm-core");o&&o.classList.toggle("beat",s.phase<.16||s.resultT>0);let a=ne("rhythm");a&&a.classList.toggle("hitflash",s.resultT>.02&&s.result==="hit")}var qd=0;function Gi(){let s=ie.mini;if(!s||!s.active)return;let e=typeof performance<"u"?performance.now():Date.now();if(!(e-qd<45))if(qd=e,s.phase>=Mi.winStart&&s.phase<Mi.winEnd){if(s.hits++,s.phase=0,s.resultT=.22,s.result="hit",oe.play("heart_thump",{volume:.95,rate:1.08}),s.hits>=Mi.need){p1();return}Vh()}else op()}function p1(){let s=ie.mini;if(!s||!s.active)return;s.active=!1,ie.mini=null;let e=ie.search;ie.search=null,e&&e.monster&&e.monster.endSearch(!0),ie.safeUntil=be+10,ie.cooldownUntil=be+7,oe.play("breath_heavy",{volume:.55,rate:.95});let t=ne("hide-ui");t&&(t.classList.remove("rhythm-on"),t.classList.add("safe"));let n=ne("btn-use");n&&(n.textContent=Te("btn.leave"),n.classList.remove("ready")),vr()}function op(){let s=ie.mini;if(!s||!s.active)return;s.active=!1,ie.mini=null;let e=ie.search,t=e&&e.monster;ie.search=null;let n=ie.booth;oe.play("breath_gasp",{volume:1,rate:1.05}),ie.active=!1,ie.booth=null,document.body.classList.remove("hiding");let i=ne("hide-ui");i&&(i.classList.remove("on"),i.classList.remove("rhythm-on"),i.classList.add("fail"),setTimeout(()=>i.classList.remove("fail"),700));let r=ne("btn-use");if(r&&(r.textContent=Te("btn.use"),r.classList.remove("ready")),t&&t.endSearch(!1),n){let c=Math.sin(n.yaw),h=Math.cos(n.yaw);v.x=n.frontX+c*.6,v.z=n.frontZ+h*.6,v.y=5,v.onGround=!0,v.yaw=n.yaw,v.vx=-c*3.5,v.vz=-h*3.5}mt=1;let o=t?v.x-t.x:0,a=t?v.z-t.z:1,l=Math.hypot(o,a)||1;t&&(t.state="lunge",t.lungeT=1.3,t.lungeCd=2,t.alerted=!0),ie.cooldownUntil=be+2,ap(60,o/l,a/l,"roamer",t),ue==="playing"&&t&&(t.state="chase",t.lostT=0)}function Zd(s){let e=ie.search;if(!e)return;let t=e.monster;if(!t||!t.search){ie.search=null,vr();return}let n=t.search.phase;n==="inspect"&&!e.started&&!ie.mini&&(d1(),vn(t,"search",{range:24})),n==="leave"&&(ie.search=null,ie.safeUntil=be+10,ie.cooldownUntil=be+7,vr())}function Sh(){let s=ne("vend-bar");if(!s)return;let e=gr||Gh,t=e?e.cooldownUntil-be:0;t>0?(s.classList.add("on"),ne("vend-fill").style.width=$e(t/Bh*100,0,100)+"%",ne("vend-text").textContent=`${Math.ceil(t)}s`):s.classList.remove("on")}function Wh(){if(ue!=="playing"||On)return;if(ie.active){if(ie.mini&&ie.mini.active){Gi();return}if(ie.search)return;f1();return}if(Fi&&!gr){u1(Fi);return}if(!gr)return;let s=gr;if(be<s.cooldownUntil){oe.uiBeep(180,.14,.18),mr(Te("toast.vendCool",{n:Math.ceil(s.cooldownUntil-be)}),1.4);return}s.cooldownUntil=be+Bh,Gh=s,xt.vendUses++;let e={x:s.frontX,y:s.y+1.2,z:s.frontZ};oe.play3d("vend_coin",e,{volume:.95,range:14}),oe.uiBeep(980,.07,.12),Kt(.32,()=>oe.play3d("vend_coins",e,{volume:.5,range:14,rate:1.2})),Kt(.58,()=>oe.play3d("switch_click",e,{volume:.5,range:10,rate:.8})),Kt(.72,()=>{oe.play3d("vending_drop",e,{volume:1,range:18}),mt=Math.max(mt,.1)}),Kt(1.02,()=>oe.play3d("thud_low",e,{volume:.78,range:12})),s.can.visible=!0,s.can.position.set(0,.8,.375),s.can.rotation.set(0,0,0),s.dispenseAnim=2.7,v.buffUntil=be+Kd,v.maxHp=xr*Ph,v.maxStamina=yr*Ph,v.hp=Math.min(v.maxHp,v.hp+32),v.stamina=v.maxStamina,v.exhausted=!1,v.exhaustFx=0,mr(Te("toast.vendBuff"),3.2,"buff");let t=$d(s.x,s.z,24);t&&Kt(1.5,()=>vn(t,"vend",{range:26})),oe.uiBeep(1320,.16,.14),Kt(.12,()=>oe.uiBeep(1760,.2,.14))}function ap(s,e,t,n,i){if(ue!=="playing"||ep||ie.active)return;v.hp-=s,v.lastDamageT=be,v.dmgFlash=1,v.shake=1,mt=Math.max(mt,.36),v.exhaustFx=Math.max(v.exhaustFx,.7);let r=n==="guardian"?9.5:6.2;v.vx=e*r,v.vz=t*r,v.onGround&&(v.vy=2.4,v.onGround=!1),oe.play(n==="guardian"?"gate_hit":"thud_low",{volume:1}),oe.play("thud_low",{volume:.85}),i&&ue==="playing"&&Math.random()<.7&&vn(i,"chase2",{range:24}),v.hp<=0?(v.hp=0,Nh(n,i)):n==="guardian"&&vn(i,"blocked",{range:16})}function m1(s,e,t,n,i){ie.active||ap(s,e,t,n,i)}function lp(s){if(s.blocked)return;s.blocked=!0,s.discovered=!0,s.signMat.map=s.texRed,s.signMat.needsUpdate=!0,s.lampMat.emissive.setHex(16726560),s.lampMat.emissiveIntensity=1.8;let e=ne("exit-chip-"+s.id);e&&(e.classList.add("blocked"),e.textContent=s.id+"\u2715"),xt.blockedFound++,mt=Math.max(mt,.3);let t=s.guardian;t&&(vn(t,"blocked",{range:22}),oe.play3d("laugh3",{x:t.x,y:t.y+2.3,z:t.z},{volume:.9,range:20,rate:.9}))}function g1(s,e){if(ue!=="playing")return;let t=Math.hypot(s.x-v.x,s.z-v.z);if(s.search&&s.search.phase==="inspect"){Math.random()<.65?vn(s,"search",{range:22}):no(s,16),t<9&&(mt=Math.max(mt,.18));return}if(s.state==="chase"||s.state==="lunge"){e?(no(s,28),vn(s,Za(ka),{range:34})):Math.random()<.45?no(s,26):vn(s,Za(ka),{range:30}),t<9&&(mt=Math.max(mt,.22));return}if(e)oe.play3d("monster_growl_long",{x:s.x,y:s.y+2,z:s.z},{volume:1,range:26});else{let n=["monster_growl","monster_growl2","monster_growl3"][Math.floor(Math.random()*3)];oe.play3d(n,{x:s.x,y:s.y+2,z:s.z},{volume:.85,range:22,rate:yt(.85,1.1)})}t<9&&(mt=Math.max(mt,e?.3:.14))}function y1(s){if(ue!=="playing")return;no(s,28);let e=Za(ka);Kt(.55,()=>{ue==="playing"&&s.state==="chase"&&vn(s,e,{range:32})})}function x1(s){oe.play3d("thud_low",{x:s.x,y:s.y,z:s.z},{volume:s.guardian?1:.8,range:15,rate:yt(.75,1)})}function _1(s){oe.play3d("door_bang",{x:s.x,y:s.y+1.2,z:s.z},{volume:.8,range:18,rate:yt(.8,1.1)}),v.shake=Math.max(v.shake,.25)}var wh=8,Ah=4;function v1(s){if(ue==="playing"){if(wh-=s,wh<=0){wh=yt(7,15);let e=["creak","knock","bang","dada"][Math.floor(Math.random()*4)],t=Math.random()*Math.PI*2,n=yt(8,20),i=v.x+Math.cos(t)*n,r=v.z+Math.sin(t)*n,o=r<8?0:r<16?ni(re,$e(i,-27,-20),12):5,a={x:i,y:o+1.2,z:r};if(e==="creak"){let l=["metal_creak","metal_creak2","metal_scrape"][Math.floor(Math.random()*3)];oe.play3d(l,a,{volume:.95,range:28,rate:yt(.8,1.15)})}else if(e==="knock"){for(let l=0;l<3;l++)Kt(l*.26,()=>oe.play3d("thud_knock",a,{volume:1,range:30,rate:yt(.75,.95)}));Kt(.02,()=>oe.play3d("pipe_thud",a,{volume:.55,range:26,rate:yt(.7,.9)}))}else if(e==="bang"){let l=["metal_bang","door_bang","bang_echo","gate_hit"][Math.floor(Math.random()*4)];for(let c=0;c<2;c++)Kt(c*.34,()=>oe.play3d(l,a,{volume:1,range:30,rate:yt(.8,1.05)}))}else{let l=["flicker","flicker_on"][Math.floor(Math.random()*2)];oe.play3d(l,a,{volume:.5,range:20,rate:yt(.9,1.3)}),Kt(.3,()=>oe.play3d("fluorescent_hum",a,{volume:.25,range:16}));for(let c of re.lamps)c.group==="train"||c.group==="emergency"||Math.hypot(c.light?c.light.position.x-v.x:999,c.light?c.light.position.z-v.z:999)<12&&Math.random()<.6&&(c.localFlicker=yt(.4,1.1))}}if(Ah-=s,Ah<=0){Ah=yt(2.5,5.5);let e=null,t=11;for(let n of ct){let i=Math.hypot(n.x-v.x,n.z-v.z);i<t&&(t=i,e=n)}e&&oe.play3d("monster_breath",{x:e.x,y:e.y+1.9,z:e.z},{volume:.8,range:13})}}}var Rh=!1;function M1(){return ue==="playing"||ue==="intro"&&v.introT>kt.UNLOCK}function E1(s){let e=M1()&&!On&&!ie.active,t=0,n=0;e&&(t=(tn.KeyW||tn.ArrowUp?1:0)-(tn.KeyS||tn.ArrowDown?1:0),n=(tn.KeyD||tn.ArrowRight?1:0)-(tn.KeyA||tn.ArrowLeft?1:0),kn&&(t+=-si.y,n+=si.x));let i=Math.hypot(t,n);i>1&&(t/=i,n/=i);let r=e&&(tn.ShiftLeft||tn.ShiftRight||$a)&&i>.15,o=be<v.buffUntil,a=o?Ph:1;v.maxStamina=yr*a,v.maxHp=xr*a,v.hp>v.maxHp&&(v.hp=v.maxHp),v.exhausted&&v.stamina>=v.maxStamina-.01&&(v.exhausted=!1,mr(Te("toast.recovered"),1.6)),v.sprinting=r&&!v.exhausted&&v.stamina>0,v.sprinting?(v.stamina-=$v*s,v.stamina<=0&&(v.stamina=0,v.exhausted=!0,v.sprinting=!1,v.exhaustFx=1,mt=Math.max(mt,.55),oe.play("breath_panic",{volume:.9}),mr(Te("toast.exhausted"),2.6,"danger"))):v.stamina=Math.min(v.maxStamina,v.stamina+Kv*a*s),v.stamina=$e(v.stamina,0,v.maxStamina),v.hp<v.maxHp&&be-v.lastDamageT>8&&ue==="playing"&&(v.hp=Math.min(v.maxHp,v.hp+1.1*a*s));let l=v.sprinting?Xv*a:Wv*(o?1.15:1),c=-Math.sin(v.yaw),h=-Math.cos(v.yaw),u=Math.cos(v.yaw),f=-Math.sin(v.yaw),p=c*t+u*n,g=h*t+f*n,y=Math.hypot(p,g);y>1e-4?(p/=y,g/=y):(p=0,g=0);let m=v.onGround?13:3.5;v.vx=Lt(v.vx,p*l,m,s),v.vz=Lt(v.vz,g*l,m,s),y<.01&&v.onGround&&(v.vx=Lt(v.vx,0,6,s),v.vz=Lt(v.vz,0,6,s)),e&&v.onGround&&(tn.Space||tn.KeyJ)&&(v.vy=qv,v.onGround=!1,oe.play("jump",{volume:.5,rate:yt(.95,1.08)}),tn.Space=!1);let d=ni(re,v.x,v.z);if(v.onGround){let D=ni(re,v.x,v.z);Math.abs(D-v.y)<1.2&&(v.y=D)}else if(v.vy-=Yv*s,v.y+=v.vy*s,v.y<=d){let D=Math.abs(v.vy);v.y=d,v.vy=0,v.onGround=!0,oe.play("land",{volume:$e(D/9,.25,.8)}),D>5&&(oe.play("thud_low",{volume:.35}),v.shake=Math.max(v.shake,.2))}let x={x:v.x,z:v.z};La(re,x,v.vx*s,v.vz*s,Zv,jv,v.y),v.x=$e(x.x,-43.2,43.2),v.z=$e(x.z,-2.85,56.5),v.onGround&&(v.y=ni(re,v.x,v.z));let _=Math.hypot(v.vx,v.vz);v.speedCur=_;let M=_>.6&&v.onGround;if(v.bobAmt=Lt(v.bobAmt,M?1:0,8,s),M){if(v.bob+=s*(v.sprinting?11.5:7.6)*$e(_/3.3,.5,1.6),v.footT-=s,v.footT<=0){v.footT=v.sprinting?.305:.5,Rh=!Rh;let D=v.z<.05,B=(v.sprinting?.62:.4)*(D?.7:1);oe.play(Rh?"footsteps":"footsteps_alt",{volume:B,rate:yt(.86,1.15)*(v.sprinting?1.06:1)})}}else v.footT=0;if(ie.active){let D=ie.booth;v.x=D.insideX,v.z=D.insideZ,v.y=5,v.vx=0,v.vz=0,v.vy=0,v.onGround=!0,v.sprinting=!1;let B=jd(v.yaw-ie.baseYaw);B=$e(B,-.56,.56),v.yaw=ie.baseYaw+B,v.pitch=$e(v.pitch,-.32,.36),ie.mini&&ie.mini.active&&(ie.mini.phase+=s/Mi.period,ie.mini.resultT=Math.max(0,ie.mini.resultT-s),ie.mini.phase>=Mi.winEnd?op():Vh())}ue==="intro"&&(v.introT+=s,v.introT<kt.UNLOCK&&((window.__SE_DBG__||{}).noLock||(v.yaw=Lt(v.yaw,Math.PI,2.2,s),v.pitch=Lt(v.pitch,.02,2.2,s))),v.introT>kt.UNLOCK&&(ue="playing",xt.startTime=be,ip(),hp("hud.objective"),mr(Te("toast.introEnd"),4.8)));let T=jd(v.yaw-v.prevYaw),E=v.pitch-v.prevPitch;v.yawVel=Lt(v.yawVel,T/Math.max(s,.001),12,s),v.pitchVel=Lt(v.pitchVel,E/Math.max(s,.001),12,s),v.prevYaw=v.yaw,v.prevPitch=v.pitch;let w=Math.sin(v.bob*2)*.032*v.bobAmt,I=Math.cos(v.bob)*.022*v.bobAmt,b=v.x+u*I,A=v.z+f*I,z=v.y+us+w,X=-n*.012-(v.sprinting?Math.sin(v.bob)*.004:0),ee=0;if(ue==="intro"&&!(window.__SE_DBG__||{}).noRattle){let D=v.introT,B=Oh(D)/27,F=D>=kt.STOP?Math.max(0,1-(D-kt.STOP)/1.3):0;b+=Math.sin(be*41)*.01*B+(Math.random()-.5)*.007*B+Math.sin(be*2.1)*.014*F,z+=Math.sin(be*33.5)*.015*B+Math.sin(be*2.8)*.02*F,X+=Math.sin(be*19.3)*.011*B+Math.sin(be*3.3)*.006*F;let Q=D-kt.STOP;if(Q>-.05&&Q<1.2){let k=Math.max(0,Q),q=Math.exp(-k*3.4)*Math.sin(k*8.5);b+=c*.07*q,A+=h*.07*q,z-=.01*Math.abs(q),X+=.01*q,ee=.026*q}}let L=ue==="playing"&&nt.chase||0,G=ue==="playing"?Math.min(1.25,nt.heart||0):0;if(L>.04){let D=Math.sin(be*37.3)*.6+Math.sin(be*23.1+1.3)*.4;b+=D*.009*L+(Math.random()-.5)*.0075*L,z+=(Math.sin(be*21.7)*.007+G*.03)*L,X+=(Math.sin(be*13.9)*.007+Math.sin(be*31.1+.6)*.004*G)*L}let P=ue==="playing"||ue==="intro"?$e((v.sprinting?.55:0)+(v.exhausted?1:Math.max(0,v.exhaustFx||0)*.5),0,1):0;if(P>.01){let D=be*(v.exhausted?8.4:11.2);z+=Math.sin(D)*.017*P,b+=Math.sin(D*.5+.7)*.008*P,X+=Math.sin(D*.5)*.007*P}if(v.shake>0){v.shake=Math.max(0,v.shake-s*2.8);let D=v.shake*v.shake;b+=(Math.random()-.5)*.13*D,z+=(Math.random()-.5)*.11*D,X+=(Math.random()-.5)*.055*D}ht.position.set(b,z,A),ht.rotation.set(v.pitch+ee,v.yaw,X);let U=ue==="playing"?$e(nt.chase||0,0,1):0,O=fs+(v.sprinting?3.5:0)+U*14-(ie.active?3.5:0);if(Math.abs(ht.fov-O)>.05&&(ht.fov=Lt(ht.fov,O,5.5,s),ht.updateProjectionMatrix()),ue==="playing"){Ha>0&&(Ha-=s),Fa>0&&(Fa-=s);let D=[];for(let F of ct){if(F.guardian)continue;(F.state==="chase"||F.state==="search")&&D.push(F),F.flashCd===void 0&&(F.flashCd=4+Math.random()*6),F.flashCd>0&&(F.flashCd-=s);let Q=F.x-v.x,k=F.z-v.z,q=Math.hypot(Q,k);if(F.flashCd<=0&&q<11&&q>.5&&!F.search){let se=-Math.sin(v.yaw),_e=-Math.cos(v.yaw);Q/q*se+k/q*_e>.86&&(F.flashCd=14+Math.random()*8,vn(F,"flash",{range:14}))}}if(v.sprinting&&D.length&&Ha<=0){Ha=12+Math.random()*6;let F=D[0];vn(F,"chase6",{range:28})}if(v.z<2&&v.y<1&&D.length&&Fa<=0){Fa=20;let F=D[0];Kt(.4,()=>{ue==="playing"&&vn(F,"train",{range:30})})}}if(re&&re.hideSpots)for(let D of re.hideSpots){if(!D.door)continue;let B=ie.active&&ie.booth===D?D.door.closed:D.door.open;Math.abs(D.door.cur-B)>.002&&(D.door.cur=Lt(D.door.cur,B,7,s),D.door.pivot.rotation.y=D.door.cur)}if(ds.target.position.set(Math.sin(v.bob)*.08,-.1+Math.sin(be*1.3)*.03,-6),re.proxy){let D=re.proxy;D.group.position.set(v.x,v.y,v.z),D.group.rotation.y=v.yaw+Math.PI,D.armL.rotation.x=Math.sin(v.bob)*.35*v.bobAmt,D.armR.rotation.x=-Math.sin(v.bob)*.12*v.bobAmt,D.head.rotation.x=v.pitch*.6,D.torso.rotation.x=v.sprinting?.12:.03+Math.sin(v.bob*2)*.02*v.bobAmt,D.group.visible=!ie.active}}function jd(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}function b1(s){let e=re.trainDoor;if(e.open<e.target){e.open=Math.min(e.target,e.open+s/2.2);let t=e.open<.5?2*e.open*e.open:1-Math.pow(-2*e.open+2,2)/2;e.left.position.x=-.475-t*.95,e.right.position.x=.475+t*.95}}function T1(s){if(ue==="playing")for(let e of re.exits){let t=e.trigger;if(v.x>t.minX&&v.x<t.maxX&&v.z>t.minZ&&v.z<t.maxZ&&v.y>4)if(e.hasMonster){let n=e.guardian;n&&n.lungeCd<=0&&n.attackCd<=.5&&(n.alerted=!0,lp(e),n.state!=="lunge"&&(n.state="lunge",n.lungeT=1.2,n.lungeCd=2.4,n.lungeAnim=1))}else sp(e.id)}}function S1(s){if(ue!=="playing"&&!(ue==="intro"&&v.introT>kt.UNLOCK)||On)return;let e={player:{x:v.x,y:v.y,z:v.z,sprinting:v.sprinting,exhausted:v.exhausted,hidden:ie.active},dark:le.blackoutSmoothed,cb:{onAttack:m1,onBlocked:lp,onGrowl:g1,onFootstep:x1,onBang:_1,onChaseStart:y1}};for(let t of ct)t.update(s,e)}function w1(){let s=999;for(let e of ct){let t=Math.hypot(e.x-v.x,e.z-v.z);t<s&&(s=t)}return s}var io=null,Ja=null,Qa=null;function A1(){io=oe.makeLoop("ambience_station",{volume:.3}),Ja=oe.makeLoop("heartbeat",{volume:0}),Qa=oe.makeLoop("breath_panic",{volume:0}),io.start(),Ja.start(),Qa.start()}function R1(s){let e=w1(),t=$e(1-(e-1.8)/11.5,0,1);ue==="title"&&(t=0),ct.some(l=>!l.guardian&&(l.state==="chase"||l.state==="search"))&&(t=Math.max(t,.75)),Hi=Lt(Hi,t,3.5,s);let i=v.exhausted?1:$e((1-v.stamina/v.maxStamina)*.7,0,.55);nt.exhaust=Lt(nt.exhaust,i,5,s);let r=$e(1-v.hp/(v.maxHp*.45),0,1),o=ue==="playing"?$e(Math.max(Hi*1,v.exhausted?.85:0,r*.65),0,1):0;Ja.setVolume(o),Ja.setRate(.85+Hi*.75+(v.exhausted?.35:0));let a=ue==="playing"?v.exhausted?1:v.stamina<v.maxStamina*.4?.42:Hi>.6?.35:0:0;if(Qa.setVolume(a),Qa.setRate(.95+(v.exhausted?.2:0)),io&&(io.setVolume(ue==="win"?0:le.mode==="off"?.5:.3),io.setRate(le.mode==="off"?.86:1)),ue==="playing"){let l=ct.some(h=>!h.guardian&&(h.state==="chase"||h.state==="lunge")),c=$e(Math.max((nt.chase||0)*(l?1.12:.35),l?.55:0),0,1);c>.03?(oe.startChaseBed(),oe.setChaseBed(c)):oe.setChaseBed(0)}else oe.setChaseBed(0)}var cp="hud.objective";function hp(s){cp=s;let e=ne("objective");e&&(e.textContent=Te(s))}var Ch=0;function C1(s){if(Ch+=s,Ch<.05)return;Ch=0;let e=17*60+Math.floor(ue==="title"?0:be%3600),t=String(Math.floor(e/3600)%24).padStart(2,"0"),n=String(Math.floor(e/60)%60).padStart(2,"0"),i=String(e%60).padStart(2,"0"),r=ne("rec-time");r&&(r.textContent=`2004.08.17  ${t}:${n}:${i}`);let o=$e(v.hp/v.maxHp*100,0,100),a=$e(v.stamina/v.maxStamina*100,0,100),l=ne("hp-fill");l&&(l.style.width=o+"%");let c=ne("hp-text");c&&(c.textContent=`${Math.ceil(v.hp)} / ${Math.round(v.maxHp)}`);let h=ne("st-fill");h&&(h.style.width=a+"%",h.classList.toggle("low",v.exhausted||a<25),h.classList.toggle("buff",be<v.buffUntil));let u=ne("st-text");u&&(u.textContent=v.exhausted?Te("hud.exhausted"):v.sprinting?Te("hud.sprinting"):`${Math.round(v.stamina)} / ${Math.round(v.maxStamina)}`);let f=ne("stamina-box");f&&(f.classList.toggle("exhausted",v.exhausted),f.classList.toggle("is-full",!v.exhausted&&v.stamina>=v.maxStamina-.01));let p=ne("buff-bar");if(p){let m=v.buffUntil-be;m>0?(p.classList.add("on"),ne("buff-fill").style.width=$e(m/Kd*100,0,100)+"%",ne("buff-text").textContent=`${m.toFixed(1)}s`):p.classList.remove("on")}if(ue==="playing"){let m=0,d=999;for(let x of re.exits){let _=Math.hypot(x.cx-v.x,x.cz-v.z);_<d&&(d=_,m=x.id)}for(let x=1;x<=5;x++){let _=ne("exit-chip-"+x);_&&_.classList.toggle("near",x===m&&d<9&&!_.classList.contains("blocked"))}}let g=ne("crosshair");g&&g.classList.toggle("on",ue==="playing");let y=ne("monster-sub");y&&y.classList.contains("on")&&(ue!=="playing"||be>el.until)&&y.classList.remove("on")}function P1(s){let e=be<v.buffUntil,t=!1,n=99;if(ue==="playing")for(let M of ct)(!M.guardian&&(M.state==="chase"||M.state==="search")||M.guardian&&(M.state==="lunge"||M.state==="guard"&&M.alerted))&&(t=!0,n=Math.min(n,Math.hypot(M.x-v.x,M.z-v.z)));let i=ue!=="playing"?0:$e(Math.max(Hi*1.05,t?.72+(1-$e(n/12,0,1))*.28:0,le.blackoutSmoothed*.3),0,1);pr=Lt(pr,i,4.5,s);let r=pr;ue==="playing"&&(Wa+=s*(.95+r*.85+(v.exhausted?.3:0)+(v.sprinting?.22:0)));let o=Wa-Math.floor(Wa),a=Math.exp(-(o*o)/.0026)+.55*Math.exp(-((o-.23)*(o-.23))/.0032);nt.chase=r,nt.heart=$e(a*$e(r*1.25+(v.exhausted?.3:0)+(v.sprinting?.22:0),0,1),0,1.3);let l=nt.exhaust,h=(v.exhausted?1:$e(v.exhaustFx,0,1))*(.0062+.0026*Math.sin(be*9.5))+(v.exhaustFx>0?v.exhaustFx*.0045:0)+r*(.0014+.002*nt.heart);nt.chroma=Lt(nt.chroma,Math.max(h,0),10,s),v.exhaustFx=Math.max(0,v.exhaustFx-s*.9);let u=Math.hypot(v.yawVel,v.pitchVel),f=$e(-v.yawVel*.0075,-.05,.05),p=$e(v.pitchVel*.0075,-.04,.04);nt.blurX=Lt(nt.blurX,f,14,s),nt.blurY=Lt(nt.blurY,p,14,s);let g=v.speedCur||0,y=$e(v.sprinting?(g-2)*.005:Math.max(0,(g-1.5)*.003),0,.032)+r*nt.heart*.011;nt.radial=Lt(nt.radial,Math.max(0,y),10,s);let m=$e(u*.05+(v.sprinting?.12:Math.max(0,g-2)*.028),0,.46);nt.trail=Lt(nt.trail,m,m>nt.trail?18:7,s),mt=Math.max(0,mt-s*1.8);let d=0;for(let M of ct)if(!M.guardian&&(M.state==="chase"||M.state==="search")){let T=Math.hypot(M.x-v.x,M.z-v.z);T<7&&(d=Math.max(d,(1-T/7)*.22))}nt.glitch=$e(mt+d+r*nt.heart*.07+(le.mode==="flicker"?.1*Math.random():0),0,1),v.dmgFlash=Math.max(0,v.dmgFlash-s*3.6),nt.flash=Lt(nt.flash,v.dmgFlash,20,s),nt.buff=Lt(nt.buff,e?.75:0,6,s),nt.danger=Hi,nt.power=le.blackoutSmoothed,nt.time=be;let x=0,_=0;ue==="title"?x=0:ue==="intro"?x=(window.__SE_DBG__||{}).noBlack?0:v.introT<1?1-v.introT/1:0:ue==="dead"?x=$e((v.deadT-1.15)*1.1,0,.82):ue==="win"&&(_=$e((v.winT-.95)/1,0,1)),hs=Lt(hs,x,ue==="dead"?9:10,s),Va=Lt(Va,_,5,s),nt.black=hs,nt.white=Va,nt.exposure=1.05+nt.power*.05}function L1(){kn=("ontouchstart"in window||navigator.maxTouchPoints>0)&&window.matchMedia("(pointer: coarse)").matches,window.addEventListener("touchstart",()=>{!kn&&ue!=="loading"&&(kn=!0,ne("touch-ui").classList.add("on"))},{once:!0,passive:!0});let s=ne("joy-zone"),e=ne("joy-knob"),t=ne("joy-base"),n=null,i=0,r=0,o=m=>{let d=m.changedTouches?m.changedTouches[0]:m;n=d.identifier!==void 0?d.identifier:"mouse";let x=t.getBoundingClientRect();i=x.left+x.width/2,r=x.top+x.height/2,a(m)},a=m=>{if(n===null)return;let d=null;if(m.changedTouches)for(let E of m.changedTouches)E.identifier===n&&(d=E);else d=m;if(!d)return;let x=d.clientX-i,_=d.clientY-r,M=46,T=Math.hypot(x,_);T>M&&(x=x/T*M,_=_/T*M),si.x=x/M,si.y=_/M,e.style.transform=`translate(${x}px, ${_}px)`,m.preventDefault&&m.preventDefault()},l=m=>{if(m.changedTouches){let d=!1;for(let x of m.changedTouches)x.identifier===n&&(d=!0);if(!d)return}n=null,si.x=0,si.y=0,e.style.transform="translate(0px,0px)"};s.addEventListener("touchstart",o,{passive:!1}),s.addEventListener("touchmove",a,{passive:!1}),s.addEventListener("touchend",l),s.addEventListener("touchcancel",l);let c=ne("look-zone"),h=null,u=0,f=0;c.addEventListener("touchstart",m=>{let d=m.changedTouches[0];h=d.identifier,u=d.clientX,f=d.clientY},{passive:!0}),c.addEventListener("touchmove",m=>{let d=null;for(let M of m.changedTouches)M.identifier===h&&(d=M);if(!d)return;let x=d.clientX-u,_=d.clientY-f;u=d.clientX,f=d.clientY,(ue==="playing"||ue==="intro"&&v.introT>kt.UNLOCK)&&(v.yaw-=x*.0046,v.pitch-=_*.0042,v.pitch=$e(v.pitch,-1.45,1.45)),m.preventDefault()},{passive:!1}),c.addEventListener("touchend",m=>{for(let d of m.changedTouches)d.identifier===h&&(h=null)}),c.addEventListener("touchcancel",()=>{h=null}),Dh=()=>{n=null,si.x=0,si.y=0,e.style.transform="translate(0px,0px)",h=null,u=0,f=0};let p=(m,d,x)=>{let _=ne(m);_&&(_.addEventListener("touchstart",M=>{M.preventDefault(),M.stopPropagation(),d&&d()},{passive:!1}),_.addEventListener("touchend",M=>{M.preventDefault(),M.stopPropagation(),x&&x()}),_.addEventListener("touchcancel",M=>{x&&x()}),_.addEventListener("click",M=>{M.preventDefault(),d&&d(),x&&x()}))};p("btn-jump",()=>{tn.Space=!0},null),p("btn-sprint",()=>{$a=!0},()=>{$a=!1}),p("btn-use",()=>{Wh()},null);let g=ne("rhythm"),y=ne("gl");[g,y].forEach(m=>{m&&(m.addEventListener("pointerdown",d=>{ie.mini&&ie.mini.active&&(d.cancelable&&d.preventDefault(),Gi())}),m.addEventListener("touchstart",d=>{ie.mini&&ie.mini.active&&(d.cancelable&&d.preventDefault(),Gi())},{passive:!1}))})}function up(){requestAnimationFrame(up);let s=performance.now()/1e3,e=s-Lh;Lh=s,e>.08&&(e=.08);let t=window.__SE_DBG__&&window.__SE_DBG__.timeScale||1;if(e=e*t,$t=e,On||(be+=$t),dr.length){let n=[];dr=dr.filter(i=>i.t<=be?(n.push(i),!1):!0);for(let i of n)try{i.fn()}catch{}}if(re&&ue!=="loading"){On||(ue!=="dead"&&ue!=="win"?(Yd($t),b1($t),c1($t),E1($t),ue==="playing"?(S1($t),ie.active&&Zd($t),T1($t),h1($t),v1($t)):ie.active&&Zd($t)):(Yd($t),ue==="dead"&&o1($t),ue==="win"&&a1($t))),R1($t),oe.setListener(v.x,v.y+us,v.z),oe.update($t),P1($t),C1($t),l1();for(let r of ct){let o=!1;r.scareT>0?o=!0:ue==="playing"&&(o=Math.hypot(r.x-v.x,r.z-v.z)<28&&Math.abs((r.y||0)-v.y)<12),r.mesh.visible=o}if(re.trainScrims){let r=ue==="title"||ue==="intro"&&v.introT<kt.DOOR&&!On;for(let o of re.trainScrims)o.visible=r}if(re.trainStraps){let r=ue==="intro"?Oh(v.introT)/27:0;for(let o of re.trainStraps)o.pivot.rotation.x=Math.sin(be*2.3+o.phase)*(.035+r*.2)+Math.sin(be*7.1+o.phase*2)*r*.06,o.pivot.rotation.z=Math.sin(be*1.7+o.phase*1.3)*(.02+r*.08)}let n=ue==="playing",i=v.x<-20.5&&v.z>29;re.mirror&&(re.mirror.visible=n&&v.x<-17.5&&v.z>28&&v.z<45,re.mirror.material.uniforms.uTime.value=be),re.wetFloor&&(re.wetFloor.visible=n&&v.y>4.5&&v.z>16.6&&v.z<43.6&&!i,re.wetFloor.material.uniforms.uTime.value=be),ri.render(nn,ht,nt)}}window.__SE__={get state(){return ue},get paused(){return On},player:v,power:le,fx:nt,stats:xt,get world(){return re},get monsters(){return ct},get exitMonsterIds(){return Ih},get postfx(){return ri},get camera(){return ht},get renderer(){return Dt},get audio(){return oe},get hide(){return ie},get nearbyBooth(){return Fi},get uiLang(){return ur()},get voiceLang(){return Oa()},setUiLang:Na,setVoiceLang:Ba,speak:(s,e={})=>{let t=e.monster||ct.find(n=>!n.guardian)||null;vn(t,s||"chase1",e)},laugh:(s=0)=>{oe.play(["laugh1","laugh2","laugh3"][s%3],{volume:1})},get subtitle(){return{main:(ne("monster-sub-main")||{}).textContent||"",tr:(ne("monster-sub-tr")||{}).textContent||"",on:!!(ne("monster-sub")&&ne("monster-sub").classList.contains("on")),until:el.until}},perf:()=>{let s=0;nn.traverse(i=>{i.isLight&&i.visible&&s++});let e=Dt.info.autoReset;Dt.info.autoReset=!1,Dt.info.reset(),Dt.setRenderTarget(null),Dt.render(nn,ht);let t=Dt.info.render.calls,n=Dt.info.render.triangles;return Dt.info.autoReset=e,{calls:t,tris:n,lights:s,programs:Dt.info.programs?Dt.info.programs.length:0,ure:[ri.lowW,ri.lowH],dpr:Dt.getPixelRatio(),mobile:ki,taps:ri.taps}},get time(){return be},get rhythm(){return Mi},get jumpscare(){return Yn},get winSeq(){return An},startDebug:()=>r1(),startTitleFlow:()=>{ne("title").classList.remove("on"),np()},teleport:(s,e,t,n,i=0)=>{v.x=s,v.y=e,v.z=t,n!==void 0&&(v.yaw=n,v.prevYaw=n),v.pitch=i,v.vx=v.vz=v.vy=0},pick:(s,e,t=12)=>{let n=new ya;return n.setFromCamera(new pe(s,e),ht),n.intersectObjects(nn.children,!0).filter(r=>r.object.visible&&(r.object.layers.mask&1)!==0&&r.distance<t).slice(0,8).map(r=>({name:r.object.name||null,chain:(()=>{let o=r.object,a=[];for(;o&&a.length<3;)a.push(o.name||o.type),o=o.parent;return a.join("<")})(),mat:r.object.material&&(r.object.material.name||r.object.material.type),color:r.object.material&&r.object.material.color&&r.object.material.color.getHexString(),map:!!(r.object.material&&r.object.material.map),dist:+r.distance.toFixed(2),point:r.point.toArray().map(o=>+o.toFixed(2)),side:r.object.material&&r.object.material.side}))},triggerOutage:()=>{le.nextOutage=0,rp()},setPowerMode:s=>{le.mode=s,s==="off"&&(le.offT=999),s==="on"&&(le.flickerOn=!0)},setPaused:(s,e)=>{On=!!s,e||ne("pause").classList.toggle("on",!!s)},setState:s=>{ue=s},setIntroT:s=>{v.introT=s},setInvincible:s=>{ep=!!s},win:s=>sp(s||1),die:()=>Nh("debug",null),dieBy:(s=0)=>{let e=ct[s]||ct[0];e&&Nh(e.guardian?"guardian":"roamer",e)},restart:()=>Xa(),interact:()=>Wh(),tapRhythm:()=>Gi(),clearMonsters:()=>{for(let s of ct)nn.remove(s.mesh);ct=[]},spawnAt:(s,e,t={})=>{let n=new cr(nn,re,t.kind==="guardian"?{kind:"guardian",exit:re.exits[0]}:{kind:"roamer",startNode:20});return n.x=s,n.z=e,n.y=ni(re,s,e),n.mesh.position.set(n.x,n.y,n.z),t.yaw!==void 0&&(n.yaw=t.yaw,n.mesh.rotation.y=n.yaw),t.state&&(n.state=t.state),t.speed!==void 0&&(n.speed=t.speed),t.jaw!==void 0&&(n.jawCur=t.jaw),t.alerted!==void 0&&(n.alerted=t.alerted),t.scare&&n.scare(),t.freeze&&(n.frozen=!0),ct.push(n),n},pose:(s,e={})=>{e.x!==void 0&&(s.x=e.x),e.z!==void 0&&(s.z=e.z),s.y=ni(re,s.x,s.z),e.yaw!==void 0&&(s.yaw=e.yaw),e.state&&(s.state=e.state),e.speed!==void 0&&(s.speed=e.speed),e.jaw!==void 0&&(s.jawCur=e.jaw),e.alerted!==void 0&&(s.alerted=e.alerted),e.scare&&s.scare(),s.mesh.position.set(s.x,s.y,s.z),s.mesh.rotation.y=s.yaw}};function I1(){let s=ne("objective");s&&(s.textContent=Te(cp));let e=ne("btn-use");e&&(e.textContent=ie.active?ie.mini&&ie.mini.active?Te("btn.hold"):Te("btn.leave"):Te("btn.use"));let t=ne("monster-sub");if(t&&t.classList.contains("on")){let n=ne("monster-sub-main")?ne("monster-sub-main").textContent:"",i=Object.keys(Th).find(r=>to.some(o=>fr(r,o)===n));if(i){let r=Oa();ne("monster-sub-main")&&(ne("monster-sub-main").textContent=fr(i,r)),ne("monster-sub-tr")&&(ne("monster-sub-tr").textContent=r!==ur()?fr(i,ur()):"")}}if(ue==="dead"){let n=be-(xt.startTime||be);Ka("stats-death",[[Te("stats.survive"),qa(n)],[Te("stats.blocked"),Te("stats.blockedV",{n:xt.blockedFound})],[Te("stats.vend"),Te("stats.vendV",{n:xt.vendUses})]])}else ue==="win"&&Ka("stats-win",[[Te("stats.time"),qa(xt.escapeTime)],[Te("stats.exit"),Te("stats.exitV",{n:xt.escapeExit})],[Te("stats.vend"),Te("stats.vendV",{n:xt.vendUses})],[Te("stats.hp"),`${xt.escapeHp} / ${xt.escapeMaxHp}`],[Te("stats.blocked"),Te("stats.blockedV",{n:xt.blockedFound})]])}function D1(){L1(),A1(),Gd(),Hd(I1),window.__SE_UI_BEEP__=()=>{oe.uiBeep(880,.06,.08)};let s=ne("loading-bar"),e=0,t=0,n=rr.length||46,i=44+n,r=()=>{let l=Math.min(100,Math.round((e+t)/i*100));s&&(s.style.width=l+"%")},o=Vd.init((l,c)=>{e=c*(l/c),r()}),a=oe.preload(l=>{t=Math.round(l/n*n),r()});Promise.all([o,a]).then(async()=>{try{await new Promise(h=>setTimeout(h,30));let l=null,c=null;try{let h=new Ea;[l,c]=await Promise.all([h.loadAsync(cs("assets/models/metro_train.glb")).catch(u=>(console.warn("train GLB unavailable, using procedural train",u),null)),h.loadAsync(cs("assets/models/clown_monster.glb")).catch(u=>(console.warn("clown GLB unavailable, using stand-in monster",u),null))]),c&&Ud(c)}catch(h){console.warn("model load failed",h)}re=Cd(nn,Vd,l,n1);for(let h of re.exits)kh[h.id]=h;re.mirror&&re.mirror.camera&&re.mirror.camera.layers.enable(1),await new Promise(h=>setTimeout(h,30)),_r();try{il(),sl(),ct[0]&&(ct[0].x=-.9,ct[0].z=28.5,ct[0].y=5,ct[0].mesh.position.set(-.9,5,28.5),ct[0].mesh.rotation.y=0),ct[3]&&(ct[3].x=1.1,ct[3].z=30.5,ct[3].y=5,ct[3].mesh.position.set(1.1,5,30.5),ct[3].mesh.rotation.y=0)}catch{}try{Ya(0,5,20,"playing"),ht.position.set(0,5.4,13.5),ht.lookAt(0,5.5,44),typeof Dt.compileAsync=="function"?await Dt.compileAsync(nn,ht):Dt.compile(nn,ht)}catch{}try{let h={time:0,chroma:0,blurX:0,blurY:0,radial:0,trail:0,danger:0,chase:0,heart:0,exhaust:0,flash:0,buff:0,glitch:0,white:0,black:1,power:0,exposure:1},u=[[[0,1.65,-1.4],[0,1.6,6],!1,!1,"title"],[[0,5.4,13.5],[0,5.4,44],!0,!1,"playing"],[[0,5.4,37],[0,5.2,16],!0,!1,"playing"],[[0,1.65,2.2],[0,1.5,8],!1,!1,"playing"],[[-8,1.65,4],[-28,1.2,7],!1,!1,"playing"],[[-24.5,6.65,36.5],[-29.8,6.5,36.5],!1,!0,"playing"],[[0,6.4,24],[.5,6.6,30.5],!0,!1,"playing"]];for(let[f,p,g,y,m]of u)re.wetFloor&&(re.wetFloor.visible=g),re.mirror&&(re.mirror.visible=y),Ya(f[0],f[1],f[2],m),ht.position.set(f[0],f[1],f[2]),ht.lookAt(p[0],p[1],p[2]),ri.render(nn,ht,h);re.wetFloor&&(re.wetFloor.visible=!1),re.mirror&&(re.mirror.visible=!1);for(let f of ct)nn.remove(f.mesh);ct=[]}catch{}ri.resetHistory(),Ya(0,0,-1.5,"title"),s1()}catch(l){console.error("world build failed",l),window.__SE_ERROR__=String(l&&l.stack||l)}}),ne("btn-start")?.addEventListener("click",()=>{np()}),ne("btn-retry")?.addEventListener("click",()=>{Xa()}),ne("btn-again")?.addEventListener("click",()=>{Xa()}),ne("pause-resume")?.addEventListener("click",()=>{Xd()}),ne("pause")?.addEventListener("click",l=>{l.target&&l.target.id==="pause"&&Xd()}),ne("pause-restart")?.addEventListener("click",()=>{ps(!1),Xa()}),ne("btn-pause")?.addEventListener("click",()=>{(ue==="playing"||ue==="intro")&&ps(!On)}),Lh=performance.now()/1e3,requestAnimationFrame(up)}D1();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
